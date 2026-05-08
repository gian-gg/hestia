import "server-only";

import { and, desc, eq } from "drizzle-orm";

import { db } from "@/db";
import { campaign } from "@/db/schema";
import type { ActiveDonation } from "@/constants/campaigns";

function daysUntil(endDate: string): number {
  const end = new Date(endDate);
  const now = new Date();
  const diffMs = end.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

export async function getActiveCampaignsForOrganization(
  organizationId: string,
  organizationName: string,
): Promise<readonly ActiveDonation[]> {
  const rows = await db
    .select()
    .from(campaign)
    .where(
      and(
        eq(campaign.organizationId, organizationId),
        eq(campaign.status, "active"),
      ),
    )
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
      profileId: organizationId,
      name: organizationName,
      type: "Organization",
    },
    updates: [],
    breakdown: [],
    donors: [],
  }));
}
