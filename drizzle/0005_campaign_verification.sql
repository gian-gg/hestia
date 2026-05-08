CREATE TYPE "public"."campaign_verification_status" AS ENUM('pending', 'approved', 'rejected');--> statement-breakpoint
ALTER TABLE "campaign" ADD COLUMN "verification_status" "campaign_verification_status" DEFAULT 'pending' NOT NULL;
