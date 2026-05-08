import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft02Icon,
  ArrowRight01Icon,
  Megaphone01Icon,
  ShieldUserIcon,
} from "@hugeicons/core-free-icons";

import { AdminCampaignActions } from "@/components/dashboard/admin/admin-campaign-actions";
import { CampaignStatusBadge } from "@/components/dashboard/admin/campaign-status-badge";
import { StatusBadge } from "@/components/dashboard/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GRAIN_TEXTURE } from "@/constants/landing";
import { getCampaignByIdForAdmin } from "@/lib/admin-campaigns";
import { isAdminEmail } from "@/lib/admin";
import { auth } from "@/lib/auth";

const PHP = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

type AdminCampaignDetailProps = {
  params: Promise<{ campaignId: string }>;
};

function formatDate(value: Date | string): string {
  const d = typeof value === "string" ? new Date(value) : value;
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatDay(value: string): string {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string | null | undefined;
}) {
  return (
    <div className="grid grid-cols-1 gap-1 border-b border-border/40 py-3 last:border-b-0 sm:grid-cols-[180px_1fr] sm:gap-4">
      <dt className="text-[10px] font-semibold tracking-[0.18em] uppercase text-muted-foreground">
        {label}
      </dt>
      <dd className="text-sm">
        {value ? (
          <span className="break-words whitespace-pre-line">{value}</span>
        ) : (
          <span className="text-muted-foreground">—</span>
        )}
      </dd>
    </div>
  );
}

export default async function AdminCampaignDetailPage({
  params,
}: AdminCampaignDetailProps) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session || !isAdminEmail(session.user.email)) {
    notFound();
  }

  const { campaignId } = await params;
  const c = await getCampaignByIdForAdmin(campaignId);
  if (!c) {
    notFound();
  }

  const isPending = c.status === "pending";

  return (
    <section className="mx-auto w-full max-w-[64rem] px-4 py-6 sm:px-10 sm:py-8">
      <div className="mb-4">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="-ml-2 gap-1.5 text-muted-foreground hover:text-foreground"
        >
          <Link href="/app/admin?type=campaigns">
            <HugeiconsIcon icon={ArrowLeft02Icon} size={14} strokeWidth={2.2} />
            Back to inbox
          </Link>
        </Button>
      </div>

      {/* Hero */}
      <div className="relative isolate flex flex-col overflow-hidden border border-border/60 bg-background">
        <div className="relative h-32 overflow-hidden bg-gradient-to-br from-primary/30 via-primary/10 to-background sm:h-40">
          {c.bannerUrl ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.bannerUrl}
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

        <div className="px-6 pb-6 sm:px-10 sm:pb-8">
          <div className="ring-foreground/10 relative -mt-10 size-20 overflow-hidden border border-border/60 bg-background ring-1 sm:-mt-12 sm:size-24">
            {c.iconUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={c.iconUrl}
                alt={`${c.title} icon`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                <HugeiconsIcon
                  icon={Megaphone01Icon}
                  size={28}
                  strokeWidth={1.6}
                />
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
            <h1 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
              {c.title}
            </h1>
            <CampaignStatusBadge status={c.status} />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Submitted {formatDate(c.updatedAt)} · Created{" "}
            {formatDate(c.createdAt)}
          </p>
        </div>
      </div>

      {/* Campaign details */}
      <Card className="mt-5 gap-0 p-5 sm:p-7">
        <div className="space-y-1">
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground">
            Campaign details
          </p>
          <p className="text-sm text-muted-foreground">
            What the organizer submitted for review.
          </p>
        </div>

        <dl className="mt-4">
          <DetailRow label="Short description" value={c.description} />
          <DetailRow label="Long description" value={c.longDescription} />
          <DetailRow label="Location" value={c.location} />
          <DetailRow label="Category" value={c.category} />
          <DetailRow label="Target amount" value={PHP.format(c.targetAmount)} />
          <DetailRow label="Start date" value={formatDay(c.startDate)} />
          <DetailRow label="End date" value={formatDay(c.endDate)} />
        </dl>

        {c.breakdown.length > 0 ? (
          <div className="mt-6 space-y-2">
            <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-muted-foreground">
              Budget breakdown
            </p>
            <ul className="border border-border/60">
              {c.breakdown.map((row, idx) => (
                <li
                  key={`${row.label}-${idx}`}
                  className="flex items-center justify-between gap-4 border-b border-border/40 px-3 py-2 last:border-b-0 text-sm"
                >
                  <span className="break-words">{row.label}</span>
                  <span className="shrink-0 font-medium">
                    {PHP.format(row.amount)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Card>

      {/* Organization context */}
      <Card className="mt-5 gap-0 p-5 sm:p-7">
        <div className="space-y-1">
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground">
            Organization
          </p>
          <p className="text-sm text-muted-foreground">
            Verified organization that submitted this campaign.
          </p>
        </div>

        <Link
          href={`/app/admin/${c.organization.id}`}
          className="group/orgrow ring-foreground/5 mt-4 flex items-center gap-4 border border-border/60 bg-background p-4 ring-1 transition-colors hover:bg-muted/30 sm:p-5"
        >
          <div className="ring-foreground/10 flex size-12 shrink-0 items-center justify-center overflow-hidden border border-border/60 bg-background ring-1 sm:size-14">
            {c.organization.iconUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={c.organization.iconUrl}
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
                {c.organization.name}
              </p>
              <StatusBadge status={c.organization.verificationStatus} />
            </div>
            <p className="text-xs text-muted-foreground">
              Open organization detail to review verification documents.
            </p>
          </div>

          <HugeiconsIcon
            icon={ArrowRight01Icon}
            size={14}
            strokeWidth={2}
            className="shrink-0 text-muted-foreground transition-transform group-hover/orgrow:translate-x-0.5"
          />
        </Link>
      </Card>

      {/* Decision */}
      <Card className="mt-5 p-5 sm:p-7">
        <div className="space-y-3">
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground">
            Decision
          </p>
          <AdminCampaignActions
            campaignId={c.id}
            campaignTitle={c.title}
            disabled={!isPending}
            disabledReason={
              isPending
                ? undefined
                : `This campaign is currently "${c.status}". Only pending campaigns can be approved or rejected.`
            }
          />
        </div>
      </Card>
    </section>
  );
}
