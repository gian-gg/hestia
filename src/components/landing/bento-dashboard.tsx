"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";

import { TiltCard } from "@/components/motion/primitives";
import { AnimatedCounter } from "@/components/landing/animated-counter";
import { HERO_BADGES, TAB_CONTENT, type HeroBadge } from "@/constants/landing";

type BentoDashboardProps = {
  shouldReduceMotion: boolean;
};

export function BentoDashboard({ shouldReduceMotion }: BentoDashboardProps) {
  const [activeBadge, setActiveBadge] = useState<HeroBadge>("92% donor return");
  const activeContent = TAB_CONTENT[activeBadge];

  return (
    <motion.div
      className="mx-auto mt-10 max-w-4xl sm:mt-14"
      initial={
        shouldReduceMotion
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 20, filter: "blur(10px)" }
      }
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : {
              duration: 0.8,
              delay: 0.56,
              ease: [0.22, 1, 0.36, 1],
            }
      }
    >
      <TiltCard>
        <div className="relative">
          {/* Animated gradient border */}
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden
              className="absolute -inset-[1px]"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,62,62,0.4), rgba(255,140,66,0.3), transparent)",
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

          <div className="relative overflow-hidden border border-border/70 bg-background/72 p-1">
            {/* Shimmer sweep */}
            {!shouldReduceMotion && (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-[1]"
                style={{
                  backgroundImage:
                    "linear-gradient(115deg, transparent 30%, rgba(255,188,149,0.18) 50%, transparent 72%)",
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

            {/* Badge tabs */}
            <LayoutGroup id="hero-badges-community-sharp">
              <div className="relative z-[2] mb-1 grid grid-cols-3 gap-1 border border-border/50 bg-background/85 p-1.5 sm:flex sm:flex-wrap sm:justify-start sm:p-2">
                {HERO_BADGES.map((badge) => (
                  <button
                    key={badge}
                    type="button"
                    onMouseEnter={() => setActiveBadge(badge)}
                    onFocus={() => setActiveBadge(badge)}
                    onClick={() => setActiveBadge(badge)}
                    className="focus-visible:ring-ring relative border border-border/70 px-2 py-1 text-[10px] uppercase focus-visible:ring-2 focus-visible:outline-none sm:px-3 sm:text-xs"
                  >
                    {activeBadge === badge ? (
                      <motion.span
                        layoutId="hero-badge-pill-community"
                        className="absolute inset-0 border border-primary/45 bg-primary/15"
                      />
                    ) : null}
                    <span className="relative">{badge}</span>
                  </button>
                ))}
              </div>
            </LayoutGroup>

            {/* Tab content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBadge}
                className="relative z-[2] grid gap-1 sm:grid-cols-[1.1fr_0.9fr]"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{
                  duration: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Left: Testimonial card */}
                <div className="relative flex flex-col justify-between overflow-hidden border border-border/50 bg-background/90 p-3 text-left sm:p-4">
                  {/* Decorative quote mark */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -top-2 left-3 text-6xl leading-none font-serif text-primary/10 select-none"
                  >
                    &ldquo;
                  </span>

                  <div>
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] tracking-wider uppercase text-muted-foreground">
                        {activeContent.sectionLabel}
                      </p>
                      <div className="flex items-center gap-1.5">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        </span>
                        <span className="text-[10px] tracking-wider uppercase text-emerald-600">
                          Live
                        </span>
                      </div>
                    </div>
                    <p className="relative mt-2 text-sm leading-snug tracking-[-0.01em] sm:mt-3 sm:text-[15px]">
                      {activeContent.quote}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center gap-2 border-t border-border/40 pt-2 sm:mt-4 sm:pt-3">
                    <div className="h-6 w-6 shrink-0 rounded-full bg-gradient-to-br from-primary/60 to-primary/20" />
                    <div>
                      <p className="text-xs font-medium leading-none">
                        {activeContent.person}
                      </p>
                      <p className="mt-0.5 text-[10px] text-muted-foreground">
                        {activeContent.role}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Stats grid */}
                <div className="grid grid-cols-2 gap-1">
                  {activeContent.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="group relative overflow-hidden border border-border/50 bg-background/90 p-2 transition-colors duration-300 hover:bg-background/95 sm:p-3"
                    >
                      <p className="text-[10px] tracking-wider uppercase text-muted-foreground">
                        {stat.label}
                      </p>
                      <p className="mt-0.5 text-base font-bold tracking-tight sm:mt-1 sm:text-lg">
                        <AnimatedCounter
                          target={stat.value}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                          delay={0.15}
                        />
                      </p>
                      {stat.progress !== null && (
                        <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-border/60">
                          <motion.div
                            className="h-full rounded-full bg-primary/60"
                            initial={{ width: "0%" }}
                            animate={{
                              width: `${String(stat.progress)}%`,
                            }}
                            transition={{
                              duration: 1.2,
                              delay: 0.2,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}
