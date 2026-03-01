"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";

const STORAGE_KEY = "hestia-reduce-motion";

/* ── localStorage as an external store ─────────────────────────── */

function subscribe(cb: () => void) {
  const handler = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) cb();
  };
  window.addEventListener("storage", handler);
  // also listen for same-tab writes via custom event
  window.addEventListener(STORAGE_KEY, cb);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(STORAGE_KEY, cb);
  };
}

function getSnapshot(): boolean | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === "true") return true;
    if (v === "false") return false;
    return null; // not set yet — defer to OS pref
  } catch {
    return null;
  }
}

function getServerSnapshot(): boolean | null {
  return null;
}

/**
 * Returns `true` when animations should be disabled.
 * Priority: user toggle (localStorage) > OS prefers-reduced-motion.
 */
export function usePrefersReducedMotion(): boolean {
  const osPrefers = useReducedMotion() ?? false;
  const userPref = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  // user toggle overrides OS pref
  if (userPref !== null) return userPref;
  return osPrefers;
}

/**
 * Toggle the user's animation preference.
 * Returns `[isReduced, toggle]`.
 */
export function useToggleReducedMotion(): [boolean, () => void] {
  const current = usePrefersReducedMotion();

  const toggle = useCallback(() => {
    const next = !current;
    try {
      localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // storage full or unavailable
    }
    // notify same-tab listeners
    window.dispatchEvent(new Event(STORAGE_KEY));
  }, [current]);

  return [current, toggle];
}
