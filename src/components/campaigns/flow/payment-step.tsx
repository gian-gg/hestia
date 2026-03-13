"use client";

import type { DonationPaymentMode } from "@/types/donation-flow";

type PaymentStepProps = {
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
  paymentMode,
  onSelectPaymentMode,
}: PaymentStepProps) {
  return (
    <div className="space-y-5">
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
      </div>

      {paymentMode === null && (
        <p className="text-xs text-muted-foreground">
          Select a payment mode to continue.
        </p>
      )}
    </div>
  );
}
