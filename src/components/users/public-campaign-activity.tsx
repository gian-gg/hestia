import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import type { ActiveDonation } from "@/constants/campaigns";

type PublicCampaignActivityProps = {
  campaigns: readonly ActiveDonation[];
};

const STATUS_BADGE_CLASSNAMES: Record<ActiveDonation["status"], string> = {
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

export function PublicCampaignActivity({
  campaigns,
}: PublicCampaignActivityProps) {
  if (campaigns.length === 0) {
    return (
      <div className="border border-dashed border-border/60 bg-background/55 p-6 text-sm text-muted-foreground">
        No public campaigns yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {campaigns.map((campaign) => (
        <article
          key={campaign.id}
          className="border border-border/70 bg-background/72 p-4 backdrop-blur-sm"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className={STATUS_BADGE_CLASSNAMES[campaign.status]}>
                  {campaign.status}
                </Badge>
                <span className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
                  {campaign.category}
                </span>
                <span className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
                  {formatPublicDate(campaign.createdAt)}
                </span>
              </div>

              <div>
                <p className="text-lg font-semibold tracking-[-0.02em]">
                  ₱{campaign.raisedAmount.toLocaleString()}
                </p>
                <Link
                  href={`/campaigns/${campaign.id}`}
                  className="mt-1 block text-sm font-medium text-foreground transition-colors hover:text-primary"
                >
                  {campaign.title}
                </Link>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground">
                  {campaign.description}
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Goal
              </p>
              <p className="mt-1 text-xs font-medium">
                ₱{campaign.targetAmount.toLocaleString()}
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {campaign.status === "completed" ? "Completed" : "Days Left"}
              </p>
              <p className="mt-1 text-xs font-medium">
                {campaign.status === "completed"
                  ? "Done"
                  : String(campaign.daysLeft)}
              </p>
              <Link
                href={`/campaigns/${campaign.id}`}
                className="mt-3 inline-block text-xs font-medium uppercase tracking-[0.16em] text-primary transition-colors hover:text-primary/80"
              >
                View campaign
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
