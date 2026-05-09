import Link from "next/link";

import { MotionPage } from "@/components/motion/primitives";
import { AnimatedGradientBackground } from "@/components/visuals/animated-gradient-background";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/landing/footer";
import { Button } from "@/components/ui/button";
import { GRAIN_TEXTURE } from "@/constants/landing";

export default function NotFound() {
  return (
    <MotionPage className="relative flex min-h-screen flex-col bg-background text-foreground">
      <AnimatedGradientBackground variant="community" />
      <Navbar />

      <section className="relative z-10 flex flex-1 items-center justify-center px-4 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <h1 className="text-7xl leading-[0.9] font-bold tracking-[-0.02em] sm:text-8xl lg:text-9xl">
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

          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            We couldn&apos;t find the page you were looking for. It may have
            been moved, retired, or the link you followed is no longer valid.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="px-6 py-5 text-sm font-medium">
              <Link href="/">Back to Home</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="px-6 py-5 text-sm font-medium"
            >
              <Link href="/campaigns">Browse Campaigns →</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </MotionPage>
  );
}
