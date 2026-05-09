import type {
  ActiveDonation,
  CampaignMilestoneType,
} from "@/constants/campaigns";

export type ProofRecordKind = "manifest" | "milestone" | "update";

export type ProofRecord = {
  id: string;
  kind: ProofRecordKind;
  label: string;
  occurredAt: string;
  contentHash: string;
};

export type DonationTransparency = {
  network: string;
  batchId: string;
  auditRoot: string;
  records: readonly ProofRecord[];
  coverage: number;
  anchoredCount: number;
  totalCount: number;
};

export const MILESTONE_LABEL: Record<CampaignMilestoneType, string> = {
  started: "Campaign started",
  verified: "Verified by Hestia",
  completed: "Campaign completed",
  edited: "Campaign details updated",
  "goal-25": "25% of goal raised",
  "goal-50": "Halfway to the goal",
  "goal-75": "75% of goal raised",
  "goal-100": "Goal reached",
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

export function getDonationTransparency(
  donation: ActiveDonation,
): DonationTransparency {
  const manifest: ProofRecord = {
    id: "manifest",
    kind: "manifest",
    label: "Campaign manifest",
    occurredAt: donation.createdAt,
    contentHash: createPseudoHash(
      `${donation.id}:manifest:${donation.title}:${donation.createdAt}:${String(
        donation.targetAmount,
      )}`,
    ),
  };

  const milestoneRecords: ProofRecord[] = donation.milestones.map(
    (milestone) => ({
      id: `milestone-${milestone.id}`,
      kind: "milestone",
      label: MILESTONE_LABEL[milestone.type],
      occurredAt: milestone.occurredAt,
      contentHash: createPseudoHash(
        `${donation.id}:milestone:${milestone.type}:${milestone.occurredAt}`,
      ),
    }),
  );

  const updateRecords: ProofRecord[] = donation.updates.map((update) => ({
    id: `update-${update.id}`,
    kind: "update",
    label: update.title,
    occurredAt: update.createdAt,
    contentHash: createPseudoHash(
      `${donation.id}:update:${update.id}:${update.createdAt}`,
    ),
  }));

  const records = [manifest, ...milestoneRecords, ...updateRecords].sort(
    (a, b) =>
      a.occurredAt < b.occurredAt ? 1 : a.occurredAt > b.occurredAt ? -1 : 0,
  );

  const totalCount = records.length;
  const anchoredCount = totalCount;
  const coverage =
    totalCount === 0 ? 0 : Math.round((anchoredCount / totalCount) * 100);

  const batchId = `HST-${donation.createdAt.replaceAll("-", "")}-${donation.id
    .slice(-4)
    .toUpperCase()}`;

  const auditRoot = createPseudoHash(
    `${donation.id}:root:${records.map((r) => r.contentHash).join(":")}`,
  );

  return {
    network: "Paseo Asset Hub",
    batchId,
    auditRoot,
    records,
    coverage,
    anchoredCount,
    totalCount,
  };
}
