import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { DonationHistory } from "@/components/dashboard/donation-history";
import { MyDonationsOverview } from "@/components/dashboard/my-donations-overview";
import { auth } from "@/lib/auth";
import { getMyDonationsAnalytics } from "@/lib/my-donations";
import { listDonationsForUser } from "@/lib/my-donations-server";
import { getActiveCampaignsByIds } from "@/lib/public-campaigns";

export const dynamic = "force-dynamic";

export default async function MyDonationsPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/get-started");
  }

  const donations = await listDonationsForUser(session.user.id);
  const uniqueCampaignIds = Array.from(
    new Set(donations.map((donation) => donation.campaignId)),
  );
  const campaignsMap = await getActiveCampaignsByIds(uniqueCampaignIds);
  const campaigns = Array.from(campaignsMap.values());
  const analytics = getMyDonationsAnalytics(donations, campaignsMap);

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto w-full max-w-[92rem] px-4 py-6 sm:px-10 sm:py-8">
        <div>
          <MyDonationsOverview analytics={analytics} />
        </div>

        <div className="mt-8">
          <DonationHistory donations={donations} campaigns={campaigns} />
        </div>
      </div>
    </section>
  );
}
