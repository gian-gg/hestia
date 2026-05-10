"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { TiltCard } from "@/components/motion/primitives";
import { AnimatedCounter } from "@/components/landing/animated-counter";
import type { ActiveDonation } from "@/constants/campaigns";

type DonationCardProps = {
  donation: ActiveDonation;
  shouldReduceMotion: boolean;
  href?: string;
  hideOrganizer?: boolean;
};

export function DonationCard({
  donation,
  shouldReduceMotion,
  href,
  hideOrganizer = false,
}: DonationCardProps) {
  const progress = Math.min(
    (donation.raisedAmount / donation.targetAmount) * 100,
    100,
  );

  const isLive = donation.status === "active";

  return (
    <Link
      href={href ?? `/campaigns/${donation.id}`}
      className="block h-full w-full min-w-0 max-w-full"
    >
      <TiltCard strength={6} className="h-full w-full min-w-0 max-w-full">
        <div className="relative h-full w-full max-w-full">
          {/* Animated gradient border */}
          {!shouldReduceMotion && isLive && (
            <motion.div
              aria-hidden
              className="absolute -inset-[1px]"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(78,224,190,0.3), rgba(127,109,255,0.2), transparent)",
                backgroundSize: "200% 100%",
              }}
              animate={{
                backgroundPosition: ["0% 0%", "200% 0%"],
              }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            />
          )}

          <div className="relative flex h-full flex-col overflow-hidden border border-border/70 bg-background/72 backdrop-blur-sm">
            {/* Banner */}
            {donation.bannerUrl ? (
              <div className="relative h-24 w-full shrink-0 overflow-hidden bg-gradient-to-br from-primary/40 via-primary/15 to-background">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={donation.bannerUrl}
                  alt=""
                  aria-hidden
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent"
                />
              </div>
            ) : null}

            <div className="relative flex flex-1 flex-col gap-3 p-3 sm:p-4">
              {/* Shimmer sweep */}
              {!shouldReduceMotion && isLive && (
                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-[1]"
                  style={{
                    backgroundImage:
                      "linear-gradient(115deg, transparent 30%, rgba(255,188,149,0.12) 50%, transparent 72%)",
                    backgroundSize: "220% 100%",
                  }}
                  animate={{
                    backgroundPositionX: ["125%", "-25%"],
                  }}
                  transition={{
                    duration: 7,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                  }}
                />
              )}

              {/* Header row */}
              <div className="relative z-[2] flex items-start justify-between gap-2">
                <div className="flex min-w-0 flex-1 items-center gap-2.5">
                  {donation.iconUrl ? (
                    <div className="size-9 shrink-0 overflow-hidden border border-border/60 bg-background">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={donation.iconUrl}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : null}
                  <h3 className="min-w-0 flex-1 truncate text-sm font-semibold leading-snug tracking-[-0.01em]">
                    {donation.title}
                  </h3>
                </div>
                <span className="inline-flex shrink-0 items-center border border-border/60 bg-muted/40 px-2 py-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-muted-foreground">
                  {donation.category}
                </span>
              </div>

              {/* Description */}
              <p className="relative z-[2] line-clamp-2 min-h-[2lh] break-words text-xs leading-relaxed text-muted-foreground">
                {donation.description}
              </p>

              {/* Progress bar */}
              <div className="relative z-[2]">
                <div className="mb-1.5 flex items-baseline justify-between gap-2">
                  <p className="min-w-0 flex-shrink-0 truncate text-xs font-bold tracking-tight tabular-nums">
                    <AnimatedCounter
                      target={donation.raisedAmount}
                      prefix="₱"
                      suffix=""
                      delay={0.1}
                    />
                  </p>
                  <p className="min-w-0 truncate text-right text-[10px] text-muted-foreground tabular-nums">
                    of ₱{donation.targetAmount.toLocaleString()} goal
                  </p>
                </div>
                <div className="h-1.5 w-full overflow-hidden bg-border/60">
                  <motion.div
                    className={`h-full ${
                      isLive
                        ? "bg-gradient-to-r from-primary/70 to-primary/50"
                        : "bg-muted-foreground/40"
                    }`}
                    initial={{ width: "0%" }}
                    animate={{ width: `${String(progress)}%` }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 1.2,
                      delay: 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </div>
              </div>

              {/* Stats row */}
              <div className="relative z-[2] grid grid-cols-3 gap-1">
                <div className="min-w-0 border border-border/40 bg-background/60 px-1.5 py-1.5 text-center sm:px-2">
                  <p className="text-[10px] tracking-wider uppercase text-muted-foreground">
                    Donors
                  </p>
                  <p className="mt-0.5 truncate text-xs font-bold tabular-nums">
                    <AnimatedCounter
                      target={donation.donorCount}
                      prefix=""
                      suffix=""
                      delay={0.15}
                    />
                  </p>
                </div>
                <div className="min-w-0 border border-border/40 bg-background/60 px-1.5 py-1.5 text-center sm:px-2">
                  <p className="text-[10px] tracking-wider uppercase text-muted-foreground">
                    Progress
                  </p>
                  <p className="mt-0.5 truncate text-xs font-bold tabular-nums">
                    {Math.round(progress)}%
                  </p>
                </div>
                <div className="min-w-0 border border-border/40 bg-background/60 px-1.5 py-1.5 text-center sm:px-2">
                  <p className="text-[10px] tracking-wider uppercase text-muted-foreground">
                    {donation.status === "completed" ? "Status" : "Days Left"}
                  </p>
                  <p className="mt-0.5 truncate text-xs font-bold tabular-nums">
                    {donation.status === "completed"
                      ? "Done"
                      : donation.daysLeft}
                  </p>
                </div>
              </div>

              {!hideOrganizer && (
                <div className="relative z-[2] flex items-center gap-2 border-t border-border/40 pt-3">
                  <div className="size-6 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-primary/60 to-primary/20">
                    {donation.organizer.iconUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={donation.organizer.iconUrl}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium leading-none">
                      {donation.organizer.name}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] text-muted-foreground">
                      {donation.organizer.type}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </TiltCard>
    </Link>
  );
}
