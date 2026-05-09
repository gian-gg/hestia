import "server-only";

import { desc, eq } from "drizzle-orm";

import { db } from "@/db";
import { campaign, donation, user } from "@/db/schema";
import type { PublicDonationActivity } from "@/types/user-profile";

export type PublicUser = {
  id: string;
  name: string;
  image: string | null;
  createdAt: Date;
};

export async function getPublicUserById(
  id: string,
): Promise<PublicUser | null> {
  const [row] = await db
    .select({
      id: user.id,
      name: user.name,
      image: user.image,
      createdAt: user.createdAt,
    })
    .from(user)
    .where(eq(user.id, id))
    .limit(1);

  return row ?? null;
}

export async function listPublicDonationsForUser(
  userId: string,
  limit = 50,
): Promise<readonly PublicDonationActivity[]> {
  const rows = await db
    .select({
      id: donation.id,
      campaignId: donation.campaignId,
      campaignTitle: campaign.title,
      campaignStatus: campaign.status,
      amount: donation.amount,
      message: donation.message,
      createdAt: donation.createdAt,
    })
    .from(donation)
    .innerJoin(campaign, eq(campaign.id, donation.campaignId))
    .where(eq(donation.userId, userId))
    .orderBy(desc(donation.createdAt))
    .limit(limit);

  return rows.map((row) => ({
    id: row.id,
    campaignId: row.campaignId,
    campaignTitle: row.campaignTitle,
    campaignStatus: row.campaignStatus,
    amount: row.amount,
    date: row.createdAt.toISOString(),
    message: row.message ?? undefined,
  }));
}
