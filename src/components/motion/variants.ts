import type { Variants } from "framer-motion";

export const EASE_STANDARD: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];
export const EASE_SOFT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const DEFAULT_VIEWPORT = {
  once: true,
  amount: 0.22,
} as const;

type RevealVariantOptions = {
  offsetY?: number;
  blur?: number;
};

export function createRevealVariants(
  shouldReduceMotion: boolean,
  options?: RevealVariantOptions,
): Variants {
  const offsetY = options?.offsetY ?? 24;
  const blur = options?.blur ?? 8;

  return {
    hidden: shouldReduceMotion
      ? { opacity: 1, y: 0, filter: "blur(0px)" }
      : { opacity: 0, y: offsetY, filter: `blur(${blur}px)` },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: shouldReduceMotion
        ? { duration: 0 }
        : {
            duration: 0.7,
            ease: EASE_STANDARD,
          },
    },
  };
}

type StaggerVariantOptions = {
  delayChildren?: number;
  staggerChildren?: number;
};

export function createStaggerContainerVariants(
  shouldReduceMotion: boolean,
  options?: StaggerVariantOptions,
): Variants {
  const delayChildren = options?.delayChildren ?? 0.06;
  const staggerChildren = options?.staggerChildren ?? 0.08;

  return {
    hidden: {},
    visible: {
      transition: shouldReduceMotion
        ? {}
        : {
            delayChildren,
            staggerChildren,
          },
    },
  };
}

export function createHeroSequenceVariants(
  shouldReduceMotion: boolean,
): Variants {
  return {
    hidden: {},
    visible: {
      transition: shouldReduceMotion
        ? {}
        : {
            delayChildren: 0.08,
            staggerChildren: 0.1,
          },
    },
  };
}
