"use client";

import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { DONATION_PAYMENT_MODE_LABELS } from "@/types/donation-flow";

import type { DonationReceipt } from "@/components/campaigns/flow/donation-success-card";

type DonationSuccessDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  receipt: DonationReceipt | null;
  onDonateAgain: () => void;
};

export function DonationSuccessDialog({
  open,
  onOpenChange,
  receipt,
  onDonateAgain,
}: DonationSuccessDialogProps) {
  if (!receipt) {
    return null;
  }

  const trimmedMessage = receipt.message.trim();

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent
        size="lg"
        className="w-[min(94vw,32rem)] overflow-hidden p-0"
      >
        <div className="bg-[linear-gradient(160deg,rgba(16,185,129,0.12),rgba(16,185,129,0.02)_55%,transparent)] px-6 pt-7 pb-6 sm:px-8 sm:pt-9 sm:pb-7">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} className="h-6 w-6" />
            </span>
            <Badge
              variant="outline"
              className="border-emerald-500/30 bg-emerald-500/10 text-emerald-700"
            >
              Demo
            </Badge>
          </div>
          <p className="mt-5 text-[10px] tracking-[0.18em] uppercase text-emerald-700/80">
            Donation Confirmed
          </p>
          <AlertDialogTitle className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
            Thank you, {receipt.donorName}.
          </AlertDialogTitle>
          <AlertDialogDescription className="mt-2 text-sm text-muted-foreground">
            Receipt {receipt.receiptId} · simulated transaction
          </AlertDialogDescription>
        </div>

        <div className="space-y-4 border-t border-border/50 bg-background/95 px-6 py-5 sm:px-8 sm:py-6">
          <div className="grid gap-2 sm:grid-cols-3">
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

          {trimmedMessage && (
            <blockquote className="border-l-2 border-emerald-500/40 bg-background/60 px-4 py-2 text-sm leading-relaxed text-foreground/90">
              “{trimmedMessage}”
            </blockquote>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
            <Button type="button" onClick={onDonateAgain}>
              Donate again
            </Button>
          </div>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
