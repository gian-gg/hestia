import "server-only";

import { eq } from "drizzle-orm";

import { db } from "@/db";
import { organization } from "@/db/schema";

export type Organization = typeof organization.$inferSelect;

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
