import "server-only";

import { eq } from "drizzle-orm";

import { db } from "@/db";
import { user } from "@/db/schema";

export type PublicUser = {
  id: string;
  name: string;
  image: string | null;
  createdAt: Date;
};

export async function getPublicUserById(
  id: string,
): Promise<PublicUser | null> {
  const [row] = await db
    .select({
      id: user.id,
      name: user.name,
      image: user.image,
      createdAt: user.createdAt,
    })
    .from(user)
    .where(eq(user.id, id))
    .limit(1);

  return row ?? null;
}
