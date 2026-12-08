export interface PesticideCategory {
  slug: string;
  name: string;
  shortName: string;
  categoryType: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  headline: string;
  summary: string;
  activeIngredients: {
    name: string;
    concentration: string;
    modeOfAction: string;
    targetPests: string;
    regulatoryNote: string;
  }[];
  applications: string[];
  safetyAndCompliance: string[];
  dosageGuidance: string;
  faqs: { question: string; answer: string }[];
}

export const PESTICIDE_CATEGORIES: PesticideCategory[] = [
  {
    slug: "termiticides",
    name: "Termiticides & Wood Preservative Pesticides",
    shortName: "Termiticides",
    categoryType: "Structural & Soil Insecticides",
    metaTitle:
      "Termiticides (Imidacloprid, Fipronil, Bifenthrin) — Sales & Guide | Krupa Pest Management",
    metaDescription:
      "Genuine non-repellent & soil-barrier termiticides (Imidacloprid 30.5% SC, Fipronil, Bifenthrin) for pre & post-construction anti-termite protection. Global IPM standards & India supply.",
    keywords: [
      "best termiticide for termites",
      "Imidacloprid 30.5 SC termiticide",
      "Fipronil termiticide",
      "Bifenthrin pre construction pesticide",
      "anti termite chemical price",
      "wood borer pesticide",
      "non repellent termiticide",
    ],
    headline: "Non-Repellent & Soil-Barrier Termiticides for Complete Colony Elimination",
    summary:
      "Modern structural termite control relies on non-repellent active ingredients (Imidacloprid, Fipronil) that termites cannot detect, enabling lethal horizontal transfer throughout the underground nest, alongside Bifenthrin for long-lasting pre-construction soil barriers.",
    activeIngredients: [
      {
        name: "Imidacloprid",
        concentration: "30.5% SC (Suspension Concentrate)",
        modeOfAction: "Neonicotinoid — binds insect nicotinic acetylcholine receptors (non-repellent)",
        targetPests: "Subterranean termites, drywood termites, wood-destroying insects",
        regulatoryNote: "CIB&RC Approved (India) • US EPA Registered Active • WHO Class II",
      },
      {
        name: "Fipronil",
        concentration: "2.92% EC / 5% SC",
        modeOfAction: "Phenylpyrazole — blocks GABA-gated chloride channels with domino colony transfer",
        targetPests: "Aggressive subterranean termite colonies & soil infestations",
        regulatoryNote: "CIB&RC Approved • Widely used globally for structural perimeter protection",
      },
      {
        name: "Bifenthrin",
        concentration: "2.5% EC",
        modeOfAction: "Synthetic Pyrethroid — strong soil-binding contact barrier",
        targetPests: "Pre-construction foundation barriers, carpenter ants, soil pests",
        regulatoryNote: "IS 6313-compliant pre-construction option; low water solubility prevents leaching",
      },
    ],
    applications: [
      "Pre-construction foundation trench & plinth soil drenching (5 L/sq.m)",
      "Post-construction drill-fill-seal wall-floor perimeter injection",
      "Reticulated porous-pipe underground anti-termite recharging",
      "Woodwork & plywood borer injection prior to laminating",
    ],
    safetyAndCompliance: [
      "Always wear chemical-resistant nitrile gloves, safety goggles, and N95/organic-vapor respirator during pressurized injection.",
      "Never contaminate borewells, underground drinking water tanks, or aquatic ponds.",
      "Maintain strict dilution ratios per manufacturer label & CIB&RC / EPA instructions.",
    ],
    dosageGuidance:
      "Standard Imidacloprid 30.5% SC structural dilution is typically 2.1 ml per liter of water (0.075% a.i.), applied at 5 liters per square meter for pre-construction soil or injected into 12mm perimeter drill holes spaced 30cm apart.",
    faqs: [
      {
        question: "Which is better for termites: Imidacloprid, Fipronil, or Chlorpyrifos?",
        answer:
          "Modern non-repellent termiticides like Imidacloprid 30.5% SC and Fipronil are far superior and lower-odour than older Chlorpyrifos sprays because termites pass through treated soil without sensing it and transfer the chemical to the queen and colony.",
      },
      {
        question: "Can homeowners or contractors buy genuine termiticides from Krupa Pest Management?",
        answer:
          "Yes. Our Sales division supplies sealed, batch-verified termiticides with dilution charts and safety instructions, or you can book our ISO 9001:2015 certified technicians to execute the treatment with warranty.",
      },
    ],
  },
  {
    slug: "cockroach-gel-baits",
    name: "Cockroach & Ant Gel Baits and Residual Insecticides",
    shortName: "Cockroach & Ant Gels",
    categoryType: "Odourless Urban Insecticides",
    metaTitle:
      "Cockroach & Ant Gel Pesticides (Fipronil, Imidacloprid, Indoxacarb) | Krupa Pest Management",
    metaDescription:
      "Professional odourless cockroach gel baits & ant control pesticides. Learn active ingredients, rotation strategies to prevent resistance, and order genuine supplies.",
    keywords: [
      "cockroach gel pesticide",
      "best cockroach killer gel",
      "Fipronil cockroach gel",
      "Imidacloprid gel bait",
      "Indoxacarb cockroach bait",
      "ant control pesticide gel",
      "kitchen safe pesticide",
    ],
    headline: "Odourless Gel Baits & Micro-Encapsulated Insecticides for Kitchens",
    summary:
      "Professional cockroach and ant control has shifted globally from harsh foul-smelling sprays to precision food-attractant gel matrices containing Fipronil, Imidacloprid, or Indoxacarb—delivering zero-odour domino colony elimination.",
    activeIngredients: [
      {
        name: "Fipronil Gel",
        concentration: "0.05% w/w Gel Bait",
        modeOfAction: "Delayed-action neurotoxin allowing roaches to return to harbourage before knockdown",
        targetPests: "German cockroaches (Blattella germanica), American cockroaches",
        regulatoryNote: "WHO / CIB&RC / EPA recognized urban gel standard",
      },
      {
        name: "Imidacloprid Gel",
        concentration: "2.15% w/w Gel Bait",
        modeOfAction: "Fast-feeding attractant matrix targeting bait-shy strains when rotated",
        targetPests: "Kitchen cockroaches & sweet-feeding household ants",
        regulatoryNote: "Low mammalian toxicity; approved for commercial food-handling perimeters",
      },
      {
        name: "Deltamethrin / Lambda-Cyhalothrin",
        concentration: "2.5% SC / Capsule Suspension",
        modeOfAction: "Photostable pyrethroid residual barrier for drains and external entry points",
        targetPests: "Crawling insects, American roaches, silverfish, ants",
        regulatoryNote: "Odourless SC/CS formulation avoids solvent fumes indoors",
      },
    ],
    applications: [
      "Kitchen cabinet hinges, under-sink plumbing joints, and refrigerator motors",
      "Commercial restaurants, bakeries, cloud kitchens, and hospital pantries",
      "Resistance-rotation programs alternating Fipronil and Imidacloprid/Indoxacarb gels",
    ],
    safetyAndCompliance: [
      "Apply micro-dots only in cracks, crevices, and hinges—never on food-contact countertops.",
      "Do not spray aerosol or liquid insecticides over freshly placed gel dots, as sprays contaminate the bait and deter feeding.",
    ],
    dosageGuidance:
      "Apply 2–4 small spots (0.1g each) per square meter in high-infestation kitchen zones; inspect and refresh every 60–90 days in commercial kitchens.",
    faqs: [
      {
        question: "Why do cockroaches keep coming back after supermarket sprays?",
        answer:
          "Over-the-counter sprays only kill exposed insects and leave repellent residues that push German cockroaches deeper into wall voids. Professional odourless gels attract roaches to feed and share the active ingredient with hidden nymphs.",
      },
    ],
  },
  {
    slug: "rodenticides",
    name: "Rodenticides, Bait Stations & Non-Toxic Traps",
    shortName: "Rodenticides",
    categoryType: "Rodent Management Products",
    metaTitle:
      "Rodenticides (Bromadiolone, Bait Stations, Glue Traps) — Sales & Guide | Krupa Pest Management",
    metaDescription:
      "Professional rodenticides including Bromadiolone 0.005% wax blocks, tamper-proof rat bait stations, and high-tack non-toxic glue traps for homes & warehouses.",
    keywords: [
      "rodenticide pesticides",
      "Bromadiolone wax cake",
      "rat killer pesticide",
      "tamper proof rodent bait station",
      "mouse glue trap bulk",
      "warehouse rodent control products",
    ],
    headline: "Single-Feed Anticoagulants, Locked Bait Stations & Non-Toxic Capture",
    summary:
      "Effective rodent control combines weather-resistant Bromadiolone wax blocks locked inside tamper-proof perimeter stations with non-toxic mechanical and adhesive monitoring inside food-sensitive rooms.",
    activeIngredients: [
      {
        name: "Bromadiolone",
        concentration: "0.005% Ready-to-Use Wax Block / Cake",
        modeOfAction: "Second-generation anticoagulant inhibiting Vitamin K1 recycling",
        targetPests: "Norway rats, roof rats, house mice, field bandicoots",
        regulatoryNote: "Contains Bitrex bittering agent in quality formulations to deter accidental child/pet ingestion",
      },
      {
        name: "Brodifacoum / Difethialone (Commercial Technical Reference)",
        concentration: "0.0025% – 0.005% Bait",
        modeOfAction: "High-potency single-feed anticoagulant for bait-resistant rodent populations",
        targetPests: "Commercial perimeter & agricultural warehouse infestations",
        regulatoryNote: "Restricted to tamper-resistant outdoor stations under strict IPM protocols",
      },
      {
        name: "Non-Toxic Food-Grade Adhesive Traps",
        concentration: "Zero-Poison High-Tack Polymer",
        modeOfAction: "Physical capture along wall-floor runways without chemical risk",
        targetPests: "Indoor mice, juvenile rats, food-plant monitoring",
        regulatoryNote: "100% poison-free; ideal for kitchens, hospitals, and pharma cleanrooms",
      },
    ],
    applications: [
      "Numbered tamper-proof exterior perimeter bait stations for factories & malls",
      "Indoor ceiling-void & pantry glue-board / snap-trap monitoring",
      "Agricultural godown & cold-storage rodent exclusion programs",
    ],
    safetyAndCompliance: [
      "Always anchor wax blocks inside locked tamper-resistant stations away from children, pets, and non-target wildlife.",
      "Vitamin K1 (Phytomenadione) is the standard medical antidote for anticoagulant rodenticides—keep MSDS available at commercial sites.",
    ],
    dosageGuidance:
      "Space exterior bait stations 15–30 feet apart along building perimeters and check weekly during active infestations.",
    faqs: [
      {
        question: "What is the safest way to use rat poison around pets or children?",
        answer:
          "Never leave loose rodenticide pellets or cakes on open floors. Always secure wax blocks inside keyed, tamper-proof plastic bait stations anchored outdoors, and use poison-free traps indoors.",
      },
    ],
  },
  {
    slug: "mosquito-larvicides-adulticides",
    name: "Mosquito Larvicides, Fogging Chemicals & Vector Control",
    shortName: "Mosquito & Fly Pesticides",
    categoryType: "Public Health Vector Pesticides",
    metaTitle:
      "Mosquito Larvicides (Temephos, Bti) & Fogging Pesticides | Krupa Pest Management",
    metaDescription:
      "WHO-aligned mosquito & fly control pesticides: Bacillus thuringiensis israelensis (Bti), Temephos 50% EC, Cyphenothrin 5% EC, Deltamethrin ULV & fly baits.",
    keywords: [
      "mosquito fogging pesticide",
      "Temephos 50 EC larvicide",
      "Bti mosquito larvicide",
      "Cyphenothrin ULV fogging chemical",
      "public health pesticides India",
      "dengue mosquito control chemical",
    ],
    headline: "Public-Health Vector Control: Larvicides, ULV Adulticides & Fly Baits",
    summary:
      "Aligned with WHO-WHOPES and NVBDCP vector-control standards, our public-health mosquito and fly formulations eliminate larvae in stagnant drains and adults in residential/campus environments.",
    activeIngredients: [
      {
        name: "Bacillus thuringiensis israelensis (Bti)",
        concentration: "WP / Granules / Liquid Bio-Larvicide",
        modeOfAction: "Biological crystal toxin selective solely to mosquito & blackfly larvae gut",
        targetPests: "Aedes (Dengue), Anopheles (Malaria), Culex mosquito larvae",
        regulatoryNote: "Zero toxicity to fish, birds, pets, and beneficial insects — Global Eco Gold Standard",
      },
      {
        name: "Temephos",
        concentration: "50% EC",
        modeOfAction: "Organophosphate larvicide for non-potable drains, sumps & construction pits",
        targetPests: "Drain & standing-water mosquito larvae",
        regulatoryNote: "WHO-recommended public-health larvicide at 1 ppm target dose",
      },
      {
        name: "Cyphenothrin / Deltamethrin ULV",
        concentration: "5% EC / 1.25% ULV",
        modeOfAction: "Rapid-knockdown pyrethroid for Cold ULV & Thermal Space Fogging",
        targetPests: "Adult mosquitoes, house flies, gnats",
        regulatoryNote: "CIB&RC Public Health Approved; water-dilutable for cleaner indoor/campus fogging",
      },
    ],
    applications: [
      "Municipal & gated-community dengue prevention drives",
      "Cold ULV misting inside schools, hospitals, and offices",
      "Outdoor thermal fogging and stagnant-drain larviciding",
    ],
    safetyAndCompliance: [
      "Notify residents prior to thermal fogging; cover aquariums and open food vessels.",
      "Avoid diesel carrier fogging indoors—use water-based Cold ULV or Pyrethrum formulations.",
    ],
    dosageGuidance:
      "For Temephos 50% EC drain treatment, standard municipal dilution is roughly 2 ml per 10 liters of water over breeding surface area; ULV adulticides follow exact nozzle flow-rate calibration.",
    faqs: [
      {
        question: "Is Bti mosquito larvicide safe for garden ponds and fish?",
        answer:
          "Yes. Bacillus thuringiensis israelensis (Bti) targets only mosquito and blackfly larvae and is non-toxic to fish, pets, birds, and garden plants.",
      },
    ],
  },
  {
    slug: "bio-organic-pesticides",
    name: "Bio-Pesticides, Botanical & Eco-Safe Formulations",
    shortName: "Bio & Botanical",
    categoryType: "Eco-Friendly & Organic IPM",
    metaTitle:
      "Bio-Pesticides & Botanical Herbal Pest Control Solutions | Krupa Pest Management",
    metaDescription:
      "Eco-safe bio-pesticides including Azadirachtin (Neem), Bti microbials, Diatomaceous Earth, and essential-oil botanical sprays for green homes & organic farms.",
    keywords: [
      "bio pesticides",
      "organic pesticides for home",
      "neem oil azadirachtin pesticide",
      "eco friendly pest control chemicals",
      "botanical insecticides",
      "herbal cockroach spray",
    ],
    headline: "Botanical, Microbial & Eco-Safe Pest Control Formulations",
    summary:
      "For eco-conscious households, organic farms, nurseries, and sensitive healthcare zones, Krupa Pest Management champions biological and botanical pesticides that break down cleanly without persistent soil or indoor residues.",
    activeIngredients: [
      {
        name: "Azadirachtin (Neem Extract)",
        concentration: "1500 ppm – 10,000 ppm EC",
        modeOfAction: "Insect Growth Regulator (IGR) & antifeedant disrupting molting hormones",
        targetPests: "Garden aphids, whiteflies, mealybugs, thrips, caterpillars",
        regulatoryNote: "OMRI / Organic-compatible botanical active worldwide",
      },
      {
        name: "Food-Grade Diatomaceous Earth (Amorphous Silica)",
        concentration: "100% Mineral Powder",
        modeOfAction: "Mechanical desiccant that absorbs insect cuticular wax (zero chemical resistance)",
        targetPests: "Bed bugs, ants, silverfish, fleas, crawling stored-grain pests",
        regulatoryNote: "Non-chemical physical mode of action; keep dust out of lungs during application",
      },
      {
        name: "Natural Pyrethrins & Essential Oils",
        concentration: "Chrysanthemum extract + Lemongrass/Cedarwood",
        modeOfAction: "Fast contact knockdown with rapid UV biodegradability",
        targetPests: "Flies, mosquitoes, pantry moths, garden pests",
        regulatoryNote: "Ideal for zero-residual green building & daycare IPM programs",
      },
    ],
    applications: [
      "Terrace gardens, kitchen gardens, nurseries & organic farms",
      "Daycare centers, maternity wards, and pet-friendly homes",
      "Long-term void dusting behind switchboards and cabinets",
    ],
    safetyAndCompliance: [
      "Even natural botanicals and silica powders require eye/dust-mask precautions during spraying or dusting.",
      "Store concentrated neem/botanical emulsions in cool, shaded containers away from sunlight.",
    ],
    dosageGuidance:
      "Azadirachtin 1500 ppm is commonly diluted at 3–5 ml per liter of water and sprayed during early morning or late evening to protect beneficial pollinators like honeybees.",
    faqs: [
      {
        question: "Are bio-pesticides effective enough for heavy infestations?",
        answer:
          "Bio-pesticides excel at prevention, garden pest control, and sensitive environments. For severe structural termites or heavy German cockroach infestations, we recommend pairing IPM sanitation with targeted low-toxicity synthetic gel or barrier treatments.",
      },
    ],
  },
  {
    slug: "sprayers-fogging-equipment",
    name: "Pest Control Sprayers, ULV Foggers & PPE Equipment",
    shortName: "Equipment & Sprayers",
    categoryType: "Professional Application Hardware",
    metaTitle:
      "Pest Control Sprayers, Thermal & Cold ULV Foggers & PPE | Krupa Pest Management",
    metaDescription:
      "Professional stainless-steel compression sprayers, Cold ULV foggers, thermal foggers, bait stations & safety PPE for PCOs, apartments & institutions.",
    keywords: [
      "pest control sprayer machine",
      "thermal fogging machine price",
      "cold ULV fogger",
      "pest control equipment India",
      "battery knapsack sprayer",
      "pest control PPE kit",
    ],
    headline: "Commercial Sprayers, ULV & Thermal Foggers, and Safety Gear",
    summary:
      "Even the finest pesticide fails without calibrated droplet size and pressure. Our Sales & Training divisions supply and teach operation of stainless-steel crack-and-crevice sprayers, Cold ULV foggers, thermal foggers, and industrial PPE.",
    activeIngredients: [
      {
        name: "Cold ULV Electric Fogger (10–30 Micron)",
        concentration: "5L – 10L Adjustable Micron Nozzle",
        modeOfAction: "Produces ultra-low-volume aerosol droplets that stay airborne for indoor vector knockdown",
        targetPests: "Mosquitoes, flies, airborne pathogens (disinfection)",
        regulatoryNote: "Calibrated to WHO droplet-size guidelines for maximum efficacy with minimal chemical volume",
      },
      {
        name: "Stainless Steel Compression Sprayer (Fan/Pin Nozzle)",
        concentration: "5L – 10L Viton-Seal Tank",
        modeOfAction: "Consistent 40–60 PSI fan & pin-stream delivery for baseboards and drill holes",
        targetPests: "Termites, cockroaches, ants, bed bugs",
        regulatoryNote: "Corrosion-resistant Viton gaskets prevent leaks with EC/SC emulsions",
      },
      {
        name: "Pulse-Jet Thermal Fogger",
        concentration: "5L – 8L Outdoor Smoke Fogger",
        modeOfAction: "Vaporizes fogging solution into dense outdoor mist penetrating thick shrubs & drains",
        targetPests: "Campus & residential society mosquitoes",
        regulatoryNote: "Includes heat-shield and mandatory ear/respirator PPE guidelines",
      },
    ],
    applications: [
      "Pest Control Operators (PCOs) starting or scaling their business",
      "Gated apartment associations, municipalities, resorts & schools",
      "Hotels, warehouses, and agricultural estates",
    ],
    safetyAndCompliance: [
      "Every machine sale through Krupa Pest Management includes calibration walkthrough & maintenance tips.",
      "Always pair sprayers and foggers with organic-vapor respirators, goggles, and chemical-resistant gloves.",
    ],
    dosageGuidance:
      "Calibrate sprayer nozzles quarterly using a clean-water 1-minute output check to guarantee accurate pesticide application rates.",
    faqs: [
      {
        question: "Do you train apartment maintenance staff on how to use fogging machines safely?",
        answer:
          "Yes. Through our Training division, we provide hands-on demonstrations covering safe dilution, nozzle calibration, machine cleaning, and PPE protocols.",
      },
    ],
  },
];

export function getPesticideBySlug(slug: string): PesticideCategory | undefined {
  return PESTICIDE_CATEGORIES.find((p) => p.slug === slug);
}
