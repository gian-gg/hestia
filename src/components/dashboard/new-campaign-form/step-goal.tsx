"use client";

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { DonationStatus } from "@/constants/campaigns";

import {
  CATEGORY_OPTIONS,
  STATUS_OPTIONS,
  type CampaignCategory,
} from "./types";

type StepGoalProps = {
  category: CampaignCategory;
  status: DonationStatus;
  targetAmount: string;
  startDate: string;
  endDate: string;
  onCategoryChange: (value: CampaignCategory) => void;
  onStatusChange: (value: DonationStatus) => void;
  onTargetAmountChange: (value: string) => void;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
};

export function StepGoal({
  category,
  status,
  targetAmount,
  startDate,
  endDate,
  onCategoryChange,
  onStatusChange,
  onTargetAmountChange,
  onStartDateChange,
  onEndDateChange,
}: StepGoalProps) {
  return (
    <FieldSet>
      <FieldLegend>Goal & timeline</FieldLegend>
      <FieldDescription className="-mt-1.5">
        How much you need and how long the campaign runs.
      </FieldDescription>

      <FieldGroup className="mt-4">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="category">Category</FieldLabel>
            <Select
              value={category}
              onValueChange={(v) => onCategoryChange(v as CampaignCategory)}
            >
              <SelectTrigger id="category" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORY_OPTIONS.map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field>
            <FieldLabel htmlFor="status">Status</FieldLabel>
            <Select
              value={status}
              onValueChange={(v) => onStatusChange(v as DonationStatus)}
            >
              <SelectTrigger id="status" className="w-full">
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
          </Field>

          <Field>
            <FieldLabel htmlFor="start-date">Start date</FieldLabel>
            <Input
              id="start-date"
              type="date"
              value={startDate}
              onChange={(e) => onStartDateChange(e.target.value)}
              max={endDate || undefined}
              required
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="end-date">End date</FieldLabel>
            <Input
              id="end-date"
              type="date"
              value={endDate}
              onChange={(e) => onEndDateChange(e.target.value)}
              min={startDate || undefined}
              required
            />
          </Field>

          {startDate && endDate && new Date(startDate) >= new Date(endDate) && (
            <p role="alert" className="text-xs text-destructive sm:col-span-2">
              End date must be after the start date.
            </p>
          )}

          <div className="sm:col-span-2">
            <Field>
              <FieldLabel htmlFor="target-amount">
                Target amount (PHP)
              </FieldLabel>
              <Input
                id="target-amount"
                type="number"
                inputMode="numeric"
                min={0}
                step={500}
                value={targetAmount}
                onChange={(e) => onTargetAmountChange(e.target.value)}
                placeholder="0"
                required
              />
            </Field>
          </div>
        </div>
      </FieldGroup>
    </FieldSet>
  );
}
