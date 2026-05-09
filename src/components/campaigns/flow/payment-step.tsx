"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import type { ActiveDonation } from "@/constants/campaigns";
import {
  formatCompactIdentifier,
  getCampaignWeb3Preview,
} from "@/constants/web3-preview";
import type { DonationPaymentMode } from "@/types/donation-flow";

type PaymentStepProps = {
  donation: ActiveDonation;
  paymentMode: DonationPaymentMode | null;
  onSelectPaymentMode: (paymentMode: DonationPaymentMode) => void;
};

type BrandLogo = {
  label: string;
  slug?: string;
  color: string;
};

const PAYMENT_MODE_OPTIONS: ReadonlyArray<{
  value: DonationPaymentMode;
  label: string;
  description: string;
  brands: readonly BrandLogo[];
}> = [
  {
    value: "ewallet",
    label: "E-Wallet",
    description: "Tag as a mobile wallet payment.",
    brands: [
      { label: "GCash", slug: "gcash", color: "007DFE" },
      { label: "Maya", slug: "paymaya", color: "00B14F" },
      { label: "GrabPay", slug: "grab", color: "00B14F" },
    ],
  },
  {
    value: "card",
    label: "Debit or Credit Card",
    description: "Tag as a card payment.",
    brands: [
      { label: "Visa", slug: "visa", color: "1A1F71" },
      { label: "Mastercard", slug: "mastercard", color: "EB001B" },
      { label: "American Express", slug: "americanexpress", color: "006FCF" },
    ],
  },
  {
    value: "bank",
    label: "Bank Transfer",
    description: "Tag as a bank transfer.",
    brands: [
      { label: "BPI", color: "A31D2E" },
      { label: "BDO", color: "003DA5" },
      { label: "UnionBank", color: "FF7F00" },
    ],
  },
];

function BrandPill({
  children,
  title,
}: {
  children: React.ReactNode;
  title?: string;
}) {
  return (
    <span
      className="inline-flex h-5 items-center rounded-sm bg-white px-1.5 ring-1 ring-border/40"
      title={title}
    >
      {children}
    </span>
  );
}

function BrandLogoMark({ brand }: { brand: BrandLogo }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!brand.slug || imgFailed) {
    return (
      <BrandPill title={brand.label}>
        <span
          className="text-[10px] font-bold tracking-tight"
          style={{ color: `#${brand.color}` }}
        >
          {brand.label}
        </span>
      </BrandPill>
    );
  }

  return (
    <BrandPill title={brand.label}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://cdn.simpleicons.org/${brand.slug}/${brand.color}`}
        alt={brand.label}
        className="h-3 w-auto"
        loading="lazy"
        decoding="async"
        onError={() => setImgFailed(true)}
      />
    </BrandPill>
  );
}

function BrandLogos({ brands }: { brands: readonly BrandLogo[] }) {
  return (
    <div className="mt-2.5 flex flex-wrap items-center gap-2">
      {brands.map((brand) => (
        <BrandLogoMark key={brand.label} brand={brand} />
      ))}
    </div>
  );
}

export function PaymentStep({
  donation,
  paymentMode,
  onSelectPaymentMode,
}: PaymentStepProps) {
  const web3Preview = getCampaignWeb3Preview(donation.id);
  const supportsWalletDonation = web3Preview.walletDonationEnabled;

  return (
    <div className="space-y-5">
      <div className="border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-[11px] leading-relaxed text-amber-800">
        <span className="font-semibold uppercase tracking-[0.14em]">Demo</span>{" "}
        — payments are simulated. Picking a method only tags your donation; no
        charge is made.
      </div>

      {supportsWalletDonation && (
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className="border-emerald-500/25 bg-emerald-500/10 text-emerald-700"
          >
            {web3Preview.network} available
          </Badge>
        </div>
      )}

      <div className="grid gap-2.5">
        {PAYMENT_MODE_OPTIONS.map((option) => {
          const isSelected = paymentMode === option.value;

          return (
            <button
              key={option.value}
              type="button"
              className={`border px-4 py-3 text-left transition-colors ${
                isSelected
                  ? "border-primary/40 bg-primary/12"
                  : "border-border/55 bg-background/70 hover:border-primary/25"
              }`}
              onClick={() => {
                onSelectPaymentMode(option.value);
              }}
            >
              <p className="text-sm font-semibold tracking-[-0.01em]">
                {option.label}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {option.description}
              </p>
              <BrandLogos brands={option.brands} />
            </button>
          );
        })}

        {supportsWalletDonation && (
          <button
            type="button"
            className={`border px-4 py-3 text-left transition-colors ${
              paymentMode === "wallet"
                ? "border-primary/45 bg-primary/12"
                : "border-primary/20 bg-[linear-gradient(135deg,rgba(255,62,62,0.08),rgba(255,140,66,0.08),rgba(255,255,255,0.96))] hover:border-primary/35"
            }`}
            onClick={() => {
              onSelectPaymentMode("wallet");
            }}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold tracking-[-0.01em]">
                  Wallet Donation
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Tag as an onchain donation on {web3Preview.network}.
                </p>
              </div>
              <Badge className="border-primary/20 bg-primary/12 text-primary">
                Simulated
              </Badge>
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              <div className="border border-border/45 bg-background/70 p-2.5">
                <p className="text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                  Network
                </p>
                <p className="mt-1 text-xs font-medium">
                  {web3Preview.network}
                </p>
              </div>
              <div className="border border-border/45 bg-background/70 p-2.5">
                <p className="text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                  Tokens
                </p>
                <p className="mt-1 text-xs font-medium">
                  {web3Preview.acceptedTokens.join(", ")}
                </p>
              </div>
              <div className="border border-border/45 bg-background/70 p-2.5">
                <p className="text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                  Treasury
                </p>
                <p className="mt-1 text-xs font-medium">
                  {formatCompactIdentifier(web3Preview.treasuryAddress)}
                </p>
              </div>
            </div>
          </button>
        )}
      </div>

      {paymentMode === null && (
        <p className="text-xs text-muted-foreground">
          Select a method label to continue.
        </p>
      )}
    </div>
  );
}
