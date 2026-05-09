"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { db } from "@/db";
import {
  campaign,
  campaignBreakdown,
  campaignTimeline,
  type campaignCategory,
} from "@/db/schema";
import { auth } from "@/lib/auth";
import { getOrganizationForUser } from "@/lib/organizations";
import { CAMPAIGN_BUCKET, supabaseAdmin } from "@/lib/supabase";

const ALLOWED_CATEGORIES = [
  "Education",
  "Medical",
  "Relief",
  "Livelihood",
  "Infrastructure",
] as const satisfies readonly (typeof campaignCategory.enumValues)[number][];

type BreakdownInput = { label: string; amount: number };

function getString(formData: FormData, key: string): string {
  const value = formData.get(key);
  if (typeof value !== "string") {
    throw new Error(`Missing field: ${key}`);
  }
  return value.trim();
}

function getFile(formData: FormData, key: string): File {
  const value = formData.get(key);
  if (!(value instanceof File) || value.size === 0) {
    throw new Error(`Missing file: ${key}`);
  }
  if (!value.type.startsWith("image/")) {
    throw new Error(`${key} must be an image`);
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

async function uploadImage(
  campaignId: string,
  kind: "banner" | "icon",
  file: File,
): Promise<string> {
  const path = `${campaignId}/${kind}.${getExtension(file)}`;

  try {
    const { error } = await supabaseAdmin.storage
      .from(CAMPAIGN_BUCKET)
      .upload(path, file, {
        contentType: file.type,
        upsert: true,
      });

    if (error) {
      console.error(`[supabase] upload ${kind} returned error`, error);
      throw new Error(`Failed to upload ${kind}: ${error.message}`);
    }
  } catch (cause) {
    console.error(`[supabase] upload ${kind} threw`, {
      bucket: CAMPAIGN_BUCKET,
      path,
      url: process.env.SUPABASE_URL,
      hasKey: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
      cause,
    });
    if (cause instanceof Error) throw cause;
    throw new Error(`Failed to upload ${kind}`);
  }

  const { data } = supabaseAdmin.storage
    .from(CAMPAIGN_BUCKET)
    .getPublicUrl(path);
  return data.publicUrl;
}

export async function createCampaign(
  formData: FormData,
): Promise<{ id: string }> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/get-started");
  }

  const org = await getOrganizationForUser(session.user.id);
  if (!org) {
    throw new Error("You need an approved organization to create a campaign.");
  }
  if (org.verificationStatus !== "approved") {
    throw new Error("Your organization is not yet approved.");
  }

  const title = getString(formData, "title");
  const description = getString(formData, "description");
  const longDescription = getString(formData, "longDescription");
  const location = getString(formData, "location");
  const categoryRaw = getString(formData, "category");
  const targetAmount = Number(getString(formData, "targetAmount"));
  const startDate = getString(formData, "startDate");
  const endDate = getString(formData, "endDate");
  const breakdownRaw = getString(formData, "breakdown");

  if (
    !title ||
    !description ||
    !longDescription ||
    !location ||
    !startDate ||
    !endDate
  ) {
    throw new Error("Missing required fields");
  }

  if (!ALLOWED_CATEGORIES.includes(categoryRaw as never)) {
    throw new Error(`Invalid category: ${categoryRaw}`);
  }

  if (!Number.isFinite(targetAmount) || targetAmount <= 0) {
    throw new Error("targetAmount must be a positive number");
  }

  if (new Date(startDate) >= new Date(endDate)) {
    throw new Error("startDate must be before endDate");
  }

  let breakdown: BreakdownInput[];
  try {
    const parsed = JSON.parse(breakdownRaw) as unknown;
    if (!Array.isArray(parsed)) {
      throw new Error("breakdown must be an array");
    }
    breakdown = parsed
      .map((row) => {
        if (typeof row !== "object" || row === null) {
          throw new Error("invalid breakdown row");
        }
        const r = row as { label?: unknown; amount?: unknown };
        const label = typeof r.label === "string" ? r.label.trim() : "";
        const amount = Number(r.amount);
        if (!label || !Number.isFinite(amount) || amount <= 0) {
          throw new Error("invalid breakdown row");
        }
        return { label, amount };
      })
      .filter((row): row is BreakdownInput => row !== null);
  } catch (error) {
    throw new Error(
      `Invalid breakdown payload: ${error instanceof Error ? error.message : "unknown"}`,
    );
  }

  if (breakdown.length === 0) {
    throw new Error("Breakdown must have at least one row");
  }

  const banner = getFile(formData, "banner");
  const icon = getFile(formData, "icon");

  const id = crypto.randomUUID();

  const [bannerUrl, iconUrl] = await Promise.all([
    uploadImage(id, "banner", banner),
    uploadImage(id, "icon", icon),
  ]);

  await db.transaction(async (tx) => {
    await tx.insert(campaign).values({
      id,
      organizationId: org.id,
      title,
      description,
      longDescription,
      location,
      category: categoryRaw as (typeof ALLOWED_CATEGORIES)[number],
      status: "pending",
      targetAmount,
      startDate,
      endDate,
      bannerUrl,
      iconUrl,
    });

    await tx.insert(campaignBreakdown).values(
      breakdown.map((row, index) => ({
        campaignId: id,
        label: row.label,
        amount: row.amount,
        position: index,
      })),
    );

    await tx
      .insert(campaignTimeline)
      .values({ campaignId: id, type: "started" })
      .onConflictDoNothing({
        target: [campaignTimeline.campaignId, campaignTimeline.type],
      });
  });

  revalidatePath("/app/my-campaigns");
  return { id };
}
