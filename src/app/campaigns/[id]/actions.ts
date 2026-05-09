"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { and, eq, sql } from "drizzle-orm";

import { db } from "@/db";
import { campaign, donation } from "@/db/schema";
import { auth } from "@/lib/auth";
import { recordCampaignMilestone } from "@/lib/campaign-milestones";
import { getCrossedGoalMilestones } from "@/lib/donations";
import type { DonationPaymentMode } from "@/types/donation-flow";

const ALLOWED_PAYMENT_MODES: readonly DonationPaymentMode[] = [
  "ewallet",
  "card",
  "bank",
  "wallet",
];
const MAX_AMOUNT = 10_000_000;
const MAX_MESSAGE = 280;
const MAX_GUEST_NAME = 60;

export type SubmitDonationInput = {
  campaignId: string;
  amount: number;
  paymentMode: DonationPaymentMode;
  message: string;
  guestName: string;
  asGuest: boolean;
};

export type SubmitDonationResult =
  | { success: true; id: string }
  | { success: false; error: string };

export async function submitDonation(
  input: SubmitDonationInput,
): Promise<SubmitDonationResult> {
  if (
    !Number.isInteger(input.amount) ||
    input.amount <= 0 ||
    input.amount > MAX_AMOUNT
  ) {
    return { success: false, error: "Invalid amount." };
  }

  if (!ALLOWED_PAYMENT_MODES.includes(input.paymentMode)) {
    return { success: false, error: "Invalid payment method." };
  }

  const trimmedMessage = input.message.trim().slice(0, MAX_MESSAGE);
  const trimmedGuestName = input.guestName.trim().slice(0, MAX_GUEST_NAME);

  const session = await auth.api.getSession({ headers: await headers() });
  const userId = input.asGuest ? null : (session?.user.id ?? null);

  if (!userId && trimmedGuestName.length === 0) {
    return { success: false, error: "Guest donations require a name." };
  }

  try {
    const result = await db.transaction(async (tx) => {
      const [campaignRow] = await tx
        .select({
          id: campaign.id,
          targetAmount: campaign.targetAmount,
        })
        .from(campaign)
        .where(
          and(eq(campaign.id, input.campaignId), eq(campaign.status, "active")),
        )
        .limit(1);

      if (!campaignRow) {
        return {
          success: false as const,
          error: "Campaign is not accepting donations.",
        };
      }

      const [priorRow] = await tx
        .select({
          total: sql<number>`coalesce(sum(${donation.amount}), 0)::int`,
        })
        .from(donation)
        .where(eq(donation.campaignId, input.campaignId));

      const prevRaised = priorRow?.total ?? 0;

      const [inserted] = await tx
        .insert(donation)
        .values({
          campaignId: input.campaignId,
          userId,
          guestName: userId ? null : trimmedGuestName,
          amount: input.amount,
          paymentMode: input.paymentMode,
          message: trimmedMessage.length > 0 ? trimmedMessage : null,
        })
        .returning({ id: donation.id });

      const newRaised = prevRaised + input.amount;
      const crossed = getCrossedGoalMilestones(
        prevRaised,
        newRaised,
        campaignRow.targetAmount,
      );

      for (const type of crossed) {
        await recordCampaignMilestone(input.campaignId, type, tx);
      }

      return { success: true as const, id: inserted.id };
    });

    if (result.success) {
      revalidatePath("/campaigns");
      revalidatePath(`/campaigns/${input.campaignId}`);
      revalidatePath("/app/my-campaigns");
      revalidatePath(`/app/my-campaigns/${input.campaignId}`);
    }

    return result;
  } catch (error) {
    console.error("[submitDonation] failed", error);
    return { success: false, error: "Could not save donation. Try again." };
  }
}
