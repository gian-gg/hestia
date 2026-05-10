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

export const GRAIN_TEXTURE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.92' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23grain)' opacity='0.9'/%3E%3C/svg%3E\")";

/* ─── Section copy ────────────────────────────────────────────────────────── */

export type ProblemCard = {
  kicker: string;
  title: string;
  body: string;
};

export const PROBLEM_CARDS: readonly ProblemCard[] = [
  {
    kicker: "Manual friction",
    title: "Hundreds of wallet screenshots, one inbox.",
    body: "Organizers verify donations one-by-one across DMs, threads, and group chats — losing receipts, missing donors, and burning out before relief even ships.",
  },
  {
    kicker: "The black box",
    title: "Donors never see where the peso lands.",
    body: "Once money leaves a wallet, the trail goes dark. Without proof, even sincere campaigns get lumped in with the noise and donor fatigue sets in.",
  },
  {
    kicker: "Information lag",
    title: "Liquidation reports arrive weeks late.",
    body: "Hand-typed PDFs, screenshotted spreadsheets, posted long after the campaign closed — too slow to rebuild trust for the next drive.",
  },
];

export type FeaturePillar = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  span: "wide" | "tall" | "default";
};

export const FEATURE_PILLARS: readonly FeaturePillar[] = [
  {
    id: "verified-orgs",
    kicker: "Verified organizations",
    title: "Every organizer cleared before they fundraise.",
    body: "NGOs, student councils, and barangay leads submit registration documents once. Hestia admins review, approve, and stamp each org so donors see verified status, not promises.",
    span: "wide",
  },
  {
    id: "real-time-tracking",
    kicker: "Real-time tracking",
    title: "Watch the meter move as donations land.",
    body: "Live progress bars, donor counts, and peso totals update the moment a contribution is logged.",
    span: "default",
  },
  {
    id: "public-ledger",
    kicker: "Public ledger",
    title: "A glass box, not a black box.",
    body: "Anyone can open a campaign and read the full donation history — names (or anonymous), amounts, timestamps, all out in the open.",
    span: "default",
  },
  {
    id: "campaign-updates",
    kicker: "Campaign updates",
    title: "Posts pinned to a verifiable timeline.",
    body: "Organizers ship updates with photos and short notes. Donors see progress without DMing for screenshots.",
    span: "tall",
  },
  {
    id: "proof-of-impact",
    kicker: "Proof of impact",
    title: "Auto-generated recap when the campaign closes.",
    body: "Final totals, family count, photo wall, and milestone timeline — published the moment the goal is hit.",
    span: "default",
  },
  {
    id: "blockchain-proof",
    kicker: "Blockchain proof",
    title: "Immutable audit trail under every campaign.",
    body: "Manifests, milestones, and updates are hashed and anchored on-chain so the public ledger can be independently verified.",
    span: "default",
  },
];

export type HowItWorksStep = {
  step: string;
  title: string;
  body: string;
};

export const DONOR_STEPS: readonly HowItWorksStep[] = [
  {
    step: "01",
    title: "Browse verified campaigns",
    body: "Pick a cause from organizers cleared by Hestia — every org carries a verified badge before it can collect a single peso.",
  },
  {
    step: "02",
    title: "Donate and get logged instantly",
    body: "Your contribution is recorded the moment it lands, attached to the campaign you backed, and added to the public ledger.",
  },
  {
    step: "03",
    title: "Watch the impact roll in",
    body: "Updates, milestones, and the final recap arrive in your dashboard — no DM threads, no waiting on liquidation PDFs.",
  },
];

export const ORGANIZER_STEPS: readonly HowItWorksStep[] = [
  {
    step: "01",
    title: "Verify your organization",
    body: "Submit registration once. Hestia admins review and approve, unlocking your ability to launch campaigns.",
  },
  {
    step: "02",
    title: "Launch a campaign",
    body: "Set a target, break down the budget, and publish. Donors land on a transparent page from minute one.",
  },
  {
    step: "03",
    title: "Post updates as they happen",
    body: "Drop progress notes and photos straight into the campaign timeline — no separate Facebook posts, no chasing screenshots.",
  },
  {
    step: "04",
    title: "Auto-recap and share",
    body: "When you hit the goal, Hestia compiles the final report, milestone trail, and photo wall for you to share.",
  },
];

