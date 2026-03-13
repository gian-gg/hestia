import { DonationHistory } from "@/components/dashboard/donation-history";
import { MyDonationsOverview } from "@/components/dashboard/my-donations-overview";
import { MY_DONATIONS } from "@/constants/dashboard";
import { getMyDonationsAnalytics } from "@/lib/my-donations";

export default function MyDonationsPage() {
  const analytics = getMyDonationsAnalytics(MY_DONATIONS);

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto w-full max-w-[92rem] px-4 py-6 sm:px-10 sm:py-8">
        <div>
          <MyDonationsOverview analytics={analytics} />
        </div>

        <div className="mt-8">
          <DonationHistory donations={MY_DONATIONS} />
        </div>
      </div>
    </section>
  );
}
