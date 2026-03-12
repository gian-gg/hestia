"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Menu02Icon } from "@hugeicons/core-free-icons";

import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SidebarContent } from "@/components/dashboard/dashboard-sidebar";

export function DashboardHeader({ title }: { title: string }) {
  return (
    <header className="flex h-14 items-center gap-3 px-4 sm:h-16 sm:px-6">
      {/* Mobile menu trigger — visible below lg */}
      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <button
              type="button"
              className="group flex h-9 w-9 items-center justify-center border border-border/70 bg-background/72 backdrop-blur-sm transition-all duration-200 hover:border-primary/40 hover:bg-primary/8"
            >
              <HugeiconsIcon
                icon={Menu02Icon}
                size={18}
                strokeWidth={1.8}
                className="text-muted-foreground transition-colors duration-200 group-hover:text-foreground"
              />
              <span className="sr-only">Open menu</span>
            </button>
          </SheetTrigger>
          <SheetContent side="left" showCloseButton className="w-[220px] p-0">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <div className="flex h-full flex-col">
              <SidebarContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <h1 className="text-xl font-semibold">{title}</h1>
    </header>
  );
}
