"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import type { LandingTrustOrg } from "@/lib/landing-data";

type TrustBarProps = {
  orgs: readonly LandingTrustOrg[];
};

export function TrustBar({ orgs }: TrustBarProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  if (orgs.length === 0) return null;

  return (
    <section
      aria-label="Trusted by community leaders"
      className="relative z-10 overflow-hidden border-b border-border/60 bg-background/55 backdrop-blur-sm"
    >
      <div className="mx-auto flex w-full max-w-[92rem] flex-col gap-3 px-4 py-6 sm:px-10 sm:py-7">
        <div className="flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase text-muted-foreground">
          <span className="h-1 w-1 bg-primary" />
          <span>Trusted by community leaders across the Philippines</span>
          <span className="h-px flex-1 bg-border/60" />
          <span className="hidden font-mono text-[10px] tracking-[0.18em] text-foreground/70 sm:inline">
            {orgs.length}+ verified
          </span>
        </div>

        <div className="relative -mx-4 overflow-hidden sm:-mx-10">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-[linear-gradient(90deg,var(--color-background),transparent)] sm:w-24"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-[linear-gradient(270deg,var(--color-background),transparent)] sm:w-24"
          />
          {shouldReduceMotion ? (
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 px-4 py-1 sm:px-10">
              {orgs.map((org) => (
                <OrgBadge key={org.id} org={org} />
              ))}
            </div>
          ) : (
            <motion.div
              className="flex w-max gap-10 py-1"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                x: {
                  duration: 38,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                },
              }}
            >
              {[0, 1].map((set) => (
                <div key={set} className="flex shrink-0 gap-10">
                  {orgs.map((org) => (
                    <OrgBadge key={`${set}-${org.id}`} org={org} />
                  ))}
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

function OrgBadge({ org }: { org: LandingTrustOrg }) {
  return (
    <Link
      href={`/organization/${org.id}`}
      className="flex shrink-0 items-center gap-2.5 text-xs font-medium tracking-[-0.005em] text-foreground/75 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
    >
      {org.iconUrl ? (
        <span
          aria-hidden
          className="relative h-8 w-8 overflow-hidden bg-foreground/[0.06] ring-1 ring-foreground/10"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={org.iconUrl}
            alt=""
            className="h-full w-full object-cover"
          />
        </span>
      ) : (
        <span
          aria-hidden
          className="grid h-8 w-8 place-items-center bg-foreground/[0.06] text-[10px] font-semibold tracking-wider text-foreground/80 ring-1 ring-foreground/10"
        >
          {org.initials}
        </span>
      )}
      <span className="whitespace-nowrap">{org.name}</span>
    </Link>
  );
}
