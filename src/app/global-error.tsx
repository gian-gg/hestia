"use client";

import { useEffect } from "react";
import Link from "next/link";

import "@/globals.css";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <main className="relative flex min-h-screen flex-col items-center justify-center bg-background px-4 py-16 text-foreground sm:px-10 sm:py-24">
          <div className="mx-auto flex max-w-xl flex-col items-center text-center">
            <h1 className="text-7xl leading-[0.9] font-bold tracking-[-0.02em] sm:text-8xl lg:text-9xl">
              <span className="bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D,#FF8C42)] bg-clip-text text-transparent">
                500
              </span>
            </h1>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              Hestia hit a critical error and couldn&apos;t recover. Try
              reloading. If the issue persists, please come back in a moment.
            </p>

            {error.digest && (
              <p className="mt-3 font-mono text-[10px] tracking-wider text-muted-foreground/60">
                Reference: {error.digest}
              </p>
            )}

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={reset}
                className="bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Try Again
              </button>
              <Link
                href="/"
                className="border border-border/70 bg-background px-6 py-3 text-sm font-medium transition-colors hover:bg-muted/40"
              >
                Reload Hestia →
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
