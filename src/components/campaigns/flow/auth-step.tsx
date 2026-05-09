"use client";

import { GoogleLogo } from "@/components/auth/google-logo";
import { Input } from "@/components/ui/input";
import {
  DONATION_GUEST_NAME_MAX_LENGTH,
  type DonationFlowDraft,
} from "@/types/donation-flow";

type AuthStepCurrentUser = {
  name: string;
  email: string;
};

type AuthStepProps = {
  draft: DonationFlowDraft;
  currentUser: AuthStepCurrentUser | null;
  guestNameError: string | null;
  isGoogleSignInPending: boolean;
  googleSignInError: string | null;
  onSelectGoogle: () => void;
  onSignInWithGoogle: () => void;
  onSelectGuest: () => void;
  onGuestNameChange: (name: string) => void;
};

export function AuthStep({
  draft,
  currentUser,
  guestNameError,
  isGoogleSignInPending,
  googleSignInError,
  onSelectGoogle,
  onSignInWithGoogle,
  onSelectGuest,
  onGuestNameChange,
}: AuthStepProps) {
  const isGuest = draft.authMode === "guest";
  const isGoogle = draft.authMode === "google";
  const handleGoogleClick = currentUser ? onSelectGoogle : onSignInWithGoogle;
  const googleTitle = currentUser
    ? `Continue as ${currentUser.name}`
    : isGoogleSignInPending
      ? "Redirecting…"
      : "Continue with Google";
  const googleSubtitle = currentUser
    ? currentUser.email
    : "Track your donations.";

  return (
    <div className="space-y-5">
      <div className="grid gap-2.5 sm:grid-cols-2">
        <button
          type="button"
          disabled={isGoogleSignInPending}
          className={`border p-4 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-70 ${
            isGoogle
              ? "border-primary/40 bg-primary/12"
              : "border-border/55 bg-background/70 hover:border-primary/25"
          }`}
          onClick={handleGoogleClick}
        >
          <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-[-0.01em]">
            <GoogleLogo className="h-4 w-4" />
            {googleTitle}
          </p>
          <p className="mt-1.5 truncate text-xs text-muted-foreground">
            {googleSubtitle}
          </p>
        </button>

        <button
          type="button"
          className={`border p-4 text-left transition-colors ${
            isGuest
              ? "border-primary/40 bg-primary/12"
              : "border-border/55 bg-background/70 hover:border-primary/25"
          }`}
          onClick={onSelectGuest}
        >
          <p className="text-sm font-semibold tracking-[-0.01em]">
            Continue as guest
          </p>
          <p className="mt-1.5 text-xs text-muted-foreground">
            Donate without signing in.
          </p>
        </button>
      </div>

      {googleSignInError && (
        <p role="alert" className="text-destructive text-[11px]">
          {googleSignInError}
        </p>
      )}

      {isGuest && (
        <div className="space-y-3 border border-border/55 bg-background/70 p-4">
          <div className="space-y-2">
            <label
              htmlFor="guest-name"
              className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground"
            >
              Your name
            </label>
            <Input
              id="guest-name"
              type="text"
              value={draft.guestName}
              maxLength={DONATION_GUEST_NAME_MAX_LENGTH}
              onChange={(event) => onGuestNameChange(event.target.value)}
              placeholder="How should we credit you?"
              aria-invalid={guestNameError ? true : undefined}
            />
            {guestNameError && (
              <p className="text-destructive text-[11px]">{guestNameError}</p>
            )}
          </div>
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            Want campaign updates? Sign in with Google instead.
          </p>
        </div>
      )}
    </div>
  );
}
