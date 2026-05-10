"use client";

import { motion } from "framer-motion";

import { PUBLIC_PROFILES } from "@/constants/user-profiles";

const ORG_IDS = [
  "gawad-kalinga",
  "philippine-red-cross",
  "habitat-for-humanity-ph",
  "ayala-foundation",
  "remote-area-medical-ph",
  "bayan-academy",
  "wwf-philippines",
  "dswd-region-viii",
] as const;

type TrustBarProps = {
  shouldReduceMotion: boolean;
};

export function TrustBar({ shouldReduceMotion }: TrustBarProps) {
  const orgs = ORG_IDS.map((id) =>
    PUBLIC_PROFILES.find((profile) => profile.id === id),
  ).filter((profile): profile is NonNullable<typeof profile> =>
    Boolean(profile),
  );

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

        {/* Marquee */}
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
                <OrgBadge
                  key={org.id}
                  initials={org.initials}
                  name={org.name}
                />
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
                    <OrgBadge
                      key={`${set}-${org.id}`}
                      initials={org.initials}
                      name={org.name}
                    />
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

function OrgBadge({ initials, name }: { initials: string; name: string }) {
  return (
    <div className="flex shrink-0 items-center gap-2.5 text-xs font-medium tracking-[-0.005em] text-foreground/75">
      <span
        aria-hidden
        className="grid h-8 w-8 place-items-center bg-foreground/[0.06] text-[10px] font-semibold tracking-wider text-foreground/80 ring-1 ring-foreground/10"
      >
        {initials}
      </span>
      <span className="whitespace-nowrap">{name}</span>
    </div>
  );
}
