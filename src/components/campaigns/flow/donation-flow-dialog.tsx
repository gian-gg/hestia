"use client";

import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { AmountStep } from "@/components/campaigns/flow/amount-step";
import { AuthStep } from "@/components/campaigns/flow/auth-step";
import { PaymentStep } from "@/components/campaigns/flow/payment-step";
import { ReviewStep } from "@/components/campaigns/flow/review-step";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { ActiveDonation } from "@/constants/campaigns";
import {
  DONATION_FLOW_STEP_DESCRIPTIONS,
  DONATION_FLOW_STEP_LABELS,
  DONATION_FLOW_STEPS,
  type DonationFlowDraft,
  type DonationPaymentMode,
  type DonationFlowStep,
} from "@/types/donation-flow";
import { getCampaignWeb3Preview } from "@/constants/web3-preview";

type DialogCurrentUser = {
  id: string;
  name: string;
  email: string;
};

type DonationFlowDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  donation: ActiveDonation;
  currentStep: DonationFlowStep;
  draft: DonationFlowDraft;
  currentUser: DialogCurrentUser | null;
  guestNameError: string | null;
  isGoogleSignInPending: boolean;
  googleSignInError: string | null;
  isSubmittingDonation: boolean;
  submitError: string | null;
  onSelectGoogle: () => void;
  onSignInWithGoogle: () => void;
  onSelectGuest: () => void;
  onGuestNameChange: (name: string) => void;
  onContinueFromAuth: () => void;
  onSelectAmount: (amount: number) => void;
  onCustomAmountChange: (value: string) => void;
  onMessageChange: (value: string) => void;
  onBackFromAmount: () => void;
  onContinueFromAmount: () => void;
  onSelectPaymentMode: (paymentMode: DonationPaymentMode) => void;
  onBackFromPayment: () => void;
  onContinueFromPayment: () => void;
  onBackFromReview: () => void;
  onConfirmDonation: () => void;
};

function getPrimaryActionLabel(currentStep: DonationFlowStep): string {
  if (currentStep === "auth") {
    return "Continue to Amount";
  }

  if (currentStep === "amount") {
    return "Continue to Method";
  }

  if (currentStep === "payment") {
    return "Continue to Review";
  }

  return "Confirm Donation";
}

function StepProgress({
  visibleSteps,
  currentStep,
}: {
  visibleSteps: readonly DonationFlowStep[];
  currentStep: DonationFlowStep;
}) {
  const currentStepIndex = visibleSteps.indexOf(currentStep);
  const columnsClass =
    visibleSteps.length === 4 ? "grid-cols-4" : "grid-cols-3";

  return (
    <ol
      className={`grid ${columnsClass} gap-1.5 text-[10px] uppercase tracking-[0.14em]`}
    >
      {visibleSteps.map((step, index) => {
        const isActive = step === currentStep;
        const isCompleted = index < currentStepIndex;

        return (
          <li
            key={step}
            className={`border px-2 py-1.5 text-center ${
              isActive
                ? "border-primary/35 bg-primary/12 text-primary"
                : isCompleted
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700"
                  : "border-border/45 bg-background/70 text-muted-foreground"
            }`}
          >
            {DONATION_FLOW_STEP_LABELS[step]}
          </li>
        );
      })}
    </ol>
  );
}

