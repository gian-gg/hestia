import "server-only";

import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";

import { db } from "@/db";
import {
  campaign,
  campaignBreakdown,
  campaignTimeline,
  campaignUpdate,
  donation,
  organization,
  user,
} from "@/db/schema";
import type {
  ActiveDonation,
  CampaignMilestone,
  DonationUpdate,
  Donor,
} from "@/constants/campaigns";

function daysUntil(endDate: string): number {
  const end = new Date(endDate);
  const now = new Date();
  const diffMs = end.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

type CampaignRow = typeof campaign.$inferSelect;

type CampaignAggregate = {
  raisedAmount: number;
  donorCount: number;
};

const ZERO_AGGREGATE: CampaignAggregate = { raisedAmount: 0, donorCount: 0 };

export async function getAggregatesByCampaign(
  campaignIds: readonly string[],
): Promise<Map<string, CampaignAggregate>> {
  if (campaignIds.length === 0) {
    return new Map();
  }

  const rows = await db
    .select({
      campaignId: donation.campaignId,
      raised: sql<number>`coalesce(sum(${donation.amount}), 0)::int`,
      donors: sql<number>`count(distinct coalesce(${donation.userId}, ${donation.id}::text))::int`,
    })
    .from(donation)
    .where(inArray(donation.campaignId, [...campaignIds]))
    .groupBy(donation.campaignId);

  return new Map(
    rows.map((row) => [
      row.campaignId,
      { raisedAmount: row.raised, donorCount: row.donors },
    ]),
  );
}

export async function getDonorsForCampaign(
  campaignId: string,
  limit = 50,
): Promise<Donor[]> {
  const rows = await db
    .select({
      id: donation.id,
      userId: donation.userId,
      guestName: donation.guestName,
      amount: donation.amount,
      message: donation.message,
      createdAt: donation.createdAt,
      userName: user.name,
      userImage: user.image,
    })
    .from(donation)
    .leftJoin(user, eq(user.id, donation.userId))
    .where(eq(donation.campaignId, campaignId))
    .orderBy(desc(donation.createdAt))
    .limit(limit);

  return rows.map((row) => ({
    profileId: row.userId ?? undefined,
    name: row.userName ?? row.guestName ?? "Anonymous",
    amount: row.amount,
    date: row.createdAt.toISOString(),
    message: row.message ?? "",
    iconUrl: row.userImage,
  }));
}

function toActiveDonation(
  row: CampaignRow,
  organizerName: string,
  organizerIconUrl: string | null,
  breakdown: { label: string; amount: number }[] = [],
  updates: DonationUpdate[] = [],
  milestones: CampaignMilestone[] = [],
  aggregate: CampaignAggregate = ZERO_AGGREGATE,
  donors: readonly Donor[] = [],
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
    raisedAmount: aggregate.raisedAmount,
    donorCount: aggregate.donorCount,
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
    donors,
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

  const aggregates = await getAggregatesByCampaign(rows.map((row) => row.id));

  return rows.map((row) =>
    toActiveDonation(
      row,
      organizationName,
      organizationIconUrl,
      [],
      [],
      [],
      aggregates.get(row.id) ?? ZERO_AGGREGATE,
    ),
  );
}

export async function listActiveCampaigns(): Promise<
  readonly ActiveDonation[]
> {
  return listCampaignsByStatus("active");
}

export async function listCompletedCampaigns(): Promise<
  readonly ActiveDonation[]
> {
  return listCampaignsByStatus("completed");
}

async function listCampaignsByStatus(
  status: "active" | "completed",
): Promise<readonly ActiveDonation[]> {
  const rows = await db
    .select({
      campaign: campaign,
      organizationName: organization.name,
      organizationIconUrl: organization.iconUrl,
    })
    .from(campaign)
    .innerJoin(organization, eq(organization.id, campaign.organizationId))
    .where(eq(campaign.status, status))
    .orderBy(desc(campaign.createdAt));

  const aggregates = await getAggregatesByCampaign(
    rows.map((row) => row.campaign.id),
  );

  return rows.map((row) =>
    toActiveDonation(
      row.campaign,
      row.organizationName,
      row.organizationIconUrl,
      [],
      [],
      [],
      aggregates.get(row.campaign.id) ?? ZERO_AGGREGATE,
    ),
  );
}

export async function getActiveCampaignsByIds(
  ids: readonly string[],
): Promise<ReadonlyMap<string, ActiveDonation>> {
  if (ids.length === 0) {
    return new Map();
  }

  const rows = await db
    .select({
      campaign: campaign,
      organizationName: organization.name,
      organizationIconUrl: organization.iconUrl,
    })
    .from(campaign)
    .innerJoin(organization, eq(organization.id, campaign.organizationId))
    .where(inArray(campaign.id, [...ids]))
    .orderBy(desc(campaign.createdAt));

  const aggregates = await getAggregatesByCampaign(
    rows.map((row) => row.campaign.id),
  );

  return new Map(
    rows.map((row) => [
      row.campaign.id,
      toActiveDonation(
        row.campaign,
        row.organizationName,
        row.organizationIconUrl,
        [],
        [],
        [],
        aggregates.get(row.campaign.id) ?? ZERO_AGGREGATE,
      ),
    ]),
  );
}

type CampaignVisibility = "public" | "active-only" | "any";

async function getCampaignBaseRow(
  id: string,
  visibility: CampaignVisibility,
): Promise<{
  campaign: CampaignRow;
  organizationName: string;
  organizationIconUrl: string | null;
} | null> {
  const filters =
    visibility === "active-only"
      ? and(eq(campaign.id, id), eq(campaign.status, "active"))
      : visibility === "public"
        ? and(
            eq(campaign.id, id),
            inArray(campaign.status, ["active", "completed"]),
          )
        : eq(campaign.id, id);

  const [row] = await db
    .select({
      campaign: campaign,
      organizationName: organization.name,
      organizationIconUrl: organization.iconUrl,
    })
    .from(campaign)
    .innerJoin(organization, eq(organization.id, campaign.organizationId))
    .where(filters)
    .limit(1);

  return row ?? null;
}

export async function getCampaignByIdAnyStatus(
  id: string,
): Promise<ActiveDonation | null> {
  return loadCampaignDetail(id, "any");
}

export async function getActiveCampaignById(
  id: string,
): Promise<ActiveDonation | null> {
  return loadCampaignDetail(id, "active-only");
}

export async function getPublicCampaignById(
  id: string,
): Promise<ActiveDonation | null> {
  return loadCampaignDetail(id, "public");
}

async function loadCampaignDetail(
  id: string,
  visibility: CampaignVisibility,
): Promise<ActiveDonation | null> {
  const row = await getCampaignBaseRow(id, visibility);
  if (!row) return null;

  const [breakdownRows, updateRows, milestoneRows, aggregates, donors] =
    await Promise.all([
      db
        .select()
        .from(campaignBreakdown)
        .where(eq(campaignBreakdown.campaignId, id))
        .orderBy(asc(campaignBreakdown.position)),
      db
        .select()
        .from(campaignUpdate)
        .where(eq(campaignUpdate.campaignId, id))
        .orderBy(desc(campaignUpdate.createdAt)),
      db
        .select()
        .from(campaignTimeline)
        .where(eq(campaignTimeline.campaignId, id))
        .orderBy(desc(campaignTimeline.occurredAt)),
      getAggregatesByCampaign([id]),
      getDonorsForCampaign(id),
    ]);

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
    aggregates.get(id) ?? ZERO_AGGREGATE,
    donors,
  );
}
