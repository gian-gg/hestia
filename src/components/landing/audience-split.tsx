"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";
import { AUDIENCE_FEATURES, GRAIN_TEXTURE } from "@/constants/landing";

import { SectionShell } from "./section-shell";

export function AudienceSplit() {
  const { data: session, isPending } = useSession();
  const isAuthenticated = !isPending && Boolean(session?.user);

  return (
    <SectionShell
      id="audiences"
      index="04"
      kicker="Built for both sides"
      glow="right"
      title={
        <>
          One platform.{" "}
          <span className="bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D)] bg-clip-text text-transparent">
            Two clear contracts.
          </span>
        </>
      }
      description="Donors get verifiable trust. Organizers get their week back. Hestia keeps the contract honest in both directions."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {AUDIENCE_FEATURES.map((feature) => {
          const useAuthedCta =
            feature.audience === "organizers" &&
            isAuthenticated &&
            feature.ctaAuthedHref &&
            feature.ctaAuthedLabel;

          const ctaHref = useAuthedCta
            ? feature.ctaAuthedHref!
            : feature.ctaHref;
          const ctaLabel = useAuthedCta
            ? feature.ctaAuthedLabel!
            : feature.ctaLabel;

          return (
            <article
              key={feature.audience}
              className="group relative flex flex-col justify-between overflow-hidden bg-background/72 p-6 ring-1 ring-foreground/10 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_72px_-32px_rgba(255,62,62,0.45)] hover:ring-primary/40 sm:p-8"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-soft-light"
                style={{
                  backgroundImage: GRAIN_TEXTURE,
                  backgroundRepeat: "repeat",
                  backgroundSize: "200px 200px",
                }}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,140,66,0.18)_0%,rgba(255,140,66,0)_70%)]"
              />
              <div className="relative flex flex-col gap-5">
                <div className="flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase text-muted-foreground">
                  <span className="h-1.5 w-1.5 bg-primary" />
                  <span>{feature.title}</span>
                </div>
                <h3 className="text-xl leading-tight font-bold tracking-[-0.01em] text-foreground sm:text-2xl">
                  {feature.subtitle}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {feature.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground/80 sm:text-[13px]"
                    >
                      <span className="mt-0.5 grid size-4 shrink-0 place-items-center bg-primary/15 text-primary">
                        <HugeiconsIcon icon={Tick02Icon} className="size-2.5" />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative mt-8">
                <Button
                  asChild
                  className="rounded-none px-4 shadow-[0_12px_28px_-12px_rgba(255,62,62,0.55)]"
                >
                  <Link href={ctaHref}>{ctaLabel}</Link>
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </SectionShell>
  );
}
