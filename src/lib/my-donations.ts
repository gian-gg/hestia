import type { MyDonationHistoryItem } from "@/constants/dashboard";
import type { ActiveDonation } from "@/constants/campaigns";
import { formatCompactIdentifier } from "@/constants/web3-preview";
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

export function formatDonationHistoryDate(date: string): string {
  const parsed = date.includes("T")
    ? new Date(date)
    : new Date(`${date}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-PH", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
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

export function formatCompactWalletReference(value: string): string {
  return formatCompactIdentifier(value);
}

export function getMyDonationsAnalytics(
  donations: readonly MyDonationHistoryItem[],
  campaignsById?: ReadonlyMap<string, ActiveDonation>,
): MyDonationsAnalytics {
  if (donations.length === 0) {
    return {
      totalDonated: 0,
      donationCount: 0,
      campaignsSupported: 0,
      averageDonation: 0,
      largestDonation: 0,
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

  const campaignsSupported = campaignsById
    ? new Set(
        donations
          .map((d) => d.campaignId)
          .filter((id) => campaignsById.has(id)),
      ).size
    : new Set(donations.map((d) => d.campaignId)).size;

  return {
    totalDonated,
    donationCount: donations.length,
    campaignsSupported,
    averageDonation: Math.round(totalDonated / donations.length),
    largestDonation,
    latestDonationDate,
  };
}
