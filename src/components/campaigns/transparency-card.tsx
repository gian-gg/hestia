"use client";

import { Badge } from "@/components/ui/badge";
import {
  getDonationTransparency,
  type ProofRecord,
  type ProofRecordKind,
} from "@/constants/donation-transparency";
import type { ActiveDonation } from "@/constants/campaigns";

type TransparencyCardProps = {
  donation: ActiveDonation;
};

const KIND_STYLES: Record<
  ProofRecordKind,
  { label: string; className: string }
> = {
  manifest: {
    label: "Manifest",
    className: "border-border/60 bg-background/60 text-muted-foreground",
  },
  milestone: {
    label: "Milestone",
    className: "border-amber-500/25 bg-amber-500/10 text-amber-700",
  },
  update: {
    label: "Update",
    className: "border-primary/25 bg-primary/10 text-primary",
  },
};

function formatRecordDate(date: string): string {
  const parsed = date.includes("T")
    ? new Date(date)
    : new Date(`${date}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-PH", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}

function truncateHash(hash: string): string {
  if (hash.length <= 18) return hash;
  return `${hash.slice(0, 10)}…${hash.slice(-6)}`;
}

function ProofRecordRow({ record }: { record: ProofRecord }) {
  const kind = KIND_STYLES[record.kind];

  return (
    <div className="grid gap-2 border-t border-border/40 py-3 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-4">
      <div className="min-w-0 space-y-1">
        <div className="flex items-center gap-2">
          <Badge
            className={`${kind.className} text-[9px] font-semibold uppercase tracking-[0.16em]`}
          >
            {kind.label}
          </Badge>
          <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground/80">
            {formatRecordDate(record.occurredAt)}
          </span>
        </div>
        <p className="text-xs font-medium leading-snug text-foreground">
          {record.label}
        </p>
      </div>

      <div className="flex items-center gap-2 sm:justify-end">
        <span
          className="font-mono text-[10px] tracking-tight text-muted-foreground/85"
          title={record.contentHash}
        >
          {truncateHash(record.contentHash)}
        </span>
        <Badge className="border-emerald-500/25 bg-emerald-500/10 text-emerald-700">
          Anchored
        </Badge>
      </div>
    </div>
  );
}

export function TransparencyCard({ donation }: TransparencyCardProps) {
  const {
    network,
    batchId,
    auditRoot,
    records,
    coverage,
    anchoredCount,
    totalCount,
  } = getDonationTransparency(donation);

  return (
    <div className="border border-border/70 bg-background/72 p-5 backdrop-blur-sm sm:p-6">
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary/80">
            Transparency
          </p>
          <h2 className="text-lg font-semibold tracking-[-0.02em]">
            Public proof ledger
          </h2>
          <p className="max-w-[58ch] text-xs leading-relaxed text-muted-foreground">
            Every campaign manifest, milestone, and organizer update is hashed
            and committed to the public proof log. Donor PII and raw evidence
            files stay private.
          </p>
        </div>

        <div className="grid gap-4 border border-border/60 bg-background/60 p-4 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Proof Coverage
            </p>
            <p className="mt-1 text-3xl font-semibold tabular-nums tracking-[-0.02em] text-foreground sm:text-4xl">
              {coverage}%
            </p>
            <p className="mt-1 text-[11px] tabular-nums text-muted-foreground">
              {anchoredCount} / {totalCount} record
              {totalCount === 1 ? "" : "s"} anchored
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Network
              </p>
              <p className="mt-1 text-xs font-medium text-foreground">
                {network}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Batch
              </p>
              <p className="mt-1 font-mono text-[11px] text-foreground/80">
                {batchId}
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Audit Root
              </p>
              <p
                className="mt-1 truncate font-mono text-[11px] text-foreground/80"
                title={auditRoot}
              >
                {truncateHash(auditRoot)}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/80">
              Records
            </p>
            <span className="text-[11px] tabular-nums text-muted-foreground">
              {totalCount} item{totalCount === 1 ? "" : "s"}
            </span>
          </div>

          {records.length === 0 ? (
            <div className="border border-dashed border-border/60 bg-background/40 px-6 py-10 text-center">
              <p className="text-sm font-medium text-muted-foreground">
                No records yet
              </p>
              <p className="mt-1 text-xs text-muted-foreground/60">
                Once the campaign manifest is sealed, it&apos;ll show up here.
              </p>
            </div>
          ) : (
            <div className="border border-border/60 bg-background/60 px-4 py-2 sm:px-5">
              {records.map((record) => (
                <ProofRecordRow key={record.id} record={record} />
              ))}
            </div>
          )}
        </div>

        <p className="border-t border-border/40 pt-4 text-[11px] leading-relaxed text-muted-foreground/85">
          Record titles, timestamps, and content hashes are public. Personal
          donor details and raw proof files are kept off-chain.
        </p>
      </div>
    </div>
  );
}
