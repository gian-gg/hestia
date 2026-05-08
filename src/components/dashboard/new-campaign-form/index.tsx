"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useMemo,
  useState,
  useTransition,
  type FormEvent,
} from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft02Icon,
  ArrowRight01Icon,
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
import { Card } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";

import { createCampaign } from "@/app/app/my-campaigns/new/actions";

import { StepBasics } from "./step-basics";
import { StepBreakdown } from "./step-breakdown";
import { StepGoal } from "./step-goal";
import { StepMedia } from "./step-media";
import { StepReview } from "./step-review";
import { Stepper } from "./stepper";
import {
  STEPS,
  newImage,
  newRow,
  type BreakdownRow,
  type CampaignCategory,
  type ImageItem,
} from "./types";

export function NewCampaignForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isCreated, setIsCreated] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    if (!isCreated) return;
    const timer = window.setTimeout(() => {
      router.push("/app/my-campaigns");
    }, 1800);
    return () => {
      window.clearTimeout(timer);
    };
  }, [isCreated, router]);

  const [stepIndex, setStepIndex] = useState(0);
  const currentStep = STEPS[stepIndex];
  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === STEPS.length - 1;

  const [title, setTitle] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [longDescription, setLongDescription] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState<CampaignCategory>("Education");
  const [targetAmount, setTargetAmount] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [breakdown, setBreakdown] = useState<readonly BreakdownRow[]>([
    newRow(),
  ]);
  const [banner, setBanner] = useState<ImageItem | null>(null);
  const [icon, setIcon] = useState<ImageItem | null>(null);

  useEffect(() => {
    return () => {
      if (banner) URL.revokeObjectURL(banner.url);
      if (icon) URL.revokeObjectURL(icon.url);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleBannerChange(file: File) {
    if (banner) URL.revokeObjectURL(banner.url);
    setBanner(newImage(file));
  }

  function clearBanner() {
    if (banner) URL.revokeObjectURL(banner.url);
    setBanner(null);
  }

  function handleIconChange(file: File) {
    if (icon) URL.revokeObjectURL(icon.url);
    setIcon(newImage(file));
  }

  function clearIcon() {
    if (icon) URL.revokeObjectURL(icon.url);
    setIcon(null);
  }

  const breakdownTotal = useMemo(
    () =>
      breakdown.reduce((sum, row) => {
        const n = Number(row.amount);
        return sum + (Number.isFinite(n) ? n : 0);
      }, 0),
    [breakdown],
  );

  const target = Number(targetAmount);
  const targetMismatch =
    Number.isFinite(target) && target > 0 && breakdownTotal !== target;

  const validBreakdownRows = useMemo(
    () => breakdown.filter((row) => row.label.trim() && Number(row.amount) > 0),
    [breakdown],
  );

  const canAdvance = useMemo(() => {
    switch (currentStep.id) {
      case "basics":
        return (
          title.trim().length > 0 &&
          shortDescription.trim().length > 0 &&
          longDescription.trim().length > 0 &&
          location.trim().length > 0
        );
      case "media":
        return banner !== null && icon !== null;
      case "goal":
        return (
          Number(targetAmount) > 0 &&
          startDate.length > 0 &&
          endDate.length > 0 &&
          new Date(startDate) < new Date(endDate)
        );
      case "breakdown":
        return validBreakdownRows.length > 0;
      case "review":
        return true;
    }
  }, [
    currentStep.id,
    title,
    shortDescription,
    longDescription,
    location,
    banner,
    icon,
    targetAmount,
    startDate,
    endDate,
    validBreakdownRows.length,
  ]);

  function updateRow(id: string, patch: Partial<BreakdownRow>) {
    setBreakdown((rows) =>
      rows.map((row) => (row.id === id ? { ...row, ...patch } : row)),
    );
  }

  function addRow() {
    setBreakdown((rows) => [...rows, newRow()]);
  }

  function removeRow(id: string) {
    setBreakdown((rows) =>
      rows.length === 1 ? rows : rows.filter((row) => row.id !== id),
    );
  }

  function goNext() {
    if (!canAdvance) return;
    setStepIndex((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function goBack() {
    setStepIndex((s) => Math.max(s - 1, 0));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isLastStep) {
      goNext();
      return;
    }

    if (!banner || !icon) {
      setSubmitError("Banner and icon are required.");
      return;
    }

    setSubmitError(null);
    setConfirmOpen(true);
  }

  function handleConfirm() {
    if (!banner || !icon) return;

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", shortDescription);
    formData.append("longDescription", longDescription);
    formData.append("location", location);
    formData.append("category", category);
    formData.append("targetAmount", String(Number(targetAmount) || 0));
    formData.append("startDate", startDate);
    formData.append("endDate", endDate);
    formData.append(
      "breakdown",
      JSON.stringify(
        validBreakdownRows.map((row) => ({
          label: row.label.trim(),
          amount: Number(row.amount) || 0,
        })),
      ),
    );
    formData.append("banner", banner.file);
    formData.append("icon", icon.file);

    setConfirmOpen(false);
    startTransition(async () => {
      try {
        await createCampaign(formData);
        setIsCreated(true);
      } catch (error) {
        setSubmitError(
          error instanceof Error ? error.message : "Failed to create campaign.",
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

      <Stepper currentIndex={stepIndex} />

      {isCreated ? (
        <Card className="flex flex-col items-center gap-4 p-8 text-center sm:p-12">
          <div
            aria-hidden
            className="flex size-12 items-center justify-center border border-primary/30 bg-gradient-to-br from-primary/60 to-primary/20 text-primary-foreground"
          >
            <HugeiconsIcon
              icon={CheckmarkCircle02Icon}
              size={24}
              strokeWidth={1.8}
            />
          </div>
          <div className="space-y-1">
            <h2 className="text-base font-semibold tracking-[-0.01em]">
              Campaign created
            </h2>
            <p className="text-xs text-muted-foreground">
              You&apos;ll be redirected back in a few moments.
            </p>
          </div>
        </Card>
      ) : (
        <>
          <Card className="gap-0 p-5 sm:p-7">
            <FieldGroup className="gap-8">
              {currentStep.id === "basics" && (
                <StepBasics
                  title={title}
                  shortDescription={shortDescription}
                  longDescription={longDescription}
                  location={location}
                  onTitleChange={setTitle}
                  onShortDescriptionChange={setShortDescription}
                  onLongDescriptionChange={setLongDescription}
                  onLocationChange={setLocation}
                />
              )}

              {currentStep.id === "media" && (
                <StepMedia
                  banner={banner}
                  icon={icon}
                  onBannerChange={handleBannerChange}
                  onClearBanner={clearBanner}
                  onIconChange={handleIconChange}
                  onClearIcon={clearIcon}
                />
              )}

              {currentStep.id === "goal" && (
                <StepGoal
                  category={category}
                  targetAmount={targetAmount}
                  startDate={startDate}
                  endDate={endDate}
                  onCategoryChange={setCategory}
                  onTargetAmountChange={setTargetAmount}
                  onStartDateChange={setStartDate}
                  onEndDateChange={setEndDate}
                />
              )}

              {currentStep.id === "breakdown" && (
                <StepBreakdown
                  rows={breakdown}
                  total={breakdownTotal}
                  target={target}
                  targetMismatch={targetMismatch}
                  onUpdateRow={updateRow}
                  onAddRow={addRow}
                  onRemoveRow={removeRow}
                />
              )}

              {currentStep.id === "review" && (
                <StepReview
                  title={title}
                  shortDescription={shortDescription}
                  longDescription={longDescription}
                  location={location}
                  category={category}
                  targetAmount={targetAmount}
                  startDate={startDate}
                  endDate={endDate}
                  banner={banner}
                  icon={icon}
                  breakdownRows={validBreakdownRows}
                  breakdownTotal={breakdownTotal}
                  target={target}
                  targetMismatch={targetMismatch}
                />
              )}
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

          <div className="mt-5 flex flex-col-reverse items-stretch gap-2 sm:flex-row sm:items-center sm:justify-between">
            <Button
              type="button"
              variant="ghost"
              onClick={goBack}
              disabled={isFirstStep}
              className="gap-1.5"
            >
              <HugeiconsIcon
                icon={ArrowLeft02Icon}
                size={14}
                strokeWidth={2.2}
              />
              Back
            </Button>

            <div className="flex flex-col-reverse items-stretch gap-2 sm:flex-row sm:items-center">
              <Button asChild variant="ghost">
                <Link href="/app/my-campaigns">Cancel</Link>
              </Button>
              {isLastStep ? (
                <Button type="submit" className="px-5" disabled={isPending}>
                  {isPending ? "Creating…" : "Create campaign"}
                </Button>
              ) : (
                <Button
                  type="submit"
                  className="gap-1.5 px-5"
                  disabled={!canAdvance}
                >
                  Continue
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={14}
                    strokeWidth={2.2}
                  />
                </Button>
              )}
            </div>
          </div>
        </>
      )}

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Create this campaign?</AlertDialogTitle>
            <AlertDialogDescription>
              {`"${title.trim()}" will be published to your organization. You can keep editing details later.`}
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
              {isPending ? "Creating…" : "Create campaign"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </form>
  );
}
