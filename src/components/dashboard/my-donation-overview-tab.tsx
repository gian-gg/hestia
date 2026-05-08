"use client";

import Link from "next/link";

import { formatCompactIdentifier } from "@/constants/web3-preview";
import type { CampaignAnalytics } from "@/lib/campaigns";
import type { ResolvedMyDonationDetail } from "@/lib/my-donations";

type MyDonationOverviewTabProps = {
  detail: ResolvedMyDonationDetail;
  analytics: CampaignAnalytics;
};

function formatCurrency(value: number): string {
  return `₱${value.toLocaleString()}`;
}

export function MyDonationOverviewTab({
  detail,
  analytics,
}: MyDonationOverviewTabProps) {
  const {
    campaign,
    donation,
    formattedDonatedAt,
    paymentModeLabel,
    paymentRailLabel,
    campaignWeb3Preview,
    walletPreview,
  } = detail;

  return (
    <div className="grid gap-6 xl:grid-cols-[1.02fr_0.98fr]">
      <div className="space-y-6">
        <div className="border border-border/70 bg-background/72 p-5 backdrop-blur-sm sm:p-6">
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary/80">
            Donation Receipt
          </h3>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between gap-3 border-b border-border/45 pb-3">
              <span className="text-muted-foreground">Transaction ID</span>
              <span className="font-medium">{donation.id}</span>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-border/45 pb-3">
              <span className="text-muted-foreground">Donation Amount</span>
              <span className="font-medium">
                {formatCurrency(donation.amount)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-border/45 pb-3">
              <span className="text-muted-foreground">Donated On</span>
              <span className="font-medium">{formattedDonatedAt}</span>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-border/45 pb-3">
              <span className="text-muted-foreground">Payment Mode</span>
              <span className="font-medium">{paymentModeLabel}</span>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-border/45 pb-3">
              <span className="text-muted-foreground">Receipt Type</span>
              <span className="font-medium">{paymentRailLabel}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground">Campaign Updates</span>
              <span className="font-medium">
                {donation.notificationEnabled ? "Enabled" : "Off"}
              </span>
            </div>
          </div>
        </div>

        <div className="border border-border/70 bg-background/72 p-5 backdrop-blur-sm sm:p-6">
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary/80">
            {walletPreview ? "Onchain Receipt" : "Proof Route"}
          </h3>
          <div className="mt-4 space-y-3 text-sm">
            {walletPreview ? (
              <>
                <div className="flex items-center justify-between gap-3 border-b border-border/45 pb-3">
                  <span className="text-muted-foreground">Network</span>
                  <span className="font-medium">{walletPreview.network}</span>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-border/45 pb-3">
                  <span className="text-muted-foreground">Token</span>
                  <span className="font-medium">
                    {walletPreview.tokenAmount} {walletPreview.tokenSymbol}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-border/45 pb-3">
                  <span className="text-muted-foreground">Wallet</span>
                  <span className="font-medium">
                    {formatCompactIdentifier(walletPreview.walletAddress)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-border/45 pb-3">
                  <span className="text-muted-foreground">Tx Hash</span>
                  <span className="font-medium">
                    {formatCompactIdentifier(walletPreview.txHash)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">Block</span>
                  <span className="font-medium">
                    {walletPreview.blockReference}
                  </span>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between gap-3 border-b border-border/45 pb-3">
                  <span className="text-muted-foreground">Network</span>
                  <span className="font-medium">
                    {campaignWeb3Preview.network}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-border/45 pb-3">
                  <span className="text-muted-foreground">Funding Model</span>
                  <span className="font-medium">
                    {campaignWeb3Preview.settlementModel}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-border/45 pb-3">
                  <span className="text-muted-foreground">Registry</span>
                  <span className="font-medium">
                    {formatCompactIdentifier(
                      campaignWeb3Preview.registryAddress,
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">Receipt Window</span>
                  <span className="font-medium">
                    {campaignWeb3Preview.receiptWindow}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="border border-border/70 bg-background/72 p-5 backdrop-blur-sm sm:p-6">
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary/80">
            Organizer Context
          </h3>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between gap-3 border-b border-border/45 pb-3">
              <span className="text-muted-foreground">Organizer</span>
              <Link
                href={`/organization/${campaign.organizer.profileId}`}
                className="font-medium underline-offset-4 transition-colors hover:text-primary hover:underline"
              >
                {campaign.organizer.name}
              </Link>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-border/45 pb-3">
              <span className="text-muted-foreground">Organization Type</span>
              <span className="font-medium">{campaign.organizer.type}</span>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-border/45 pb-3">
              <span className="text-muted-foreground">Location</span>
              <span className="font-medium">{campaign.location}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground">Latest Activity</span>
              <span className="font-medium">
                {new Intl.DateTimeFormat("en-PH", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                }).format(
                  new Date(`${analytics.latestActivityDate}T00:00:00Z`),
                )}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="border border-border/70 bg-background/72 p-5 backdrop-blur-sm sm:p-6">
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary/80">
            Campaign Snapshot
          </h3>
          <div className="mt-3">
            <h4 className="text-xl font-semibold tracking-[-0.02em]">
              {campaign.title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {campaign.description}
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="border border-border/45 bg-background/65 p-3">
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Raised
              </p>
              <p className="mt-1 text-lg font-semibold">
                {formatCurrency(campaign.raisedAmount)}
              </p>
            </div>
            <div className="border border-border/45 bg-background/65 p-3">
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Target
              </p>
              <p className="mt-1 text-lg font-semibold">
                {formatCurrency(campaign.targetAmount)}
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
          </div>
        </div>
      </div>
    </div>
  );
}
