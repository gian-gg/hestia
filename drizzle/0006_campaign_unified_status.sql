-- Merge campaign lifecycle + verification into a single status enum.
TRUNCATE TABLE "campaign" CASCADE;--> statement-breakpoint
ALTER TABLE "campaign" ALTER COLUMN "status" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "campaign" ALTER COLUMN "status" SET DATA TYPE text;--> statement-breakpoint
DROP TYPE "public"."campaign_status";--> statement-breakpoint
CREATE TYPE "public"."campaign_status" AS ENUM('pending', 'active', 'inactive', 'rejected', 'completed');--> statement-breakpoint
ALTER TABLE "campaign" ALTER COLUMN "status" SET DATA TYPE "public"."campaign_status" USING "status"::"public"."campaign_status";--> statement-breakpoint
ALTER TABLE "campaign" ALTER COLUMN "status" SET DEFAULT 'pending';--> statement-breakpoint
ALTER TABLE "campaign" DROP COLUMN "verification_status";--> statement-breakpoint
DROP TYPE "public"."campaign_verification_status";
