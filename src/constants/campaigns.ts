/* ─── Active Donations Constants ─────────────────────────────────────────── */

export type DonationStatus =
  | "pending"
  | "active"
  | "inactive"
  | "rejected"
  | "completed";

export type DonationCategory =
  | "All"
  | "Education"
  | "Medical"
  | "Relief"
  | "Livelihood"
  | "Infrastructure";

export type DonationUpdate = {
  id: string;
  title: string;
  body: string;
  mediaUrls: readonly string[];
  createdAt: string;
};

export type CampaignMilestoneType =
  | "started"
  | "verified"
  | "completed"
  | "edited"
  | "goal-25"
  | "goal-50"
  | "goal-75"
  | "goal-100";

export type CampaignMilestone = {
  id: string;
  type: CampaignMilestoneType;
  occurredAt: string;
};

export type DonationBreakdown = {
  label: string;
  amount: number;
};

export type Donor = {
  profileId?: string;
  name: string;
  amount: number;
  date: string;
  message: string;
  iconUrl?: string | null;
};

export type DonationOrganizer = {
  profileId: string;
  name: string;
  type: string;
  iconUrl?: string | null;
};

export type ActiveDonation = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  location: string;
  createdAt: string;
  startDate: string;
  endDate: string;
  targetAmount: number;
  raisedAmount: number;
  donorCount: number;
  daysLeft: number;
  status: DonationStatus;
  category: Exclude<DonationCategory, "All">;
  organizer: DonationOrganizer;
  updates: readonly DonationUpdate[];
  milestones: readonly CampaignMilestone[];
  breakdown: readonly DonationBreakdown[];
  donors: readonly Donor[];
  iconUrl?: string | null;
  bannerUrl?: string | null;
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
    startDate: "2026-02-10",
    endDate: "2026-04-11",
    targetAmount: 85000,
    raisedAmount: 72450,
    donorCount: 148,
    daysLeft: 12,
    status: "active",
    category: "Education",
    organizer: {
      profileId: "gawad-kalinga",
      name: "Gawad Kalinga",
      type: "NGO",
    },
    updates: [
      {
        id: "2026-02-28",
        title:
          "85% of school kits have been assembled and are ready for distribution.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-28",
      },
      {
        id: "2026-02-22",
        title:
          "Bulk purchase of notebooks and bags completed at partner suppliers.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-22",
      },
      {
        id: "2026-02-14",
        title: "Student roster finalized with local school administrators.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-14",
      },
      {
        id: "2026-02-10",
        title: "Campaign launched — target: 120 student kits.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-10",
      },
    ],
    milestones: [],
    breakdown: [
      { label: "School bags", amount: 30000 },
      { label: "Notebooks & paper", amount: 18000 },
      { label: "Writing supplies", amount: 12000 },
      { label: "Art materials", amount: 10000 },
      { label: "Distribution & logistics", amount: 15000 },
    ],
    donors: [
      {
        profileId: "maria-gonzales",
        name: "Maria Gonzales",
        amount: 5000,
        date: "2026-02-28",
        message: "For the kids of Rosario! Education changes everything.",
      },
      {
        profileId: "jun-bautista",
        name: "Jun Bautista",
        amount: 2500,
        date: "2026-02-27",
        message: "Happy to help our community's children.",
      },
      { name: "Anonymous", amount: 10000, date: "2026-02-26", message: "" },
      {
        name: "Tita Remedios",
        amount: 1000,
        date: "2026-02-25",
        message: "Wishing all the students the best!",
      },
      {
        name: "Carlo Mendoza",
        amount: 3000,
        date: "2026-02-24",
        message: "Every child deserves school supplies.",
      },
      {
        name: "Ate Ging",
        amount: 500,
        date: "2026-02-22",
        message: "Small amount but given with love.",
      },
      {
        name: "Riza Aquino",
        amount: 7500,
        date: "2026-02-20",
        message: "From our family to yours.",
      },
      {
        name: "Patrick Lim",
        amount: 2000,
        date: "2026-02-18",
        message: "Keep up the great work, GK!",
      },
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
    startDate: "2026-02-25",
    endDate: "2026-04-26",
    targetAmount: 250000,
    raisedAmount: 198000,
    donorCount: 412,
    daysLeft: 3,
    status: "active",
    category: "Medical",
    organizer: {
      profileId: "philippine-red-cross",
      name: "Philippine Red Cross",
      type: "Humanitarian Org",
    },
    updates: [
      {
        id: "2026-02-28",
        title: "Third mobile medical team deployed to Sitio Panaon.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-28",
      },
      {
        id: "2026-02-27",
        title: "200 first-aid kits distributed across 3 evacuation centers.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-27",
      },
      {
        id: "2026-02-26",
        title:
          "Initial medical supply shipment arrived in Tacloban staging area.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-26",
      },
      {
        id: "2026-02-25",
        title: "Emergency campaign launched after Category 4 typhoon landfall.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-25",
      },
    ],
    milestones: [],
    breakdown: [
      { label: "First-aid kits (340 units)", amount: 85000 },
      { label: "Antibiotics & medications", amount: 65000 },
      { label: "Mobile medical teams", amount: 50000 },
      { label: "Medical equipment", amount: 30000 },
      { label: "Transport & logistics", amount: 20000 },
    ],
    donors: [
      {
        profileId: "dr-elena-reyes",
        name: "Dr. Elena Reyes",
        amount: 25000,
        date: "2026-02-28",
        message: "As a doctor, I know how critical these supplies are.",
      },
      {
        name: "Anonymous",
        amount: 15000,
        date: "2026-02-28",
        message: "Praying for Southern Leyte.",
      },
      {
        name: "Sonny Villanueva",
        amount: 5000,
        date: "2026-02-27",
        message: "Stay strong, mga kababayan!",
      },
      {
        profileId: "mae-tan",
        name: "Mae Tan",
        amount: 10000,
        date: "2026-02-27",
        message: "From our office collection.",
      },
      {
        name: "BPO Workers United",
        amount: 20000,
        date: "2026-02-26",
        message: "Pooled donation from 40 colleagues.",
      },
      {
        name: "Lola Cita",
        amount: 500,
        date: "2026-02-26",
        message: "Everything helps, diba?",
      },
      { name: "Miguel Santos", amount: 8000, date: "2026-02-26", message: "" },
      {
        name: "Karen Dela Cruz",
        amount: 3000,
        date: "2026-02-25",
        message: "God bless the volunteers.",
      },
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
    startDate: "2026-01-15",
    endDate: "2026-03-16",
    targetAmount: 180000,
    raisedAmount: 180000,
    donorCount: 267,
    daysLeft: 0,
    status: "completed",
    category: "Infrastructure",
    organizer: {
      profileId: "habitat-for-humanity-ph",
      name: "Habitat for Humanity PH",
      type: "Non-profit",
    },
    updates: [
      {
        id: "2026-02-20",
        title:
          "Project complete — all 86 households now have clean water access.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-20",
      },
      {
        id: "2026-02-14",
        title: "Filtration unit installed and pressure tested successfully.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-14",
      },
      {
        id: "2026-02-01",
        title: "Pipeline replacement 75% complete.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-01",
      },
      {
        id: "2026-01-20",
        title: "Construction began with volunteer labor from the community.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-01-20",
      },
      {
        id: "2026-01-15",
        title: "Campaign launched and funded within 5 days.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-01-15",
      },
    ],
    milestones: [],
    breakdown: [
      { label: "PVC pipes & fittings", amount: 55000 },
      { label: "Filtration system", amount: 45000 },
      { label: "Labor & installation", amount: 40000 },
      { label: "Reinforcement materials", amount: 25000 },
      { label: "Water quality testing", amount: 15000 },
    ],
    donors: [
      {
        profileId: "paolo-reyes",
        name: "Engr. Paolo Reyes",
        amount: 20000,
        date: "2026-02-10",
        message: "Clean water is a right, not a privilege.",
      },
      {
        name: "Sitio Maligaya HOA",
        amount: 15000,
        date: "2026-02-05",
        message: "From the community itself — we pitch in too.",
      },
      { name: "Anonymous", amount: 30000, date: "2026-01-28", message: "" },
      {
        name: "Ate Nene",
        amount: 2000,
        date: "2026-01-25",
        message: "For our neighbors.",
      },
      {
        name: "Ramon Garcia",
        amount: 5000,
        date: "2026-01-22",
        message: "Let's get this done.",
      },
      {
        name: "Dra. Liza Ocampo",
        amount: 8000,
        date: "2026-01-20",
        message: "Waterborne diseases are preventable.",
      },
      {
        name: "JM Construction",
        amount: 12000,
        date: "2026-01-18",
        message: "Donating materials and labor support.",
      },
      {
        name: "Tito Boy",
        amount: 1500,
        date: "2026-01-16",
        message: "Mabuhay Sitio Maligaya!",
      },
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
    startDate: "2026-02-05",
    endDate: "2026-04-06",
    targetAmount: 320000,
    raisedAmount: 156800,
    donorCount: 203,
    daysLeft: 21,
    status: "active",
    category: "Livelihood",
    organizer: {
      profileId: "bayan-academy",
      name: "Bayan Academy",
      type: "Social Enterprise",
    },
    updates: [
      {
        id: "2026-02-27",
        title:
          "15 refurbished bangkas delivered to families in Brgy. San Teodoro.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-27",
      },
      {
        id: "2026-02-18",
        title: "Net fabrication in progress — 20 sets completed.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-18",
      },
      {
        id: "2026-02-10",
        title: "Boat refurbishment workshop started with local carpenters.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-10",
      },
      {
        id: "2026-02-05",
        title: "Campaign launched after damage assessment of 45 families.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-05",
      },
    ],
    milestones: [],
    breakdown: [
      { label: "Bangka boats (45 units)", amount: 135000 },
      { label: "Fishing net sets", amount: 72000 },
      { label: "Hooks, lines & gear", amount: 38000 },
      { label: "Training workshops", amount: 35000 },
      { label: "Transport & coordination", amount: 40000 },
    ],
    donors: [
      {
        name: "Kapitan Mang Jose",
        amount: 10000,
        date: "2026-02-25",
        message: "For our fisherfolk brothers.",
      },
      {
        name: "Anonymous",
        amount: 20000,
        date: "2026-02-22",
        message: "Livelihood is everything.",
      },
      {
        name: "Seaside Resto Group",
        amount: 15000,
        date: "2026-02-18",
        message: "We depend on these fisherfolk too.",
      },
      {
        profileId: "maritess-chua",
        name: "Maritess Chua",
        amount: 3000,
        date: "2026-02-15",
        message: "",
      },
      {
        name: "Kuya Danny",
        amount: 5000,
        date: "2026-02-12",
        message: "Get back on the water soon!",
      },
      {
        name: "OFW Community Fund",
        amount: 25000,
        date: "2026-02-10",
        message: "From overseas Filipinos who care.",
      },
      {
        name: "Lolo Andres",
        amount: 1000,
        date: "2026-02-08",
        message: "Former fisherman here. I understand.",
      },
      {
        name: "Nina Ramos",
        amount: 4000,
        date: "2026-02-06",
        message: "Sustainable fishing matters.",
      },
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
    startDate: "2026-02-20",
    endDate: "2026-04-21",
    targetAmount: 120000,
    raisedAmount: 108600,
    donorCount: 189,
    daysLeft: 5,
    status: "active",
    category: "Medical",
    organizer: {
      profileId: "remote-area-medical-ph",
      name: "Remote Area Medical PH",
      type: "Medical Non-profit",
    },
    updates: [
      {
        id: "2026-02-28",
        title: "Antibiotics and prenatal supplements shipped — ETA 2 days.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-28",
      },
      {
        id: "2026-02-25",
        title: "Procurement of children's vitamins completed.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-25",
      },
      {
        id: "2026-02-22",
        title: "Medicine list finalized with health center staff.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-22",
      },
      {
        id: "2026-02-20",
        title:
          "Urgent campaign launched after stockout alert from the health center.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-20",
      },
    ],
    milestones: [],
    breakdown: [
      { label: "Antibiotics", amount: 35000 },
      { label: "Prenatal supplements", amount: 25000 },
      { label: "Children's vitamins", amount: 20000 },
      { label: "Chronic disease meds", amount: 22000 },
      { label: "Cold-chain transport", amount: 18000 },
    ],
    donors: [
      {
        profileId: "jenny-lim",
        name: "Dra. Jenny Lim",
        amount: 12000,
        date: "2026-02-27",
        message: "From our clinic's fundraiser.",
      },
      {
        name: "Brgy. Sta. Cruz Council",
        amount: 8000,
        date: "2026-02-26",
        message: "Our health center serves everyone.",
      },
      { name: "Anonymous", amount: 15000, date: "2026-02-25", message: "" },
      {
        name: "Pharmacy One PH",
        amount: 20000,
        date: "2026-02-24",
        message: "Discounted medicines included.",
      },
      {
        name: "Mang Ernesto",
        amount: 1000,
        date: "2026-02-23",
        message: "For my grandchildren's vitamins.",
      },
      {
        name: "Rose Villareal",
        amount: 5000,
        date: "2026-02-22",
        message: "Healthcare is a community effort.",
      },
      {
        name: "Kuya Rico",
        amount: 2500,
        date: "2026-02-21",
        message: "Stay healthy, mga kapatid!",
      },
      {
        name: "Celina Marcos",
        amount: 3500,
        date: "2026-02-20",
        message: "Mothers and children first.",
      },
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
    startDate: "2026-01-25",
    endDate: "2026-03-26",
    targetAmount: 450000,
    raisedAmount: 247500,
    donorCount: 326,
    daysLeft: 30,
    status: "active",
    category: "Education",
    organizer: {
      profileId: "ayala-foundation",
      name: "Ayala Foundation",
      type: "Foundation",
    },
    updates: [
      {
        id: "2026-02-26",
        title: "12 of 18 scholars matched with mentors from alumni network.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-26",
      },
      {
        id: "2026-02-15",
        title: "Entrance exam fees paid for all 18 students.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-15",
      },
      {
        id: "2026-02-05",
        title: "Scholar selection finalized with partner schools.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-05",
      },
      {
        id: "2026-01-25",
        title: "Campaign launched for the incoming academic year.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-01-25",
      },
    ],
    milestones: [],
    breakdown: [
      { label: "First-semester tuition", amount: 216000 },
      { label: "Monthly stipends (4 months)", amount: 108000 },
      { label: "Entrance exam fees", amount: 36000 },
      { label: "Textbooks & materials", amount: 54000 },
      { label: "Program administration", amount: 36000 },
    ],
    donors: [
      {
        name: "Ayala Corp Employees",
        amount: 50000,
        date: "2026-02-24",
        message: "Investing in the next generation.",
      },
      {
        profileId: "ana-garcia",
        name: "Prof. Ana Garcia",
        amount: 10000,
        date: "2026-02-20",
        message: "These students earned every opportunity.",
      },
      {
        name: "Class of 2015 Alumni",
        amount: 25000,
        date: "2026-02-16",
        message: "Paying it forward.",
      },
      {
        name: "Anonymous",
        amount: 30000,
        date: "2026-02-12",
        message: "Education is freedom.",
      },
      {
        name: "Tita Mercy",
        amount: 5000,
        date: "2026-02-08",
        message: "Wish I could do more.",
      },
      {
        name: "Don Roberto Foundation",
        amount: 40000,
        date: "2026-02-04",
        message: "",
      },
      {
        name: "Ate Joy",
        amount: 2000,
        date: "2026-01-30",
        message: "Proud of these scholars!",
      },
      {
        name: "Mark Reyes",
        amount: 8000,
        date: "2026-01-28",
        message: "Was a scholar myself once.",
      },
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
    startDate: "2026-02-26",
    endDate: "2026-04-27",
    targetAmount: 200000,
    raisedAmount: 167000,
    donorCount: 358,
    daysLeft: 2,
    status: "active",
    category: "Relief",
    organizer: {
      profileId: "dswd-region-viii",
      name: "DSWD Region VIII",
      type: "Government Agency",
    },
    updates: [
      {
        id: "2026-02-28",
        title:
          "320 food packs distributed — 180 remaining for tomorrow's delivery.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-28",
      },
      {
        id: "2026-02-27",
        title: "Packing operations completed, trucks loaded for distribution.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-27",
      },
      {
        id: "2026-02-26",
        title: "Emergency campaign launched — procurement of supplies started.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-26",
      },
    ],
    milestones: [],
    breakdown: [
      { label: "Rice (5kg/pack × 500)", amount: 75000 },
      { label: "Canned goods & noodles", amount: 55000 },
      { label: "Milk, coffee & sugar", amount: 30000 },
      { label: "Packing materials", amount: 15000 },
      { label: "Transport & distribution", amount: 25000 },
    ],
    donors: [
      {
        profileId: "sm-foundation",
        name: "SM Foundation",
        amount: 30000,
        date: "2026-02-28",
        message: "For the families of Tacloban.",
      },
      {
        name: "Anonymous",
        amount: 10000,
        date: "2026-02-28",
        message: "Kaya natin 'to.",
      },
      {
        name: "Jollibee Group Foundation",
        amount: 25000,
        date: "2026-02-27",
        message: "Hot meals and supplies.",
      },
      {
        name: "Mang Rodel",
        amount: 2000,
        date: "2026-02-27",
        message: "We survived Yolanda, we'll survive this.",
      },
      {
        name: "Pinay Moms Abroad",
        amount: 15000,
        date: "2026-02-27",
        message: "From OFW mothers worldwide.",
      },
      { name: "Kuya Kevin", amount: 3000, date: "2026-02-26", message: "" },
      {
        name: "Ate Lorna's Carinderia",
        amount: 1500,
        date: "2026-02-26",
        message: "Cooked meals next if needed!",
      },
      {
        name: "Rex dela Peña",
        amount: 5000,
        date: "2026-02-26",
        message: "Tacloban strong!",
      },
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
    startDate: "2026-02-01",
    endDate: "2026-04-02",
    targetAmount: 280000,
    raisedAmount: 89600,
    donorCount: 97,
    daysLeft: 45,
    status: "active",
    category: "Infrastructure",
    organizer: {
      profileId: "wwf-philippines",
      name: "WWF Philippines",
      type: "Conservation Org",
    },
    updates: [
      {
        id: "2026-02-25",
        title: "Solar panel units procured — delivery scheduled for next week.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-25",
      },
      {
        id: "2026-02-15",
        title:
          "Roof structural assessment completed — approved for installation.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-15",
      },
      {
        id: "2026-02-08",
        title: "Community consultation held with 60+ residents attending.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-08",
      },
      {
        id: "2026-02-01",
        title: "Campaign launched in partnership with the barangay council.",
        body: "",
        mediaUrls: [],
        createdAt: "2026-02-01",
      },
    ],
    milestones: [],
    breakdown: [
      { label: "Solar panels (5kW system)", amount: 120000 },
      { label: "Battery storage units", amount: 65000 },
      { label: "Inverter & wiring", amount: 35000 },
      { label: "Installation labor", amount: 40000 },
      { label: "Charging station setup", amount: 20000 },
    ],
    donors: [
      {
        name: "WWF Corporate Partners",
        amount: 30000,
        date: "2026-02-22",
        message: "Green energy for communities.",
      },
      {
        profileId: "danny-torres",
        name: "Kap. Danny Torres",
        amount: 5000,
        date: "2026-02-18",
        message: "As barangay captain, I lead by example.",
      },
      {
        name: "Solar PH Inc.",
        amount: 15000,
        date: "2026-02-14",
        message: "Discounted panels from our inventory.",
      },
      { name: "Anonymous", amount: 8000, date: "2026-02-10", message: "" },
      {
        name: "Green Future Collective",
        amount: 12000,
        date: "2026-02-08",
        message: "Renewable energy, one barangay at a time.",
      },
      {
        name: "Tita Mila",
        amount: 1500,
        date: "2026-02-05",
        message: "No more brownouts please!",
      },
      {
        name: "Jake Morales",
        amount: 3000,
        date: "2026-02-03",
        message: "Palawan deserves this.",
      },
      {
        name: "Ate Belen",
        amount: 2000,
        date: "2026-02-02",
        message: "So kids can study at night.",
      },
    ],
  },
] as const;

export const DONATIONS_SUMMARY = {
  totalCampaigns: ACTIVE_DONATIONS.length,
  totalRaised: ACTIVE_DONATIONS.reduce((sum, d) => sum + d.raisedAmount, 0),
  totalDonors: ACTIVE_DONATIONS.reduce((sum, d) => sum + d.donorCount, 0),
  familiesHelped: 1284,
} as const;
