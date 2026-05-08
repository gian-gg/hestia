import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Megaphone01Icon,
  ShieldUserIcon,
} from "@hugeicons/core-free-icons";

import { CampaignStatusBadge } from "@/components/dashboard/admin/campaign-status-badge";
import { StatusBadge } from "@/components/dashboard/admin/status-badge";
import { Card } from "@/components/ui/card";
import {
  listCampaignsByStatus,
  type CampaignStatusFilter,
} from "@/lib/admin-campaigns";
import { isAdminEmail } from "@/lib/admin";
import { auth } from "@/lib/auth";
import {
  listOrganizationsByStatus,
  type VerificationFilter,
} from "@/lib/organizations";
import { cn } from "@/lib/utils";

type InboxType = "organizations" | "campaigns";

const TYPE_TABS: readonly { label: string; value: InboxType }[] = [
  { label: "Organizations", value: "organizations" },
  { label: "Campaigns", value: "campaigns" },
] as const;

const ORG_STATUS_TABS: readonly {
  label: string;
  value: VerificationFilter;
}[] = [
  { label: "Pending", value: "pending" },
  { label: "Not started", value: "not-started" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
  { label: "All", value: "all" },
] as const;

const CAMPAIGN_STATUS_TABS: readonly {
  label: string;
  value: CampaignStatusFilter;
}[] = [
  { label: "Pending", value: "pending" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
  { label: "Rejected", value: "rejected" },
  { label: "Completed", value: "completed" },
  { label: "All", value: "all" },
] as const;

const VALID_TYPES: ReadonlySet<string> = new Set(TYPE_TABS.map((t) => t.value));
const VALID_ORG_STATUSES: ReadonlySet<string> = new Set(
  ORG_STATUS_TABS.map((t) => t.value),
);
const VALID_CAMPAIGN_STATUSES: ReadonlySet<string> = new Set(
  CAMPAIGN_STATUS_TABS.map((t) => t.value),
);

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

type AdminPageProps = {
  searchParams: Promise<{ type?: string; status?: string }>;
};

export default async function AdminPage({ searchParams }: AdminPageProps) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session || !isAdminEmail(session.user.email)) {
    notFound();
  }

  const { type, status } = await searchParams;

  const activeType: InboxType =
    type && VALID_TYPES.has(type) ? (type as InboxType) : "organizations";

  const validStatusSet =
    activeType === "organizations"
      ? VALID_ORG_STATUSES
      : VALID_CAMPAIGN_STATUSES;

  const activeStatus =
    status && validStatusSet.has(status) ? status : "pending";

  const orgs =
    activeType === "organizations"
      ? await listOrganizationsByStatus(activeStatus as VerificationFilter)
      : [];

  const campaigns =
    activeType === "campaigns"
      ? await listCampaignsByStatus(activeStatus as CampaignStatusFilter)
      : [];

  const statusTabs =
    activeType === "organizations" ? ORG_STATUS_TABS : CAMPAIGN_STATUS_TABS;

  const buildStatusHref = (value: string) => {
    if (value === "pending") {
      return activeType === "organizations"
        ? "/app/admin"
        : "/app/admin?type=campaigns";
    }
    return activeType === "organizations"
      ? `/app/admin?status=${value}`
      : `/app/admin?type=campaigns&status=${value}`;
  };

  return (
    <section className="mx-auto flex w-full max-w-[92rem] flex-1 flex-col px-4 py-6 sm:px-10 sm:py-8">
      <div className="space-y-2">
        <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-primary/80">
          Workspace · Admin
        </p>
        <h1 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
          Verification Inbox
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Review verification requests across organizations and campaigns.
          Approve to unlock live participation, or reject to send them back for
          resubmission.
        </p>
      </div>

      {/* Type tabs */}
      <div className="mt-6 flex flex-wrap items-center gap-1 border-b border-border/60">
        {TYPE_TABS.map((tab) => {
          const isActive = tab.value === activeType;
          const href =
            tab.value === "organizations"
              ? "/app/admin"
              : "/app/admin?type=campaigns";
          return (
            <Link
              key={tab.value}
              href={href}
              className={cn(
                "relative px-4 py-2.5 text-sm font-semibold tracking-[-0.01em] transition-colors",
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.label}
              {isActive ? (
                <span
                  aria-hidden
                  className="absolute inset-x-3 -bottom-px h-0.5 bg-primary"
                />
              ) : null}
            </Link>
          );
        })}
      </div>

      {/* Status sub-tabs */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-b border-border/60 pb-1">
        {statusTabs.map((tab) => {
          const isActive = tab.value === activeStatus;
          return (
            <Link
              key={tab.value}
              href={buildStatusHref(tab.value)}
              className={cn(
                "relative px-3 py-1.5 text-xs font-medium tracking-[-0.01em] transition-colors",
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.label}
              {isActive ? (
                <span
                  aria-hidden
                  className="absolute inset-x-2 -bottom-1 h-0.5 bg-primary"
                />
              ) : null}
            </Link>
          );
        })}
      </div>

      <div className="mt-6">
        {activeType === "organizations" ? (
          orgs.length === 0 ? (
            <Card className="flex flex-col items-center gap-3 p-10 text-center">
              <div
                aria-hidden
                className="flex size-10 items-center justify-center border border-border/60 bg-background/60 text-muted-foreground"
              >
                <HugeiconsIcon
                  icon={ShieldUserIcon}
                  size={20}
                  strokeWidth={1.6}
                />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold">Nothing to review</p>
                <p className="text-xs text-muted-foreground">
                  No organizations match this filter.
                </p>
              </div>
            </Card>
          ) : (
            <ul className="grid gap-3">
              {orgs.map((org) => (
                <li key={org.id}>
                  <Link
                    href={`/app/admin/${org.id}`}
                    className="ring-foreground/5 hover:bg-muted/30 group/row flex items-center gap-4 border border-border/60 bg-background p-4 ring-1 transition-colors sm:p-5"
                  >
                    <div className="ring-foreground/10 flex size-12 shrink-0 items-center justify-center overflow-hidden border border-border/60 bg-background ring-1 sm:size-14">
                      {org.iconUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={org.iconUrl}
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
                          {org.name}
                        </p>
                        <StatusBadge status={org.verificationStatus} />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Updated {formatDate(org.updatedAt)}
                      </p>
                    </div>

                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={14}
                      strokeWidth={2}
                      className="shrink-0 text-muted-foreground transition-transform group-hover/row:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          )
        ) : campaigns.length === 0 ? (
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
              <p className="text-sm font-semibold">Nothing to review</p>
              <p className="text-xs text-muted-foreground">
                No campaigns match this filter.
              </p>
            </div>
          </Card>
        ) : (
          <ul className="grid gap-3">
            {campaigns.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/app/admin/campaigns/${c.id}`}
                  className="ring-foreground/5 hover:bg-muted/30 group/row flex items-center gap-4 border border-border/60 bg-background p-4 ring-1 transition-colors sm:p-5"
                >
                  <div className="ring-foreground/10 flex size-12 shrink-0 items-center justify-center overflow-hidden border border-border/60 bg-background ring-1 sm:size-14">
                    {c.iconUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={c.iconUrl}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <HugeiconsIcon
                        icon={Megaphone01Icon}
                        size={20}
                        strokeWidth={1.6}
                        className="text-muted-foreground"
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <p className="truncate text-sm font-semibold tracking-[-0.01em]">
                        {c.title}
                      </p>
                      <CampaignStatusBadge status={c.status} />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-foreground">
                        {c.organizationName}
                      </span>{" "}
                      · Updated {formatDate(c.updatedAt)}
                    </p>
                  </div>

                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={14}
                    strokeWidth={2}
                    className="shrink-0 text-muted-foreground transition-transform group-hover/row:translate-x-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
