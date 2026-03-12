"use client";

import { MotionPage } from "@/components/motion/primitives";
import { AnimatedGradientBackground } from "@/components/visuals/animated-gradient-background";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/landing/footer";

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <MotionPage className="relative flex h-screen flex-col bg-background text-foreground">
      <AnimatedGradientBackground variant="community" />

      <div className="relative z-10">
        <Navbar isShowGettingStarted={false} />
      </div>

      <div className="relative z-10 flex-1 overflow-y-auto">
        {children}
        <Footer />
      </div>
    </MotionPage>
  );
}
