"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";

import { cn } from "@/lib/utils";

import { STEPS } from "./types";

type StepperProps = {
  currentIndex: number;
};

export function Stepper({ currentIndex }: StepperProps) {
  return (
    <ol
      aria-label="Progress"
      className="mb-5 flex flex-wrap items-center gap-x-1 gap-y-2 border border-border/60 bg-background/60 px-3 py-2.5 text-xs"
    >
      {STEPS.map((step, index) => {
        const isCurrent = index === currentIndex;
        const isComplete = index < currentIndex;

        return (
          <li
            key={step.id}
            className={cn("flex items-center gap-1.5", index > 0 && "ml-1")}
          >
            {index > 0 && (
              <span aria-hidden className="mr-1 h-px w-4 bg-border/70 sm:w-6" />
            )}
            <span
              className={cn(
                "flex size-5 items-center justify-center border text-[10px] font-semibold tabular-nums",
                isCurrent && "border-primary bg-primary/10 text-primary",
                isComplete && "border-primary/40 bg-primary/15 text-primary",
                !isCurrent &&
                  !isComplete &&
                  "border-border/60 bg-background/65 text-muted-foreground",
              )}
            >
              {isComplete ? (
                <HugeiconsIcon
                  icon={CheckmarkCircle02Icon}
                  size={12}
                  strokeWidth={2.2}
                />
              ) : (
                index + 1
              )}
            </span>
            <span
              className={cn(
                "uppercase tracking-[0.12em]",
                isCurrent ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {step.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
