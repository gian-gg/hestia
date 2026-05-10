"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { submitDonation } from "@/app/campaigns/[id]/actions";
import { authClient } from "@/lib/auth-client";
import { fireCelebrationConfetti } from "@/lib/confetti";
import { DonationFlowDialog } from "@/components/campaigns/flow/donation-flow-dialog";
import type { DonationReceipt } from "@/components/campaigns/flow/donation-success-card";
import { DonationSuccessDialog } from "@/components/campaigns/flow/donation-success-dialog";
import { MotionPage } from "@/components/motion/primitives";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { AnimatedGradientBackground } from "@/components/visuals/animated-gradient-background";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/landing/footer";
import { DonationHero } from "@/components/campaigns/donation-hero";
import { DonationDetail } from "@/components/campaigns/donation-detail";
import type { ActiveDonation } from "@/constants/campaigns";
import {
  INITIAL_DONATION_FLOW_DRAFT,
  isGuestNameValid,
  type DonationFlowDraft,
  type DonationFlowStep,
  type DonationPaymentMode,
} from "@/types/donation-flow";

type DonationPageCurrentUser = {
  id: string;
  name: string;
  email: string;
};

type DonationPageClientProps = {
  donation: ActiveDonation;
  currentUser: DonationPageCurrentUser | null;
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

function generateReceiptId(): string {
  const random =
    typeof crypto !== "undefined" && "getRandomValues" in crypto
      ? crypto.getRandomValues(new Uint8Array(4))
      : new Uint8Array([
          Math.floor(Math.random() * 256),
          Math.floor(Math.random() * 256),
          Math.floor(Math.random() * 256),
          Math.floor(Math.random() * 256),
        ]);

  const hex = Array.from(random)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();

  return `HST-${hex}`;
}

function buildInitialDraft(): DonationFlowDraft {
  return { ...INITIAL_DONATION_FLOW_DRAFT };
}

export function DonationPageClient({
  donation,
  currentUser,
}: DonationPageClientProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const router = useRouter();
  const initialStep: DonationFlowStep = "auth";
  const [isDonationDialogOpen, setIsDonationDialogOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState<DonationFlowStep>(initialStep);
  const [flowDraft, setFlowDraft] = useState<DonationFlowDraft>(() =>
    buildInitialDraft(),
  );
  const [successReceipt, setSuccessReceipt] = useState<DonationReceipt | null>(
    null,
  );
  const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false);
  const [isGoogleSignInPending, setIsGoogleSignInPending] = useState(false);
  const [googleSignInError, setGoogleSignInError] = useState<string | null>(
    null,
  );
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmittingDonation, startSubmitTransition] = useTransition();

  useEffect(() => {
    if (donation.status !== "completed") return;
    if (shouldReduceMotion) return;
    if (typeof window === "undefined") return;

    const sessionKey = `hestia:celebrated:${donation.id}`;
    try {
      if (window.sessionStorage.getItem(sessionKey)) return;
      window.sessionStorage.setItem(sessionKey, "1");
    } catch {
      // sessionStorage may be unavailable (private mode, SSR replay) — fall through
    }

    const timer = window.setTimeout(() => {
      fireCelebrationConfetti();
    }, 350);

    return () => {
      window.clearTimeout(timer);
    };
  }, [donation.id, donation.status, shouldReduceMotion]);

  const guestNameError = useMemo(() => {
    if (currentUser || flowDraft.authMode !== "guest") {
      return null;
    }

    if (!flowDraft.guestName.trim()) {
      return "Enter your name to continue.";
    }

    if (!isGuestNameValid(flowDraft.guestName)) {
      return "Name must be 60 characters or fewer.";
    }

    return null;
  }, [currentUser, flowDraft.authMode, flowDraft.guestName]);

  function resetFlow(): void {
    setCurrentStep(initialStep);
    setFlowDraft(buildInitialDraft());
  }

  function handleOpenDialog(): void {
    setIsSuccessDialogOpen(false);
    setSuccessReceipt(null);
    setSubmitError(null);
    resetFlow();
    setIsDonationDialogOpen(true);
  }

  function handleConfirmDonation(): void {
    if (!flowDraft.amount || !flowDraft.paymentMode) {
      return;
    }

    const amount = flowDraft.amount;
    const paymentMode = flowDraft.paymentMode;
    const message = flowDraft.message;
    const guestName = flowDraft.guestName;
    const donorName =
      flowDraft.authMode === "google" && currentUser
        ? currentUser.name
        : guestName.trim() || "Friend";

    setSubmitError(null);

    startSubmitTransition(async () => {
      const result = await submitDonation({
        campaignId: donation.id,
        amount,
        paymentMode,
        message,
        guestName,
        asGuest: flowDraft.authMode === "guest",
      });

      if (!result.success) {
        setSubmitError(result.error);
        return;
      }

      const receipt: DonationReceipt = {
        receiptId: generateReceiptId(),
        donorName,
        campaignTitle: donation.title,
        amount,
        paymentMode,
        message,
      };

      setSuccessReceipt(receipt);
      setIsDonationDialogOpen(false);
      setIsSuccessDialogOpen(true);
      resetFlow();
      router.refresh();

      if (!shouldReduceMotion) {
        fireCelebrationConfetti();
      }
    });
  }

  function updateDraft(patch: Partial<DonationFlowDraft>): void {
    setFlowDraft((current) => ({ ...current, ...patch }));
  }

  async function handleSignInWithGoogle(): Promise<void> {
    if (isGoogleSignInPending) {
      return;
    }

    setGoogleSignInError(null);
    setIsGoogleSignInPending(true);
    updateDraft({ authMode: "google" });

    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: `/campaigns/${donation.id}`,
      });
    } catch {
      setIsGoogleSignInPending(false);
      setGoogleSignInError("Could not start Google sign-in. Try again.");
      updateDraft({ authMode: null });
    }
  }

  return (
    <MotionPage className="relative flex min-h-screen flex-col bg-background text-foreground">
      <AnimatedGradientBackground variant="community" />
      <Navbar />

      <section className="relative z-10 flex-1 px-4 py-8 sm:px-10 sm:py-12">
        <div className="mx-auto max-w-5xl space-y-8">
          <DonationHero
            donation={donation}
            shouldReduceMotion={shouldReduceMotion}
            onDonateNow={handleOpenDialog}
          />
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            {donation.status === "completed"
              ? "This campaign is closed. Donations on this prototype are simulated."
              : "Donations on this prototype are simulated."}
          </p>
          <DonationDetail donation={donation} />
        </div>
      </section>

      <DonationFlowDialog
        open={isDonationDialogOpen}
        onOpenChange={setIsDonationDialogOpen}
        donation={donation}
        currentStep={currentStep}
        draft={flowDraft}
        currentUser={currentUser}
        guestNameError={guestNameError}
        isGoogleSignInPending={isGoogleSignInPending}
        googleSignInError={googleSignInError}
        isSubmittingDonation={isSubmittingDonation}
        submitError={submitError}
        onSelectGoogle={() => {
          updateDraft({ authMode: "google" });
        }}
        onSignInWithGoogle={() => {
          void handleSignInWithGoogle();
        }}
        onSelectGuest={() => {
          updateDraft({ authMode: "guest" });
        }}
        onGuestNameChange={(name) => {
          updateDraft({ guestName: name });
        }}
        onContinueFromAuth={() => {
          const isGoogleReady =
            flowDraft.authMode === "google" && currentUser !== null;
          const isGuestReady =
            flowDraft.authMode === "guest" && !guestNameError;

          if (!isGoogleReady && !isGuestReady) {
            return;
          }

          setCurrentStep("amount");
        }}
        onSelectAmount={(amount) => {
          updateDraft({ amount });
        }}
        onCustomAmountChange={(value) => {
          updateDraft({ amount: parseAmountInput(value) });
        }}
        onMessageChange={(value) => {
          updateDraft({ message: value });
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
        onSelectPaymentMode={(paymentMode: DonationPaymentMode) => {
          updateDraft({ paymentMode });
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
        onConfirmDonation={handleConfirmDonation}
      />

      <DonationSuccessDialog
        open={isSuccessDialogOpen}
        onOpenChange={setIsSuccessDialogOpen}
        receipt={successReceipt}
        onDonateAgain={handleOpenDialog}
      />

      <Footer />
    </MotionPage>
  );
}
