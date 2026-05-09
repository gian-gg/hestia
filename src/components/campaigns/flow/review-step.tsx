"use client";

import type { ActiveDonation } from "@/constants/campaigns";
import {
  formatCompactIdentifier,
  getCampaignWeb3Preview,
} from "@/constants/web3-preview";
import {
  DONATION_PAYMENT_MODE_LABELS,
  type DonationFlowDraft,
} from "@/types/donation-flow";

type ReviewStepCurrentUser = {
  name: string;
  email: string;
};

type ReviewStepProps = {
  donation: ActiveDonation;
  draft: DonationFlowDraft;
  currentUser: ReviewStepCurrentUser | null;
  submitError: string | null;
};

function getDonorLabel(
  draft: DonationFlowDraft,
  currentUser: ReviewStepCurrentUser | null,
): string {
  if (draft.authMode === "google" && currentUser) {
    return `${currentUser.name} (${currentUser.email})`;
  }

  const trimmedName = draft.guestName.trim();
  return trimmedName.length > 0 ? `${trimmedName} (Guest)` : "Guest";
}

function getNotificationSummary(
  draft: DonationFlowDraft,
  currentUser: ReviewStepCurrentUser | null,
): string {
  if (draft.authMode === "google" && currentUser) {
    return `Updates sent to ${currentUser.email}.`;
  }

  return "Guest — no updates.";
}

export function ReviewStep({
  donation,
  draft,
  currentUser,
  submitError,
}: ReviewStepProps) {
  const web3Preview = getCampaignWeb3Preview(donation.id);
  const amountLabel = draft.amount
    ? `₱${draft.amount.toLocaleString()}`
    : "Not set";
  const paymentModeLabel = draft.paymentMode
    ? DONATION_PAYMENT_MODE_LABELS[draft.paymentMode]
    : "Not selected";
  const trimmedMessage = draft.message.trim();

  return (
    <div className="space-y-4">
      {submitError && (
        <div
          role="alert"
          className="border border-destructive/40 bg-destructive/10 p-3 text-[11px] leading-relaxed text-destructive"
        >
          <span className="font-semibold uppercase tracking-[0.14em]">
            Couldn&apos;t save ·
          </span>{" "}
          {submitError}
        </div>
      )}
      <div className="border border-amber-500/30 bg-amber-500/10 p-3 text-[11px] leading-relaxed text-amber-800">
        <span className="font-semibold uppercase tracking-[0.14em]">
          Simulated donation ·
        </span>{" "}
        No payment is processed. Your contribution will appear on the campaign
        page after confirmation.
      </div>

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
          <span className="text-muted-foreground">Donating as</span>
          <span className="max-w-[55%] truncate text-right font-medium">
            {getDonorLabel(draft, currentUser)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 border-b border-border/45 pb-2">
          <span className="text-muted-foreground">Method</span>
          <span className="font-medium">{paymentModeLabel}</span>
        </div>
        {draft.paymentMode === "wallet" && (
          <>
            <div className="flex items-center justify-between gap-2 border-b border-border/45 pb-2">
              <span className="text-muted-foreground">Network</span>
              <span className="font-medium">{web3Preview.network}</span>
            </div>
            <div className="flex items-center justify-between gap-2 border-b border-border/45 pb-2">
              <span className="text-muted-foreground">Accepted Tokens</span>
              <span className="font-medium">
                {web3Preview.acceptedTokens.join(", ")}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 border-b border-border/45 pb-2">
              <span className="text-muted-foreground">Treasury</span>
              <span className="font-medium">
                {formatCompactIdentifier(web3Preview.treasuryAddress)}
              </span>
            </div>
          </>
        )}
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">Notifications</span>
          <span className="max-w-[55%] truncate text-right font-medium">
            {getNotificationSummary(draft, currentUser)}
          </span>
        </div>
      </div>

      {trimmedMessage && (
        <div className="border border-border/55 bg-background/70 p-4 text-xs">
          <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Your message
          </p>
          <blockquote className="mt-2 border-l-2 border-primary/40 pl-3 text-sm leading-relaxed text-foreground/90">
            “{trimmedMessage}”
          </blockquote>
        </div>
      )}

      {draft.paymentMode === "wallet" && (
        <div className="border border-primary/20 bg-[linear-gradient(140deg,rgba(255,62,62,0.07),rgba(255,140,66,0.09),rgba(255,255,255,0.98))] p-4 text-xs">
          <p className="font-medium text-foreground">
            Wallet route summary{" "}
            <span className="ml-1 rounded-sm bg-primary/12 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
              Simulated
            </span>
          </p>
          <p className="mt-1 leading-relaxed text-muted-foreground">
            In the live product, your donation would settle through the{" "}
            {web3Preview.network} wallet rail and appear in the public proof
            feed alongside the campaign&apos;s fiat anchors.
          </p>
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        Review the details above, then confirm in the footer.
      </p>
    </div>
  );
}
