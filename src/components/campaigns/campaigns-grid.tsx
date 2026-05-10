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
  completedCampaigns?: readonly ActiveDonation[];
};

type StatusTab = "active" | "completed";

const STATUS_TABS: readonly { id: StatusTab; label: string }[] = [
  { id: "active", label: "Active" },
  { id: "completed", label: "Completed" },
];

export function DonationsGrid({
  campaigns,
  completedCampaigns = [],
}: DonationsGridProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const [activeStatus, setActiveStatus] = useState<StatusTab>("active");
  const [activeCategory, setActiveCategory] = useState<DonationCategory>("All");

  const sourceCampaigns =
    activeStatus === "completed" ? completedCampaigns : campaigns;

  const filteredDonations = useMemo(
    () =>
      activeCategory === "All"
        ? sourceCampaigns
        : sourceCampaigns.filter((d) => d.category === activeCategory),
    [activeCategory, sourceCampaigns],
  );

  const emptyMessage =
    activeStatus === "completed"
      ? "No completed campaigns in this category yet."
      : "No active campaigns in this category yet.";

  return (
    <div className="space-y-6">
      {/* Status tabs */}
      <LayoutGroup id="donation-status-tabs">
        <div
          role="tablist"
          aria-label="Campaign status"
          className="flex flex-wrap items-center gap-1 border-b border-border/60"
        >
          {STATUS_TABS.map((tab) => {
            const isActive = activeStatus === tab.id;
            const count =
              tab.id === "completed"
                ? completedCampaigns.length
                : campaigns.length;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStatus(tab.id)}
                className={`relative inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
                <span
                  className={`min-w-[1.25rem] border px-1.5 py-0.5 text-center text-[10px] font-semibold tabular-nums ${
                    isActive
                      ? tab.id === "completed"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700"
                        : "border-primary/30 bg-primary/10 text-primary"
                      : "border-border/60 bg-background/65 text-muted-foreground"
                  }`}
                >
                  {count}
                </span>
                {isActive ? (
                  <motion.span
                    layoutId="donation-status-underline"
                    className={`absolute inset-x-0 -bottom-px h-0.5 ${
                      tab.id === "completed" ? "bg-emerald-500" : "bg-primary"
                    }`}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </LayoutGroup>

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
          key={`${activeStatus}-${activeCategory}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{
            duration: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <MotionStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
              <p className="text-sm text-muted-foreground">{emptyMessage}</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
