import Link from "next/link";

import { Button } from "@/components/ui/button";
import { GRAIN_TEXTURE } from "@/constants/landing";

export default function AppNotFound() {
  return (
    <section className="mx-auto flex w-full max-w-[92rem] flex-1 items-center justify-center px-4 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <h1 className="text-6xl leading-[0.9] font-bold tracking-[-0.02em] sm:text-7xl lg:text-8xl">
          <span className="relative inline-block">
            <span className="animate-gradient-x bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D,#FF8C42)] bg-[length:200%_auto] bg-clip-text text-transparent">
              404
            </span>
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-clip-text mix-blend-soft-light opacity-[0.35]"
              style={{
                backgroundImage: GRAIN_TEXTURE,
                backgroundRepeat: "repeat",
                backgroundSize: "120px 120px",
              }}
            />
          </span>
        </h1>

        <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
          We couldn&apos;t find what you were looking for in your workspace. The
          item may have been removed, or the link you followed is no longer
          valid.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" className="px-6 py-5 text-sm font-medium">
            <Link href="/app/my-donations">My Donations</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="px-6 py-5 text-sm font-medium"
          >
            <Link href="/app/my-campaigns">My Campaigns →</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
