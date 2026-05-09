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

export const DONATION_MESSAGE_MAX_LENGTH = 280;
export const DONATION_GUEST_NAME_MAX_LENGTH = 60;

export type DonationFlowDraft = {
  authMode: DonationAuthMode | null;
  guestName: string;
  amount: number | null;
  paymentMode: DonationPaymentMode | null;
  message: string;
};

export const INITIAL_DONATION_FLOW_DRAFT: DonationFlowDraft = {
  authMode: null,
  guestName: "",
  amount: null,
  paymentMode: null,
  message: "",
};

export const DONATION_FLOW_STEP_LABELS: Record<DonationFlowStep, string> = {
  auth: "Access",
  amount: "Amount",
  payment: "Method",
  review: "Review",
};

export const DONATION_FLOW_STEP_DESCRIPTIONS: Record<DonationFlowStep, string> =
  {
    auth: "Tell us how you'd like to be credited for this donation.",
    amount: "Pick an amount that you want to contribute.",
    payment:
      "Tag this donation with a method. No real payment is processed in this demo.",
    review: "Review everything before final confirmation.",
  };

export function isDonationFlowStep(value: string): value is DonationFlowStep {
  return DONATION_FLOW_STEPS.includes(value as DonationFlowStep);
}

export function isGuestNameValid(name: string): boolean {
  const trimmed = name.trim();
  return trimmed.length > 0 && trimmed.length <= DONATION_GUEST_NAME_MAX_LENGTH;
}

export function getNextDonationFlowStep(
  currentStep: DonationFlowStep,
): DonationFlowStep | null {
  const currentIndex = DONATION_FLOW_STEPS.indexOf(currentStep);
  const nextStep = DONATION_FLOW_STEPS[currentIndex + 1];
  return nextStep ?? null;
}
