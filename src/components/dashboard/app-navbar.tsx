"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Menu02Icon,
  ArrowUp01Icon,
  UserIcon,
  Settings01Icon,
  Logout03Icon,
} from "@hugeicons/core-free-icons";

import { MotionPress } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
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
import { authClient, useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);

  if (parts.length === 0) {
    return "?";
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

type AppNavbarProps = {
  isAdmin?: boolean;
};

const ADMIN_NAV_ITEM = { label: "Admin", href: "/app/admin" } as const;

export function AppNavbar({ isAdmin = false }: AppNavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();

  const displayName = session?.user.name ?? "User";
  const displayInitials = session?.user.name
    ? getInitials(session.user.name)
    : "U";
  const displayRole = session?.user.email ?? DASHBOARD_USER.role;
  const displayImage = session?.user.image ?? null;

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/get-started");
          router.refresh();
        },
      },
    });
  };

  return (
    <>
      <header className="relative z-10 border-b border-border/60 bg-background/62 backdrop-blur-sm">
        <div className="mx-auto flex h-14 w-full max-w-[92rem] items-center justify-between px-4 sm:h-16 sm:px-10">
          {/* Left — brand + nav */}
          <div className="flex items-center gap-2">
            <MotionPress>
              <Button
                asChild
                variant="outline"
                className="border-border/70 bg-background/72 px-4 uppercase tracking-[0.16em] hover:bg-background/84"
              >
                <Link href="/app/my-campaigns">
                  <span className="h-2 w-2 bg-primary" />
                  <span className="relative inline-block overflow-hidden">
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
                </Link>
              </Button>
            </MotionPress>

            {/* Desktop nav links */}
            <div className="hidden items-center gap-1 sm:flex">
              {SIDEBAR_NAV.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <MotionPress key={item.label}>
                    <Button
                      asChild
                      variant="ghost"
                      className={cn(
                        "rounded-none px-3 text-xs",
                        isActive && "text-primary",
                      )}
                    >
                      <Link href={item.href}>{item.label}</Link>
                    </Button>
                  </MotionPress>
                );
              })}
            </div>
          </div>

          {/* Right — actions */}
          <div className="flex items-center gap-2">
            {/* Admin entry — only for admins, desktop */}
            {isAdmin ? (
              <div className="hidden sm:block">
                <MotionPress>
                  <Button
                    asChild
                    variant="ghost"
                    className={cn(
                      "rounded-none px-3 text-xs",
                      (pathname === ADMIN_NAV_ITEM.href ||
                        pathname.startsWith(`${ADMIN_NAV_ITEM.href}/`)) &&
                        "text-primary",
                    )}
                  >
                    <Link href={ADMIN_NAV_ITEM.href}>Admin</Link>
                  </Button>
                </MotionPress>
              </div>
            ) : null}

            {/* Account dropdown — desktop */}
            <div className="hidden sm:block">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="flex items-center gap-2 rounded-none px-2 py-1 text-left transition-colors duration-200 hover:bg-muted/60"
                  >
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-primary/60 to-primary/20 text-[9px] font-bold text-primary-foreground">
                      {displayImage ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={displayImage}
                          alt={displayName}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        displayInitials
                      )}
                    </div>
                    <span className="text-xs font-medium">{displayName}</span>
                    <HugeiconsIcon
                      icon={ArrowUp01Icon}
                      size={12}
                      className="text-muted-foreground/50"
                    />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  side="bottom"
                  align="end"
                  className="w-[196px]"
                >
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem asChild disabled={!session?.user.id}>
                      <Link
                        href={
                          session?.user.id ? `/users/${session.user.id}` : "#"
                        }
                      >
                        <HugeiconsIcon icon={UserIcon} size={14} />
                        Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <HugeiconsIcon icon={Settings01Icon} size={14} />
                      Settings
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    variant="destructive"
                    onSelect={() => {
                      void handleSignOut();
                    }}
                  >
                    <HugeiconsIcon icon={Logout03Icon} size={14} />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Mobile menu */}
            <div className="sm:hidden">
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
                <SheetContent
                  side="right"
                  showCloseButton
                  className="w-[260px] p-0"
                >
                  <SheetTitle className="sr-only">Navigation</SheetTitle>
                  <div className="flex h-full flex-col">
                    {/* Mobile nav links */}
                    <nav className="flex-1 space-y-0.5 px-3 pt-6">
                      <p className="mb-2 px-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground/50">
                        Menu
                      </p>
                      {[
                        ...SIDEBAR_NAV,
                        ...(isAdmin ? [ADMIN_NAV_ITEM] : []),
                      ].map((item) => {
                        const isActive =
                          pathname === item.href ||
                          pathname.startsWith(`${item.href}/`);

                        return (
                          <Link
                            key={item.label}
                            href={item.href}
                            className={cn(
                              "group relative flex items-center gap-3 px-3 py-2.5 text-xs font-medium transition-colors duration-200",
                              isActive
                                ? "text-foreground"
                                : "text-muted-foreground hover:text-foreground",
                            )}
                          >
                            {isActive && (
                              <span className="absolute inset-0 border border-primary/30 bg-primary/8" />
                            )}
                            <span
                              className={cn(
                                "relative h-1.5 w-1.5 shrink-0",
                                isActive
                                  ? "bg-primary"
                                  : "bg-muted-foreground/40",
                              )}
                            />
                            <span className="relative">{item.label}</span>
                          </Link>
                        );
                      })}
                    </nav>

                    {/* Mobile user section */}
                    <div className="border-t border-border/60 px-4 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-primary/60 to-primary/20 text-[10px] font-bold text-primary-foreground">
                          {displayImage ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={displayImage}
                              alt={displayName}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            displayInitials
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium leading-none">
                            {displayName}
                          </p>
                          <p className="mt-0.5 truncate text-[10px] text-muted-foreground">
                            {displayRole}
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 space-y-1">
                        {session?.user.id ? (
                          <Link
                            href={`/users/${session.user.id}`}
                            className="flex w-full items-center gap-2 px-1 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
                          >
                            <HugeiconsIcon icon={UserIcon} size={14} />
                            Profile
                          </Link>
                        ) : (
                          <button
                            type="button"
                            className="flex w-full items-center gap-2 px-1 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
                            disabled
                          >
                            <HugeiconsIcon icon={UserIcon} size={14} />
                            Profile
                          </button>
                        )}
                        <button
                          type="button"
                          className="flex w-full items-center gap-2 px-1 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <HugeiconsIcon icon={Settings01Icon} size={14} />
                          Settings
                        </button>
                        <button
                          type="button"
                          className="flex w-full items-center gap-2 px-1 py-1.5 text-xs text-red-500 transition-colors hover:text-red-600"
                          onClick={() => {
                            void handleSignOut();
                          }}
                        >
                          <HugeiconsIcon icon={Logout03Icon} size={14} />
                          Sign out
                        </button>
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      {/* Accent line */}
      <div className="relative z-10 h-px w-full bg-primary/35" />
    </>
  );
}
