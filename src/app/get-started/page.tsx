import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Image from "next/image";

import { MotionPage } from "@/components/motion/primitives";
import { AnimatedGradientBackground } from "@/components/visuals/animated-gradient-background";
import { Navbar } from "@/components/shared/navbar";
import { AuthCard } from "@/components/auth/auth-card";
import { GRAIN_TEXTURE } from "@/constants/landing";
import { auth } from "@/lib/auth";

export default async function GetStartedPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (session) {
    redirect("/app/my-donations");
  }

  return (
    <MotionPage className="relative flex min-h-screen flex-col bg-background text-foreground">
      <AnimatedGradientBackground variant="community" />
      <Navbar />

      <section className="relative z-10 flex flex-1 flex-col lg:flex-row">
        {/* Left — Background image panel */}
        <div className="relative hidden flex-1 overflow-hidden border-r border-border/60 lg:block">
          <Image
            src="/getting-started-background.jpg"
            alt="Hands holding coins with a note reading Make a Change"
            fill
            className="object-cover"
            priority
            sizes="50vw"
          />

          {/* Warm overlay to blend with brand palette */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-background/60"
          />

          {/* Grain texture overlay */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.12] mix-blend-soft-light"
            style={{
              backgroundImage: GRAIN_TEXTURE,
              backgroundRepeat: "repeat",
              backgroundSize: "180px 180px",
            }}
          />

          {/* Bottom text overlay */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent px-10 pb-10 pt-20">
            <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-white/60">
              Community giving
            </p>
            <p className="mt-2 max-w-md text-2xl leading-[0.92] font-bold tracking-[-0.02em] text-white">
              Every peso tracked.
              <br />
              Every family reached.
            </p>
          </div>
        </div>

        {/* Right — Auth card */}
        <div className="flex flex-1 items-center justify-center px-4 py-16 sm:px-10 lg:max-w-xl">
          <AuthCard showDemoButton={Boolean(process.env.DEMO_USER_ID)} />
        </div>

        {/* Mobile: background image shown as a subtle header strip */}
        <div className="pointer-events-none absolute inset-0 -z-[1] lg:hidden">
          <Image
            src="/getting-started-background.jpg"
            alt=""
            fill
            className="object-cover opacity-[0.06]"
            sizes="100vw"
          />
        </div>
      </section>
    </MotionPage>
  );
}
