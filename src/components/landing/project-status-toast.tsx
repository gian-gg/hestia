"use client";

import { useEffect, useState } from "react";
import { Toast as ToastPrimitive } from "radix-ui";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { PROJECT_STATUS_TOAST, GRAIN_TEXTURE } from "@/constants/landing";
import { cn } from "@/lib/utils";

export function ProjectStatusToast() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, PROJECT_STATUS_TOAST.delayMs);

    return () => clearTimeout(timer);
  }, []);

  return (
    <ToastPrimitive.Provider
      duration={PROJECT_STATUS_TOAST.durationMs}
      swipeDirection="right"
    >
      <ToastPrimitive.Root
        open={open}
        onOpenChange={setOpen}
        className={cn(
          "group pointer-events-auto relative w-full overflow-hidden border border-white/70 bg-background/78 shadow-[12px_12px_0_rgba(255,112,72,0.16)] backdrop-blur-xl",
          "data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0",
          "data-closed:slide-out-to-right-full data-open:slide-in-from-bottom-8 sm:data-open:slide-in-from-right-full",
          "data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)]",
          "transition-transform",
        )}
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-90"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,140,66,0.18) 0%, rgba(255,62,62,0.1) 36%, rgba(255,255,255,0.76) 100%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.16] mix-blend-soft-light"
          style={{
            backgroundImage: GRAIN_TEXTURE,
            backgroundRepeat: "repeat",
            backgroundSize: "180px 180px",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-x-5 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,62,62,0.9),rgba(255,140,66,0.7),transparent)]"
        />

        <div className="relative p-4 sm:p-5">
          <div className="min-w-0">
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-primary/80">
                  {PROJECT_STATUS_TOAST.eyebrow}
                </p>
                <ToastPrimitive.Title className="mt-1 text-sm font-semibold tracking-[-0.02em] text-foreground sm:text-[0.96rem]">
                  {PROJECT_STATUS_TOAST.title}
                </ToastPrimitive.Title>
              </div>

              <ToastPrimitive.Close className="text-muted-foreground/70 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 flex size-8 shrink-0 items-center justify-center border border-transparent bg-white/45 outline-none transition-colors focus-visible:ring-1">
                <HugeiconsIcon
                  icon={Cancel01Icon}
                  strokeWidth={2}
                  className="size-4"
                />
                <span className="sr-only">Dismiss</span>
              </ToastPrimitive.Close>
            </div>

            <ToastPrimitive.Description className="mt-2 max-w-[28ch] text-xs leading-relaxed text-foreground/72 sm:max-w-[34ch] sm:text-[0.8rem]">
              {PROJECT_STATUS_TOAST.description}
            </ToastPrimitive.Description>

            <div className="mt-3 flex items-center gap-2">
              <span className="inline-flex items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-foreground/60">
                <span className="relative flex size-2 items-center justify-center">
                  <span className="absolute size-2 bg-emerald-500/20" />
                  <span className="size-1.5 bg-emerald-500" />
                </span>
                {PROJECT_STATUS_TOAST.meta}
              </span>
              <span className="h-px flex-1 bg-[linear-gradient(90deg,rgba(255,62,62,0.18),rgba(255,140,66,0.4),transparent)]" />
            </div>
          </div>
        </div>
      </ToastPrimitive.Root>

      <ToastPrimitive.Viewport className="fixed inset-x-4 bottom-4 z-[120] flex w-auto max-w-none list-none outline-none sm:right-6 sm:bottom-6 sm:left-auto sm:w-[24rem]" />
    </ToastPrimitive.Provider>
  );
}
