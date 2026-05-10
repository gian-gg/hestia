"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlusSignIcon, MinusSignIcon } from "@hugeicons/core-free-icons";

import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { FAQ_ITEMS } from "@/constants/landing";

import { SectionShell } from "./section-shell";

export function Faq() {
  const shouldReduceMotion = usePrefersReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <SectionShell
      id="faq"
      index="09"
      kicker="Common questions"
      glow="left"
      title={
        <>
          Answers before{" "}
          <span className="bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D)] bg-clip-text text-transparent">
            you click donate.
          </span>
        </>
      }
    >
      <div className="mx-auto w-full max-w-3xl">
        <ul className="flex flex-col">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <li
                key={item.question}
                className="border-t border-border/60 last:border-b"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none sm:py-5"
                >
                  <span className="text-sm font-semibold tracking-[-0.005em] text-foreground sm:text-base">
                    {item.question}
                  </span>
                  <span className="grid size-6 shrink-0 place-items-center bg-foreground/[0.06] text-foreground/70 ring-1 ring-foreground/10">
                    <HugeiconsIcon
                      icon={isOpen ? MinusSignIcon : PlusSignIcon}
                      className="size-3"
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={
                        shouldReduceMotion
                          ? { height: "auto", opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        shouldReduceMotion
                          ? { height: "auto", opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }
                      }
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-10 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </SectionShell>
  );
}
