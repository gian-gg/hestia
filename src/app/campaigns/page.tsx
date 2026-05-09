import { MotionPage } from "@/components/motion/primitives";
import { AnimatedGradientBackground } from "@/components/visuals/animated-gradient-background";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/landing/footer";
import { DonationsHeader } from "@/components/campaigns/campaigns-header";
import { DonationsGrid } from "@/components/campaigns/campaigns-grid";
import { listActiveCampaigns } from "@/lib/public-campaigns";

export const dynamic = "force-dynamic";

export default async function DonationsPage() {
  const campaigns = await listActiveCampaigns();
  const totalRaised = campaigns.reduce(
    (sum, campaign) => sum + campaign.raisedAmount,
    0,
  );
  const totalDonors = campaigns.reduce(
    (sum, campaign) => sum + campaign.donorCount,
    0,
  );

  return (
    <MotionPage className="relative flex min-h-screen flex-col bg-background text-foreground">
      <AnimatedGradientBackground variant="community" />
      <Navbar />

      <section className="relative z-10 flex-1 px-4 py-10 sm:px-10 sm:py-14">
        <div className="mx-auto max-w-[92rem] space-y-10">
          <DonationsHeader
            totalCampaigns={campaigns.length}
            totalRaised={totalRaised}
            totalDonors={totalDonors}
          />
          <DonationsGrid campaigns={campaigns} />
        </div>
      </section>

      <Footer />
    </MotionPage>
  );
}
