"use client";

import { useEffect, useState, type ReactNode } from "react";

type DelayedContentProps = {
  children: ReactNode;
  delayMs?: number;
};

/**
 * Client-only wrapper that delays rendering its children until
 * after the preloader has finished (default 2 000 ms).
 * Used in the server-component layout so only the wrapper is a
 * client boundary — everything inside can still be server components.
 */
export function DelayedContent({
  children,
  delayMs = 2000,
}: DelayedContentProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [delayMs]);

  if (!show) return null;

  return <>{children}</>;
}
