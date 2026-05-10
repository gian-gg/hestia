"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AiMagicIcon,
  Cancel01Icon,
  ImageAdd02Icon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  DRAFT_MODE_LABELS,
  type DraftCampaignContext,
  type DraftMode,
  type DraftOutput,
  generateUpdateDraft,
  simulateDraftLatency,
} from "@/lib/ai-update-draft";

const MAX_IMAGES = 4;
const NOTES_MAX = 600;

const MODE_ORDER: ReadonlyArray<DraftMode> = [
  "spend",
  "milestone",
  "thanks",
  "progress",
];

const THINKING_STEPS = [
  "Reading your campaign…",
  "Pulling budget context…",
  "Drafting your update…",
];

export type AiDraftReadyPayload = {
  draft: DraftOutput;
  files: File[];
  mode: DraftMode;
  notes: string;
};

type AiDraftUpdateStepProps = {
  campaign: DraftCampaignContext;
  initialMode?: DraftMode;
  initialNotes?: string;
  initialFiles?: File[];
  onCancel: () => void;
  onSkip: () => void;
  onDraftReady: (payload: AiDraftReadyPayload) => void;
};

export function AiDraftUpdateStep({
  campaign,
  initialMode,
  initialNotes,
  initialFiles,
  onCancel,
  onSkip,
  onDraftReady,
}: AiDraftUpdateStepProps): React.ReactElement {
  const [mode, setMode] = useState<DraftMode>(initialMode ?? "spend");
  const [notes, setNotes] = useState(initialNotes ?? "");
  const [files, setFiles] = useState<File[]>(initialFiles ?? []);
  const [isThinking, setIsThinking] = useState(false);
  const [thinkingStep, setThinkingStep] = useState(0);
  const [regenerationCount, setRegenerationCount] = useState(0);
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

  useEffect(() => {
    if (!isThinking) {
      return;
    }
    const interval = setInterval(() => {
      setThinkingStep((prev) => (prev + 1) % THINKING_STEPS.length);
    }, 500);
    return () => clearInterval(interval);
  }, [isThinking]);

  function handleFiles(picked: FileList | null): void {
    if (!picked || picked.length === 0) return;
    const onlyImages = Array.from(picked).filter((file) =>
      file.type.startsWith("image/"),
    );
    setFiles((prev) => {
      const remaining = MAX_IMAGES - prev.length;
      if (remaining <= 0) return prev;
      return [...prev, ...onlyImages.slice(0, remaining)];
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function removeFile(index: number): void {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleGenerate(): Promise<void> {
    setThinkingStep(0);
    setIsThinking(true);
    await simulateDraftLatency();
    const draft = generateUpdateDraft({
      mode,
      notes: notes.trim() || undefined,
      photoCount: files.length,
      variantSeed: regenerationCount,
      campaign,
    });
    setRegenerationCount((prev) => prev + 1);
    setIsThinking(false);
    onDraftReady({ draft, files, mode, notes: notes.trim() });
  }

  const trimmedNotes = notes.trim();

  return (
    <div className="grid gap-5">
      <div className="grid gap-2">
        <Label className="text-xs">What kind of update?</Label>
        <div className="grid grid-cols-2 gap-2">
          {MODE_ORDER.map((option) => {
            const meta = DRAFT_MODE_LABELS[option];
            const isActive = mode === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setMode(option)}
                disabled={isThinking}
                className={cn(
                  "flex flex-col items-start gap-1 border px-3 py-2.5 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50",
                  isActive
                    ? "border-foreground/70 bg-foreground/5"
                    : "border-border/70 bg-background/40 hover:border-foreground/30",
                )}
              >
                <span className="text-xs font-semibold text-foreground/85">
                  {meta.label}
                </span>
                <span className="text-[10px] leading-snug text-muted-foreground">
                  {meta.hint}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-1.5">
        <div className="flex items-baseline justify-between gap-2">
          <Label htmlFor="ai-draft-notes" className="text-xs">
            Notes for the AI (optional)
          </Label>
          <span className="text-[10px] tabular-nums text-muted-foreground">
            {trimmedNotes.length}/{NOTES_MAX}
          </span>
        </div>
        <Textarea
          id="ai-draft-notes"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          maxLength={NOTES_MAX}
          rows={3}
          placeholder="Drop bullet points, receipts info, or what you want donors to know."
          disabled={isThinking}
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
            disabled={isThinking}
            className="flex flex-col items-center justify-center gap-1.5 border border-dashed border-border/70 bg-background/40 px-4 py-6 text-center transition-colors hover:border-foreground/40 hover:bg-background/70 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <HugeiconsIcon
              icon={ImageAdd02Icon}
              size={20}
              className="text-muted-foreground"
            />
            <span className="text-xs font-medium text-foreground/85">
              Add photos for context
            </span>
            <span className="text-[10px] text-muted-foreground">
              The AI will reference them in your draft.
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
                  disabled={isThinking}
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
                disabled={isThinking}
                className="flex aspect-square flex-col items-center justify-center gap-1 border border-dashed border-border/70 bg-background/40 text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
              >
                <HugeiconsIcon icon={ImageAdd02Icon} size={18} />
                <span className="text-[10px]">Add more</span>
              </button>
            ) : null}
          </div>
        )}
      </div>

      {isThinking ? (
        <div
          aria-live="polite"
          className="flex items-center gap-3 border border-border/70 bg-background/60 px-3 py-3"
        >
          <span className="relative inline-flex size-7 items-center justify-center border border-border/70 bg-background text-primary">
            <HugeiconsIcon
              icon={AiMagicIcon}
              size={14}
              className="animate-pulse"
            />
          </span>
          <div className="grid gap-0.5">
            <span className="text-xs font-medium text-foreground/85">
              {THINKING_STEPS[thinkingStep]}
            </span>
            <span className="text-[10px] text-muted-foreground">
              Hestia AI is drafting from your campaign data — this stays
              on-platform.
            </span>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-2 border border-primary/25 bg-primary/5 px-3 py-2.5 text-xs text-foreground/80">
          <HugeiconsIcon
            icon={AiMagicIcon}
            size={14}
            className="mt-0.5 shrink-0 text-primary"
          />
          <p className="leading-relaxed">
            <span className="font-semibold">Drafted, not posted.</span> The AI
            uses your real budget, raised total, and donor count to write a
            first draft. You&apos;ll be able to edit every word before posting.
          </p>
        </div>
      )}

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onSkip}
          disabled={isThinking}
          className="text-[11px] text-muted-foreground underline-offset-2 hover:text-foreground hover:underline disabled:cursor-not-allowed disabled:opacity-50"
        >
          Skip — write from scratch
        </button>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            className="rounded-none"
            onClick={onCancel}
            disabled={isThinking}
          >
            Cancel
          </Button>
          <Button
            type="button"
            className="rounded-none"
            onClick={() => void handleGenerate()}
            disabled={isThinking}
          >
            <HugeiconsIcon icon={AiMagicIcon} size={14} />
            {isThinking ? "Drafting…" : "Generate draft"}
          </Button>
        </div>
      </div>
    </div>
  );
}
