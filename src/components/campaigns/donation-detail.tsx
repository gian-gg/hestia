"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { DonorsList } from "@/components/campaigns/donors-list";
import { TransparencyCard } from "@/components/campaigns/transparency-card";
import type { ActiveDonation } from "@/constants/campaigns";

type DonationDetailProps = {
  donation: ActiveDonation;
};

type CampaignTab = "feed" | "about" | "transparency";

type OrganizerPost = {
  date: string;
  title: string;
  body: string;
};

const MOCK_ORGANIZER_POSTS: readonly OrganizerPost[] = [
  {
    date: "2026-03-04",
    title: "Distribution day is locked in",
    body: "We've confirmed the community hall in Barangay Rosario for March 22. Volunteers will hand each kit to students personally — photos and a short recap will be posted here the same evening.",
  },
  {
    date: "2026-02-26",
    title: "Thank you for getting us past 80%",
    body: "Crossing ₱70,000 raised means we've already secured the notebooks, pens, and bags. Remaining funds go toward art supplies and a small contingency for late additions to the roster.",
  },
  {
    date: "2026-02-18",
    title: "Why we partnered with local suppliers",
    body: "Instead of a single bulk vendor, we split the order across three Cavite-based shops. Slightly higher cost, but it keeps the money inside the community and gave us better pricing on bags.",
  },
];

export function DonationDetail({ donation }: DonationDetailProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const [activeTab, setActiveTab] = useState<CampaignTab>("feed");

  const tabItems: readonly {
    id: CampaignTab;
    label: string;
    count: string | null;
  }[] = [
    { id: "feed", label: "Feed", count: null },
    { id: "about", label: "About", count: null },
    { id: "transparency", label: "Transparency", count: null },
  ];

  const breakdownTotal = donation.breakdown.reduce(
    (sum, item) => sum + item.amount,
    0,
  );

  return (
    <motion.div
      className="space-y-6"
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
      <div
        role="tablist"
        aria-label="Campaign sections"
        className="flex flex-wrap items-center gap-1 border-b border-border/60"
      >
        {tabItems.map((tabItem) => {
          const isActive = activeTab === tabItem.id;

          return (
            <button
              key={tabItem.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tabItem.id)}
              className={`relative inline-flex items-center gap-2 px-4 py-3 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tabItem.label}
              {tabItem.count && (
                <span
                  className={`min-w-[1.25rem] border px-1.5 py-0.5 text-center text-[10px] font-semibold tabular-nums ${
                    isActive
                      ? "border-primary/30 bg-primary/10 text-primary"
                      : "border-border/60 bg-background/65 text-muted-foreground"
                  }`}
                >
                  {tabItem.count}
                </span>
              )}
              {isActive && (
                <span
                  className="absolute inset-x-0 -bottom-px h-0.5 bg-primary"
                  aria-hidden
                />
              )}
            </button>
          );
        })}
      </div>

      {activeTab === "feed" && (
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4">
            <h2 className="text-xs tracking-[0.16em] uppercase text-muted-foreground">
              Updates from {donation.organizer.name}
            </h2>
            {MOCK_ORGANIZER_POSTS.map((post, i) => (
              <motion.article
                key={post.date + post.title}
                className="border border-border/70 bg-background/72 p-4 backdrop-blur-sm sm:p-5"
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.5,
                        delay: 0.1 + i * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
              >
                <p className="text-[10px] tracking-wider uppercase text-muted-foreground">
                  {new Date(post.date).toLocaleDateString("en-PH", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                  <span className="mx-1.5 text-muted-foreground/40">·</span>
                  {donation.organizer.name}
                </p>
                <h3 className="mt-1.5 text-sm font-semibold tracking-[-0.01em] text-foreground">
                  {post.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-foreground/85">
                  {post.body}
                </p>
              </motion.article>
            ))}
          </div>

          <div className="space-y-6">
            <div className="border border-border/70 bg-background/72 p-4 backdrop-blur-sm sm:p-5">
              <h2 className="mb-4 text-xs tracking-[0.16em] uppercase text-muted-foreground">
                Activity Timeline
              </h2>
              <div className="relative space-y-0">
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
                            delay: 0.1 + i * 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          }
                    }
                  >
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

            <DonorsList
              donors={donation.donors}
              totalDonorCount={donation.donorCount}
            />
          </div>
        </div>
      )}

      {activeTab === "about" && (
        <div className="space-y-6">
          <div className="border border-border/70 bg-background/72 p-4 backdrop-blur-sm sm:p-5">
            <h2 className="mb-3 text-xs tracking-[0.16em] uppercase text-muted-foreground">
              About this campaign
            </h2>
            <p className="text-sm leading-relaxed text-foreground/90">
              {donation.longDescription}
            </p>
          </div>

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
                          delay: 0.1 + i * 0.08,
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
                  ₱{breakdownTotal.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "transparency" && <TransparencyCard donation={donation} />}
    </motion.div>
  );
}
