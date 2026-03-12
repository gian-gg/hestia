import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ACTIVE_DONATIONS,
  type ActiveDonation,
  type DonationStatus,
} from "@/constants/donations";
import type { MyDonationHistoryItem } from "@/constants/dashboard";

type DonationHistoryProps = {
  donations: readonly MyDonationHistoryItem[];
};

const PAYMENT_MODE_LABELS: Record<
  MyDonationHistoryItem["paymentMode"],
  string
> = {
  ewallet: "E-Wallet",
  card: "Debit / Credit Card",
  bank: "Bank Transfer",
};

const STATUS_BADGE_CLASSNAMES: Record<DonationStatus, string> = {
  active: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700",
  urgent: "border-red-500/25 bg-red-500/10 text-red-600",
  completed: "border-border bg-background/70 text-muted-foreground",
};

function formatDonationDate(date: string): string {
  return new Intl.DateTimeFormat("en-PH", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00Z`));
}

function getCampaignLookup(): ReadonlyMap<string, ActiveDonation> {
  return new Map(
    ACTIVE_DONATIONS.map((campaign) => [campaign.id, campaign] as const),
  );
}

export function DonationHistory({ donations }: DonationHistoryProps) {
  const campaignLookup = getCampaignLookup();
  const sortedDonations = [...donations].sort((left, right) =>
    right.donatedAt.localeCompare(left.donatedAt),
  );

  if (sortedDonations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center border border-dashed border-border/60 py-16 text-center">
        <p className="text-sm font-medium text-muted-foreground">
          No donations yet
        </p>
        <p className="mt-1 text-xs text-muted-foreground/60">
          Your contribution history will appear here after you start donating.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        {sortedDonations.length} donation
        {sortedDonations.length === 1 ? "" : "s"} recorded
      </p>

      <div className="space-y-2">
        {sortedDonations.map((donation) => {
          const campaign = campaignLookup.get(donation.campaignId);

          if (!campaign) {
            return null;
          }

          return (
            <article
              key={donation.id}
              className="border border-border/70 bg-background/72 p-4 backdrop-blur-sm"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className={STATUS_BADGE_CLASSNAMES[campaign.status]}>
                      {campaign.status}
                    </Badge>
                    <span className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
                      {PAYMENT_MODE_LABELS[donation.paymentMode]}
                    </span>
                    <span className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
                      {formatDonationDate(donation.donatedAt)}
                    </span>
                  </div>

                  <div>
                    <p className="text-lg font-semibold tracking-[-0.02em]">
                      ₱{donation.amount.toLocaleString()}
                    </p>
                    <h2 className="mt-1 text-sm font-medium leading-snug text-foreground">
                      {campaign.title}
                    </h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Organizer: {campaign.organizer.name}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5 text-center sm:grid-cols-3 lg:w-[18rem]">
                  <div className="border border-border/45 bg-background/65 p-2.5">
                    <p className="text-[9px] tracking-[0.14em] uppercase text-muted-foreground">
                      Payment
                    </p>
                    <p className="mt-1 text-xs font-medium">
                      {PAYMENT_MODE_LABELS[donation.paymentMode]}
                    </p>
                  </div>
                  <div className="border border-border/45 bg-background/65 p-2.5">
                    <p className="text-[9px] tracking-[0.14em] uppercase text-muted-foreground">
                      Updates
                    </p>
                    <p className="mt-1 text-xs font-medium">
                      {donation.notificationEnabled ? "On" : "Off"}
                    </p>
                  </div>
                  <div className="border border-border/45 bg-background/65 p-2.5 col-span-2 sm:col-span-1">
                    <p className="text-[9px] tracking-[0.14em] uppercase text-muted-foreground">
                      Campaign
                    </p>
                    <Button
                      asChild
                      variant="ghost"
                      className="mt-1 h-auto px-0 py-0 text-xs"
                    >
                      <Link href={`/donations/${campaign.id}`}>
                        View Details
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
