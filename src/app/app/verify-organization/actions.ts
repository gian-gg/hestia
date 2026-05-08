"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";

import { db } from "@/db";
import { organization } from "@/db/schema";
import { auth } from "@/lib/auth";
import { getOrganizationForUser } from "@/lib/organizations";

export async function submitOrganizationVerification(): Promise<{
  organizationId: string;
}> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/get-started");
  }

  const existing = await getOrganizationForUser(session.user.id);

  if (!existing) {
    throw new Error("No organization found for this account.");
  }

  if (
    existing.verificationStatus !== "not-started" &&
    existing.verificationStatus !== "rejected"
  ) {
    throw new Error(
      `Verification cannot be submitted from status "${existing.verificationStatus}".`,
    );
  }

  await db
    .update(organization)
    .set({ verificationStatus: "pending", updatedAt: new Date() })
    .where(eq(organization.id, existing.id));

  revalidatePath("/app/my-campaigns");
  revalidatePath("/app/verify-organization");

  return { organizationId: existing.id };
}
