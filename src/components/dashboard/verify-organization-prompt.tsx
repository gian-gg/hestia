import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CheckListIcon,
  Clock01Icon,
  DocumentValidationIcon,
  SecurityCheckIcon,
  ShieldUserIcon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import { GRAIN_TEXTURE } from "@/constants/landing";

import type { Organization } from "@/lib/organizations";

type Step = {
  title: string;
  description: string;
  icon: typeof CheckListIcon;
};

const VERIFICATION_STEPS: readonly Step[] = [
  {
    title: "Submit",
    description: "Upload proof of registration or licensing.",
    icon: DocumentValidationIcon,
  },
  {
    title: "Confirm",
    description: "Verify your organization's contact details.",
    icon: CheckListIcon,
  },
  {
    title: "Review",
    description: "Our team reviews — usually within 2 business days.",
    icon: Clock01Icon,
  },
] as const;

type VerifyOrganizationPromptProps = {
  organization: Organization;
};

export function VerifyOrganizationPrompt({
  organization,
}: VerifyOrganizationPromptProps) {
  return (
    <div className="relative isolate flex flex-1 flex-col overflow-hidden border border-border/60 bg-background">
      {/* ── Hero band ─────────────────────────────────────────────────── */}
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-primary/40 via-primary/15 to-background sm:h-52">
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

      {/* ── Header (icon overlaps band, content stacks underneath) ───── */}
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
              <span className="inline-flex items-center gap-1.5 border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-amber-600 dark:text-amber-400">
                <span
                  aria-hidden
                  className="size-1.5 animate-pulse rounded-full bg-amber-500"
                />
                Verification not started
              </span>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Your organization is set up — one more step before donors can
              support you. Submit a few documents so our team can verify you and
              unlock live campaigns.
            </p>
          </div>

          <Button
            asChild
            size="lg"
            className="group/cta shrink-0 justify-center gap-2 px-5 sm:mt-1"
          >
            <Link href="/app/verify-organization">
              <HugeiconsIcon
                icon={SecurityCheckIcon}
                size={16}
                strokeWidth={2}
              />
              Verify now
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={14}
                strokeWidth={2.2}
                className="transition-transform group-hover/cta:translate-x-0.5"
              />
            </Link>
          </Button>
        </div>
      </div>

      {/* ── Steps timeline ────────────────────────────────────────────── */}
      <div className="mt-8 border-t border-border/60 px-6 py-8 sm:px-10 sm:py-10">
        <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground">
          What happens next
        </p>
        <ol className="mt-5 grid gap-8 sm:grid-cols-3 sm:gap-6">
          {VERIFICATION_STEPS.map((step, index) => {
            const isLast = index === VERIFICATION_STEPS.length - 1;
            return (
              <li key={step.title} className="relative flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div
                    aria-hidden
                    className="ring-foreground/5 relative z-10 flex size-10 shrink-0 items-center justify-center border border-border/60 bg-background text-foreground ring-1"
                  >
                    <HugeiconsIcon
                      icon={step.icon}
                      size={18}
                      strokeWidth={1.6}
                    />
                  </div>
                  {!isLast && (
                    <span
                      aria-hidden
                      className="hidden h-px flex-1 bg-gradient-to-r from-border to-transparent sm:block"
                    />
                  )}
                  <span className="ml-auto text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground sm:hidden">
                    Step {index + 1}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-baseline gap-2">
                    <span className="hidden text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground sm:inline">
                      Step {index + 1}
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
