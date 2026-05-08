import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { VerifyOrganizationForm } from "@/components/dashboard/verify-organization-form";
import { auth } from "@/lib/auth";
import { getOrganizationForUser } from "@/lib/organizations";

export default async function VerifyOrganizationPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/get-started");
  }

  const organization = await getOrganizationForUser(session.user.id);

  if (!organization) {
    redirect("/app/my-campaigns");
  }

  if (
    organization.verificationStatus === "pending" ||
    organization.verificationStatus === "approved"
  ) {
    redirect("/app/my-campaigns");
  }

  const isResubmission = organization.verificationStatus === "rejected";

  return (
    <section className="mx-auto w-full max-w-[64rem] px-4 py-6 sm:px-10 sm:py-8">
      <div className="space-y-2">
        <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-primary/80">
          Workspace
        </p>
        <h1 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
          {isResubmission ? "Resubmit Verification" : "Verify Organization"}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          {isResubmission
            ? "Address the reviewer notes from your previous submission and resubmit your documents to try again."
            : "Submit a few documents so we can verify your organization. Once approved, you can launch live fundraising campaigns."}
        </p>
      </div>

      <div className="mt-6">
        <VerifyOrganizationForm organization={organization} />
      </div>
    </section>
  );
}
