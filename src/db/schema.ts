import { sql } from "drizzle-orm";
import {
  boolean,
  date,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

/* ─── Better Auth ────────────────────────────────────────────────────────── */

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/* ─── Organizations ──────────────────────────────────────────────────────── */

export const organizationVerificationStatus = pgEnum(
  "organization_verification_status",
  ["not-started", "pending", "approved", "rejected"],
);

export const organization = pgTable(
  "organization",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    bio: text("bio"),
    iconUrl: text("icon_url"),
    bannerUrl: text("banner_url"),
    website: text("website"),
    facebook: text("facebook"),
    twitterX: text("twitter_x"),
    instagram: text("instagram"),
    verificationStatus: organizationVerificationStatus("verification_status")
      .notNull()
      .default("not-started"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => [uniqueIndex("organization_user_id_unique").on(table.userId)],
);

/* ─── Campaigns ──────────────────────────────────────────────────────────── */

export const campaignCategory = pgEnum("campaign_category", [
  "Education",
  "Medical",
  "Relief",
  "Livelihood",
  "Infrastructure",
]);

export const campaignStatus = pgEnum("campaign_status", [
  "pending",
  "active",
  "inactive",
  "rejected",
  "completed",
]);

export const campaign = pgTable("campaign", {
  id: uuid("id").primaryKey().defaultRandom(),
  organizationId: uuid("organization_id")
    .notNull()
    .references(() => organization.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description").notNull(),
  longDescription: text("long_description").notNull(),
  location: text("location").notNull(),
  category: campaignCategory("category").notNull(),
  status: campaignStatus("status").notNull().default("pending"),
  targetAmount: integer("target_amount").notNull(),
  startDate: date("start_date").notNull(),
  endDate: date("end_date").notNull(),
  bannerUrl: text("banner_url"),
  iconUrl: text("icon_url"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const campaignBreakdown = pgTable("campaign_breakdown", {
  id: uuid("id").primaryKey().defaultRandom(),
  campaignId: uuid("campaign_id")
    .notNull()
    .references(() => campaign.id, { onDelete: "cascade" }),
  label: text("label").notNull(),
  amount: integer("amount").notNull(),
  position: integer("position").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const campaignMilestoneType = pgEnum("campaign_milestone_type", [
  "started",
  "verified",
  "completed",
  "edited",
  "goal-25",
  "goal-50",
  "goal-75",
  "goal-100",
]);

export const campaignTimeline = pgTable(
  "campaign_timeline",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    campaignId: uuid("campaign_id")
      .notNull()
      .references(() => campaign.id, { onDelete: "cascade" }),
    type: campaignMilestoneType("type").notNull(),
    occurredAt: timestamp("occurred_at").notNull().defaultNow(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("campaign_timeline_campaign_type_unique")
      .on(table.campaignId, table.type)
      .where(sql`${table.type} <> 'edited'`),
  ],
);

export const campaignUpdate = pgTable("campaign_update", {
  id: uuid("id").primaryKey().defaultRandom(),
  campaignId: uuid("campaign_id")
    .notNull()
    .references(() => campaign.id, { onDelete: "cascade" }),
  authorId: text("author_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  body: text("body").notNull(),
  mediaUrls: text("media_urls")
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

/* ─── Donations ──────────────────────────────────────────────────────────── */

export const donationPaymentMode = pgEnum("donation_payment_mode", [
  "ewallet",
  "card",
  "bank",
  "wallet",
]);

export const donation = pgTable("donation", {
  id: uuid("id").primaryKey().defaultRandom(),
  campaignId: uuid("campaign_id")
    .notNull()
    .references(() => campaign.id, { onDelete: "cascade" }),
  userId: text("user_id").references(() => user.id, { onDelete: "set null" }),
  guestName: text("guest_name"),
  amount: integer("amount").notNull(),
  paymentMode: donationPaymentMode("payment_mode").notNull(),
  message: text("message"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
