"use client";

import type { MouseEvent, ReactNode } from "react";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

import { cn } from "@/lib/utils";
import {
  DEFAULT_VIEWPORT,
  EASE_SOFT,
  EASE_STANDARD,
  createHeroSequenceVariants,
  createRevealVariants,
  createStaggerContainerVariants,
} from "@/components/motion/variants";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";

type MotionPageProps = {
  children: ReactNode;
  className?: string;
};

export function MotionPage({ children, className }: MotionPageProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <motion.main
      className={cn("overflow-x-clip", className)}
      initial={
        shouldReduceMotion
          ? { opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, scale: 0.995, y: 10, filter: "blur(10px)" }
      }
      animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.72,
        ease: EASE_STANDARD,
      }}
    >
      {children}
    </motion.main>
  );
}

type MotionSectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  offsetY?: number;
  blur?: number;
  delay?: number;
};

export function MotionSection({
  children,
  className,
  id,
  offsetY,
  blur,
  delay = 0,
}: MotionSectionProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <motion.section
      id={id}
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={DEFAULT_VIEWPORT}
      variants={createRevealVariants(shouldReduceMotion, { offsetY, blur })}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : {
              duration: 0.72,
              delay,
              ease: EASE_STANDARD,
            }
      }
    >
      {children}
    </motion.section>
  );
}

type MotionStaggerProps = {
  children: ReactNode;
  className?: string;
  delayChildren?: number;
  staggerChildren?: number;
};

export function MotionStagger({
  children,
  className,
  delayChildren,
  staggerChildren,
}: MotionStaggerProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={DEFAULT_VIEWPORT}
      variants={createStaggerContainerVariants(shouldReduceMotion, {
        delayChildren,
        staggerChildren,
      })}
    >
      {children}
    </motion.div>
  );
}

type MotionItemProps = {
  children: ReactNode;
  className?: string;
  offsetY?: number;
  blur?: number;
};

export function MotionItem({
  children,
  className,
  offsetY,
  blur,
}: MotionItemProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className={cn("min-w-0", className)}
      variants={createRevealVariants(shouldReduceMotion, { offsetY, blur })}
    >
      {children}
    </motion.div>
  );
}

type HeroSequenceProps = {
  children: ReactNode;
  className?: string;
};

export function HeroSequence({ children, className }: HeroSequenceProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      animate="visible"
      variants={createHeroSequenceVariants(shouldReduceMotion)}
    >
      {children}
    </motion.div>
  );
}

type HeroStepProps = {
  children: ReactNode;
  className?: string;
};

export function HeroStep({ children, className }: HeroStepProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      variants={createRevealVariants(shouldReduceMotion, {
        offsetY: 14,
        blur: 6,
      })}
    >
      {children}
    </motion.div>
  );
}

type MotionTextProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  offsetY?: number;
  blur?: number;
};

export function MotionText({
  children,
  className,
  delay = 0,
  offsetY = 10,
  blur = 4,
}: MotionTextProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      variants={createRevealVariants(shouldReduceMotion, { offsetY, blur })}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.56, delay, ease: EASE_STANDARD }
      }
    >
      {children}
    </motion.div>
  );
}

type MotionPressProps = {
  children: ReactNode;
  className?: string;
  hoverY?: number;
  hoverScale?: number;
};

export function MotionPress({
  children,
  className,
  hoverY = -2,
  hoverScale = 1.015,
}: MotionPressProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: hoverY,
              scale: hoverScale,
            }
      }
      whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.22, ease: EASE_SOFT }}
    >
      {children}
    </motion.div>
  );
}

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

export function TiltCard({ children, className, strength = 9 }: TiltCardProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothRotateX = useSpring(rotateX, {
    stiffness: 180,
    damping: 18,
    mass: 0.55,
  });
  const smoothRotateY = useSpring(rotateY, {
    stiffness: 180,
    damping: 18,
    mass: 0.55,
  });

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const xRatio = x / bounds.width - 0.5;
    const yRatio = y / bounds.height - 0.5;

    rotateX.set(-yRatio * strength);
    rotateY.set(xRatio * strength);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      className={cn(className)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={
        shouldReduceMotion
          ? undefined
          : {
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
              transformPerspective: 1100,
            }
      }
      whileHover={shouldReduceMotion ? undefined : { scale: 1.012 }}
      transition={{ duration: 0.24, ease: EASE_SOFT }}
    >
      {children}
    </motion.div>
  );
}

type ParallaxLayerProps = {
  children?: ReactNode;
  className?: string;
  yRange?: number;
};

export function ParallaxLayer({
  children,
  className,
  yRange = 18,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-yRange, yRange]);

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      style={shouldReduceMotion ? undefined : { y }}
    >
      {children}
    </motion.div>
  );
}

type DriftAccentProps = {
  className?: string;
  duration?: number;
  xShift?: number;
  yShift?: number;
  delay?: number;
};

export function DriftAccent({
  className,
  duration = 12,
  xShift = 18,
  yShift = -12,
  delay = 0,
}: DriftAccentProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  if (shouldReduceMotion) {
    return <div aria-hidden className={cn(className)} />;
  }

  return (
    <motion.div
      aria-hidden
      className={cn(className)}
      animate={{
        x: [0, xShift, 0],
        y: [0, yShift, 0],
        scale: [1, 1.04, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        ease: EASE_SOFT,
      }}
    />
  );
}

type ShimmerBandProps = {
  className?: string;
  duration?: number;
};

export function ShimmerBand({ className, duration = 8 }: ShimmerBandProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  if (shouldReduceMotion) {
    return <div aria-hidden className={cn(className)} />;
  }

  return (
    <motion.div
      aria-hidden
      className={cn(className)}
      style={{
        backgroundImage:
          "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.5) 50%, transparent 100%)",
      }}
      animate={{ backgroundPositionX: ["-20%", "140%"] }}
      transition={{
        duration,
        repeat: Number.POSITIVE_INFINITY,
        ease: "linear",
      }}
    />
  );
}

type NoiseLayerProps = {
  className?: string;
  duration?: number;
};

export function NoiseLayer({ className, duration = 12 }: NoiseLayerProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  if (shouldReduceMotion) {
    return <div aria-hidden className={cn(className)} />;
  }

  return (
    <motion.div
      aria-hidden
      className={cn(className)}
      animate={{
        backgroundPositionX: ["0%", "100%"],
        backgroundPositionY: ["0%", "100%"],
      }}
      transition={{
        duration,
        repeat: Number.POSITIVE_INFINITY,
        ease: "linear",
      }}
    />
  );
}
