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
            {donation.updates.length === 0 ? (
              <div className="border border-dashed border-border/60 bg-background/72 px-6 py-12 text-center backdrop-blur-sm">
                <p className="text-sm font-medium text-muted-foreground">
                  No updates yet
                </p>
                <p className="mt-1 text-xs text-muted-foreground/60">
                  The organizer hasn&apos;t posted any updates for this campaign
                  yet.
                </p>
              </div>
            ) : (
              donation.updates.map((post, i) => (
                <motion.article
                  key={post.id}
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
                    {new Date(post.createdAt).toLocaleDateString("en-PH", {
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
                  {post.body ? (
                    <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-foreground/85">
                      {post.body}
                    </p>
                  ) : null}
                  {post.mediaUrls.length > 0 ? (
                    <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                      {post.mediaUrls.map((url, idx) => (
                        <div
                          key={url}
                          className="relative aspect-square overflow-hidden border border-border/60 bg-background/60"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={url}
                            alt={`${post.title} attachment ${String(idx + 1)}`}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  ) : null}
                </motion.article>
              ))
            )}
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
                    key={update.id}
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
                        {new Date(update.createdAt).toLocaleDateString(
                          "en-PH",
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          },
                        )}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-foreground/85">
                        {update.title}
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
