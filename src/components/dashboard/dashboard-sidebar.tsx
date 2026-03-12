"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUp01Icon,
  UserIcon,
  Settings01Icon,
  Logout03Icon,
} from "@hugeicons/core-free-icons";

import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SIDEBAR_NAV, DASHBOARD_USER } from "@/constants/dashboard";

/** Shared sidebar content used by both desktop sidebar and mobile sheet. */
export function SidebarContent() {
  const pathname = usePathname();
  const isReduced = usePrefersReducedMotion();

  return (
    <>
      {/* Brand mark */}
      <div className="flex h-14 items-center gap-2.5 border-b border-border/60 px-5 sm:h-16">
        <span className="h-2 w-2 bg-primary" />
        <span className="relative inline-block overflow-hidden text-sm font-semibold tracking-[0.16em] uppercase">
          <span className="text-muted-foreground/20">Hestia</span>
          <motion.span
            className="absolute inset-0 bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #FF8C42 0%, #FF3E3E 25%, #FF6B9D 50%, #FF8C42 75%, #FF3E3E 100%)",
              backgroundSize: "200% 100%",
            }}
            animate={{
              backgroundPosition: ["200% 0%", "0% 0%"],
            }}
            transition={{
              duration: 2,
              ease: "linear",
              repeat: Number.POSITIVE_INFINITY,
            }}
          >
            Hestia
          </motion.span>
        </span>
      </div>

      {/* Accent line */}
      <div className="h-px w-full bg-primary/35" />

      {/* Navigation */}
      <nav className="flex-1 space-y-0.5 px-3 pt-4">
        <p className="mb-2 px-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground/50">
          Menu
        </p>
        {SIDEBAR_NAV.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 px-3 py-2 text-xs font-medium transition-colors duration-200",
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 border border-primary/30 bg-primary/8"
                  transition={
                    isReduced
                      ? { duration: 0 }
                      : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
                  }
                />
              )}

              <span
                className={cn(
                  "relative h-1.5 w-1.5 shrink-0",
                  isActive ? "bg-primary" : "bg-muted-foreground/40",
                )}
              />

              <span className="relative">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User section with dropdown */}
      <div className="border-t border-border/60 px-3 py-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex w-full items-center gap-2.5 rounded-none px-2 py-1.5 text-left transition-colors duration-200 hover:bg-muted/60"
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center bg-gradient-to-br from-primary/60 to-primary/20 text-[10px] font-bold text-primary-foreground">
                {DASHBOARD_USER.initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium leading-none">
                  {DASHBOARD_USER.name}
                </p>
                <p className="mt-0.5 truncate text-[10px] text-muted-foreground">
                  {DASHBOARD_USER.role}
                </p>
              </div>
              <HugeiconsIcon
                icon={ArrowUp01Icon}
                size={14}
                className="shrink-0 text-muted-foreground/50"
              />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-[196px]">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <HugeiconsIcon icon={UserIcon} size={14} />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <HugeiconsIcon icon={Settings01Icon} size={14} />
                Settings
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <HugeiconsIcon icon={Logout03Icon} size={14} />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </>
  );
}

/** Desktop sidebar — visible on lg+ screens. */
export function DashboardSidebar() {
  return (
    <aside className="relative flex h-screen w-[220px] flex-col border-r border-border/60 bg-background/72 backdrop-blur-sm">
      <SidebarContent />
    </aside>
  );
}
