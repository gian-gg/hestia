"use client";

import { Badge } from "@/components/ui/badge";
import {
  getDonationTransparency,
  type DonationTransparencyEvent,
  type DonationTransparencyStatus,
} from "@/constants/donation-transparency";
import type { ActiveDonation } from "@/constants/campaigns";
import {
  formatCompactIdentifier,
  getCampaignWeb3Preview,
} from "@/constants/web3-preview";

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
        <span>Ref {event.reference}</span>
      </div>
    </div>
  );
}

export function TransparencyCard({ donation }: TransparencyCardProps) {
  const transparency = getDonationTransparency(donation);
  const web3Preview = getCampaignWeb3Preview(donation.id);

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
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-emerald-500/25 bg-emerald-500/10 text-emerald-700">
              {transparency.network}
            </Badge>
            <Badge
              variant="outline"
              className="border-primary/25 bg-primary/8 text-primary"
            >
              {web3Preview.walletDonationEnabled
                ? "Wallet payments available"
                : "Public proof live"}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-3">
          {[
            {
              label: "Status",
              value: transparency.anchorStatus,
            },
            {
              label: "Network",
              value: transparency.network,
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
            {
              label: "Registry",
              value: formatCompactIdentifier(web3Preview.registryAddress),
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

        {web3Preview.walletDonationEnabled && (
          <div className="grid gap-2 border border-primary/20 bg-[linear-gradient(145deg,rgba(255,62,62,0.08),rgba(255,140,66,0.08),rgba(255,255,255,0.98))] p-3 sm:grid-cols-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-primary/80">
                Payment Options
              </p>
              <p className="mt-1 text-xs font-medium text-foreground">
                {web3Preview.settlementModel}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-primary/80">
                Accepted Tokens
              </p>
              <p className="mt-1 text-xs font-medium text-foreground">
                {web3Preview.acceptedTokens.join(", ")}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-primary/80">
                Treasury
              </p>
              <p className="mt-1 text-xs font-medium text-foreground">
                {formatCompactIdentifier(web3Preview.treasuryAddress)}
              </p>
            </div>
          </div>
        )}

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

        <div className="grid gap-2 sm:grid-cols-2">
          <div className="border border-border/45 bg-muted/30 p-3">
            <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Event Hash
            </p>
            <p className="mt-2 break-all font-mono text-[11px] leading-relaxed text-foreground/78">
              {transparency.eventHash}
            </p>
          </div>
          <div className="border border-border/45 bg-muted/30 p-3">
            <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Audit Root
            </p>
            <p className="mt-2 break-all font-mono text-[11px] leading-relaxed text-foreground/78">
              {transparency.auditRoot}
            </p>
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
