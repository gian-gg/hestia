"use client";

import { motion } from "framer-motion";

import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

export type AnimatedGradientVariant = "editorial" | "tech" | "community";

type GradientBlob = {
  className: string;
  driftX: number;
  driftY: number;
  driftRotate: number;
  breatheScale: number;
  duration: number;
  delay: number;
  opacity: [number, number, number];
};

type GradientVariantConfig = {
  baseClassName: string;
  veilClassName?: string;
  gridClassName?: string;
  noiseClassName?: string;
  shimmerClassName?: string;
  blobs: readonly GradientBlob[];
};

const DRIFT_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const VARIANT_CONFIG: Record<AnimatedGradientVariant, GradientVariantConfig> = {
  editorial: {
    baseClassName:
      "bg-[linear-gradient(180deg,theme(colors.background),theme(colors.background/.94))]",
    veilClassName:
      "bg-[radial-gradient(circle_at_50%_12%,rgba(142,157,175,0.2),rgba(142,157,175,0)_60%)]",
    gridClassName:
      "bg-[linear-gradient(to_right,theme(colors.foreground/.06)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.foreground/.04)_1px,transparent_1px)] [background-size:88px_88px] opacity-55",
    noiseClassName:
      "bg-[radial-gradient(theme(colors.foreground/.11)_1px,transparent_1px)] [background-size:11px_11px] opacity-30",
    blobs: [
      {
        className:
          "left-[-8%] top-[-18%] h-[30rem] w-[30rem] bg-[radial-gradient(circle,rgba(129,145,162,0.22)_0%,rgba(129,145,162,0)_70%)]",
        driftX: 24,
        driftY: 18,
        driftRotate: -4,
        breatheScale: 1.07,
        duration: 24,
        delay: 0,
        opacity: [0.45, 0.72, 0.45],
      },
      {
        className:
          "right-[-12%] bottom-[-24%] h-[34rem] w-[34rem] bg-[radial-gradient(circle,rgba(84,108,134,0.2)_0%,rgba(84,108,134,0)_72%)]",
        driftX: -20,
        driftY: -16,
        driftRotate: 5,
        breatheScale: 1.06,
        duration: 26,
        delay: 3,
        opacity: [0.4, 0.68, 0.4],
      },
    ],
  },
  tech: {
    baseClassName:
      "bg-[linear-gradient(180deg,rgba(7,12,17,1),rgba(4,8,13,1)_65%,rgba(3,6,10,1))]",
    veilClassName:
      "bg-[radial-gradient(circle_at_52%_8%,rgba(8,222,192,0.24),rgba(8,222,192,0)_52%)]",
    gridClassName:
      "bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:72px_72px]",
    noiseClassName:
      "bg-[repeating-linear-gradient(to_bottom,rgba(255,255,255,0.045)_0px,rgba(255,255,255,0.045)_1px,transparent_2px,transparent_4px)] opacity-24",
    shimmerClassName:
      "bg-[linear-gradient(120deg,transparent_20%,rgba(84,255,231,0.2)_50%,transparent_80%)]",
    blobs: [
      {
        className:
          "left-[-6%] top-[-18%] h-[32rem] w-[32rem] bg-[radial-gradient(circle,rgba(16,190,255,0.2)_0%,rgba(16,190,255,0)_68%)]",
        driftX: 18,
        driftY: 16,
        driftRotate: -6,
        breatheScale: 1.08,
        duration: 22,
        delay: 0,
        opacity: [0.38, 0.72, 0.38],
      },
      {
        className:
          "right-[-16%] top-[-12%] h-[34rem] w-[34rem] bg-[radial-gradient(circle,rgba(8,222,192,0.22)_0%,rgba(8,222,192,0)_72%)]",
        driftX: -24,
        driftY: 12,
        driftRotate: 7,
        breatheScale: 1.06,
        duration: 24,
        delay: 2,
        opacity: [0.35, 0.7, 0.35],
      },
      {
        className:
          "left-[34%] bottom-[-28%] h-[30rem] w-[30rem] bg-[radial-gradient(circle,rgba(103,84,255,0.22)_0%,rgba(103,84,255,0)_74%)]",
        driftX: 20,
        driftY: -18,
        driftRotate: -5,
        breatheScale: 1.05,
        duration: 27,
        delay: 4,
        opacity: [0.32, 0.62, 0.32],
      },
    ],
  },
  community: {
    baseClassName:
      "bg-[linear-gradient(150deg,theme(colors.background/.96),theme(colors.background/.86),theme(colors.background/.93))]",
    veilClassName:
      "bg-[radial-gradient(circle_at_50%_8%,rgba(255,255,255,0.35),rgba(255,255,255,0)_54%)]",
    blobs: [
      {
        className:
          "left-[-10%] top-[-20%] h-[34rem] w-[34rem] bg-[radial-gradient(circle,rgba(255,167,110,0.28)_0%,rgba(255,167,110,0)_70%)]",
        driftX: 20,
        driftY: 16,
        driftRotate: -6,
        breatheScale: 1.08,
        duration: 22,
        delay: 0,
        opacity: [0.5, 0.85, 0.5],
      },
      {
        className:
          "right-[-14%] top-[-14%] h-[34rem] w-[34rem] bg-[radial-gradient(circle,rgba(127,109,255,0.24)_0%,rgba(127,109,255,0)_72%)]",
        driftX: -20,
        driftY: 16,
        driftRotate: 7,
        breatheScale: 1.06,
        duration: 25,
        delay: 2,
        opacity: [0.4, 0.75, 0.4],
      },
      {
        className:
          "left-[30%] bottom-[-28%] h-[36rem] w-[36rem] bg-[radial-gradient(circle,rgba(78,224,190,0.24)_0%,rgba(78,224,190,0)_74%)]",
        driftX: 12,
        driftY: -18,
        driftRotate: -5,
        breatheScale: 1.07,
        duration: 27,
        delay: 5,
        opacity: [0.35, 0.68, 0.35],
      },
      {
        className:
          "left-[38%] top-[-16%] h-[26rem] w-[26rem] bg-[radial-gradient(circle,rgba(255,116,164,0.18)_0%,rgba(255,116,164,0)_74%)]",
        driftX: -12,
        driftY: 10,
        driftRotate: 4,
        breatheScale: 1.05,
        duration: 23,
        delay: 3,
        opacity: [0.26, 0.48, 0.26],
      },
    ],
  },
};

