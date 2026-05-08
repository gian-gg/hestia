import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { AccountPathOptions } from "@/components/dashboard/account-path-options";
import { CampaignsList } from "@/components/dashboard/campaigns-list";
import { auth } from "@/lib/auth";
import { getCampaignsForOrganizer } from "@/lib/my-campaigns-query";
import { getOrganizationForUser } from "@/lib/organizations";

export default async function MyCampaignsPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/get-started");
  }

  const org = await getOrganizationForUser(session.user.id);
  const hasOrg = org !== null;

  const campaigns = hasOrg
    ? await getCampaignsForOrganizer({
        id: session.user.id,
        name: session.user.name,
      })
    : [];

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
          {hasOrg
            ? "Manage the campaigns you organize, monitor traction, and keep every fundraising update in view."
            : "Choose how you want to use Hestia. You can run verified campaigns as an organization, or keep your account personal and support others."}
        </p>
      </div>

      <div className="mt-6 flex flex-1 flex-col">
        {hasOrg ? (
          <CampaignsList
            campaigns={campaigns}
            campaignHrefBase="/app/my-campaigns"
            hideOrganizer
          />
        ) : (
          <AccountPathOptions />
        )}
      </div>
    </section>
  );
}
