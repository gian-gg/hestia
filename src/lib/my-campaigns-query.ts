import "server-only";

import { and, asc, desc, eq } from "drizzle-orm";

import { db } from "@/db";
import { campaign, campaignBreakdown } from "@/db/schema";
import type { ActiveDonation } from "@/constants/campaigns";

function daysUntil(endDate: string): number {
  const end = new Date(endDate);
  const now = new Date();
  const diffMs = end.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

type Organizer = {
  id: string;
  name: string;
};

export async function getCampaignsForOrganizer(
  organizer: Organizer,
): Promise<readonly ActiveDonation[]> {
  const rows = await db
    .select()
    .from(campaign)
    .where(eq(campaign.organizerId, organizer.id))
    .orderBy(desc(campaign.createdAt));

  return rows.map<ActiveDonation>((row) => ({
    id: row.id,
    title: row.title,
    description: row.description,
    longDescription: row.longDescription,
    location: row.location,
    createdAt: row.createdAt.toISOString().slice(0, 10),
    targetAmount: row.targetAmount,
    raisedAmount: 0,
    donorCount: 0,
    daysLeft: daysUntil(row.endDate),
    status: row.status,
    category: row.category,
    organizer: {
      profileId: organizer.id,
      name: organizer.name,
      type: "Organizer",
    },
    updates: [],
    breakdown: [],
    donors: [],
  }));
}

export async function getCampaignByIdForOrganizer(
  id: string,
  organizer: Organizer,
): Promise<ActiveDonation | null> {
  const [row] = await db
    .select()
    .from(campaign)
    .where(and(eq(campaign.id, id), eq(campaign.organizerId, organizer.id)));

  if (!row) {
    return null;
  }

  const breakdownRows = await db
    .select()
    .from(campaignBreakdown)
    .where(eq(campaignBreakdown.campaignId, row.id))
    .orderBy(asc(campaignBreakdown.position));

  return {
    id: row.id,
    title: row.title,
    description: row.description,
    longDescription: row.longDescription,
    location: row.location,
    createdAt: row.createdAt.toISOString().slice(0, 10),
    targetAmount: row.targetAmount,
    raisedAmount: 0,
    donorCount: 0,
    daysLeft: daysUntil(row.endDate),
    status: row.status,
    category: row.category,
    organizer: {
      profileId: organizer.id,
      name: organizer.name,
      type: "Organizer",
    },
    updates: [],
    breakdown: breakdownRows.map((b) => ({
      label: b.label,
      amount: b.amount,
    })),
    donors: [],
  };
}
