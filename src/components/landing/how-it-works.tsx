"use client";

import { DONOR_STEPS, ORGANIZER_STEPS } from "@/constants/landing";

import { SectionShell } from "./section-shell";

export function HowItWorks() {
  return (
    <SectionShell
      id="how-it-works"
      index="03"
      kicker="How it works"
      glow="left"
      title={
        <>
          Donate, track, see impact —{" "}
          <span className="bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D)] bg-clip-text text-transparent">
            and the loop closes itself.
          </span>
        </>
      }
      description="Two journeys, one accountable system. Donors and organizers move through Hestia in parallel, meeting at every milestone."
    >
      <div className="grid gap-12 lg:gap-16">
        <FlowRow heading="For donors" steps={DONOR_STEPS} />
        <div
          aria-hidden
          className="h-px w-full bg-[linear-gradient(90deg,transparent,rgba(255,62,62,0.4),transparent)]"
        />
        <FlowRow heading="For organizers" steps={ORGANIZER_STEPS} />
      </div>
    </SectionShell>
  );
}

type FlowRowProps = {
  heading: string;
  steps: ReadonlyArray<{ step: string; title: string; body: string }>;
};

function FlowRow({ heading, steps }: FlowRowProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <span className="h-2 w-2 bg-[linear-gradient(135deg,#FF8C42,#FF3E3E,#FF6B9D)]" />
        <p className="text-[10px] tracking-[0.24em] uppercase text-foreground/80">
          {heading}
        </p>
        <span className="h-px flex-1 bg-border/60" />
      </div>
      <ol
        className={
          steps.length === 4
            ? "grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            : "grid gap-5 sm:grid-cols-3"
        }
      >
        {steps.map((step, index) => (
          <li
            key={step.step}
            className="group relative flex flex-col gap-3 border-t border-border/60 pt-5 transition-colors hover:border-primary/40"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-9 min-w-9 place-items-center bg-[linear-gradient(135deg,#FF8C42,#FF3E3E,#FF6B9D)] px-2 font-mono text-xs font-bold text-white shadow-[0_10px_24px_-10px_rgba(255,62,62,0.55)]">
                {step.step}
              </span>
              {index < steps.length - 1 && (
                <span
                  aria-hidden
                  className="hidden h-px flex-1 origin-left scale-x-50 bg-[linear-gradient(90deg,rgba(255,62,62,0.35),transparent)] transition-transform duration-700 group-hover:scale-x-100 sm:ml-3 sm:block"
                />
              )}
            </div>
            <h4 className="text-sm font-semibold tracking-[-0.005em] text-foreground sm:text-base">
              {step.title}
            </h4>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
