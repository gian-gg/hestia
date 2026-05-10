"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";

import { AnimatedCounter } from "@/components/landing/animated-counter";
import { MotionPress } from "@/components/motion/primitives";
import { CampaignRecap } from "@/components/campaigns/campaign-recap";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GRAIN_TEXTURE } from "@/constants/landing";
import type { ActiveDonation } from "@/constants/campaigns";
import { getCampaignWeb3Preview } from "@/constants/web3-preview";

type DonationHeroProps = {
  donation: ActiveDonation;
  shouldReduceMotion: boolean;
  onDonateNow: () => void;
};

const STATUS_STYLES: Record<
  ActiveDonation["status"],
  { label: string; dotColor: string; badgeBg: string; badgeText: string }
> = {
  pending: {
    label: "Pending",
    dotColor: "bg-amber-400",
    badgeBg: "bg-amber-500/10 border-amber-500/20",
    badgeText: "text-amber-600",
  },
  active: {
    label: "Active",
    dotColor: "bg-emerald-400",
    badgeBg: "bg-emerald-500/10 border-emerald-500/20",
    badgeText: "text-emerald-600",
  },
  inactive: {
    label: "Inactive",
    dotColor: "bg-muted-foreground/50",
    badgeBg: "bg-muted border-border",
    badgeText: "text-muted-foreground",
  },
  rejected: {
    label: "Rejected",
    dotColor: "bg-rose-400",
    badgeBg: "bg-rose-500/10 border-rose-500/20",
    badgeText: "text-rose-600",
  },
  completed: {
    label: "Completed",
    dotColor: "bg-emerald-500",
    badgeBg: "bg-emerald-500/10 border-emerald-500/25",
    badgeText: "text-emerald-700",
  },
};

