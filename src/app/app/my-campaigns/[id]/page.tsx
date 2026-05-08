import { notFound } from "next/navigation";

type MyCampaignDetailRouteProps = {
  params: Promise<{ id: string }>;
};

export default async function MyCampaignDetailRoute({
  params,
}: MyCampaignDetailRouteProps) {
  await params;
  notFound();
}
