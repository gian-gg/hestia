import type { VerificationStatus } from "@/lib/organizations";

const STATUS_STYLES: Record<
  VerificationStatus,
  { label: string; className: string; dot: string }
> = {
  "not-started": {
    label: "Not started",
    className: "border-muted-foreground/30 bg-muted text-muted-foreground",
    dot: "bg-muted-foreground/60",
  },
  pending: {
    label: "Pending",
    className: "border-sky-500/40 bg-sky-500/10 text-sky-600 dark:text-sky-400",
    dot: "bg-sky-500",
  },
  approved: {
    label: "Approved",
    className: "border-primary/40 bg-primary/10 text-primary",
    dot: "bg-primary",
  },
  rejected: {
    label: "Rejected",
    className:
      "border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400",
    dot: "bg-rose-500",
  },
};

export function StatusBadge({ status }: { status: VerificationStatus }) {
  const { label, className, dot } = STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2 py-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase ${className}`}
    >
      <span aria-hidden className={`size-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}
