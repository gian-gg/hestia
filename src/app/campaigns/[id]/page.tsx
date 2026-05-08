import { notFound } from "next/navigation";

import { DonationPageClient } from "@/components/campaigns/donation-page-client";
import { getActiveCampaignById } from "@/lib/public-campaigns";

type DonationDetailRouteProps = {
  params: Promise<{ id: string }>;
};

export default async function DonationDetailRoute({
  params,
}: DonationDetailRouteProps) {
  const { id } = await params;
  const donation = await getActiveCampaignById(id);

  if (!donation) {
    notFound();
  }

  return <DonationPageClient donation={donation} />;
}
