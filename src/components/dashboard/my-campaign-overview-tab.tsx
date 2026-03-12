"use client";

import { motion } from "framer-motion";

import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import type { ActiveDonation } from "@/constants/donations";
import { formatCampaignDate, type CampaignAnalytics } from "@/lib/campaigns";

type MyCampaignOverviewTabProps = {
  campaign: ActiveDonation;
  analytics: CampaignAnalytics;
};

function formatCurrency(value: number): string {
  return `₱${value.toLocaleString()}`;
}

export function MyCampaignOverviewTab({
  campaign,
  analytics,
}: MyCampaignOverviewTabProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
      <div className="space-y-6">
        <div className="border border-border/70 bg-background/72 p-5 backdrop-blur-sm sm:p-6">
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary/80">
            Campaign Brief
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-foreground/88">
            {campaign.longDescription}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="border border-border/70 bg-background/72 p-4 backdrop-blur-sm">
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Amount Remaining
            </p>
            <p className="mt-2 text-lg font-semibold tracking-[-0.02em]">
              {formatCurrency(analytics.amountRemaining)}
            </p>
          </div>
          <div className="border border-border/70 bg-background/72 p-4 backdrop-blur-sm">
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Latest Activity
            </p>
            <p className="mt-2 text-lg font-semibold tracking-[-0.02em]">
              {formatCampaignDate(analytics.latestActivityDate)}
            </p>
          </div>
          <div className="border border-border/70 bg-background/72 p-4 backdrop-blur-sm">
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Largest Allocation
            </p>
            <p className="mt-2 text-lg font-semibold tracking-[-0.02em]">
              {formatCurrency(analytics.topAllocationAmount)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {analytics.topAllocationLabel}
            </p>
          </div>
        </div>
      </div>

      <div className="border border-border/70 bg-background/72 p-5 backdrop-blur-sm sm:p-6">
        <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary/80">
          Fund Breakdown
        </h3>
        <div className="mt-4 space-y-3">
          {campaign.breakdown.map((item, index) => {
            const percentage = (item.amount / campaign.targetAmount) * 100;

            return (
              <div key={item.label}>
                <div className="mb-1 flex items-baseline justify-between text-xs">
                  <span className="text-foreground/80">{item.label}</span>
                  <span className="font-medium tabular-nums">
                    {formatCurrency(item.amount)}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden bg-border/50">
                  <motion.div
                    className="h-full bg-primary/50"
                    initial={{ width: "0%" }}
                    animate={{ width: `${String(percentage)}%` }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.8,
                      delay: shouldReduceMotion ? 0 : index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex items-baseline justify-between border-t border-border/40 pt-3 text-xs">
          <span className="font-medium">Target Total</span>
          <span className="font-semibold">
            {formatCurrency(campaign.targetAmount)}
          </span>
        </div>
      </div>
    </div>
  );
}
