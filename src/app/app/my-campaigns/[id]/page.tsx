import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

import { MyCampaignDetailPage } from "@/components/dashboard/my-campaign-detail-page";
import { auth } from "@/lib/auth";
import { getCampaignAnalytics } from "@/lib/campaigns";
import { getCampaignByIdForOrganizer } from "@/lib/my-campaigns-query";

type MyCampaignDetailRouteProps = {
  params: Promise<{ id: string }>;
};

export default async function MyCampaignDetailRoute({
  params,
}: MyCampaignDetailRouteProps) {
  const { id } = await params;
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/get-started");
  }

  const campaign = await getCampaignByIdForOrganizer(id, {
    id: session.user.id,
    name: session.user.name,
  });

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
