"use client";

import { motion } from "framer-motion";

import { useToggleReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function AnimationToggle() {
  const [isReduced, toggleMotion] = useToggleReducedMotion();

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          onClick={toggleMotion}
          aria-label={isReduced ? "Enable animations" : "Disable animations"}
          className={`relative flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-none border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
            !isReduced
              ? "border-primary/50 bg-primary/20" // Animations ON state
              : "border-border/50 bg-muted" // Animations OFF state
          }`}
        >
          <span className="sr-only">Toggle animations</span>
          <motion.div
            className={`flex h-4 w-4 items-center justify-center rounded-none shadow-sm ${
              !isReduced
                ? "bg-primary text-primary-foreground"
                : "bg-muted-foreground text-background"
            }`}
            layout
            transition={{
              type: "spring",
              stiffness: 500,
              damping: 30,
              duration: 0.2,
            }}
            initial={false}
            animate={{
              x: !isReduced ? 18 : 4,
            }}
          >
            <span className="text-[10px] leading-none">
              {!isReduced ? "✦" : "⏸"}
            </span>
          </motion.div>
        </button>
      </TooltipTrigger>
      <TooltipContent side="bottom" align="center" sideOffset={8}>
        <p className="text-xs">
          {isReduced ? "Enable animations" : "Disable animations"}
        </p>
      </TooltipContent>
    </Tooltip>
  );
}
