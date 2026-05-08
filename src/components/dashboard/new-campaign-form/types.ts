import {
  DONATION_CATEGORIES,
  type DonationCategory,
  type DonationStatus,
} from "@/constants/campaigns";

export type CampaignCategory = Exclude<DonationCategory, "All">;

export type BreakdownRow = {
  id: string;
  label: string;
  amount: string;
};

export type ImageItem = {
  id: string;
  file: File;
  url: string;
};

export type StepId = "basics" | "media" | "goal" | "breakdown" | "review";

export const STEPS: readonly { id: StepId; label: string }[] = [
  { id: "basics", label: "Basics" },
  { id: "media", label: "Media" },
  { id: "goal", label: "Goal & timeline" },
  { id: "breakdown", label: "Breakdown" },
  { id: "review", label: "Review" },
] as const;

export const CATEGORY_OPTIONS = DONATION_CATEGORIES.filter(
  (c): c is CampaignCategory => c !== "All",
);

export const STATUS_OPTIONS: readonly {
  value: DonationStatus;
  label: string;
}[] = [
  { value: "active", label: "Active" },
  { value: "urgent", label: "Urgent" },
] as const;

export const PHP = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

export function newImage(file: File): ImageItem {
  return {
    id: `img-${Math.random().toString(36).slice(2, 9)}`,
    file,
    url: URL.createObjectURL(file),
  };
}

export function newRow(): BreakdownRow {
  return {
    id: `row-${Math.random().toString(36).slice(2, 9)}`,
    label: "",
    amount: "",
  };
}
