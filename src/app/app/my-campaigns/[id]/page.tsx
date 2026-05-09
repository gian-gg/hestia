import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

import { MyCampaignDetailPage } from "@/components/dashboard/my-campaign-detail-page";
import { auth } from "@/lib/auth";
import { getCampaignAnalytics } from "@/lib/campaigns";
import { getCampaignByIdForOrganization } from "@/lib/my-campaigns-query";
import { getOrganizationForUser } from "@/lib/organizations";

export const dynamic = "force-dynamic";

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

  const org = await getOrganizationForUser(session.user.id);
  if (!org) {
    redirect("/app/my-campaigns");
  }

  const campaign = await getCampaignByIdForOrganization(id, {
    id: org.id,
    name: org.name,
    iconUrl: org.iconUrl,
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
