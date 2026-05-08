"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";

import { MotionItem, MotionStagger } from "@/components/motion/primitives";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { DonationCard } from "@/components/campaigns/donation-card";
import {
  DONATION_CATEGORIES,
  type ActiveDonation,
  type DonationCategory,
} from "@/constants/campaigns";

type DonationsGridProps = {
  campaigns: readonly ActiveDonation[];
};

export function DonationsGrid({ campaigns }: DonationsGridProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const [activeCategory, setActiveCategory] = useState<DonationCategory>("All");

  const filteredDonations = useMemo(
    () =>
      activeCategory === "All"
        ? campaigns
        : campaigns.filter((d) => d.category === activeCategory),
    [activeCategory, campaigns],
  );

  return (
    <div className="space-y-6">
      {/* Category filter pills */}
      <LayoutGroup id="donation-category-filter">
        <div className="flex flex-wrap gap-1.5">
          {DONATION_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className="focus-visible:ring-ring relative border border-border/70 px-3 py-1.5 text-[10px] uppercase tracking-wider transition-colors focus-visible:ring-2 focus-visible:outline-none sm:text-xs"
            >
              {activeCategory === category ? (
                <motion.span
                  layoutId="donation-category-pill"
                  className="absolute inset-0 border border-primary/45 bg-primary/15"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }}
                />
              ) : null}
              <span className="relative">{category}</span>
            </button>
          ))}
        </div>
      </LayoutGroup>

      {/* Donations grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{
            duration: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <MotionStagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDonations.map((donation) => (
              <MotionItem key={donation.id}>
                <DonationCard
                  donation={donation}
                  shouldReduceMotion={shouldReduceMotion}
                />
              </MotionItem>
            ))}
          </MotionStagger>

          {filteredDonations.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-sm text-muted-foreground">
                No active campaigns in this category yet.
              </p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
