import "server-only";

import { and, asc, desc, eq } from "drizzle-orm";

import { db } from "@/db";
import {
  campaign,
  campaignBreakdown,
  campaignTimeline,
  campaignUpdate,
  organization,
} from "@/db/schema";
import type {
  ActiveDonation,
  CampaignMilestone,
  DonationUpdate,
} from "@/constants/campaigns";

function daysUntil(endDate: string): number {
  const end = new Date(endDate);
  const now = new Date();
  const diffMs = end.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

type CampaignRow = typeof campaign.$inferSelect;

function toActiveDonation(
  row: CampaignRow,
  organizerName: string,
  organizerIconUrl: string | null,
  breakdown: { label: string; amount: number }[] = [],
  updates: DonationUpdate[] = [],
  milestones: CampaignMilestone[] = [],
): ActiveDonation {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    longDescription: row.longDescription,
    location: row.location,
    createdAt: row.createdAt.toISOString().slice(0, 10),
    startDate: row.startDate,
    endDate: row.endDate,
    targetAmount: row.targetAmount,
    raisedAmount: 0,
    donorCount: 0,
    daysLeft: daysUntil(row.endDate),
    status: row.status,
    category: row.category,
    organizer: {
      profileId: row.organizationId,
      name: organizerName,
      type: "Organization",
      iconUrl: organizerIconUrl,
    },
    updates,
    milestones,
    breakdown,
    donors: [],
    iconUrl: row.iconUrl,
    bannerUrl: row.bannerUrl,
  };
}

export async function getActiveCampaignsForOrganization(
  organizationId: string,
  organizationName: string,
  organizationIconUrl: string | null = null,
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

  return rows.map((row) =>
    toActiveDonation(row, organizationName, organizationIconUrl),
  );
}

export async function listActiveCampaigns(): Promise<
  readonly ActiveDonation[]
> {
  const rows = await db
    .select({
      campaign: campaign,
      organizationName: organization.name,
      organizationIconUrl: organization.iconUrl,
    })
    .from(campaign)
    .innerJoin(organization, eq(organization.id, campaign.organizationId))
    .where(eq(campaign.status, "active"))
    .orderBy(desc(campaign.createdAt));

  return rows.map((row) =>
    toActiveDonation(
      row.campaign,
      row.organizationName,
      row.organizationIconUrl,
    ),
  );
}

export async function getActiveCampaignById(
  id: string,
): Promise<ActiveDonation | null> {
  const [row] = await db
    .select({
      campaign: campaign,
      organizationName: organization.name,
      organizationIconUrl: organization.iconUrl,
    })
    .from(campaign)
    .innerJoin(organization, eq(organization.id, campaign.organizationId))
    .where(and(eq(campaign.id, id), eq(campaign.status, "active")))
    .limit(1);

  if (!row) return null;

  const breakdownRows = await db
    .select()
    .from(campaignBreakdown)
    .where(eq(campaignBreakdown.campaignId, id))
    .orderBy(asc(campaignBreakdown.position));

  const updateRows = await db
    .select()
    .from(campaignUpdate)
    .where(eq(campaignUpdate.campaignId, id))
    .orderBy(desc(campaignUpdate.createdAt));

  const milestoneRows = await db
    .select()
    .from(campaignTimeline)
    .where(eq(campaignTimeline.campaignId, id))
    .orderBy(desc(campaignTimeline.occurredAt));

  return toActiveDonation(
    row.campaign,
    row.organizationName,
    row.organizationIconUrl,
    breakdownRows.map((b) => ({ label: b.label, amount: b.amount })),
    updateRows.map((u) => ({
      id: u.id,
      title: u.title,
      body: u.body,
      mediaUrls: u.mediaUrls,
      createdAt: u.createdAt.toISOString(),
    })),
    milestoneRows.map((m) => ({
      id: m.id,
      type: m.type,
      occurredAt: m.occurredAt.toISOString(),
    })),
  );
}
