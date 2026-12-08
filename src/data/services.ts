export type PestIconKey =
  | "termite"
  | "rodent"
  | "cockroach"
  | "bed-bugs"
  | "house-fly"
  | "mosquito"
  | "commercial-amc"
  | "disinfection";

export interface PestService {
  slug: string;
  iconKey: PestIconKey;
  image: string;
  imageAlt: string;
  name: string;
  shortTitle: string;
  badge: string;
  featuredInBanner: boolean;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroHeadline: string;
  shortDesc: string;
  fullOverview: string;
  startingPrice: string;
  warranty: string;
  treatmentDuration: string;
  safetyNote: string;
  methods: string[];
  chemicalFormulations: string[];
  idealFor: string[];
  processSteps: { title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
}

export const PEST_SERVICES: PestService[] = [
  {
    slug: "termite-control",
    iconKey: "termite",
    image: "/images/service-termite.jpg",
    imageAlt: "Krupa Pest Management specialist injecting anti-termite barrier along wooden door frame and marble skirting",
    name: "Termite Control Services",
    shortTitle: "Termite",
    badge: "Pre & Post Construction",
    featuredInBanner: true,
    metaTitle: "Termite Control Services (Pre & Post Construction) | Krupa Pest Management",
    metaDescription:
      "Ask about pre-construction and post-construction termite inspection and treatment in your area. The written quote specifies treatment scope, product label directions, any warranty offered, and its exclusions. Call 08639888638.",
    keywords: [
      "termite control services",
      "anti termite treatment",
      "pre construction termite treatment",
      "post construction anti termite drill fill seal",
      "termite pest control Tirupati Hyderabad",
      "best termiticide treatment",
    ],
    heroHeadline: "Pre- and Post-Construction Termite Inspection & Treatment",
    shortDesc:
      "Scientific drill-fill-seal post-construction and IS 6313-compliant pre-construction soil barrier treatments with non-repellent termiticides.",
    fullOverview:
      "Subterranean termites silently hollow out wooden doors, wardrobes, modular kitchens, and structural beams long before mud tubes appear. Krupa Pest Management deploys non-repellent termiticide barriers using Imidacloprid 30.5% SC and Fipronil formulations so foraging termites carry the active ingredient back to eliminate the entire underground colony—not merely scatter it.",
    startingPrice: "Indicative price from ₹1,499",
    warranty: "Any warranty and exclusions are stated in the written quote",
    treatmentDuration: "2 to 5 Hours",
    safetyNote: "Use and re-entry depend on the exact product label, application, ventilation, and site conditions. Follow the technician's written precautions.",
    methods: [
      "IS 6313-2 Pre-Construction Soil, Foundation & Plinth Barrier Treatment",
      "Precision Drill-Fill-Seal Perimeter Injection (45-degree wall-floor junction)",
      "Wood & Furniture Micro-Injection for Modular Kitchens and Door Frames",
      "Reticulated Anti-Termite Pipe System Installation for Villas & Apartments",
    ],
    chemicalFormulations: [
      "Imidacloprid 30.5% SC (Non-Repellent Colony Transfer)",
      "Fipronil 2.92% EC / 5% SC (Long-Residual Soil Barrier)",
      "Bifenthrin 2.5% EC (Pre-Construction Emulsion)",
      "Chlorantraniliprole-based low-toxicity structural barrier",
    ],
    idealFor: [
      "Independent Houses & Villas",
      "Flats & Apartments",
      "New Construction Plots & Builders",
      "Wooden Warehouses, Libraries & Offices",
    ],
    processSteps: [
      {
        title: "Moisture & Mud-Tube Inspection",
        detail:
          "Technicians trace termite entry points along plinths, wooden frames, damp walls, and electrical conduits.",
      },
      {
        title: "Fixed Upfront Quote",
        detail:
          "Sq.ft measurement and exact treatment plan confirmed in writing before drilling begins.",
      },
      {
        title: "Precision Drill-Fill-Seal",
        detail:
          "12mm holes drilled at 1-foot intervals along wall-floor junctions, pressurized with termiticide, and sealed seamlessly with white/matching cement.",
      },
      {
        title: "Woodwork & Warranty Handover",
        detail:
          "Oil-based wood preservative injected into frames followed by a signed warranty certificate.",
      },
    ],
    faqs: [
      {
        question: "How long does post-construction anti-termite treatment last?",
        answer:
          "There is no single duration that applies to every property or treatment. Ask for the proposed scope, any warranty offered, its duration, and exclusions in writing before accepting the quote.",
      },
      {
        question: "Will drilling damage my marble, granite, or vitrified tiles?",
        answer:
          "No. Our NIPHM-trained technicians drill discreet 12mm holes strictly along the skirting joint and seal every hole flush with color-matched grout.",
      },
    ],
  },
  {
    slug: "rodent-control",
    iconKey: "rodent",
    image: "/images/service-commercial.jpg",
    imageAlt: "Commercial warehouse & food-prep perimeter inspection for rodent and pest monitoring",
    name: "Rodent & Rat Control Services",
    shortTitle: "Rodent",
    badge: "Tamper-Proof Baiting",
    featuredInBanner: true,
    metaTitle: "Rodent & Rat Control Services | Tamper-Proof Bait Stations | Krupa Pest Management",
    metaDescription:
      "Commercial & residential rat, mouse, and bandicoot control using tamper-proof bait stations, mechanical traps, and entry proofing. Call 08639888638.",
    keywords: [
      "rodent control service",
      "rat pest control",
      "mouse extermination",
      "tamper proof rat bait station",
      "warehouse rodent control",
      "bandicoot control",
    ],
    heroHeadline: "Smart Rodent Elimination & Structural Entry Proofing",
    shortDesc:
      "Multi-tier rat, mouse, and bandicoot management combining locked tamper-proof bait stations, non-toxic glue boards, and structural exclusion.",
    fullOverview:
      "Rodents contaminate food, chew through electrical wiring causing fire hazards, and spread leptospirosis and salmonella. Our rodent control program goes beyond single traps—we map runway trails, seal structural gaps, install tamper-resistant Bromadiolone bait stations outdoors, and use safe mechanical/sticky capture indoors so rats do not die inside false ceilings.",
    startingPrice: "Indicative price from ₹999",
    warranty: "Any follow-up plan or warranty is stated in the written quote",
    treatmentDuration: "1 to 2 Hours",
    safetyNote: "Locked tamper-proof stations keep baits inaccessible to children and pets.",
    methods: [
      "Tamper-Proof External Perimeter Bait Stations",
      "Indoor Non-Toxic High-Tack Glue Boards & Snap Traps",
      "Burrow Fumigation & Bandicoot Exclusion for Gardens",
      "Door-Sweep & Utility Gap Proofing Recommendations",
    ],
    chemicalFormulations: [
      "Bromadiolone 0.005% Wax Cake (Single-Feed Anticoagulant)",
      "Non-Toxic Food-Grade Attractant Glue Trays",
      "Burrow-Safe Rodenticidal Formulations (External Only)",
    ],
    idealFor: [
      "Homes, Kitchens & False Ceilings",
      "Restaurants, Bakeries & Supermarkets",
      "Pharmaceuticals, Godowns & Cold Storage",
      "Server Rooms & Office Parks",
    ],
    processSteps: [
      {
        title: "Runway & Droppings Audit",
        detail: "Identify entry pipes, false ceiling voids, drain openings, and nesting zones.",
      },
      {
        title: "Strategic Trap & Station Placement",
        detail:
          "Place locked bait stations on outdoor perimeters and non-toxic traps along indoor walls.",
      },
      {
        title: "Follow-Up & Carcass Prevention",
        detail:
          "Scheduled monitoring ensures rapid elimination without foul indoor odours.",
      },
      {
        title: "Exclusion Seal Checklist",
        detail:
          "Deliver wire-mesh and door-sweep proofing report to stop re-infestation.",
      },
    ],
    faqs: [
      {
        question: "Will rats die inside my false ceiling and smell?",
        answer:
          "No—inside kitchens and false ceilings we prioritize non-toxic capture boards and mechanical traps rather than indoor poison baits, preventing trapped odour issues.",
      },
      {
        question: "Is rodent control compliant with FSSAI food safety audits?",
        answer:
          "Yes. Our commercial rodent AMC includes numbered station floor maps, consumption logs, and MSDS documentation required by FSSAI, ISO, and HACCP auditors.",
      },
    ],
  },
  {
    slug: "cockroach-control",
    iconKey: "cockroach",
    image: "/images/service-cockroach.jpg",
    imageAlt: "Technician applying odourless cockroach gel bait dots inside modern Indian kitchen cabinet hinge",
    name: "Cockroach Control (Odourless Gel)",
    shortTitle: "Cockroach",
    badge: "Targeted Gel Treatment",
    featuredInBanner: true,
    metaTitle: "Cockroach Pest Control | Odourless Kitchen Gel Treatment | Krupa Pest Management",
    metaDescription:
      "Targeted cockroach gel baiting and crevice treatment. Preparation, ventilation, and re-entry depend on the exact product label and written technician instructions. Call 08639888638.",
    keywords: [
      "cockroach pest control",
      "odourless cockroach gel treatment",
      "kitchen cockroach control",
      "German cockroach extermination",
      "best cockroach pesticide gel",
    ],
    heroHeadline: "Odourless Cockroach Gel Treatment — Use Your Kitchen the Same Day",
    shortDesc:
      "Zero-smell micro-dot gel baiting plus targeted drain & crevice barrier that eliminates German and American cockroaches at the nest.",
    fullOverview:
      "Ordinary aerosol sprays only kill visible roaches while driving German cockroaches deeper into hinges, refrigerator compressors, and microwave circuits. Krupa Pest Management applies precision micro-drops of professional Fipronil/Imidacloprid gel inside cabinet hinges and cracks, paired with odourless residual treatment along drains and utility shafts for complete domino-effect colony knockdown.",
    startingPrice: "Indicative price from ₹799",
    warranty: "Any follow-up plan or warranty is stated in the written quote",
    treatmentDuration: "45 to 90 Minutes",
    safetyNote: "100% odourless gel — no need to empty utensils or leave your home.",
    methods: [
      "Precision Micro-Dot Gel Baiting on Hinges, Under Counters & Appliances",
      "Odourless Residual Crack & Crevice Barrier Spray",
      "Drain & Sink Trap Larval Flushing for American Roaches",
      "Quarterly/Annual Preventive Kitchen Shield",
    ],
    chemicalFormulations: [
      "Fipronil 0.05% Cockroach Gel Bait",
      "Imidacloprid 2.15% Gel Bait",
      "Deltamethrin / Lambda-Cyhalothrin Micro-Encapsulated Residual (Drain Zones)",
    ],
    idealFor: [
      "Modular Kitchens & Apartments",
      "Restaurants, Cloud Kitchens & Cafes",
      "Hospital Pantries & Canteens",
      "Hostels & PG Accommodations",
    ],
    processSteps: [
      {
        title: "Harborage Mapping",
        detail:
          "Inspect warm appliances, sink traps, gas lines, and hinge crevices for oothecae (egg cases).",
      },
      {
        title: "Odourless Gel Application",
        detail:
          "Apply pea-sized gel dots in 40+ hidden micro-points unreachable by children or pets.",
      },
      {
        title: "Drain & Perimeter Barrier",
        detail:
          "Treat bathroom traps and wet utility balconies where larger American cockroaches enter.",
      },
      {
        title: "Egg-Cycle Follow-Up",
        detail:
          "Optional 15-day check targets newly hatched nymphs to break the breeding cycle.",
      },
    ],
    faqs: [
      {
        question: "Do I have to empty all kitchen utensils before cockroach gel treatment?",
        answer:
          "No. Our odourless gel is placed cleanly inside cabinet hinges, behind appliances, and under counters without spraying over plates or groceries.",
      },
      {
        question: "How quickly do cockroaches disappear after treatment?",
        answer:
          "You will see heavy knockdown within 24–72 hours, with complete colony elimination over 7–14 days as roaches transfer the bait back to harbourages.",
      },
    ],
  },
  {
    slug: "bed-bugs-treatment",
    iconKey: "bed-bugs",
    image: "/images/service-bedbug.jpg",
    imageAlt: "Technician performing thermal steam and residual bed bug inspection on apartment bedroom mattress",
    name: "Bed Bugs Eradication Treatment",
    shortTitle: "Bed Bugs",
    badge: "2-Stage Egg & Adult Kill",
    featuredInBanner: true,
    metaTitle: "Bed Bugs Pest Control Treatment | 2-Stage Eradication | Krupa Pest Management",
    metaDescription:
      "Guaranteed bed bug extermination for mattresses, cots, sofas, hostels & hotels. Two-visit spray + steam/residual protocol kills adults & hatched eggs. Call 08639888638.",
    keywords: [
      "bed bugs pest control",
      "bed bug treatment services",
      "mattress bed bug spray",
      "nallulu pest control",
      "hotel bed bug extermination",
    ],
    heroHeadline: "Complete Two-Stage Bed Bug Eradication for Peaceful Sleep",
    shortDesc:
      "Deep crevice residual misting and thermal/steam-assisted treatment engineered to eliminate adult bed bugs and hidden eggs.",
    fullOverview:
      "Bed bugs hide inside mattress seams, cot joints, electrical switchboards, curtain pleats, and sofa upholstery—and their eggs are resistant to single-visit sprays. Krupa Pest Management uses a mandatory two-stage protocol spaced 12–15 days apart so both active adults and newly hatched nymphs are completely eradicated.",
    startingPrice: "Indicative price from ₹1,299",
    warranty: "Any follow-up plan or warranty is stated in the written quote",
    treatmentDuration: "90 Minutes per Visit (2 Visits)",
    safetyNote: "Requires 3–4 hours airing out after treatment; mattresses dry safely.",
    methods: [
      "High-Penetration Crack & Seam Residual Spraying",
      "Thermal / Steam Egg-Destruction Assistance on Upholstery",
      "Switchboard, Skirting & Luggage Zone Treatment",
      "Mandatory 14-Day Second-Stage Nymph Knockdown Visit",
    ],
    chemicalFormulations: [
      "Imidacloprid + Beta-Cyfluthrin Dual-Action Residual",
      "Deltamethrin / Cyphenothrin Contact Knockdown",
      "Non-Staining Water-Based Emulsion for Fabrics",
    ],
    idealFor: [
      "Bedrooms, Mattresses & Upholstered Sofas",
      "Hotels, Resorts & Guest Houses",
      "Student Hostels, PG Rooms & Sleeper Coaches",
      "Hospitals & Dormitories",
    ],
    processSteps: [
      {
        title: "Seam & Joint Inspection",
        detail:
          "Check mattress piping, box-bed joints, headboard screws, and wall cracks for blood spots and eggs.",
      },
      {
        title: "Stage 1 Deep Knockdown",
        detail:
          "Apply non-staining dual-action residual treatment across all sleeping and seating zones.",
      },
      {
        title: "Linen Wash Protocol",
        detail:
          "Provide hot-water (60°C) laundering checklist for bedsheets, pillow covers, and curtains.",
      },
      {
        title: "Stage 2 Hatch-Cycle Cleanout",
        detail:
          "Return after 12–15 days to eliminate any nymphs hatched from eggs missed in Stage 1.",
      },
    ],
    faqs: [
      {
        question: "Why are two visits necessary for bed bugs?",
        answer:
          "Bed bug eggs have a protective shell that resists liquid sprays. A second scheduled visit 12–15 days later eliminates newly hatched nymphs before they mature and lay eggs.",
      },
      {
        question: "Will the bed bug pesticide stain my mattress or wooden cot?",
        answer:
          "No. We use non-staining water-based emulsions designed specifically for indoor furniture and mattress seams.",
      },
    ],
  },
  {
    slug: "house-fly-control",
    iconKey: "house-fly",
    image: "/images/service-commercial.jpg",
    imageAlt: "Food-zone safe house fly UV trap and sanitation inspection in commercial kitchen",
    name: "House Fly & Vector Control",
    shortTitle: "House Fly",
    badge: "Food-Zone Compliant",
    featuredInBanner: true,
    metaTitle: "House Fly Control Services | Restaurants, Homes & Farms | Krupa Pest Management",
    metaDescription:
      "Effective house fly control using granular fly baits, UV insect light traps, residual wall sprays & breeding-site larvicides. Call 08639888638.",
    keywords: [
      "house fly control service",
      "fly pest control restaurants",
      "UV fly catcher installation",
      "best house fly pesticide bait",
      "commercial fly management",
    ],
    heroHeadline: "Hygienic House Fly Control for Kitchens, Restaurants & Compounds",
    shortDesc:
      "Integrated fly baiting, UV glue-board light traps, residual resting-surface treatment, and organic waste larviciding.",
    fullOverview:
      "House flies transmit over 60 pathogens including typhoid, cholera, and dysentery by moving directly between waste bins and exposed food. Our fly management program targets both adult resting zones and maggot breeding sites using targeted baits, food-safe UV traps, and residual barriers.",
    startingPrice: "Indicative price from ₹999",
    warranty: "Any follow-up plan or warranty is stated in the written quote",
    treatmentDuration: "60 Minutes",
    safetyNote: "Food-zone safe UV traps and perimeter baits prevent airborne food contamination.",
    methods: [
      "Targeted Fly Bait Station & Brush-On Attractant Coating",
      "Shatterproof UV-A Glue-Board Insect Light Trap Setup",
      "Garbage Bin & Drain Organic Maggot Larviciding",
      "Entry Door & Window Resting-Surface Residual Barrier",
    ],
    chemicalFormulations: [
      "Thiamethoxam / Imidacloprid Granular Fly Bait (With Muscalure Pheromone)",
      "Azamethiphos Residual Paint-On Fly Bait",
      "Cyphenothrin / Deltamethrin Space & Surface Spray",
    ],
    idealFor: [
      "Restaurants, Bakeries & Sweet Shops",
      "Meat, Fish & Dairy Processing Units",
      "Hospitals, Canteens & Temple Kitchens",
      "Villas, Gardens & Farmhouse Compounds",
    ],
    processSteps: [
      {
        title: "Breeding Source Audit",
        detail: "Locate organic waste areas, wet drains, and sunlit resting walls.",
      },
      {
        title: "Larval & Bait Treatment",
        detail: "Neutralize maggot breeding zones and apply pheromone-laced fly baits outdoors.",
      },
      {
        title: "Indoor UV Trap Placement",
        detail: "Position glue-board UV traps away from direct food prep counters.",
      },
      {
        title: "Hygiene & Sanitization Report",
        detail: "Provide waste-bin sealing and air-curtain guidance for permanent relief.",
      },
    ],
    faqs: [
      {
        question: "Are UV zapper traps better or glue-board fly traps?",
        answer:
          "For kitchens, hospitals, and food plants, glue-board UV fly catchers are strongly preferred over electric zappers because they trap flies silently without scattering insect fragments onto food.",
      },
    ],
  },
  {
    slug: "mosquito-control",
    iconKey: "mosquito",
    image: "/images/service-mosquito.jpg",
    imageAlt: "Technician in green uniform performing dusk Cold ULV mosquito misting along residential garden perimeter",
    name: "Mosquito Fogging & Larvicidal Control",
    shortTitle: "Mosquito",
    badge: "Dengue & Malaria Shield",
    featuredInBanner: true,
    metaTitle: "Mosquito Control Services | Thermal & ULV Fogging + Larvicide | Krupa Pest Management",
    metaDescription:
      "Protect against Dengue, Malaria & Chikungunya. Cold ULV fogging, thermal outdoor fogging, wall residual sprays & drain larviciding. Call 08639888638.",
    keywords: [
      "mosquito control service",
      "mosquito fogging services",
      "ULV mosquito control",
      "dengue mosquito pest control",
      "mosquito larvicide treatment",
    ],
    heroHeadline: "Complete Dengue & Malaria Shield: Larviciding, Residual & Fogging",
    shortDesc:
      "3-step mosquito defense combining safe indoor Cold ULV misting, outdoor thermal fogging, and eco-friendly drain larvicides.",
    fullOverview:
      "Fogging alone only knocks down flying adult mosquitoes for a few hours while thousands of larvae hatch from stagnant sumps, planter trays, and open drains. Krupa Pest Management attacks the complete mosquito lifecycle: Bti/Temephos larviciding in water sources, indoor wall resting-zone sprays, and ULV/thermal fogging for gardens and gated communities.",
    startingPrice: "Indicative price from ₹999",
    warranty: "Any follow-up plan or warranty is stated in the written quote",
    treatmentDuration: "45 to 90 Minutes",
    safetyNote: "Cold ULV indoor mist leaves zero oily residue; diesel-free water-based fogging available.",
    methods: [
      "Stagnant Water & Drain Larviciding (Bti & Temephos)",
      "Indoor Cold ULV Micro-Misting for Bedrooms & Corridors",
      "Outdoor Garden & Campus Thermal Fogging",
      "Shaded Foliage & Perimeter Residual Spraying",
    ],
    chemicalFormulations: [
      "Bacillus thuringiensis israelensis (Bti) Bio-Larvicide",
      "Temephos 50% EC larvicide, only where the specific registered product label permits the intended use",
      "Cyphenothrin 5% EC / Deltamethrin 1.25% ULV (Adulticide)",
      "Natural Pyrethrum & Botanical Essential-Oil Fogging Option",
    ],
    idealFor: [
      "Apartments & Gated Communities",
      "Schools, Colleges & Playgrounds",
      "Resorts, Marriage Halls & Open Lawns",
      "Independent Homes & Commercial Campuses",
    ],
    processSteps: [
      {
        title: "Stagnant Water Survey",
        detail: "Identify AC drip trays, sumps, flower pots, and storm drains.",
      },
      {
        title: "Larvicidal Source Reduction",
        detail: "Treat breeding water with Bti or Temephos to stop new mosquitoes emerging.",
      },
      {
        title: "Resting Wall & Foliage Spray",
        detail: "Apply residual barrier on dark shaded bushes, corridors, and parking pillars.",
      },
      {
        title: "Dusk ULV / Thermal Fogging",
        detail: "Perform timed adult knockdown during peak dusk mosquito activity.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between Cold ULV fogging and Thermal fogging?",
        answer:
          "Cold ULV and thermal fogging use different equipment and application conditions. Whether a product may be used indoors or outdoors depends on its registered label and site-specific precautions; follow the stated ventilation and re-entry directions.",
      },
    ],
  },
  {
    slug: "commercial-amc",
    iconKey: "commercial-amc",
    image: "/images/service-commercial.jpg",
    imageAlt: "ISO and FSSAI audit-ready commercial pest control inspection in stainless steel kitchen",
    name: "Commercial Pest Control & AMC",
    shortTitle: "Commercial AMC",
    badge: "ISO & FSSAI Ready",
    featuredInBanner: false,
    metaTitle: "Commercial Pest Control & Annual Maintenance Contracts (AMC) | Krupa Pest Management",
    metaDescription:
      "ISO 9001:2015 & FSSAI audit-ready Commercial Pest Control AMC for hotels, restaurants, hospitals, offices, schools & warehouses. Call 08639888638.",
    keywords: [
      "commercial pest control AMC",
      "hotel restaurant pest control",
      "hospital pest management",
      "warehouse pest control service",
      "FSSAI pest control certificate",
    ],
    heroHeadline: "Audit-Ready Commercial Pest Control & Annual Maintenance Contracts",
    shortDesc:
      "Scheduled monthly, bi-monthly, and quarterly IPM programs with digital service logs, MSDS sheets, and audit compliance for businesses.",
    fullOverview:
      "Commercial facilities cannot afford pest sightings, regulatory penalties, or failed hygiene audits. Krupashield Pest Management (OPC) Private Limited delivers customized Integrated Pest Management (IPM) AMCs with dedicated account technicians, after-hours scheduling, bait-station maps, and full ISO/FSSAI/HACCP documentation.",
    startingPrice: "Custom written quote",
    warranty: "Visit schedule, response terms, and exclusions are stated in the AMC",
    treatmentDuration: "Scheduled Off-Peak Hours",
    safetyNote: "Full MSDS & CIB&RC chemical compliance documentation supplied for every site.",
    methods: [
      "Custom Facility Risk Assessment & Pest Trend Mapping",
      "Scheduled Preventive Treatments (Cockroach, Rodent, Fly, Termite, Mosquito)",
      "Complete Audit Binder: MSDS, Technician Certificates & Trend Graphs",
      "Emergency Same-Day Corrective Dispatch Under SLA",
    ],
    chemicalFormulations: [
      "Products selected for the site only after confirming the product label and intended use",
      "Food-Safe Gel Baits & Non-Toxic Monitoring Traps",
    ],
    idealFor: [
      "Restaurants, Hotels & Food Processing",
      "Hospitals, Clinics & Diagnostic Labs",
      "IT Parks, Corporate Offices & Banks",
      "Warehouses, Retail Malls & Educational Campuses",
    ],
    processSteps: [
      {
        title: "Free Technical Site Audit",
        detail: "Comprehensive inspection of loading docks, kitchens, drains, and storage racks.",
      },
      {
        title: "Custom AMC Proposal",
        detail: "Transparent annual pricing with visit frequency and SLA guarantees.",
      },
      {
        title: "IPM Deployment & Mapping",
        detail: "Install numbered rodent stations, UV fly traps, and gel/spray schedules.",
      },
      {
        title: "Ongoing Audit Reporting",
        detail: "Receive signed service reports and corrective action logs after every visit.",
      },
    ],
    faqs: [
      {
        question: "Do you provide pest control certificates for FSSAI and ISO audits?",
        answer:
          "Yes. Every commercial AMC client receives an official Krupashield Pest Management (OPC) Pvt Ltd compliance file with ISO 9001:2015 credentials, visit logs, bait maps, and pesticide MSDS sheets.",
      },
    ],
  },
  {
    slug: "general-disinfection",
    iconKey: "disinfection",
    image: "/images/hero-tech.jpg",
    imageAlt: "Safe residential pest control and kitchen sanitization service by Krupa Pest Management",
    name: "General Pest & Sanitization",
    shortTitle: "Disinfection",
    badge: "360° Home Hygiene",
    featuredInBanner: false,
    metaTitle: "General Pest Control & Deep Sanitization Services | Krupa Pest Management",
    metaDescription:
      "All-in-one ant, silverfish, spider, lizard, tick & microbial sanitization treatment for homes, clinics & offices. Safe & fast. Call 08639888638.",
    keywords: [
      "general pest control services",
      "ant pest control",
      "home sanitization disinfection",
      "spider lizard silverfish control",
      "move in pest control",
    ],
    heroHeadline: "All-In-One General Pest Control & Microbial Sanitization",
    shortDesc:
      "Complete protection against ants, silverfish, spiders, ticks, carpet beetles, and surface microbes—ideal for move-ins and seasonal upkeep.",
    fullOverview:
      "Moving into a newly painted flat or refreshing your family home? Our 360-degree General Pest & Sanitization package clears crawling pests (ants, silverfish, spiders, centipedes) while optionally disinfecting high-touch surfaces with hospital-grade quaternary ammonium ULV mist.",
    startingPrice: "Indicative price from ₹899",
    warranty: "Any follow-up plan or warranty is stated in the written quote",
    treatmentDuration: "60 Minutes",
    safetyNote: "No treatment is universally risk-free. Follow the exact product label, required precautions, ventilation, and re-entry instructions provided for the site.",
    methods: [
      "Ant Gel Baiting & Outdoor Perimeter Trail Blocking",
      "Skirting, Wardrobe & Bookcase Silverfish / Spider Spray",
      "Optional Hospital-Grade Cold ULV Surface Disinfection",
      "Tick & Flea Pet-Zone Treatment",
    ],
    chemicalFormulations: [
      "Imidacloprid Ant Gel & Deltamethrin Perimeter Spray",
      "Benzalkonium Chloride / Hydrogen Peroxide Silver Sanitizer (Disinfection)",
    ],
    idealFor: [
      "New Home Move-In Deep Cleaning",
      "Schools, Playgrounds & Daycare Centers",
      "Clinics, Gyms & Salons",
      "Homes with Pets (Tick & Flea Control)",
    ],
    processSteps: [
      {
        title: "Perimeter & Interior Walkthrough",
        detail: "Check window sills, utility corners, wardrobes, and entry thresholds.",
      },
      {
        title: "Targeted General Pest Barrier",
        detail: "Apply odourless gel and micro-encapsulated sprays to cracks and corners.",
      },
      {
        title: "Optional ULV Sanitization",
        detail: "Mist door handles, bathrooms, and workstations for microbial hygiene.",
      },
      {
        title: "Preventive Maintenance Tips",
        detail: "Seal entry gaps and maintain long-lasting pest-free living.",
      },
    ],
    faqs: [
      {
        question: "When should I book General Pest Control for a newly built or rented house?",
        answer:
          "The ideal time is right after deep cleaning and before unpacking furniture or kitchen groceries, so every skirting joint and cabinet crack can be treated thoroughly.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): PestService | undefined {
  return PEST_SERVICES.find((s) => s.slug === slug);
}
