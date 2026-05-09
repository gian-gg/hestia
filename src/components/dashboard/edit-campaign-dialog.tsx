"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Edit02Icon,
  ImageAdd02Icon,
  Refresh01Icon,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CATEGORY_OPTIONS } from "@/components/dashboard/new-campaign-form/types";
import type { ActiveDonation } from "@/constants/campaigns";
import { GRAIN_TEXTURE } from "@/constants/landing";
import { updateCampaign } from "@/app/app/my-campaigns/[id]/actions";

const TITLE_MAX = 120;
const DESCRIPTION_MAX = 280;
const LONG_DESCRIPTION_MAX = 4000;

type EditableCampaign = Pick<
  ActiveDonation,
  | "id"
  | "title"
  | "description"
  | "longDescription"
  | "location"
  | "category"
  | "createdAt"
  | "bannerUrl"
  | "iconUrl"
>;

type EditCampaignDialogProps = {
  campaign: EditableCampaign;
  startDate?: string;
  endDate?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmitted?: () => void;
};

function toDateInputValue(date: string | undefined): string {
  if (!date) return "";
  return date.length >= 10 ? date.slice(0, 10) : date;
}

function addDays(isoDate: string, days: number): string {
  const base = new Date(`${isoDate.slice(0, 10)}T00:00:00Z`);
  base.setUTCDate(base.getUTCDate() + days);
  return base.toISOString().slice(0, 10);
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/70">
      {children}
    </p>
  );
}

