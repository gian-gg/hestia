"use client";

import { FieldDescription, FieldLegend, FieldSet } from "@/components/ui/field";
import type { DonationStatus } from "@/constants/campaigns";
import { cn } from "@/lib/utils";

import {
  PHP,
  type BreakdownRow,
  type CampaignCategory,
  type ImageItem,
} from "./types";

type StepReviewProps = {
  title: string;
  shortDescription: string;
  longDescription: string;
  location: string;
  category: CampaignCategory;
  status: DonationStatus;
  targetAmount: string;
  startDate: string;
  endDate: string;
  banner: ImageItem | null;
  icon: ImageItem | null;
  breakdownRows: readonly BreakdownRow[];
  breakdownTotal: number;
  target: number;
  targetMismatch: boolean;
};

export function StepReview({
  title,
  shortDescription,
  longDescription,
  location,
  category,
  status,
  targetAmount,
  startDate,
  endDate,
  banner,
  icon,
  breakdownRows,
  breakdownTotal,
  target,
  targetMismatch,
}: StepReviewProps) {
  return (
    <FieldSet>
      <FieldLegend>Review</FieldLegend>
      <FieldDescription className="-mt-1.5">
        Last look before publishing. You can still go back and edit any section.
      </FieldDescription>

      <div className="mt-4 space-y-5 text-sm">
        {banner && (
          <div className="overflow-hidden border border-border/60">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={banner.url}
              alt="Banner preview"
              className="aspect-[820/312] w-full object-cover"
            />
          </div>
        )}

        <div className="flex items-center gap-3">
          {icon && (
            <div className="overflow-hidden border border-border/60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={icon.url}
                alt="Icon preview"
                className="aspect-square w-14 object-cover"
              />
            </div>
          )}
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Title
            </p>
            <p className="mt-1 text-base font-semibold tracking-[-0.01em]">
              {title || "—"}
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Category
            </p>
            <p className="mt-1">{category}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Status
            </p>
            <p className="mt-1 capitalize">{status}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Target
            </p>
            <p className="mt-1 font-medium tabular-nums">
              {PHP.format(Number(targetAmount) || 0)}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Start date
            </p>
            <p className="mt-1 tabular-nums">{startDate || "—"}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              End date
            </p>
            <p className="mt-1 tabular-nums">{endDate || "—"}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Location
            </p>
            <p className="mt-1">{location || "—"}</p>
          </div>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Short description
          </p>
          <p className="mt-1 text-foreground/85">{shortDescription || "—"}</p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Long description
          </p>
          <p className="mt-1 whitespace-pre-wrap text-foreground/85">
            {longDescription || "—"}
          </p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Fund breakdown
          </p>
          <ul className="mt-2 divide-y divide-border/40 border border-border/60">
            {breakdownRows.length === 0 ? (
              <li className="px-3 py-2 text-xs text-muted-foreground">
                No items added.
              </li>
            ) : (
              breakdownRows.map((row) => (
                <li
                  key={row.id}
                  className="flex items-center justify-between gap-3 px-3 py-2 text-xs"
                >
                  <span>{row.label}</span>
                  <span className="font-medium tabular-nums">
                    {PHP.format(Number(row.amount) || 0)}
                  </span>
                </li>
              ))
            )}
            <li className="flex items-center justify-between gap-3 bg-background/60 px-3 py-2 text-xs">
              <span className="font-semibold">Total</span>
              <span
                className={cn(
                  "font-semibold tabular-nums",
                  targetMismatch && "text-destructive",
                )}
              >
                {PHP.format(breakdownTotal)}
              </span>
            </li>
          </ul>
          {targetMismatch && (
            <p className="mt-1.5 text-[11px] text-destructive">
              Total doesn&apos;t match the target of {PHP.format(target)}.
            </p>
          )}
        </div>
      </div>
    </FieldSet>
  );
}
