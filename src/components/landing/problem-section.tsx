"use client";

import { Card, CardContent } from "@/components/ui/card";
import { GRAIN_TEXTURE, PROBLEM_CARDS } from "@/constants/landing";

import { SectionShell } from "./section-shell";

export function ProblemSection() {
  return (
    <SectionShell
      id="problem"
      index="01"
      kicker="The trust gap"
      glow="left"
      title={
        <>
          Why community giving{" "}
          <span className="bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D)] bg-clip-text text-transparent">
            breaks down.
          </span>
        </>
      }
      description="Local donation drives still run on screenshots, group chats, and trust-me PDFs. Hestia exists because that model collapses every time a campaign scales past one barangay."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {PROBLEM_CARDS.map((card, index) => (
          <Card
            key={card.kicker}
            className="group relative overflow-hidden bg-background/68 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_64px_-32px_rgba(255,62,62,0.4)] hover:ring-primary/40"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-soft-light"
              style={{
                backgroundImage: GRAIN_TEXTURE,
                backgroundRepeat: "repeat",
                backgroundSize: "180px 180px",
              }}
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(255,107,157,0.22)_0%,rgba(255,107,157,0)_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
            <CardContent className="relative flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="grid h-7 min-w-7 place-items-center bg-[linear-gradient(135deg,#FF8C42,#FF3E3E,#FF6B9D)] px-1.5 font-mono text-[10px] font-bold tracking-[0.12em] text-white shadow-[0_8px_18px_-6px_rgba(255,62,62,0.55)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[10px] tracking-[0.22em] uppercase text-muted-foreground">
                  {card.kicker}
                </span>
              </div>
              <h3 className="text-base leading-snug font-semibold tracking-[-0.01em] text-foreground sm:text-lg">
                {card.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                {card.body}
              </p>
              <span
                aria-hidden
                className="pointer-events-none absolute bottom-0 left-0 h-px w-0 bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D)] transition-[width] duration-700 group-hover:w-full"
              />
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionShell>
  );
}
