import "server-only";

import { db } from "@/db";
import { donation, donationPaymentMode } from "@/db/schema";
import type { CampaignMilestoneType } from "@/lib/campaign-milestones";

export type DonationPaymentMode =
  (typeof donationPaymentMode.enumValues)[number];

export type CreateDonationInput = {
  campaignId: string;
  userId: string | null;
  guestName: string | null;
  amount: number;
  paymentMode: DonationPaymentMode;
  message: string | null;
};

export async function createDonation(
  input: CreateDonationInput,
): Promise<{ id: string }> {
  const [row] = await db
    .insert(donation)
    .values({
      campaignId: input.campaignId,
      userId: input.userId,
      guestName: input.guestName,
      amount: input.amount,
      paymentMode: input.paymentMode,
      message: input.message,
    })
    .returning({ id: donation.id });

  return row;
}

const GOAL_THRESHOLDS = [
  { ratio: 0.25, type: "goal-25" },
  { ratio: 0.5, type: "goal-50" },
  { ratio: 0.75, type: "goal-75" },
  { ratio: 1, type: "goal-100" },
] as const satisfies readonly { ratio: number; type: CampaignMilestoneType }[];

export function getCrossedGoalMilestones(
  prevRaised: number,
  newRaised: number,
  targetAmount: number,
): readonly CampaignMilestoneType[] {
  if (targetAmount <= 0) {
    return [];
  }

  const crossed = GOAL_THRESHOLDS.filter(({ ratio }) => {
    const cutoff = ratio * targetAmount;
    return prevRaised < cutoff && newRaised >= cutoff;
  });

  const highest = crossed.at(-1);
  return highest ? [highest.type] : [];
}
