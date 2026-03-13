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

type ReviewStepProps = {
  donation: ActiveDonation;
  draft: DonationFlowDraft;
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
  const web3Preview = getCampaignWeb3Preview(donation.id);
  const amountLabel = draft.amount
    ? `₱${draft.amount.toLocaleString()}`
    : "Not set";
  const paymentModeLabel = draft.paymentMode
    ? DONATION_PAYMENT_MODE_LABELS[draft.paymentMode]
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
          <span className="font-medium">{getNotificationSummary(draft)}</span>
        </div>
      </div>
      {draft.paymentMode === "wallet" && (
        <div className="border border-primary/20 bg-[linear-gradient(140deg,rgba(255,62,62,0.07),rgba(255,140,66,0.09),rgba(255,255,255,0.98))] p-4 text-xs">
          <p className="font-medium text-foreground">Wallet route summary</p>
          <p className="mt-1 leading-relaxed text-muted-foreground">
            Your donation will settle through the {web3Preview.network} wallet
            rail and appear in the public proof feed alongside the campaign
            &apos;s fiat anchors.
          </p>
        </div>
      )}
      <p className="text-xs text-muted-foreground">
        Review the details below, then confirm in the footer.
      </p>
    </div>
  );
}
