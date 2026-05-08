import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft02Icon,
  DocumentValidationIcon,
  ShieldUserIcon,
} from "@hugeicons/core-free-icons";

import { AdminActions } from "@/components/dashboard/admin/admin-actions";
import { StatusBadge } from "@/components/dashboard/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GRAIN_TEXTURE } from "@/constants/landing";
import { isAdminEmail } from "@/lib/admin";
import { auth } from "@/lib/auth";
import { getOrganizationById } from "@/lib/organizations";

type AdminDetailProps = {
  params: Promise<{ organizationId: string }>;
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
          /^https?:\/\//.test(value) ? (
            <a
              href={value}
              target="_blank"
              rel="noopener noreferrer"
              className="break-all text-foreground underline-offset-4 hover:underline"
            >
              {value}
            </a>
          ) : (
            <span className="break-words">{value}</span>
          )
        ) : (
          <span className="text-muted-foreground">—</span>
        )}
      </dd>
    </div>
  );
}

export default async function AdminOrganizationDetailPage({
  params,
}: AdminDetailProps) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session || !isAdminEmail(session.user.email)) {
    notFound();
  }

  const { organizationId } = await params;
  const org = await getOrganizationById(organizationId);
  if (!org) {
    notFound();
  }

  const isPending = org.verificationStatus === "pending";

  return (
    <section className="mx-auto w-full max-w-[64rem] px-4 py-6 sm:px-10 sm:py-8">
      <div className="mb-4">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="-ml-2 gap-1.5 text-muted-foreground hover:text-foreground"
        >
          <Link href="/app/admin">
            <HugeiconsIcon icon={ArrowLeft02Icon} size={14} strokeWidth={2.2} />
            Back to inbox
          </Link>
        </Button>
      </div>

      {/* Hero */}
      <div className="relative isolate flex flex-col overflow-hidden border border-border/60 bg-background">
        <div className="relative h-32 overflow-hidden bg-gradient-to-br from-primary/30 via-primary/10 to-background sm:h-40">
          {org.bannerUrl ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={org.bannerUrl}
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
            {org.iconUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={org.iconUrl}
                alt={`${org.name} icon`}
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

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
            <h1 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
              {org.name}
            </h1>
            <StatusBadge status={org.verificationStatus} />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Submitted {formatDate(org.updatedAt)} · Created{" "}
            {formatDate(org.createdAt)}
          </p>
        </div>
      </div>

      {/* Details */}
      <Card className="mt-5 gap-0 p-5 sm:p-7">
        <div className="space-y-1">
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground">
            Organization details
          </p>
          <p className="text-sm text-muted-foreground">
            What the organizer submitted.
          </p>
        </div>

        <dl className="mt-4">
          <DetailRow label="Bio" value={org.bio} />
          <DetailRow label="Website" value={org.website} />
          <DetailRow label="Facebook" value={org.facebook} />
          <DetailRow label="Twitter / X" value={org.twitterX} />
          <DetailRow label="Instagram" value={org.instagram} />
        </dl>
      </Card>

      {/* Documents placeholder */}
      <Card className="mt-5 gap-3 p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <div
            aria-hidden
            className="flex size-9 shrink-0 items-center justify-center border border-border/60 bg-background/60 text-muted-foreground"
          >
            <HugeiconsIcon
              icon={DocumentValidationIcon}
              size={18}
              strokeWidth={1.6}
            />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold tracking-[-0.01em]">
              Verification documents
            </p>
            <p className="text-xs text-muted-foreground">
              Document storage isn&apos;t wired up yet — review will be
              document-blind for this pass. Once uploads land, files will be
              listed here for inspection before approving or rejecting.
            </p>
          </div>
        </div>
      </Card>

      {/* Actions */}
      <Card className="mt-5 p-5 sm:p-7">
        <div className="space-y-3">
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground">
            Decision
          </p>
          <AdminActions
            organizationId={org.id}
            organizationName={org.name}
            disabled={!isPending}
            disabledReason={
              isPending
                ? undefined
                : `This organization is currently "${org.verificationStatus}". Only pending organizations can be approved or rejected.`
            }
          />
        </div>
      </Card>
    </section>
  );
}
