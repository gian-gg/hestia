import { NewCampaignForm } from "@/components/dashboard/new-campaign-form";

export default function NewCampaignPage() {
  return (
    <section className="mx-auto w-full max-w-[64rem] px-4 py-6 sm:px-10 sm:py-8">
      <div className="space-y-2">
        <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-primary/80">
          Workspace
        </p>
        <h1 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
          New Campaign
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Draft a new fundraising campaign. You can refine details later before
          publishing.
        </p>
      </div>

      <div className="mt-6">
        <NewCampaignForm />
      </div>
    </section>
  );
}
