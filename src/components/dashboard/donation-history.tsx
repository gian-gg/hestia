"use client";

import { useMemo, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon } from "@hugeicons/core-free-icons";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ACTIVE_DONATIONS,
  type ActiveDonation,
  type DonationStatus,
} from "@/constants/campaigns";
import type { MyDonationHistoryItem } from "@/constants/dashboard";
import {
  formatDonationHistoryDate,
  getDonationPaymentModeLabel,
} from "@/lib/my-donations";

type DonationHistoryProps = {
  donations: readonly MyDonationHistoryItem[];
};

type DonationHistorySortKey = "newest" | "oldest" | "amountHigh" | "amountLow";

type ResolvedDonationHistoryItem = {
  donation: MyDonationHistoryItem;
  campaign: ActiveDonation;
};

const STATUS_BADGE_CLASSNAMES: Record<DonationStatus, string> = {
  pending: "border-amber-500/25 bg-amber-500/10 text-amber-700",
  active: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700",
  inactive: "border-border bg-background/70 text-muted-foreground",
  rejected: "border-rose-500/25 bg-rose-500/10 text-rose-600",
  completed: "border-border bg-background/70 text-muted-foreground",
};

const DONATION_ITEM_CLASSNAMES: Record<DonationStatus, string> = {
  pending:
    "border-amber-300/40 bg-[linear-gradient(140deg,rgba(245,158,11,0.10),rgba(255,255,255,0.96)_60%)] hover:border-amber-300/55 hover:bg-[linear-gradient(140deg,rgba(245,158,11,0.16),rgba(255,255,255,0.99)_64%)]",
  active:
    "border-primary/18 bg-[linear-gradient(140deg,rgba(234,64,52,0.08),rgba(255,255,255,0.95)_58%)] hover:border-primary/35 hover:bg-[linear-gradient(140deg,rgba(234,64,52,0.12),rgba(255,255,255,0.98)_62%)]",
  inactive:
    "border-border/50 bg-[linear-gradient(140deg,rgba(115,115,115,0.06),rgba(255,255,255,0.96)_60%)] hover:border-border/70 hover:bg-[linear-gradient(140deg,rgba(115,115,115,0.10),rgba(255,255,255,0.99)_64%)]",
  rejected:
    "border-rose-300/40 bg-[linear-gradient(140deg,rgba(244,63,94,0.10),rgba(255,255,255,0.96)_60%)] hover:border-rose-300/55 hover:bg-[linear-gradient(140deg,rgba(244,63,94,0.16),rgba(255,255,255,0.99)_64%)]",
  completed:
    "border-rose-200/40 bg-[linear-gradient(140deg,rgba(255,107,157,0.08),rgba(255,255,255,0.96)_60%)] hover:border-rose-300/45 hover:bg-[linear-gradient(140deg,rgba(255,107,157,0.12),rgba(255,255,255,0.99)_64%)]",
};

