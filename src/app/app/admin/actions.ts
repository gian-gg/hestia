"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";

import { db } from "@/db";
import { organization } from "@/db/schema";
import { isAdminEmail } from "@/lib/admin";
import { auth } from "@/lib/auth";
import { getOrganizationById } from "@/lib/organizations";

async function requireAdmin(): Promise<void> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session || !isAdminEmail(session.user.email)) {
    throw new Error("Forbidden.");
  }
}

async function setStatus(
  formData: FormData,
  next: "approved" | "rejected",
): Promise<void> {
  await requireAdmin();

  const id = formData.get("organizationId");
  if (typeof id !== "string" || !id) {
    throw new Error("Missing organization id.");
  }

  const existing = await getOrganizationById(id);
  if (!existing) {
    throw new Error("Organization not found.");
  }

  if (existing.verificationStatus !== "pending") {
    throw new Error(
      `Cannot ${next === "approved" ? "approve" : "reject"} an organization with status "${existing.verificationStatus}".`,
    );
  }

  await db
    .update(organization)
    .set({ verificationStatus: next, updatedAt: new Date() })
    .where(eq(organization.id, id));

  revalidatePath("/app/admin");
  revalidatePath(`/app/admin/${id}`);
  revalidatePath("/app/my-campaigns");
}

export async function approveOrganization(formData: FormData): Promise<void> {
  await setStatus(formData, "approved");
}

export async function rejectOrganization(formData: FormData): Promise<void> {
  await setStatus(formData, "rejected");
}
