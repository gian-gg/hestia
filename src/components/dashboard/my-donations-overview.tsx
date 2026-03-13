import { formatDonationHistoryDate } from "@/lib/my-donations";
import type { MyDonationsAnalytics } from "@/types/my-donations";

type MyDonationsOverviewProps = {
  analytics: MyDonationsAnalytics;
};

function formatCurrency(value: number): string {
  return `₱${value.toLocaleString()}`;
}

export function MyDonationsOverview({ analytics }: MyDonationsOverviewProps) {
  const cards: readonly {
    label: string;
    value: string;
    helper: string;
    className: string;
  }[] = [
    {
      label: "Total Donated",
      value: formatCurrency(analytics.totalDonated),
      helper: "Across all recorded contributions",
      className:
        "border-primary/20 bg-[linear-gradient(145deg,rgba(234,64,52,0.12),rgba(255,255,255,0.94)_72%)]",
    },
    {
      label: "Donation Records",
      value: analytics.donationCount.toLocaleString(),
      helper: "Successful contributions logged",
      className:
        "border-orange-300/40 bg-[linear-gradient(145deg,rgba(255,140,66,0.16),rgba(255,255,255,0.94)_74%)]",
    },
    {
      label: "Campaigns Supported",
      value: analytics.campaignsSupported.toLocaleString(),
      helper: "Unique causes you backed",
      className:
        "border-rose-300/35 bg-[linear-gradient(145deg,rgba(255,107,157,0.13),rgba(255,255,255,0.95)_76%)]",
    },
  ] as const;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary/80">
            Overview
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em]">
            Donation Analytics
          </h2>
        </div>
        <p className="text-xs text-muted-foreground">
          Latest donation{" "}
          {analytics.latestDonationDate
            ? formatDonationHistoryDate(analytics.latestDonationDate)
            : "not available"}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.label}
            className={`relative overflow-hidden border p-4 backdrop-blur-sm ${card.className}`}
          >
            <div className="pointer-events-none absolute right-0 top-0 h-16 w-16 bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,rgba(255,255,255,0)_72%)]" />
            <p className="relative text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              {card.label}
            </p>
            <p className="relative mt-2 text-xl font-semibold tracking-[-0.03em]">
              {card.value}
            </p>
            <p className="relative mt-1 text-xs leading-relaxed text-muted-foreground">
              {card.helper}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
