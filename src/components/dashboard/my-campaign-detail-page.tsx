"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { DonorsList } from "@/components/campaigns/donors-list";
import { TransparencyCard } from "@/components/campaigns/transparency-card";
import { CampaignUpdatesTimeline } from "@/components/dashboard/campaign-updates-timeline";
import { MyCampaignOverviewTab } from "@/components/dashboard/my-campaign-overview-tab";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ActiveDonation } from "@/constants/campaigns";
import {
  formatCompactIdentifier,
  getCampaignWeb3Preview,
} from "@/constants/web3-preview";
import { formatCampaignDate, type CampaignAnalytics } from "@/lib/campaigns";

type MyCampaignDetailPageProps = {
  campaign: ActiveDonation;
  analytics: CampaignAnalytics;
};

type CampaignDetailTab = "overview" | "activity" | "donors" | "transparency";

type ActionNotice = {
  title: string;
  description: string;
};

const STATUS_STYLES: Record<
  ActiveDonation["status"],
  {
    badgeClassName: string;
    label: string;
  }
> = {
  active: {
    badgeClassName: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700",
    label: "Active",
  },
  urgent: {
    badgeClassName: "border-red-500/25 bg-red-500/10 text-red-600",
    label: "Urgent",
  },
  completed: {
    badgeClassName: "border-border bg-background/70 text-muted-foreground",
    label: "Completed",
  },
};

const TAB_COPY: Record<
  CampaignDetailTab,
  {
    eyebrow: string;
    title: string;
    countLabel: string;
  }
