ALTER TABLE "organization" ALTER COLUMN "verification_status" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "organization" ALTER COLUMN "verification_status" SET DATA TYPE text;--> statement-breakpoint
DROP TYPE "public"."organization_verification_status";--> statement-breakpoint
CREATE TYPE "public"."organization_verification_status" AS ENUM('not-started', 'pending', 'approved', 'rejected');--> statement-breakpoint
ALTER TABLE "organization" ALTER COLUMN "verification_status" SET DATA TYPE "public"."organization_verification_status" USING "verification_status"::"public"."organization_verification_status";--> statement-breakpoint
ALTER TABLE "organization" ALTER COLUMN "verification_status" SET DEFAULT 'not-started';
