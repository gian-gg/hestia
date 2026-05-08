import "server-only";

import { desc, eq } from "drizzle-orm";

import { db } from "@/db";
import { organization } from "@/db/schema";

export type Organization = typeof organization.$inferSelect;
export type VerificationStatus = Organization["verificationStatus"];
export type VerificationFilter = VerificationStatus | "all";

export async function getOrganizationForUser(
  userId: string,
): Promise<Organization | null> {
  const [row] = await db
    .select()
    .from(organization)
    .where(eq(organization.userId, userId))
    .limit(1);

  return row ?? null;
}

export async function getOrganizationById(
  id: string,
): Promise<Organization | null> {
  const [row] = await db
    .select()
    .from(organization)
    .where(eq(organization.id, id))
    .limit(1);

  return row ?? null;
}

export async function getPublicOrganizationById(
  id: string,
): Promise<Organization | null> {
  const row = await getOrganizationById(id);
  if (!row || row.verificationStatus !== "approved") {
    return null;
  }
  return row;
}

export async function listOrganizationsByStatus(
  filter: VerificationFilter,
): Promise<Organization[]> {
  if (filter === "all") {
    return db.select().from(organization).orderBy(desc(organization.updatedAt));
  }

  return db
    .select()
    .from(organization)
    .where(eq(organization.verificationStatus, filter))
    .orderBy(desc(organization.updatedAt));
}
