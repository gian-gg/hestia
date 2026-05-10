"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { MotionPress } from "@/components/motion/primitives";
import { AnimationToggle } from "@/components/motion/animation-toggle";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";

export function Navbar({
  isShowGettingStarted = true,
}: {
  isShowGettingStarted?: boolean;
}) {
  const isReduced = usePrefersReducedMotion();
  const { data: session, isPending } = useSession();
  const isAuthenticated = !isPending && Boolean(session?.user);

  return (
    <>
      <header className="relative z-10 border-b border-border/60 bg-background/62 backdrop-blur-sm">
        <div className="mx-auto flex h-14 w-full max-w-[92rem] items-center justify-between px-4 sm:h-16 sm:px-10">
          <MotionPress>
            <Button
              asChild
              variant="outline"
              className="border-border/70 bg-background/72 px-4 uppercase tracking-[0.16em] hover:bg-background/84"
            >
              <Link href="/">
                <span className="h-2 w-2 bg-primary" />
                <span className="relative inline-block overflow-hidden">
                  <span className="text-muted-foreground/20">Hestia</span>
                  <motion.span
                    className="absolute inset-0 bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg, #FF8C42 0%, #FF3E3E 25%, #FF6B9D 50%, #FF8C42 75%, #FF3E3E 100%)",
                      backgroundSize: "200% 100%",
                    }}
                    animate={{
                      backgroundPosition: ["200% 0%", "0% 0%"],
                    }}
                    transition={{
                      duration: 2,
                      ease: "linear",
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                  >
                    Hestia
                  </motion.span>
                </span>
              </Link>
            </Button>
          </MotionPress>

          <div className="flex items-center gap-2">
            {/* Nav buttons — desktop only */}
            <div className="hidden items-center gap-2 sm:flex">
              <MotionPress>
                <Button asChild variant="outline" className="rounded-none px-4">
                  <Link href="/campaigns">Active Campaigns</Link>
                </Button>
              </MotionPress>
              {isShowGettingStarted && (
                <MotionPress>
                  <Button
                    asChild
                    className="group relative overflow-hidden rounded-none px-4"
                  >
                    <Link
                      href={
                        isAuthenticated ? "/app/my-campaigns" : "/get-started"
                      }
                    >
                      <span className="relative z-10">
                        {isAuthenticated ? "Open dashboard" : "Get Started"}
                      </span>
                      {!isReduced && (
                        <motion.span
                          aria-hidden
                          className="absolute inset-0 z-0 bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.22)_50%,transparent_75%)]"
                          animate={{ x: ["-100%", "200%"] }}
                          transition={{
                            duration: 2.2,
                            repeat: Number.POSITIVE_INFINITY,
                            repeatDelay: 4,
                            ease: "easeInOut",
                          }}
                        />
                      )}
                    </Link>
                  </Button>
                </MotionPress>
              )}
            </div>

            <div className="hidden h-5 w-px bg-border/60 sm:block" />

            {/* Animation toggle — always visible, styled as a switch */}
            <AnimationToggle />
          </div>
        </div>
      </header>

      {/* Accent line */}
      <div className="relative z-10 h-px w-full bg-primary/35" />
    </>
  );
}
