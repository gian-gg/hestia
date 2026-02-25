"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { MotionPress } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";

type NavbarProps = {
  shouldReduceMotion: boolean;
};

export function Navbar({ shouldReduceMotion }: NavbarProps) {
  return (
    <>
      <header className="relative z-10 border-b border-border/60 bg-background/62 backdrop-blur-sm">
        <div className="mx-auto flex h-14 w-full max-w-[92rem] items-center justify-between px-4 sm:h-16 sm:px-10">
          <MotionPress>
            <Link
              href="#"
              className="focus-visible:ring-ring inline-flex items-center gap-2 border border-border/70 bg-background/72 px-3 py-1 text-[11px] tracking-[0.16em] uppercase focus-visible:ring-2 focus-visible:outline-none"
            >
              <span className="h-2 w-2 bg-primary" />
              Hestia
            </Link>
          </MotionPress>

          <div className="flex items-center gap-2">
            <MotionPress>
              <Button variant="outline" className="rounded-none px-4">
                Active Donations
              </Button>
            </MotionPress>
            <MotionPress>
              <Button className="group relative overflow-hidden rounded-none px-4">
                <span className="relative z-10">Get Started</span>
                {!shouldReduceMotion && (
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
              </Button>
            </MotionPress>
          </div>
        </div>
      </header>

      {/* Accent line */}
      <div className="relative z-10 h-px w-full bg-primary/35" />
    </>
  );
}
