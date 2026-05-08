import "server-only";

import { asc, desc, eq } from "drizzle-orm";

import { db } from "@/db";
import { campaign, campaignBreakdown, organization } from "@/db/schema";

export type CampaignStatus = (typeof campaign.$inferSelect)["status"];
export type CampaignStatusFilter = CampaignStatus | "all";

export type AdminCampaignRow = {
  id: string;
  title: string;
  iconUrl: string | null;
  bannerUrl: string | null;
  status: CampaignStatus;
  organizationId: string;
  organizationName: string;
  organizationIconUrl: string | null;
  updatedAt: Date;
};

export async function listCampaignsByStatus(
  filter: CampaignStatusFilter,
): Promise<AdminCampaignRow[]> {
  const base = db
    .select({
      id: campaign.id,
      title: campaign.title,
      iconUrl: campaign.iconUrl,
      bannerUrl: campaign.bannerUrl,
      status: campaign.status,
      organizationId: campaign.organizationId,
      organizationName: organization.name,
      organizationIconUrl: organization.iconUrl,
      updatedAt: campaign.updatedAt,
    })
    .from(campaign)
    .innerJoin(organization, eq(organization.id, campaign.organizationId));

  const rows =
    filter === "all"
      ? await base.orderBy(desc(campaign.updatedAt))
      : await base
          .where(eq(campaign.status, filter))
          .orderBy(desc(campaign.updatedAt));

  return rows;
}

export type AdminCampaignDetail = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  location: string;
  category: (typeof campaign.$inferSelect)["category"];
  status: CampaignStatus;
  targetAmount: number;
  startDate: string;
  endDate: string;
  bannerUrl: string | null;
  iconUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
  breakdown: { label: string; amount: number }[];
  organization: {
    id: string;
    name: string;
    iconUrl: string | null;
    bannerUrl: string | null;
    verificationStatus: (typeof organization.$inferSelect)["verificationStatus"];
  };
};

export async function getCampaignByIdForAdmin(
  id: string,
): Promise<AdminCampaignDetail | null> {
  const [row] = await db
    .select({
      campaign: campaign,
      organization: organization,
    })
    .from(campaign)
    .innerJoin(organization, eq(organization.id, campaign.organizationId))
    .where(eq(campaign.id, id))
    .limit(1);

  if (!row) return null;

  const breakdownRows = await db
    .select()
    .from(campaignBreakdown)
    .where(eq(campaignBreakdown.campaignId, id))
    .orderBy(asc(campaignBreakdown.position));

  return {
    id: row.campaign.id,
    title: row.campaign.title,
    description: row.campaign.description,
    longDescription: row.campaign.longDescription,
    location: row.campaign.location,
    category: row.campaign.category,
    status: row.campaign.status,
    targetAmount: row.campaign.targetAmount,
    startDate: row.campaign.startDate,
    endDate: row.campaign.endDate,
    bannerUrl: row.campaign.bannerUrl,
    iconUrl: row.campaign.iconUrl,
    createdAt: row.campaign.createdAt,
    updatedAt: row.campaign.updatedAt,
    breakdown: breakdownRows.map((b) => ({ label: b.label, amount: b.amount })),
    organization: {
      id: row.organization.id,
      name: row.organization.name,
      iconUrl: row.organization.iconUrl,
      bannerUrl: row.organization.bannerUrl,
      verificationStatus: row.organization.verificationStatus,
    },
  };
}
