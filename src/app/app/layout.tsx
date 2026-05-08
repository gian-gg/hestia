import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { isAdminEmail } from "@/lib/admin";
import { auth } from "@/lib/auth";

import { AppShell } from "./app-shell";

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/get-started");
  }

  const isAdmin = isAdminEmail(session.user.email);

  return <AppShell isAdmin={isAdmin}>{children}</AppShell>;
}
