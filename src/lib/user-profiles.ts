import { ACTIVE_DONATIONS, type ActiveDonation } from "@/constants/campaigns";
import { PUBLIC_PROFILES } from "@/constants/user-profiles";
import type {
  PublicDonationActivity,
  PublicProfile,
  PublicProfilePageData,
  PublicProfileStats,
} from "@/types/user-profile";

const CAMPAIGN_STATUS_ORDER: Record<ActiveDonation["status"], number> = {
  pending: 0,
  active: 1,
  inactive: 2,
  rejected: 3,
  completed: 4,
};

const PUBLIC_PROFILE_LOOKUP = new Map(
  PUBLIC_PROFILES.map((profile) => [profile.id, profile] as const),
);

function sortCampaigns(left: ActiveDonation, right: ActiveDonation): number {
  const statusDifference =
    CAMPAIGN_STATUS_ORDER[left.status] - CAMPAIGN_STATUS_ORDER[right.status];

  if (statusDifference !== 0) {
    return statusDifference;
  }

  return right.createdAt.localeCompare(left.createdAt);
}

function sortActivities(
  left: PublicDonationActivity,
  right: PublicDonationActivity,
): number {
  return right.date.localeCompare(left.date);
}

export function getPublicProfileById(id: string): PublicProfile | undefined {
  return PUBLIC_PROFILE_LOOKUP.get(id);
}

export function getCampaignsByProfileId(
  profileId: string,
): readonly ActiveDonation[] {
  return ACTIVE_DONATIONS.filter(
    (campaign) => campaign.organizer.profileId === profileId,
  ).sort(sortCampaigns);
}

export function getRecentPublicDonationsByProfileId(
  profileId: string,
): readonly PublicDonationActivity[] {
  return ACTIVE_DONATIONS.flatMap((campaign) =>
    campaign.donors.flatMap((donor, donorIndex) => {
      if (donor.profileId !== profileId) {
        return [];
      }

      return [
        {
          id: `${campaign.id}-${donor.date}-${String(donorIndex)}`,
          campaignId: campaign.id,
          campaignTitle: campaign.title,
          campaignStatus: campaign.status,
          amount: donor.amount,
          date: donor.date,
          message: donor.message || undefined,
        },
      ];
    }),
  ).sort(sortActivities);
}

export function getPublicProfileStats(profileId: string): PublicProfileStats {
  const campaigns = getCampaignsByProfileId(profileId);
  const recentDonations = getRecentPublicDonationsByProfileId(profileId);

  return {
    campaignCount: campaigns.length,
    totalRaised: campaigns.reduce(
      (sum, campaign) => sum + campaign.raisedAmount,
      0,
    ),
    donationCount: recentDonations.length,
    totalDonated: recentDonations.reduce(
      (sum, donation) => sum + donation.amount,
      0,
    ),
  };
}

export function getPublicProfilePageData(
  profileId: string,
): PublicProfilePageData | null {
  const profile = getPublicProfileById(profileId);

  if (!profile) {
    return null;
  }

  return {
    profile,
    campaigns: getCampaignsByProfileId(profileId),
    recentDonations: getRecentPublicDonationsByProfileId(profileId),
    stats: getPublicProfileStats(profileId),
  };
}
