"use client";

import { GoogleLogo } from "@/components/auth/google-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { DonationFlowDraft } from "@/types/donation-flow";

type AuthStepProps = {
  draft: DonationFlowDraft;
  guestEmailError: string | null;
  onSelectGoogle: () => void;
  onSelectGuest: () => void;
  onToggleGuestNotifications: () => void;
  onGuestEmailChange: (email: string) => void;
};

export function AuthStep({
  draft,
  guestEmailError,
  onSelectGoogle,
  onSelectGuest,
  onToggleGuestNotifications,
  onGuestEmailChange,
}: AuthStepProps) {
  const hasGuestNotifications =
    draft.authMode === "guest" && draft.notificationsEnabled;

  return (
    <div className="space-y-5">
      <div className="grid gap-2.5 sm:grid-cols-2">
        <button
          type="button"
          className={`border p-4 text-left transition-colors ${
            draft.authMode === "google"
              ? "border-primary/40 bg-primary/12"
              : "border-border/55 bg-background/70 hover:border-primary/25"
          }`}
          // TODO(auth): unify with real session when donation persistence lands
          onClick={onSelectGoogle}
        >
          <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-[-0.01em]">
            <GoogleLogo className="h-4 w-4" />
            Continue with Google
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Track donations and updates.
          </p>
        </button>

        <button
          type="button"
          className={`border p-4 text-left transition-colors ${
            draft.authMode === "guest"
              ? "border-primary/40 bg-primary/12"
              : "border-border/55 bg-background/70 hover:border-primary/25"
          }`}
          onClick={onSelectGuest}
        >
          <p className="text-sm font-semibold tracking-[-0.01em]">
            Continue as guest
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Donate without signing in.
          </p>
        </button>
      </div>

      {draft.authMode === "google" && (
        <div className="border border-emerald-500/30 bg-emerald-500/10 p-4">
          <p className="text-xs font-medium text-emerald-700">
            Google connected
          </p>
          <p className="mt-1 text-[11px] text-emerald-700/90">
            Notifications are enabled by default for this account path.
          </p>
        </div>
      )}

      {draft.authMode === "guest" && (
        <div className="space-y-3 border border-border/55 bg-background/70 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium">Get campaign updates</p>
              <p className="text-[11px] text-muted-foreground">
                Optional for guests.
              </p>
            </div>
            <Button
              type="button"
              size="sm"
              variant={draft.notificationsEnabled ? "default" : "outline"}
              aria-pressed={draft.notificationsEnabled}
              onClick={onToggleGuestNotifications}
            >
              {draft.notificationsEnabled ? "Enabled" : "Disabled"}
            </Button>
          </div>

          {hasGuestNotifications && (
            <div className="space-y-2">
              <label
                htmlFor="guest-email"
                className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground"
              >
                Notification Email
              </label>
              <Input
                id="guest-email"
                type="email"
                value={draft.guestEmail}
                onChange={(event) => onGuestEmailChange(event.target.value)}
                placeholder="you@example.com"
                aria-invalid={guestEmailError ? true : undefined}
              />
              {guestEmailError && (
                <p className="text-destructive text-[11px]">
                  {guestEmailError}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
