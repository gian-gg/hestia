import type { ActiveDonation, DonationStatus } from "@/constants/campaigns";

export type PublicProfileKind = "individual" | "organization";

export type PublicProfile = {
  id: string;
  name: string;
  kind: PublicProfileKind;
  headline: string;
  bio: string;
  location: string;
  joinedDate: string;
  initials: string;
};

export type PublicProfileStats = {
  campaignCount: number;
  totalRaised: number;
  donationCount: number;
  totalDonated: number;
};

export type PublicDonationActivity = {
  id: string;
  campaignId: string;
  campaignTitle: string;
  campaignStatus: DonationStatus;
  amount: number;
  date: string;
  message?: string;
};

export type PublicProfilePageData = {
  profile: PublicProfile;
  campaigns: readonly ActiveDonation[];
  recentDonations: readonly PublicDonationActivity[];
  stats: PublicProfileStats;
};