export function DonationHero({
  donation,
  shouldReduceMotion,
  onDonateNow,
}: DonationHeroProps) {
  const web3Preview = getCampaignWeb3Preview(donation.id);
  const progress = Math.min(
    (donation.raisedAmount / donation.targetAmount) * 100,
    100,
  );
  const statusStyle = STATUS_STYLES[donation.status];
  const isCompleted = donation.status === "completed";
  const closedDate = new Date(donation.endDate).toLocaleDateString("en-PH", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const dayMs = 1000 * 60 * 60 * 24;
  const createdMs = new Date(donation.createdAt).getTime();
  const endMs = new Date(donation.endDate).getTime();
  const daysActive =
    Number.isFinite(createdMs) && Number.isFinite(endMs) && endMs > createdMs
      ? Math.max(1, Math.round((endMs - createdMs) / dayMs))
      : 0;

  const staggerContainer = useMemo<Variants>(
    () => ({
      hidden: {},
      visible: {
        transition: shouldReduceMotion
          ? {}
          : { delayChildren: 0.06, staggerChildren: 0.1 },
      },
    }),
    [shouldReduceMotion],
  );

  const staggerItem = useMemo<Variants>(
    () => ({
      hidden: shouldReduceMotion
        ? { opacity: 1, y: 0, filter: "blur(0px)" }
        : { opacity: 0, y: 18, filter: "blur(8px)" },
      visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
      },
    }),
    [shouldReduceMotion],
  );

  return (
    <motion.div
      className="space-y-6"
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
    >
      {/* Back link */}
      <motion.div variants={staggerItem}>
        <Link
          href="/campaigns"
          className="group inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="transition-transform group-hover:-translate-x-0.5">
            ←
          </span>
          Back to all campaigns
        </Link>
      </motion.div>

      {/* Banner band (only when the campaign has its own assets) */}
      {donation.bannerUrl || donation.iconUrl ? (
        <motion.div variants={staggerItem}>
          <div className="relative isolate overflow-hidden border border-border/60 bg-background">
            <div className="relative h-44 overflow-hidden bg-gradient-to-br from-primary/40 via-primary/15 to-background sm:h-56">
              {donation.bannerUrl ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={donation.bannerUrl}
                    alt=""
                    aria-hidden
                    className="absolute inset-0 h-full w-full object-cover opacity-40"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/10"
                  />
                </>
              ) : null}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.10] mix-blend-soft-light"
                style={{
                  backgroundImage: GRAIN_TEXTURE,
                  backgroundRepeat: "repeat",
                  backgroundSize: "180px 180px",
                }}
              />
            </div>

            {donation.iconUrl ? (
              <div className="px-6 pb-4 sm:px-8 sm:pb-5">
                <div className="ring-foreground/10 relative -mt-12 size-20 overflow-hidden border border-border/60 bg-background ring-1 sm:-mt-14 sm:size-24">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={donation.iconUrl}
                    alt={`${donation.title} icon`}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            ) : null}
          </div>
        </motion.div>
      ) : null}

      {/* Title block */}
      <motion.div variants={staggerItem} className="space-y-3">
        {isCompleted ? (
          <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-700">
            <span
              aria-hidden
              className="size-1.5 rounded-full bg-emerald-500"
            />
            Mission accomplished
            <span aria-hidden className="text-emerald-500/50">
              ·
            </span>
            <span className="font-medium normal-case tracking-normal text-muted-foreground">
              Closed {closedDate}
            </span>
          </p>
        ) : null}
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className="text-[10px] uppercase tracking-wider"
          >
            {donation.category}
          </Badge>
          <Badge className={`${statusStyle.badgeBg} ${statusStyle.badgeText}`}>
            <span className="relative flex h-1.5 w-1.5">
              {donation.status !== "completed" && (
                <span
                  className={`absolute inline-flex h-full w-full animate-ping rounded-full ${statusStyle.dotColor} opacity-75`}
                />
              )}
              <span
                className={`relative inline-flex h-1.5 w-1.5 rounded-full ${statusStyle.dotColor}`}
              />
            </span>
            {statusStyle.label}
          </Badge>
          <span className="text-[10px] text-muted-foreground">
            📍 {donation.location}
          </span>
          {web3Preview.walletDonationEnabled && (
            <>
              <Badge className="border-primary/20 bg-primary/10 text-primary">
                Wallet Available
              </Badge>
              <Badge
                variant="outline"
                className="border-emerald-500/25 bg-emerald-500/10 text-emerald-700"
              >
                {web3Preview.network}
              </Badge>
            </>
          )}
        </div>

        <h1 className="max-w-3xl text-3xl font-bold leading-[0.95] tracking-[-0.02em] sm:text-4xl lg:text-[2.8rem]">
          {donation.title.split(" ").map((word, i) => {
            // Apply gradient to last two words for visual flair
            const words = donation.title.split(" ");
            if (i >= words.length - 2) {
              return (
                <span key={i}>
                  <span className="relative inline-block">
                    <span className="animate-gradient-x bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D,#FF8C42)] bg-[length:200%_auto] bg-clip-text text-transparent">
                      {word}
                    </span>
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-clip-text mix-blend-soft-light opacity-[0.35]"
                      style={{
                        backgroundImage: GRAIN_TEXTURE,
                        backgroundRepeat: "repeat",
                        backgroundSize: "120px 120px",
                      }}
                    />
                  </span>{" "}
                </span>
              );
            }
            return <span key={i}>{word} </span>;
          })}
        </h1>

        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Organized by{" "}
          <Link
            href={`/organization/${donation.organizer.profileId}`}
            className="font-medium text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
          >
            {donation.organizer.name}
          </Link>{" "}
          · {donation.organizer.type} · Started{" "}
          {new Date(donation.createdAt).toLocaleDateString("en-PH", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </p>
      </motion.div>

      {/* Progress section */}
      <motion.div variants={staggerItem}>
        <div className="overflow-hidden border border-border/70 bg-background/72 p-4 backdrop-blur-sm sm:p-5">
          {/* Amount row */}
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-2xl font-bold tracking-tight sm:text-3xl">
              <AnimatedCounter
                target={donation.raisedAmount}
                prefix="₱"
                suffix=""
                delay={0.1}
              />
            </p>
            <p className="text-sm text-muted-foreground">
              raised of ₱{donation.targetAmount.toLocaleString()} goal
            </p>
          </div>

          {/* Progress bar */}
          <div className="mb-4 h-2.5 w-full overflow-hidden bg-border/60">
            <motion.div
              className={`h-full ${
                donation.status === "active"
                  ? "bg-gradient-to-r from-primary/70 to-primary/50"
                  : isCompleted
                    ? "bg-gradient-to-r from-emerald-500/80 to-emerald-400/55"
                    : "bg-muted-foreground/40"
              }`}
              initial={{ width: "0%" }}
              animate={{ width: `${String(progress)}%` }}
              transition={{
                duration: shouldReduceMotion ? 0 : 1.4,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-4">
            {[
              {
                label: "Raised",
                value: Math.round(donation.raisedAmount / 1000),
                prefix: "₱",
                suffix: "k",
              },
              {
                label: "Goal",
                value: Math.round(donation.targetAmount / 1000),
                prefix: "₱",
                suffix: "k",
              },
              {
                label: "Donors",
                value: donation.donorCount,
                prefix: "",
                suffix: "+",
              },
              {
                label: isCompleted ? "Days Active" : "Days Left",
                value: isCompleted ? daysActive : donation.daysLeft,
                prefix: "",
                suffix: "",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="border border-border/40 bg-background/60 p-2.5 text-center"
              >
                <p className="text-[10px] tracking-wider uppercase text-muted-foreground">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-sm font-bold tracking-tight sm:text-base">
                  <AnimatedCounter
                    target={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    delay={0.2}
                  />
                </p>
              </div>
            ))}
          </div>

          {web3Preview.walletDonationEnabled && (
            <div className="mt-4 grid gap-2 sm:grid-cols-[1.1fr_0.9fr_0.9fr]">
              <div className="border border-primary/20 bg-[linear-gradient(145deg,rgba(255,62,62,0.08),rgba(255,140,66,0.08),rgba(255,255,255,0.98))] p-3">
                <p className="text-[10px] uppercase tracking-[0.16em] text-primary/80">
                  Available Here
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  Standard checkout stays primary. Wallet payments are also
                  available.
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                  Onchain donors can contribute with{" "}
                  {web3Preview.acceptedTokens.join(", ")} and receive a Base
                  receipt alongside the public proof log.
                </p>
              </div>
              <div className="border border-border/45 bg-background/60 p-3">
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Wallet Raised
                </p>
                <p className="mt-1 text-lg font-semibold text-foreground">
                  ₱{web3Preview.walletRaisedAmount.toLocaleString()}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {web3Preview.walletDonorCount} onchain donors
                </p>
              </div>
              <div className="border border-border/45 bg-background/60 p-3">
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Settlement Window
                </p>
                <p className="mt-1 text-lg font-semibold text-foreground">
                  {web3Preview.receiptWindow}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {web3Preview.network} receipts
                </p>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Completed: recap CTA */}
      {isCompleted && (
        <motion.div variants={staggerItem}>
          <CampaignRecap donation={donation} />
        </motion.div>
      )}

      {/* CTA button for non-completed donations */}
      {donation.status !== "completed" && (
        <motion.div variants={staggerItem}>
          <MotionPress
            className="w-full sm:w-auto"
            hoverY={-3}
            hoverScale={1.02}
          >
            <Button
              type="button"
              className="group relative h-11 w-full overflow-hidden rounded-none border border-primary/80 px-5 text-sm font-semibold shadow-[0_12px_28px_rgba(255,62,62,0.28)] transition-shadow hover:shadow-[0_18px_36px_rgba(255,62,62,0.36)] sm:min-w-[19rem] sm:w-auto sm:px-8"
              onClick={onDonateNow}
            >
              <span
                aria-hidden
                className="absolute inset-0 z-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.14),transparent_40%,rgba(0,0,0,0.08)_100%)]"
              />
              <span className="relative z-10 inline-flex items-center gap-2">
                <span>Donate Now — Help {donation.organizer.name}</span>
                <span
                  aria-hidden
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </span>
              {!shouldReduceMotion && (
                <motion.span
                  aria-hidden
                  className="absolute inset-0 z-0 bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.22)_50%,transparent_75%)]"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{
                    duration: 2.2,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatDelay: 4,
                    ease: "easeInOut",
                  }}
                />
              )}
            </Button>
          </MotionPress>
        </motion.div>
      )}
    </motion.div>
  );
}
