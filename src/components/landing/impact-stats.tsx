"use client";

import { AnimatedCounter } from "./animated-counter";
import { SectionShell } from "./section-shell";
import { GRAIN_TEXTURE } from "@/constants/landing";
import type { LandingImpactStat } from "@/lib/landing-data";

type ImpactStatsProps = {
  stats: readonly LandingImpactStat[];
};

export function ImpactStats({ stats }: ImpactStatsProps) {
  if (stats.length === 0) return null;

  return (
    <SectionShell
      id="impact"
      index="07"
      kicker="Impact to date"
      align="center"
      glow="center"
      title={
        <>
          Numbers from a community that{" "}
          <span className="bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D)] bg-clip-text text-transparent">
            refuses opacity.
          </span>
        </>
      }
      description="Every figure below traces back to a verified campaign on Hestia. Click into any campaign to audit it yourself."
    >
      <div className="relative grid grid-cols-2 gap-px overflow-hidden bg-border/60 ring-1 ring-foreground/10 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className="group relative flex flex-col gap-3 overflow-hidden bg-background/82 px-5 py-9 text-center backdrop-blur-sm transition-colors hover:bg-background/95 sm:px-6 sm:py-12"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-soft-light"
              style={{
                backgroundImage: GRAIN_TEXTURE,
                backgroundRepeat: "repeat",
                backgroundSize: "180px 180px",
              }}
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-20 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,107,157,0.32)_0%,rgba(255,107,157,0)_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
            <div className="relative flex items-center justify-center gap-2 text-[10px] tracking-[0.22em] uppercase text-muted-foreground">
              <span className="font-mono text-primary/80">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="h-px w-4 bg-border" />
              <span>{stat.label}</span>
            </div>
            <span className="relative font-mono text-5xl leading-[0.95] font-bold tracking-tight tabular-nums sm:text-6xl lg:text-[4.5rem]">
              <span className="bg-[linear-gradient(180deg,#FF8C42_0%,#FF3E3E_55%,#FF6B9D_100%)] bg-clip-text text-transparent">
                <AnimatedCounter
                  target={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  duration={2.2}
                />
              </span>
            </span>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
