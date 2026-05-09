import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { AccountPathOptions } from "@/components/dashboard/account-path-options";
import { ApprovedOrganizationHeader } from "@/components/dashboard/approved-organization-header";
import { CampaignsList } from "@/components/dashboard/campaigns-list";
import { PendingVerificationPrompt } from "@/components/dashboard/pending-verification-prompt";
import { RejectedVerificationPrompt } from "@/components/dashboard/rejected-verification-prompt";
import { VerifyOrganizationPrompt } from "@/components/dashboard/verify-organization-prompt";
import { auth } from "@/lib/auth";
import { getCampaignsForOrganization } from "@/lib/my-campaigns-query";
import { getOrganizationForUser } from "@/lib/organizations";

export const dynamic = "force-dynamic";

export default async function MyCampaignsPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/get-started");
  }

  const org = await getOrganizationForUser(session.user.id);
  const verificationState = !org
    ? "no-org"
    : org.verificationStatus === "not-started"
      ? "not-started"
      : org.verificationStatus === "pending"
        ? "pending"
        : org.verificationStatus === "rejected"
          ? "rejected"
          : "verified";

  const campaigns =
    verificationState === "verified" && org
      ? await getCampaignsForOrganization({
          id: org.id,
          name: org.name,
          iconUrl: org.iconUrl,
        })
      : [];

  const subhead =
    verificationState === "no-org"
      ? "Choose how you want to use Hestia. You can run verified campaigns as an organization, or keep your account personal and support others."
      : verificationState === "not-started"
        ? "Your organization is set up. Submit your verification documents to start launching live campaigns."
        : verificationState === "pending"
          ? "Your verification is in review. Campaigns will unlock once your organization is approved."
          : verificationState === "rejected"
            ? "Your verification didn't pass. Review the reviewer notes and resubmit your documents to try again."
            : "Manage the campaigns you organize, monitor traction, and keep every fundraising update in view.";

  return (
    <section className="mx-auto flex w-full max-w-[92rem] flex-1 flex-col px-4 py-6 sm:px-10 sm:py-8">
      <div className="space-y-2">
        <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-primary/80">
          Workspace
        </p>
        <h1 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
          My Campaigns
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">{subhead}</p>
      </div>

      <div className="mt-6 flex flex-1 flex-col">
        {verificationState === "no-org" ? (
          <AccountPathOptions />
        ) : verificationState === "not-started" ? (
          <VerifyOrganizationPrompt organization={org!} />
        ) : verificationState === "pending" ? (
          <PendingVerificationPrompt organization={org!} />
        ) : verificationState === "rejected" ? (
          <RejectedVerificationPrompt organization={org!} />
        ) : (
          <ApprovedOrganizationHeader organization={org!}>
            <CampaignsList
              campaigns={campaigns}
              campaignHrefBase="/app/my-campaigns"
              hideOrganizer
            />
          </ApprovedOrganizationHeader>
        )}
      </div>
    </section>
  );
}
