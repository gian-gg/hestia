"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { useSession } from "@/lib/auth-client";
import { GRAIN_TEXTURE } from "@/constants/landing";

export function FinalCta() {
  const shouldReduceMotion = usePrefersReducedMotion();
  const { data: session, isPending } = useSession();
  const isAuthenticated = !isPending && Boolean(session?.user);

  return (
    <section className="relative z-10 overflow-hidden border-b border-border/60">
      {/* Multi-orbit ambient glows */}
      {shouldReduceMotion ? (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[42rem] w-[68rem] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,62,62,0.26)_0%,rgba(255,62,62,0)_70%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 bg-[radial-gradient(circle,rgba(255,140,66,0.22)_0%,rgba(255,140,66,0)_72%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-32 bottom-1/4 h-80 w-80 bg-[radial-gradient(circle,rgba(255,107,157,0.22)_0%,rgba(255,107,157,0)_72%)]"
          />
        </>
      ) : (
        <>
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[42rem] w-[68rem] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,62,62,0.26)_0%,rgba(255,62,62,0)_70%)] transform-gpu will-change-transform"
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 11,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 bg-[radial-gradient(circle,rgba(255,140,66,0.26)_0%,rgba(255,140,66,0)_72%)] transform-gpu will-change-transform"
            animate={{
              x: [0, 60, -20, 0],
              y: [0, -36, 24, 0],
              scale: [1, 1.12, 0.96, 1],
              opacity: [0.5, 0.85, 0.55, 0.5],
            }}
            transition={{
              duration: 13,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -right-32 bottom-1/4 h-80 w-80 bg-[radial-gradient(circle,rgba(255,107,157,0.26)_0%,rgba(255,107,157,0)_72%)] transform-gpu will-change-transform"
            animate={{
              x: [0, -54, 28, 0],
              y: [0, 30, -22, 0],
              scale: [1, 1.1, 0.97, 1],
              opacity: [0.45, 0.78, 0.5, 0.45],
            }}
            transition={{
              duration: 15,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        </>
      )}

      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.1] mix-blend-soft-light"
        style={{
          backgroundImage: GRAIN_TEXTURE,
          backgroundRepeat: "repeat",
          backgroundSize: "240px 240px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[92rem] px-4 py-24 sm:px-10 sm:py-28 lg:py-32">
        <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-7 text-center">
          <motion.span
            className="flex items-center gap-2.5 bg-background/70 px-3 py-1.5 text-[10px] font-semibold tracking-[0.22em] uppercase text-foreground/80 ring-1 ring-foreground/10 backdrop-blur-sm"
            initial={
              shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <span className="relative flex size-2">
              <span
                aria-hidden
                className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60"
              />
              <span className="relative size-2 rounded-full bg-emerald-500" />
            </span>
            Build your community&apos;s glass box
          </motion.span>

          <motion.h2
            className="text-5xl leading-[0.94] font-bold tracking-[-0.03em] text-balance text-foreground sm:text-6xl lg:text-[5.25rem]"
            initial={
              shouldReduceMotion
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 28, filter: "blur(10px)" }
            }
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }
            }
          >
            Stop asking donors to{" "}
            <span className="relative inline-block">
              <span className="animate-gradient-x bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D,#FF8C42)] bg-[length:200%_auto] bg-clip-text text-transparent">
                trust you blindly.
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
          </motion.h2>

          <motion.p
            className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base"
            initial={
              shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }
            }
          >
            Verified organizations. Real-time tracking. Auto-recap. Hestia gives
            both sides of the donation a receipt that holds up.
          </motion.p>

          <motion.div
            className="mt-2 flex flex-col items-center gap-2 sm:flex-row sm:gap-3"
            initial={
              shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <Button
              asChild
              size="lg"
              className="group relative overflow-hidden rounded-none px-6 shadow-[0_18px_48px_-18px_rgba(255,62,62,0.55)]"
            >
              <Link
                href={isAuthenticated ? "/app/my-campaigns" : "/get-started"}
              >
                <span className="relative z-10">
                  {isAuthenticated ? "Open dashboard" : "Get Started"}
                </span>
                {!shouldReduceMotion && (
                  <motion.span
                    aria-hidden
                    className="absolute inset-0 z-0 bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.32)_50%,transparent_75%)]"
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{
                      duration: 2.4,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 3.4,
                      ease: "easeInOut",
                    }}
                  />
                )}
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-none px-6 backdrop-blur-sm"
            >
              <Link href="/campaigns">Browse active campaigns</Link>
            </Button>
          </motion.div>

          <p className="mt-4 text-[10px] tracking-[0.22em] uppercase text-muted-foreground">
            No platform fee · Verified orgs only · Public ledger by default
          </p>
        </div>
      </div>
    </section>
  );
}
