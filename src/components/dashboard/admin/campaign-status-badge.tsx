import type { CampaignStatus } from "@/lib/admin-campaigns";

const STATUS_STYLES: Record<
  CampaignStatus,
  { label: string; className: string; dot: string }
> = {
  pending: {
    label: "Pending",
    className:
      "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  active: {
    label: "Active",
    className: "border-primary/40 bg-primary/10 text-primary",
    dot: "bg-primary",
  },
  inactive: {
    label: "Inactive",
    className: "border-muted-foreground/30 bg-muted text-muted-foreground",
    dot: "bg-muted-foreground/60",
  },
  rejected: {
    label: "Rejected",
    className:
      "border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400",
    dot: "bg-rose-500",
  },
  completed: {
    label: "Completed",
    className: "border-border/60 bg-muted/40 text-muted-foreground",
    dot: "bg-muted-foreground/40",
  },
};

export function CampaignStatusBadge({ status }: { status: CampaignStatus }) {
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
