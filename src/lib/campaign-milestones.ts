import "server-only";

import { sql } from "drizzle-orm";

import { db } from "@/db";
import { campaignTimeline } from "@/db/schema";

export type CampaignMilestoneType =
  | "started"
  | "verified"
  | "completed"
  | "edited"
  | "goal-25"
  | "goal-50"
  | "goal-75"
  | "goal-100";

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];
type DbOrTx = typeof db | Tx;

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
      where: sql`${campaignTimeline.type} <> 'edited'`,
    });
}
