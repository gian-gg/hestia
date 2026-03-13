"use client";

import { Badge } from "@/components/ui/badge";
import type { ActiveDonation } from "@/constants/campaigns";
import {
  formatCompactIdentifier,
  getCampaignWeb3Preview,
} from "@/constants/web3-preview";
import type { DonationPaymentMode } from "@/types/donation-flow";

type PaymentStepProps = {
  donation: ActiveDonation;
  paymentMode: DonationPaymentMode | null;
  onSelectPaymentMode: (paymentMode: DonationPaymentMode) => void;
};

const PAYMENT_MODE_OPTIONS: ReadonlyArray<{
  value: DonationPaymentMode;
  label: string;
  description: string;
}> = [
  {
    value: "ewallet",
    label: "E-Wallet",
    description: "Fast mobile wallet checkout for GCash or Maya style flows.",
  },
  {
    value: "card",
    label: "Debit or Credit Card",
    description: "Standard card checkout for one-time donations.",
  },
  {
    value: "bank",
    label: "Bank Transfer",
    description: "Manual transfer flow with verification after payment.",
  },
];

export function PaymentStep({
  donation,
  paymentMode,
  onSelectPaymentMode,
}: PaymentStepProps) {
  const web3Preview = getCampaignWeb3Preview(donation.id);
  const supportsWalletDonation = web3Preview.walletDonationEnabled;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <Badge
          variant="outline"
          className="border-primary/25 bg-primary/8 text-primary"
        >
          Standard Checkout
        </Badge>
        {supportsWalletDonation && (
          <>
            <Badge
              variant="outline"
              className="border-primary/25 bg-primary/8 text-primary"
            >
              Wallet Donation
            </Badge>
            <Badge
              variant="outline"
              className="border-emerald-500/25 bg-emerald-500/10 text-emerald-700"
            >
              {web3Preview.network}
            </Badge>
          </>
        )}
      </div>

      <div className="grid gap-2.5">
        {PAYMENT_MODE_OPTIONS.map((option) => {
          const isSelected = paymentMode === option.value;

          return (
            <button
              key={option.value}
              type="button"
              className={`border px-4 py-3 text-left transition-colors ${
                isSelected
                  ? "border-primary/40 bg-primary/12"
                  : "border-border/55 bg-background/70 hover:border-primary/25"
              }`}
              onClick={() => {
                onSelectPaymentMode(option.value);
              }}
            >
              <p className="text-sm font-semibold tracking-[-0.01em]">
                {option.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {option.description}
              </p>
            </button>
          );
        })}

        {supportsWalletDonation && (
          <button
            type="button"
            className={`border px-4 py-3 text-left transition-colors ${
              paymentMode === "wallet"
                ? "border-primary/45 bg-primary/12"
                : "border-primary/20 bg-[linear-gradient(135deg,rgba(255,62,62,0.08),rgba(255,140,66,0.08),rgba(255,255,255,0.96))] hover:border-primary/35"
            }`}
            onClick={() => {
              onSelectPaymentMode("wallet");
            }}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold tracking-[-0.01em]">
                  Wallet Donation
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Contribute with {web3Preview.acceptedTokens.join(", ")} on{" "}
                  {web3Preview.network} and receive an onchain receipt.
                </p>
              </div>
              <Badge className="border-primary/20 bg-primary/12 text-primary">
                {web3Preview.walletRolloutStage === "beta" ? "Beta" : "Live"}
              </Badge>
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              <div className="border border-border/45 bg-background/70 p-2.5">
                <p className="text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                  Network
                </p>
                <p className="mt-1 text-xs font-medium">
                  {web3Preview.network}
                </p>
              </div>
              <div className="border border-border/45 bg-background/70 p-2.5">
                <p className="text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                  Tokens
                </p>
                <p className="mt-1 text-xs font-medium">
                  {web3Preview.acceptedTokens.join(", ")}
                </p>
              </div>
              <div className="border border-border/45 bg-background/70 p-2.5">
                <p className="text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                  Treasury
                </p>
                <p className="mt-1 text-xs font-medium">
                  {formatCompactIdentifier(web3Preview.treasuryAddress)}
                </p>
              </div>
            </div>
          </button>
        )}
      </div>

      {paymentMode === null && (
        <p className="text-xs text-muted-foreground">
          Select a payment mode to continue.
        </p>
      )}

      {supportsWalletDonation && paymentMode !== "wallet" && (
        <div className="border border-border/55 bg-background/70 p-4">
          <p className="text-xs font-medium text-foreground">
            Standard checkout stays the default path.
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
            Wallet donation is available for donors who want a chain-based
            receipt without changing the main flow for everyone else.
          </p>
        </div>
      )}
    </div>
  );
}
