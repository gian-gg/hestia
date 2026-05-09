"use client";

import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Megaphone01Icon } from "@hugeicons/core-free-icons";

import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import type {
  CampaignMilestone,
  CampaignMilestoneType,
} from "@/constants/campaigns";

type CampaignUpdatesTimelineProps = {
  milestones: readonly CampaignMilestone[];
  /** Fallback origin date when no `started` milestone exists yet. */
  createdAt?: string;
};

type TimelineEntry = {
  date: string;
  text: string;
  key: string;
  type: CampaignMilestoneType;
};

const MILESTONE_LABEL: Record<CampaignMilestoneType, string> = {
  started: "Campaign started",
  verified: "Verified by Hestia",
  completed: "Campaign completed",
  edited: "Campaign details updated",
  "goal-25": "25% of goal raised",
  "goal-50": "Halfway to the goal",
  "goal-75": "75% of goal raised",
  "goal-100": "Goal reached",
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
  milestones,
  createdAt,
}: CampaignUpdatesTimelineProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  const milestoneEntries: TimelineEntry[] = milestones.map((milestone) => ({
    key: `milestone-${milestone.id}`,
    date: milestone.occurredAt,
    text: MILESTONE_LABEL[milestone.type],
    type: milestone.type,
  }));

  const hasStartedMilestone = milestones.some((m) => m.type === "started");
  const fallbackOrigin: TimelineEntry[] =
    !hasStartedMilestone && createdAt
      ? [
          {
            key: "milestone-origin-fallback",
            date: createdAt,
            text: MILESTONE_LABEL.started,
            type: "started",
          },
        ]
      : [];

  const entries: readonly TimelineEntry[] = [
    ...milestoneEntries,
    ...fallbackOrigin,
  ].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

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
          {entries.length} milestone{entries.length === 1 ? "" : "s"}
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
            No milestones yet
          </p>
          <p className="mt-1 max-w-xs text-xs text-muted-foreground/60">
            Campaign milestones — verification, completion, and other key events
            — will land here as the campaign progresses.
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
              key={entry.key}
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
                      ? "bg-amber-500/80 ring-2 ring-amber-500/20"
                      : "bg-amber-500/60 ring-1 ring-amber-500/20"
                  }`}
                />
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {formatTimelineDate(entry.date)}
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
