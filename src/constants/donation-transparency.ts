import type { ActiveDonation } from "@/constants/donations";

export type DonationTransparencyStatus = "anchored" | "syncing" | "queued";

export type DonationTransparencyEvent = {
  date: string;
  label: string;
  details: string;
  reference: string;
  status: DonationTransparencyStatus;
};

export type DonationTransparency = {
  network: string;
  scope: string;
  lastAnchoredAt: string;
  batchId: string;
  recordsProtected: number;
  coverage: number;
  anchorStatus: "Anchored" | "Anchoring Live" | "Queued";
  eventHash: string;
  auditRoot: string;
  events: ReadonlyArray<DonationTransparencyEvent>;
};

function createPseudoHash(input: string): string {
  const seeds = [0x811c9dc5, 0x9e3779b1, 0x85ebca6b, 0xc2b2ae35] as const;

  const segments = seeds.map((seed, index) => {
    let hash: number = seed;

    for (const char of `${input}:${String(index)}`) {
      hash ^= char.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }

    return (hash >>> 0).toString(16).padStart(8, "0");
  });

  return `0x${segments.join("")}`;
}

function createTransparencyEvents(
  donation: ActiveDonation,
): ReadonlyArray<DonationTransparencyEvent> {
  const latestUpdateDate = donation.updates[0]?.date ?? donation.createdAt;
  const latestDonationDate = donation.donors[0]?.date ?? latestUpdateDate;

  const baseEvents: readonly DonationTransparencyEvent[] = [
    {
      date: donation.createdAt,
      label: "Campaign manifest sealed",
      details:
        "Title, target, organizer, and public brief anchored as a proof manifest.",
      reference: createPseudoHash(`${donation.id}:campaign`).slice(0, 14),
      status: "anchored",
    },
    {
      date: latestDonationDate,
      label: "Donation batch mirrored",
      details:
        "Critical payment records were grouped and committed into the latest batch.",
      reference: createPseudoHash(`${donation.id}:donations`).slice(0, 14),
      status: donation.status === "completed" ? "anchored" : "syncing",
    },
  ];

  if (donation.status === "completed") {
    return [
      ...baseEvents,
      {
        date: latestUpdateDate,
        label: "Completion report anchored",
        details:
          "Final delivery evidence and liquidation summary were sealed into the archive root.",
        reference: createPseudoHash(`${donation.id}:completion`).slice(0, 14),
        status: "anchored",
      },
    ] as const;
  }

  if (donation.status === "urgent") {
    return [
      ...baseEvents,
      {
        date: latestUpdateDate,
        label: "Emergency proof sync active",
        details:
          "Disbursement and field updates are queued into the next public proof window.",
        reference: createPseudoHash(`${donation.id}:emergency`).slice(0, 14),
        status: "syncing",
      },
    ] as const;
  }

  return [
    ...baseEvents,
    {
      date: latestUpdateDate,
      label: "Milestone evidence queued",
      details:
        "Operational updates are staged for the next anchor once the batch threshold is met.",
      reference: createPseudoHash(`${donation.id}:milestone`).slice(0, 14),
      status: "queued",
    },
  ] as const;
}

export function getDonationTransparency(
  donation: ActiveDonation,
): DonationTransparency {
  const lastAnchoredAt = donation.updates[0]?.date ?? donation.createdAt;
  const batchId = `HST-${donation.createdAt.replaceAll("-", "")}-${donation.id
    .slice(-3)
    .toUpperCase()}`;
  const recordsProtected =
    donation.updates.length +
    donation.breakdown.length +
    donation.donors.length +
    2;

  const coverage =
    donation.status === "completed"
      ? 100
      : donation.status === "urgent"
        ? 96
        : 88;

  const anchorStatus =
    donation.status === "completed"
      ? "Anchored"
      : donation.status === "urgent"
        ? "Anchoring Live"
        : "Queued";

  return {
    network: "Base Sepolia",
    scope: "Critical records only",
    lastAnchoredAt,
    batchId,
    recordsProtected,
    coverage,
    anchorStatus,
    eventHash: createPseudoHash(`${donation.id}:event:${lastAnchoredAt}`),
    auditRoot: createPseudoHash(
      `${donation.id}:root:${lastAnchoredAt}:${String(donation.targetAmount)}`,
    ),
    events: createTransparencyEvents(donation),
  };
}
