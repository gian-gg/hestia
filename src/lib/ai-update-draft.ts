export type DraftMode = "spend" | "milestone" | "thanks" | "progress";

export type DraftCampaignContext = {
  title: string;
  targetAmount: number;
  raisedAmount: number;
  donorCount: number;
  breakdown: ReadonlyArray<{ label: string; amount: number }>;
  category: string;
  location: string;
};

export type DraftInput = {
  mode: DraftMode;
  notes?: string;
  photoCount: number;
  variantSeed?: number;
  campaign: DraftCampaignContext;
};

export type DraftOutput = {
  title: string;
  body: string;
};

const PESO = "₱";

function formatPeso(amount: number): string {
  return `${PESO}${amount.toLocaleString("en-PH")}`;
}

function pickVariant<T>(variants: ReadonlyArray<T>, seed: number): T {
  const index = Math.abs(seed) % variants.length;
  return variants[index] ?? variants[0]!;
}

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) | 0;
  }
  return hash;
}

function progressPct(raised: number, target: number): number {
  if (target <= 0) return 0;
  return Math.min(100, Math.round((raised / target) * 100));
}

function topBreakdownLine(
  breakdown: DraftCampaignContext["breakdown"],
  seed: number,
): { label: string; amount: number } | null {
  if (breakdown.length === 0) return null;
  return pickVariant(breakdown, seed);
}

function notesBlock(notes?: string): string {
  const trimmed = notes?.trim() ?? "";
  if (!trimmed) return "";
  return `\n\nFrom the team on the ground:\n"${trimmed}"`;
}

function photoLine(photoCount: number): string {
  if (photoCount === 0) return "";
  if (photoCount === 1)
    return "\n\nA photo from today is attached for reference.";
  return `\n\n${String(photoCount)} photos from today are attached so you can see the work in progress.`;
}

function draftSpend(input: DraftInput, seed: number): DraftOutput {
  const { campaign } = input;
  const line = topBreakdownLine(campaign.breakdown, seed);
  const pct = progressPct(campaign.raisedAmount, campaign.targetAmount);

  const titleVariants = line
    ? [
        `Funds deployed: ${line.label}`,
        `Update — ${line.label} covered`,
        `${line.label} now in motion`,
      ]
    : [
        `Funds deployed for ${campaign.title}`,
        `Spending update from ${campaign.location}`,
        `On-the-ground update from ${campaign.location}`,
      ];

  const lineBlock = line
    ? `Today we put donor funds to work on **${line.label}** (${formatPeso(line.amount)} of the original budget).`
    : `Today we put donor funds to work on the next item in our budget.`;

  const body =
    `Quick update for everyone backing this ${campaign.category.toLowerCase()} effort in ${campaign.location}.\n\n` +
    `${lineBlock} So far we've raised ${formatPeso(campaign.raisedAmount)} of our ${formatPeso(campaign.targetAmount)} goal — that's ${String(pct)}% of the way there, thanks to ${String(campaign.donorCount)} donors.` +
    notesBlock(input.notes) +
    photoLine(input.photoCount) +
    `\n\nWe'll keep posting receipts and progress as the work continues. — The team at ${campaign.title}.`;

  return {
    title: pickVariant(titleVariants, seed),
    body,
  };
}

function draftMilestone(input: DraftInput, seed: number): DraftOutput {
  const { campaign } = input;
  const pct = progressPct(campaign.raisedAmount, campaign.targetAmount);

  const titleVariants = [
    `${String(pct)}% of the way there`,
    `Milestone hit: ${formatPeso(campaign.raisedAmount)} raised`,
    `${String(campaign.donorCount)} donors and counting`,
  ];

  const body =
    `A milestone moment for ${campaign.title}.\n\n` +
    `We've now raised **${formatPeso(campaign.raisedAmount)} of ${formatPeso(campaign.targetAmount)}** — ${String(pct)}% of the goal — across ${String(campaign.donorCount)} donors. Every contribution gets us closer to delivering on what we promised in ${campaign.location}.` +
    notesBlock(input.notes) +
    photoLine(input.photoCount) +
    `\n\nIf you've shared this campaign with friends or family, thank you. The next push gets us to the finish line.`;

  return {
    title: pickVariant(titleVariants, seed),
    body,
  };
}

function draftThanks(input: DraftInput, seed: number): DraftOutput {
  const { campaign } = input;

  const titleVariants = [
    `Thank you to our ${String(campaign.donorCount)} donors`,
    `From all of us at ${campaign.title} — thank you`,
    `Gratitude from ${campaign.location}`,
  ];

  const body =
    `To everyone who has donated to ${campaign.title}: thank you.\n\n` +
    `Your ${formatPeso(campaign.raisedAmount)} in collective support — across ${String(campaign.donorCount)} donors — is what's making this ${campaign.category.toLowerCase()} work possible in ${campaign.location}. None of this happens without you.` +
    notesBlock(input.notes) +
    photoLine(input.photoCount) +
    `\n\nWe'll keep posting honest updates so you can see exactly where every peso goes.`;

  return {
    title: pickVariant(titleVariants, seed),
    body,
  };
}

function draftProgress(input: DraftInput, seed: number): DraftOutput {
  const { campaign } = input;
  const pct = progressPct(campaign.raisedAmount, campaign.targetAmount);
  const line = topBreakdownLine(campaign.breakdown, seed);

  const titleVariants = [
    `Where things stand this week`,
    `Progress update from ${campaign.location}`,
    `What's happened since the last update`,
  ];

  const focus = line
    ? `Right now our focus is on **${line.label}** (budgeted at ${formatPeso(line.amount)}).`
    : `We're working through the next item on our budget plan.`;

  const body =
    `Sharing where ${campaign.title} stands today.\n\n` +
    `We're at ${formatPeso(campaign.raisedAmount)} of ${formatPeso(campaign.targetAmount)} (${String(pct)}%), with ${String(campaign.donorCount)} donors backing the work. ${focus}` +
    notesBlock(input.notes) +
    photoLine(input.photoCount) +
    `\n\nMore updates soon — and as always, please reach out if you want more detail on any line item.`;

  return {
    title: pickVariant(titleVariants, seed),
    body,
  };
}

export function generateUpdateDraft(input: DraftInput): DraftOutput {
  const seed =
    (input.variantSeed ?? 0) +
    input.photoCount * 7 +
    hashString(input.notes ?? "") +
    hashString(input.mode);

  switch (input.mode) {
    case "spend":
      return draftSpend(input, seed);
    case "milestone":
      return draftMilestone(input, seed);
    case "thanks":
      return draftThanks(input, seed);
    case "progress":
      return draftProgress(input, seed);
  }
}

export function simulateDraftLatency(): Promise<void> {
  const ms = 1200 + Math.floor(Math.random() * 600);
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export const DRAFT_MODE_LABELS: Record<
  DraftMode,
  { label: string; hint: string }
> = {
  spend: {
    label: "Proof of spend",
    hint: "Funds deployed against your budget breakdown.",
  },
  milestone: {
    label: "Milestone",
    hint: "Hit a % of goal, beneficiaries reached, or a key moment.",
  },
  thanks: {
    label: "Thank-you",
    hint: "Appreciation post for current donors.",
  },
  progress: {
    label: "General progress",
    hint: "Open notes on where things stand.",
  },
};
