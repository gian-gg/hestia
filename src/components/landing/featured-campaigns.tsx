"use client";

import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { LandingFeaturedCampaign } from "@/lib/landing-data";

import { SectionShell } from "./section-shell";

function formatPeso(value: number): string {
  if (value >= 1_000_000)
    return `₱${(value / 1_000_000).toFixed(value % 1_000_000 === 0 ? 0 : 1)}M`;
  if (value >= 1_000) return `₱${(value / 1_000).toFixed(0)}k`;
  return `₱${value.toLocaleString()}`;
}

type FeaturedCampaignsProps = {
  campaigns: readonly LandingFeaturedCampaign[];
};

export function FeaturedCampaigns({ campaigns }: FeaturedCampaignsProps) {
  if (campaigns.length === 0) return null;

  return (
    <SectionShell
      id="campaigns"
      index="06"
      kicker="Active right now"
      glow="right"
      title={
        <>
          Verified campaigns{" "}
          <span className="bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D)] bg-clip-text text-transparent">
            accepting donations.
          </span>
        </>
      }
      description="A live cross-section of what the community is moving on this week. Every page below is fully transparent end to end."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {campaigns.map((campaign) => {
          const progress = Math.min(
            100,
            campaign.targetAmount === 0
              ? 0
              : Math.round(
                  (campaign.raisedAmount / campaign.targetAmount) * 100,
                ),
          );
          const isCompleted = campaign.status === "completed";
          return (
            <Card
              key={campaign.id}
              className="group relative overflow-hidden bg-background/72 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_72px_-32px_rgba(255,62,62,0.45)] hover:ring-primary/40"
            >
              <CardContent className="flex h-full flex-col gap-4">
                <div className="flex items-center justify-between text-[10px] tracking-[0.16em] uppercase text-muted-foreground">
                  <span>{campaign.category}</span>
                  <Badge
                    variant="outline"
                    className={
                      isCompleted
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600"
                        : "border-primary/30 bg-primary/10 text-primary"
                    }
                  >
                    {isCompleted ? "Completed" : `${campaign.daysLeft}d left`}
                  </Badge>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-base leading-snug font-semibold tracking-[-0.005em] text-foreground sm:text-lg">
                    {campaign.title}
                  </h3>
                  <p className="text-[11px] tracking-[0.04em] text-muted-foreground">
                    {campaign.organizerName} · {campaign.location}
                  </p>
                </div>
                <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                  {campaign.description}
                </p>
                <div className="mt-auto flex flex-col gap-2.5 pt-2">
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                      {formatPeso(campaign.raisedAmount)}
                    </span>
                    <span className="text-[11px] text-muted-foreground tabular-nums">
                      of {formatPeso(campaign.targetAmount)} ·{" "}
                      {campaign.donorCount} donors
                    </span>
                  </div>
                  <div
                    aria-hidden
                    className="relative h-1 w-full overflow-hidden bg-foreground/[0.08]"
                  >
                    <div
                      className={
                        isCompleted
                          ? "absolute inset-y-0 left-0 bg-emerald-500 transition-[width] duration-700"
                          : "absolute inset-y-0 left-0 bg-[linear-gradient(90deg,#FF8C42,#FF3E3E,#FF6B9D)] transition-[width] duration-700"
                      }
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] font-medium text-foreground/80">
                      {progress}% funded
                    </span>
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="rounded-none"
                    >
                      <Link href={`/campaigns/${campaign.id}`}>
                        View campaign
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      <div className="mt-8 flex justify-center">
        <Button asChild variant="ghost" className="rounded-none">
          <Link href="/campaigns">Browse all campaigns →</Link>
        </Button>
      </div>
    </SectionShell>
  );
}
