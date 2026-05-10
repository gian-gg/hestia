"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AiMagicIcon,
  Cancel01Icon,
  ImageAdd02Icon,
  Link04Icon,
  PencilEdit02Icon,
} from "@hugeicons/core-free-icons";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { postCampaignUpdate } from "@/app/app/my-campaigns/[id]/actions";
import {
  AiDraftUpdateStep,
  type AiDraftReadyPayload,
} from "@/components/dashboard/ai-draft-update-step";
import type { DraftCampaignContext, DraftMode } from "@/lib/ai-update-draft";

const TITLE_MAX = 120;
const BODY_MAX = 4000;
const MAX_IMAGES = 4;

type PostUpdateDialogProps = {
  campaignId: string;
  organizerName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmitted?: () => void;
  initialTitle?: string;
  initialBody?: string;
  aiContext?: DraftCampaignContext;
};

type DialogStep = "ai" | "form";

export function PostUpdateDialog({
  campaignId,
  organizerName,
  open,
  onOpenChange,
  onSubmitted,
  initialTitle,
  initialBody,
  aiContext,
}: PostUpdateDialogProps) {
  const router = useRouter();
  const hasAi = Boolean(aiContext);
  const [step, setStep] = useState<DialogStep>(hasAi ? "ai" : "form");
  const [aiInitialMode, setAiInitialMode] = useState<DraftMode | undefined>(
    undefined,
  );
  const [aiInitialNotes, setAiInitialNotes] = useState<string>("");
  const [draftedByAi, setDraftedByAi] = useState(false);
  const [title, setTitle] = useState(initialTitle ?? "");
  const [body, setBody] = useState(initialBody ?? "");
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const previews = useMemo(
    () => files.map((file) => URL.createObjectURL(file)),
    [files],
  );

  useEffect(() => {
    return () => {
      for (const url of previews) {
        URL.revokeObjectURL(url);
      }
    };
  }, [previews]);

  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setTitle(initialTitle ?? "");
      setBody(initialBody ?? "");
      const hasPrefill = Boolean(initialTitle ?? initialBody);
      setStep(hasAi && !hasPrefill ? "ai" : "form");
      setDraftedByAi(false);
      setAiInitialMode(undefined);
      setAiInitialNotes("");
    }
  }

  function resetState(): void {
    setTitle("");
    setBody("");
    setFiles([]);
    setError(null);
    setIsSubmitting(false);
    setIsConfirmOpen(false);
    setStep(hasAi ? "ai" : "form");
    setDraftedByAi(false);
    setAiInitialMode(undefined);
    setAiInitialNotes("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleDraftReady(payload: AiDraftReadyPayload): void {
    setTitle(payload.draft.title);
    setBody(payload.draft.body);
    setFiles(payload.files);
    setAiInitialMode(payload.mode);
    setAiInitialNotes(payload.notes);
    setDraftedByAi(true);
    setStep("form");
  }

  function handleRegenerate(): void {
    setDraftedByAi(false);
    setStep("ai");
  }

  function handleOpenChange(nextOpen: boolean): void {
    if (!nextOpen) {
      resetState();
    }
    onOpenChange(nextOpen);
  }

  function handleFiles(picked: FileList | null): void {
    if (!picked || picked.length === 0) {
      return;
    }
    const onlyImages = Array.from(picked).filter((file) =>
      file.type.startsWith("image/"),
    );
    setFiles((prev) => {
      const remaining = MAX_IMAGES - prev.length;
      if (remaining <= 0) {
        return prev;
      }
      return [...prev, ...onlyImages.slice(0, remaining)];
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function removeFile(index: number): void {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  const trimmedTitle = title.trim();
  const trimmedBody = body.trim();
  const canSubmit =
    trimmedTitle.length > 0 &&
    trimmedBody.length > 0 &&
    trimmedTitle.length <= TITLE_MAX &&
    trimmedBody.length <= BODY_MAX &&
    !isSubmitting;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!canSubmit) {
      return;
    }
    setError(null);
    setIsConfirmOpen(true);
  }

  async function handleConfirmedPost(): Promise<void> {
    setIsConfirmOpen(false);
    setIsSubmitting(true);
    setError(null);

    try {
      const fd = new FormData();
      fd.set("title", trimmedTitle);
      fd.set("body", trimmedBody);
      for (const file of files) {
        fd.append("media", file);
      }
      await postCampaignUpdate(campaignId, fd);
      router.refresh();
      onSubmitted?.();
      onOpenChange(false);
      resetState();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Could not post the update. Try again.",
      );
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        size="lg"
        className="gap-5"
        onPointerDownOutside={(event) => event.preventDefault()}
        onInteractOutside={(event) => event.preventDefault()}
        onEscapeKeyDown={(event) => event.preventDefault()}
      >
        <DialogHeader>
          <div className="flex items-center gap-2">
            <span
              aria-hidden
              className="inline-flex size-7 items-center justify-center border border-border/70 bg-background/60 text-primary"
            >
              <HugeiconsIcon
                icon={step === "ai" ? AiMagicIcon : PencilEdit02Icon}
                size={14}
              />
            </span>
            <DialogTitle>
              {step === "ai" ? "Draft with Hestia AI" : "Post an update"}
            </DialogTitle>
          </div>
          <DialogDescription>
            {step === "ai" ? (
              <>
                Pick what kind of update you want, drop a few notes, and
                we&apos;ll draft it for{" "}
                <span className="text-foreground/80">{organizerName}</span>.
                You&apos;ll review before anything is posted.
              </>
            ) : (
              <>
                Share progress, milestones, or proof of spend with donors
                backing{" "}
                <span className="text-foreground/80">{organizerName}</span>.
              </>
            )}
          </DialogDescription>
        </DialogHeader>

        {step === "ai" && aiContext ? (
          <AiDraftUpdateStep
            campaign={aiContext}
            initialMode={aiInitialMode}
            initialNotes={aiInitialNotes}
            initialFiles={files}
            onCancel={() => handleOpenChange(false)}
            onSkip={() => setStep("form")}
            onDraftReady={handleDraftReady}
          />
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-4">
            {draftedByAi && hasAi ? (
              <div className="flex items-center justify-between gap-2 border border-primary/25 bg-primary/5 px-3 py-2 text-xs text-foreground/80">
                <span className="flex items-center gap-2">
                  <HugeiconsIcon
                    icon={AiMagicIcon}
                    size={13}
                    className="shrink-0 text-primary"
                  />
                  <span>
                    <span className="font-semibold">Drafted by Hestia AI</span>
                    <span className="text-muted-foreground">
                      {" "}
                      · review before posting
                    </span>
                  </span>
                </span>
                <button
                  type="button"
                  onClick={handleRegenerate}
                  disabled={isSubmitting}
                  className="text-[11px] font-medium text-primary underline-offset-2 hover:underline disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Regenerate
                </button>
              </div>
            ) : null}
            <div className="grid gap-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <Label htmlFor="post-update-title" className="text-xs">
                  Title
                </Label>
                <span className="text-[10px] tabular-nums text-muted-foreground">
                  {trimmedTitle.length}/{TITLE_MAX}
                </span>
              </div>
              <Input
                id="post-update-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                maxLength={TITLE_MAX}
                placeholder="e.g. Week 2 — supplies delivered"
                disabled={isSubmitting}
                required
              />
            </div>

            <div className="grid gap-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <Label htmlFor="post-update-body" className="text-xs">
                  Body
                </Label>
                <span className="text-[10px] tabular-nums text-muted-foreground">
                  {trimmedBody.length}/{BODY_MAX}
                </span>
              </div>
              <Textarea
                id="post-update-body"
                value={body}
                onChange={(event) => setBody(event.target.value)}
                maxLength={BODY_MAX}
                rows={6}
                placeholder="What's new with the campaign? Be specific — donors love receipts."
                disabled={isSubmitting}
                required
              />
            </div>

            <div className="grid gap-2">
              <div className="flex items-baseline justify-between gap-2">
                <Label className="text-xs">Photos (optional)</Label>
                <span className="text-[10px] tabular-nums text-muted-foreground">
                  {files.length}/{MAX_IMAGES}
                </span>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={(event) => handleFiles(event.target.files)}
              />

              {files.length === 0 ? (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isSubmitting}
                  className="flex flex-col items-center justify-center gap-1.5 border border-dashed border-border/70 bg-background/40 px-4 py-8 text-center transition-colors hover:border-foreground/40 hover:bg-background/70 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <HugeiconsIcon
                    icon={ImageAdd02Icon}
                    size={22}
                    className="text-muted-foreground"
                  />
                  <span className="text-xs font-medium text-foreground/85">
                    Add photos
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    Up to {MAX_IMAGES} images · JPG, PNG, WEBP
                  </span>
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {previews.map((preview, index) => (
                    <div
                      key={preview}
                      className="relative aspect-square overflow-hidden border border-border/70 bg-background/60"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={preview}
                        alt={`Selected attachment ${String(index + 1)}`}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        disabled={isSubmitting}
                        aria-label={`Remove image ${String(index + 1)}`}
                        className="absolute right-1 top-1 inline-flex size-6 items-center justify-center border border-border/70 bg-background/85 text-muted-foreground backdrop-blur-sm transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <HugeiconsIcon icon={Cancel01Icon} size={12} />
                      </button>
                    </div>
                  ))}
                  {files.length < MAX_IMAGES ? (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isSubmitting}
                      className="flex aspect-square flex-col items-center justify-center gap-1 border border-dashed border-border/70 bg-background/40 text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <HugeiconsIcon icon={ImageAdd02Icon} size={18} />
                      <span className="text-[10px]">Add more</span>
                    </button>
                  ) : null}
                </div>
              )}
            </div>

            {error ? (
              <p
                role="alert"
                className="border border-rose-500/25 bg-rose-500/10 px-3 py-2 text-xs text-rose-700"
              >
                {error}
              </p>
            ) : null}

            <div className="flex items-start gap-2 border border-amber-500/25 bg-amber-500/10 px-3 py-2.5 text-xs text-amber-800">
              <HugeiconsIcon
                icon={Link04Icon}
                size={14}
                className="mt-0.5 shrink-0"
              />
              <p className="leading-relaxed">
                <span className="font-semibold">Permanent record.</span> Updates
                are anchored to the campaign&apos;s on-chain transparency log
                and cannot be edited or deleted after posting. Double-check
                before submitting.
              </p>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                className="rounded-none"
                onClick={() => handleOpenChange(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="rounded-none"
                disabled={!canSubmit}
              >
                {isSubmitting ? "Posting…" : "Post update"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>

      <AlertDialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Anchor this update on-chain?</AlertDialogTitle>
            <AlertDialogDescription>
              Once posted, &ldquo;{trimmedTitle}&rdquo; will be sealed into the
              campaign&apos;s transparency log. You will not be able to edit or
              delete it afterwards.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep editing</AlertDialogCancel>
            <AlertDialogAction
              onClick={(event) => {
                event.preventDefault();
                void handleConfirmedPost();
              }}
            >
              Post permanently
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Dialog>
  );
}
