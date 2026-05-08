"use client";

import { useMemo, useState } from "react";

import { DonationFlowDialog } from "@/components/campaigns/flow/donation-flow-dialog";
import { MotionPage } from "@/components/motion/primitives";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { AnimatedGradientBackground } from "@/components/visuals/animated-gradient-background";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/landing/footer";
import { DonationHero } from "@/components/campaigns/donation-hero";
import { DonationDetail } from "@/components/campaigns/donation-detail";
import { Button } from "@/components/ui/button";
import type { ActiveDonation } from "@/constants/campaigns";
import {
  INITIAL_DONATION_FLOW_DRAFT,
  isGuestEmailRequired,
  isGuestEmailValid,
  type DonationFlowDraft,
  type DonationFlowStep,
} from "@/types/donation-flow";

type DonationPageClientProps = {
  donation: ActiveDonation;
};

function parseAmountInput(value: string): number | null {
  const normalizedValue = value.trim();

  if (!normalizedValue) {
    return null;
  }

  const parsedValue = Number(normalizedValue);

  if (!Number.isFinite(parsedValue) || parsedValue <= 0) {
    return null;
  }

  return Math.round(parsedValue);
}

export function DonationPageClient({ donation }: DonationPageClientProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const [isDonationDialogOpen, setIsDonationDialogOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState<DonationFlowStep>("auth");
  const [flowDraft, setFlowDraft] = useState<DonationFlowDraft>(
    INITIAL_DONATION_FLOW_DRAFT,
  );
  const [showPreviewNotice, setShowPreviewNotice] = useState(false);

  const guestEmailError = useMemo(() => {
    if (!isGuestEmailRequired(flowDraft)) {
      return null;
    }

    if (!flowDraft.guestEmail.trim()) {
      return "Email is required when guest updates are enabled.";
    }

    if (!isGuestEmailValid(flowDraft.guestEmail)) {
      return "Enter a valid email address.";
    }

    return null;
  }, [flowDraft]);

  return (
    <MotionPage className="relative flex min-h-screen flex-col bg-background text-foreground">
      <AnimatedGradientBackground variant="community" />
      <Navbar />

      <section className="relative z-10 flex-1 px-4 py-8 sm:px-10 sm:py-12">
        <div className="mx-auto max-w-5xl space-y-8">
          <DonationHero
            donation={donation}
            shouldReduceMotion={shouldReduceMotion}
            onDonateNow={() => {
              setShowPreviewNotice(false);
              setIsDonationDialogOpen(true);
            }}
          />
          {showPreviewNotice && (
            <div className="flex flex-wrap items-center justify-between gap-3 border border-emerald-500/30 bg-emerald-500/10 p-3 sm:p-4">
              <div>
                <p className="text-xs font-semibold text-emerald-700">
                  Donation confirmed.
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setShowPreviewNotice(false);
                }}
              >
                Dismiss
              </Button>
            </div>
          )}
          <DonationDetail donation={donation} />
        </div>
      </section>

      <DonationFlowDialog
        open={isDonationDialogOpen}
        onOpenChange={setIsDonationDialogOpen}
        donation={donation}
        currentStep={currentStep}
        draft={flowDraft}
        guestEmailError={guestEmailError}
        onSelectGoogle={() => {
          setFlowDraft((currentDraft) => ({
            ...currentDraft,
            authMode: "google",
            notificationsEnabled: true,
            guestEmail: "",
          }));
        }}
        onSelectGuest={() => {
          setFlowDraft((currentDraft) => ({
            ...currentDraft,
            authMode: "guest",
            notificationsEnabled: false,
            guestEmail: "",
          }));
        }}
        onToggleGuestNotifications={() => {
          setFlowDraft((currentDraft) => {
            const nextNotificationsEnabled = !currentDraft.notificationsEnabled;

            return {
              ...currentDraft,
              notificationsEnabled: nextNotificationsEnabled,
              guestEmail: nextNotificationsEnabled
                ? currentDraft.guestEmail
                : "",
            };
          });
        }}
        onGuestEmailChange={(email) => {
          setFlowDraft((currentDraft) => ({
            ...currentDraft,
            guestEmail: email,
          }));
        }}
        onContinueFromAuth={() => {
          if (!flowDraft.authMode || guestEmailError) {
            return;
          }

          setCurrentStep("amount");
        }}
        onSelectAmount={(amount) => {
          setFlowDraft((currentDraft) => ({
            ...currentDraft,
            amount,
          }));
        }}
        onCustomAmountChange={(value) => {
          const parsedAmount = parseAmountInput(value);

          setFlowDraft((currentDraft) => ({
            ...currentDraft,
            amount: parsedAmount,
          }));
        }}
        onBackFromAmount={() => {
          setCurrentStep("auth");
        }}
        onContinueFromAmount={() => {
          if (!flowDraft.amount || flowDraft.amount <= 0) {
            return;
          }

          setCurrentStep("payment");
        }}
        onSelectPaymentMode={(paymentMode) => {
          setFlowDraft((currentDraft) => ({
            ...currentDraft,
            paymentMode,
          }));
        }}
        onBackFromPayment={() => {
          setCurrentStep("amount");
        }}
        onContinueFromPayment={() => {
          if (!flowDraft.paymentMode) {
            return;
          }

          setCurrentStep("review");
        }}
        onBackFromReview={() => {
          setCurrentStep("payment");
        }}
        onConfirmPreview={() => {
          setShowPreviewNotice(true);
          setIsDonationDialogOpen(false);
          setCurrentStep("auth");
          setFlowDraft({
            ...INITIAL_DONATION_FLOW_DRAFT,
          });
        }}
      />

      <Footer />
    </MotionPage>
  );
}
