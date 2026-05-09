import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import type { PublicDonationActivity } from "@/types/user-profile";

type PublicDonationActivityProps = {
  donations: readonly PublicDonationActivity[];
};

const STATUS_BADGE_CLASSNAMES: Record<
  PublicDonationActivity["campaignStatus"],
  string
> = {
  pending: "border-amber-500/25 bg-amber-500/10 text-amber-700",
  active: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700",
  inactive: "border-border bg-background/70 text-muted-foreground",
  rejected: "border-rose-500/25 bg-rose-500/10 text-rose-600",
  completed: "border-border bg-background/70 text-muted-foreground",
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
        <article
          key={donation.id}
          className="border border-border/70 bg-background/72 p-4 backdrop-blur-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-2">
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
                <p className="text-lg font-semibold tracking-[-0.02em]">
                  ₱{donation.amount.toLocaleString()}
                </p>
                <Link
                  href={`/campaigns/${donation.campaignId}`}
                  className="mt-1 block text-sm font-medium text-foreground transition-colors hover:text-primary"
                >
                  {donation.campaignTitle}
                </Link>
                {donation.message && (
                  <p className="mt-1 text-xs italic leading-relaxed text-muted-foreground">
                    &ldquo;{donation.message}&rdquo;
                  </p>
                )}
              </div>
            </div>

            <Link
              href={`/campaigns/${donation.campaignId}`}
              className="text-xs font-medium uppercase tracking-[0.16em] text-primary transition-colors hover:text-primary/80"
            >
              View campaign
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
