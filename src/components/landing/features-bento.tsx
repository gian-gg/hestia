"use client";

import { type MouseEvent, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkBadge01Icon,
  TimeQuarter02Icon,
  EyeIcon,
  Calendar03Icon,
  Award01Icon,
  CubeIcon,
} from "@hugeicons/core-free-icons";

import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { FEATURE_PILLARS, GRAIN_TEXTURE } from "@/constants/landing";

import { SectionShell } from "./section-shell";

const ICONS = {
  "verified-orgs": CheckmarkBadge01Icon,
  "real-time-tracking": TimeQuarter02Icon,
  "public-ledger": EyeIcon,
  "campaign-updates": Calendar03Icon,
  "proof-of-impact": Award01Icon,
  "blockchain-proof": CubeIcon,
} as const;

const SPAN_CLASSES = {
  default: "lg:col-span-2 lg:row-span-1",
  wide: "lg:col-span-4 lg:row-span-1",
  tall: "lg:col-span-2 lg:row-span-2",
} as const;

export function FeaturesBento() {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <SectionShell
      id="features"
      index="02"
      kicker="What Hestia does"
      glow="right"
      grain
      title={
        <>
          The full surface area of{" "}
          <span className="bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D)] bg-clip-text text-transparent">
            verified giving.
          </span>
        </>
      }
      description="Six primitives that turn a campaign page from a promise into a glass box — every donation, milestone, and update accountable in real time."
    >
      <div className="grid auto-rows-[minmax(11rem,auto)] grid-cols-1 gap-4 lg:grid-cols-6">
        {FEATURE_PILLARS.map((pillar) => (
          <FeatureTile
            key={pillar.id}
            pillar={pillar}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </div>
    </SectionShell>
  );
}

type FeatureTileProps = {
  pillar: (typeof FEATURE_PILLARS)[number];
  shouldReduceMotion: boolean;
};

function FeatureTile({ pillar, shouldReduceMotion }: FeatureTileProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const sx = useSpring(mx, { stiffness: 220, damping: 30 });
  const sy = useSpring(my, { stiffness: 220, damping: 30 });

  const Icon = ICONS[pillar.id as keyof typeof ICONS];

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set(event.clientX - rect.left);
    my.set(event.clientY - rect.top);
  };

  return (
    <article
      ref={ref}
      onMouseMove={handleMove}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden bg-background/72 p-5 ring-1 ring-foreground/10 backdrop-blur-sm transition-[box-shadow,transform] duration-500 hover:-translate-y-0.5 hover:shadow-[0_24px_64px_-32px_rgba(255,62,62,0.45)] hover:ring-primary/40 sm:p-6",
        SPAN_CLASSES[pillar.span],
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-soft-light"
        style={{
          backgroundImage: GRAIN_TEXTURE,
          backgroundRepeat: "repeat",
          backgroundSize: "200px 200px",
        }}
      />
      {/* Cursor-following brand halo */}
      {!shouldReduceMotion && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute z-[1] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,107,157,0.28)_0%,rgba(255,140,66,0.18)_45%,rgba(255,62,62,0)_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ left: sx, top: sy }}
        />
      )}
      <div className="relative flex items-center justify-between">
        <span className="relative grid h-9 w-9 place-items-center bg-primary/10 text-primary ring-1 ring-primary/30">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-[-2px] -z-10 bg-[linear-gradient(135deg,#FF8C42,#FF3E3E,#FF6B9D)] opacity-0 blur-[6px] transition-opacity duration-500 group-hover:opacity-70"
          />
          {Icon && <HugeiconsIcon icon={Icon} className="size-4" />}
        </span>
        <span className="text-[10px] tracking-[0.22em] uppercase text-muted-foreground">
          {pillar.kicker}
        </span>
      </div>
      <div className="relative mt-6 flex flex-col gap-2">
        <h3 className="text-base leading-snug font-semibold tracking-[-0.01em] text-foreground sm:text-lg">
          {pillar.title}
        </h3>
        <p className="text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
          {pillar.body}
        </p>
      </div>

      {/* Corner accent line */}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 h-px w-0 bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D)] transition-[width] duration-700 group-hover:w-full"
      />
    </article>
  );
}
