"use server";

import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

import { auth } from "@/lib/auth";
import { db } from "@/db";
import { user } from "@/db/schema";

async function signSessionToken(
  token: string,
  secret: string,
): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(token),
  );
  const base64 = btoa(String.fromCharCode(...new Uint8Array(signature)));
  return `${token}.${base64}`;
}

export async function signInAsDemo(): Promise<void> {
  const demoUserId = process.env.DEMO_USER_ID;
  if (!demoUserId) {
    throw new Error("Demo sign-in is not configured (DEMO_USER_ID unset).");
  }

  const existing = await db.query.user.findFirst({
    where: eq(user.id, demoUserId),
  });
  if (!existing) {
    throw new Error(
      `DEMO_USER_ID="${demoUserId}" does not match any row in the user table.`,
    );
  }

  const ctx = await auth.$context;
  const session = await ctx.internalAdapter.createSession(demoUserId, false);
  if (!session) {
    throw new Error("Failed to create demo session.");
  }

  const cookieDef = ctx.authCookies.sessionToken;
  const signed = await signSessionToken(session.token, ctx.secret);

  const sameSite = cookieDef.attributes.sameSite;
  const normalizedSameSite =
    typeof sameSite === "string"
      ? (sameSite.toLowerCase() as "lax" | "strict" | "none")
      : sameSite;

  const cookieStore = await cookies();
  cookieStore.set(cookieDef.name, signed, {
    ...cookieDef.attributes,
    sameSite: normalizedSameSite,
    maxAge: ctx.sessionConfig.expiresIn,
  });

  redirect("/app/my-donations");
}