export type AudienceFeature = {
  audience: "donors" | "organizers";
  title: string;
  subtitle: string;
  bullets: ReadonlyArray<string>;
  ctaLabel: string;
  ctaHref: string;
  ctaAuthedLabel?: string;
  ctaAuthedHref?: string;
};

export const AUDIENCE_FEATURES: readonly AudienceFeature[] = [
  {
    audience: "donors",
    title: "For donors",
    subtitle: "Give once. See exactly where it lands.",
    bullets: [
      "Verified organizations only — no shadow campaigns",
      "Live progress bar and public donation ledger",
      "Update timeline with photos from the field",
      "Public profile that recognizes every contribution",
      "Auto-recap when the campaign hits its goal",
    ],
    ctaLabel: "Browse campaigns",
    ctaHref: "/campaigns",
  },
  {
    audience: "organizers",
    title: "For organizers",
    subtitle: "Run a campaign without the DM chaos.",
    bullets: [
      "One verification, unlimited campaigns",
      "Budget breakdown built into the campaign page",
      "Update timeline replaces group-chat screenshots",
      "Donor list and live totals in one dashboard",
      "Auto-generated recap to close the loop",
    ],
    ctaLabel: "Start an organization",
    ctaHref: "/get-started",
    ctaAuthedLabel: "Open dashboard",
    ctaAuthedHref: "/app/my-campaigns",
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "How does Hestia verify organizations?",
    answer:
      "Every organization submits registration documents and contact details. Hestia admins review the submission and either approve, request changes, or reject it. Only verified organizations can collect donations, and donors see the verified badge on every campaign page.",
  },
  {
    question: "Where does my donation actually go?",
    answer:
      "Each campaign carries a budget breakdown — exact peso amounts allocated per category. As the organizer ships updates, the public ledger and timeline reflect what was bought, delivered, and remaining. Nothing about a donation is hidden.",
  },
  {
    question: "Does Hestia take a cut of donations?",
    answer:
      "No platform fee on the donation itself. Hestia is built to maximize the peso reaching the family — not to skim the drive.",
  },
  {
    question: "How do I become an approved organizer?",
    answer:
      "Click Get Started, create your organization, and submit verification details. The Hestia admin team reviews submissions and notifies you in-app once you're cleared to launch campaigns.",
  },
  {
    question: "Is Hestia only for the Philippines?",
    answer:
      "Hestia is built around Philippine community giving — pesos, local NGOs, barangay-level campaigns — but the architecture is currency-agnostic. Cross-border support is on the roadmap.",
  },
  {
    question: "What is the blockchain proof under each campaign?",
    answer:
      "Campaign manifests, milestones, and update posts are hashed and anchored on-chain. That means the public ledger you see on Hestia can be independently verified — no one, including Hestia, can quietly rewrite the record after the fact.",
  },
];

export const IMPACT_STATS = [
  { label: "Pesos delivered", value: 12480000, prefix: "₱", suffix: "" },
  { label: "Verified donors", value: 4900, prefix: "", suffix: "+" },
  { label: "Campaigns funded", value: 142, prefix: "", suffix: "" },
  { label: "Families served", value: 1284, prefix: "", suffix: "" },
] as const;

export type LandingTestimonial = {
  profileId: string;
  name: string;
  role: string;
  quote: string;
};

export const LANDING_TESTIMONIALS: readonly LandingTestimonial[] = [
  {
    profileId: "maria-gonzales",
    name: "Maria Gonzales",
    role: "Recurring donor · Cavite",
    quote:
      "I used to wait weeks for a screenshot of where my money went. On Hestia I can open the campaign and watch the timeline fill in by itself.",
  },
  {
    profileId: "dr-elena-reyes",
    name: "Dr. Elena Reyes",
    role: "Physician · Cebu City",
    quote:
      "For emergency medical drives, speed of trust matters. Verified orgs and a public ledger mean I can route help in minutes, not days.",
  },
  {
    profileId: "paolo-reyes",
    name: "Engr. Paolo Reyes",
    role: "Campaign organizer",
    quote:
      "We replaced four group chats and a shared sheet with one Hestia campaign page. Donors stopped asking the same three questions.",
  },
];

export const FOOTER_LINKS = [
  { label: "Instagram", href: "#" },
  { label: "X", href: "#" },
  { label: "Discord", href: "#" },
  { label: "hello@hestia.community", href: "#" },
] as const;
