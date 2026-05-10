import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { DonationPageClient } from "@/components/campaigns/donation-page-client";
import { auth } from "@/lib/auth";
import { getPublicCampaignById } from "@/lib/public-campaigns";

type DonationDetailRouteProps = {
  params: Promise<{ id: string }>;
};

export default async function DonationDetailRoute({
  params,
}: DonationDetailRouteProps) {
  const { id } = await params;
  const [donation, session] = await Promise.all([
    getPublicCampaignById(id),
    auth.api.getSession({ headers: await headers() }),
  ]);

  if (!donation) {
    notFound();
  }

  const currentUser = session?.user
    ? {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
      }
    : null;

  return <DonationPageClient donation={donation} currentUser={currentUser} />;
}
