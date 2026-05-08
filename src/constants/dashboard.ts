/* ─── Dashboard Constants ────────────────────────────────────────────────── */

import type { DonationPaymentMode } from "@/types/donation-flow";
import {
  ACTIVE_DONATIONS,
  DONATIONS_SUMMARY,
  type ActiveDonation,
} from "@/constants/campaigns";

/* ─── User ───────────────────────────────────────────────────────────────── */

export type DashboardUser = {
  name: string;
  initials: string;
  role: string;
  joinedDate: string;
};

// TODO(auth): replace with real session data once all dashboard surfaces read useSession()
export const DASHBOARD_USER: DashboardUser = {
  name: "Gian",
  initials: "GN",
  role: "Community Organizer",
  joinedDate: "2025-11-01",
} as const;

/* ─── Overview Stats ─────────────────────────────────────────────────────── */

export type OverviewStat = {
  label: string;
  value: number;
  prefix: string;
  suffix: string;
  trend: string;
  trendDirection: "up" | "down" | "neutral";
  iconName: string;
};

export const OVERVIEW_STATS: readonly OverviewStat[] = [
  {
    label: "Total Raised",
    value: Math.round(DONATIONS_SUMMARY.totalRaised / 1000),
    prefix: "₱",
    suffix: "k",
    trend: "+12.4%",
    trendDirection: "up",
    iconName: "money",
  },
  {
    label: "Total Donors",
    value: DONATIONS_SUMMARY.totalDonors,
    prefix: "",
    suffix: "",
    trend: "+8.2%",
    trendDirection: "up",
    iconName: "users",
  },
  {
    label: "Active Campaigns",
    value: ACTIVE_DONATIONS.filter((d) => d.status !== "completed").length,
    prefix: "",
    suffix: "",
    trend: "2 urgent",
    trendDirection: "neutral",
    iconName: "campaigns",
  },
  {
    label: "Families Helped",
    value: DONATIONS_SUMMARY.familiesHelped,
    prefix: "",
    suffix: "",
    trend: "+64 this month",
    trendDirection: "up",
    iconName: "families",
  },
] as const;

/* ─── Quick Actions ──────────────────────────────────────────────────────── */

export type QuickAction = {
  label: string;
  description: string;
  href: string;
  iconName: string;
};

export const QUICK_ACTIONS: readonly QuickAction[] = [
  {
    label: "Create Campaign",
    description: "Start a new fundraising campaign",
    href: "#",
    iconName: "create",
  },
  {
    label: "Browse Campaigns",
    description: "Explore active community campaigns",
    href: "/campaigns",
    iconName: "browse",
  },
  {
    label: "View Reports",
    description: "Transparency and audit reports",
    href: "#",
    iconName: "reports",
  },
  {
    label: "Settings",
    description: "Manage your account preferences",
    href: "#",
    iconName: "settings",
  },
] as const;

/* ─── Recent Activity ────────────────────────────────────────────────────── */

export type ActivityType =
  | "donation"
  | "campaign"
  | "proof"
  | "milestone"
  | "delivery";

export type ActivityItem = {
  id: string;
  type: ActivityType;
  text: string;
  timestamp: string;
  highlight?: string;
};

export const RECENT_ACTIVITY: readonly ActivityItem[] = [
  {
    id: "act-1",
    type: "donation",
    text: "Dr. Elena Reyes donated ₱25,000 to Emergency Medical Fund",
    timestamp: "2 minutes ago",
    highlight: "₱25,000",
  },
  {
    id: "act-2",
    type: "proof",
    text: "Proof published: 320 food packs distributed in Tacloban",
    timestamp: "18 minutes ago",
    highlight: "320 food packs",
  },
  {
    id: "act-3",
    type: "milestone",
    text: "Sitio Maligaya Water System reached 100% funding",
    timestamp: "1 hour ago",
    highlight: "100%",
  },
  {
    id: "act-4",
    type: "delivery",
    text: "15 refurbished bangkas delivered to families in Brgy. San Teodoro",
    timestamp: "3 hours ago",
    highlight: "15 bangkas",
  },
  {
    id: "act-5",
    type: "campaign",
    text: "New campaign launched: Barangay Hall Solar Panel Installation",
    timestamp: "5 hours ago",
  },
  {
    id: "act-6",
    type: "donation",
    text: "SM Foundation donated ₱30,000 to Evacuation Center Food Packs",
    timestamp: "6 hours ago",
    highlight: "₱30,000",
  },
  {
    id: "act-7",
    type: "proof",
    text: "Antibiotics and prenatal supplements shipped — ETA 2 days",
    timestamp: "8 hours ago",
  },
  {
    id: "act-8",
    type: "milestone",
    text: "12 of 18 scholars matched with mentors from alumni network",
    timestamp: "1 day ago",
    highlight: "12 scholars",
  },
] as const;

/* ─── Sidebar Navigation ────────────────────────────────────────────────── */

export type SidebarNavItem = {
  label: string;
  href: string;
  iconName: string;
};

export const SIDEBAR_NAV: readonly SidebarNavItem[] = [
  {
    label: "My Campaigns",
    href: "/app/my-campaigns",
    iconName: "campaigns",
  },
  {
    label: "My Donations",
    href: "/app/my-donations",
    iconName: "donations",
  },
] as const;

/* ─── Personal Dashboard Data ───────────────────────────────────────────── */

const MY_CAMPAIGN_ID_SET = new Set<string>(["don-001", "don-002"]);

export const MY_CAMPAIGNS: readonly ActiveDonation[] = ACTIVE_DONATIONS.filter(
  (campaign) => MY_CAMPAIGN_ID_SET.has(campaign.id),
);

export type MyDonationHistoryItem = {
  id: string;
  campaignId: string;
  amount: number;
  donatedAt: string;
  paymentMode: DonationPaymentMode;
  notificationEnabled: boolean;
};

export const MY_DONATIONS: readonly MyDonationHistoryItem[] = [
  {
    id: "my-don-001",
    campaignId: "don-002",
    amount: 5000,
    donatedAt: "2026-03-11",
    paymentMode: "wallet",
    notificationEnabled: true,
  },
  {
    id: "my-don-002",
    campaignId: "don-001",
    amount: 1500,
    donatedAt: "2026-03-08",
    paymentMode: "card",
    notificationEnabled: false,
  },
  {
    id: "my-don-003",
    campaignId: "don-003",
    amount: 2000,
    donatedAt: "2026-03-04",
    paymentMode: "bank",
    notificationEnabled: true,
  },
  {
    id: "my-don-004",
    campaignId: "don-002",
    amount: 750,
    donatedAt: "2026-02-28",
    paymentMode: "ewallet",
    notificationEnabled: true,
  },
] as const;
