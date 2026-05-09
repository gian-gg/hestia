"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { MotionPage } from "@/components/motion/primitives";
import { AnimatedGradientBackground } from "@/components/visuals/animated-gradient-background";
import { Footer } from "@/components/landing/footer";
import { Navbar } from "@/components/shared/navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PublicCampaignActivity } from "@/components/users/public-campaign-activity";
import { PublicDonationActivity } from "@/components/users/public-donation-activity";
import type {
  PublicProfilePageData,
  PublicProfileStats,
} from "@/types/user-profile";

type PublicProfilePageProps = {
  pageData: PublicProfilePageData;
};

type PublicProfileTab = "campaigns" | "donations";

const PROFILE_KIND_LABELS = {
  individual: "Community Supporter",
  organization: "Organization",
} as const;

const PROFILE_AVATAR_STYLES = {
  individual:
    "from-primary/80 via-primary/55 to-orange-400/80 text-primary-foreground",
  organization:
    "from-emerald-400/70 via-cyan-400/50 to-primary/70 text-foreground",
} as const;

function formatPublicDate(date: string): string {
  const parsed = date.includes("T")
    ? new Date(date)
    : new Date(`${date}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-PH", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

function getStats(stats: PublicProfileStats) {
  return [
    {
      label: "Campaigns Led",
      value: stats.campaignCount.toLocaleString(),
    },
    {
      label: "Raised",
      value: `₱${stats.totalRaised.toLocaleString()}`,
    },
    {
      label: "Public Donations",
      value: stats.donationCount.toLocaleString(),
    },
    {
      label: "Total Given",
      value: `₱${stats.totalDonated.toLocaleString()}`,
    },
  ] as const;
}

export function PublicProfilePage({ pageData }: PublicProfilePageProps) {
  const { profile, campaigns, recentDonations, stats } = pageData;
  const publicStats = getStats(stats);
  const [activeTab, setActiveTab] = useState<PublicProfileTab>("campaigns");
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const tabItems: readonly {
    id: PublicProfileTab;
    label: string;
    count: number;
  }[] = [
    {
      id: "campaigns",
      label: "Campaigns",
      count: campaigns.length,
    },
    {
      id: "donations",
      label: "Donations",
      count: recentDonations.length,
    },
  ] as const;

  useEffect(() => {
    if (!shareFeedback) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setShareFeedback(null);
    }, 2500);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [shareFeedback]);

  const getProfileUrl = (): string =>
    new URL(`/user/${profile.id}`, window.location.origin).toString();

  const openShareWindow = (url: string): void => {
    const shareWindow = window.open(url, "_blank", "noopener,noreferrer");

    if (!shareWindow) {
      setShareFeedback("Share window was blocked.");
    }
  };

  const handleCopyLink = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(getProfileUrl());
      setShareFeedback("Profile link copied.");
    } catch {
      setShareFeedback("Could not copy the link.");
    }
  };

  const handleShare = async (): Promise<void> => {
    const shareUrl = getProfileUrl();

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profile.name} on Hestia`,
          text: profile.headline,
          url: shareUrl,
        });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        setShareFeedback("Could not open the share sheet.");
        return;
      }
    }

    openShareWindow(
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(`Check out ${profile.name} on Hestia`)}`,
    );
  };

  return (
    <MotionPage className="relative flex min-h-screen flex-col bg-background text-foreground">
      <AnimatedGradientBackground variant="community" />
      <Navbar />

      <section className="relative z-10 flex-1 px-4 py-8 sm:px-10 sm:py-12">
        <div className="mx-auto max-w-[92rem] space-y-8">
          <Link
            href="/campaigns"
            className="group inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="transition-transform group-hover:-translate-x-0.5">
              ←
            </span>
            Back to active campaigns
          </Link>

          <div className="border border-border/70 bg-background/72 p-5 backdrop-blur-sm sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div
                className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-2xl font-semibold tracking-[0.08em] ${PROFILE_AVATAR_STYLES[profile.kind]}`}
              >
                {profile.initials}
              </div>

              <div className="space-y-3">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant="outline"
                      className="text-[10px] uppercase tracking-[0.2em]"
                    >
                      {PROFILE_KIND_LABELS[profile.kind]}
                    </Badge>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      Joined {formatPublicDate(profile.joinedDate)}
                    </span>
                  </div>
                  <h1 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                    {profile.name}
                  </h1>
                  <p className="max-w-3xl text-sm font-medium text-foreground/85">
                    {profile.headline}
                  </p>
                </div>

                <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  {profile.bio}
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="border border-border/50 bg-background/60 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    {profile.location}
                  </span>
                  <span className="border border-border/50 bg-background/60 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    Public profile
                  </span>
                </div>

                <div className="space-y-2 border-t border-border/40 pt-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      Share profile
                    </span>
                    {shareFeedback && (
                      <span className="text-[10px] uppercase tracking-[0.16em] text-primary">
                        {shareFeedback}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        void handleCopyLink();
                      }}
                      className="h-8 rounded-none px-3 text-[10px] uppercase tracking-[0.16em]"
                    >
                      Copy Link
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        void handleShare();
                      }}
                      className="h-8 rounded-none px-3 text-[10px] uppercase tracking-[0.16em]"
                    >
                      Share
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        openShareWindow(
                          `https://twitter.com/intent/tweet?url=${encodeURIComponent(getProfileUrl())}&text=${encodeURIComponent(`Check out ${profile.name} on Hestia`)}`,
                        );
                      }}
                      className="h-8 rounded-none px-3 text-[10px] uppercase tracking-[0.16em]"
                    >
                      X
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        openShareWindow(
                          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(getProfileUrl())}`,
                        );
                      }}
                      className="h-8 rounded-none px-3 text-[10px] uppercase tracking-[0.16em]"
                    >
                      Facebook
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        openShareWindow(
                          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(getProfileUrl())}`,
                        );
                      }}
                      className="h-8 rounded-none px-3 text-[10px] uppercase tracking-[0.16em]"
                    >
                      LinkedIn
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {publicStats.map((stat) => (
              <div
                key={stat.label}
                className="border border-border/70 bg-background/72 p-4 backdrop-blur-sm"
              >
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {stat.label}
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-[-0.03em]">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <section className="space-y-4">
            <div className="inline-flex w-fit border border-border/70 bg-background/72 p-1.5 backdrop-blur-sm">
              <div className="flex flex-wrap items-center gap-1.5">
                {tabItems.map((tabItem) => {
                  const isActive = activeTab === tabItem.id;

                  return (
                    <Button
                      key={tabItem.id}
                      type="button"
                      variant="ghost"
                      onClick={() => setActiveTab(tabItem.id)}
                      className={`h-auto min-w-[8.5rem] justify-between rounded-none border px-3 py-2 text-left ${
                        isActive
                          ? "border-primary/40 bg-primary/10 text-foreground"
                          : "border-transparent bg-transparent text-muted-foreground hover:bg-background/65 hover:text-foreground"
                      }`}
                    >
                      <span className="text-[10px] font-medium uppercase tracking-[0.16em]">
                        {tabItem.label}
                      </span>
                      <span className="text-[10px] font-semibold">
                        {tabItem.count}
                      </span>
                    </Button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-primary/80">
                    {activeTab === "campaigns" ? "Campaigns" : "Activity"}
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em]">
                    {activeTab === "campaigns"
                      ? "Organized Campaigns"
                      : "Recent Donations"}
                  </h2>
                </div>
                <span className="text-xs text-muted-foreground">
                  {activeTab === "campaigns"
                    ? `${campaigns.length} campaign${campaigns.length === 1 ? "" : "s"}`
                    : `${recentDonations.length} donation${recentDonations.length === 1 ? "" : "s"}`}
                </span>
              </div>

              {activeTab === "campaigns" ? (
                <PublicCampaignActivity campaigns={campaigns} />
              ) : (
                <PublicDonationActivity donations={recentDonations} />
              )}
            </div>
          </section>
        </div>
      </section>

      <Footer />
    </MotionPage>
  );
}
