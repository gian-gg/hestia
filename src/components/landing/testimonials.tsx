"use client";

import { GRAIN_TEXTURE, LANDING_TESTIMONIALS } from "@/constants/landing";
import { PUBLIC_PROFILES } from "@/constants/user-profiles";

import { SectionShell } from "./section-shell";

export function Testimonials() {
  return (
    <SectionShell
      id="testimonials"
      index="08"
      kicker="Voices from the network"
      glow="left"
      title={
        <>
          What donors and organizers{" "}
          <span className="bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D)] bg-clip-text text-transparent">
            say after the drive.
          </span>
        </>
      }
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {LANDING_TESTIMONIALS.map((t, index) => {
          const profile = PUBLIC_PROFILES.find((p) => p.id === t.profileId);
          const offset = index === 1 ? "lg:translate-y-6" : "";
          return (
            <figure
              key={t.profileId}
              className={`group relative flex flex-col justify-between overflow-hidden bg-background/72 p-6 ring-1 ring-foreground/10 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_64px_-32px_rgba(255,62,62,0.45)] hover:ring-primary/40 sm:p-7 ${offset}`}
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
                className="pointer-events-none absolute -right-8 -top-10 select-none font-mono text-[8rem] leading-none font-bold text-transparent"
                style={{
                  WebkitTextStroke: "1px rgba(255,62,62,0.18)",
                }}
              >
                “
              </span>
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-20 -right-12 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(255,107,157,0.22)_0%,rgba(255,107,157,0)_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <blockquote className="relative text-base leading-relaxed font-medium text-foreground sm:text-lg">
                {t.quote}
              </blockquote>
              <figcaption className="relative mt-7 flex items-center gap-3 border-t border-border/60 pt-4">
                <span className="grid size-9 place-items-center bg-[linear-gradient(135deg,#FF8C42,#FF3E3E,#FF6B9D)] text-[11px] font-semibold tracking-wider text-white shadow-[0_8px_18px_-6px_rgba(255,62,62,0.6)]">
                  {profile?.initials ?? t.name.slice(0, 2).toUpperCase()}
                </span>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-foreground">
                    {t.name}
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {t.role}
                  </span>
                </div>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </SectionShell>
  );
}
