-- Re-anchor campaigns from users to organizations.
-- Existing campaign rows are wiped (dev-only) so the column type swap is safe.
TRUNCATE TABLE "campaign" CASCADE;--> statement-breakpoint
ALTER TABLE "campaign" DROP CONSTRAINT "campaign_organizer_id_user_id_fk";--> statement-breakpoint
ALTER TABLE "campaign" RENAME COLUMN "organizer_id" TO "organization_id";--> statement-breakpoint
ALTER TABLE "campaign" ALTER COLUMN "organization_id" SET DATA TYPE uuid USING "organization_id"::uuid;--> statement-breakpoint
ALTER TABLE "campaign" ADD CONSTRAINT "campaign_organization_id_organization_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE cascade ON UPDATE no action;
