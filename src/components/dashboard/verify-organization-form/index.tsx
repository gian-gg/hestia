"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition, type FormEvent } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  ArrowLeft02Icon,
  SecurityCheckIcon,
  ShieldUserIcon,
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
import { Card } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

import type { Organization } from "@/lib/organizations";

import { submitOrganizationVerification } from "@/app/app/verify-organization/actions";

import { DocumentField } from "./document-field";
import { newDocument, type DocumentItem } from "./types";

const NOTES_MAX = 1000;

type VerifyOrganizationFormProps = {
  organization: Organization;
};

export function VerifyOrganizationForm({
  organization,
}: VerifyOrganizationFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const [secDtiCert, setSecDtiCert] = useState<DocumentItem | null>(null);
  const [birCert, setBirCert] = useState<DocumentItem | null>(null);
  const [repId, setRepId] = useState<DocumentItem | null>(null);
  const [notes, setNotes] = useState("");
  const [skipForNow, setSkipForNow] = useState(false);

  const isResubmission = organization.verificationStatus === "rejected";
  const hasAllDocs = Boolean(secDtiCert && birCert && repId);
  const canSubmit = skipForNow || hasAllDocs;

  useEffect(() => {
    return () => {
      if (secDtiCert) URL.revokeObjectURL(secDtiCert.url);
      if (birCert) URL.revokeObjectURL(birCert.url);
      if (repId) URL.revokeObjectURL(repId.url);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleDocChange(
    setter: (value: DocumentItem | null) => void,
    current: DocumentItem | null,
    file: File,
  ) {
    if (current) URL.revokeObjectURL(current.url);
    setter(newDocument(file));
  }

  function handleDocClear(
    setter: (value: DocumentItem | null) => void,
    current: DocumentItem | null,
  ) {
    if (current) URL.revokeObjectURL(current.url);
    setter(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!skipForNow) {
      if (!secDtiCert) {
        setSubmitError("SEC or DTI certificate is required.");
        return;
      }
      if (!birCert) {
        setSubmitError("BIR certificate is required.");
        return;
      }
      if (!repId) {
        setSubmitError("Authorized representative ID is required.");
        return;
      }
    }

    setSubmitError(null);
    setConfirmOpen(true);
  }

  function handleConfirm() {
    if (!skipForNow && (!secDtiCert || !birCert || !repId)) return;

    setConfirmOpen(false);
    startTransition(async () => {
      try {
        // TODO(follow-up): also upload docs to supabase storage and persist
        // organization_document rows. For now we just flip the status.
        await submitOrganizationVerification();
        router.push("/app/my-campaigns");
      } catch (error) {
        setSubmitError(
          error instanceof Error
            ? error.message
            : "Failed to submit for verification.",
        );
      }
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="-ml-2 gap-1.5 text-muted-foreground hover:text-foreground"
        >
          <Link href="/app/my-campaigns">
            <HugeiconsIcon icon={ArrowLeft02Icon} size={14} strokeWidth={2.2} />
            Back to My Campaigns
          </Link>
        </Button>
      </div>

      {/* ── Org context strip ─────────────────────────────────────────── */}
      <Card
        className={
          isResubmission
            ? "mb-5 flex flex-row items-center gap-4 border-rose-500/30 bg-rose-500/[0.03] p-4 sm:p-5"
            : "mb-5 flex flex-row items-center gap-4 p-4 sm:p-5"
        }
      >
        <div className="ring-foreground/10 flex size-12 shrink-0 items-center justify-center overflow-hidden border border-border/60 bg-background ring-1 sm:size-14">
          {organization.iconUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={organization.iconUrl}
              alt={`${organization.name} icon`}
              className="h-full w-full object-cover"
            />
          ) : (
            <HugeiconsIcon
              icon={ShieldUserIcon}
              size={22}
              strokeWidth={1.6}
              className="text-muted-foreground"
            />
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <p className="truncate text-sm font-semibold tracking-[-0.01em]">
              {organization.name}
            </p>
            {isResubmission ? (
              <span className="inline-flex items-center gap-1.5 border border-rose-500/40 bg-rose-500/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-rose-600 dark:text-rose-400">
                <HugeiconsIcon icon={Alert02Icon} size={10} strokeWidth={2.2} />
                Resubmission
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-amber-600 dark:text-amber-400">
                <span
                  aria-hidden
                  className="size-1.5 rounded-full bg-amber-500"
                />
                Not started
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            {isResubmission
              ? "Your previous submission didn't pass. Address the reviewer notes and resubmit below."
              : "Submit the documents below to begin verification. Reviews usually take 2 business days."}
          </p>
        </div>
      </Card>

      {/* ── Form ──────────────────────────────────────────────────────── */}
      <Card className="gap-0 p-5 sm:p-7">
        <FieldGroup className="gap-8">
          <FieldSet>
            <FieldLegend>Required documents</FieldLegend>
            <FieldDescription className="-mt-1.5">
              Upload clear, legible copies. PDF, PNG, or JPEG up to 10MB each.
            </FieldDescription>

            <FieldGroup className="mt-4">
              <DocumentField
                id="doc-sec-dti"
                label="SEC or DTI Certificate"
                description="Proof of registration with the Securities and Exchange Commission or Department of Trade and Industry."
                value={secDtiCert}
                onChange={(file) =>
                  handleDocChange(setSecDtiCert, secDtiCert, file)
                }
                onClear={() => handleDocClear(setSecDtiCert, secDtiCert)}
                required
              />
              <DocumentField
                id="doc-bir"
                label="BIR Certificate of Registration"
                description="BIR Form 2303 or equivalent proof of tax registration."
                value={birCert}
                onChange={(file) => handleDocChange(setBirCert, birCert, file)}
                onClear={() => handleDocClear(setBirCert, birCert)}
                required
              />
              <DocumentField
                id="doc-rep-id"
                label="Authorized Representative ID"
                description="Government-issued ID of the person submitting on behalf of the organization."
                value={repId}
                onChange={(file) => handleDocChange(setRepId, repId, file)}
                onClear={() => handleDocClear(setRepId, repId)}
                required
              />
            </FieldGroup>
          </FieldSet>

          <FieldSet>
            <FieldLegend>Notes for reviewer</FieldLegend>
            <FieldDescription className="-mt-1.5">
              Optional. Anything we should know about your organization or these
              documents.
            </FieldDescription>

            <FieldGroup className="mt-4">
              <Field>
                <FieldLabel htmlFor="verify-notes">Notes</FieldLabel>
                <Textarea
                  id="verify-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value.slice(0, NOTES_MAX))}
                  rows={5}
                  placeholder="e.g. The DTI certificate is registered under our previous trading name."
                />
                <FieldDescription>
                  {notes.length} / {NOTES_MAX}
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldSet>
        </FieldGroup>
      </Card>

      {submitError && (
        <p
          role="alert"
          className="mt-4 border border-destructive/40 bg-destructive/5 px-3 py-2 text-xs text-destructive"
        >
          {submitError}
        </p>
      )}

      <label className="ring-foreground/5 mt-4 flex cursor-pointer items-start gap-3 border border-dashed border-border/60 bg-muted/20 p-3 ring-1 transition-colors hover:bg-muted/30">
        <input
          type="checkbox"
          checked={skipForNow}
          onChange={(e) => {
            setSkipForNow(e.target.checked);
            if (e.target.checked) setSubmitError(null);
          }}
          className="mt-[2px] size-4 shrink-0 cursor-pointer accent-primary"
        />
        <div className="space-y-0.5">
          <p className="text-xs font-semibold tracking-[-0.01em]">
            Skip this for now
          </p>
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            Prototype mode — bypasses document checks. Real submissions will
            require the documents above.
          </p>
        </div>
      </label>

      <div className="mt-5 flex flex-col-reverse items-stretch gap-2 sm:flex-row sm:items-center sm:justify-end">
        <Button asChild variant="ghost">
          <Link href="/app/my-campaigns">Cancel</Link>
        </Button>
        <Button
          type="submit"
          className="gap-2 px-5"
          disabled={isPending || !canSubmit}
        >
          <HugeiconsIcon icon={SecurityCheckIcon} size={14} strokeWidth={2} />
          {isPending
            ? "Submitting…"
            : isResubmission
              ? "Resubmit for verification"
              : "Submit for verification"}
        </Button>
      </div>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {skipForNow
                ? "Submit without documents?"
                : isResubmission
                  ? "Resubmit verification?"
                  : "Submit for verification?"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {skipForNow
                ? `Prototype mode — "${organization.name}" will be sent for verification without any documents attached. Skip the checks for now to test the flow.`
                : `Your documents for "${organization.name}" will be sent to our review team. We'll email you once a decision is made — usually within 2 business days.`}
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
                ? "Submitting…"
                : isResubmission
                  ? "Resubmit"
                  : "Submit"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </form>
  );
}
