"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { UserGroupIcon } from "@hugeicons/core-free-icons";

import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { Button } from "@/components/ui/button";
import type { Donor } from "@/constants/campaigns";

const INITIAL_VISIBLE = 5;

type DonorsListProps = {
  donors: readonly Donor[];
  totalDonorCount: number;
};

export function DonorsList({ donors, totalDonorCount }: DonorsListProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const [showAll, setShowAll] = useState(false);

  const visibleDonors = showAll ? donors : donors.slice(0, INITIAL_VISIBLE);
  const hiddenCount = donors.length - INITIAL_VISIBLE;
  const remainingAnonymous = totalDonorCount - donors.length;

  return (
    <motion.div
      className="border border-border/70 bg-background/72 p-4 backdrop-blur-sm sm:p-5"
      initial={
        shouldReduceMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 12, filter: "blur(6px)" }
      }
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }
      }
    >
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="text-xs tracking-[0.16em] uppercase text-muted-foreground">
          Recent Donors
        </h2>
        <span className="text-[10px] tabular-nums text-muted-foreground">
          {totalDonorCount} total
        </span>
      </div>

      {donors.length === 0 ? (
        <div className="flex flex-col items-center justify-center border border-dashed border-border/60 px-6 py-10 text-center">
          <div
            aria-hidden
            className="mb-3 flex h-12 w-12 items-center justify-center border border-border/60 bg-background/60 text-muted-foreground/60"
          >
            <HugeiconsIcon icon={UserGroupIcon} size={24} strokeWidth={1.4} />
          </div>
          <p className="text-sm font-medium text-muted-foreground">
            No donors yet
          </p>
          <p className="mt-1 max-w-xs text-xs text-muted-foreground/60">
            Share the campaign link to bring in your first supporters.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-0">
            <AnimatePresence initial={false}>
              {visibleDonors.map((donor, i) => (
                <motion.div
                  key={donor.name + donor.date}
                  className="flex items-start gap-3 border-b border-border/30 py-3 first:pt-0 last:border-b-0"
                  initial={
                    shouldReduceMotion || i < INITIAL_VISIBLE
                      ? { opacity: 1, height: "auto" }
                      : { opacity: 0, height: 0 }
                  }
                  animate={{ opacity: 1, height: "auto" }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.35,
                          delay:
                            i >= INITIAL_VISIBLE
                              ? (i - INITIAL_VISIBLE) * 0.04
                              : 0,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                >
                  {/* Avatar */}
                  {donor.iconUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={donor.iconUrl}
                      alt={donor.name}
                      loading="lazy"
                      decoding="async"
                      className="h-7 w-7 shrink-0 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/50 to-primary/15 text-[10px] font-semibold text-primary-foreground">
                      {donor.name === "Anonymous"
                        ? "?"
                        : donor.name
                            .split(" ")
                            .map((w) => w[0])
                            .slice(0, 2)
                            .join("")}
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    {donor.profileId ? (
                      <Link
                        href={`/users/${donor.profileId}`}
                        className="block truncate text-xs font-medium transition-colors hover:text-primary"
                      >
                        {donor.name}
                      </Link>
                    ) : (
                      <p className="truncate text-xs font-medium">
                        {donor.name}
                      </p>
                    )}
                    {donor.message && (
                      <p className="mt-0.5 truncate text-[10px] leading-relaxed text-muted-foreground italic">
                        &ldquo;{donor.message}&rdquo;
                      </p>
                    )}
                    <p className="mt-0.5 text-[9px] tracking-wider uppercase text-muted-foreground/60">
                      {new Date(donor.date).toLocaleDateString("en-PH", {
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Show more / show less button */}
          {hiddenCount > 0 && (
            <div className="mt-3 text-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAll((prev) => !prev)}
                className="text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground"
              >
                {showAll
                  ? "Show less"
                  : `Show ${String(hiddenCount)} more donor${hiddenCount === 1 ? "" : "s"}`}
              </Button>
            </div>
          )}

          {/* Remaining anonymous donors note */}
          {remainingAnonymous > 0 && (
            <p className="mt-2 text-center text-[10px] text-muted-foreground/60">
              +{remainingAnonymous.toLocaleString()} more donors not shown
            </p>
          )}
        </>
      )}
    </motion.div>
  );
}
