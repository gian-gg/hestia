"use client";

import { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CharityIcon,
  CheckmarkCircle02Icon,
  CopyLinkIcon,
  Flag03Icon,
  Share01Icon,
  ShieldUserIcon,
  Tick02Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";

import { Footer } from "@/components/landing/footer";
import { MotionPage } from "@/components/motion/primitives";
import { Navbar } from "@/components/shared/navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PublicDonationActivity } from "@/components/users/public-donation-activity";
import { AnimatedGradientBackground } from "@/components/visuals/animated-gradient-background";
import { GRAIN_TEXTURE } from "@/constants/landing";

import type { Organization } from "@/lib/organizations";
import type { PublicUser } from "@/lib/users";
import type { PublicDonationActivity as PublicDonationActivityItem } from "@/types/user-profile";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatJoined(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

type PublicUserPageProps = {
  user: PublicUser;
  organization: Organization | null;
  donations: readonly PublicDonationActivityItem[];
};

export function PublicUserPage({
  user,
  organization,
  donations,
}: PublicUserPageProps) {
  const [copied, setCopied] = useState(false);

  const showOrgLink =
    organization !== null && organization.verificationStatus === "approved";

  async function handleShare() {
    if (typeof window === "undefined") return;
    const url = window.location.href;
    const shareData = {
      title: `${user.name} on Hestia`,
      text: `${user.name} on Hestia.`,
      url,
    };
    if (typeof navigator.share === "function") {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or share failed — fall through to copy.
      }
    }
    await copyLink();
  }

  async function copyLink() {
    if (typeof window === "undefined") return;
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked — silently no-op.
    }
  }

  return (
    <MotionPage className="relative flex min-h-screen flex-col bg-background text-foreground">
      <AnimatedGradientBackground variant="community" />
      <Navbar />

      <section className="relative z-10 flex-1 px-4 py-8 sm:px-10 sm:py-12">
        <div className="mx-auto max-w-5xl space-y-8">
          {/* ── Hero ─────────────────────────────────────────────────── */}
          <div className="relative isolate flex flex-col overflow-hidden border border-border/60 bg-background">
            <div className="relative h-32 overflow-hidden bg-gradient-to-br from-primary/30 via-primary/10 to-background sm:h-44">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.10] mix-blend-soft-light"
                style={{
                  backgroundImage: GRAIN_TEXTURE,
                  backgroundRepeat: "repeat",
                  backgroundSize: "180px 180px",
                }}
              />
            </div>

            <div className="px-6 pb-8 sm:px-10 sm:pb-10">
              <div className="ring-foreground/10 relative -mt-12 size-24 overflow-hidden border border-border/60 bg-background ring-1 sm:-mt-16 sm:size-28">
                {user.image ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={user.image}
                    alt={`${user.name} avatar`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/60 to-primary/20 text-base font-bold text-primary-foreground sm:text-lg">
                    {getInitials(user.name)}
                  </div>
                )}
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h1 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                    {user.name}
                  </h1>
                  <span className="inline-flex items-center gap-1.5 border border-border/60 bg-muted/40 px-2 py-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-muted-foreground">
                    <HugeiconsIcon icon={UserIcon} size={11} strokeWidth={2} />
                    Donor
                  </span>
                </div>

                <p className="text-xs text-muted-foreground">
                  Joined {formatJoined(user.createdAt)}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <Button
                    type="button"
                    size="sm"
                    className="gap-2"
                    onClick={() => {
                      void handleShare();
                    }}
                  >
                    <HugeiconsIcon
                      icon={Share01Icon}
                      size={14}
                      strokeWidth={2}
                    />
                    Share
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="gap-2"
                    onClick={() => {
                      void copyLink();
                    }}
                  >
                    <HugeiconsIcon
                      icon={copied ? Tick02Icon : CopyLinkIcon}
                      size={14}
                      strokeWidth={2}
                      className={copied ? "text-primary" : undefined}
                    />
                    {copied ? "Link copied" : "Copy link"}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="gap-2 text-muted-foreground"
                    disabled
                    title="Reporting coming soon"
                  >
                    <HugeiconsIcon
                      icon={Flag03Icon}
                      size={14}
                      strokeWidth={2}
                    />
                    Report
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* ── Organization cross-link ──────────────────────────────── */}
          {showOrgLink && organization ? (
            <div className="space-y-3">
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-primary/80">
                Runs an organization
              </p>
              <Link
                href={`/organization/${organization.id}`}
                className="ring-foreground/5 hover:bg-muted/30 group/orgrow flex items-center gap-4 border border-border/60 bg-background p-4 ring-1 transition-colors sm:p-5"
              >
                <div className="ring-foreground/10 flex size-12 shrink-0 items-center justify-center overflow-hidden border border-border/60 bg-background ring-1 sm:size-14">
                  {organization.iconUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={organization.iconUrl}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <HugeiconsIcon
                      icon={ShieldUserIcon}
                      size={20}
                      strokeWidth={1.6}
                      className="text-muted-foreground"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <p className="truncate text-sm font-semibold tracking-[-0.01em]">
                      {organization.name}
                    </p>
                    <span className="inline-flex items-center gap-1.5 border border-primary/40 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-primary">
                      <HugeiconsIcon
                        icon={CheckmarkCircle02Icon}
                        size={11}
                        strokeWidth={2.4}
                      />
                      Verified organization
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    View {organization.name}&apos;s public profile and live
                    campaigns.
                  </p>
                </div>

                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={14}
                  strokeWidth={2}
                  className="shrink-0 text-muted-foreground transition-transform group-hover/orgrow:translate-x-0.5"
                />
              </Link>
            </div>
          ) : null}

          {/* ── Donations ────────────────────────────────────────────── */}
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-primary/80">
                Donations
              </p>
              <h2 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                Public donation history from {user.name}
              </h2>
            </div>

            {donations.length === 0 ? (
              <Card className="flex flex-col items-center gap-3 p-10 text-center">
                <div
                  aria-hidden
                  className="flex size-10 items-center justify-center border border-border/60 bg-background/60 text-muted-foreground"
                >
                  <HugeiconsIcon
                    icon={CharityIcon}
                    size={20}
                    strokeWidth={1.6}
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold">No donations yet</p>
                  <p className="max-w-md text-xs text-muted-foreground">
                    Donations made by {user.name} will appear here as soon as
                    they happen.
                  </p>
                </div>
              </Card>
            ) : (
              <PublicDonationActivity donations={donations} />
            )}
          </div>

          {/* Tiny back link */}
          <p className="text-xs text-muted-foreground">
            <Link
              href="/campaigns"
              className="underline-offset-4 hover:underline"
            >
              ← Browse campaigns
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </MotionPage>
  );
}
