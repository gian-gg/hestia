"use client";

import { useEffect, useState } from "react";
import { MotionPage } from "@/components/motion/primitives";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { AnimatedGradientBackground } from "@/components/visuals/animated-gradient-background";
import { ActivityMarquee } from "@/components/landing/activity-marquee";
import { Footer } from "@/components/landing/footer";
import { HeroSection } from "@/components/landing/hero-section";
import { Navbar } from "@/components/landing/navbar";
import { Preloader } from "@/components/landing/preloader";
import { ProjectStatusToast } from "@/components/landing/project-status-toast";

export default function Page() {
  const shouldReduceMotion = usePrefersReducedMotion();
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // The preloader animates out after 2000ms. We mount the page content exactly at that moment
    // so its entrance animations play while the preloader fades away.
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionPage className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <Preloader />
      {showContent && (
        <>
          <AnimatedGradientBackground variant="community" />
          <Navbar shouldReduceMotion={shouldReduceMotion} />
          <ActivityMarquee shouldReduceMotion={shouldReduceMotion} />
          <HeroSection shouldReduceMotion={shouldReduceMotion} />
          <Footer />
          <ProjectStatusToast />
        </>
      )}
    </MotionPage>
  );
}
