"use client";

import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DONATION_PAYMENT_MODE_LABELS,
  type DonationPaymentMode,
} from "@/types/donation-flow";

export type DonationReceipt = {
  receiptId: string;
  donorName: string;
  campaignTitle: string;
  amount: number;
  paymentMode: DonationPaymentMode;
  message: string;
};

type DonationSuccessCardProps = {
  receipt: DonationReceipt;
  onDonateAgain: () => void;
  onDismiss: () => void;
};

export function DonationSuccessCard({
  receipt,
  onDonateAgain,
  onDismiss,
}: DonationSuccessCardProps) {
  return (
    <div className="border border-emerald-500/30 bg-[linear-gradient(140deg,rgba(16,185,129,0.08),rgba(16,185,129,0.03)_60%,transparent)] p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center bg-emerald-500/15 text-emerald-700">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] tracking-[0.18em] uppercase text-emerald-700/80">
              Donation Confirmed
            </p>
            <p className="mt-1 text-lg font-semibold tracking-[-0.02em] text-foreground sm:text-xl">
              Thank you, {receipt.donorName}.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Receipt {receipt.receiptId} · simulated transaction
            </p>
          </div>
        </div>
        <Badge
          variant="outline"
          className="border-emerald-500/30 bg-emerald-500/10 text-emerald-700"
        >
          Demo
        </Badge>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="border border-border/50 bg-background/80 p-3">
          <p className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
            Amount
          </p>
          <p className="mt-1 text-base font-semibold tracking-[-0.01em]">
            ₱{receipt.amount.toLocaleString()}
          </p>
        </div>
        <div className="border border-border/50 bg-background/80 p-3">
          <p className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
            Campaign
          </p>
          <p
            className="mt-1 truncate text-sm font-medium"
            title={receipt.campaignTitle}
          >
            {receipt.campaignTitle}
          </p>
        </div>
        <div className="border border-border/50 bg-background/80 p-3">
          <p className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
            Method
          </p>
          <p className="mt-1 text-sm font-medium">
            {DONATION_PAYMENT_MODE_LABELS[receipt.paymentMode]}
          </p>
        </div>
      </div>

      {receipt.message.trim() && (
        <blockquote className="mt-4 border-l-2 border-emerald-500/40 bg-background/60 px-4 py-2 text-sm leading-relaxed text-foreground/90">
          “{receipt.message.trim()}”
        </blockquote>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" onClick={onDonateAgain}>
          Donate again
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={onDismiss}>
          Dismiss
        </Button>
      </div>
    </div>
  );
}
