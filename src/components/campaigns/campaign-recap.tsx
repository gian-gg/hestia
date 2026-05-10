"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  PlayIcon,
  Cancel01Icon,
  ArrowLeft02Icon,
  ArrowRight02Icon,
  VolumeHighIcon,
  VolumeMute02Icon,
} from "@hugeicons/core-free-icons";

import { AnimatedCounter } from "@/components/landing/animated-counter";
import { MotionPress } from "@/components/motion/primitives";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { Button } from "@/components/ui/button";
import { GRAIN_TEXTURE } from "@/constants/landing";
import { fireCelebrationConfetti } from "@/lib/confetti";
import { createAmbientPad, type AmbientPad } from "@/lib/recap-audio";

const MUTE_STORAGE_KEY = "hestia:recap-muted";
import type {
  ActiveDonation,
  CampaignMilestoneType,
} from "@/constants/campaigns";

type CampaignRecapProps = {
  donation: ActiveDonation;
};

type RecapSlide =
  | {
      kind: "intro";
      campaignTitle: string;
      organizerName: string;
      startedDate: string;
      closedDate: string;
      bannerUrl: string | null;
      iconUrl: string | null;
    }
  | {
      kind: "launch";
      organizerName: string;
      targetAmount: number;
      description: string;
      date: string;
      iconUrl: string | null;
      bannerUrl: string | null;
    }
  | {
      kind: "milestone";
      milestoneType: CampaignMilestoneType;
      headline: string;
      detail: string;
      date: string;
      bannerUrl: string | null;
    }
  | {
      kind: "update";
      title: string;
      body: string;
      mediaUrls: readonly string[];
      organizerName: string;
      date: string;
    }
  | {
      kind: "donors";
      topDonors: readonly { name: string; amount: number }[];
      remaining: number;
      totalDonorCount: number;
      iconUrl: string | null;
    }
  | {
      kind: "final";
      raisedAmount: number;
      targetAmount: number;
      donorCount: number;
      daysActive: number;
      campaignTitle: string;
      iconUrl: string | null;
      bannerUrl: string | null;
    };

const MILESTONE_HEADLINE: Record<CampaignMilestoneType, string> = {
  started: "Campaign launched",
  verified: "Verified by Hestia",
  completed: "Campaign closed",
  edited: "Campaign updated",
  "goal-25": "25% funded",
  "goal-50": "Halfway there",
  "goal-75": "75% funded",
  "goal-100": "Goal reached",
};

const MILESTONE_DETAIL: Record<CampaignMilestoneType, string> = {
  started: "The campaign went live to donors.",
  verified: "Hestia verified the organizer and the cause.",
  completed: "All raised funds were marked allocated.",
  edited: "The organizer refreshed the campaign details.",
  "goal-25": "A quarter of the way to the goal.",
  "goal-50": "Half the goal raised by the community.",
  "goal-75": "Three quarters of the way there.",
  "goal-100": "The community fully funded the goal.",
};

const SKIP_MILESTONE_TYPES: ReadonlySet<CampaignMilestoneType> = new Set([
  "edited",
]);

const SLIDE_DURATIONS_MS: Record<RecapSlide["kind"], number> = {
  intro: 2600,
  launch: 4200,
  milestone: 3400,
  update: 5200,
  donors: 4400,
  final: Number.POSITIVE_INFINITY,
};

