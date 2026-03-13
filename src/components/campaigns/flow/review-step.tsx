"use client";

import type { ActiveDonation } from "@/constants/campaigns";
import type { DonationFlowDraft } from "@/types/donation-flow";

type ReviewStepProps = {
  donation: ActiveDonation;
  draft: DonationFlowDraft;
};

const PAYMENT_MODE_LABELS: Record<
  Exclude<DonationFlowDraft["paymentMode"], null>,
  string
> = {
  ewallet: "E-Wallet",
  card: "Debit or Credit Card",
  bank: "Bank Transfer",
};

function getNotificationSummary(draft: DonationFlowDraft): string {
  if (draft.authMode === "google") {
    return "Enabled via Google account.";
  }

  if (!draft.notificationsEnabled) {
    return "Not subscribed.";
  }

  return `Guest updates: ${draft.guestEmail.trim()}`;
}

export function ReviewStep({ donation, draft }: ReviewStepProps) {
  const amountLabel = draft.amount
    ? `₱${draft.amount.toLocaleString()}`
    : "Not set";
  const paymentModeLabel = draft.paymentMode
    ? PAYMENT_MODE_LABELS[draft.paymentMode]
    : "Not selected";

  return (
    <div className="space-y-4">
      <div className="space-y-1.5 border border-border/55 bg-background/70 p-4 text-xs">
        <div className="flex items-center justify-between gap-2 border-b border-border/45 pb-2">
          <span className="text-muted-foreground">Campaign</span>
          <span className="font-medium">{donation.title}</span>
        </div>
        <div className="flex items-center justify-between gap-2 border-b border-border/45 pb-2">
          <span className="text-muted-foreground">Donation Amount</span>
          <span className="font-medium">{amountLabel}</span>
        </div>
        <div className="flex items-center justify-between gap-2 border-b border-border/45 pb-2">
          <span className="text-muted-foreground">Access Mode</span>
          <span className="font-medium capitalize">
            {draft.authMode ?? "None"}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 border-b border-border/45 pb-2">
          <span className="text-muted-foreground">Payment Mode</span>
          <span className="font-medium">{paymentModeLabel}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">Notifications</span>
          <span className="font-medium">{getNotificationSummary(draft)}</span>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        Review the details below, then confirm in the footer.
      </p>
    </div>
  );
}
