import "server-only";

import { desc, eq, inArray, sql } from "drizzle-orm";

import { db } from "@/db";
import {
  campaign,
  campaignUpdate,
  donation,
  organization,
  user,
} from "@/db/schema";

import { getAggregatesByCampaign } from "./public-campaigns";

const PUBLIC_CAMPAIGN_STATUSES = ["active", "completed"] as const;

const MS_PER_MIN = 60_000;
const MS_PER_HOUR = MS_PER_MIN * 60;
const MS_PER_DAY = MS_PER_HOUR * 24;

function timeAgo(date: Date): string {
  const diff = Math.max(0, Date.now() - date.getTime());
  if (diff < 5 * MS_PER_MIN) return "just now";
  if (diff < MS_PER_HOUR) return `${Math.round(diff / MS_PER_MIN)}m ago`;
  if (diff < MS_PER_DAY) return `${Math.round(diff / MS_PER_HOUR)}h ago`;
  const d = Math.round(diff / MS_PER_DAY);
  if (d < 7) return `${d}d ago`;
  if (d < 30) return `${Math.round(d / 7)}w ago`;
  if (d < 365) return `${Math.round(d / 30)}mo ago`;
  return `${Math.round(d / 365)}y ago`;
}

/* ─── Activity feed (campaign updates across the network) ────────────────── */

export type LandingActivityItem = {
  id: string;
  message: string;
  campaignId: string;
  timeAgo: string;
};

export async function getLandingActivityFeed(
  limit = 30,
): Promise<readonly LandingActivityItem[]> {
  const rows = await db
    .select({
      id: campaignUpdate.id,
      campaignId: campaignUpdate.campaignId,
      title: campaignUpdate.title,
      createdAt: campaignUpdate.createdAt,
      organizerName: organization.name,
    })
    .from(campaignUpdate)
    .innerJoin(campaign, eq(campaign.id, campaignUpdate.campaignId))
    .innerJoin(organization, eq(organization.id, campaign.organizationId))
    .where(inArray(campaign.status, [...PUBLIC_CAMPAIGN_STATUSES]))
    .orderBy(desc(campaignUpdate.createdAt))
    .limit(limit);

  return rows.map((row) => ({
    id: row.id,
    campaignId: row.campaignId,
    message: `${row.organizerName}: ${row.title}`,
    timeAgo: timeAgo(row.createdAt),
  }));
}

/* ─── Recent donations across all campaigns ──────────────────────────────── */

export type LandingDonationEntry = {
  id: string;
  donor: string;
  amount: number;
  campaign: string;
  campaignId: string;
  organizer: string;
  timeAgo: string;
};

export async function getLandingRecentDonations(
  limit = 8,
): Promise<readonly LandingDonationEntry[]> {
  const rows = await db
    .select({
      id: donation.id,
      amount: donation.amount,
      createdAt: donation.createdAt,
      guestName: donation.guestName,
      userName: user.name,
      campaignId: campaign.id,
      campaignTitle: campaign.title,
      organizerName: organization.name,
    })
    .from(donation)
    .innerJoin(campaign, eq(campaign.id, donation.campaignId))
    .innerJoin(organization, eq(organization.id, campaign.organizationId))
    .leftJoin(user, eq(user.id, donation.userId))
    .where(inArray(campaign.status, [...PUBLIC_CAMPAIGN_STATUSES]))
    .orderBy(desc(donation.createdAt))
    .limit(limit);

  return rows.map((row) => ({
    id: row.id,
    donor: row.userName ?? row.guestName ?? "Anonymous",
    amount: row.amount,
    campaign: row.campaignTitle,
    campaignId: row.campaignId,
    organizer: row.organizerName,
    timeAgo: timeAgo(row.createdAt),
  }));
}

/* ─── Featured active campaigns ──────────────────────────────────────────── */

export type LandingFeaturedCampaign = {
  id: string;
  title: string;
  description: string;
  location: string;
  category: string;
  status: "active" | "completed";
  daysLeft: number;
  raisedAmount: number;
  targetAmount: number;
  donorCount: number;
  organizerName: string;
};

function daysUntil(endDate: string): number {
  const end = new Date(endDate);
  const diff = end.getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / MS_PER_DAY));
}

