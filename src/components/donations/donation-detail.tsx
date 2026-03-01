"use client";

import { motion } from "framer-motion";

import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { DonorsList } from "@/components/donations/donors-list";
import type { ActiveDonation } from "@/constants/donations";

type DonationDetailProps = {
  donation: ActiveDonation;
};

export function DonationDetail({ donation }: DonationDetailProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]"
      initial={
        shouldReduceMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 16, filter: "blur(6px)" }
      }
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {/* Left column — Description & Breakdown */}
      <div className="space-y-6">
        {/* Full description */}
        <div className="border border-border/70 bg-background/72 p-4 backdrop-blur-sm sm:p-5">
          <h2 className="mb-3 text-xs tracking-[0.16em] uppercase text-muted-foreground">
            About this campaign
          </h2>
          <p className="text-sm leading-relaxed text-foreground/90">
            {donation.longDescription}
          </p>
        </div>

        {/* Fund breakdown */}
        <div className="border border-border/70 bg-background/72 p-4 backdrop-blur-sm sm:p-5">
          <h2 className="mb-3 text-xs tracking-[0.16em] uppercase text-muted-foreground">
            Fund Breakdown
          </h2>
          <div className="space-y-2">
            {donation.breakdown.map((item, i) => {
              const percentage = (item.amount / donation.targetAmount) * 100;
              return (
                <div key={item.label}>
                  <div className="mb-1 flex items-baseline justify-between text-xs">
                    <span className="text-foreground/80">{item.label}</span>
                    <span className="font-medium tabular-nums">
                      ₱{item.amount.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-1 w-full overflow-hidden bg-border/50">
                    <motion.div
                      className="h-full bg-primary/45"
                      initial={{ width: "0%" }}
                      animate={{ width: `${String(percentage)}%` }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.9,
                        delay: 0.6 + i * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </div>
                </div>
              );
            })}
            <div className="mt-3 flex items-baseline justify-between border-t border-border/40 pt-2 text-xs">
              <span className="font-medium">Total</span>
              <span className="font-bold">
                ₱
                {donation.breakdown
                  .reduce((sum, item) => sum + item.amount, 0)
                  .toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Organizer card */}
        <div className="border border-border/70 bg-background/72 p-4 backdrop-blur-sm sm:p-5">
          <h2 className="mb-3 text-xs tracking-[0.16em] uppercase text-muted-foreground">
            Organizer
          </h2>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-primary/60 to-primary/20" />
            <div>
              <p className="text-sm font-semibold">{donation.organizer.name}</p>
              <p className="text-xs text-muted-foreground">
                {donation.organizer.type} · {donation.location}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right column — Timeline */}
      <div className="space-y-6">
        <div className="border border-border/70 bg-background/72 p-4 backdrop-blur-sm sm:p-5">
          <h2 className="mb-4 text-xs tracking-[0.16em] uppercase text-muted-foreground">
            Activity Timeline
          </h2>
          <div className="relative space-y-0">
            {/* Vertical line */}
            <div
              aria-hidden
              className="absolute top-1 bottom-1 left-[5px] w-px bg-border/70"
            />

            {donation.updates.map((update, i) => (
              <motion.div
                key={update.date + i}
                className="relative flex gap-3 pb-5 last:pb-0"
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: -8 }
                }
                animate={{ opacity: 1, x: 0 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.5,
                        delay: 0.7 + i * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
              >
                {/* Dot */}
                <div className="relative z-10 mt-1.5 flex h-[11px] w-[11px] shrink-0 items-center justify-center">
                  <div
                    className={`h-[7px] w-[7px] rounded-full ${
                      i === 0
                        ? "bg-primary ring-2 ring-primary/20"
                        : "bg-border"
                    }`}
                  />
                </div>

                <div>
                  <p className="text-[10px] tracking-wider uppercase text-muted-foreground">
                    {new Date(update.date).toLocaleDateString("en-PH", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-foreground/85">
                    {update.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Verification badge */}
        <div className="border border-border/70 bg-background/72 p-4 backdrop-blur-sm sm:p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-emerald-500/20 bg-emerald-500/10">
              <span className="text-sm">✓</span>
            </div>
            <div>
              <p className="text-xs font-semibold">Verified Campaign</p>
              <p className="mt-0.5 text-[10px] leading-relaxed text-muted-foreground">
                This campaign has been verified by the Hestia transparency team.
                All fund movements are tracked and published in real time.
              </p>
            </div>
          </div>
        </div>

        {/* Donors list */}
        <DonorsList
          donors={donation.donors}
          totalDonorCount={donation.donorCount}
        />
      </div>
    </motion.div>
  );
}
