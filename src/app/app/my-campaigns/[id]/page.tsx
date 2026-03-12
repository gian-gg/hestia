import { notFound } from "next/navigation";

import { MyCampaignDetailPage } from "@/components/dashboard/my-campaign-detail-page";
import { getCampaignAnalytics, getMyCampaignById } from "@/lib/campaigns";

type MyCampaignDetailRouteProps = {
  params: Promise<{ id: string }>;
};

export default async function MyCampaignDetailRoute({
  params,
}: MyCampaignDetailRouteProps) {
  const { id } = await params;
  const campaign = getMyCampaignById(id);

  if (!campaign) {
    notFound();
  }

  return (
    <MyCampaignDetailPage
      campaign={campaign}
      analytics={getCampaignAnalytics(campaign)}
    />
  );
}
