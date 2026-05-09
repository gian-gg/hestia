"use server";

import { headers } from "next/headers";
import { and, eq } from "drizzle-orm";

import { db } from "@/db";
import { campaign } from "@/db/schema";
import { auth } from "@/lib/auth";
import { createDonation } from "@/lib/donations";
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
  const userId = session?.user.id ?? null;

  if (!userId && trimmedGuestName.length === 0) {
    return { success: false, error: "Guest donations require a name." };
  }

  const [row] = await db
    .select({ id: campaign.id })
    .from(campaign)
    .where(
      and(eq(campaign.id, input.campaignId), eq(campaign.status, "active")),
    )
    .limit(1);

  if (!row) {
    return { success: false, error: "Campaign is not accepting donations." };
  }

  try {
    const { id } = await createDonation({
      campaignId: input.campaignId,
      userId,
      guestName: userId ? null : trimmedGuestName,
      amount: input.amount,
      paymentMode: input.paymentMode,
      message: trimmedMessage.length > 0 ? trimmedMessage : null,
    });

    return { success: true, id };
  } catch {
    return { success: false, error: "Could not save donation. Try again." };
  }
}
