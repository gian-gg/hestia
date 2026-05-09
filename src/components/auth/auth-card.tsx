"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import { GRAIN_TEXTURE } from "@/constants/landing";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { GoogleLogo } from "@/components/auth/google-logo";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { signInAsDemo } from "@/app/get-started/actions";

interface AuthCardProps {
  showDemoButton?: boolean;
}

export function AuthCard({ showDemoButton = false }: AuthCardProps) {
  const isReduced = usePrefersReducedMotion();
  const [isPending, setIsPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setErrorMessage(null);
    setIsPending(true);

    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/app/my-donations",
      });
    } catch {
      setIsPending(false);
      setErrorMessage("Could not start Google sign-in. Try again.");
    }
  };

  return (
    <motion.div
      className="flex h-full w-full flex-col items-center justify-center px-8 sm:px-16 lg:px-20"
      initial={
        isReduced
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 20, filter: "blur(10px)" }
      }
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={
        isReduced
          ? { duration: 0 }
          : {
              duration: 0.8,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }
      }
    >
      {/* Grain overlay for the panel */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.08] mix-blend-soft-light"
        style={{
          backgroundImage: GRAIN_TEXTURE,
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
        }}
      />

      {/* Shimmer sweep */}
      {!isReduced && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage:
              "linear-gradient(115deg, transparent 30%, rgba(255,188,149,0.1) 50%, transparent 72%)",
            backgroundSize: "220% 100%",
          }}
          animate={{
            backgroundPositionX: ["125%", "-25%"],
          }}
          transition={{
            duration: 7,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      )}

      <div className="relative z-[1] flex w-full max-w-sm flex-col items-center">
        {/* Brand mark */}
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 bg-primary" />
          <span className="relative inline-block overflow-hidden text-lg font-semibold tracking-[0.18em] uppercase">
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
        </div>

        {/* Heading */}
        <h1 className="mt-6 text-center text-2xl leading-[0.92] font-bold tracking-[-0.02em] sm:text-3xl">
          Get started
        </h1>

        {/* Tagline */}
        <p className="mt-3 text-center text-sm text-muted-foreground">
          Sign in to track your impact and join the community.
        </p>

        {/* Google sign-in button */}
        <Button
          variant="outline"
          size="lg"
          disabled={isPending}
          className="mt-10 w-full gap-3 border-border/70 bg-background/80 px-6 py-5 text-sm font-medium hover:bg-background/95"
          onClick={() => {
            void handleGoogleSignIn();
          }}
        >
          <GoogleLogo />
          {isPending ? "Redirecting…" : "Continue with Google"}
        </Button>

        {errorMessage && (
          <p role="alert" className="mt-3 text-center text-xs text-destructive">
            {errorMessage}
          </p>
        )}

        {/* Divider */}
        <div className="mt-8 flex w-full items-center gap-4">
          <span className="h-px flex-1 bg-border/50" />
          <span className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground/60">
            or
          </span>
          <span className="h-px flex-1 bg-border/50" />
        </div>

        {/* Demo sign-in or browse link */}
        {showDemoButton ? (
          <form action={signInAsDemo} className="mt-4 w-full">
            <Button
              type="submit"
              variant="ghost"
              className="w-full text-xs text-muted-foreground hover:text-foreground"
            >
              Sign in as Demo User →
            </Button>
          </form>
        ) : (
          <Button
            asChild
            variant="ghost"
            className="mt-4 text-xs text-muted-foreground hover:text-foreground"
          >
            <Link href="/campaigns">Browse Active Campaigns →</Link>
          </Button>
        )}

        {/* Footer note */}
        <p className="mt-14 max-w-xs text-center text-[10px] leading-relaxed text-muted-foreground/50">
          By continuing, you agree to Hestia&apos;s{" "}
          <span className="underline underline-offset-2">Terms of Service</span>{" "}
          and{" "}
          <span className="underline underline-offset-2">Privacy Policy</span>.
        </p>
      </div>
    </motion.div>
  );
}
