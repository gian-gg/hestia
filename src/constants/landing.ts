/* ─── Landing Page Constants ──────────────────────────────────────────────── */

export const HERO_BADGES = [
  "92% donor return",
  "1,284 families served",
  "4m proof publish",
] as const;

export type HeroBadge = (typeof HERO_BADGES)[number];

export type TabContentStat = {
  label: string;
  value: number;
  prefix: string;
  suffix: string;
  progress: number | null;
};

export type TabContent = {
  sectionLabel: string;
  quote: string;
  person: string;
  role: string;
  stats: ReadonlyArray<TabContentStat>;
};

export const TAB_CONTENT: Record<HeroBadge, TabContent> = {
  "92% donor return": {
    sectionLabel: "Donor Retention",
    quote: "Our donors can feel impact moving week by week.",
    person: "Lea Santos",
    role: "Volunteer Coordinator",
    stats: [
      {
        label: "Total Raised",
        value: 847,
        prefix: "₱",
        suffix: "k",
        progress: 78,
      },
      {
        label: "Trust Score",
        value: 94,
        prefix: "",
        suffix: "%",
        progress: 94,
      },
      {
        label: "Active Donors",
        value: 4900,
        prefix: "",
        suffix: "+",
        progress: null,
      },
      {
        label: "Return Rate",
        value: 92,
        prefix: "",
        suffix: "%",
        progress: null,
      },
    ],
  },
  "1,284 families served": {
    sectionLabel: "Community Impact",
    quote: "Every family receives verified aid within 48 hours of donation.",
    person: "Marco Rivera",
    role: "Field Operations Lead",
    stats: [
      {
        label: "Families Served",
        value: 1284,
        prefix: "",
        suffix: "",
        progress: 64,
      },
      {
        label: "Aid Packages",
        value: 3200,
        prefix: "",
        suffix: "+",
        progress: 80,
      },
      {
        label: "Communities",
        value: 26,
        prefix: "",
        suffix: "",
        progress: null,
      },
      {
        label: "Satisfaction",
        value: 97,
        prefix: "",
        suffix: "%",
        progress: null,
      },
    ],
  },
  "4m proof publish": {
    sectionLabel: "Transparency",
    quote: "Real-time verification changed how our donors trust us.",
    person: "Ana Cruz",
    role: "Transparency Officer",
    stats: [
      { label: "Proof Speed", value: 4, prefix: "", suffix: "m", progress: 95 },
      {
        label: "Verified Txns",
        value: 12800,
        prefix: "",
        suffix: "+",
        progress: 88,
      },
      { label: "Uptime", value: 99, prefix: "", suffix: "%", progress: null },
      { label: "Reports", value: 842, prefix: "", suffix: "", progress: null },
    ],
  },
};

export const ACTIVITY_ITEMS = [
  "Sarah donated ₱2,500",
  "Family #234 received aid package",
  "New campaign: School Supplies Drive",
  "Marco verified delivery #1,847",
  "94% donor satisfaction this month",
  "Real-time tracking enabled",
  "1,284 families served",
  "Proof published in under 4 minutes",
];

export const PROJECT_STATUS_TOAST = {
  eyebrow: "Prototype notice",
  title: "This project is still a prototype",
  description:
    "Hestia is in early development. Features, data, and designs shown here are for demonstration purposes and may change significantly.",
  meta: "Work in progress",
  delayMs: 1000,
  durationMs: 12000,
} as const;

export const GRAIN_TEXTURE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.92' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23grain)' opacity='0.9'/%3E%3C/svg%3E\")";

export const FOOTER_LINKS = [
  { label: "Instagram", href: "#" },
  { label: "X", href: "#" },
  { label: "Discord", href: "#" },
  { label: "hello@hestia.community", href: "#" },
] as const;
