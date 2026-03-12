"use client";

import { Input } from "@/components/ui/input";

const PRESET_AMOUNTS: readonly number[] = [100, 250, 500, 1000, 2500];

type AmountStepProps = {
  amount: number | null;
  onSelectAmount: (amount: number) => void;
  onCustomAmountChange: (value: string) => void;
};

export function AmountStep({
  amount,
  onSelectAmount,
  onCustomAmountChange,
}: AmountStepProps) {
  const hasValidAmount = amount !== null && amount > 0;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {PRESET_AMOUNTS.map((presetAmount) => {
          const isSelected = amount === presetAmount;

          return (
            <button
              key={presetAmount}
              type="button"
              className={`border px-4 py-3 text-left text-sm font-medium transition-colors ${
                isSelected
                  ? "border-primary/40 bg-primary/12"
                  : "border-border/55 bg-background/70 hover:border-primary/25"
              }`}
              onClick={() => onSelectAmount(presetAmount)}
            >
              ₱{presetAmount.toLocaleString()}
            </button>
          );
        })}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="donation-amount"
          className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground"
        >
          Custom Amount
        </label>
        <Input
          id="donation-amount"
          type="number"
          min={1}
          step={1}
          inputMode="numeric"
          value={amount ?? ""}
          placeholder="Enter amount in PHP"
          onChange={(event) => onCustomAmountChange(event.target.value)}
          aria-invalid={!hasValidAmount ? true : undefined}
        />
      </div>

      {!hasValidAmount && (
        <p className="text-xs text-muted-foreground">
          Enter a valid amount to continue.
        </p>
      )}
    </div>
  );
}
