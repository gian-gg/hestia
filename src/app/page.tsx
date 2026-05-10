import { MotionPage } from "@/components/motion/primitives";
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
import { getLandingPageData } from "@/lib/landing-data";

// Always render fresh on request so the marquee/ledger reflect the
// latest campaign updates and donations.
export const dynamic = "force-dynamic";

export default async function Page() {
  const {
    activity,
    recentDonations,
    featuredCampaigns,
    trustOrgs,
    impactStats,
  } = await getLandingPageData();

  return (
    <MotionPage className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <AnimatedGradientBackground variant="community" />
      <Navbar />
      <ActivityMarquee items={activity} />
      <HeroSection />
      <TrustBar orgs={trustOrgs} />
      <ProblemSection />
      <FeaturesBento />
      <MomentumBand />
      <HowItWorks />
      <AudienceSplit />
      <LiveLedgerPreview entries={recentDonations} />
      <FeaturedCampaigns campaigns={featuredCampaigns} />
      <ImpactStats stats={impactStats} />
      <Testimonials />
      <Faq />
      <FinalCta />
      <Footer />
    </MotionPage>
  );
}
