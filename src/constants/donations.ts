/* ─── Active Donations Constants ─────────────────────────────────────────── */

export type DonationStatus = "active" | "urgent" | "completed";

export type DonationCategory =
  | "All"
  | "Education"
  | "Medical"
  | "Relief"
  | "Livelihood"
  | "Infrastructure";

export type ActiveDonation = {
  id: string;
  title: string;
  description: string;
  targetAmount: number;
  raisedAmount: number;
  donorCount: number;
  daysLeft: number;
  status: DonationStatus;
  category: Exclude<DonationCategory, "All">;
  organizer: {
    name: string;
    type: string;
  };
};

export const DONATION_CATEGORIES: readonly DonationCategory[] = [
  "All",
  "Education",
  "Medical",
  "Relief",
  "Livelihood",
  "Infrastructure",
] as const;

export const ACTIVE_DONATIONS: readonly ActiveDonation[] = [
  {
    id: "don-001",
    title: "Barangay Rosario School Supplies Drive",
    description:
      "Providing notebooks, pens, and school bags to 120 students preparing for the new school year in Barangay Rosario.",
    targetAmount: 85000,
    raisedAmount: 72450,
    donorCount: 148,
    daysLeft: 12,
    status: "active",
    category: "Education",
    organizer: { name: "Gawad Kalinga", type: "NGO" },
  },
  {
    id: "don-002",
    title: "Emergency Medical Fund — Typhoon Survivors",
    description:
      "Urgent medical supplies and first-aid kits for 340 families displaced by Typhoon Ondoy in Southern Leyte.",
    targetAmount: 250000,
    raisedAmount: 198000,
    donorCount: 412,
    daysLeft: 3,
    status: "urgent",
    category: "Medical",
    organizer: { name: "Philippine Red Cross", type: "Humanitarian Org" },
  },
  {
    id: "don-003",
    title: "Sitio Maligaya Water System Repair",
    description:
      "Restoring clean water access for 86 households after pipeline damage from the recent flooding season.",
    targetAmount: 180000,
    raisedAmount: 180000,
    donorCount: 267,
    daysLeft: 0,
    status: "completed",
    category: "Infrastructure",
    organizer: { name: "Habitat for Humanity PH", type: "Non-profit" },
  },
  {
    id: "don-004",
    title: "Fisherfolk Livelihood Recovery Program",
    description:
      "Replacing boats, nets, and gear for 45 fisherfolk families whose equipment was destroyed during the monsoon season.",
    targetAmount: 320000,
    raisedAmount: 156800,
    donorCount: 203,
    daysLeft: 21,
    status: "active",
    category: "Livelihood",
    organizer: { name: "Bayan Academy", type: "Social Enterprise" },
  },
  {
    id: "don-005",
    title: "Community Health Center Medicine Restock",
    description:
      "Critical restocking of antibiotics, vitamins, and prenatal supplements for the lone health center serving 3 barangays.",
    targetAmount: 120000,
    raisedAmount: 108600,
    donorCount: 189,
    daysLeft: 5,
    status: "urgent",
    category: "Medical",
    organizer: { name: "Remote Area Medical PH", type: "Medical Non-profit" },
  },
  {
    id: "don-006",
    title: "Scholarship Fund — Senior High Graduates",
    description:
      "Covering college entrance exam fees and first-semester tuition for 18 honor students from low-income families.",
    targetAmount: 450000,
    raisedAmount: 247500,
    donorCount: 326,
    daysLeft: 30,
    status: "active",
    category: "Education",
    organizer: { name: "Ayala Foundation", type: "Foundation" },
  },
  {
    id: "don-007",
    title: "Evacuation Center Food Packs",
    description:
      "Three-day food packs for 500 families currently sheltering in evacuation centers across Tacloban City.",
    targetAmount: 200000,
    raisedAmount: 167000,
    donorCount: 358,
    daysLeft: 2,
    status: "urgent",
    category: "Relief",
    organizer: { name: "DSWD Region VIII", type: "Government Agency" },
  },
  {
    id: "don-008",
    title: "Barangay Hall Solar Panel Installation",
    description:
      "Installing solar panels at the barangay hall to provide reliable power for community services and charging stations.",
    targetAmount: 280000,
    raisedAmount: 89600,
    donorCount: 97,
    daysLeft: 45,
    status: "active",
    category: "Infrastructure",
    organizer: { name: "WWF Philippines", type: "Conservation Org" },
  },
] as const;

export const DONATIONS_SUMMARY = {
  totalCampaigns: ACTIVE_DONATIONS.length,
  totalRaised: ACTIVE_DONATIONS.reduce((sum, d) => sum + d.raisedAmount, 0),
  totalDonors: ACTIVE_DONATIONS.reduce((sum, d) => sum + d.donorCount, 0),
  familiesHelped: 1284,
} as const;