export function EditCampaignDialog({
  campaign,
  startDate,
  endDate,
  open,
  onOpenChange,
  onSubmitted,
}: EditCampaignDialogProps) {
  const router = useRouter();
  const initialStartDate = toDateInputValue(startDate ?? campaign.createdAt);
  const initialEndDate = toDateInputValue(
    endDate ?? addDays(initialStartDate, 30),
  );

  const [title, setTitle] = useState(campaign.title);
  const [description, setDescription] = useState(campaign.description);
  const [longDescription, setLongDescription] = useState(
    campaign.longDescription,
  );
  const [location, setLocation] = useState(campaign.location);
  const [category, setCategory] = useState(campaign.category);
  const [start, setStart] = useState(initialStartDate);
  const [end, setEnd] = useState(initialEndDate);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [iconFile, setIconFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const bannerInputRef = useRef<HTMLInputElement>(null);
  const iconInputRef = useRef<HTMLInputElement>(null);

  const bannerPreview = useMemo(
    () => (bannerFile ? URL.createObjectURL(bannerFile) : null),
    [bannerFile],
  );
  const iconPreview = useMemo(
    () => (iconFile ? URL.createObjectURL(iconFile) : null),
    [iconFile],
  );

  useEffect(() => {
    return () => {
      if (bannerPreview) URL.revokeObjectURL(bannerPreview);
    };
  }, [bannerPreview]);

  useEffect(() => {
    return () => {
      if (iconPreview) URL.revokeObjectURL(iconPreview);
    };
  }, [iconPreview]);

  function resetState(): void {
    setTitle(campaign.title);
    setDescription(campaign.description);
    setLongDescription(campaign.longDescription);
    setLocation(campaign.location);
    setCategory(campaign.category);
    setStart(initialStartDate);
    setEnd(initialEndDate);
    setBannerFile(null);
    setIconFile(null);
    setError(null);
    setIsSubmitting(false);
    setIsConfirmOpen(false);
    if (bannerInputRef.current) bannerInputRef.current.value = "";
    if (iconInputRef.current) iconInputRef.current.value = "";
  }

  function handleOpenChange(nextOpen: boolean): void {
    if (!nextOpen) resetState();
    onOpenChange(nextOpen);
  }

  function pickImage(target: "banner" | "icon", file: File | null): void {
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    if (target === "banner") setBannerFile(file);
    else setIconFile(file);
  }

  const trimmedTitle = title.trim();
  const trimmedDescription = description.trim();
  const trimmedLongDescription = longDescription.trim();
  const trimmedLocation = location.trim();

  const hasChanges =
    trimmedTitle !== campaign.title ||
    trimmedDescription !== campaign.description ||
    trimmedLongDescription !== campaign.longDescription ||
    trimmedLocation !== campaign.location ||
    category !== campaign.category ||
    start !== initialStartDate ||
    end !== initialEndDate ||
    bannerFile !== null ||
    iconFile !== null;

  const validationError =
    trimmedTitle.length === 0 || trimmedTitle.length > TITLE_MAX
      ? `Title must be 1–${String(TITLE_MAX)} characters.`
      : trimmedDescription.length === 0 ||
          trimmedDescription.length > DESCRIPTION_MAX
        ? `Description must be 1–${String(DESCRIPTION_MAX)} characters.`
        : trimmedLongDescription.length === 0 ||
            trimmedLongDescription.length > LONG_DESCRIPTION_MAX
          ? `Long description must be 1–${String(LONG_DESCRIPTION_MAX)} characters.`
          : trimmedLocation.length === 0
            ? "Location is required."
            : !start || !end
              ? "Start and end dates are required."
              : new Date(start) >= new Date(end)
                ? "End date must be after start date."
                : null;

  const canSubmit = hasChanges && !validationError && !isSubmitting;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!canSubmit) {
      if (validationError) setError(validationError);
      return;
    }
    setError(null);
    setIsConfirmOpen(true);
  }

  async function handleConfirmedSave(): Promise<void> {
    setIsConfirmOpen(false);
    setIsSubmitting(true);
    setError(null);

    try {
      const fd = new FormData();
      fd.set("title", trimmedTitle);
      fd.set("description", trimmedDescription);
      fd.set("longDescription", trimmedLongDescription);
      fd.set("location", trimmedLocation);
      fd.set("category", category);
      fd.set("startDate", start);
      fd.set("endDate", end);
      if (bannerFile) fd.set("banner", bannerFile);
      if (iconFile) fd.set("icon", iconFile);

      await updateCampaign(campaign.id, fd);
      router.refresh();
      onSubmitted?.();
      onOpenChange(false);
      resetState();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Could not save the campaign. Try again.",
      );
      setIsSubmitting(false);
    }
  }

  const bannerSrc = bannerPreview ?? campaign.bannerUrl ?? null;
  const iconSrc = iconPreview ?? campaign.iconUrl ?? null;

  // Show counters only when meaningfully close to the cap.
  const showShortCounter = trimmedDescription.length > DESCRIPTION_MAX * 0.75;
  const showLongCounter =
    trimmedLongDescription.length > LONG_DESCRIPTION_MAX * 0.75;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        size="wide"
        className="gap-4 max-h-[calc(100vh-2rem)]"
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
              <HugeiconsIcon icon={Edit02Icon} size={14} />
            </span>
            <DialogTitle>Edit campaign</DialogTitle>
          </div>
          <DialogDescription>
            Donors will see your updates on the public campaign page.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Top — media */}
          <div className="space-y-3">
            <SectionLabel>Media</SectionLabel>

            <input
              ref={bannerInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(event) =>
                pickImage("banner", event.target.files?.[0] ?? null)
              }
            />
            <input
              ref={iconInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(event) =>
                pickImage("icon", event.target.files?.[0] ?? null)
              }
            />

            <div className="relative isolate overflow-hidden border border-border/60 bg-background">
              <button
                type="button"
                onClick={() => bannerInputRef.current?.click()}
                disabled={isSubmitting}
                className="group relative block h-32 w-full overflow-hidden bg-gradient-to-br from-primary/40 via-primary/15 to-background disabled:cursor-not-allowed disabled:opacity-50 sm:h-44"
                aria-label={bannerSrc ? "Replace banner" : "Add banner"}
              >
                {bannerSrc ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={bannerSrc}
                      alt=""
                      aria-hidden
                      className="absolute inset-0 h-full w-full object-cover opacity-40"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/10"
                    />
                  </>
                ) : null}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-[0.10] mix-blend-soft-light"
                  style={{
                    backgroundImage: GRAIN_TEXTURE,
                    backgroundRepeat: "repeat",
                    backgroundSize: "180px 180px",
                  }}
                />
                <div
                  aria-hidden
                  className={`absolute inset-0 flex items-center justify-center transition-opacity ${
                    bannerSrc
                      ? "bg-background/55 opacity-0 group-hover:opacity-100"
                      : "opacity-100"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 border border-border/70 bg-background/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/85">
                    <HugeiconsIcon icon={ImageAdd02Icon} size={12} />
                    {bannerSrc ? "Replace banner" : "Add banner"}
                  </span>
                </div>
              </button>

              <div className="flex items-end justify-between gap-3 px-4 pb-4 pt-0 sm:px-5 sm:pb-5">
                <button
                  type="button"
                  onClick={() => iconInputRef.current?.click()}
                  disabled={isSubmitting}
                  className="group ring-foreground/10 relative -mt-10 block size-16 shrink-0 overflow-hidden border border-border/60 bg-background ring-1 disabled:cursor-not-allowed disabled:opacity-50 sm:-mt-12 sm:size-20"
                  aria-label={iconSrc ? "Replace icon" : "Add icon"}
                >
                  {iconSrc ? (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={iconSrc}
                        alt=""
                        aria-hidden
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 flex items-center justify-center bg-background/70 opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        <HugeiconsIcon
                          icon={ImageAdd02Icon}
                          size={16}
                          className="text-foreground/85"
                        />
                      </div>
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-0.5 text-muted-foreground transition-colors group-hover:text-foreground">
                      <HugeiconsIcon icon={ImageAdd02Icon} size={16} />
                      <span className="text-[9px] uppercase tracking-[0.16em]">
                        Icon
                      </span>
                    </div>
                  )}
                </button>

                {(bannerFile ?? iconFile) ? (
                  <div className="flex items-center gap-3 pb-1 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    {bannerFile ? (
                      <button
                        type="button"
                        onClick={() => setBannerFile(null)}
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-1 transition-colors hover:text-foreground disabled:opacity-50"
                      >
                        <HugeiconsIcon icon={Refresh01Icon} size={11} />
                        Reset banner
                      </button>
                    ) : null}
                    {iconFile ? (
                      <button
                        type="button"
                        onClick={() => setIconFile(null)}
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-1 transition-colors hover:text-foreground disabled:opacity-50"
                      >
                        <HugeiconsIcon icon={Refresh01Icon} size={11} />
                        Reset icon
                      </button>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-7">
            {/* Left column — story */}
            <div className="space-y-4">
              <SectionLabel>Story</SectionLabel>

              <div className="grid gap-1.5">
                <Label htmlFor="edit-campaign-title" className="text-xs">
                  Title
                </Label>
                <Input
                  id="edit-campaign-title"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  maxLength={TITLE_MAX}
                  disabled={isSubmitting}
                  required
                />
              </div>

              <div className="grid gap-1.5">
                <Label htmlFor="edit-campaign-description" className="text-xs">
                  Tagline
                </Label>
                <Textarea
                  id="edit-campaign-description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  maxLength={DESCRIPTION_MAX}
                  rows={2}
                  placeholder="A one- or two-sentence pitch shown on cards."
                  disabled={isSubmitting}
                  required
                />
                {showShortCounter ? (
                  <p className="text-right text-[10px] tabular-nums text-muted-foreground/70">
                    {trimmedDescription.length}/{DESCRIPTION_MAX}
                  </p>
                ) : null}
              </div>

              <div className="grid gap-1.5">
                <Label htmlFor="edit-campaign-long" className="text-xs">
                  Full story
                </Label>
                <Textarea
                  id="edit-campaign-long"
                  value={longDescription}
                  onChange={(event) => setLongDescription(event.target.value)}
                  maxLength={LONG_DESCRIPTION_MAX}
                  rows={9}
                  disabled={isSubmitting}
                  required
                />
                {showLongCounter ? (
                  <p className="text-right text-[10px] tabular-nums text-muted-foreground/70">
                    {trimmedLongDescription.length}/{LONG_DESCRIPTION_MAX}
                  </p>
                ) : null}
              </div>
            </div>

            {/* Right column — meta + media */}
            <div className="space-y-5">
              <div className="space-y-3">
                <SectionLabel>Details</SectionLabel>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div className="grid gap-1.5">
                    <Label htmlFor="edit-campaign-location" className="text-xs">
                      Location
                    </Label>
                    <Input
                      id="edit-campaign-location"
                      value={location}
                      onChange={(event) => setLocation(event.target.value)}
                      disabled={isSubmitting}
                      required
                    />
                  </div>
                  <div className="grid gap-1.5">
                    <Label className="text-xs">Category</Label>
                    <Select
                      value={category}
                      onValueChange={(value) =>
                        setCategory(value as typeof category)
                      }
                      disabled={isSubmitting}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {CATEGORY_OPTIONS.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div className="grid gap-1.5">
                    <Label htmlFor="edit-campaign-start" className="text-xs">
                      Starts
                    </Label>
                    <Input
                      id="edit-campaign-start"
                      type="date"
                      value={start}
                      onChange={(event) => setStart(event.target.value)}
                      disabled={isSubmitting}
                      required
                    />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="edit-campaign-end" className="text-xs">
                      Ends
                    </Label>
                    <Input
                      id="edit-campaign-end"
                      type="date"
                      value={end}
                      onChange={(event) => setEnd(event.target.value)}
                      disabled={isSubmitting}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            {error ? (
              <p
                role="alert"
                className="mb-3 border border-rose-500/25 bg-rose-500/10 px-3 py-2 text-xs text-rose-700"
              >
                {error}
              </p>
            ) : null}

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
                {isSubmitting ? "Saving…" : "Save changes"}
              </Button>
            </DialogFooter>
          </div>
        </form>
      </DialogContent>

      <AlertDialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Save these changes?</AlertDialogTitle>
            <AlertDialogDescription>
              Donors will see the updated campaign details immediately on the
              public page.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep editing</AlertDialogCancel>
            <AlertDialogAction
              onClick={(event) => {
                event.preventDefault();
                void handleConfirmedSave();
              }}
            >
              Save changes
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Dialog>
  );
}