const DONATION_STATUS_OPTIONS: readonly { label: string; value: string }[] = [
  { label: "All Statuses", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
  { label: "Rejected", value: "rejected" },
  { label: "Completed", value: "completed" },
] as const;

const PAYMENT_FILTER_OPTIONS: readonly { label: string; value: string }[] = [
  { label: "All Payments", value: "all" },
  { label: "E-Wallet", value: "ewallet" },
  { label: "Debit / Credit Card", value: "card" },
  { label: "Bank Transfer", value: "bank" },
  { label: "Wallet Donation", value: "wallet" },
] as const;

const SORT_OPTIONS: readonly {
  label: string;
  value: DonationHistorySortKey;
}[] = [
  { label: "Newest", value: "newest" },
  { label: "Oldest", value: "oldest" },
  { label: "Amount High to Low", value: "amountHigh" },
  { label: "Amount Low to High", value: "amountLow" },
] as const;

function getCampaignLookup(): ReadonlyMap<string, ActiveDonation> {
  return new Map(
    ACTIVE_DONATIONS.map((campaign) => [campaign.id, campaign] as const),
  );
}

export function DonationHistory({ donations }: DonationHistoryProps) {
  const campaignLookup = getCampaignLookup();
  const [searchQuery, setSearchQuery] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");
  const [sortBy, setSortBy] = useState<DonationHistorySortKey>("newest");

  const handleSearchKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      setAppliedSearch(searchQuery.trim().toLowerCase());
    }
  };

  const resolvedDonations = useMemo<readonly ResolvedDonationHistoryItem[]>(
    () =>
      donations.flatMap((donation) => {
        const campaign = campaignLookup.get(donation.campaignId);

        if (!campaign) {
          return [];
        }

        return [{ donation, campaign }];
      }),
    [campaignLookup, donations],
  );

  const visibleDonations = useMemo(() => {
    let filtered = [...resolvedDonations];

    if (appliedSearch) {
      filtered = filtered.filter(({ donation, campaign }) => {
        const normalizedAmount = donation.amount.toLocaleString();

        return (
          campaign.title.toLowerCase().includes(appliedSearch) ||
          campaign.organizer.name.toLowerCase().includes(appliedSearch) ||
          campaign.location.toLowerCase().includes(appliedSearch) ||
          getDonationPaymentModeLabel(donation.paymentMode)
            .toLowerCase()
            .includes(appliedSearch) ||
          normalizedAmount.includes(appliedSearch)
        );
      });
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter(
        ({ campaign }) => campaign.status === (statusFilter as DonationStatus),
      );
    }

    if (paymentFilter !== "all") {
      filtered = filtered.filter(
        ({ donation }) => donation.paymentMode === paymentFilter,
      );
    }

    filtered.sort((left, right) => {
      switch (sortBy) {
        case "newest":
          return right.donation.donatedAt.localeCompare(
            left.donation.donatedAt,
          );
        case "oldest":
          return left.donation.donatedAt.localeCompare(
            right.donation.donatedAt,
          );
        case "amountHigh":
          return right.donation.amount - left.donation.amount;
        case "amountLow":
          return left.donation.amount - right.donation.amount;
        default:
          return 0;
      }
    });

    return filtered;
  }, [appliedSearch, paymentFilter, resolvedDonations, sortBy, statusFilter]);

  const supportedCampaignCount = new Set(
    visibleDonations.map(({ campaign }) => campaign.id),
  );

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        {visibleDonations.length} donation
        {visibleDonations.length === 1 ? "" : "s"} ·{" "}
        {supportedCampaignCount.size} campaign
        {supportedCampaignCount.size === 1 ? "" : "s"} supported
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative w-full sm:w-auto sm:min-w-[320px]">
          <HugeiconsIcon
            icon={Search01Icon}
            size={14}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground/50"
          />
          <Input
            placeholder="Search donations..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            onKeyDown={handleSearchKeyDown}
            className="pl-8"
          />
        </div>

        <div className="flex w-full items-center gap-2 sm:w-auto">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-auto flex-1 sm:flex-none">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {DONATION_STATUS_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={paymentFilter} onValueChange={setPaymentFilter}>
            <SelectTrigger className="w-auto flex-1 sm:flex-none">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PAYMENT_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={sortBy}
            onValueChange={(value) =>
              setSortBy(value as DonationHistorySortKey)
            }
          >
            <SelectTrigger className="w-auto flex-1 sm:flex-none">
              <span className="text-muted-foreground">Sort:</span>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button asChild className="w-full px-4 sm:ml-auto sm:w-auto">
          <Link href="/campaigns">View Active Campaigns</Link>
        </Button>
      </div>

      <div className="space-y-2">
        {visibleDonations.length === 0 ? (
          <div className="flex flex-col items-center justify-center border border-dashed border-border/60 py-16 text-center">
            <p className="text-sm font-medium text-muted-foreground">
              No donations found
            </p>
            <p className="mt-1 text-xs text-muted-foreground/60">
              Try adjusting your search, filters, or sort order.
            </p>
          </div>
        ) : (
          visibleDonations.map(({ donation, campaign }) => {
            return (
              <Link
                key={donation.id}
                href={`/app/my-donations/${donation.id}`}
                className={`group relative block overflow-hidden border p-4 backdrop-blur-sm transition-colors ${DONATION_ITEM_CLASSNAMES[campaign.status]}`}
              >
                <div className="pointer-events-none absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary via-[#ff8c42] to-[#ff6b9d]" />
                <div className="pointer-events-none absolute right-0 top-0 h-16 w-16 bg-[radial-gradient(circle,rgba(255,255,255,0.8)_0%,rgba(255,255,255,0)_72%)]" />
                <div className="min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className={STATUS_BADGE_CLASSNAMES[campaign.status]}>
                      {campaign.status}
                    </Badge>
                    {donation.paymentMode === "wallet" && (
                      <Badge className="border-primary/20 bg-primary/10 text-primary">
                        Onchain
                      </Badge>
                    )}
                    <span className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
                      {getDonationPaymentModeLabel(donation.paymentMode)}
                    </span>
                    <span className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
                      {formatDonationHistoryDate(donation.donatedAt)}
                    </span>
                  </div>

                  <div>
                    <p className="text-lg font-semibold tracking-[-0.02em] text-primary/90">
                      ₱{donation.amount.toLocaleString()}
                    </p>
                    <h2 className="mt-1 text-sm font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
                      {campaign.title}
                    </h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Organizer: {campaign.organizer.name}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
