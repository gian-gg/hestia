"use client";

import { MotionPage } from "@/components/motion/primitives";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { AnimatedGradientBackground } from "@/components/visuals/animated-gradient-background";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { DonationsHeader } from "@/components/donations/donations-header";
import { DonationsGrid } from "@/components/donations/donations-grid";

export default function DonationsPage() {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <MotionPage className="relative flex min-h-screen flex-col bg-background text-foreground">
      <AnimatedGradientBackground variant="community" />
      <Navbar shouldReduceMotion={shouldReduceMotion} />

      <section className="relative z-10 flex-1 px-4 py-10 sm:px-10 sm:py-14">
        <div className="mx-auto max-w-[92rem] space-y-10">
          <DonationsHeader shouldReduceMotion={shouldReduceMotion} />
          <DonationsGrid shouldReduceMotion={shouldReduceMotion} />
        </div>
      </section>

      <Footer />
    </MotionPage>
  );
}
