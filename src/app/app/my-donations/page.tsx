import { DonationHistory } from "@/components/dashboard/donation-history";
import { MY_DONATIONS } from "@/constants/dashboard";

export default function MyDonationsPage() {
  return (
    <section className="mx-auto w-full max-w-[92rem] px-4 py-6 sm:px-10 sm:py-8">
      <div className="space-y-2">
        <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-primary/80">
          Workspace
        </p>
        <h1 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
          My Donations
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Review your donation history, payment modes, and campaign status at a
          glance.
        </p>
      </div>

      <div className="mt-6">
        <DonationHistory donations={MY_DONATIONS} />
      </div>
    </section>
  );
}
