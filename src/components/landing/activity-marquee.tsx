"use client";

import { motion } from "framer-motion";

import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import type { LandingActivityItem } from "@/lib/landing-data";

type ActivityMarqueeProps = {
  items: readonly LandingActivityItem[];
};

export function ActivityMarquee({ items }: ActivityMarqueeProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  if (shouldReduceMotion) return null;
  if (items.length === 0) return null;

  // Tune scroll duration to item count so density stays readable.
  const duration = Math.max(60, items.length * 6);

  return (
    <motion.div
      className="relative z-10 overflow-hidden border-b border-border/60 bg-background/40 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.9 }}
    >
      <motion.div
        className="flex w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          x: {
            duration,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          },
        }}
      >
        {[0, 1].map((setIndex) => (
          <div key={setIndex} className="flex shrink-0">
            {items.map((item) => (
              <span
                key={`${setIndex}-${item.id}`}
                className="mx-4 flex shrink-0 items-center gap-2 whitespace-nowrap py-1.5 text-[9px] tracking-[0.14em] uppercase text-muted-foreground"
              >
                <span className="h-1 w-1 shrink-0 rounded-full bg-primary/50" />
                <span className="font-mono text-[9px] tracking-[0.12em] text-primary/70">
                  {item.timeAgo}
                </span>
                <span className="text-foreground/70">{item.message}</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
