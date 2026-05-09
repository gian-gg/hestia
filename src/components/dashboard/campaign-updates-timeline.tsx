"use client";

import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Megaphone01Icon } from "@hugeicons/core-free-icons";

import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import type { DonationUpdate } from "@/constants/campaigns";

type CampaignUpdatesTimelineProps = {
  updates: readonly DonationUpdate[];
  createdAt?: string;
};

type TimelineEntry = {
  date: string;
  text: string;
  isOrigin?: boolean;
};

function formatTimelineDate(date: string): string {
  const parsed = date.includes("T")
    ? new Date(date)
    : new Date(`${date}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-PH", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}

export function CampaignUpdatesTimeline({
  updates,
  createdAt,
}: CampaignUpdatesTimelineProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  const entries: readonly TimelineEntry[] = createdAt
    ? [
        ...updates.map((update) => ({
          date: update.createdAt,
          text: update.title,
        })),
        { date: createdAt, text: "Campaign started", isOrigin: true },
      ]
    : updates.map((update) => ({ date: update.createdAt, text: update.title }));

  return (
    <div className="border border-border/70 bg-background/72 p-5 backdrop-blur-sm sm:p-6">
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary/80">
            Activity
          </p>
          <h3 className="mt-1 text-lg font-semibold tracking-[-0.02em]">
            Campaign Timeline
          </h3>
        </div>
        <span className="text-xs text-muted-foreground">
          {updates.length} update{updates.length === 1 ? "" : "s"}
        </span>
      </div>

      {entries.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center border border-dashed border-border/60 px-6 py-12 text-center">
          <div
            aria-hidden
            className="mb-4 flex h-14 w-14 items-center justify-center border border-border/60 bg-background/60 text-muted-foreground/60"
          >
            <HugeiconsIcon icon={Megaphone01Icon} size={28} strokeWidth={1.4} />
          </div>
          <p className="text-sm font-medium text-muted-foreground">
            No updates yet
          </p>
          <p className="mt-1 max-w-xs text-xs text-muted-foreground/60">
            Post an update to keep donors in the loop on milestones, proof of
            spend, and progress.
          </p>
        </div>
      ) : (
        <div className="relative mt-5 space-y-0">
          <div
            aria-hidden
            className="absolute bottom-1 left-[5px] top-1 w-px bg-border/70"
          />

          {entries.map((entry, index) => (
            <motion.div
              key={`${entry.date}-${entry.text}-${index}`}
              className="relative flex gap-3 pb-5 last:pb-0"
              initial={
                shouldReduceMotion
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: -8 }
              }
              animate={{ opacity: 1, x: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.45,
                      delay: index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
            >
              <div className="relative z-10 mt-1.5 flex h-[11px] w-[11px] shrink-0 items-center justify-center">
                <div
                  className={`h-[7px] w-[7px] rounded-full ${
                    index === 0
                      ? "bg-primary ring-2 ring-primary/20"
                      : entry.isOrigin
                        ? "bg-muted-foreground/60 ring-1 ring-border"
                        : "bg-border"
                  }`}
                />
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {formatTimelineDate(entry.date)}
                  {entry.isOrigin ? (
                    <span className="ml-2 text-muted-foreground/60">
                      · Origin
                    </span>
                  ) : null}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-foreground/86">
                  {entry.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
