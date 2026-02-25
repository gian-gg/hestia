import type { Metadata } from "next";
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
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
