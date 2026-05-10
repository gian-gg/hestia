"use client";

import { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  CopyLinkIcon,
  Facebook01Icon,
  Flag03Icon,
  Globe02Icon,
  InstagramIcon,
  Megaphone01Icon,
  NewTwitterIcon,
  Share01Icon,
  ShieldUserIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";

import { DonationCard } from "@/components/campaigns/donation-card";
import { Footer } from "@/components/landing/footer";
import {
  MotionItem,
  MotionPage,
  MotionStagger,
} from "@/components/motion/primitives";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { Navbar } from "@/components/shared/navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AnimatedGradientBackground } from "@/components/visuals/animated-gradient-background";
import { GRAIN_TEXTURE } from "@/constants/landing";
import type { ActiveDonation } from "@/constants/campaigns";

import type { Organization } from "@/lib/organizations";

type SocialLink = {
  href: string;
  icon: typeof Globe02Icon;
  label: string;
};

function buildSocials(org: Organization): SocialLink[] {
  const socials: SocialLink[] = [];
  if (org.website) {
    socials.push({ href: org.website, icon: Globe02Icon, label: "Website" });
  }
  if (org.facebook) {
    socials.push({
      href: org.facebook,
      icon: Facebook01Icon,
      label: "Facebook",
    });
  }
  if (org.twitterX) {
    socials.push({
      href: org.twitterX,
      icon: NewTwitterIcon,
      label: "Twitter / X",
    });
  }
  if (org.instagram) {
    socials.push({
      href: org.instagram,
      icon: InstagramIcon,
      label: "Instagram",
    });
  }
  return socials;
}

type PublicOrganizationPageProps = {
  organization: Organization;
  campaigns: readonly ActiveDonation[];
};

export function PublicOrganizationPage({
  organization,
  campaigns,
}: PublicOrganizationPageProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const socials = buildSocials(organization);
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    if (typeof window === "undefined") return;
    const url = window.location.href;
    const shareData = {
      title: `${organization.name} on Hestia`,
      text: `Support ${organization.name} on Hestia.`,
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
            <div className="relative h-44 overflow-hidden bg-gradient-to-br from-primary/40 via-primary/15 to-background sm:h-56">
              {organization.bannerUrl ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={organization.bannerUrl}
                    alt=""
                    aria-hidden
                    className="absolute inset-0 h-full w-full object-cover opacity-40"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/10"
                  />
                </>
              ) : null}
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
                {organization.iconUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={organization.iconUrl}
                    alt={`${organization.name} icon`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                    <HugeiconsIcon
                      icon={ShieldUserIcon}
                      size={32}
                      strokeWidth={1.6}
                    />
                  </div>
                )}
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h1 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                    {organization.name}
                  </h1>
                  <span className="inline-flex items-center gap-1.5 border border-primary/40 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-primary">
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      size={11}
                      strokeWidth={2.4}
                    />
                    Verified organization
                  </span>
                </div>

                {organization.bio ? (
                  <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {organization.bio}
                  </p>
                ) : null}

                {socials.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        title={social.label}
                        className="ring-foreground/10 flex size-9 items-center justify-center border border-border/60 bg-background/60 text-muted-foreground ring-1 transition-colors hover:border-primary/40 hover:text-foreground"
                      >
                        <HugeiconsIcon
                          icon={social.icon}
                          size={16}
                          strokeWidth={1.8}
                        />
                      </a>
                    ))}
                  </div>
                ) : null}

                {/* Action buttons */}
                <div className="flex flex-wrap items-center gap-2 pt-3">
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

          {/* ── Campaigns ────────────────────────────────────────────── */}
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-primary/80">
                Campaigns
              </p>
              <h2 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                Live fundraising drives from {organization.name}
              </h2>
            </div>

            {campaigns.length === 0 ? (
              <Card className="flex flex-col items-center gap-3 p-10 text-center">
                <div
                  aria-hidden
                  className="flex size-10 items-center justify-center border border-border/60 bg-background/60 text-muted-foreground"
                >
                  <HugeiconsIcon
                    icon={Megaphone01Icon}
                    size={20}
                    strokeWidth={1.6}
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold">No active campaigns</p>
                  <p className="max-w-md text-xs text-muted-foreground">
                    {organization.name} doesn&apos;t have any live fundraising
                    drives at the moment. Check back soon.
                  </p>
                </div>
              </Card>
            ) : (
              <MotionStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {campaigns.map((c) => (
                  <MotionItem key={c.id}>
                    <DonationCard
                      donation={c}
                      shouldReduceMotion={shouldReduceMotion}
                      href={`/campaigns/${c.id}`}
                      hideOrganizer
                    />
                  </MotionItem>
                ))}
              </MotionStagger>
            )}
          </div>

          {/* Tiny back link */}
          <p className="text-xs text-muted-foreground">
            <Link
              href="/campaigns"
              className="underline-offset-4 hover:underline"
            >
              ← Browse all campaigns
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </MotionPage>
  );
}
