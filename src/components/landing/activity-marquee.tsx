"use client";

import { motion } from "framer-motion";

import { ACTIVITY_ITEMS } from "@/constants/landing";

type ActivityMarqueeProps = {
  shouldReduceMotion: boolean;
};

export function ActivityMarquee({ shouldReduceMotion }: ActivityMarqueeProps) {
  if (shouldReduceMotion) return null;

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
            duration: 40,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          },
        }}
      >
        {[0, 1].map((setIndex) => (
          <div key={setIndex} className="flex shrink-0">
            {ACTIVITY_ITEMS.map((item) => (
              <span
                key={`${setIndex}-${item}`}
                className="mx-4 flex shrink-0 items-center gap-1.5 whitespace-nowrap py-1.5 text-[9px] tracking-[0.14em] uppercase text-muted-foreground"
              >
                <span className="h-1 w-1 shrink-0 rounded-full bg-primary/50" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
