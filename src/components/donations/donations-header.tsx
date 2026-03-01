"use client";

import { useMemo } from "react";
import { motion, type Variants } from "framer-motion";

import { AnimatedCounter } from "@/components/landing/animated-counter";
import { GRAIN_TEXTURE } from "@/constants/landing";
import { DONATIONS_SUMMARY } from "@/constants/donations";

type DonationsHeaderProps = {
  shouldReduceMotion: boolean;
};

export function DonationsHeader({ shouldReduceMotion }: DonationsHeaderProps) {
  const headlineContainer = useMemo<Variants>(
    () => ({
      hidden: {},
      visible: {
        transition: shouldReduceMotion
          ? {}
          : {
              delayChildren: 0.08,
              staggerChildren: 0.13,
            },
      },
    }),
    [shouldReduceMotion],
  );

  const headlineLine = useMemo<Variants>(
    () => ({
      hidden: shouldReduceMotion
        ? { opacity: 1, y: 0, filter: "blur(0px)" }
        : { opacity: 0, y: 24, filter: "blur(10px)" },
      visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: shouldReduceMotion
          ? { duration: 0 }
          : {
              duration: 0.74,
              ease: [0.22, 1, 0.36, 1],
            },
      },
    }),
    [shouldReduceMotion],
  );

  return (
    <div className="space-y-6 text-center">
      {/* Headline */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={headlineContainer}
        className="space-y-3"
      >
        <motion.p
          variants={headlineLine}
          className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground sm:text-xs"
        >
          Transparent Aid Delivery
        </motion.p>
        <motion.h1
          variants={headlineLine}
          className="mx-auto max-w-3xl text-4xl leading-[0.95] font-bold tracking-[-0.02em] text-balance text-black sm:text-5xl lg:text-6xl"
        >
          Active{" "}
          <span className="relative inline-block">
            <span className="animate-gradient-x bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D,#FF8C42)] bg-[length:200%_auto] bg-clip-text text-transparent">
              Donations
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
          </span>
        </motion.h1>
        <motion.p
          variants={headlineLine}
          className="mx-auto max-w-lg text-xs leading-relaxed text-muted-foreground sm:text-sm"
        >
          Every campaign below is verified and tracked in real time. Filter by
          category, see live progress, and know exactly where your peso goes.
        </motion.p>
      </motion.div>

      {/* Summary stats */}
      <motion.div
        className="mx-auto grid max-w-2xl grid-cols-2 gap-1 sm:grid-cols-4"
        initial={
          shouldReduceMotion
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 14, filter: "blur(6px)" }
        }
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                duration: 0.66,
                delay: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }
        }
      >
        {[
          {
            label: "Campaigns",
            value: DONATIONS_SUMMARY.totalCampaigns,
            prefix: "",
            suffix: "",
          },
          {
            label: "Total Raised",
            value: Math.round(DONATIONS_SUMMARY.totalRaised / 1000),
            prefix: "₱",
            suffix: "k",
          },
          {
            label: "Total Donors",
            value: DONATIONS_SUMMARY.totalDonors,
            prefix: "",
            suffix: "+",
          },
          {
            label: "Families Helped",
            value: DONATIONS_SUMMARY.familiesHelped,
            prefix: "",
            suffix: "",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="border border-border/50 bg-background/72 p-3 backdrop-blur-sm"
          >
            <p className="text-[10px] tracking-wider uppercase text-muted-foreground">
              {stat.label}
            </p>
            <p className="mt-0.5 text-base font-bold tracking-tight sm:text-lg">
              <AnimatedCounter
                target={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                delay={0.2}
              />
            </p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