function CampaignSnapshot({
  donation,
  raisedPercent,
  compact = false,
}: {
  donation: ActiveDonation;
  raisedPercent: number;
  compact?: boolean;
}) {
  return (
    <div
      className={`border border-border/50 bg-background/70 ${
        compact ? "p-3" : "p-4"
      }`}
    >
      <p className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
        Campaign Snapshot
      </p>
      <div className="mt-3 space-y-2">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="font-semibold text-foreground">
            PHP {donation.raisedAmount.toLocaleString()}
          </span>
          <span className="text-xs text-muted-foreground">
            of PHP {donation.targetAmount.toLocaleString()}
          </span>
        </div>
        <div className="h-2 overflow-hidden bg-border/60">
          <div
            className="h-full bg-gradient-to-r from-primary/75 via-[#ff8c42] to-[#ff6b9d]"
            style={{ width: `${String(raisedPercent)}%` }}
          />
        </div>
      </div>

      <div className={`mt-4 grid grid-cols-3 ${compact ? "gap-1" : "gap-1.5"}`}>
        <div className="border border-border/45 bg-background/70 p-2.5 text-center">
          <p className="text-[9px] tracking-[0.14em] uppercase text-muted-foreground">
            Donors
          </p>
          <p className="mt-1 text-sm font-semibold">
            {donation.donorCount.toLocaleString()}
          </p>
        </div>
        <div className="border border-border/45 bg-background/70 p-2.5 text-center">
          <p className="text-[9px] tracking-[0.14em] uppercase text-muted-foreground">
            Status
          </p>
          <p className="mt-1 text-sm font-semibold capitalize">
            {donation.status}
          </p>
        </div>
        <div className="border border-border/45 bg-background/70 p-2.5 text-center">
          <p className="text-[9px] tracking-[0.14em] uppercase text-muted-foreground">
            Days Left
          </p>
          <p className="mt-1 text-sm font-semibold">
            {donation.status === "completed" ? "0" : donation.daysLeft}
          </p>
        </div>
      </div>
    </div>
  );
}

