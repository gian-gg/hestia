import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  ArrowRight01Icon,
  Cancel01Icon,
  CheckListIcon,
  DocumentValidationIcon,
  ShieldUserIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import { GRAIN_TEXTURE } from "@/constants/landing";

import type { Organization } from "@/lib/organizations";

type StepState = "done" | "failed";

type Step = {
  title: string;
  description: string;
  icon: typeof CheckListIcon;
  state: StepState;
};

const VERIFICATION_STEPS: readonly Step[] = [
  {
    title: "Submitted",
    description: "Your documents were received.",
    icon: DocumentValidationIcon,
    state: "done",
  },
  {
    title: "Confirmed",
    description: "Contact details checked.",
    icon: CheckListIcon,
    state: "done",
  },
  {
    title: "Rejected",
    description: "Review didn't pass — see notes and resubmit.",
    icon: Cancel01Icon,
    state: "failed",
  },
] as const;

type RejectedVerificationPromptProps = {
  organization: Organization;
};

export function RejectedVerificationPrompt({
  organization,
}: RejectedVerificationPromptProps) {
  return (
    <div className="relative isolate flex flex-1 flex-col overflow-hidden border border-border/60 bg-background">
      {/* ── Hero band ─────────────────────────────────────────────────── */}
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-rose-500/30 via-rose-500/10 to-background sm:h-52">
        {organization.bannerUrl ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={organization.bannerUrl}
              alt=""
              aria-hidden
              className="absolute inset-0 h-full w-full object-cover opacity-40"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/10"
            />
          </>
        ) : null}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.10] mix-blend-soft-light"
          style={{
            backgroundImage: GRAIN_TEXTURE,
            backgroundRepeat: "repeat",
            backgroundSize: "180px 180px",
          }}
        />
      </div>

      {/* ── Header ────────────────────────────────────────────────────── */}
      <div className="px-6 sm:px-10">
        <div className="ring-foreground/10 relative -mt-12 size-20 overflow-hidden border border-border/60 bg-background ring-1 sm:-mt-14 sm:size-24">
          {organization.iconUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={organization.iconUrl}
              alt={`${organization.name} icon`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              <HugeiconsIcon
                icon={ShieldUserIcon}
                size={28}
                strokeWidth={1.6}
              />
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h2 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                {organization.name}
              </h2>
              <span className="inline-flex items-center gap-1.5 border border-rose-500/40 bg-rose-500/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-rose-600 dark:text-rose-400">
                <span
                  aria-hidden
                  className="size-1.5 rounded-full bg-rose-500"
                />
                Verification rejected
              </span>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              We couldn&apos;t verify{" "}
              <span className="text-foreground">{organization.name}</span> with
              the documents provided. Review the reviewer notes, address
              what&apos;s flagged, and resubmit when you&apos;re ready.
            </p>
          </div>

          <Button
            asChild
            size="lg"
            variant="default"
            className="group/cta shrink-0 justify-center gap-2 px-5 sm:mt-1"
          >
            <Link href="/app/verify-organization">
              <HugeiconsIcon icon={Alert02Icon} size={16} strokeWidth={2} />
              Resubmit documents
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={14}
                strokeWidth={2.2}
                className="transition-transform group-hover/cta:translate-x-0.5"
              />
            </Link>
          </Button>
        </div>

        {/* Reviewer notes block */}
        <div className="ring-foreground/5 mt-6 flex gap-3 border border-rose-500/30 bg-rose-500/5 p-4 ring-1">
          <HugeiconsIcon
            icon={Alert02Icon}
            size={16}
            strokeWidth={2}
            className="mt-[2px] shrink-0 text-rose-600 dark:text-rose-400"
          />
          <div className="space-y-1">
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-rose-600 dark:text-rose-400">
              Reviewer note
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Resubmit with a clearer scan of your registration document and an
              up-to-date proof of address. Our team will respond within 2
              business days of resubmission.
            </p>
          </div>
        </div>
      </div>

      {/* ── Steps timeline ────────────────────────────────────────────── */}
      <div className="mt-8 border-t border-border/60 px-6 py-8 sm:px-10 sm:py-10">
        <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground">
          Where we are
        </p>
        <ol className="mt-5 grid gap-8 sm:grid-cols-3 sm:gap-6">
          {VERIFICATION_STEPS.map((step, index) => {
            const isLast = index === VERIFICATION_STEPS.length - 1;
            const isDone = step.state === "done";
            const isFailed = step.state === "failed";

            return (
              <li key={step.title} className="relative flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div
                    aria-hidden
                    className={
                      isDone
                        ? "ring-foreground/5 relative z-10 flex size-10 shrink-0 items-center justify-center border border-primary/40 bg-primary/10 text-primary ring-1"
                        : isFailed
                          ? "ring-foreground/5 relative z-10 flex size-10 shrink-0 items-center justify-center border border-rose-500/50 bg-rose-500/10 text-rose-600 ring-1 dark:text-rose-400"
                          : "ring-foreground/5 relative z-10 flex size-10 shrink-0 items-center justify-center border border-border/60 bg-background text-muted-foreground ring-1"
                    }
                  >
                    <HugeiconsIcon
                      icon={isDone ? Tick02Icon : step.icon}
                      size={18}
                      strokeWidth={isDone ? 2.2 : 1.8}
                    />
                  </div>
                  {!isLast && (
                    <span
                      aria-hidden
                      className={
                        isDone
                          ? "hidden h-px flex-1 bg-gradient-to-r from-primary/60 to-rose-500/40 sm:block"
                          : "hidden h-px flex-1 bg-gradient-to-r from-border to-transparent sm:block"
                      }
                    />
                  )}
                  <span className="ml-auto text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground sm:hidden">
                    Step {index + 1}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-baseline gap-2">
                    <span
                      className={
                        isFailed
                          ? "hidden text-[10px] font-semibold tracking-[0.2em] uppercase text-rose-600 sm:inline dark:text-rose-400"
                          : "hidden text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground sm:inline"
                      }
                    >
                      Step {index + 1}
                      {isFailed ? " · failed" : isDone ? " · done" : ""}
                    </span>
                    <p className="text-sm font-semibold tracking-[-0.01em]">
                      {step.title}
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
