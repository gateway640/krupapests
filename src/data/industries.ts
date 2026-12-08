export interface IndustrySector {
  slug: string;
  name: string;
  badge: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroTitle: string;
  overview: string;
  keyPests: string[];
  complianceAndProtocols: string[];
  deliverables: string[];
  faqs: { question: string; answer: string }[];
}

export const INDUSTRY_SECTORS: IndustrySector[] = [
  {
    slug: "restaurants-and-cloud-kitchens",
    name: "Restaurants, Cafes & Cloud Kitchens",
    badge: "FSSAI & HACCP Ready",
    metaTitle: "Restaurant & Cloud Kitchen Pest Control (FSSAI Audit Ready) | Krupa",
    metaDescription:
      "Odourless cockroach gel, shatterproof UV fly catchers, tamper-proof rodent maps & FSSAI pest control certificates for restaurants, bakeries & cloud kitchens. Call 08639888638.",
    keywords: [
      "restaurant pest control",
      "FSSAI pest control certificate",
      "cloud kitchen cockroach treatment",
      "commercial kitchen fly control",
      "HACCP pest management",
    ],
    heroTitle: "Zero-Odour Restaurant & Cloud Kitchen Pest Control (FSSAI Compliant)",
    overview:
      "One cockroach sighting or failed FSSAI inspection can shut down a restaurant or tank food-delivery ratings overnight. Krupa Pest Management delivers off-peak odourless gel rotation, drain larviciding, UV-A glue-board fly traps, and complete audit documentation.",
    keyPests: [
      "German Cockroaches hiding in dishwashers, ovens & fridge compressors",
      "House Flies & Drain Flies near prep sinks and waste chutes",
      "Roof Rats & Mice entering loading doors or ceiling conduits",
      "Stored-product beetles & ants in dry pantry racks",
    ],
    complianceAndProtocols: [
      "Fipronil / Imidacloprid / Indoxacarb quarterly gel rotation to prevent bait resistance",
      "Non-toxic indoor adhesive boards + exterior locked Bromadiolone stations",
      "Shatterproof UV-A glue traps (no high-voltage zapper splatter near food)",
      "Signed service logs, chemical MSDS sheets & numbered bait-station floor plan",
    ],
    deliverables: [
      "Monthly or Bi-Weekly Scheduled Service",
      "Official FSSAI Audit Binder & ISO 9001:2015 Certificate",
      "Same-Day Priority Callback Under AMC",
    ],
    faqs: [
      {
        question: "Can treatments be done after closing hours without stopping kitchen prep?",
        answer:
          "Yes. Our odourless gel and crack-and-crevice treatments allow normal food prep the very next morning with zero chemical smell.",
      },
    ],
  },
  {
    slug: "hospitals-and-healthcare",
    name: "Hospitals, Clinics & Healthcare",
    badge: "Patient-Safe IPM",
    metaTitle: "Hospital & Clinic Pest Control (Zero-Odour Patient-Safe IPM) | Krupa",
    metaDescription:
      "ISO 9001:2015 certified hospital, ICU, diagnostic lab & pharmacy pest management with zero-odour gels, Cold ULV sanitization & NABH audit documentation.",
    keywords: [
      "hospital pest control service",
      "clinic pest management NABH",
      "patient safe pest control",
      "pharmacy pest control",
    ],
    heroTitle: "Patient-Safe Hospital, Clinic & Diagnostic Lab Pest Management",
    overview:
      "Healthcare facilities require strict vector elimination (mosquitoes, flies, cockroaches, ants, rodents) without harsh solvent fumes near ICUs, maternity wards, or sterile pharmacies. Our NIPHM-aligned protocols emphasize non-volatile gels, Cold ULV misting, and NABH-ready compliance logs.",
    keyPests: [
      "Dengue & Malaria mosquitoes around hospital lawns & AC drains",
      "Pharaoh ants & cockroaches in hospital pantries & utility shafts",
      "Rodents near biomedical waste corridors and basement generators",
    ],
    complianceAndProtocols: [
      "Low-toxicity WHO/CIB&RC-approved formulations with full MSDS disclosure",
      "Non-volatile odourless gel baiting inside wards and nurse stations",
      "Cold ULV microbial sanitization & vector misting during unoccupied schedules",
    ],
    deliverables: [
      "NABH / ISO Audit-Ready Service Reports",
      "Dedicated Account Supervisor",
      "Zero-Disruption Scheduling",
    ],
    faqs: [
      {
        question: "Are your hospital treatments safe around ICU or pediatric wards?",
        answer:
          "In sensitive patient zones we use enclosed gel baits, mechanical monitoring traps, and physical exclusion rather than airborne sprays.",
      },
    ],
  },
  {
    slug: "apartments-and-gated-communities",
    name: "Apartments & Gated Communities",
    badge: "RWA & Society AMC",
    metaTitle: "Apartment Society & Gated Community Pest Control AMC | Krupa Pest Management",
    metaDescription:
      "Complete RWA & gated-community pest management: mosquito fogging, drain Bti larviciding, basement rodent control & bulk resident flat packages. Call 08639888638.",
    keywords: [
      "apartment pest control AMC",
      "gated community mosquito fogging",
      "society pest control service",
      "RWA pest management contract",
    ],
    heroTitle: "Complete Pest Shield for Apartment Associations & Gated Communities",
    overview:
      "Individual flat treatments fail quickly if common garbage chutes, lift shafts, storm drains, and basement parking areas remain untreated. Krupa Pest Management partners with RWAs and facility managers for society-wide vector and crawling pest control.",
    keyPests: [
      "Dengue & Culex mosquitoes in basement sumps, gardens & storm drains",
      "American cockroaches emerging from common sewage manholes",
      "Rats & bandicoots in basement parking and landscaped gardens",
      "Subterranean termites in ground-floor lobbies and clubhouse woodwork",
    ],
    complianceAndProtocols: [
      "Scheduled dusk Cold ULV / thermal fogging + Bti / Temephos drain larviciding",
      "Common duct, shaft & garbage room residual + gel barrier",
      "Numbered basement rodent bait stations",
    ],
    deliverables: [
      "Monthly Society Maintenance Calendar & Checklists",
      "Special Discounted Packages for Individual Flat Owners",
      "Transparent Price Fixed First Annual Contract",
    ],
    faqs: [
      {
        question: "Do you offer discounted flat pest control rates for residents under a society AMC?",
        answer:
          "Yes, when an apartment association signs an AMC with Krupa, residents receive preferential rates for inside-flat cockroach gel, termite, and bed bug treatments.",
      },
    ],
  },
  {
    slug: "builders-and-new-construction",
    name: "Builders & New Construction Plots",
    badge: "IS 6313 Certified",
    metaTitle: "Pre-Construction Anti-Termite Soil Treatment (IS 6313) for Builders | Krupa",
    metaDescription:
      "Certified IS 6313-2 pre-construction anti-termite foundation soil barrier, reticulated pipe systems & 10-year warranty certificates for builders and homeowners.",
    keywords: [
      "pre construction anti termite treatment",
      "IS 6313 termite treatment",
      "reticulated anti termite pipe system",
      "builder termite warranty certificate",
    ],
    heroTitle: "IS 6313 Pre-Construction Anti-Termite Soil & Pipe Systems for Builders",
    overview:
      "Pre-construction soil treatment is 5× more effective and economical than drilling finished marble floors later. We work alongside civil engineers and contractors at excavation, plinth-filling, and floor-bed stages—plus install rechargeable reticulated porous pipes.",
    keyPests: [
      "Deep-soil subterranean termite colonies beneath foundations",
      "Post-handover mud-tube infestations along expansion joints",
    ],
    complianceAndProtocols: [
      "Stage-1 Foundation Trench & Column Pit Soil Drenching (Imidacloprid / Bifenthrin / Fipronil)",
      "Stage-2 Backfill & Plinth Top Surface Treatment at 5 L/sq.m",
      "Stage-3 External Perimeter Soil Barrier & Optional Reticulated Pipe Grid",
    ],
    deliverables: [
      "Stage-by-Stage Civil Sign-Off Documentation",
      "Up to 10-Year Structural Anti-Termite Warranty Certificate",
      "Genuine Sealed Termiticide Supply + Certified Application",
    ],
    faqs: [
      {
        question: "What is a reticulated anti-termite piping system?",
        answer:
          "It is an underground network of perforated pipes installed under the plinth and perimeter before flooring, allowing effortless chemical recharging every few years without ever drilling tiles.",
      },
    ],
  },
  {
    slug: "warehouses-and-food-processing",
    name: "Warehouses, Cold Storage & Logistics",
    badge: "Export Audit Ready",
    metaTitle: "Warehouse, Godown & Food Processing Pest Control | Krupa Pest Management",
    metaDescription:
      "Industrial rodent exclusion, stored-product insect control, dock-level fly management & export-grade audit logs for warehouses and cold storages.",
    keywords: [
      "warehouse pest control",
      "godown rat control service",
      "stored grain pest management",
      "cold storage pest control",
    ],
    heroTitle: "Industrial Warehouse, Godown & Cold-Storage Pest Protection",
    overview:
      "Packaging damage, chewed pallets, and stored-grain beetles can reject entire cargo shipments. Krupa Pest Management protects logistics parks, agro-godowns, and food-processing plants with heavy-duty perimeter rodent defense and stored-product IPM.",
    keyPests: [
      "Norway rats, roof rats & bandicoots around loading bays",
      "Stored-product beetles, weevils & pantry moths",
      "Termites damaging wooden pallets and carton stacks",
    ],
    complianceAndProtocols: [
      "Three-line rodent defense: exterior fence stations, dock traps, interior monitoring boards",
      "Pheromone monitoring traps for stored-product moths & beetles",
      "Audit-ready trend reports & chemical traceability",
    ],
    deliverables: [
      "Free Warehouse Risk Survey",
      "Custom Annual SLA & Emergency Dispatch",
      "Bulk Genuine Pesticide & Equipment Supply Option",
    ],
    faqs: [
      {
        question: "Do you inspect loading docks and pallet racking before quoting?",
        answer:
          "Yes—commercial and warehouse site audits are completely free so we can map every dock gap and perimeter station accurately.",
      },
    ],
  },
  {
    slug: "hotels-hostels-and-resorts",
    name: "Hotels, Hostels & Resorts",
    badge: "Guest-Safe & Discreet",
    metaTitle: "Hotel, Hostel & Resort Pest Control (Bed Bugs, Mosquitoes & Kitchens) | Krupa",
    metaDescription:
      "Discreet 2-stage bed bug eradication, odourless room & kitchen cockroach control, and resort garden mosquito protection for hotels, PGs & pilgrim guest houses.",
    keywords: [
      "hotel pest control service",
      "hostel bed bug treatment",
      "resort mosquito fogging",
      "guest house pest management",
    ],
    heroTitle: "Discreet Hospitality Pest Protection for Hotels, Hostels & Resorts",
    overview:
      "In hospitality and pilgrim cities like Tirupati and Hyderabad, luggage turnover brings bed bugs while resort gardens attract mosquitoes. Krupa keeps guest rooms, banquet kitchens, and lawns spotless with fast, discreet two-stage protocols.",
    keyPests: [
      "Bed bugs introduced via traveler luggage in rooms and dormitories",
      "Mosquitoes & house flies around pool lawns and outdoor dining",
      "Cockroaches & rodents in banquet kitchens and room-service pantries",
    ],
    complianceAndProtocols: [
      "Same-day emergency room quarantine & 2-stage bed bug knockdown",
      "Water-based Cold ULV mosquito misting without oily garden residue",
      "Banquet & kitchen FSSAI-grade gel + UV fly catcher AMC",
    ],
    deliverables: [
      "Discreet Unmarked / Scheduled Room Servicing",
      "Monthly Hospitality Hygiene & Audit Logs",
      "Staff Bed-Bug Early-Detection Training Workshop",
    ],
    faqs: [
      {
        question: "How fast can a hotel room be returned to service after cockroach gel or bed bug care?",
        answer:
          "Kitchen & room cockroach gel requires zero downtime; bed bug steam/residual rooms typically air out cleanly within 4–5 hours.",
      },
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustrySector | undefined {
  return INDUSTRY_SECTORS.find((ind) => ind.slug === slug);
}
