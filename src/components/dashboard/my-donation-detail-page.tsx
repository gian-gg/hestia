"use client";

import Link from "next/link";
import {
  ArrowLeft02Icon,
  ArrowUpRight01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { CampaignAnalytics } from "@/lib/campaigns";
import { formatCampaignDate } from "@/lib/campaigns";
import type { ResolvedMyDonationDetail } from "@/lib/my-donations";

type MyDonationDetailPageProps = {
  detail: ResolvedMyDonationDetail;
  analytics: CampaignAnalytics;
};

const STATUS_STYLES: Record<
  ResolvedMyDonationDetail["campaign"]["status"],
  { className: string; label: string }
> = {
  pending: {
    className: "border-amber-500/25 bg-amber-500/10 text-amber-700",
    label: "Pending",
  },
  active: {
    className: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700",
    label: "Active",
  },
  inactive: {
    className: "border-border bg-background/70 text-muted-foreground",
    label: "Inactive",
  },
  rejected: {
    className: "border-rose-500/25 bg-rose-500/10 text-rose-600",
    label: "Rejected",
  },
  completed: {
    className: "border-border bg-background/70 text-muted-foreground",
    label: "Completed",
  },
};

function formatCurrency(value: number): string {
  return `₱${value.toLocaleString()}`;
}

function formatReceiptId(id: string): string {
  return `HST-${id.replace(/-/g, "").slice(0, 8).toUpperCase()}`;
}

export function MyDonationDetailPage({
  detail,
  analytics,
}: MyDonationDetailPageProps) {
  const { campaign, donation, formattedDonatedAt, paymentModeLabel } = detail;
  const statusStyle = STATUS_STYLES[campaign.status];
  const progressWidth = `${String(analytics.progressPercentage)}%`;

  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-10 sm:py-8">
      <div className="space-y-6">
        <Link
          href="/app/my-donations"
          className="group inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <HugeiconsIcon
            icon={ArrowLeft02Icon}
            className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
          />
          Back to my donations
        </Link>

        {/* Donation summary */}
        <div className="border border-border/70 bg-background/72 p-5 backdrop-blur-sm sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className={statusStyle.className}>{statusStyle.label}</Badge>
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {paymentModeLabel}
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {formattedDonatedAt}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            {formatCurrency(donation.amount)}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Contributed to{" "}
            <Link
              href={`/campaigns/${campaign.id}`}
              className="font-medium text-foreground hover:text-primary"
            >
              {campaign.title}
            </Link>{" "}
            · Organized by {campaign.organizer.name}
          </p>

          <div className="mt-6">
            <Button asChild variant="outline" className="rounded-none">
              <Link
                href={`/campaigns/${campaign.id}`}
                className="inline-flex items-center gap-1.5"
              >
                View campaign
                <HugeiconsIcon
                  icon={ArrowUpRight01Icon}
                  className="h-3.5 w-3.5"
                />
              </Link>
            </Button>
          </div>
        </div>

        {/* Campaign progress */}
        <div className="border border-border/70 bg-background/72 p-5 backdrop-blur-sm sm:p-6">
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary/80">
                Campaign progress
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em]">
                {formatCurrency(campaign.raisedAmount)}
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">
              of {formatCurrency(campaign.targetAmount)}
            </p>
          </div>

          <div className="mt-4 h-2 w-full overflow-hidden bg-border/60">
            <div
              className={`h-full ${
                campaign.status === "active"
                  ? "bg-gradient-to-r from-primary/75 via-[#ff8c42] to-[#ff6b9d]"
                  : "bg-muted-foreground/40"
              }`}
              style={{ width: progressWidth }}
            />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Stat
              label="Your donation"
              value={formatCurrency(donation.amount)}
            />
            <Stat label="Progress" value={`${analytics.progressPercentage}%`} />
            <Stat label="Donors" value={campaign.donorCount.toLocaleString()} />
            <Stat
              label={campaign.status === "completed" ? "Status" : "Days left"}
              value={
                campaign.status === "completed"
                  ? "Done"
                  : String(campaign.daysLeft)
              }
            />
          </div>
        </div>

        {/* Receipt details */}
        <div className="border border-border/70 bg-background/72 p-5 backdrop-blur-sm sm:p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary/80">
            Receipt
          </p>
          <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
            <Row label="Receipt ID" value={formatReceiptId(donation.id)} />
            <Row label="Payment method" value={paymentModeLabel} />
            <Row label="Donated on" value={formattedDonatedAt} />
            <Row
              label="Latest campaign activity"
              value={formatCampaignDate(analytics.latestActivityDate)}
            />
          </dl>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-border/45 bg-background/65 p-3">
      <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-lg font-semibold tracking-[-0.01em]">{value}</p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border/45 pb-2 last:border-b-0 last:pb-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="truncate font-medium" title={value}>
        {value}
      </dd>
    </div>
  );
}
