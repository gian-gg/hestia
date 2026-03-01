import type { Metadata } from "next";
import { DelayedContent } from "@/components/motion/delayed-content";
import { Preloader } from "@/components/landing/preloader";
import { ProjectStatusToast } from "@/components/landing/project-status-toast";
import "@/globals.css";

export const metadata: Metadata = {
  title: "Hestia",
  description:
    "Transparent aid delivery for communities — verified in real time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Preloader />
        <DelayedContent>{children}</DelayedContent>
        <ProjectStatusToast />
      </body>
    </html>
  );
}
