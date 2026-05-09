CREATE TYPE "public"."campaign_milestone_type" AS ENUM('started', 'verified', 'completed');--> statement-breakpoint
CREATE TABLE "campaign_timeline" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"campaign_id" uuid NOT NULL,
	"type" "campaign_milestone_type" NOT NULL,
	"occurred_at" timestamp DEFAULT now() NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "campaign_timeline" ADD CONSTRAINT "campaign_timeline_campaign_id_campaign_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."campaign"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "campaign_timeline_campaign_type_unique" ON "campaign_timeline" USING btree ("campaign_id","type");--> statement-breakpoint
INSERT INTO "campaign_timeline" ("campaign_id", "type", "occurred_at")
SELECT "id", 'started', "created_at" FROM "campaign"
ON CONFLICT ("campaign_id", "type") DO NOTHING;--> statement-breakpoint
INSERT INTO "campaign_timeline" ("campaign_id", "type", "occurred_at")
SELECT "id", 'verified', "updated_at" FROM "campaign" WHERE "status" <> 'pending'
ON CONFLICT ("campaign_id", "type") DO NOTHING;--> statement-breakpoint
INSERT INTO "campaign_timeline" ("campaign_id", "type", "occurred_at")
SELECT "id", 'completed', "updated_at" FROM "campaign" WHERE "status" = 'completed'
ON CONFLICT ("campaign_id", "type") DO NOTHING;