export function DonationFlowDialog({
  open,
  onOpenChange,
  donation,
  currentStep,
  draft,
  currentUser,
  guestNameError,
  isGoogleSignInPending,
  googleSignInError,
  isSubmittingDonation,
  submitError,
  onSelectGoogle,
  onSignInWithGoogle,
  onSelectGuest,
  onGuestNameChange,
  onContinueFromAuth,
  onSelectAmount,
  onCustomAmountChange,
  onMessageChange,
  onBackFromAmount,
  onContinueFromAmount,
  onSelectPaymentMode,
  onBackFromPayment,
  onContinueFromPayment,
  onBackFromReview,
  onConfirmDonation,
}: DonationFlowDialogProps) {
  const web3Preview = getCampaignWeb3Preview(donation.id);
  const raisedPercent = Math.min(
    (donation.raisedAmount / donation.targetAmount) * 100,
    100,
  );
  const visibleSteps = DONATION_FLOW_STEPS;
  const canContinueFromAuth =
    !isGoogleSignInPending &&
    ((draft.authMode === "google" && currentUser !== null) ||
      (draft.authMode === "guest" && !guestNameError));
  const canContinueFromAmount = draft.amount !== null && draft.amount > 0;
  const canContinueFromPayment = draft.paymentMode !== null;
  const primaryActionLabel =
    currentStep === "review" && isSubmittingDonation
      ? "Confirming…"
      : getPrimaryActionLabel(currentStep);

  function handleBack(): void {
    if (currentStep === "amount") {
      onBackFromAmount();
      return;
    }

    if (currentStep === "payment") {
      onBackFromPayment();
      return;
    }

    if (currentStep === "review") {
      onBackFromReview();
    }
  }

  function handlePrimaryAction(): void {
    if (currentStep === "auth") {
      onContinueFromAuth();
      return;
    }

    if (currentStep === "amount") {
      onContinueFromAmount();
      return;
    }

    if (currentStep === "payment") {
      onContinueFromPayment();
      return;
    }

    onConfirmDonation();
  }

  function isPrimaryActionDisabled(): boolean {
    if (currentStep === "auth") {
      return !canContinueFromAuth;
    }

    if (currentStep === "amount") {
      return !canContinueFromAmount;
    }

    if (currentStep === "payment") {
      return !canContinueFromPayment;
    }

    return isSubmittingDonation;
  }

  const isBackDisabled = currentStep === "auth" || isSubmittingDonation;

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent
        size="wide"
        className="w-[min(96vw,72rem)] overflow-hidden p-0"
      >
        <div className="grid h-[min(88vh,44rem)] overflow-hidden lg:grid-cols-[minmax(20rem,24rem)_minmax(0,1fr)]">
          <aside className="hidden overflow-y-auto border-r border-border/60 bg-[linear-gradient(180deg,rgba(255,140,66,0.1),rgba(255,62,62,0.04)_48%,transparent)] p-6 lg:block">
            <p className="text-[10px] tracking-[0.18em] uppercase text-primary/80">
              Donation Flow
            </p>
            <p className="mt-2 text-xl leading-tight font-semibold tracking-[-0.02em]">
              {donation.title}
            </p>
            <p className="mt-2 max-w-[34ch] text-xs leading-relaxed text-muted-foreground">
              Complete your donation in a few short steps. This prototype
              simulates the donation — no real payment is processed.
            </p>

            <div className="mt-5">
              <CampaignSnapshot
                donation={donation}
                raisedPercent={raisedPercent}
              />
            </div>

            {currentUser && (
              <div className="mt-5 border border-emerald-500/25 bg-emerald-500/8 p-4">
                <p className="text-[10px] tracking-[0.14em] uppercase text-emerald-700/80">
                  Signed in
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {currentUser.name}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {currentUser.email}
                </p>
              </div>
            )}

            {web3Preview.walletDonationEnabled && (
              <div className="mt-5 border border-primary/20 bg-[linear-gradient(145deg,rgba(255,62,62,0.08),rgba(255,140,66,0.08),rgba(255,255,255,0.96))] p-4">
                <p className="text-[10px] tracking-[0.14em] uppercase text-primary/80">
                  Wallet Available
                </p>
                <p className="mt-2 text-xs font-medium text-foreground">
                  {web3Preview.network} wallet donations are tagged for this
                  campaign.
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                  In the live product, wallet donors would use{" "}
                  {web3Preview.acceptedTokens.join(", ")} and receive an onchain
                  receipt.
                </p>
              </div>
            )}
          </aside>

          <div className="flex min-h-0 flex-col bg-background/95">
            <div className="flex items-start justify-between gap-4 border-b border-border/60 p-5 sm:p-6">
              <div className="min-w-0">
                <p className="text-[10px] tracking-[0.16em] uppercase text-muted-foreground">
                  Step {visibleSteps.indexOf(currentStep) + 1} of{" "}
                  {visibleSteps.length}
                </p>
                <AlertDialogTitle className="mt-1 text-lg font-semibold tracking-[-0.02em] sm:text-xl">
                  {donation.title}
                </AlertDialogTitle>
                <h3 className="mt-3 text-base font-semibold tracking-[-0.02em] sm:text-lg">
                  {DONATION_FLOW_STEP_LABELS[currentStep]}
                </h3>
                <AlertDialogDescription className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {DONATION_FLOW_STEP_DESCRIPTIONS[currentStep]}
                </AlertDialogDescription>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => {
                  onOpenChange(false);
                }}
                aria-label="Close donation flow"
              >
                <HugeiconsIcon icon={Cancel01Icon} />
              </Button>
            </div>

            <div className="border-b border-border/60 px-5 py-4 sm:px-6">
              <StepProgress
                visibleSteps={visibleSteps}
                currentStep={currentStep}
              />
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
              {currentStep === "auth" && (
                <AuthStep
                  draft={draft}
                  currentUser={currentUser}
                  guestNameError={guestNameError}
                  isGoogleSignInPending={isGoogleSignInPending}
                  googleSignInError={googleSignInError}
                  onSelectGoogle={onSelectGoogle}
                  onSignInWithGoogle={onSignInWithGoogle}
                  onSelectGuest={onSelectGuest}
                  onGuestNameChange={onGuestNameChange}
                />
              )}

              {currentStep === "amount" && (
                <AmountStep
                  amount={draft.amount}
                  message={draft.message}
                  onSelectAmount={onSelectAmount}
                  onCustomAmountChange={onCustomAmountChange}
                  onMessageChange={onMessageChange}
                />
              )}

              {currentStep === "payment" && (
                <PaymentStep
                  donation={donation}
                  paymentMode={draft.paymentMode}
                  onSelectPaymentMode={onSelectPaymentMode}
                />
              )}

              {currentStep === "review" && (
                <ReviewStep
                  donation={donation}
                  draft={draft}
                  currentUser={currentUser}
                  submitError={submitError}
                />
              )}
            </div>

            <div className="sticky bottom-0 border-t border-border/60 bg-background/98 px-5 py-4 backdrop-blur-sm sm:px-6">
              <div className="flex items-center justify-between gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleBack}
                  disabled={isBackDisabled}
                >
                  Back
                </Button>
                <Button
                  type="button"
                  onClick={handlePrimaryAction}
                  disabled={isPrimaryActionDisabled()}
                >
                  {primaryActionLabel}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
