"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";

import { db } from "@/db";
import {
  campaign,
  campaignTimeline,
  campaignUpdate,
  type campaignCategory,
} from "@/db/schema";
import { auth } from "@/lib/auth";
import { recordCampaignMilestone } from "@/lib/campaign-milestones";
import { getOrganizationForUser } from "@/lib/organizations";
import { CAMPAIGN_BUCKET, supabaseAdmin } from "@/lib/supabase";

const TITLE_MAX = 120;
const BODY_MAX = 4000;
const MAX_IMAGES = 4;
const DESCRIPTION_MAX = 280;
const LONG_DESCRIPTION_MAX = 4000;
const ALLOWED_CATEGORIES = [
  "Education",
  "Medical",
  "Relief",
  "Livelihood",
  "Infrastructure",
] as const satisfies readonly (typeof campaignCategory.enumValues)[number][];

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

async function uploadUpdateImage(
  campaignId: string,
  updateId: string,
  index: number,
  file: File,
): Promise<string> {
  const path = `${campaignId}/updates/${updateId}/${String(index)}.${getExtension(file)}`;

  try {
    const { error } = await supabaseAdmin.storage
      .from(CAMPAIGN_BUCKET)
      .upload(path, file, {
        contentType: file.type,
        upsert: false,
      });

    if (error) {
      console.error(`[supabase] upload update media returned error`, error);
      throw new Error(`Failed to upload image: ${error.message}`);
    }
  } catch (cause) {
    console.error(`[supabase] upload update media threw`, {
      bucket: CAMPAIGN_BUCKET,
      path,
      cause,
    });
    if (cause instanceof Error) throw cause;
    throw new Error("Failed to upload image");
  }

  const { data } = supabaseAdmin.storage
    .from(CAMPAIGN_BUCKET)
    .getPublicUrl(path);
  return data.publicUrl;
}

export async function postCampaignUpdate(
  campaignId: string,
  formData: FormData,
): Promise<{ id: string }> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/get-started");
  }

  const org = await getOrganizationForUser(session.user.id);
  if (!org) {
    throw new Error("You need an approved organization to post updates.");
  }
  if (org.verificationStatus !== "approved") {
    throw new Error("Your organization is not yet approved.");
  }

  const [campaignRow] = await db
    .select()
    .from(campaign)
    .where(
      and(eq(campaign.id, campaignId), eq(campaign.organizationId, org.id)),
    )
    .limit(1);

  if (!campaignRow) {
    throw new Error("Campaign not found or not owned by your organization.");
  }

  const titleValue = formData.get("title");
  const bodyValue = formData.get("body");
  if (typeof titleValue !== "string" || typeof bodyValue !== "string") {
    throw new Error("Title and body are required.");
  }

  const title = titleValue.trim();
  const body = bodyValue.trim();

  if (title.length === 0 || title.length > TITLE_MAX) {
    throw new Error(`Title must be 1–${String(TITLE_MAX)} characters.`);
  }
  if (body.length === 0 || body.length > BODY_MAX) {
    throw new Error(`Body must be 1–${String(BODY_MAX)} characters.`);
  }

  const rawFiles = formData.getAll("media");
  const files: File[] = [];
  for (const value of rawFiles) {
    if (!(value instanceof File) || value.size === 0) {
      continue;
    }
    if (!value.type.startsWith("image/")) {
      throw new Error("Attachments must be images.");
    }
    files.push(value);
  }

  if (files.length > MAX_IMAGES) {
    throw new Error(`At most ${String(MAX_IMAGES)} images per update.`);
  }

  const updateId = crypto.randomUUID();

  const mediaUrls = await Promise.all(
    files.map((file, index) =>
      uploadUpdateImage(campaignId, updateId, index, file),
    ),
  );

  await db.insert(campaignUpdate).values({
    id: updateId,
    campaignId,
    authorId: session.user.id,
    title,
    body,
    mediaUrls,
  });

  revalidatePath(`/app/my-campaigns/${campaignId}`);
  revalidatePath(`/campaigns/${campaignId}`);

  return { id: updateId };
}

export async function completeCampaign(campaignId: string): Promise<void> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/get-started");
  }

  const org = await getOrganizationForUser(session.user.id);
  if (!org) {
    throw new Error(
      "You need an approved organization to complete a campaign.",
    );
  }

  const [campaignRow] = await db
    .select()
    .from(campaign)
    .where(
      and(eq(campaign.id, campaignId), eq(campaign.organizationId, org.id)),
    )
    .limit(1);

  if (!campaignRow) {
    throw new Error("Campaign not found or not owned by your organization.");
  }

  if (campaignRow.status === "completed") {
    return;
  }

  if (campaignRow.status !== "active") {
    throw new Error(
      `Cannot complete a campaign with status "${campaignRow.status}".`,
    );
  }

  await db
    .update(campaign)
    .set({ status: "completed", updatedAt: new Date() })
    .where(eq(campaign.id, campaignId));

  await recordCampaignMilestone(campaignId, "completed");

  revalidatePath(`/app/my-campaigns/${campaignId}`);
  revalidatePath(`/campaigns/${campaignId}`);
  revalidatePath("/app/my-campaigns");
}

