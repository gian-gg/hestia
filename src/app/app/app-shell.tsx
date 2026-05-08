"use client";

import { MotionPage } from "@/components/motion/primitives";
import { AnimatedGradientBackground } from "@/components/visuals/animated-gradient-background";
import { AppNavbar } from "@/components/dashboard/app-navbar";
import { Footer } from "@/components/landing/footer";

type AppShellProps = Readonly<{
  children: React.ReactNode;
  isAdmin?: boolean;
}>;

export function AppShell({ children, isAdmin = false }: AppShellProps) {
  return (
    <MotionPage className="relative flex h-screen flex-col bg-background text-foreground">
      <AnimatedGradientBackground variant="community" />

      <div className="relative z-10">
        <AppNavbar isAdmin={isAdmin} />
      </div>

      <div className="relative z-10 flex flex-1 flex-col overflow-y-auto">
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
      </div>
    </MotionPage>
  );
}