> = {
  overview: {
    eyebrow: "Overview",
    title: "Campaign Summary",
    countLabel: "Analytics and fund plan",
  },
  activity: {
    eyebrow: "Activity",
    title: "Campaign Timeline",
    countLabel: "Operational updates",
  },
  donors: {
    eyebrow: "Donors",
    title: "Supporter Activity",
    countLabel: "Recent donor list",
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

function buildActionNotice(
  action: "edit" | "update" | "complete",
  campaign: ActiveDonation,
): ActionNotice {
  if (action === "edit") {
    return {
      title: "Campaign editing is staged here",
      description:
        "The detail page now has a dedicated edit entry point, but campaign fields are still fixture-backed and were not changed.",
    };
  }

  if (action === "update") {
    return {
      title: "Update posting is staged here",
      description:
        "This is where operational updates will be published from the app once persistence is wired in. No new update was posted.",
    };
  }

  if (campaign.status === "completed") {
    return {
      title: "Campaign already marked complete",
      description:
        "This campaign is already in a completed state. The management control is visible here, but no status change was applied.",
    };
  }

  return {
    title: "Completion controls are staged here",
    description:
      "The completion workflow entry point is now in place on the detail page, but it is UI-only in this version and did not change campaign status.",
  };
}

export function MyCampaignDetailPage({
  campaign,
  analytics,
}: MyCampaignDetailPageProps) {
  const web3Preview = getCampaignWeb3Preview(campaign.id);
  const [activeTab, setActiveTab] = useState<CampaignDetailTab>("overview");
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<ActionNotice | null>(null);

  const tabItems: readonly {
    id: CampaignDetailTab;
    label: string;
    count: string;
  }[] = [
    {
      id: "overview",
      label: "Overview",
      count: "1",
    },
    {
      id: "activity",
      label: "Activity",
      count: campaign.updates.length.toLocaleString(),
    },
    {
      id: "donors",
      label: "Donors",
      count: campaign.donorCount.toLocaleString(),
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
          href="/app/my-campaigns"
          className="group inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="transition-transform group-hover:-translate-x-0.5">
            ←
          </span>
          Back to my campaigns
        </Link>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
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
                {campaign.category}
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                {campaign.location}
              </span>
              {web3Preview.walletDonationEnabled && (
                <>
                  <Badge className="border-primary/20 bg-primary/10 text-primary">
                    Wallet Available
                  </Badge>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    {web3Preview.network}
                  </span>
                </>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              {campaign.title}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Organized by {campaign.organizer.name} · Started{" "}
              {formatCampaignDate(campaign.createdAt)} · Latest activity{" "}
              {formatCampaignDate(analytics.latestActivityDate)}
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
              <Button
                type="button"
                variant="outline"
                className="rounded-none"
                onClick={() => {
                  setActionNotice(buildActionNotice("edit", campaign));
                }}
              >
                Edit Campaign
              </Button>
              <Button
                type="button"
                variant="outline"
                className="rounded-none"
                onClick={() => {
                  setActionNotice(buildActionNotice("update", campaign));
                }}
              >
                Post Update
              </Button>
              <Button
                type="button"
                variant="outline"
                className="rounded-none"
                onClick={() => {
                  setActionNotice(buildActionNotice("complete", campaign));
                }}
              >
                Mark Complete
              </Button>
            </div>

            {shareFeedback && (
              <p className="mt-3 text-xs font-medium text-primary">
                {shareFeedback}
              </p>
            )}

            {actionNotice && (
              <div className="mt-4 flex flex-wrap items-start justify-between gap-3 border border-border/70 bg-background/65 p-4">
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    {actionNotice.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {actionNotice.description}
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="rounded-none"
                  onClick={() => {
                    setActionNotice(null);
                  }}
                >
                  Dismiss
                </Button>
              </div>
            )}
          </div>

          <div className="border border-border/70 bg-background/72 p-5 backdrop-blur-sm sm:p-6">
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary/80">
                  Summary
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
                  campaign.status === "completed"
                    ? "bg-muted-foreground/40"
                    : campaign.status === "urgent"
                      ? "bg-gradient-to-r from-red-400 to-orange-400"
                      : "bg-gradient-to-r from-primary/70 to-primary/50"
                }`}
                style={{ width: progressWidth }}
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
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
                  Progress
                </p>
                <p className="mt-1 text-lg font-semibold">
                  {analytics.progressPercentage}%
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
              <div className="border border-border/45 bg-background/65 p-3">
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Proof Coverage
                </p>
                <p className="mt-1 text-lg font-semibold">
                  {analytics.proofCoverage}%
                </p>
              </div>
            </div>

            {web3Preview.walletDonationEnabled && (
              <div className="mt-4 grid gap-2 border border-primary/20 bg-[linear-gradient(145deg,rgba(255,62,62,0.08),rgba(255,140,66,0.08),rgba(255,255,255,0.98))] p-4 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-primary/80">
                    Wallet Support
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {web3Preview.walletRaisedAmount.toLocaleString()} raised
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {web3Preview.walletDonorCount} donors on{" "}
                    {web3Preview.network}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-primary/80">
                    Registry + Treasury
                  </p>
                  <p className="mt-1 text-xs font-medium text-foreground">
                    {formatCompactIdentifier(web3Preview.registryAddress)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Treasury{" "}
                    {formatCompactIdentifier(web3Preview.treasuryAddress)}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
          {[
            {
              label: "Amount Remaining",
              value: formatCurrency(analytics.amountRemaining),
            },
            {
              label: "Average Donation",
              value: formatCurrency(analytics.averageDonation),
            },
            {
              label: "Biggest Donation",
              value: formatCurrency(analytics.biggestDonation),
            },
            {
              label: "Donor Velocity",
              value: `${analytics.donorVelocity}/day`,
            },
            {
              label: "Funding Velocity",
              value: `${formatCurrency(analytics.fundingVelocity)}/day`,
            },
            {
              label: "Active Days",
              value: analytics.activeDays.toLocaleString(),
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
              <MyCampaignOverviewTab
                campaign={campaign}
                analytics={analytics}
              />
            )}

            {activeTab === "activity" && (
              <CampaignUpdatesTimeline updates={campaign.updates} />
            )}

            {activeTab === "donors" && (
              <DonorsList
                donors={campaign.donors}
                totalDonorCount={campaign.donorCount}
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
