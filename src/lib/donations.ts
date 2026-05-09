import "server-only";

import { db } from "@/db";
import { donation, donationPaymentMode } from "@/db/schema";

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