function formatLongDate(value: string): string {
  const parsed = value.includes("T")
    ? new Date(value)
    : new Date(`${value}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-PH", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}

function buildSlides(donation: ActiveDonation): RecapSlide[] {
  const startedDate = formatLongDate(donation.createdAt);
  const closedDate = formatLongDate(donation.endDate);
  const bannerUrl = donation.bannerUrl ?? null;
  const iconUrl = donation.iconUrl ?? null;

  const slides: RecapSlide[] = [
    {
      kind: "intro",
      campaignTitle: donation.title,
      organizerName: donation.organizer.name,
      startedDate,
      closedDate,
      bannerUrl,
      iconUrl,
    },
    {
      kind: "launch",
      organizerName: donation.organizer.name,
      targetAmount: donation.targetAmount,
      description: donation.description,
      date: startedDate,
      iconUrl,
      bannerUrl,
    },
  ];

  const orderedMilestones = [...donation.milestones]
    .filter((m) => !SKIP_MILESTONE_TYPES.has(m.type))
    .sort(
      (a, b) =>
        new Date(a.occurredAt).getTime() - new Date(b.occurredAt).getTime(),
    );

  for (const milestone of orderedMilestones) {
    slides.push({
      kind: "milestone",
      milestoneType: milestone.type,
      headline: MILESTONE_HEADLINE[milestone.type],
      detail: MILESTONE_DETAIL[milestone.type],
      date: formatLongDate(milestone.occurredAt),
      bannerUrl,
    });
  }

  const featuredUpdates = donation.updates.slice(0, 2);
  for (const update of featuredUpdates) {
    slides.push({
      kind: "update",
      title: update.title,
      body: update.body,
      mediaUrls: update.mediaUrls,
      organizerName: donation.organizer.name,
      date: formatLongDate(update.createdAt),
    });
  }

  if (donation.donors.length > 0) {
    const topDonors = [...donation.donors]
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 3)
      .map((d) => ({ name: d.name, amount: d.amount }));
    slides.push({
      kind: "donors",
      topDonors,
      remaining: Math.max(0, donation.donorCount - topDonors.length),
      totalDonorCount: donation.donorCount,
      iconUrl,
    });
  }

  const dayMs = 1000 * 60 * 60 * 24;
  const createdMs = new Date(donation.createdAt).getTime();
  const endMs = new Date(donation.endDate).getTime();
  const daysActive =
    Number.isFinite(createdMs) && Number.isFinite(endMs) && endMs > createdMs
      ? Math.max(1, Math.round((endMs - createdMs) / dayMs))
      : 0;

  slides.push({
    kind: "final",
    raisedAmount: donation.raisedAmount,
    targetAmount: donation.targetAmount,
    donorCount: donation.donorCount,
    daysActive,
    campaignTitle: donation.title,
    iconUrl,
    bannerUrl,
  });

  return slides;
}

export function CampaignRecap({ donation }: CampaignRecapProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  const slides = useMemo(() => buildSlides(donation), [donation]);

  function handleOpen(): void {
    setSlideIndex(0);
    setIsOpen(true);
  }

  function handleClose(): void {
    setIsOpen(false);
  }

  return (
    <>
      <MotionPress hoverY={-3} hoverScale={1.02}>
        <Button
          type="button"
          onClick={handleOpen}
          className="group relative h-11 w-full overflow-hidden rounded-none border border-primary/80 px-5 text-sm font-semibold shadow-[0_12px_28px_rgba(255,62,62,0.28)] transition-shadow hover:shadow-[0_18px_36px_rgba(255,62,62,0.36)] sm:min-w-[18rem] sm:w-auto sm:px-7"
        >
          <span
            aria-hidden
            className="absolute inset-0 z-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.14),transparent_40%,rgba(0,0,0,0.08)_100%)]"
          />
          <span className="relative z-10 inline-flex items-center gap-2">
            <HugeiconsIcon icon={PlayIcon} size={16} />
            <span>Watch the recap</span>
            <span
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </span>
        </Button>
      </MotionPress>

      <CampaignRecapDialog
        open={isOpen}
        slides={slides}
        slideIndex={slideIndex}
        onChangeSlideIndex={setSlideIndex}
        onClose={handleClose}
      />
    </>
  );
}

type CampaignRecapDialogProps = {
  open: boolean;
  slides: readonly RecapSlide[];
  slideIndex: number;
  onChangeSlideIndex: (index: number) => void;
  onClose: () => void;
};

function CampaignRecapDialog({
  open,
  slides,
  slideIndex,
  onChangeSlideIndex,
  onClose,
}: CampaignRecapDialogProps) {
  const reduceMotion = usePrefersReducedMotion();
  const finalConfettiFiredRef = useRef(false);
  const padRef = useRef<AmbientPad | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem(MUTE_STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  });

  const slide = slides[slideIndex] ?? slides[0];
  const isFinalSlide = slideIndex === slides.length - 1;
  const slideDurationMs = slide ? SLIDE_DURATIONS_MS[slide.kind] : 0;
  const bannerBackdropUrl =
    slide && "bannerUrl" in slide ? slide.bannerUrl : null;

  const goNext = useCallback((): void => {
    onChangeSlideIndex(Math.min(slides.length - 1, slideIndex + 1));
  }, [onChangeSlideIndex, slideIndex, slides.length]);

  const goPrev = useCallback((): void => {
    onChangeSlideIndex(Math.max(0, slideIndex - 1));
  }, [onChangeSlideIndex, slideIndex]);

  // Auto-advance
  useEffect(() => {
    if (!open) return;
    if (!Number.isFinite(slideDurationMs)) return;
    const handle = window.setTimeout(() => {
      onChangeSlideIndex(Math.min(slides.length - 1, slideIndex + 1));
    }, slideDurationMs);
    return () => {
      window.clearTimeout(handle);
    };
  }, [open, slideIndex, slideDurationMs, slides.length, onChangeSlideIndex]);

  // Keyboard controls
  useEffect(() => {
    if (!open) return;
    const handler = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", handler);
    return () => {
      window.removeEventListener("keydown", handler);
    };
  }, [open, goNext, goPrev, onClose]);

  // Body scroll lock
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Confetti on final slide
  useEffect(() => {
    if (!open) {
      finalConfettiFiredRef.current = false;
      return;
    }
    if (!isFinalSlide) return;
    if (finalConfettiFiredRef.current) return;
    if (reduceMotion) return;
    finalConfettiFiredRef.current = true;
    fireCelebrationConfetti();
  }, [open, isFinalSlide, reduceMotion]);

  // Ambient audio lifecycle: tied to dialog open + reduced motion
  useEffect(() => {
    if (!open) return;
    if (reduceMotion) return;

    const pad = createAmbientPad();
    if (!pad) return;
    padRef.current = pad;

    if (!isMuted) {
      pad.start();
    }

    return () => {
      pad.dispose();
      if (padRef.current === pad) {
        padRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, reduceMotion]);

  // React to mute toggle while pad is alive
  useEffect(() => {
    const pad = padRef.current;
    if (!pad) return;
    if (isMuted) {
      pad.stop();
    } else {
      pad.start();
    }
  }, [isMuted]);

  function toggleMute(): void {
    setIsMuted((prev) => {
      const next = !prev;
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(MUTE_STORAGE_KEY, next ? "1" : "0");
        } catch {
          // sessionStorage may be unavailable — ignore
        }
      }
      return next;
    });
  }

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {open && slide ? (
        <motion.div
          role="dialog"
          aria-modal
          aria-label="Campaign recap"
          className="fixed inset-0 z-[70] flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={(event) => {
            // Click on background advances unless final slide
            if (event.target === event.currentTarget && !isFinalSlide) {
              goNext();
            }
          }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-background"
          />
          {bannerBackdropUrl ? (
            <AnimatePresence mode="sync">
              <motion.div
                key={bannerBackdropUrl}
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={bannerBackdropUrl}
                  alt=""
                  aria-hidden
                  className="absolute inset-0 h-full w-full object-cover opacity-[0.18]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/85 to-background" />
              </motion.div>
            </AnimatePresence>
          ) : null}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_22%_12%,rgba(255,140,66,0.22),transparent_55%),radial-gradient(circle_at_82%_88%,rgba(255,107,157,0.20),transparent_55%),radial-gradient(circle_at_50%_50%,rgba(255,62,62,0.08),transparent_70%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.10] mix-blend-soft-light"
            style={{
              backgroundImage: GRAIN_TEXTURE,
              backgroundRepeat: "repeat",
              backgroundSize: "180px 180px",
            }}
          />

          {/* Top bar: progress + close */}
          <div className="relative z-10 flex items-center gap-2 px-4 pt-4 sm:px-8 sm:pt-6">
            <div className="flex flex-1 items-center gap-1">
              {slides.map((s, i) => (
                <SlideProgressTick
                  key={i}
                  isActive={i === slideIndex}
                  isComplete={i < slideIndex}
                  durationMs={
                    i === slideIndex &&
                    Number.isFinite(SLIDE_DURATIONS_MS[s.kind])
                      ? SLIDE_DURATIONS_MS[s.kind]
                      : 0
                  }
                />
              ))}
            </div>
            {!reduceMotion && (
              <button
                type="button"
                onClick={toggleMute}
                aria-pressed={isMuted}
                aria-label={isMuted ? "Unmute recap audio" : "Mute recap audio"}
                className="inline-flex size-9 items-center justify-center border border-border/70 bg-background/72 text-muted-foreground backdrop-blur-sm transition-colors hover:bg-background hover:text-foreground"
              >
                <HugeiconsIcon
                  icon={isMuted ? VolumeMute02Icon : VolumeHighIcon}
                  size={16}
                />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex size-9 items-center justify-center border border-border/70 bg-background/72 text-muted-foreground backdrop-blur-sm transition-colors hover:bg-background hover:text-foreground"
              aria-label="Close recap"
            >
              <HugeiconsIcon icon={Cancel01Icon} size={16} />
            </button>
          </div>

          {/* Slide content */}
          <div className="relative z-10 flex flex-1 items-center justify-center px-6 py-8 sm:px-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={slideIndex}
                className="mx-auto w-full max-w-2xl text-center text-foreground"
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 24, filter: "blur(10px)" }
                }
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -16, filter: "blur(8px)" }
                }
                transition={{
                  duration: reduceMotion ? 0.2 : 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <RecapSlideView
                  slide={slide}
                  reduceMotion={reduceMotion}
                  onClose={onClose}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom controls */}
          <div className="relative z-10 flex items-center justify-between gap-2 px-4 pb-5 sm:px-8 sm:pb-7">
            <button
              type="button"
              onClick={goPrev}
              disabled={slideIndex === 0}
              className="inline-flex items-center gap-1.5 border border-border/70 bg-background/72 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground backdrop-blur-sm transition-colors hover:bg-background hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30"
            >
              <HugeiconsIcon icon={ArrowLeft02Icon} size={14} />
              Back
            </button>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">
              {slideIndex + 1} / {slides.length}
            </p>
            {isFinalSlide ? (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 border border-primary/60 bg-primary/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary transition-colors hover:bg-primary/15"
              >
                Done
              </button>
            ) : (
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1.5 border border-border/70 bg-background/72 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground backdrop-blur-sm transition-colors hover:bg-background hover:text-foreground"
              >
                Next
                <HugeiconsIcon icon={ArrowRight02Icon} size={14} />
              </button>
            )}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

type SlideProgressTickProps = {
  isActive: boolean;
  isComplete: boolean;
  durationMs: number;
};

function SlideProgressTick({
  isActive,
  isComplete,
  durationMs,
}: SlideProgressTickProps) {
  return (
    <div className="relative h-0.5 flex-1 overflow-hidden bg-border/60">
      {isActive && durationMs > 0 ? (
        <motion.div
          key={`active-${String(durationMs)}`}
          className="absolute inset-y-0 left-0 bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D)]"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: durationMs / 1000, ease: "linear" }}
        />
      ) : (
        <div
          className={`absolute inset-y-0 left-0 ${
            isComplete || isActive
              ? "w-full bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D)] opacity-80"
              : "w-0 bg-transparent"
          }`}
        />
      )}
    </div>
  );
}

type RecapSlideViewProps = {
  slide: RecapSlide;
  reduceMotion: boolean;
  onClose: () => void;
};

function RecapSlideView({ slide, reduceMotion, onClose }: RecapSlideViewProps) {
  if (slide.kind === "intro") {
    return (
      <div className="space-y-6">
        {slide.bannerUrl ? (
          <div className="relative mx-auto aspect-[16/9] w-full max-w-2xl overflow-hidden border border-border/60 shadow-[0_24px_60px_-20px_rgba(255,62,62,0.30)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.bannerUrl}
              alt=""
              aria-hidden
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-transparent"
            />
            {slide.iconUrl ? (
              <div className="absolute -bottom-6 left-1/2 size-14 -translate-x-1/2 overflow-hidden border border-border/60 bg-background ring-4 ring-background sm:size-16">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slide.iconUrl}
                  alt={`${slide.campaignTitle} icon`}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}
          </div>
        ) : slide.iconUrl ? (
          <div className="mx-auto size-20 overflow-hidden border border-border/60 bg-background sm:size-24">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.iconUrl}
              alt={`${slide.campaignTitle} icon`}
              className="h-full w-full object-cover"
            />
          </div>
        ) : null}

        <div
          className={
            slide.bannerUrl && slide.iconUrl ? "space-y-4 pt-6" : "space-y-4"
          }
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-primary">
            Recap
          </p>
          <h2 className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            The story of{" "}
            <span className="animate-gradient-x bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D,#FF8C42)] bg-[length:200%_auto] bg-clip-text text-transparent">
              {slide.campaignTitle}
            </span>
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            {slide.organizerName} · {slide.startedDate} → {slide.closedDate}
          </p>
          <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground/70">
            Tap or use ← → to navigate
          </p>
        </div>
      </div>
    );
  }

  if (slide.kind === "launch") {
    return (
      <div className="space-y-5">
        {slide.iconUrl ? (
          <div className="mx-auto size-16 overflow-hidden border border-border/60 bg-background shadow-[0_12px_32px_-12px_rgba(255,62,62,0.30)] sm:size-20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.iconUrl}
              alt=""
              aria-hidden
              className="h-full w-full object-cover"
            />
          </div>
        ) : null}
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-primary">
          {slide.date}
        </p>
        <h2 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
          {slide.organizerName} set out to raise{" "}
          <span className="animate-gradient-x bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D,#FF8C42)] bg-[length:200%_auto] bg-clip-text text-transparent tabular-nums">
            ₱{slide.targetAmount.toLocaleString()}
          </span>
        </h2>
        <p className="mx-auto max-w-xl text-sm leading-relaxed text-foreground/85 sm:text-base">
          {slide.description}
        </p>
      </div>
    );
  }

  if (slide.kind === "milestone") {
    return (
      <div className="space-y-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-primary">
          {slide.date}
        </p>
        <h2 className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
          {slide.headline}
        </h2>
        <p className="mx-auto max-w-lg text-sm text-muted-foreground sm:text-base">
          {slide.detail}
        </p>
      </div>
    );
  }

  if (slide.kind === "update") {
    const featureMedia = slide.mediaUrls[0] ?? null;
    const thumbMedia = slide.mediaUrls.slice(1, 5);
    return (
      <div className="space-y-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-primary">
          Update from {slide.organizerName} · {slide.date}
        </p>
        <h2 className="text-balance text-2xl font-semibold leading-tight tracking-[-0.02em] sm:text-3xl">
          {slide.title}
        </h2>
        {featureMedia ? (
          <div className="space-y-2">
            <div className="relative mx-auto aspect-video w-full max-w-xl overflow-hidden border border-border/60 shadow-[0_18px_44px_-18px_rgba(255,62,62,0.28)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featureMedia}
                alt=""
                aria-hidden
                className="h-full w-full object-cover"
              />
            </div>
            {thumbMedia.length > 0 ? (
              <div
                className={`mx-auto grid w-full max-w-xl gap-2 ${
                  thumbMedia.length === 2
                    ? "grid-cols-2"
                    : thumbMedia.length === 3
                      ? "grid-cols-3"
                      : "grid-cols-4"
                }`}
              >
                {thumbMedia.map((url, idx) => (
                  <div
                    key={url}
                    className="relative aspect-square overflow-hidden border border-border/60"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={url}
                      alt={`Update attachment ${String(idx + 2)}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
        {slide.body ? (
          <p className="mx-auto max-w-xl whitespace-pre-line text-sm leading-relaxed text-foreground/85 sm:text-base">
            {slide.body.length > 240
              ? `${slide.body.slice(0, 240).trimEnd()}…`
              : slide.body}
          </p>
        ) : null}
      </div>
    );
  }

  if (slide.kind === "donors") {
    return (
      <div className="space-y-6">
        {slide.iconUrl ? (
          <div className="mx-auto size-12 overflow-hidden border border-border/60 bg-background sm:size-14">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.iconUrl}
              alt=""
              aria-hidden
              className="h-full w-full object-cover"
            />
          </div>
        ) : null}
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-primary">
          Made possible by
        </p>
        <h2 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
          {slide.totalDonorCount.toLocaleString()}{" "}
          {slide.totalDonorCount === 1 ? "donor" : "donors"}
        </h2>
        <ol className="mx-auto flex w-full max-w-md flex-col gap-2">
          {slide.topDonors.map((donor, i) => (
            <li
              key={`${donor.name}-${String(i)}`}
              className="flex items-baseline justify-between gap-3 border border-border/60 bg-background/72 px-4 py-3 backdrop-blur-sm"
            >
              <span className="inline-flex items-baseline gap-2 text-left">
                <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-medium text-foreground">
                  {donor.name}
                </span>
              </span>
              <span className="text-sm font-semibold tabular-nums animate-gradient-x bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D,#FF8C42)] bg-[length:200%_auto] bg-clip-text text-transparent">
                ₱{donor.amount.toLocaleString()}
              </span>
            </li>
          ))}
        </ol>
        {slide.remaining > 0 ? (
          <p className="text-xs text-muted-foreground">
            + {slide.remaining.toLocaleString()} more{" "}
            {slide.remaining === 1 ? "donor" : "donors"} who chipped in.
          </p>
        ) : null}
      </div>
    );
  }

  // Final slide
  const goalReached = slide.raisedAmount >= slide.targetAmount;
  return (
    <div className="space-y-7">
      {slide.iconUrl ? (
        <div className="mx-auto size-16 overflow-hidden border border-border/60 bg-background shadow-[0_14px_36px_-14px_rgba(255,62,62,0.40)] sm:size-20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slide.iconUrl}
            alt=""
            aria-hidden
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}
      <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-primary">
        That&apos;s a wrap
      </p>
      <h2 className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
        <span className="animate-gradient-x bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D,#FF8C42)] bg-[length:200%_auto] bg-clip-text text-transparent">
          {goalReached ? "We did it." : "Thanks to everyone who chipped in."}
        </span>
      </h2>

      <div className="mx-auto grid max-w-2xl grid-cols-3 divide-x divide-border/60 border border-border/60 bg-background/72 backdrop-blur-sm">
        <FinalStat
          label="Raised"
          value={
            reduceMotion ? (
              <>₱{slide.raisedAmount.toLocaleString()}</>
            ) : (
              <AnimatedCounter
                target={slide.raisedAmount}
                prefix="₱"
                duration={1.6}
                delay={0.2}
              />
            )
          }
        />
        <FinalStat
          label="Donors"
          value={
            reduceMotion ? (
              slide.donorCount.toLocaleString()
            ) : (
              <AnimatedCounter
                target={slide.donorCount}
                duration={1.4}
                delay={0.35}
              />
            )
          }
        />
        <FinalStat
          label="Days active"
          value={
            reduceMotion ? (
              slide.daysActive.toLocaleString()
            ) : (
              <AnimatedCounter
                target={slide.daysActive}
                duration={1.4}
                delay={0.5}
              />
            )
          }
        />
      </div>

      <p className="mx-auto max-w-md text-sm text-muted-foreground">
        Thanks for being part of the story behind{" "}
        <span className="text-foreground">{slide.campaignTitle}</span>.
      </p>

      <div className="flex justify-center">
        <Button
          type="button"
          className="relative h-11 overflow-hidden rounded-none border border-primary/80 px-6 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(255,62,62,0.32)] hover:shadow-[0_18px_36px_rgba(255,62,62,0.42)]"
          onClick={onClose}
        >
          <span
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.16),transparent_45%,rgba(0,0,0,0.10)_100%)]"
          />
          <span className="relative">Close recap</span>
        </Button>
      </div>
    </div>
  );
}

type FinalStatProps = {
  label: string;
  value: React.ReactNode;
};

function FinalStat({ label, value }: FinalStatProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 px-2 py-5 sm:px-4">
      <span className="text-2xl font-semibold tabular-nums tracking-[-0.02em] sm:text-3xl">
        {value}
      </span>
      <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </span>
    </div>
  );
}
