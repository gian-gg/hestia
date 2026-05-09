"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { TransparencyCard } from "@/components/campaigns/transparency-card";
import { CampaignUpdatesTimeline } from "@/components/dashboard/campaign-updates-timeline";
import { MyDonationCampaignTab } from "@/components/dashboard/my-donation-campaign-tab";
import { MyDonationOverviewTab } from "@/components/dashboard/my-donation-overview-tab";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCompactIdentifier } from "@/constants/web3-preview";
import type { CampaignAnalytics } from "@/lib/campaigns";
import { formatCampaignDate } from "@/lib/campaigns";
import type { ResolvedMyDonationDetail } from "@/lib/my-donations";

type MyDonationDetailPageProps = {
  detail: ResolvedMyDonationDetail;
  analytics: CampaignAnalytics;
};

type DonationDetailTab = "overview" | "campaign" | "updates" | "transparency";

const STATUS_STYLES: Record<
  ResolvedMyDonationDetail["campaign"]["status"],
  {
    badgeClassName: string;
    label: string;
  }
> = {
  pending: {
    badgeClassName: "border-amber-500/25 bg-amber-500/10 text-amber-700",
    label: "Pending",
  },
  active: {
    badgeClassName: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700",
    label: "Active",
  },
  inactive: {
    badgeClassName: "border-border bg-background/70 text-muted-foreground",
    label: "Inactive",
  },
  rejected: {
    badgeClassName: "border-rose-500/25 bg-rose-500/10 text-rose-600",
    label: "Rejected",
  },
  completed: {
    badgeClassName: "border-border bg-background/70 text-muted-foreground",
    label: "Completed",
  },
};

const TAB_COPY: Record<
  DonationDetailTab,
  {
    eyebrow: string;
    title: string;
    countLabel: string;
  }
> = {
  overview: {
    eyebrow: "Overview",
    title: "Donation Summary",
    countLabel: "Receipt and campaign context",
  },
  campaign: {
    eyebrow: "Campaign",
    title: "Campaign Details",
    countLabel: "Story and fund plan",
  },
  updates: {
    eyebrow: "Updates",
    title: "Campaign Timeline",
    countLabel: "Organizer activity feed",
  },
  transparency: {
    eyebrow: "Transparency",
    title: "Proof and Audit Trail",
    countLabel: "Public proof records",
  },
};

function formatCurrency(value: number): string {
  return `₱${value.toLocaleString()}`;
}

