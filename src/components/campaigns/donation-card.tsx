"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { TiltCard } from "@/components/motion/primitives";
import { AnimatedCounter } from "@/components/landing/animated-counter";
import { CampaignStatusBadge } from "@/components/dashboard/admin/campaign-status-badge";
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
    <Link href={href ?? `/campaigns/${donation.id}`} className="block h-full">
      <TiltCard strength={6} className="h-full">
        <div className="relative h-full">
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

          <div className="relative flex h-full flex-col gap-3 overflow-hidden border border-border/70 bg-background/72 p-4 backdrop-blur-sm">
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
              <div className="min-w-0 flex-1">
                <p className="text-[10px] tracking-wider uppercase text-muted-foreground">
                  {donation.category}
                </p>
                <h3 className="mt-1 text-sm font-semibold leading-snug tracking-[-0.01em]">
                  {donation.title}
                </h3>
              </div>
              <div className="shrink-0">
                <CampaignStatusBadge status={donation.status} />
              </div>
            </div>

            {/* Description */}
            <p className="relative z-[2] line-clamp-2 min-h-[2lh] text-xs leading-relaxed text-muted-foreground">
              {donation.description}
            </p>

            {/* Progress bar */}
            <div className="relative z-[2]">
              <div className="mb-1.5 flex items-baseline justify-between">
                <p className="text-xs font-bold tracking-tight">
                  <AnimatedCounter
                    target={donation.raisedAmount}
                    prefix="₱"
                    suffix=""
                    delay={0.1}
                  />
                </p>
                <p className="text-[10px] text-muted-foreground">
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
              <div className="border border-border/40 bg-background/60 px-2 py-1.5 text-center">
                <p className="text-[10px] tracking-wider uppercase text-muted-foreground">
                  Donors
                </p>
                <p className="mt-0.5 text-xs font-bold">
                  <AnimatedCounter
                    target={donation.donorCount}
                    prefix=""
                    suffix=""
                    delay={0.15}
                  />
                </p>
              </div>
              <div className="border border-border/40 bg-background/60 px-2 py-1.5 text-center">
                <p className="text-[10px] tracking-wider uppercase text-muted-foreground">
                  Progress
                </p>
                <p className="mt-0.5 text-xs font-bold">
                  {Math.round(progress)}%
                </p>
              </div>
              <div className="border border-border/40 bg-background/60 px-2 py-1.5 text-center">
                <p className="text-[10px] tracking-wider uppercase text-muted-foreground">
                  {donation.status === "completed" ? "Status" : "Days Left"}
                </p>
                <p className="mt-0.5 text-xs font-bold">
                  {donation.status === "completed" ? "Done" : donation.daysLeft}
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
                <div>
                  <p className="text-xs font-medium leading-none">
                    {donation.organizer.name}
                  </p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground">
                    {donation.organizer.type}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </TiltCard>
    </Link>
  );
}
