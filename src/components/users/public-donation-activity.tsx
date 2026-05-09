import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import type { DonationStatus } from "@/constants/campaigns";
import type { PublicDonationActivity } from "@/types/user-profile";

type PublicDonationActivityProps = {
  donations: readonly PublicDonationActivity[];
};

const STATUS_BADGE_CLASSNAMES: Record<DonationStatus, string> = {
  pending: "border-amber-500/25 bg-amber-500/10 text-amber-700",
  active: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700",
  inactive: "border-border bg-background/70 text-muted-foreground",
  rejected: "border-rose-500/25 bg-rose-500/10 text-rose-600",
  completed: "border-border bg-background/70 text-muted-foreground",
};

const DONATION_ITEM_CLASSNAMES: Record<DonationStatus, string> = {
  pending:
    "border-amber-300/40 bg-[linear-gradient(140deg,rgba(245,158,11,0.10),rgba(255,255,255,0.96)_60%)] hover:border-amber-300/55 hover:bg-[linear-gradient(140deg,rgba(245,158,11,0.16),rgba(255,255,255,0.99)_64%)]",
  active:
    "border-primary/18 bg-[linear-gradient(140deg,rgba(234,64,52,0.08),rgba(255,255,255,0.95)_58%)] hover:border-primary/35 hover:bg-[linear-gradient(140deg,rgba(234,64,52,0.12),rgba(255,255,255,0.98)_62%)]",
  inactive:
    "border-border/50 bg-[linear-gradient(140deg,rgba(115,115,115,0.06),rgba(255,255,255,0.96)_60%)] hover:border-border/70 hover:bg-[linear-gradient(140deg,rgba(115,115,115,0.10),rgba(255,255,255,0.99)_64%)]",
  rejected:
    "border-rose-300/40 bg-[linear-gradient(140deg,rgba(244,63,94,0.10),rgba(255,255,255,0.96)_60%)] hover:border-rose-300/55 hover:bg-[linear-gradient(140deg,rgba(244,63,94,0.16),rgba(255,255,255,0.99)_64%)]",
  completed:
    "border-rose-200/40 bg-[linear-gradient(140deg,rgba(255,107,157,0.08),rgba(255,255,255,0.96)_60%)] hover:border-rose-300/45 hover:bg-[linear-gradient(140deg,rgba(255,107,157,0.12),rgba(255,255,255,0.99)_64%)]",
};

function formatPublicDate(date: string): string {
  const parsed = date.includes("T")
    ? new Date(date)
    : new Date(`${date}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-PH", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export function PublicDonationActivity({
  donations,
}: PublicDonationActivityProps) {
  if (donations.length === 0) {
    return (
      <div className="border border-dashed border-border/60 bg-background/55 p-6 text-sm text-muted-foreground">
        No public donations yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {donations.map((donation) => (
        <Link
          key={donation.id}
          href={`/campaigns/${donation.campaignId}`}
          className={`group relative block overflow-hidden border p-4 backdrop-blur-sm transition-colors ${DONATION_ITEM_CLASSNAMES[donation.campaignStatus]}`}
        >
          <div className="pointer-events-none absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary via-[#ff8c42] to-[#ff6b9d]" />
          <div className="pointer-events-none absolute right-0 top-0 h-16 w-16 bg-[radial-gradient(circle,rgba(255,255,255,0.8)_0%,rgba(255,255,255,0)_72%)]" />
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                className={STATUS_BADGE_CLASSNAMES[donation.campaignStatus]}
              >
                {donation.campaignStatus}
              </Badge>
              <span className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
                {formatPublicDate(donation.date)}
              </span>
            </div>

            <div>
              <p className="text-lg font-semibold tracking-[-0.02em] text-primary/90">
                ₱{donation.amount.toLocaleString()}
              </p>
              <h2 className="mt-1 text-sm font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
                {donation.campaignTitle}
              </h2>
              {donation.message && (
                <p className="mt-1 text-xs italic leading-relaxed text-muted-foreground">
                  &ldquo;{donation.message}&rdquo;
                </p>
              )}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
