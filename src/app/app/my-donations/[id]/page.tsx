import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

import { MyDonationDetailPage } from "@/components/dashboard/my-donation-detail-page";
import { auth } from "@/lib/auth";
import { getCampaignAnalytics } from "@/lib/campaigns";
import { getMyDonationDetailForUser } from "@/lib/my-donations-server";

export const dynamic = "force-dynamic";

type MyDonationDetailRouteProps = {
  params: Promise<{ id: string }>;
};

export default async function MyDonationDetailRoute({
  params,
}: MyDonationDetailRouteProps) {
  const { id } = await params;
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/get-started");
  }

  const detail = await getMyDonationDetailForUser(id, session.user.id);

  if (!detail) {
    notFound();
  }

  return (
    <MyDonationDetailPage
      detail={detail}
      analytics={getCampaignAnalytics(detail.campaign)}
    />
  );
}
