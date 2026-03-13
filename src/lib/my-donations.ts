import type { MyDonationHistoryItem } from "@/constants/dashboard";
import { MY_DONATIONS } from "@/constants/dashboard";
import { ACTIVE_DONATIONS, type ActiveDonation } from "@/constants/campaigns";
import {
  formatCompactIdentifier,
  getCampaignWeb3Preview,
  getWalletDonationPreview,
} from "@/constants/web3-preview";
import type { MyDonationsAnalytics } from "@/types/my-donations";
import {
  DONATION_PAYMENT_MODE_LABELS,
  type DonationPaymentMode,
} from "@/types/donation-flow";
import type {
  CampaignWeb3Preview,
  WalletDonationPreview,
} from "@/types/web3-preview";

export type ResolvedMyDonationDetail = {
  donation: MyDonationHistoryItem;
  campaign: ActiveDonation;
  formattedDonatedAt: string;
  paymentModeLabel: string;
  paymentRailLabel: string;
  campaignWeb3Preview: CampaignWeb3Preview;
  walletPreview?: WalletDonationPreview;
};

function toUtcDate(date: string): Date {
  return new Date(`${date}T00:00:00Z`);
}

export function formatDonationHistoryDate(date: string): string {
  return new Intl.DateTimeFormat("en-PH", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(toUtcDate(date));
}

export function getDonationPaymentModeLabel(
  paymentMode: DonationPaymentMode,
): string {
  return DONATION_PAYMENT_MODE_LABELS[paymentMode];
}

export function getDonationPaymentRailLabel(
  paymentMode: DonationPaymentMode,
): string {
  return paymentMode === "wallet" ? "Onchain Receipt" : "Standard Checkout";
}

export function getMyDonationById(
  id: string,
): MyDonationHistoryItem | undefined {
  return MY_DONATIONS.find((donation) => donation.id === id);
}

export function getCampaignForMyDonation(
  donation: MyDonationHistoryItem,
): ActiveDonation | undefined {
  return ACTIVE_DONATIONS.find(
    (campaign) => campaign.id === donation.campaignId,
  );
}

export function resolveMyDonationDetail(
  id: string,
): ResolvedMyDonationDetail | undefined {
  const donation = getMyDonationById(id);

  if (!donation) {
    return undefined;
  }

  const campaign = getCampaignForMyDonation(donation);

  if (!campaign) {
    return undefined;
  }

  return {
    donation,
    campaign,
    formattedDonatedAt: formatDonationHistoryDate(donation.donatedAt),
    paymentModeLabel: getDonationPaymentModeLabel(donation.paymentMode),
    paymentRailLabel: getDonationPaymentRailLabel(donation.paymentMode),
    campaignWeb3Preview: getCampaignWeb3Preview(campaign.id),
    walletPreview: getWalletDonationPreview(donation.id),
  };
}

export function formatCompactWalletReference(value: string): string {
  return formatCompactIdentifier(value);
}

export function getMyDonationsAnalytics(
  donations: readonly MyDonationHistoryItem[],
): MyDonationsAnalytics {
  if (donations.length === 0) {
    return {
      totalDonated: 0,
      donationCount: 0,
      campaignsSupported: 0,
      averageDonation: 0,
      largestDonation: 0,
      urgentCampaignsSupported: 0,
      latestDonationDate: null,
    };
  }

  const totalDonated = donations.reduce(
    (sum, donation) => sum + donation.amount,
    0,
  );
  const largestDonation = donations.reduce(
    (largest, donation) => Math.max(largest, donation.amount),
    0,
  );
  const latestDonationDate = donations.reduce(
    (latest, donation) =>
      donation.donatedAt > latest ? donation.donatedAt : latest,
    donations[0]?.donatedAt ?? null,
  );
  const supportedCampaigns = new Map<string, ActiveDonation>();

  donations.forEach((donation) => {
    const campaign = getCampaignForMyDonation(donation);

    if (campaign) {
      supportedCampaigns.set(campaign.id, campaign);
    }
  });

  return {
    totalDonated,
    donationCount: donations.length,
    campaignsSupported: supportedCampaigns.size,
    averageDonation: Math.round(totalDonated / donations.length),
    largestDonation,
    urgentCampaignsSupported: [...supportedCampaigns.values()].filter(
      (campaign) => campaign.status === "urgent",
    ).length,
    latestDonationDate,
  };
}
