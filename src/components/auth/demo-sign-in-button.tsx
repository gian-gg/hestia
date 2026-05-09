"use client";

import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";

export function DemoSignInButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant="ghost"
      disabled={pending}
      className="w-full text-xs text-muted-foreground hover:text-foreground"
    >
      {pending ? "Signing in…" : "Sign in as Demo User →"}
    </Button>
  );
}
