import { notFound } from "next/navigation";

import { MyDonationDetailPage } from "@/components/dashboard/my-donation-detail-page";
import { getCampaignAnalytics } from "@/lib/campaigns";
import { resolveMyDonationDetail } from "@/lib/my-donations";

type MyDonationDetailRouteProps = {
  params: Promise<{ id: string }>;
};

export default async function MyDonationDetailRoute({
  params,
}: MyDonationDetailRouteProps) {
  const { id } = await params;
  const detail = resolveMyDonationDetail(id);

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
