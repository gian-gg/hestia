"use client";

import { use } from "react";
import Link from "next/link";

import { MotionPage } from "@/components/motion/primitives";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { AnimatedGradientBackground } from "@/components/visuals/animated-gradient-background";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { DonationHero } from "@/components/donations/donation-hero";
import { DonationDetail } from "@/components/donations/donation-detail";
import { ACTIVE_DONATIONS } from "@/constants/donations";

type DonationPageProps = {
  params: Promise<{ id: string }>;
};

export default function DonationPage({ params }: DonationPageProps) {
  const { id } = use(params);
  const shouldReduceMotion = usePrefersReducedMotion();
  const donation = ACTIVE_DONATIONS.find((d) => d.id === id);

  if (!donation) {
    return (
      <MotionPage className="relative flex min-h-screen flex-col bg-background text-foreground">
        <AnimatedGradientBackground variant="community" />
        <Navbar shouldReduceMotion={shouldReduceMotion} />

        <section className="relative z-10 flex flex-1 items-center justify-center px-4 py-20">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Donation not found</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              The campaign you&apos;re looking for doesn&apos;t exist or has
              been removed.
            </p>
            <Link
              href="/donations"
              className="mt-4 inline-block text-sm text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
            >
              ← Back to all donations
            </Link>
          </div>
        </section>

        <Footer />
      </MotionPage>
    );
  }

  return (
    <MotionPage className="relative flex min-h-screen flex-col bg-background text-foreground">
      <AnimatedGradientBackground variant="community" />
      <Navbar shouldReduceMotion={shouldReduceMotion} />

      <section className="relative z-10 flex-1 px-4 py-8 sm:px-10 sm:py-12">
        <div className="mx-auto max-w-5xl space-y-8">
          <DonationHero
            donation={donation}
            shouldReduceMotion={shouldReduceMotion}
          />
          <DonationDetail donation={donation} />
        </div>
      </section>

      <Footer />
    </MotionPage>
  );
}