type AnimatedGradientBackgroundProps = {
  variant: AnimatedGradientVariant;
  className?: string;
};

export function AnimatedGradientBackground({
  variant,
  className,
}: AnimatedGradientBackgroundProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const config = VARIANT_CONFIG[variant];

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <div className={cn("absolute inset-0", config.baseClassName)} />
      {config.veilClassName ? (
        <div className={cn("absolute inset-0", config.veilClassName)} />
      ) : null}
      {config.gridClassName ? (
        <div className={cn("absolute inset-0", config.gridClassName)} />
      ) : null}

      {config.blobs.map((blob) =>
        shouldReduceMotion ? (
          <div
            key={blob.className}
            className={cn(
              "absolute rounded-full opacity-70",
              blob.className,
              "transform-gpu",
            )}
          />
        ) : (
          <motion.div
            key={blob.className}
            className={cn(
              "absolute rounded-full transform-gpu will-change-transform",
              blob.className,
            )}
            animate={{
              x: [0, blob.driftX, 0],
              y: [0, blob.driftY, 0],
              rotate: [0, blob.driftRotate, 0],
              scale: [1, blob.breatheScale, 1],
              opacity: blob.opacity,
            }}
            transition={{
              duration: blob.duration,
              delay: blob.delay,
              repeat: Number.POSITIVE_INFINITY,
              ease: DRIFT_EASE,
            }}
          />
        ),
      )}

      {config.shimmerClassName && !shouldReduceMotion ? (
        <motion.div
          className={cn(
            "absolute inset-0 transform-gpu opacity-35 will-change-transform",
            config.shimmerClassName,
          )}
          style={{ backgroundSize: "220% 100%" }}
          animate={{ backgroundPositionX: ["130%", "-20%"] }}
          transition={{
            duration: 9,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      ) : null}

      {config.noiseClassName ? (
        shouldReduceMotion ? (
          <div className={cn("absolute inset-0", config.noiseClassName)} />
        ) : (
          <motion.div
            className={cn("absolute inset-0", config.noiseClassName)}
            animate={{
              backgroundPositionX: ["0%", "100%"],
              backgroundPositionY: ["0%", "100%"],
            }}
            transition={{
              duration: 16,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        )
      ) : null}
    </div>
  );
}
