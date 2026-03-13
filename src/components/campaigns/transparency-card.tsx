"use client";

import { Badge } from "@/components/ui/badge";
import {
  getDonationTransparency,
  type DonationTransparencyEvent,
  type DonationTransparencyStatus,
} from "@/constants/donation-transparency";
import type { ActiveDonation } from "@/constants/campaigns";

type TransparencyCardProps = {
  donation: ActiveDonation;
};

const STATUS_STYLES: Record<
  DonationTransparencyStatus,
  {
    badgeClassName: string;
    dotClassName: string;
    label: string;
  }
> = {
  anchored: {
    badgeClassName: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700",
    dotClassName: "bg-emerald-500",
    label: "Anchored",
  },
  syncing: {
    badgeClassName: "border-primary/25 bg-primary/10 text-primary",
    dotClassName: "bg-primary",
    label: "Syncing",
  },
  queued: {
    badgeClassName: "border-border bg-background/70 text-muted-foreground",
    dotClassName: "bg-muted-foreground",
    label: "Queued",
  },
};

function formatAnchorDate(date: string): string {
  return new Date(date).toLocaleDateString("en-PH", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function ProofEventRow({ event }: { event: DonationTransparencyEvent }) {
  const statusStyle = STATUS_STYLES[event.status];

  return (
    <div className="grid gap-2 border-t border-border/35 py-3 first:border-t-0 first:pt-0 last:pb-0">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-foreground">{event.label}</p>
          <p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">
            {event.details}
          </p>
        </div>
        <Badge className={statusStyle.badgeClassName}>
          {statusStyle.label}
        </Badge>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground/80">
        <span className="inline-flex items-center gap-1.5">
          <span
            className={`h-1.5 w-1.5 rounded-full ${statusStyle.dotClassName}`}
          />
          {formatAnchorDate(event.date)}
        </span>
      </div>
    </div>
  );
}

export function TransparencyCard({ donation }: TransparencyCardProps) {
  const transparency = getDonationTransparency(donation);

  return (
    <div className="border border-border/70 bg-background p-4 sm:p-5">
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-primary/80">
              Transparency
            </p>
            <div>
              <h2 className="text-sm font-semibold tracking-[-0.02em] text-foreground sm:text-[0.96rem]">
                Public proof for the records that matter
              </h2>
              <p className="mt-1 max-w-[38ch] text-[0.72rem] leading-relaxed text-foreground/72 sm:text-xs">
                Donations, milestones, and delivery checkpoints are mirrored to
                a public proof log. Private donor details and raw evidence stay
                offchain.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {[
            {
              label: "Status",
              value: transparency.anchorStatus,
            },
            {
              label: "Last Anchor",
              value: formatAnchorDate(transparency.lastAnchoredAt),
            },
            {
              label: "Protected Records",
              value: transparency.recordsProtected.toLocaleString(),
            },
            {
              label: "Public Scope",
              value: transparency.scope,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="border border-border/45 bg-muted/30 p-2.5"
            >
              <p className="text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                {item.label}
              </p>
              <p className="mt-1 text-[0.72rem] font-medium leading-snug text-foreground sm:text-xs">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="border border-border/45 bg-muted/30 p-3">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Recent Proof Activity
            </p>
          </div>

          <div className="space-y-0">
            {transparency.events.map((event) => (
              <ProofEventRow
                key={`${event.date}-${event.label}`}
                event={event}
              />
            ))}
          </div>
        </div>

        <div className="border border-border/45 bg-muted/30 p-3">
          <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            What This Means
          </p>
          <p className="mt-2 text-xs leading-relaxed text-foreground/78">
            You can use this section to confirm that important campaign updates
            were publicly logged and not quietly changed later. Personal donor
            details and raw proof files are kept private.
          </p>
        </div>
      </div>
    </div>
  );
}
