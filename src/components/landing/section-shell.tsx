"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { GRAIN_TEXTURE } from "@/constants/landing";

type SectionShellProps = {
  id?: string;
  index: string;
  kicker: string;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
  align?: "left" | "center";
  /** Place a slow orbiting brand glow behind the section content. */
  glow?: "left" | "right" | "center" | "none";
  /** Render a tactile grain wash across the section background. */
  grain?: boolean;
};

const GLOW_POSITIONS: Record<
  Exclude<SectionShellProps["glow"], "none" | undefined>,
  string
> = {
  left: "left-[-12rem] top-1/3",
  right: "right-[-12rem] top-1/3",
  center: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
};

/**
 * Shared chrome for landing sections — provides editorial chrome
 * (gradient index badge, kicker rule, headline) plus scroll-reveal
 * and optional ambient brand glow so individual sections only own
 * their content.
 */
export function SectionShell({
  id,
  index,
  kicker,
  title,
  description,
  children,
  className,
  align = "left",
  glow = "none",
  grain = false,
}: SectionShellProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <section
      id={id}
      className={cn(
        "relative z-10 overflow-hidden border-b border-border/60",
        "py-[clamp(4rem,4rem+4vw,8rem)]",
        className,
      )}
    >
      {/* Ambient orbiting glow */}
      {glow !== "none" &&
        (shouldReduceMotion ? (
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute h-[34rem] w-[34rem] bg-[radial-gradient(circle,rgba(255,107,157,0.18)_0%,rgba(255,140,66,0.12)_45%,rgba(255,62,62,0)_72%)]",
              GLOW_POSITIONS[glow],
            )}
          />
        ) : (
          <motion.div
            aria-hidden
            className={cn(
              "pointer-events-none absolute h-[34rem] w-[34rem] bg-[radial-gradient(circle,rgba(255,107,157,0.18)_0%,rgba(255,140,66,0.12)_45%,rgba(255,62,62,0)_72%)] transform-gpu will-change-transform",
              GLOW_POSITIONS[glow],
            )}
            animate={{
              x: [0, 40, -32, 0],
              y: [0, -28, 20, 0],
              scale: [1, 1.08, 0.96, 1],
              opacity: [0.55, 0.85, 0.55, 0.55],
            }}
            transition={{
              duration: 14,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        ))}

      {/* Tactile grain wash */}
      {grain && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-soft-light"
          style={{
            backgroundImage: GRAIN_TEXTURE,
            backgroundRepeat: "repeat",
            backgroundSize: "240px 240px",
          }}
        />
      )}

      <div className="relative mx-auto w-full max-w-[92rem] px-4 sm:px-10">
        <motion.header
          className={cn(
            "mb-12 flex max-w-3xl flex-col gap-4 sm:mb-16",
            align === "center" && "mx-auto items-center text-center",
          )}
          initial={
            shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <div
            className={cn(
              "flex items-center gap-3",
              align === "center" && "justify-center",
            )}
          >
            <span className="grid h-7 min-w-7 place-items-center bg-[linear-gradient(135deg,#FF8C42,#FF3E3E,#FF6B9D)] px-1.5 font-mono text-[10px] font-bold tracking-[0.12em] text-white shadow-[0_8px_24px_-8px_rgba(255,62,62,0.55)]">
              {index}
            </span>
            <span className="h-px w-10 bg-[linear-gradient(90deg,#FF3E3E,transparent)]" />
            <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-foreground/70">
              {kicker}
            </span>
          </div>
          <h2 className="text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-balance text-foreground sm:text-5xl lg:text-[3.4rem]">
            {title}
          </h2>
          {description && (
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>
          )}
        </motion.header>

        <motion.div
          initial={
            shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }
          }
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
