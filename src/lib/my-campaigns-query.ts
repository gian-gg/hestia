import "server-only";

import { and, asc, desc, eq } from "drizzle-orm";

import { db } from "@/db";
import {
  campaign,
  campaignBreakdown,
  campaignTimeline,
  campaignUpdate,
} from "@/db/schema";
import type { ActiveDonation } from "@/constants/campaigns";
import {
  getAggregatesByCampaign,
  getDonorsForCampaign,
} from "@/lib/public-campaigns";

function daysUntil(endDate: string): number {
  const end = new Date(endDate);
  const now = new Date();
  const diffMs = end.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

type CampaignOrganization = {
  id: string;
  name: string;
  iconUrl?: string | null;
};

export async function getCampaignsForOrganization(
  organization: CampaignOrganization,
): Promise<readonly ActiveDonation[]> {
  const rows = await db
    .select()
    .from(campaign)
    .where(eq(campaign.organizationId, organization.id))
    .orderBy(desc(campaign.createdAt));

  const aggregates = await getAggregatesByCampaign(rows.map((row) => row.id));

  return rows.map<ActiveDonation>((row) => {
    const agg = aggregates.get(row.id) ?? { raisedAmount: 0, donorCount: 0 };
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
      raisedAmount: agg.raisedAmount,
      donorCount: agg.donorCount,
      daysLeft: daysUntil(row.endDate),
      status: row.status,
      category: row.category,
      organizer: {
        profileId: organization.id,
        name: organization.name,
        type: "Organization",
        iconUrl: organization.iconUrl ?? null,
      },
      iconUrl: row.iconUrl,
      bannerUrl: row.bannerUrl,
      updates: [],
      milestones: [],
      breakdown: [],
      donors: [],
    };
  });
}

export async function getCampaignByIdForOrganization(
  id: string,
  organization: CampaignOrganization,
): Promise<ActiveDonation | null> {
  const [row] = await db
    .select()
    .from(campaign)
    .where(
      and(eq(campaign.id, id), eq(campaign.organizationId, organization.id)),
    );

  if (!row) {
    return null;
  }

  const [breakdownRows, updateRows, milestoneRows, aggregates, donors] =
    await Promise.all([
      db
        .select()
        .from(campaignBreakdown)
        .where(eq(campaignBreakdown.campaignId, row.id))
        .orderBy(asc(campaignBreakdown.position)),
      db
        .select()
        .from(campaignUpdate)
        .where(eq(campaignUpdate.campaignId, row.id))
        .orderBy(desc(campaignUpdate.createdAt)),
      db
        .select()
        .from(campaignTimeline)
        .where(eq(campaignTimeline.campaignId, row.id))
        .orderBy(desc(campaignTimeline.occurredAt)),
      getAggregatesByCampaign([row.id]),
      getDonorsForCampaign(row.id),
    ]);

  const agg = aggregates.get(row.id) ?? { raisedAmount: 0, donorCount: 0 };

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
    raisedAmount: agg.raisedAmount,
    donorCount: agg.donorCount,
    daysLeft: daysUntil(row.endDate),
    status: row.status,
    category: row.category,
    organizer: {
      profileId: organization.id,
      name: organization.name,
      type: "Organization",
      iconUrl: organization.iconUrl ?? null,
    },
    iconUrl: row.iconUrl,
    bannerUrl: row.bannerUrl,
    updates: updateRows.map((u) => ({
      id: u.id,
      title: u.title,
      body: u.body,
      mediaUrls: u.mediaUrls,
      createdAt: u.createdAt.toISOString(),
    })),
    milestones: milestoneRows.map((m) => ({
      id: m.id,
      type: m.type,
      occurredAt: m.occurredAt.toISOString(),
    })),
    breakdown: breakdownRows.map((b) => ({
      label: b.label,
      amount: b.amount,
    })),
    donors,
  };
}