async function uploadCampaignAsset(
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
      cause,
    });
    if (cause instanceof Error) throw cause;
    throw new Error(`Failed to upload ${kind}`);
  }

  const { data } = supabaseAdmin.storage
    .from(CAMPAIGN_BUCKET)
    .getPublicUrl(path);
  // Append cache-busting query so updated banners/icons appear immediately.
  return `${data.publicUrl}?v=${String(Date.now())}`;
}

export async function updateCampaign(
  campaignId: string,
  formData: FormData,
): Promise<void> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/get-started");
  }

  const org = await getOrganizationForUser(session.user.id);
  if (!org) {
    throw new Error("You need an approved organization to edit a campaign.");
  }

  const [campaignRow] = await db
    .select()
    .from(campaign)
    .where(
      and(eq(campaign.id, campaignId), eq(campaign.organizationId, org.id)),
    )
    .limit(1);

  if (!campaignRow) {
    throw new Error("Campaign not found or not owned by your organization.");
  }

  if (campaignRow.status === "completed" || campaignRow.status === "rejected") {
    throw new Error(
      `Cannot edit a campaign with status "${campaignRow.status}".`,
    );
  }

  const titleValue = formData.get("title");
  const descriptionValue = formData.get("description");
  const longDescriptionValue = formData.get("longDescription");
  const locationValue = formData.get("location");
  const categoryValue = formData.get("category");
  const startDateValue = formData.get("startDate");
  const endDateValue = formData.get("endDate");

  if (
    typeof titleValue !== "string" ||
    typeof descriptionValue !== "string" ||
    typeof longDescriptionValue !== "string" ||
    typeof locationValue !== "string" ||
    typeof categoryValue !== "string" ||
    typeof startDateValue !== "string" ||
    typeof endDateValue !== "string"
  ) {
    throw new Error("Missing required fields.");
  }

  const title = titleValue.trim();
  const description = descriptionValue.trim();
  const longDescription = longDescriptionValue.trim();
  const location = locationValue.trim();
  const startDate = startDateValue.trim();
  const endDate = endDateValue.trim();

  if (title.length === 0 || title.length > TITLE_MAX) {
    throw new Error(`Title must be 1–${String(TITLE_MAX)} characters.`);
  }
  if (description.length === 0 || description.length > DESCRIPTION_MAX) {
    throw new Error(
      `Description must be 1–${String(DESCRIPTION_MAX)} characters.`,
    );
  }
  if (
    longDescription.length === 0 ||
    longDescription.length > LONG_DESCRIPTION_MAX
  ) {
    throw new Error(
      `Long description must be 1–${String(LONG_DESCRIPTION_MAX)} characters.`,
    );
  }
  if (location.length === 0) {
    throw new Error("Location is required.");
  }
  if (!ALLOWED_CATEGORIES.includes(categoryValue as never)) {
    throw new Error(`Invalid category: ${categoryValue}`);
  }
  if (!startDate || !endDate) {
    throw new Error("Start and end dates are required.");
  }
  if (new Date(startDate) >= new Date(endDate)) {
    throw new Error("End date must be after start date.");
  }

  const bannerRaw = formData.get("banner");
  const iconRaw = formData.get("icon");

  let bannerUrl: string | undefined;
  if (bannerRaw instanceof File && bannerRaw.size > 0) {
    if (!bannerRaw.type.startsWith("image/")) {
      throw new Error("Banner must be an image.");
    }
    bannerUrl = await uploadCampaignAsset(campaignId, "banner", bannerRaw);
  }

  let iconUrl: string | undefined;
  if (iconRaw instanceof File && iconRaw.size > 0) {
    if (!iconRaw.type.startsWith("image/")) {
      throw new Error("Icon must be an image.");
    }
    iconUrl = await uploadCampaignAsset(campaignId, "icon", iconRaw);
  }

  const updates: {
    title: string;
    description: string;
    longDescription: string;
    location: string;
    category: (typeof ALLOWED_CATEGORIES)[number];
    startDate: string;
    endDate: string;
    updatedAt: Date;
    bannerUrl?: string;
    iconUrl?: string;
  } = {
    title,
    description,
    longDescription,
    location,
    category: categoryValue as (typeof ALLOWED_CATEGORIES)[number],
    startDate,
    endDate,
    updatedAt: new Date(),
  };

  if (bannerUrl !== undefined) updates.bannerUrl = bannerUrl;
  if (iconUrl !== undefined) updates.iconUrl = iconUrl;

  await db.update(campaign).set(updates).where(eq(campaign.id, campaignId));

  await db.insert(campaignTimeline).values({ campaignId, type: "edited" });

  revalidatePath(`/app/my-campaigns/${campaignId}`);
  revalidatePath(`/campaigns/${campaignId}`);
  revalidatePath("/app/my-campaigns");
}