export function MyDonationDetailPage({
  detail,
  analytics,
}: MyDonationDetailPageProps) {
  const {
    campaign,
    donation,
    formattedDonatedAt,
    paymentModeLabel,
    paymentRailLabel,
    campaignWeb3Preview,
    walletPreview,
  } = detail;
  const [activeTab, setActiveTab] = useState<DonationDetailTab>("overview");
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const tabItems: readonly {
    id: DonationDetailTab;
    label: string;
    count: string;
  }[] = [
    {
      id: "overview",
      label: "Overview",
      count: "1",
    },
    {
      id: "campaign",
      label: "Campaign",
      count: campaign.breakdown.length.toLocaleString(),
    },
    {
      id: "updates",
      label: "Updates",
      count: campaign.updates.length.toLocaleString(),
    },
    {
      id: "transparency",
      label: "Transparency",
      count: "1",
    },
  ] as const;

  useEffect(() => {
    if (!shareFeedback) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setShareFeedback(null);
    }, 2500);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [shareFeedback]);

  const getPublicCampaignUrl = (): string =>
    new URL(`/campaigns/${campaign.id}`, window.location.origin).toString();

  const handleShare = async (): Promise<void> => {
    const shareUrl = getPublicCampaignUrl();

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${campaign.title} on Hestia`,
          text: campaign.description,
          url: shareUrl,
        });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareFeedback("Public campaign link copied.");
    } catch {
      setShareFeedback("Could not share this campaign.");
    }
  };

  const statusStyle = STATUS_STYLES[campaign.status];
  const progressWidth = `${String(analytics.progressPercentage)}%`;
  const activeTabCopy = TAB_COPY[activeTab];

  return (
    <section className="mx-auto w-full max-w-[92rem] px-4 py-6 sm:px-10 sm:py-8">
      <div className="space-y-8">
        <Link
          href="/app/my-donations"
          className="group inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="transition-transform group-hover:-translate-x-0.5">
            ←
          </span>
          Back to my donations
        </Link>

        <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
          <div className="border border-border/70 bg-background/72 p-5 backdrop-blur-sm sm:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="text-[10px] uppercase tracking-[0.18em]"
              >
                Workspace
              </Badge>
              <Badge className={statusStyle.badgeClassName}>
                {statusStyle.label}
              </Badge>
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                {paymentModeLabel}
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                {paymentRailLabel}
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                {formattedDonatedAt}
              </span>
              {walletPreview && (
                <Badge className="border-primary/20 bg-primary/10 text-primary">
                  {walletPreview.network}
                </Badge>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              {formatCurrency(donation.amount)} Donation
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Contributed to {campaign.title} · Organized by{" "}
              {campaign.organizer.name} · Started{" "}
              {formatCampaignDate(campaign.createdAt)}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <Button asChild variant="outline" className="rounded-none">
                <Link href={`/campaigns/${campaign.id}`}>View Public Page</Link>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="rounded-none"
                onClick={() => {
                  void handleShare();
                }}
              >
                Share
              </Button>
            </div>

            {shareFeedback && (
              <p className="mt-3 text-xs font-medium text-primary">
                {shareFeedback}
              </p>
            )}
          </div>

          <div className="border border-border/70 bg-background/72 p-5 backdrop-blur-sm sm:p-6">
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary/80">
                  Campaign Status
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em]">
                  {formatCurrency(campaign.raisedAmount)}
                </h2>
              </div>
              <p className="text-sm text-muted-foreground">
                of {formatCurrency(campaign.targetAmount)} target
              </p>
            </div>

            <div className="mt-4 h-2.5 w-full overflow-hidden bg-border/60">
              <div
                className={`h-full ${
                  campaign.status === "active"
                    ? "bg-gradient-to-r from-primary/70 to-primary/50"
                    : "bg-muted-foreground/40"
                }`}
                style={{ width: progressWidth }}
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              <div className="border border-border/45 bg-background/65 p-3">
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Your Donation
                </p>
                <p className="mt-1 text-lg font-semibold">
                  {formatCurrency(donation.amount)}
                </p>
              </div>
              <div className="border border-border/45 bg-background/65 p-3">
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Progress
                </p>
                <p className="mt-1 text-lg font-semibold">
                  {analytics.progressPercentage}%
                </p>
              </div>
              <div className="border border-border/45 bg-background/65 p-3">
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Donors
                </p>
                <p className="mt-1 text-lg font-semibold">
                  {campaign.donorCount.toLocaleString()}
                </p>
              </div>
              <div className="border border-border/45 bg-background/65 p-3">
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {campaign.status === "completed" ? "Status" : "Days Left"}
                </p>
                <p className="mt-1 text-lg font-semibold">
                  {campaign.status === "completed"
                    ? "Done"
                    : String(campaign.daysLeft)}
                </p>
              </div>
            </div>

            {walletPreview && (
              <div className="mt-4 grid gap-2 border border-primary/20 bg-[linear-gradient(145deg,rgba(255,62,62,0.08),rgba(255,140,66,0.08),rgba(255,255,255,0.98))] p-4 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-primary/80">
                    Onchain Receipt
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {walletPreview.tokenAmount} {walletPreview.tokenSymbol}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {walletPreview.chainStatus} on {walletPreview.network}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-primary/80">
                    Tx + Treasury
                  </p>
                  <p className="mt-1 text-xs font-medium text-foreground">
                    {formatCompactIdentifier(walletPreview.txHash)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatCompactIdentifier(
                      campaignWeb3Preview.treasuryAddress,
                    )}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Donation ID",
              value: donation.id,
            },
            {
              label: "Payment Mode",
              value: paymentModeLabel,
            },
            {
              label: walletPreview ? "Tx Status" : "Updates",
              value: walletPreview
                ? walletPreview.chainStatus
                : donation.notificationEnabled
                  ? "Enabled"
                  : "Off",
            },
            {
              label: walletPreview ? "Network" : "Latest Activity",
              value: walletPreview
                ? walletPreview.network
                : formatCampaignDate(analytics.latestActivityDate),
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border border-border/70 bg-background/72 p-4 backdrop-blur-sm"
            >
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {stat.label}
              </p>
              <p className="mt-2 text-xl font-semibold tracking-[-0.03em]">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <section className="space-y-4">
          <div className="inline-flex w-fit border border-border/70 bg-background/72 p-1.5 backdrop-blur-sm">
            <div className="flex flex-wrap items-center gap-1.5">
              {tabItems.map((tabItem) => {
                const isActive = activeTab === tabItem.id;

                return (
                  <Button
                    key={tabItem.id}
                    type="button"
                    variant="ghost"
                    onClick={() => setActiveTab(tabItem.id)}
                    className={`h-auto min-w-[8.5rem] justify-between rounded-none border px-3 py-2 text-left ${
                      isActive
                        ? "border-primary/40 bg-primary/10 text-foreground"
                        : "border-transparent bg-transparent text-muted-foreground hover:bg-background/65 hover:text-foreground"
                    }`}
                  >
                    <span className="text-[10px] font-medium uppercase tracking-[0.16em]">
                      {tabItem.label}
                    </span>
                    <span className="text-[10px] font-semibold">
                      {tabItem.count}
                    </span>
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-primary/80">
                  {activeTabCopy.eyebrow}
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em]">
                  {activeTabCopy.title}
                </h2>
              </div>
              <span className="text-xs text-muted-foreground">
                {activeTabCopy.countLabel}
              </span>
            </div>

            {activeTab === "overview" && (
              <MyDonationOverviewTab detail={detail} analytics={analytics} />
            )}

            {activeTab === "campaign" && (
              <MyDonationCampaignTab campaign={campaign} />
            )}

            {activeTab === "updates" && (
              <CampaignUpdatesTimeline
                milestones={campaign.milestones}
                createdAt={campaign.createdAt}
              />
            )}

            {activeTab === "transparency" && (
              <TransparencyCard donation={campaign} />
            )}
          </div>
        </section>
      </div>
    </section>
  );
}
