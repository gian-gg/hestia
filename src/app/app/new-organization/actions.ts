"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { db } from "@/db";
import { organization } from "@/db/schema";
import { auth } from "@/lib/auth";
import { getOrganizationForUser } from "@/lib/organizations";
import { ORGANIZATION_BUCKET, supabaseAdmin } from "@/lib/supabase";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

const SOCIAL_KEYS = ["website", "facebook", "twitterX", "instagram"] as const;
type SocialKey = (typeof SOCIAL_KEYS)[number];

function getString(formData: FormData, key: string, required: boolean): string {
  const value = formData.get(key);
  if (typeof value !== "string") {
    if (required) throw new Error(`Missing field: ${key}`);
    return "";
  }
  const trimmed = value.trim();
  if (required && !trimmed) {
    throw new Error(`${key} is required.`);
  }
  return trimmed;
}

function getFile(formData: FormData, key: string): File {
  const value = formData.get(key);
  if (!(value instanceof File) || value.size === 0) {
    throw new Error(`${key} is required.`);
  }
  if (!value.type.startsWith("image/")) {
    throw new Error(`${key} must be an image.`);
  }
  if (value.size > MAX_IMAGE_BYTES) {
    throw new Error(`${key} must be 5MB or smaller.`);
  }
  return value;
}

function getExtension(file: File): string {
  const fromName = file.name.split(".").pop()?.toLowerCase();
  if (fromName && /^[a-z0-9]+$/.test(fromName)) {
    return fromName;
  }
  switch (file.type) {
    case "image/jpeg":
      return "jpg";
    case "image/png":
      return "png";
    case "image/webp":
      return "webp";
    case "image/gif":
      return "gif";
    default:
      return "bin";
  }
}

function isValidUrl(value: string): boolean {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

async function uploadImage(
  organizationId: string,
  kind: "icon" | "banner",
  file: File,
): Promise<string> {
  const path = `${organizationId}/${kind}.${getExtension(file)}`;

  const { error } = await supabaseAdmin.storage
    .from(ORGANIZATION_BUCKET)
    .upload(path, file, {
      contentType: file.type,
      upsert: true,
    });

  if (error) {
    console.error(`[supabase] organization upload ${kind} error`, error);
    throw new Error(`Failed to upload ${kind}: ${error.message}`);
  }

  const { data } = supabaseAdmin.storage
    .from(ORGANIZATION_BUCKET)
    .getPublicUrl(path);
  return data.publicUrl;
}

export async function createOrganization(
  formData: FormData,
): Promise<{ id: string }> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/get-started");
  }

  const existing = await getOrganizationForUser(session.user.id);
  if (existing) {
    throw new Error("You already have an organization.");
  }

  const name = getString(formData, "name", true);
  const bio = getString(formData, "bio", false);

  const socials = {} as Record<SocialKey, string>;
  for (const key of SOCIAL_KEYS) {
    const value = getString(formData, key, false);
    if (value && !isValidUrl(value)) {
      throw new Error(`${key} must be a valid http(s) URL.`);
    }
    socials[key] = value;
  }

  const icon = getFile(formData, "icon");
  const banner = getFile(formData, "banner");

  const id = crypto.randomUUID();

  const [iconUrl, bannerUrl] = await Promise.all([
    uploadImage(id, "icon", icon),
    uploadImage(id, "banner", banner),
  ]);

  await db.insert(organization).values({
    id,
    userId: session.user.id,
    name,
    bio: bio || null,
    iconUrl,
    bannerUrl,
    website: socials.website || null,
    facebook: socials.facebook || null,
    twitterX: socials.twitterX || null,
    instagram: socials.instagram || null,
    verificationStatus: "not-started",
  });

  revalidatePath("/app/my-campaigns");
  revalidatePath("/app/new-organization");

  return { id };
}
