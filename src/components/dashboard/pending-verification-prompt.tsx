import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckListIcon,
  Clock01Icon,
  DocumentValidationIcon,
  ShieldUserIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";

import { GRAIN_TEXTURE } from "@/constants/landing";

import type { Organization } from "@/lib/organizations";

type StepState = "done" | "active" | "upcoming";

type Step = {
  title: string;
  description: string;
  icon: typeof CheckListIcon;
  state: StepState;
};

const VERIFICATION_STEPS: readonly Step[] = [
  {
    title: "Submitted",
    description: "Your documents are in.",
    icon: DocumentValidationIcon,
    state: "done",
  },
  {
    title: "Confirmed",
    description: "Contact details look good.",
    icon: CheckListIcon,
    state: "done",
  },
  {
    title: "In review",
    description: "Our team is checking everything now.",
    icon: Clock01Icon,
    state: "active",
  },
] as const;

type PendingVerificationPromptProps = {
  organization: Organization;
};

export function PendingVerificationPrompt({
  organization,
}: PendingVerificationPromptProps) {
  return (
    <div className="relative isolate flex flex-1 flex-col overflow-hidden border border-border/60 bg-background">
      {/* ── Hero band ─────────────────────────────────────────────────── */}
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-sky-500/30 via-sky-500/10 to-background sm:h-52">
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
              <span className="inline-flex items-center gap-1.5 border border-sky-500/40 bg-sky-500/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-sky-600 dark:text-sky-400">
                <span
                  aria-hidden
                  className="size-1.5 animate-pulse rounded-full bg-sky-500"
                />
                Verification pending
              </span>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Thanks — your documents are with our team. Most reviews wrap in{" "}
              <span className="text-foreground">2 business days</span>.
              We&apos;ll email you the moment{" "}
              <span className="text-foreground">{organization.name}</span> is
              approved and campaigns can go live.
            </p>
          </div>

          <div className="ring-foreground/10 inline-flex shrink-0 items-center gap-2 self-start border border-border/60 bg-background/60 px-3 py-2 text-xs text-muted-foreground ring-1 sm:mt-1">
            <HugeiconsIcon
              icon={Clock01Icon}
              size={14}
              strokeWidth={1.8}
              className="text-sky-500"
            />
            <span>
              <span className="font-semibold text-foreground">~ 2 days</span>{" "}
              review window
            </span>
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
            const isActive = step.state === "active";

            return (
              <li key={step.title} className="relative flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div
                    aria-hidden
                    className={
                      isDone
                        ? "ring-foreground/5 relative z-10 flex size-10 shrink-0 items-center justify-center border border-primary/40 bg-primary/10 text-primary ring-1"
                        : isActive
                          ? "ring-foreground/5 relative z-10 flex size-10 shrink-0 items-center justify-center border border-sky-500/50 bg-sky-500/10 text-sky-600 ring-1 dark:text-sky-400"
                          : "ring-foreground/5 relative z-10 flex size-10 shrink-0 items-center justify-center border border-border/60 bg-background text-muted-foreground ring-1"
                    }
                  >
                    <HugeiconsIcon
                      icon={isDone ? Tick02Icon : step.icon}
                      size={18}
                      strokeWidth={isDone ? 2.2 : 1.6}
                    />
                  </div>
                  {!isLast && (
                    <span
                      aria-hidden
                      className={
                        isDone
                          ? "hidden h-px flex-1 bg-gradient-to-r from-primary/60 to-border sm:block"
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
                        isActive
                          ? "hidden text-[10px] font-semibold tracking-[0.2em] uppercase text-sky-600 sm:inline dark:text-sky-400"
                          : "hidden text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground sm:inline"
                      }
                    >
                      Step {index + 1}
                      {isActive ? " · now" : isDone ? " · done" : ""}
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