export async function getLandingFeaturedCampaigns(
  limit = 3,
): Promise<readonly LandingFeaturedCampaign[]> {
  const rows = await db
    .select({
      id: campaign.id,
      title: campaign.title,
      description: campaign.description,
      location: campaign.location,
      category: campaign.category,
      status: campaign.status,
      endDate: campaign.endDate,
      targetAmount: campaign.targetAmount,
      organizerName: organization.name,
    })
    .from(campaign)
    .innerJoin(organization, eq(organization.id, campaign.organizationId))
    .where(eq(campaign.status, "active"))
    .orderBy(desc(campaign.createdAt))
    .limit(limit);

  if (rows.length === 0) return [];

  const aggregates = await getAggregatesByCampaign(rows.map((r) => r.id));

  return rows.map((row) => {
    const aggregate = aggregates.get(row.id) ?? {
      raisedAmount: 0,
      donorCount: 0,
    };
    return {
      id: row.id,
      title: row.title,
      description: row.description,
      location: row.location,
      category: row.category,
      status: row.status as "active" | "completed",
      daysLeft: daysUntil(row.endDate),
      raisedAmount: aggregate.raisedAmount,
      targetAmount: row.targetAmount,
      donorCount: aggregate.donorCount,
      organizerName: row.organizerName,
    };
  });
}

/* ─── Verified organizations for the trust marquee ───────────────────────── */

export type LandingTrustOrg = {
  id: string;
  name: string;
  iconUrl: string | null;
  initials: string;
};

function deriveInitials(name: string): string {
  const cleaned = name.replace(/[^A-Za-z0-9 ]/g, " ").trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "??";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export async function getLandingVerifiedOrganizations(
  limit = 12,
): Promise<readonly LandingTrustOrg[]> {
  const rows = await db
    .select({
      id: organization.id,
      name: organization.name,
      iconUrl: organization.iconUrl,
    })
    .from(organization)
    .where(eq(organization.verificationStatus, "approved"))
    .orderBy(desc(organization.updatedAt))
    .limit(limit);

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    iconUrl: row.iconUrl,
    initials: deriveInitials(row.name),
  }));
}

/* ─── Network-wide impact stats ──────────────────────────────────────────── */

export type LandingImpactStat = {
  label: string;
  value: number;
  prefix: string;
  suffix: string;
};

export async function getLandingImpactStats(): Promise<
  readonly LandingImpactStat[]
> {
  const [donationAgg, campaignAgg, orgAgg] = await Promise.all([
    db
      .select({
        totalRaised: sql<number>`coalesce(sum(${donation.amount}), 0)::int`,
        donorCount: sql<number>`count(distinct coalesce(${donation.userId}, ${donation.id}::text))::int`,
      })
      .from(donation)
      .innerJoin(campaign, eq(campaign.id, donation.campaignId))
      .where(inArray(campaign.status, [...PUBLIC_CAMPAIGN_STATUSES])),
    db
      .select({
        campaignCount: sql<number>`count(*)::int`,
      })
      .from(campaign)
      .where(inArray(campaign.status, [...PUBLIC_CAMPAIGN_STATUSES])),
    db
      .select({
        verifiedOrgs: sql<number>`count(*)::int`,
      })
      .from(organization)
      .where(eq(organization.verificationStatus, "approved")),
  ]);

  const totalRaised = donationAgg[0]?.totalRaised ?? 0;
  const donorCount = donationAgg[0]?.donorCount ?? 0;
  const campaignCount = campaignAgg[0]?.campaignCount ?? 0;
  const verifiedOrgs = orgAgg[0]?.verifiedOrgs ?? 0;

  return [
    { label: "Pesos delivered", value: totalRaised, prefix: "₱", suffix: "" },
    { label: "Verified donors", value: donorCount, prefix: "", suffix: "" },
    { label: "Public campaigns", value: campaignCount, prefix: "", suffix: "" },
    {
      label: "Verified organizations",
      value: verifiedOrgs,
      prefix: "",
      suffix: "",
    },
  ];
}

/* ─── Bundle for landing page server fetch ───────────────────────────────── */

export type LandingPageData = {
  activity: readonly LandingActivityItem[];
  recentDonations: readonly LandingDonationEntry[];
  featuredCampaigns: readonly LandingFeaturedCampaign[];
  trustOrgs: readonly LandingTrustOrg[];
  impactStats: readonly LandingImpactStat[];
};

export async function getLandingPageData(): Promise<LandingPageData> {
  const [activity, recentDonations, featuredCampaigns, trustOrgs, impactStats] =
    await Promise.all([
      getLandingActivityFeed(30),
      getLandingRecentDonations(8),
      getLandingFeaturedCampaigns(3),
      getLandingVerifiedOrganizations(12),
      getLandingImpactStats(),
    ]);

  return {
    activity,
    recentDonations,
    featuredCampaigns,
    trustOrgs,
    impactStats,
  };
}
