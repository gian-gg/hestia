"use client";

import { motion } from "framer-motion";

import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

const PHRASES = [
  "Verified · Transparent · Real-time",
  "Every peso accounted for",
  "Built for community giving",
  "Glass box, not black box",
  "Donor → Track → Impact",
  "Proof published in minutes",
];

type MomentumBandProps = {
  variant?: "default" | "dark";
};

/**
 * Cinematic gradient band that runs the brand "Momentum" gradient
 * with a slow scrolling phrase list. Dropped between major sections
 * to give the page a continuous brand pulse.
 */
export function MomentumBand({ variant = "default" }: MomentumBandProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const isDark = variant === "dark";

  return (
    <div
      className={cn(
        "relative z-10 overflow-hidden border-y border-border/60",
        isDark
          ? "bg-[linear-gradient(90deg,#1f0a0a,#3a0d18,#1f0a0a)]"
          : "bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D,#FF8C42)] bg-[length:240%_auto]",
      )}
    >
      {!shouldReduceMotion && !isDark && (
        <motion.div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D,#FF8C42)] bg-[length:240%_auto]"
          animate={{ backgroundPosition: ["0% 50%", "240% 50%"] }}
          transition={{
            duration: 18,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      )}

      {/* edge fades */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-0 left-0 z-10 w-24",
          isDark
            ? "bg-[linear-gradient(90deg,#1f0a0a,transparent)]"
            : "bg-[linear-gradient(90deg,#FF8C42,transparent)]",
        )}
      />
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-0 right-0 z-10 w-24",
          isDark
            ? "bg-[linear-gradient(270deg,#1f0a0a,transparent)]"
            : "bg-[linear-gradient(270deg,#FF8C42,transparent)]",
        )}
      />

      <div className="relative overflow-hidden py-3">
        {shouldReduceMotion ? (
          <div className="flex justify-center gap-10 text-[11px] font-semibold tracking-[0.22em] uppercase text-white/95">
            {PHRASES.slice(0, 3).map((phrase) => (
              <span key={phrase}>{phrase}</span>
            ))}
          </div>
        ) : (
          <motion.div
            className="flex w-max gap-12"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                duration: 38,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              },
            }}
          >
            {[0, 1].map((set) => (
              <div key={set} className="flex shrink-0 gap-12">
                {PHRASES.map((phrase) => (
                  <span
                    key={`${set}-${phrase}`}
                    className="flex shrink-0 items-center gap-3 text-[11px] font-semibold tracking-[0.22em] uppercase text-white/95"
                  >
                    <span className="size-1.5 rounded-full bg-white/80" />
                    {phrase}
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
