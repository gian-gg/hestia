"use client";

import { MotionPage } from "@/components/motion/primitives";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { AnimatedGradientBackground } from "@/components/visuals/animated-gradient-background";
import { ActivityMarquee } from "@/components/landing/activity-marquee";
import { Footer } from "@/components/landing/footer";
import { HeroSection } from "@/components/landing/hero-section";
import { Navbar } from "@/components/landing/navbar";

export default function Page() {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <MotionPage className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <AnimatedGradientBackground variant="community" />
      <Navbar shouldReduceMotion={shouldReduceMotion} />
      <ActivityMarquee shouldReduceMotion={shouldReduceMotion} />
      <HeroSection shouldReduceMotion={shouldReduceMotion} />
      <Footer />
    </MotionPage>
  );
}
