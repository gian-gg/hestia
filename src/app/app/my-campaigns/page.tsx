import { CampaignsList } from "@/components/dashboard/campaigns-list";

export default function MyCampaignsPage() {
  return (
    <section className="mx-auto flex w-full max-w-[92rem] flex-1 flex-col px-4 py-6 sm:px-10 sm:py-8">
      <div className="space-y-2">
        <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-primary/80">
          Workspace
        </p>
        <h1 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
          My Campaigns
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Manage the campaigns you organize, monitor traction, and keep every
          fundraising update in view.
        </p>
      </div>

      <div className="mt-6 flex flex-1 flex-col">
        <CampaignsList campaigns={[]} campaignHrefBase="/app/my-campaigns" />
      </div>
    </section>
  );
}
