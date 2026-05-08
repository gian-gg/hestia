import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { NewOrganizationForm } from "@/components/dashboard/new-organization-form";
import { auth } from "@/lib/auth";
import { getOrganizationForUser } from "@/lib/organizations";

export default async function NewOrganizationPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/get-started");
  }

  const existing = await getOrganizationForUser(session.user.id);
  if (existing) {
    redirect("/app/my-campaigns");
  }

  return (
    <section className="mx-auto w-full max-w-[64rem] px-4 py-6 sm:px-10 sm:py-8">
      <div className="space-y-2">
        <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-primary/80">
          Workspace
        </p>
        <h1 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
          Create Organization
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Set up your organization profile. You&apos;ll be able to launch
          verified campaigns once submitted documents are reviewed.
        </p>
      </div>

      <div className="mt-6">
        <NewOrganizationForm />
      </div>
    </section>
  );
}
