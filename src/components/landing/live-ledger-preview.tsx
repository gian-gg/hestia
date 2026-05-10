"use client";

import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkBadge01Icon } from "@hugeicons/core-free-icons";

import { ACTIVE_DONATIONS } from "@/constants/campaigns";
import { GRAIN_TEXTURE } from "@/constants/landing";

import { SectionShell } from "./section-shell";

type LedgerEntry = {
  id: string;
  donor: string;
  amount: number;
  campaign: string;
  organizer: string;
  timeAgo: string;
};

const TIME_AGO = [
  "just now",
  "1m ago",
  "3m ago",
  "6m ago",
  "12m ago",
  "18m ago",
  "27m ago",
  "42m ago",
];

function buildLedger(): readonly LedgerEntry[] {
  const entries: LedgerEntry[] = [];
  let i = 0;
  for (const campaign of ACTIVE_DONATIONS) {
    for (const donor of campaign.donors.slice(0, 3)) {
      entries.push({
        id: `${campaign.id}-${donor.name}-${i}`,
        donor: donor.name,
        amount: donor.amount,
        campaign: campaign.title,
        organizer: campaign.organizer.name,
        timeAgo: TIME_AGO[i % TIME_AGO.length],
      });
      i += 1;
      if (entries.length >= 8) return entries;
    }
  }
  return entries;
}

type LiveLedgerPreviewProps = {
  shouldReduceMotion: boolean;
};

export function LiveLedgerPreview({
  shouldReduceMotion,
}: LiveLedgerPreviewProps) {
  const ledger = buildLedger();

  return (
    <SectionShell
      id="ledger"
      index="05"
      kicker="The public ledger"
      glow="center"
      title={
        <>
          Every peso accounted for —{" "}
          <span className="bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D)] bg-clip-text text-transparent">
            in the open.
          </span>
        </>
      }
      description="A live look at the kind of trail every Hestia campaign exposes by default. No request needed, no PDF on the way."
    >
      <div className="relative overflow-hidden bg-background/78 ring-1 ring-foreground/10 shadow-[0_40px_80px_-48px_rgba(255,62,62,0.35)] backdrop-blur-sm">
        {/* Top gradient accent line */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#FF8C42,#FF3E3E,#FF6B9D,transparent)]"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-soft-light"
          style={{
            backgroundImage: GRAIN_TEXTURE,
            backgroundRepeat: "repeat",
            backgroundSize: "220px 220px",
          }}
        />
        <header className="relative flex items-center justify-between border-b border-border/60 px-5 py-3">
          <div className="flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase text-muted-foreground">
            <span className="relative flex size-2">
              <span
                aria-hidden
                className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60"
              />
              <span className="relative size-2 rounded-full bg-emerald-500" />
            </span>
            <span>Live · Public ledger</span>
          </div>
          <span className="text-[10px] tracking-[0.18em] uppercase text-muted-foreground">
            Last 8 contributions
          </span>
        </header>
        <ul className="relative divide-y divide-border/60">
          {ledger.map((entry, index) => (
            <motion.li
              key={entry.id}
              className="grid grid-cols-[auto_1fr_auto] items-center gap-4 px-5 py-3 text-xs sm:text-[13px]"
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.45, delay: index * 0.04, ease: "easeOut" }
              }
            >
              <span className="flex items-center gap-1.5 text-emerald-600">
                <HugeiconsIcon
                  icon={CheckmarkBadge01Icon}
                  className="size-3.5"
                />
                <span className="text-[10px] tracking-[0.16em] uppercase text-muted-foreground">
                  {entry.timeAgo}
                </span>
              </span>
              <div className="min-w-0 truncate">
                <span className="font-medium text-foreground">
                  {entry.donor}
                </span>
                <span className="text-muted-foreground"> donated to </span>
                <span className="font-medium text-foreground">
                  {entry.campaign}
                </span>
                <span className="text-muted-foreground">
                  {" "}
                  · {entry.organizer}
                </span>
              </div>
              <span className="font-mono text-sm font-semibold tracking-tight text-foreground tabular-nums">
                ₱{entry.amount.toLocaleString()}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </SectionShell>
  );
}
