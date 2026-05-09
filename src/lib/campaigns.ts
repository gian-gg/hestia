import { MY_CAMPAIGNS } from "@/constants/dashboard";
import { ACTIVE_DONATIONS, type ActiveDonation } from "@/constants/campaigns";
import { getDonationTransparency } from "@/constants/donation-transparency";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

export type CampaignAnalytics = {
  activeDays: number;
  amountRemaining: number;
  averageDonation: number;
  biggestDonation: number;
  donorVelocity: number;
  fundingVelocity: number;
  latestActivityDate: string;
  progressPercentage: number;
  proofCoverage: number;
  topAllocationAmount: number;
  topAllocationLabel: string;
};

function toUtcDate(date: string): Date {
  return date.includes("T") ? new Date(date) : new Date(`${date}T00:00:00Z`);
}

function getLatestActivityDate(campaign: ActiveDonation): string {
  const activityDates = [
    campaign.createdAt,
    ...campaign.updates.map((update) => update.createdAt),
    ...campaign.donors.map((donor) => donor.date),
  ];

  return activityDates.reduce((latest, current) =>
    current > latest ? current : latest,
  );
}

export function formatCampaignDate(date: string): string {
  return new Intl.DateTimeFormat("en-PH", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(toUtcDate(date));
}

export function getCampaignById(id: string): ActiveDonation | undefined {
  return ACTIVE_DONATIONS.find((campaign) => campaign.id === id);
}

export function getMyCampaignById(id: string): ActiveDonation | undefined {
  return MY_CAMPAIGNS.find((campaign) => campaign.id === id);
}

export function getCampaignAnalytics(
  campaign: ActiveDonation,
): CampaignAnalytics {
  const latestActivityDate = getLatestActivityDate(campaign);
  const activeDays =
    Math.floor(
      (toUtcDate(latestActivityDate).getTime() -
        toUtcDate(campaign.createdAt).getTime()) /
        DAY_IN_MS,
    ) + 1;
  const amountRemaining = Math.max(
    campaign.targetAmount - campaign.raisedAmount,
    0,
  );
  const averageDonation = Math.round(
    campaign.raisedAmount / Math.max(campaign.donorCount, 1),
  );
  const biggestDonation = Math.max(
    0,
    ...campaign.donors.map((donor) => donor.amount),
  );
  const topAllocation = campaign.breakdown.reduce((largest, entry) =>
    entry.amount > largest.amount ? entry : largest,
  );
  const transparency = getDonationTransparency(campaign);

  return {
    activeDays: Math.max(activeDays, 1),
    amountRemaining,
    averageDonation,
    biggestDonation,
    donorVelocity: Number(
      (campaign.donorCount / Math.max(activeDays, 1)).toFixed(1),
    ),
    fundingVelocity: Math.round(
      campaign.raisedAmount / Math.max(activeDays, 1),
    ),
    latestActivityDate,
    progressPercentage: Math.min(
      Math.round((campaign.raisedAmount / campaign.targetAmount) * 100),
      100,
    ),
    proofCoverage: transparency.coverage,
    topAllocationAmount: topAllocation.amount,
    topAllocationLabel: topAllocation.label,
  };
}
