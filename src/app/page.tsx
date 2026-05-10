"use client";

import { MotionPage } from "@/components/motion/primitives";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { AnimatedGradientBackground } from "@/components/visuals/animated-gradient-background";
import { ActivityMarquee } from "@/components/landing/activity-marquee";
import { AudienceSplit } from "@/components/landing/audience-split";
import { Faq } from "@/components/landing/faq";
import { FeaturedCampaigns } from "@/components/landing/featured-campaigns";
import { FeaturesBento } from "@/components/landing/features-bento";
import { FinalCta } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";
import { HeroSection } from "@/components/landing/hero-section";
import { HowItWorks } from "@/components/landing/how-it-works";
import { ImpactStats } from "@/components/landing/impact-stats";
import { LiveLedgerPreview } from "@/components/landing/live-ledger-preview";
import { MomentumBand } from "@/components/landing/momentum-band";
import { ProblemSection } from "@/components/landing/problem-section";
import { Testimonials } from "@/components/landing/testimonials";
import { TrustBar } from "@/components/landing/trust-bar";
import { Navbar } from "@/components/shared/navbar";

export default function Page() {
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <MotionPage className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <AnimatedGradientBackground variant="community" />
      <Navbar />
      <ActivityMarquee shouldReduceMotion={shouldReduceMotion} />
      <HeroSection shouldReduceMotion={shouldReduceMotion} />
      <TrustBar shouldReduceMotion={shouldReduceMotion} />
      <ProblemSection />
      <FeaturesBento />
      <MomentumBand shouldReduceMotion={shouldReduceMotion} />
      <HowItWorks />
      <AudienceSplit />
      <LiveLedgerPreview shouldReduceMotion={shouldReduceMotion} />
      <FeaturedCampaigns />
      <ImpactStats />
      <Testimonials />
      <Faq shouldReduceMotion={shouldReduceMotion} />
      <FinalCta shouldReduceMotion={shouldReduceMotion} />
      <Footer />
    </MotionPage>
  );
}
