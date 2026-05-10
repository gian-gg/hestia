"use client";

import { type MouseEvent, useCallback, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  type Variants,
} from "framer-motion";
import Link from "next/link";

import { GRAIN_TEXTURE } from "@/constants/landing";
import { BentoDashboard } from "@/components/landing/bento-dashboard";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { useSession } from "@/lib/auth-client";

export function HeroSection() {
  const shouldReduceMotion = usePrefersReducedMotion();
  const { data: session, isPending: isSessionPending } = useSession();
  const isAuthenticated = !isSessionPending && Boolean(session?.user);

  /* Cursor glow tracking */
  const heroRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const springX = useSpring(mouseX, { stiffness: 160, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 160, damping: 30 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      if (shouldReduceMotion || !heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    },
    [shouldReduceMotion, mouseX, mouseY],
  );

  /* Stagger variants */
  const headlineContainer = useMemo<Variants>(
    () => ({
      hidden: {},
      visible: {
        transition: shouldReduceMotion
          ? {}
          : {
              delayChildren: 0.08,
              staggerChildren: 0.13,
            },
      },
    }),
    [shouldReduceMotion],
  );

  const headlineLine = useMemo<Variants>(
    () => ({
      hidden: shouldReduceMotion
        ? { opacity: 1, y: 0, filter: "blur(0px)" }
        : { opacity: 0, y: 24, filter: "blur(10px)" },
      visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: shouldReduceMotion
          ? { duration: 0 }
          : {
              duration: 0.74,
              ease: [0.22, 1, 0.36, 1],
            },
      },
    }),
    [shouldReduceMotion],
  );

  return (
    <>
      {/* Top-level ambient glow */}
      {shouldReduceMotion ? (
        <div
          aria-hidden
          className="pointer-events-none absolute -top-72 left-1/2 z-0 h-[56rem] w-[76rem] -translate-x-1/2 bg-[radial-gradient(circle,rgba(255,62,62,0.34)_0%,rgba(255,62,62,0.14)_34%,rgba(255,62,62,0)_72%)]"
        />
      ) : (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -top-72 left-1/2 z-0 h-[56rem] w-[76rem] -translate-x-1/2 bg-[radial-gradient(circle,rgba(255,62,62,0.34)_0%,rgba(255,62,62,0.14)_34%,rgba(255,62,62,0)_72%)]"
          animate={{
            y: [0, 22, 0],
            x: [0, -16, 0],
            scale: [1, 1.05, 1],
            opacity: [0.75, 1, 0.75],
          }}
          transition={{
            duration: 12,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      )}

      <section
        ref={heroRef}
        className="relative z-10 flex flex-1 items-center border-b border-border/60"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {/* Background blobs */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {shouldReduceMotion ? (
            <>
              <div
                className="absolute h-72 w-72 bg-[radial-gradient(circle,rgba(255,122,122,0.24)_0%,rgba(255,122,122,0)_72%)]"
                style={{ left: "18%", top: "34%" }}
              />
              <div
                className="absolute h-80 w-80 bg-[radial-gradient(circle,rgba(255,186,120,0.22)_0%,rgba(255,186,120,0)_74%)]"
                style={{ left: "74%", top: "22%" }}
              />
              <div
                className="absolute h-[24rem] w-[44rem] bg-[radial-gradient(ellipse_at_center,rgba(148,124,255,0.2)_0%,rgba(148,124,255,0)_76%)]"
                style={{ left: "calc(50% - 22rem)", top: "56%" }}
              />
              <div
                className="absolute h-64 w-64 bg-[radial-gradient(circle,rgba(114,226,173,0.2)_0%,rgba(114,226,173,0)_72%)]"
                style={{ left: "calc(50% + 9rem)", top: "62%" }}
              />
            </>
          ) : (
            <>
              <motion.div
                className="absolute h-72 w-72 transform-gpu will-change-transform bg-[radial-gradient(circle,rgba(255,122,122,0.24)_0%,rgba(255,122,122,0)_72%)]"
                style={{ left: "18%", top: "34%" }}
                animate={{
                  x: [0, 62, -44, 0],
                  y: [0, -38, 26, 0],
                  scale: [1, 1.1, 0.97, 1],
                  rotate: [0, 4, -3, 0],
                  opacity: [0.32, 0.56, 0.38, 0.32],
                }}
                transition={{
                  duration: 9.5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute h-80 w-80 transform-gpu will-change-transform bg-[radial-gradient(circle,rgba(255,186,120,0.22)_0%,rgba(255,186,120,0)_74%)]"
                style={{ left: "74%", top: "22%" }}
                animate={{
                  x: [0, -58, 36, 0],
                  y: [0, 34, -22, 0],
                  scale: [1, 1.09, 0.98, 1],
                  rotate: [0, -5, 3, 0],
                  opacity: [0.3, 0.52, 0.34, 0.3],
                }}
                transition={{
                  duration: 10.5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute h-[24rem] w-[44rem] transform-gpu will-change-transform bg-[radial-gradient(ellipse_at_center,rgba(148,124,255,0.2)_0%,rgba(148,124,255,0)_76%)]"
                style={{ left: "calc(50% - 22rem)", top: "56%" }}
                animate={{
                  x: [0, 44, -30, 0],
                  y: [0, -28, 18, 0],
                  scale: [1, 1.06, 0.98, 1],
                  rotate: [0, 2.5, -2, 0],
                  opacity: [0.28, 0.46, 0.32, 0.28],
                }}
                transition={{
                  duration: 11.5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute h-64 w-64 transform-gpu will-change-transform bg-[radial-gradient(circle,rgba(114,226,173,0.2)_0%,rgba(114,226,173,0)_72%)]"
                style={{ left: "calc(50% + 9rem)", top: "62%" }}
                animate={{
                  x: [0, -42, 28, 0],
                  y: [0, -32, 20, 0],
                  scale: [1, 1.08, 0.97, 1],
                  rotate: [0, -4, 3, 0],
                  opacity: [0.24, 0.4, 0.28, 0.24],
                }}
                transition={{
                  duration: 8.8,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
            </>
          )}
        </div>

        {/* Grain overlay */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[1] opacity-[0.14] mix-blend-soft-light"
          style={{
            backgroundImage: GRAIN_TEXTURE,
            backgroundRepeat: "repeat",
            backgroundSize: "220px 220px",
          }}
        />

        {/* Cursor-following glow */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute z-[2] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(255,120,80,0.1)_0%,transparent_70%)] transform-gpu will-change-transform"
            style={{
              left: springX,
              top: springY,
              x: "-50%",
              y: "-50%",
            }}
            animate={{ opacity: isHovering ? 1 : 0 }}
            transition={{ opacity: { duration: 0.4 } }}
          />
        )}

        {/* Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-8 text-center sm:px-10 sm:py-10 lg:py-14">
          <div className="space-y-5">
            {/* Headline */}
            <motion.h1
              className="mx-auto max-w-5xl text-5xl leading-[0.92] font-bold tracking-[-0.02em] text-balance text-black sm:text-6xl lg:text-[5.2rem]"
              initial="hidden"
              animate="visible"
              variants={headlineContainer}
            >
              <motion.span className="block" variants={headlineLine}>
                Every donation
              </motion.span>
              <motion.span className="block" variants={headlineLine}>
                tells a verified
              </motion.span>
              <motion.span className="block" variants={headlineLine}>
                <span className="relative inline-block">
                  <span className="animate-gradient-x bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D,#FF8C42)] bg-[length:200%_auto] bg-clip-text text-transparent">
                    community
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
                </span>{" "}
                story.
              </motion.span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="mx-auto max-w-xl text-xs leading-relaxed text-muted-foreground sm:text-sm"
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 14, filter: "blur(6px)" }
              }
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.66,
                      delay: 0.26,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
            >
              Track every peso from donor to family — verified, transparent, and
              delivered in real time across your community.
            </motion.p>

            {/* Mobile CTA buttons — hidden on desktop where they appear in the navbar */}
            <motion.div
              className="flex items-center justify-center gap-2 sm:hidden"
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 10, filter: "blur(4px)" }
              }
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.56,
                      delay: 0.36,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
            >
              <Button asChild variant="secondary" className="rounded-none px-4">
                <Link href="/campaigns">Active Campaigns</Link>
              </Button>
              <Button
                asChild
                className="group relative overflow-hidden rounded-none px-4"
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
            </motion.div>

            {/* Bento Dashboard Card */}
            <BentoDashboard shouldReduceMotion={shouldReduceMotion} />
          </div>
        </div>
      </section>
    </>
  );
}
