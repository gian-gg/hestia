"use client";

import { useMemo, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  Megaphone01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons";

import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { MotionStagger, MotionItem } from "@/components/motion/primitives";
import { DonationCard } from "@/components/campaigns/donation-card";
import {
  DONATION_CATEGORIES,
  type ActiveDonation,
  type DonationStatus,
} from "@/constants/campaigns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/* ─── Sort options ───────────────────────────────────────────────────────── */

type SortKey = "urgency" | "daysLeft" | "raised" | "target" | "donors";

const STATUS_OPTIONS: readonly { label: string; value: string }[] = [
  { label: "All Statuses", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
  { label: "Rejected", value: "rejected" },
  { label: "Completed", value: "completed" },
] as const;

const SORT_OPTIONS: readonly { label: string; value: SortKey }[] = [
  { label: "Urgency", value: "urgency" },
  { label: "Days Left", value: "daysLeft" },
  { label: "Amount Raised", value: "raised" },
  { label: "Target Amount", value: "target" },
  { label: "Donor Count", value: "donors" },
] as const;

/* ─── Component ──────────────────────────────────────────────────────────── */

type CampaignsListProps = {
  campaigns: readonly ActiveDonation[];
  campaignHrefBase?: string;
  hideOrganizer?: boolean;
};

export function CampaignsList({
  campaigns: sourceCampaigns,
  campaignHrefBase = "/campaigns",
  hideOrganizer = false,
}: CampaignsListProps) {
  const isReduced = usePrefersReducedMotion();

  const [searchQuery, setSearchQuery] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortBy, setSortBy] = useState<SortKey>("urgency");

  const handleSearchKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      setAppliedSearch(searchQuery.trim().toLowerCase());
    }
  };

  const campaigns = useMemo(() => {
    let filtered = [...sourceCampaigns];

    if (appliedSearch) {
      filtered = filtered.filter(
        (c) =>
          c.title.toLowerCase().includes(appliedSearch) ||
          c.description.toLowerCase().includes(appliedSearch) ||
          c.location.toLowerCase().includes(appliedSearch) ||
          c.organizer.name.toLowerCase().includes(appliedSearch),
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter(
        (c) => c.status === (statusFilter as DonationStatus),
      );
    }

    if (categoryFilter !== "All") {
      filtered = filtered.filter((c) => c.category === categoryFilter);
    }

    const statusOrder: Record<ActiveDonation["status"], number> = {
      pending: 0,
      active: 1,
      inactive: 2,
      rejected: 3,
      completed: 4,
    };
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "urgency": {
          const diff = statusOrder[a.status] - statusOrder[b.status];
          return diff !== 0 ? diff : a.daysLeft - b.daysLeft;
        }
        case "daysLeft":
          return a.daysLeft - b.daysLeft;
        case "raised":
          return b.raisedAmount - a.raisedAmount;
        case "target":
          return b.targetAmount - a.targetAmount;
        case "donors":
          return b.donorCount - a.donorCount;
        default:
          return 0;
      }
    });

    return filtered;
  }, [appliedSearch, categoryFilter, sortBy, sourceCampaigns, statusFilter]);

  const activeCount = campaigns.filter((c) => c.status !== "completed").length;

  const filterKey = `${appliedSearch}-${statusFilter}-${categoryFilter}-${sortBy}`;

  return (
    <div className="flex flex-1 flex-col space-y-4">
      {/* Summary */}
      <p className="text-xs text-muted-foreground">
        {campaigns.length} campaign{campaigns.length !== 1 ? "s" : ""} ·{" "}
        {activeCount} active
      </p>

      {/* Utility toolbar */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Search */}
        <div className="relative w-full sm:w-auto sm:min-w-[320px]">
          <HugeiconsIcon
            icon={Search01Icon}
            size={14}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground/50"
          />
          <Input
            placeholder="Search campaigns…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            className="pl-8"
          />
        </div>

        {/* Filters + Sort */}
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-auto flex-1 sm:flex-none">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-auto flex-1 sm:flex-none">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {DONATION_CATEGORIES.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat === "All" ? "All Categories" : cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortKey)}>
            <SelectTrigger className="w-auto flex-1 sm:flex-none">
              <span className="text-muted-foreground">Sort:</span>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Create button */}
        <Button asChild className="w-full gap-2 px-4 sm:ml-auto sm:w-auto">
          <Link href="/app/my-campaigns/new">
            <HugeiconsIcon icon={Add01Icon} size={14} strokeWidth={2.2} />
            Create Campaign
          </Link>
        </Button>
      </div>

      {/* Campaign cards grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filterKey}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{
            duration: isReduced ? 0 : 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-1 flex-col"
        >
          {campaigns.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center border border-dashed border-border/60 py-16 text-center">
              <div
                aria-hidden
                className="mb-5 flex h-20 w-20 items-center justify-center border border-border/60 bg-background/60 text-muted-foreground/60"
              >
                <HugeiconsIcon
                  icon={Megaphone01Icon}
                  size={40}
                  strokeWidth={1.4}
                />
              </div>
              <p className="text-sm font-medium text-muted-foreground">
                No campaigns found
              </p>
              <p className="mt-1 text-xs text-muted-foreground/60">
                Try adjusting your search or filters.
              </p>
            </div>
          ) : (
            <MotionStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {campaigns.map((campaign) => (
                <MotionItem key={campaign.id}>
                  <DonationCard
                    donation={campaign}
                    shouldReduceMotion={isReduced}
                    href={`${campaignHrefBase}/${campaign.id}`}
                    hideOrganizer={hideOrganizer}
                  />
                </MotionItem>
              ))}
            </MotionStagger>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
