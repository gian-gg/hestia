import "server-only";

import { db } from "@/db";
import { campaignTimeline } from "@/db/schema";

export type CampaignMilestoneType =
  | "started"
  | "verified"
  | "completed"
  | "edited";

type DbOrTx = typeof db;

export async function recordCampaignMilestone(
  campaignId: string,
  type: CampaignMilestoneType,
  tx: DbOrTx = db,
): Promise<void> {
  await tx
    .insert(campaignTimeline)
    .values({ campaignId, type })
    .onConflictDoNothing({
      target: [campaignTimeline.campaignId, campaignTimeline.type],
    });
}
