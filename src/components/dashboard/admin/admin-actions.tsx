"use client";

import { useState, useTransition } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon,
  CheckmarkCircle02Icon,
} from "@hugeicons/core-free-icons";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

import {
  approveOrganization,
  rejectOrganization,
} from "@/app/app/admin/actions";

type AdminActionsProps = {
  organizationId: string;
  organizationName: string;
  disabled?: boolean;
  disabledReason?: string;
};

type Mode = "approve" | "reject";

export function AdminActions({
  organizationId,
  organizationName,
  disabled,
  disabledReason,
}: AdminActionsProps) {
  const [mode, setMode] = useState<Mode | null>(null);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleConfirm() {
    if (!mode) return;

    const formData = new FormData();
    formData.append("organizationId", organizationId);

    const action =
      mode === "approve" ? approveOrganization : rejectOrganization;

    startTransition(async () => {
      try {
        await action(formData);
        setMode(null);
      } catch (cause) {
        setError(
          cause instanceof Error
            ? cause.message
            : `Failed to ${mode} organization.`,
        );
      }
    });
  }

  return (
    <div className="flex flex-col gap-3">
      {disabled ? (
        <p className="text-xs text-muted-foreground">
          {disabledReason ??
            'Only organizations with status "pending" can be approved or rejected.'}
        </p>
      ) : null}

      {error ? (
        <p
          role="alert"
          className="border border-destructive/40 bg-destructive/5 px-3 py-2 text-xs text-destructive"
        >
          {error}
        </p>
      ) : null}

      <div className="flex flex-col-reverse items-stretch gap-2 sm:flex-row sm:items-center sm:justify-end">
        <Button
          type="button"
          variant="outline"
          className="gap-2"
          disabled={disabled || isPending}
          onClick={() => {
            setError(null);
            setMode("reject");
          }}
        >
          <HugeiconsIcon icon={Cancel01Icon} size={14} strokeWidth={2.2} />
          Reject
        </Button>
        <Button
          type="button"
          className="gap-2 px-5"
          disabled={disabled || isPending}
          onClick={() => {
            setError(null);
            setMode("approve");
          }}
        >
          <HugeiconsIcon
            icon={CheckmarkCircle02Icon}
            size={14}
            strokeWidth={2}
          />
          Approve
        </Button>
      </div>

      <AlertDialog
        open={mode !== null}
        onOpenChange={(open) => {
          if (!open) setMode(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {mode === "approve"
                ? `Approve ${organizationName}?`
                : `Reject ${organizationName}?`}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {mode === "approve"
                ? "They'll be able to launch live campaigns immediately."
                : "They'll see the rejected state on My Campaigns and can resubmit."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={(event) => {
                event.preventDefault();
                handleConfirm();
              }}
              disabled={isPending}
            >
              {isPending
                ? mode === "approve"
                  ? "Approving…"
                  : "Rejecting…"
                : mode === "approve"
                  ? "Approve"
                  : "Reject"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
