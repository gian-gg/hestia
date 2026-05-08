"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import { FieldDescription, FieldLegend, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

import { PHP, type BreakdownRow } from "./types";

type StepBreakdownProps = {
  rows: readonly BreakdownRow[];
  total: number;
  target: number;
  targetMismatch: boolean;
  onUpdateRow: (id: string, patch: Partial<BreakdownRow>) => void;
  onAddRow: () => void;
  onRemoveRow: (id: string) => void;
};

export function StepBreakdown({
  rows,
  total,
  target,
  targetMismatch,
  onUpdateRow,
  onAddRow,
  onRemoveRow,
}: StepBreakdownProps) {
  return (
    <FieldSet>
      <FieldLegend>Fund breakdown</FieldLegend>
      <FieldDescription className="-mt-1.5">
        Itemize how donations will be spent. Helps build donor trust.
      </FieldDescription>

      <div className="mt-4 flex flex-col gap-3">
        {rows.map((row, index) => (
          <div
            key={row.id}
            className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_12rem_auto] sm:items-start"
          >
            <Input
              aria-label={`Breakdown line ${index + 1} label`}
              value={row.label}
              onChange={(e) => onUpdateRow(row.id, { label: e.target.value })}
              placeholder="Item"
            />
            <Input
              aria-label={`Breakdown line ${index + 1} amount`}
              type="number"
              inputMode="numeric"
              min={0}
              step={100}
              value={row.amount}
              onChange={(e) => onUpdateRow(row.id, { amount: e.target.value })}
              placeholder="0"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => onRemoveRow(row.id)}
              disabled={rows.length === 1}
              aria-label={`Remove breakdown line ${index + 1}`}
            >
              <HugeiconsIcon icon={Cancel01Icon} size={14} strokeWidth={2.2} />
            </Button>
          </div>
        ))}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="gap-2"
            onClick={onAddRow}
          >
            <HugeiconsIcon icon={Add01Icon} size={14} strokeWidth={2.2} />
            Add line item
          </Button>

          <p
            className={cn(
              "text-xs",
              targetMismatch ? "text-destructive" : "text-muted-foreground",
            )}
          >
            Total allocated:{" "}
            <span className="font-medium text-foreground">
              {PHP.format(total)}
            </span>
            {targetMismatch && (
              <span className="ml-2">(target {PHP.format(target)})</span>
            )}
          </p>
        </div>
      </div>
    </FieldSet>
  );
}
