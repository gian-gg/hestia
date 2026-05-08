import type { ReactNode } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  ShieldUserIcon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import { GRAIN_TEXTURE } from "@/constants/landing";

import type { Organization } from "@/lib/organizations";

type ApprovedOrganizationHeaderProps = {
  organization: Organization;
  children: ReactNode;
};

export function ApprovedOrganizationHeader({
  organization,
  children,
}: ApprovedOrganizationHeaderProps) {
  return (
    <div className="relative isolate flex flex-1 flex-col overflow-hidden border border-border/60 bg-background">
      {/* ── Hero band ─────────────────────────────────────────────────── */}
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-primary/40 via-primary/15 to-background sm:h-52">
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

      {/* ── Header (icon overlaps band, content stacks underneath) ───── */}
      <div className="px-6 sm:px-10">
        <div className="ring-foreground/10 relative -mt-12 size-20 overflow-hidden border border-border/60 bg-background ring-1 sm:-mt-14 sm:size-24">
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
                size={28}
                strokeWidth={1.6}
              />
            </div>
          )}
        </div>

        <div className="mt-5 space-y-2.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h2 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
              {organization.name}
            </h2>
            <span className="inline-flex items-center gap-1.5 border border-primary/40 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-primary">
              <HugeiconsIcon
                icon={CheckmarkCircle02Icon}
                size={11}
                strokeWidth={2.4}
              />
              Verified organization
            </span>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            <span className="text-foreground">{organization.name}</span> is
            verified. Manage the campaigns you organize, monitor traction, and
            keep every fundraising update in view.
          </p>

          <div className="pt-1">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="group/cta gap-2"
            >
              <Link href={`/organization/${organization.id}`}>
                View public profile
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={12}
                  strokeWidth={2.2}
                  className="transition-transform group-hover/cta:translate-x-0.5"
                />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* ── My Campaigns section ──────────────────────────────────────── */}
      <div className="mt-8 flex flex-1 flex-col border-t border-border/60 px-6 py-8 sm:px-10 sm:py-10">
        <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground">
          Your campaigns
        </p>
        <div className="mt-5 flex flex-1 flex-col">{children}</div>
      </div>
    </div>
  );
}
