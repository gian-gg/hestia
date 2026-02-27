"use client";

import Link from "next/link";

import { FOOTER_LINKS } from "@/constants/landing";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/60 bg-background/68">
      <div className="mx-auto flex w-full max-w-[92rem] flex-col items-center justify-between gap-3 px-4 py-5 sm:flex-row sm:gap-4 sm:px-10 sm:py-6">
        <p className="text-sm">
          Transparent aid delivery, verified in real time.
        </p>
        <div className="flex items-center gap-4 text-[10px] tracking-[0.14em] uppercase text-muted-foreground sm:text-xs">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
