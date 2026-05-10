"use client";

import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import { GRAIN_TEXTURE } from "@/constants/landing";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { AnimatedCounter } from "@/components/landing/animated-counter";

type CampaignCompletionCelebrationProps = {
  open: boolean;
  campaignTitle: string;
  raisedAmount: number;
  donorCount: number;
  daysActive: number;
  onClose: () => void;
  onWriteThankYou: () => void;
};

const CONFETTI_COLORS = ["#FF8C42", "#FF3E3E", "#FF6B9D", "#10B981", "#FACC15"];

function fireCompletionConfetti(): void {
  if (typeof window === "undefined") {
    return;
  }

  const defaults = {
    colors: CONFETTI_COLORS,
    ticks: 220,
    scalar: 1.05,
    zIndex: 100,
  };

  confetti({
    ...defaults,
    particleCount: 110,
    spread: 75,
    startVelocity: 48,
    origin: { x: 0.5, y: 0.55 },
  });

  window.setTimeout(() => {
    confetti({
      ...defaults,
      particleCount: 70,
      angle: 60,
      spread: 60,
      startVelocity: 52,
      origin: { x: 0, y: 0.7 },
    });
    confetti({
      ...defaults,
      particleCount: 70,
      angle: 120,
      spread: 60,
      startVelocity: 52,
      origin: { x: 1, y: 0.7 },
    });
  }, 200);
}

function formatCurrency(value: number): string {
  return `₱${value.toLocaleString()}`;
}

export function CampaignCompletionCelebration({
  open,
  campaignTitle,
  raisedAmount,
  donorCount,
  daysActive,
  onClose,
  onWriteThankYou,
}: CampaignCompletionCelebrationProps) {
  const reduceMotion = usePrefersReducedMotion();
  const primaryCtaRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    if (!reduceMotion) {
      fireCompletionConfetti();
    }
    primaryCtaRef.current?.focus();
  }, [open, reduceMotion]);

  useEffect(() => {
    if (!open) return;
    const handler = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handler);
    return () => {
      window.removeEventListener("keydown", handler);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal
          aria-label="Campaign complete"
          className="fixed inset-0 z-[60] flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-background/95 backdrop-blur-xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-soft-light"
            style={{
              backgroundImage: GRAIN_TEXTURE,
              backgroundRepeat: "repeat",
              backgroundSize: "180px 180px",
            }}
          />

          <motion.div
            className="relative w-full max-w-[34rem] border border-border/70 bg-background/85 px-6 py-8 text-center shadow-[0_40px_80px_-20px_rgba(0,0,0,0.35)] backdrop-blur-md sm:px-10 sm:py-12"
            initial={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }
            }
            animate={
              reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            transition={
              reduceMotion
                ? { duration: 0.2 }
                : { type: "spring", stiffness: 220, damping: 22, delay: 0.05 }
            }
          >
            <motion.div
              className="relative mx-auto mb-5 inline-flex size-20 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 sm:size-24"
              initial={
                reduceMotion ? { opacity: 0 } : { scale: 0.4, opacity: 0 }
              }
              animate={reduceMotion ? { opacity: 1 } : { scale: 1, opacity: 1 }}
              transition={
                reduceMotion
                  ? { duration: 0.25, delay: 0.05 }
                  : {
                      type: "spring",
                      stiffness: 260,
                      damping: 16,
                      delay: 0.15,
                    }
              }
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 rounded-full bg-emerald-500/20 blur-2xl"
              />
              <HugeiconsIcon icon={CheckmarkCircle02Icon} size={44} />
            </motion.div>

            <motion.h2
              className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl"
              initial={reduceMotion ? { opacity: 0 } : { y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: reduceMotion ? 0.2 : 0.35,
                delay: reduceMotion ? 0.1 : 0.25,
              }}
            >
              Campaign complete.
            </motion.h2>

            <motion.p
              className="mx-auto mt-3 max-w-md text-sm text-muted-foreground sm:text-base"
              initial={reduceMotion ? { opacity: 0 } : { y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: reduceMotion ? 0.2 : 0.35,
                delay: reduceMotion ? 0.15 : 0.35,
              }}
            >
              Thanks to{" "}
              <span className="text-foreground/85">
                {donorCount.toLocaleString()}
              </span>{" "}
              {donorCount === 1 ? "donor" : "donors"}, you raised{" "}
              <span className="text-foreground/85">
                {formatCurrency(raisedAmount)}
              </span>{" "}
              for <span className="text-foreground/85">{campaignTitle}</span>.
            </motion.p>

            <motion.div
              className="mt-7 grid grid-cols-3 divide-x divide-border/60 border border-border/60 bg-background/60"
              initial={reduceMotion ? { opacity: 0 } : { y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: reduceMotion ? 0.2 : 0.4,
                delay: reduceMotion ? 0.2 : 0.5,
              }}
            >
              <CelebrationStat
                label="Raised"
                value={
                  reduceMotion ? (
                    formatCurrency(raisedAmount)
                  ) : (
                    <AnimatedCounter
                      target={raisedAmount}
                      prefix="₱"
                      duration={1.6}
                      delay={0.55}
                    />
                  )
                }
              />
              <CelebrationStat
                label="Donors"
                value={
                  reduceMotion ? (
                    donorCount.toLocaleString()
                  ) : (
                    <AnimatedCounter
                      target={donorCount}
                      duration={1.4}
                      delay={0.7}
                    />
                  )
                }
              />
              <CelebrationStat
                label="Days active"
                value={
                  reduceMotion ? (
                    daysActive.toLocaleString()
                  ) : (
                    <AnimatedCounter
                      target={daysActive}
                      duration={1.4}
                      delay={0.85}
                    />
                  )
                }
              />
            </motion.div>

            <motion.div
              className="mt-7 flex flex-col-reverse items-stretch gap-2 sm:flex-row sm:justify-center"
              initial={reduceMotion ? { opacity: 0 } : { y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: reduceMotion ? 0.2 : 0.35,
                delay: reduceMotion ? 0.25 : 0.7,
              }}
            >
              <Button
                type="button"
                variant="outline"
                className="rounded-none"
                onClick={onClose}
              >
                Close
              </Button>
              <Button
                ref={primaryCtaRef}
                type="button"
                className="rounded-none"
                onClick={onWriteThankYou}
              >
                Write a thank-you update
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

type CelebrationStatProps = {
  label: string;
  value: React.ReactNode;
};

function CelebrationStat({ label, value }: CelebrationStatProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 px-2 py-4 sm:px-4">
      <span className="text-xl font-semibold tabular-nums tracking-[-0.02em] sm:text-2xl">
        {value}
      </span>
      <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </span>
    </div>
  );
}
