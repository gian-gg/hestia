import "server-only";

import { and, desc, eq } from "drizzle-orm";

import { db } from "@/db";
import { donation } from "@/db/schema";
import type { MyDonationHistoryItem } from "@/constants/dashboard";
import {
  formatDonationHistoryDate,
  getDonationPaymentModeLabel,
  getDonationPaymentRailLabel,
  type ResolvedMyDonationDetail,
} from "@/lib/my-donations";
import { getCampaignByIdAnyStatus } from "@/lib/public-campaigns";
import {
  getCampaignWeb3Preview,
  getWalletDonationPreview,
} from "@/constants/web3-preview";

export async function listDonationsForUser(
  userId: string,
): Promise<readonly MyDonationHistoryItem[]> {
  const rows = await db
    .select({
      id: donation.id,
      campaignId: donation.campaignId,
      amount: donation.amount,
      paymentMode: donation.paymentMode,
      createdAt: donation.createdAt,
    })
    .from(donation)
    .where(eq(donation.userId, userId))
    .orderBy(desc(donation.createdAt));

  return rows.map((row) => ({
    id: row.id,
    campaignId: row.campaignId,
    amount: row.amount,
    paymentMode: row.paymentMode,
    donatedAt: row.createdAt.toISOString(),
  }));
}

export async function getMyDonationDetailForUser(
  donationId: string,
  userId: string,
): Promise<ResolvedMyDonationDetail | null> {
  const [row] = await db
    .select({
      id: donation.id,
      campaignId: donation.campaignId,
      amount: donation.amount,
      paymentMode: donation.paymentMode,
      createdAt: donation.createdAt,
    })
    .from(donation)
    .where(and(eq(donation.id, donationId), eq(donation.userId, userId)))
    .limit(1);

  if (!row) {
    return null;
  }

  const campaign = await getCampaignByIdAnyStatus(row.campaignId);
  if (!campaign) {
    return null;
  }

  const item: MyDonationHistoryItem = {
    id: row.id,
    campaignId: row.campaignId,
    amount: row.amount,
    paymentMode: row.paymentMode,
    donatedAt: row.createdAt.toISOString(),
  };

  return {
    donation: item,
    campaign,
    formattedDonatedAt: formatDonationHistoryDate(item.donatedAt),
    paymentModeLabel: getDonationPaymentModeLabel(item.paymentMode),
    paymentRailLabel: getDonationPaymentRailLabel(item.paymentMode),
    campaignWeb3Preview: getCampaignWeb3Preview(campaign.id),
    walletPreview: getWalletDonationPreview(item.id),
  };
}
