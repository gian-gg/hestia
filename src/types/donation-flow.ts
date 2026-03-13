export const DONATION_FLOW_STEPS = [
  "auth",
  "amount",
  "payment",
  "review",
] as const;

export type DonationFlowStep = (typeof DONATION_FLOW_STEPS)[number];

export type DonationAuthMode = "google" | "guest";
export type DonationPaymentMode = "ewallet" | "card" | "bank" | "wallet";

export const DONATION_PAYMENT_MODE_LABELS: Record<DonationPaymentMode, string> =
  {
    ewallet: "E-Wallet",
    card: "Debit or Credit Card",
    bank: "Bank Transfer",
    wallet: "Wallet Donation",
  };

export type DonationFlowDraft = {
  authMode: DonationAuthMode | null;
  notificationsEnabled: boolean;
  guestEmail: string;
  amount: number | null;
  paymentMode: DonationPaymentMode | null;
};

export const INITIAL_DONATION_FLOW_DRAFT: DonationFlowDraft = {
  authMode: null,
  notificationsEnabled: false,
  guestEmail: "",
  amount: null,
  paymentMode: null,
};

export const DONATION_FLOW_STEP_LABELS: Record<DonationFlowStep, string> = {
  auth: "Access",
  amount: "Amount",
  payment: "Payment",
  review: "Review",
};

export const DONATION_FLOW_STEP_DESCRIPTIONS: Record<DonationFlowStep, string> =
  {
    auth: "Choose how you want to proceed with this donation.",
    amount: "Pick an amount that you want to contribute.",
    payment:
      "Choose a standard checkout method or wallet payment if available.",
    review: "Review everything before final confirmation.",
  };

export function isDonationFlowStep(value: string): value is DonationFlowStep {
  return DONATION_FLOW_STEPS.includes(value as DonationFlowStep);
}

export function isGuestEmailRequired(draft: DonationFlowDraft): boolean {
  return draft.authMode === "guest" && draft.notificationsEnabled;
}

export function isGuestEmailValid(email: string): boolean {
  const trimmedEmail = email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(trimmedEmail);
}

export function getNextDonationFlowStep(
  currentStep: DonationFlowStep,
): DonationFlowStep | null {
  const currentIndex = DONATION_FLOW_STEPS.indexOf(currentStep);
  const nextStep = DONATION_FLOW_STEPS[currentIndex + 1];
  return nextStep ?? null;
}
