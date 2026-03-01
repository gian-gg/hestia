/* ─── Active Donations Constants ─────────────────────────────────────────── */

export type DonationStatus = "active" | "urgent" | "completed";

export type DonationCategory =
  | "All"
  | "Education"
  | "Medical"
  | "Relief"
  | "Livelihood"
  | "Infrastructure";

export type DonationUpdate = {
  date: string;
  text: string;
};

export type DonationBreakdown = {
  label: string;
  amount: number;
};

export type ActiveDonation = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  location: string;
  createdAt: string;
  targetAmount: number;
  raisedAmount: number;
  donorCount: number;
  daysLeft: number;
  status: DonationStatus;
  category: Exclude<DonationCategory, "All">;
  organizer: {
    name: string;
    type: string;
  };
  updates: readonly DonationUpdate[];
  breakdown: readonly DonationBreakdown[];
};

export const DONATION_CATEGORIES: readonly DonationCategory[] = [
  "All",
  "Education",
  "Medical",
  "Relief",
  "Livelihood",
  "Infrastructure",
] as const;

export const ACTIVE_DONATIONS: readonly ActiveDonation[] = [
  {
    id: "don-001",
    title: "Barangay Rosario School Supplies Drive",
    description:
      "Providing notebooks, pens, and school bags to 120 students preparing for the new school year in Barangay Rosario.",
    longDescription:
      "As the new school year approaches, 120 students in Barangay Rosario face the reality of attending classes without basic supplies. Many families in this community earn below the poverty threshold, making school essentials a significant financial burden. This campaign provides each student with a complete kit: notebooks, ballpoint pens, pencils, rulers, a school bag, and basic art supplies. Gawad Kalinga volunteers will personally distribute the kits during a community day event, ensuring every child is ready for the first day of school.",
    location: "Barangay Rosario, Cavite",
    createdAt: "2026-02-10",
    targetAmount: 85000,
    raisedAmount: 72450,
    donorCount: 148,
    daysLeft: 12,
    status: "active",
    category: "Education",
    organizer: { name: "Gawad Kalinga", type: "NGO" },
    updates: [
      {
        date: "2026-02-28",
        text: "85% of school kits have been assembled and are ready for distribution.",
      },
      {
        date: "2026-02-22",
        text: "Bulk purchase of notebooks and bags completed at partner suppliers.",
      },
      {
        date: "2026-02-14",
        text: "Student roster finalized with local school administrators.",
      },
      {
        date: "2026-02-10",
        text: "Campaign launched — target: 120 student kits.",
      },
    ],
    breakdown: [
      { label: "School bags", amount: 30000 },
      { label: "Notebooks & paper", amount: 18000 },
      { label: "Writing supplies", amount: 12000 },
      { label: "Art materials", amount: 10000 },
      { label: "Distribution & logistics", amount: 15000 },
    ],
  },
  {
    id: "don-002",
    title: "Emergency Medical Fund — Typhoon Survivors",
    description:
      "Urgent medical supplies and first-aid kits for 340 families displaced by Typhoon Ondoy in Southern Leyte.",
    longDescription:
      "Typhoon Ondoy devastated Southern Leyte, displacing over 340 families and destroying local health infrastructure. Evacuation centers are overwhelmed and medical supplies are critically low. The Philippine Red Cross is mobilizing emergency medical kits containing antibiotics, wound care supplies, oral rehydration salts, and basic medications. Mobile medical teams are being deployed to reach isolated communities cut off by flooding and landslides. Every hour counts — families need immediate access to clean wound dressings and life-saving medications.",
    location: "Southern Leyte",
    createdAt: "2026-02-25",
    targetAmount: 250000,
    raisedAmount: 198000,
    donorCount: 412,
    daysLeft: 3,
    status: "urgent",
    category: "Medical",
    organizer: { name: "Philippine Red Cross", type: "Humanitarian Org" },
    updates: [
      {
        date: "2026-02-28",
        text: "Third mobile medical team deployed to Sitio Panaon.",
      },
      {
        date: "2026-02-27",
        text: "200 first-aid kits distributed across 3 evacuation centers.",
      },
      {
        date: "2026-02-26",
        text: "Initial medical supply shipment arrived in Tacloban staging area.",
      },
      {
        date: "2026-02-25",
        text: "Emergency campaign launched after Category 4 typhoon landfall.",
      },
    ],
    breakdown: [
      { label: "First-aid kits (340 units)", amount: 85000 },
      { label: "Antibiotics & medications", amount: 65000 },
      { label: "Mobile medical teams", amount: 50000 },
      { label: "Medical equipment", amount: 30000 },
      { label: "Transport & logistics", amount: 20000 },
    ],
  },
  {
    id: "don-003",
    title: "Sitio Maligaya Water System Repair",
    description:
      "Restoring clean water access for 86 households after pipeline damage from the recent flooding season.",
    longDescription:
      "The water distribution system serving Sitio Maligaya was severely damaged during the flooding season, leaving 86 households without reliable access to clean water. Families have been relying on rainwater collection and distant springs, putting children and elderly residents at risk of waterborne diseases. Habitat for Humanity PH partnered with local engineers to design a repair plan that includes replacing 400 meters of damaged pipeline, installing a new filtration unit, and reinforcing vulnerable sections against future flooding. The project has been completed successfully.",
    location: "Sitio Maligaya, Rizal",
    createdAt: "2026-01-15",
    targetAmount: 180000,
    raisedAmount: 180000,
    donorCount: 267,
    daysLeft: 0,
    status: "completed",
    category: "Infrastructure",
    organizer: { name: "Habitat for Humanity PH", type: "Non-profit" },
    updates: [
      {
        date: "2026-02-20",
        text: "Project complete — all 86 households now have clean water access.",
      },
      {
        date: "2026-02-14",
        text: "Filtration unit installed and pressure tested successfully.",
      },
      { date: "2026-02-01", text: "Pipeline replacement 75% complete." },
      {
        date: "2026-01-20",
        text: "Construction began with volunteer labor from the community.",
      },
      {
        date: "2026-01-15",
        text: "Campaign launched and funded within 5 days.",
      },
    ],
    breakdown: [
      { label: "PVC pipes & fittings", amount: 55000 },
      { label: "Filtration system", amount: 45000 },
      { label: "Labor & installation", amount: 40000 },
      { label: "Reinforcement materials", amount: 25000 },
      { label: "Water quality testing", amount: 15000 },
    ],
  },
  {
    id: "don-004",
    title: "Fisherfolk Livelihood Recovery Program",
    description:
      "Replacing boats, nets, and gear for 45 fisherfolk families whose equipment was destroyed during the monsoon season.",
    longDescription:
      "The monsoon season destroyed critical fishing equipment for 45 families along the coastal barangays of Mindoro. Without boats and nets, these families have lost their primary source of food and income. Bayan Academy is coordinating a recovery program that provides each family with a refurbished bangka (outrigger boat), complete fishing net sets, and essential gear like hooks, lines, and floats. The program also includes a 2-day training workshop on sustainable fishing practices and basic boat maintenance to build long-term resilience.",
    location: "Coastal Barangays, Mindoro",
    createdAt: "2026-02-05",
    targetAmount: 320000,
    raisedAmount: 156800,
    donorCount: 203,
    daysLeft: 21,
    status: "active",
    category: "Livelihood",
    organizer: { name: "Bayan Academy", type: "Social Enterprise" },
    updates: [
      {
        date: "2026-02-27",
        text: "15 refurbished bangkas delivered to families in Brgy. San Teodoro.",
      },
      {
        date: "2026-02-18",
        text: "Net fabrication in progress — 20 sets completed.",
      },
      {
        date: "2026-02-10",
        text: "Boat refurbishment workshop started with local carpenters.",
      },
      {
        date: "2026-02-05",
        text: "Campaign launched after damage assessment of 45 families.",
      },
    ],
    breakdown: [
      { label: "Bangka boats (45 units)", amount: 135000 },
      { label: "Fishing net sets", amount: 72000 },
      { label: "Hooks, lines & gear", amount: 38000 },
      { label: "Training workshops", amount: 35000 },
      { label: "Transport & coordination", amount: 40000 },
    ],
  },
  {
    id: "don-005",
    title: "Community Health Center Medicine Restock",
    description:
      "Critical restocking of antibiotics, vitamins, and prenatal supplements for the lone health center serving 3 barangays.",
    longDescription:
      "The sole health center serving Barangays Sta. Cruz, San Isidro, and Buenlag has run critically low on essential medications. With a patient population of over 2,800 residents, the center handles everything from prenatal care to childhood vaccinations and acute infections. Remote Area Medical PH is coordinating an emergency restock of antibiotics, children's vitamins, prenatal supplements, anti-hypertensives, and diabetes medications. The restocking will cover an estimated 4 months of patient needs and includes cold-chain medications that require specialized transport.",
    location: "Brgy. Sta. Cruz, Pangasinan",
    createdAt: "2026-02-20",
    targetAmount: 120000,
    raisedAmount: 108600,
    donorCount: 189,
    daysLeft: 5,
    status: "urgent",
    category: "Medical",
    organizer: { name: "Remote Area Medical PH", type: "Medical Non-profit" },
    updates: [
      {
        date: "2026-02-28",
        text: "Antibiotics and prenatal supplements shipped — ETA 2 days.",
      },
      {
        date: "2026-02-25",
        text: "Procurement of children's vitamins completed.",
      },
      {
        date: "2026-02-22",
        text: "Medicine list finalized with health center staff.",
      },
      {
        date: "2026-02-20",
        text: "Urgent campaign launched after stockout alert from the health center.",
      },
    ],
    breakdown: [
      { label: "Antibiotics", amount: 35000 },
      { label: "Prenatal supplements", amount: 25000 },
      { label: "Children's vitamins", amount: 20000 },
      { label: "Chronic disease meds", amount: 22000 },
      { label: "Cold-chain transport", amount: 18000 },
    ],
  },
  {
    id: "don-006",
    title: "Scholarship Fund — Senior High Graduates",
    description:
      "Covering college entrance exam fees and first-semester tuition for 18 honor students from low-income families.",
    longDescription:
      "Eighteen outstanding senior high school graduates from low-income families in Quezon City are at risk of not continuing to college despite their academic excellence. The Ayala Foundation scholarship fund covers college entrance exam fees, first-semester tuition at partner state universities, a modest monthly stipend for transportation and meals, and essential textbooks. Each scholar is paired with a mentor from the Foundation's alumni network. This investment in education creates a ripple effect — scholarship recipients historically return to support their communities upon graduating.",
    location: "Quezon City, Metro Manila",
    createdAt: "2026-01-25",
    targetAmount: 450000,
    raisedAmount: 247500,
    donorCount: 326,
    daysLeft: 30,
    status: "active",
    category: "Education",
    organizer: { name: "Ayala Foundation", type: "Foundation" },
    updates: [
      {
        date: "2026-02-26",
        text: "12 of 18 scholars matched with mentors from alumni network.",
      },
      {
        date: "2026-02-15",
        text: "Entrance exam fees paid for all 18 students.",
      },
      {
        date: "2026-02-05",
        text: "Scholar selection finalized with partner schools.",
      },
      {
        date: "2026-01-25",
        text: "Campaign launched for the incoming academic year.",
      },
    ],
    breakdown: [
      { label: "First-semester tuition", amount: 216000 },
      { label: "Monthly stipends (4 months)", amount: 108000 },
      { label: "Entrance exam fees", amount: 36000 },
      { label: "Textbooks & materials", amount: 54000 },
      { label: "Program administration", amount: 36000 },
    ],
  },
  {
    id: "don-007",
    title: "Evacuation Center Food Packs",
    description:
      "Three-day food packs for 500 families currently sheltering in evacuation centers across Tacloban City.",
    longDescription:
      "Five hundred families are currently sheltering across four evacuation centers in Tacloban City following widespread flooding. DSWD Region VIII is assembling three-day family food packs containing rice, canned goods, noodles, coffee, sugar, and powdered milk. Each pack feeds a family of five for 72 hours. Packing operations are underway at the regional warehouse, with volunteer teams from local universities handling assembly. Distribution is being prioritized to centers with the highest concentration of children under 5 and elderly residents.",
    location: "Tacloban City, Leyte",
    createdAt: "2026-02-26",
    targetAmount: 200000,
    raisedAmount: 167000,
    donorCount: 358,
    daysLeft: 2,
    status: "urgent",
    category: "Relief",
    organizer: { name: "DSWD Region VIII", type: "Government Agency" },
    updates: [
      {
        date: "2026-02-28",
        text: "320 food packs distributed — 180 remaining for tomorrow's delivery.",
      },
      {
        date: "2026-02-27",
        text: "Packing operations completed, trucks loaded for distribution.",
      },
      {
        date: "2026-02-26",
        text: "Emergency campaign launched — procurement of supplies started.",
      },
    ],
    breakdown: [
      { label: "Rice (5kg/pack × 500)", amount: 75000 },
      { label: "Canned goods & noodles", amount: 55000 },
      { label: "Milk, coffee & sugar", amount: 30000 },
      { label: "Packing materials", amount: 15000 },
      { label: "Transport & distribution", amount: 25000 },
    ],
  },
  {
    id: "don-008",
    title: "Barangay Hall Solar Panel Installation",
    description:
      "Installing solar panels at the barangay hall to provide reliable power for community services and charging stations.",
    longDescription:
      "Barangay San Vicente relies on an unstable grid connection that frequently leaves the community hall without power for 8–12 hours daily. This disrupts essential services like health consultations, community meetings, and emergency communications. WWF Philippines is sponsoring the installation of a 5kW solar panel system with battery storage, providing reliable power for the barangay hall and a community charging station where residents can charge phones and emergency radios. The project also serves as a demonstration site for renewable energy adoption across neighboring barangays.",
    location: "Brgy. San Vicente, Palawan",
    createdAt: "2026-02-01",
    targetAmount: 280000,
    raisedAmount: 89600,
    donorCount: 97,
    daysLeft: 45,
    status: "active",
    category: "Infrastructure",
    organizer: { name: "WWF Philippines", type: "Conservation Org" },
    updates: [
      {
        date: "2026-02-25",
        text: "Solar panel units procured — delivery scheduled for next week.",
      },
      {
        date: "2026-02-15",
        text: "Roof structural assessment completed — approved for installation.",
      },
      {
        date: "2026-02-08",
        text: "Community consultation held with 60+ residents attending.",
      },
      {
        date: "2026-02-01",
        text: "Campaign launched in partnership with the barangay council.",
      },
    ],
    breakdown: [
      { label: "Solar panels (5kW system)", amount: 120000 },
      { label: "Battery storage units", amount: 65000 },
      { label: "Inverter & wiring", amount: 35000 },
      { label: "Installation labor", amount: 40000 },
      { label: "Charging station setup", amount: 20000 },
    ],
  },
] as const;

export const DONATIONS_SUMMARY = {
  totalCampaigns: ACTIVE_DONATIONS.length,
  totalRaised: ACTIVE_DONATIONS.reduce((sum, d) => sum + d.raisedAmount, 0),
  totalDonors: ACTIVE_DONATIONS.reduce((sum, d) => sum + d.donorCount, 0),
  familiesHelped: 1284,
} as const;
