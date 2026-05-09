"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { DONATION_MESSAGE_MAX_LENGTH } from "@/types/donation-flow";

const PRESET_AMOUNTS: readonly number[] = [100, 250, 500, 1000, 2500];

type AmountStepProps = {
  amount: number | null;
  message: string;
  onSelectAmount: (amount: number) => void;
  onCustomAmountChange: (value: string) => void;
  onMessageChange: (value: string) => void;
};

export function AmountStep({
  amount,
  message,
  onSelectAmount,
  onCustomAmountChange,
  onMessageChange,
}: AmountStepProps) {
  const hasValidAmount = amount !== null && amount > 0;
  const messageLength = message.length;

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

      <div className="space-y-2 border-t border-border/45 pt-4">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="donation-message"
            className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground"
          >
            Message (optional)
          </label>
          <span
            className={`text-[10px] tabular-nums ${
              messageLength >= DONATION_MESSAGE_MAX_LENGTH
                ? "text-destructive"
                : "text-muted-foreground"
            }`}
          >
            {messageLength}/{DONATION_MESSAGE_MAX_LENGTH}
          </span>
        </div>
        <Textarea
          id="donation-message"
          value={message}
          rows={3}
          maxLength={DONATION_MESSAGE_MAX_LENGTH}
          placeholder="Leave a short note for the campaign organizers."
          onChange={(event) => onMessageChange(event.target.value)}
        />
      </div>
    </div>
  );
}
