export type PesticideScale =
  | "Small Pack / Home Use"
  | "Dual Home & Commercial"
  | "Commercial / Wholesale"
  | "Application Hardware";

export interface PesticideMolecule {
  slug: string;
  name: string;
  chemicalClass: string;
  pesticideType: string;
  scale?: PesticideScale;
  commonFormulations: string;
  targetPests: string[];
  whoClass: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  overview: string;
  howItWorks: string;
  dilutionAndUse: string;
  globalAndIndiaContext: string;
  safetyPrecautions: string[];
  relatedServiceSlug: string;
  relatedCategorySlug: string;
  faqs: { question: string; answer: string }[];
}

export const PESTICIDE_MOLECULES: PesticideMolecule[] = [
  {
    slug: "imidacloprid-30-5-sc-termiticide",
    name: "Imidacloprid 30.5% SC & Gel Bait",
    chemicalClass: "Neonicotinoid (Systemic & Non-Repellent)",
    pesticideType: "Termiticide & Urban Insecticide",
    scale: "Dual Home & Commercial",
    commonFormulations:
      "30.5% SC (Termites) • 2.15% Gel (Cockroaches & Ants) • 17.8% SL (Agro Crops) • 70% WG",
    targetPests: [
      "Subterranean Termites",
      "Drywood Termites",
      "Cockroaches",
      "Ants",
      "White Ants (Deemak / Chedalu)",
      "Aphids & Jassids (17.8% SL)",
    ],
    whoClass: "WHO Class II (Moderately Hazardous Concentrate; Very Low Toxicity in Gel Matrix)",
    metaTitle: "Imidacloprid 30.5% SC Termiticide, 17.8% SL & Cockroach Gel — Uses & Dosage | Krupa",
    metaDescription:
      "Complete guide & genuine supply for Imidacloprid 30.5% SC anti-termite pesticide, Imidacloprid 17.8% SL & 2.15% cockroach gel. Non-repellent mode of action, dilution (2.1 ml/L) & safety.",
    keywords: [
      "Imidacloprid 30.5 SC",
      "Imidacloprid 17.8 SL",
      "Imidacloprid termiticide dosage",
      "best anti termite chemical India USA",
      "Imidacloprid cockroach gel",
      "non repellent termiticide",
      "Premise termiticide active ingredient",
      "white ants deemak chemical",
    ],
    overview:
      "Imidacloprid is one of the world's most widely trusted non-repellent termiticides, systemic crop/garden insecticides (17.8% SL), and urban gel-bait insecticides. Unlike older repellent sprays that termites detect and detour around, Imidacloprid 30.5% SC forms an invisible, odourless soil barrier that foraging workers pass through unknowingly.",
    howItWorks:
      "Binds irreversibly to postsynaptic nicotinic acetylcholine receptors (nAChRs) in the insect central nervous system. Because the response is delayed at structural soil concentrations, termites transfer the molecule to nestmates via grooming and trophallaxis, collapsing the entire underground colony.",
    dilutionAndUse:
      "For structural post-construction drill-fill-seal and pre-construction soil barriers, standard CIB&RC / global label dilution is 2.1 ml of Imidacloprid 30.5% SC per liter of water (0.075% active ingredient), injected at 1-foot intervals or drenched at 5 liters per sq.m.",
    globalAndIndiaContext:
      "Registered globally by the US EPA, international structural/urban regulators, and India's CIB&RC for termite and urban gel control. Frequently compared to brand formulations like Premise (structural), Confidor (17.8% SL), and Maxforce gels.",
    safetyPrecautions: [
      "Wear nitrile gloves, goggles, and mask when mixing 30.5% SC or 17.8% SL concentrate.",
      "Keep away from borewells, drinking water sumps, and flowering bee-foraging plants.",
      "In gel form (2.15%), apply micro-dots strictly inside hinges and cracks away from food contact.",
    ],
    relatedServiceSlug: "termite-control",
    relatedCategorySlug: "termiticides",
    faqs: [
      {
        question: "How much Imidacloprid 30.5% SC is mixed in 1 liter of water for termites?",
        answer:
          "The standard structural dilution is 2.1 ml of Imidacloprid 30.5% SC per 1 liter of clean water (or roughly 21 ml per 10 liters), applied per label instructions along foundation trenches or 12mm perimeter drill holes.",
      },
      {
        question: "Is Imidacloprid odourless for indoor home use?",
        answer:
          "Yes. Imidacloprid 30.5% SC is a water-based suspension concentrate with minimal odour, making it ideal for occupied apartments, villas, offices, and hospitals.",
      },
    ],
  },
  {
    slug: "fipronil-termiticide-and-cockroach-gel",
    name: "Fipronil (2.92% EC, 5% SC, 0.05% Gel & 0.3% GR)",
    chemicalClass: "Phenylpyrazole (Non-Repellent Broad-Spectrum)",
    pesticideType: "Termiticide, Cockroach Gel, Ant Bait & Granule",
    scale: "Dual Home & Commercial",
    commonFormulations:
      "2.92% EC (Structural Termites) • 5% SC (Agro/Urban) • 0.05% w/w Cockroach Gel • 0.3% GR Granules • 40%+40% WG",
    targetPests: [
      "Subterranean Termites",
      "German Cockroaches",
      "American Cockroaches",
      "Carpenter Ants",
      "Fire Ants",
      "Rice Stem Borer & Thrips (5% SC / 0.3% GR)",
    ],
    whoClass: "WHO Class II (Concentrate); Ultra-Low Exposure in 0.05% Gel",
    metaTitle: "Fipronil (2.92% EC, 5% SC, 0.05% Gel & 0.3% GR) — Uses, Dosage & Buy | Krupa",
    metaDescription:
      "Everything about Fipronil pesticide: Fipronil 2.92% EC termiticide, Fipronil 5% SC, Fipronil 0.3% GR granules & Fipronil 0.05% cockroach gel. Mode of action, dosage & genuine supply.",
    keywords: [
      "fipronil",
      "fipronil insecticide",
      "Fipronil termiticide",
      "Fipronil 0.05 cockroach gel",
      "Fipronil 2.92 EC",
      "Fipronil 5 SC",
      "Fipronil 0.3 GR",
      "Termidor active ingredient",
      "Regent insecticide active",
      "best cockroach gel pesticide",
      "domino effect cockroach killer",
    ],
    overview:
      "Fipronil is one of the most searched and effective broad-spectrum non-repellent insecticides worldwide—powering Termidor-class structural termite barriers, professional 0.05% kitchen cockroach gels, 5% SC broad-spectrum sprays, and 0.3% GR granules for paddy, sugarcane, and soil pests across Andhra Pradesh, Telangana, India, and the USA.",
    howItWorks:
      "Blocks GABA-gated chloride channels and glutamate-gated chloride channels in insects, causing hyperexcitation at minute concentrations with negligible affinity for mammalian receptors. Its delayed knockdown enables cockroaches, ants, and termites to carry lethal traces back into hidden nests.",
    dilutionAndUse:
      "Fipronil 2.92% EC is diluted at label rate for structural soil and timber barrier protection; Fipronil 5% SC is typically applied at 1.5–2 ml/L for targeted pest protocols; Fipronil 0.05% gel is ready-to-use in syringe applicators (0.1g micro-dots per hinge/crevice).",
    globalAndIndiaContext:
      "Among the top searched pesticide molecules globally for structural termites, carpenter ants, garden lawns, agricultural stem-borers, and commercial kitchen German cockroaches.",
    safetyPrecautions: [
      "Do not spray liquid pyrethroids over freshly applied Fipronil cockroach gel dots.",
      "Prevent runoff into fish ponds, aquaculture tanks, or aquatic drains—Fipronil is toxic to aquatic organisms.",
      "Always verify CIB&RC / EPA batch authenticity before purchase.",
    ],
    relatedServiceSlug: "cockroach-control",
    relatedCategorySlug: "cockroach-gel-baits",
    faqs: [
      {
        question: "What are the different formulations of Fipronil available?",
        answer:
          "Fipronil is supplied in multiple purpose-built formulations: 2.92% EC for structural anti-termite soil treatment, 0.05% syringe gel for kitchen cockroaches, 5% SC suspension concentrate, and 0.3% GR granules for turf/soil pests.",
      },
      {
        question: "Why is Fipronil gel preferred over sprays for restaurant kitchens?",
        answer:
          "Fipronil 0.05% gel emits zero solvent fumes, requires no cabinet emptying, and triggers secondary domino poisoning when roaches return to harbourages and groom one another.",
      },
    ],
  },
  {
    slug: "bifenthrin-pre-construction-termite-chemical",
    name: "Bifenthrin 2.5% EC & 10% EC",
    chemicalClass: "Synthetic Pyrethroid (Type I)",
    pesticideType: "Pre-Construction Soil Termiticide & Perimeter Insecticide",
    scale: "Dual Home & Commercial",
    commonFormulations: "2.5% EC (Public Health / Anti-Termite) • 10% EC (Agro / Broad Mite & Borer)",
    targetPests: ["Subterranean Termites", "Ants", "Spiders", "Scorpions", "Lawn & Soil Pests"],
    whoClass: "WHO Class II (Low Soil Mobility / Non-Leaching)",
    metaTitle: "Bifenthrin 2.5% EC & 10% EC Termiticide — Pre-Construction Treatment Guide | Krupa",
    metaDescription:
      "Genuine Bifenthrin 2.5% EC for IS 6313 pre-construction anti-termite soil treatment, perimeter barrier spraying & lawn pest control. Dilution, safety & supply.",
    keywords: [
      "Bifenthrin 2.5 EC",
      "Bifenthrin 10 EC",
      "Bifenthrin termiticide",
      "Talstar active ingredient",
      "pre construction termite chemical",
      "best perimeter insecticide",
      "lawn insect control pesticide",
    ],
    overview:
      "Bifenthrin is a hydrophobic, photostable pyrethroid widely used worldwide (including Talstar-class barriers in North America and IS 6313 pre-construction treatments in India) because it binds tightly to soil organic matter and resists rainwater leaching.",
    howItWorks:
      "Acts on insect sodium channels by contact and ingestion, paralyzing foraging termites, ants, spiders, and crawling pests along treated foundation soil and exterior building perimeters.",
    dilutionAndUse:
      "Commonly diluted per registered label (e.g., 20 ml per liter for 2.5% EC structural soil emulsion) and applied uniformly across foundation trenches, backfill soil, and plinth masonry joints prior to flooring.",
    globalAndIndiaContext:
      "Essential in both Indian real-estate builder specifications (IS 6313) and global residential perimeter/turf pest control.",
    safetyPrecautions: [
      "Highly toxic to fish and aquatic invertebrates—avoid spraying near water bodies.",
      "Keep children and pets indoors until outdoor perimeter sprays dry completely.",
    ],
    relatedServiceSlug: "termite-control",
    relatedCategorySlug: "termiticides",
    faqs: [
      {
        question: "Why do builders prefer Bifenthrin 2.5% EC for large open construction plots?",
        answer:
          "Bifenthrin binds strongly to clay and sand soils without washing away easily during monsoon rains, offering economical long-term soil barrier coverage under slabs.",
      },
    ],
  },
  {
    slug: "bromadiolone-rat-killer-wax-block",
    name: "Bromadiolone 0.005% Wax Cake & Bait",
    chemicalClass: "Second-Generation Anticoagulant Rodenticide (SGAR)",
    pesticideType: "Rodenticide (Single-Feed Rat & Mouse Control)",
    scale: "Dual Home & Commercial",
    commonFormulations: "0.005% RB (Ready-to-Use Wax Block / Cake) • 0.25% CB Concentrate",
    targetPests: ["Norway Rats", "Roof Rats", "House Mice", "Field Bandicoots"],
    whoClass: "WHO Class Ia Active (Formulated at ultra-low 0.005% with Bitrex bittering safety)",
    metaTitle: "Bromadiolone 0.005% Rat & Rodenticide Wax Block — Safe Baiting Guide | Krupa",
    metaDescription:
      "How to use Bromadiolone 0.005% wax cakes safely inside locked tamper-proof rodent bait stations for warehouses, apartments & farms. Antidote & FSSAI compliance.",
    keywords: [
      "Bromadiolone 0.005 wax block",
      "rat killer cake pesticide",
      "single feed rodenticide",
      "warehouse rat control chemical",
      "tamper proof rat bait station",
      "rodenticide Vitamin K1 antidote",
    ],
    overview:
      "Bromadiolone 0.005% ready-to-use wax blocks are the commercial and residential industry standard for controlling Norway rats, roof rats, and bandicoots without causing immediate bait shyness.",
    howItWorks:
      "Inhibits Vitamin K1 epoxide reductase, disrupting clotting-factor synthesis so rodents succumb 3–6 days after a single feeding—preventing colony members from associating the bait with danger.",
    dilutionAndUse:
      "Ready-to-use (never dilute). Secure 1–2 wax blocks on metal rods inside locked, keyed tamper-proof perimeter bait stations spaced every 15–30 feet around building exteriors.",
    globalAndIndiaContext:
      "Used globally in commercial food-plant perimeter defense (FSSAI, HACCP, FDA/EPA compliant exterior stations) and municipal rodent control.",
    safetyPrecautions: [
      "NEVER place loose wax cakes on open kitchen floors accessible to children, dogs, or cats.",
      "Always anchor inside keyed tamper-resistant bait boxes.",
      "Vitamin K1 (Phytomenadione) is the standard clinical antidote—retain MSDS on site.",
    ],
    relatedServiceSlug: "rodent-control",
    relatedCategorySlug: "rodenticides",
    faqs: [
      {
        question: "Why use wax blocks instead of loose grain rat poison?",
        answer:
          "Weatherproof paraffin wax blocks stay fresh in humid outdoor drains and locked perimeter stations, cannot easily be scattered by wind, and fit securely onto station rods.",
      },
    ],
  },
  {
    slug: "bti-bacillus-thuringiensis-israelensis-larvicide",
    name: "Bacillus thuringiensis israelensis (Bti)",
    chemicalClass: "Biological / Microbial Larvicide",
    pesticideType: "Eco-Safe Bio-Larvicide (Mosquito & Blackfly Control)",
    scale: "Dual Home & Commercial",
    commonFormulations: "Bti WP • Bti 12 AS Liquid • Granules / Mosquito Dunks",
    targetPests: ["Aedes aegypti (Dengue) Larvae", "Anopheles (Malaria) Larvae", "Culex Larvae", "Fungus Gnats"],
    whoClass: "WHO Class U (Unlikely to Present Acute Hazard — Organic Gold Standard)",
    metaTitle: "Bti Mosquito Larvicide (Bacillus thuringiensis israelensis) — Eco Guide | Krupa",
    metaDescription:
      "Safe biological mosquito larvicide Bti kills Dengue & Malaria larvae in ponds, fountains, drains & water tanks without harming fish, pets, birds or humans.",
    keywords: [
      "Bti mosquito larvicide",
      "Bacillus thuringiensis israelensis",
      "mosquito dunks active ingredient",
      "organic mosquito control",
      "fish safe mosquito larvicide",
      "dengue larvae killer",
    ],
    overview:
      "Bacillus thuringiensis israelensis (Bti) is the world's premier biological mosquito larvicide—famous globally in municipal public health and eco-safe home 'mosquito dunks' for killing larvae selectively in standing water.",
    howItWorks:
      "Produces natural protein crystal toxins activated strictly by the alkaline digestive tract of mosquito and blackfly larvae, halting feeding within hours and preventing pupation into biting adults.",
    dilutionAndUse:
      "Applied to stagnant sumps, decorative lily ponds, birdbaths, rooftop rainwater barrels, and storm drains every 7–14 days or per product granule dosing chart.",
    globalAndIndiaContext:
      "Recommended by WHO, US EPA, NVBDCP India, and organic landscaping guidelines worldwide.",
    safetyPrecautions: [
      "Non-toxic to fish, frogs, birds, pets, and honeybees.",
      "Store in cool dry shade to preserve live microbial spore potency.",
    ],
    relatedServiceSlug: "mosquito-control",
    relatedCategorySlug: "mosquito-larvicides-adulticides",
    faqs: [
      {
        question: "Does Bti kill adult flying mosquitoes?",
        answer:
          "No—Bti targets only aquatic mosquito larvae (wrigglers). For immediate knockdown of flying adults, pair Bti source control with Cold ULV or dusk thermal fogging.",
      },
    ],
  },
  {
    slug: "temephos-50-ec-mosquito-larvicide",
    name: "Temephos 50% EC",
    chemicalClass: "Organophosphate Public-Health Larvicide",
    pesticideType: "Municipal & Drain Mosquito Larvicide",
    scale: "Commercial / Wholesale",
    commonFormulations: "50% EC (Emulsifiable Concentrate) • 1% SG Granules",
    targetPests: ["Drain Mosquito Larvae", "Aedes", "Culex", "Anopheles Breeding Sites"],
    whoClass: "WHO Class U / III (WHO-Evaluated for Non-Potable Vector Breeding Water)",
    metaTitle: "Temephos 50% EC Mosquito Larvicide — Dilution & Vector Control | Krupa",
    metaDescription:
      "WHO-evaluated Temephos 50% EC public-health larvicide for apartments, construction pits & storm drains. Standard 1 ppm dilution & dengue prevention guide.",
    keywords: [
      "Temephos 50 EC",
      "Temephos 1 SG",
      "Temephos larvicide dosage",
      "Abate larvicide active ingredient",
      "mosquito breeding drain chemical",
      "apartment mosquito larvae control",
    ],
    overview:
      "Temephos 50% EC is a cost-effective, long-standing public-health larvicide (Abate-class) deployed by municipalities, gated communities, and construction sites to stop mosquitoes breeding in stagnant drains and curing pits.",
    howItWorks:
      "Inhibits cholinesterase in aquatic mosquito larvae at extremely low ~1 ppm water concentrations, eliminating larvae before they emerge as dengue or chikungunya vectors.",
    dilutionAndUse:
      "Typical public-health drain spray mixes ~2 ml of Temephos 50% EC per 10 liters of water, sprayed over 100 sq.m of stagnant non-potable water surface every 7–10 days.",
    globalAndIndiaContext:
      "Core pillar of WHO-WHOPES and Indian National Vector Borne Disease Control Programme (NVBDCP) guidelines.",
    safetyPrecautions: [
      "Restrict to non-potable drains, curing tanks, and stagnant puddles—avoid fish ponds (use Bti where fish live).",
      "Wear chemical gloves and mask while handling 50% EC concentrate.",
    ],
    relatedServiceSlug: "mosquito-control",
    relatedCategorySlug: "mosquito-larvicides-adulticides",
    faqs: [
      {
        question: "Can Temephos 50% EC be used in construction water curing pits?",
        answer:
          "Yes, construction basement water and curing sumps are major Aedes dengue breeding zones and are routinely treated with Temephos or Bti.",
      },
    ],
  },
  {
    slug: "deltamethrin-and-cyphenothrin-fogging",
    name: "Deltamethrin & Cyphenothrin (ULV / Residual)",
    chemicalClass: "Type II Synthetic Pyrethroids",
    pesticideType: "Adulticide Space Spray, ULV Fogging & Crawling Barrier",
    scale: "Dual Home & Commercial",
    commonFormulations:
      "Deltamethrin 2.5% Flow / 1.25% ULV / 11% EC • Cyphenothrin 5% EC",
    targetPests: ["Adult Mosquitoes", "House Flies", "Bed Bugs", "Cockroaches", "Ants & Silverfish"],
    whoClass: "WHO Class II / III (Photostable Public-Health Pyrethroids)",
    metaTitle: "Deltamethrin 2.5% Flow, 1.25% ULV & Cyphenothrin 5% EC Fogging | Krupa",
    metaDescription:
      "Public-health Deltamethrin (K-Othrine class) & Cyphenothrin 5% EC formulations for mosquito Cold ULV fogging, thermal fogging & crawling insect barrier sprays.",
    keywords: [
      "Deltamethrin 2.5 flow",
      "Deltamethrin 1.25 ULV",
      "Cyphenothrin 5 EC mosquito fogging",
      "K-Othrine active ingredient",
      "mosquito fogging chemical India",
      "best indoor residual spray",
    ],
    overview:
      "Deltamethrin and Cyphenothrin are cornerstone pyrethroids for rapid adult mosquito knockdown via Cold ULV or thermal fogging as well as long-residual wall/skirting barriers against crawling pests.",
    howItWorks:
      "Prolongs opening of voltage-gated sodium channels in insect nerve membranes, triggering rapid 'flushing' and knockdown of resting mosquitoes, flies, and cockroaches.",
    dilutionAndUse:
      "Deltamethrin 2.5% Flow is diluted in water (10–20 ml/L per label) for indoor wall/skirting barriers; Cyphenothrin 5% EC or Deltamethrin 1.25% ULV is calibrated for thermal or water-based Cold ULV foggers.",
    globalAndIndiaContext:
      "Approved under WHO-WHOPES and CIB&RC India for municipal, hospitality, and residential public-health vector control.",
    safetyPrecautions: [
      "Cover aquariums, fish tanks, and exposed food prior to ULV or thermal space fogging.",
      "Prefer water-based Cold ULV indoors to avoid diesel smoke residue.",
    ],
    relatedServiceSlug: "mosquito-control",
    relatedCategorySlug: "mosquito-larvicides-adulticides",
    faqs: [
      {
        question: "Why use water-based Cold ULV instead of diesel thermal fogging indoors?",
        answer:
          "Water-based Cold ULV produces ultra-fine 10–30 micron droplets that knock down mosquitoes inside corridors and bedrooms without oily diesel soot or lingering kerosene odour.",
      },
    ],
  },
  {
    slug: "azadirachtin-neem-oil-bio-pesticide",
    name: "Azadirachtin (Neem Oil Bio-Pesticide)",
    chemicalClass: "Botanical Limnoid / Insect Growth Regulator (IGR)",
    pesticideType: "Organic Botanical Bio-Insecticide & Antifeedant",
    scale: "Small Pack / Home Use",
    commonFormulations: "300 ppm • 1500 ppm • 3000 ppm • 10,000 ppm EC (Cold-Pressed Neem)",
    targetPests: ["Aphids", "Whiteflies", "Mealybugs", "Thrips", "Caterpillars", "Spider Mites"],
    whoClass: "Organic / OMRI-Compatible Botanical (Minimal Mammalian Toxicity)",
    metaTitle: "Azadirachtin Neem Oil Bio-Pesticide (1500–10000 ppm) — Organic Guide | Krupa",
    metaDescription:
      "Organic pest control with Azadirachtin neem bio-pesticide for terrace gardens, nurseries, crops & eco-safe homes. Mode of action, dilution & bee-safe spraying.",
    keywords: [
      "Azadirachtin neem oil pesticide",
      "organic bio pesticide India USA",
      "neem pesticide 1500 ppm dosage",
      "neem pesticide 10000 ppm",
      "garden pest control chemical",
      "mealybug aphid whitefly organic spray",
    ],
    overview:
      "Azadirachtin—extracted from Azadirachta indica (Neem) seeds—is the world's flagship botanical bio-pesticide for terrace gardens, organic farms, greenhouses, and eco-conscious landscapes.",
    howItWorks:
      "Mimics insect molting hormone (ecdysone), blocking larval molting while acting as a potent antifeedant and egg-laying deterrent against sap-sucking and chewing plant pests.",
    dilutionAndUse:
      "Dilute 3–5 ml of 1500 ppm Azadirachtin per liter of water and spray thorough underside-leaf coverage at dawn or dusk (outside bee foraging hours).",
    globalAndIndiaContext:
      "Certified for organic agriculture worldwide (OMRI / NPOP India) and widely searched by home gardeners and agronomists globally.",
    safetyPrecautions: [
      "Spray in early morning or late evening to avoid leaf sunburn and protect pollinating bees.",
      "Do not mix with strongly alkaline Bordeaux/lime solutions.",
    ],
    relatedServiceSlug: "general-disinfection",
    relatedCategorySlug: "bio-organic-pesticides",
    faqs: [
      {
        question: "Why does pure neem oil sometimes need an emulsifier?",
        answer:
          "Oil and water separate unless formulated as an Emulsifiable Concentrate (EC) or mixed with a mild surfactant so droplets coat leaf undersides evenly.",
      },
    ],
  },
  {
    slug: "indoxacarb-cockroach-and-ant-gel",
    name: "Indoxacarb 0.6% Gel Bait & 14.5% SC",
    chemicalClass: "Oxadiazine Bio-Activated Insecticide",
    pesticideType: "Resistance-Rotation Cockroach & Ant Gel",
    scale: "Small Pack / Home Use",
    commonFormulations: "0.6% w/w Syringe Gel Bait (Advion-class) • 14.5% SC / 15.8% EC",
    targetPests: ["Gel-Resistant German Cockroaches", "American Cockroaches", "Household Ants"],
    whoClass: "Low Mammalian Toxicity Bio-Activated Gel",
    metaTitle: "Indoxacarb 0.6% Cockroach & Ant Gel Bait — Resistance Rotation | Krupa",
    metaDescription:
      "How Indoxacarb 0.6% bio-activated gel eliminates gel-shy German cockroaches in restaurants and kitchens. Compare Advion-class chemistry with Fipronil.",
    keywords: [
      "Indoxacarb cockroach gel",
      "Indoxacarb 14.5 SC",
      "Advion active ingredient",
      "best gel for resistant German cockroaches",
      "commercial kitchen roach bait rotation",
    ],
    overview:
      "When commercial restaurant kitchens use the same Fipronil or Imidacloprid gel continuously for years, roaches can develop metabolic or behavioral bait aversion. Indoxacarb 0.6% provides an unrelated oxadiazine mode of action ideal for rotation.",
    howItWorks:
      "Indoxacarb is bio-activated inside the insect gut by esterase enzymes into its toxic DCJW metabolite, blocking insect sodium channels while minimizing risk to non-target species.",
    dilutionAndUse:
      "Ready-to-use syringe gel; place 0.1g micro-spots near warm kitchen hinges, dishwashers, and electrical junction boxes every 60–90 days during quarterly rotation.",
    globalAndIndiaContext:
      "Globally recognized as the active ingredient behind Advion-class professional kitchen gels.",
    safetyPrecautions: [
      "Place only in inaccessible cracks, crevices, and cabinet hinges.",
      "Never contaminate food utensils or spray aerosols over gel placements.",
    ],
    relatedServiceSlug: "cockroach-control",
    relatedCategorySlug: "cockroach-gel-baits",
    faqs: [
      {
        question: "What is gel bait rotation in commercial pest control?",
        answer:
          "Rotating active ingredients (e.g., Fipronil -> Imidacloprid -> Indoxacarb) every 3–6 months prevents German cockroach populations from developing resistance or bait shyness.",
      },
    ],
  },
  {
    slug: "diatomaceous-earth-food-grade-insecticide",
    name: "Food-Grade Diatomaceous Earth (Amorphous Silica)",
    chemicalClass: "Mineral Mechanical Desiccant",
    pesticideType: "Zero-Chemical Crawling Insect Dust",
    scale: "Small Pack / Home Use",
    commonFormulations: "100% Natural Amorphous Fossil Shell Flour",
    targetPests: ["Bed Bugs", "Ants", "Silverfish", "Fleas", "Carpet Beetles", "Stored Grain Weevils"],
    whoClass: "Physical Mode of Action (Zero Chemical Resistance)",
    metaTitle: "Food-Grade Diatomaceous Earth for Bed Bugs, Ants & Silverfish | Krupa",
    metaDescription:
      "How non-toxic Food-Grade Diatomaceous Earth kills crawling insects mechanically without chemical resistance—safe crack & void dusting guide.",
    keywords: [
      "diatomaceous earth bed bugs",
      "food grade diatomaceous earth insecticide",
      "natural ant silverfish killer",
      "chemical free crawling pest control",
    ],
    overview:
      "Food-grade Diatomaceous Earth (DE) consists of microscopic fossilized diatoms (amorphous silica) used in green IPM programs behind electrical switchboards, wall voids, and baseboards.",
    howItWorks:
      "Microscopic sharp edges absorb the protective waxy lipid layer of an insect's exoskeleton, causing fatal dehydration without neurotoxic chemicals—so pests cannot evolve genetic resistance.",
    dilutionAndUse:
      "Apply a light, barely visible dust film using a bulb duster inside dry wall cracks, electrical outlet voids (power off), and furniture crevices.",
    globalAndIndiaContext:
      "Popular worldwide in DIY & green hospitality bed bug, ant, and grain-storage management.",
    safetyPrecautions: [
      "Always use Food-Grade amorphous DE (never pool-filter crystalline DE).",
      "Wear a dust mask when puffing powder so fine silica dust is not inhaled.",
    ],
    relatedServiceSlug: "bed-bugs-treatment",
    relatedCategorySlug: "bio-organic-pesticides",
    faqs: [
      {
        question: "Why must Diatomaceous Earth stay dry to work?",
        answer:
          "Moisture clumps silica particles and prevents them from absorbing insect cuticular wax; apply only in dry cracks and voids.",
      },
    ],
  },
  {
    slug: "lambda-cyhalothrin-micro-encapsulated",
    name: "Lambda-Cyhalothrin (4.9% CS / 10% WP / 5% EC / 2.5% EC)",
    chemicalClass: "Micro-Encapsulated Type II Pyrethroid",
    pesticideType: "Long-Residual Crawling & Flying Insect Barrier",
    scale: "Dual Home & Commercial",
    commonFormulations: "4.9% Capsule Suspension (CS) • 10% WP • 5% EC • 2.5% EC",
    targetPests: ["Cockroaches", "Mosquitoes", "House Flies", "Ants", "Spiders", "Bed Bugs"],
    whoClass: "WHO-Evaluated Public Health Residual (Demand CS-class)",
    metaTitle: "Lambda-Cyhalothrin 4.9% CS, 10% WP & 5% EC Residual Insecticide | Krupa",
    metaDescription:
      "Technical guide to Lambda-Cyhalothrin Capsule Suspension (CS) & Wettable Powder (WP) for 90-day perimeter, drain & outdoor mosquito/crawling pest barriers.",
    keywords: [
      "Lambda Cyhalothrin 4.9 CS",
      "Lambda Cyhalothrin 10 WP",
      "Lambda Cyhalothrin 5 EC",
      "Demand CS active ingredient",
      "90 day residual pest spray",
      "outdoor spider ant barrier spray",
    ],
    overview:
      "Micro-encapsulated Lambda-Cyhalothrin (CS) traps active insecticide inside microscopic polymer capsules that release gradually—delivering up to 90 days of residual control even on porous brick, concrete, and exterior walls.",
    howItWorks:
      "Insects brushing across treated exterior perimeters, drains, or soffits pick up microscopic capsules on their tarsi, receiving sustained sodium-channel disruption.",
    dilutionAndUse:
      "Dilute strictly per registered public-health label (typically 10–20 ml per liter depending on concentration and target pest) for baseboards, drains, and external foundations.",
    globalAndIndiaContext:
      "Widely trusted globally (Demand CS-class) for exterior residential barriers and malaria/vector indoor residual spraying (IRS).",
    safetyPrecautions: [
      "Avoid skin contact; pyrethroids can cause temporary skin tingling (paresthesia) if spilled.",
      "Do not spray near fish tanks or aquatic drains.",
    ],
    relatedServiceSlug: "general-disinfection",
    relatedCategorySlug: "cockroach-gel-baits",
    faqs: [
      {
        question: "Why does Capsule Suspension (CS) last longer than Emulsifiable Concentrate (EC)?",
        answer:
          "EC sprays soak rapidly into porous cement and brick, whereas CS polymer micro-capsules sit cleanly on top of the surface and resist UV breakdown.",
      },
    ],
  },
  {
    slug: "thiamethoxam-and-azamethiphos-fly-baits",
    name: "Thiamethoxam / Azamethiphos Fly Baits + Muscalure",
    chemicalClass: "Pheromone-Attractant Fly Bait",
    pesticideType: "Commercial & Compound House Fly Control",
    scale: "Dual Home & Commercial",
    commonFormulations: "Granular Scatter Bait • Paint-On Water-Dispersible Bait (1% / 10% WG)",
    targetPests: ["House Flies (Musca domestica)", "Lesser House Flies", "Garbage Area Flies"],
    whoClass: "Targeted Bait Formulation (Minimal Non-Target Drift)",
    metaTitle: "House Fly Baits (Thiamethoxam, Azamethiphos & Muscalure) | Krupa",
    metaDescription:
      "Commercial house fly control pesticides using (Z)-9-tricosene (Muscalure) sex-pheromone baits for restaurants, farms, poultry & garbage zones.",
    keywords: [
      "house fly killer bait chemical",
      "Azamethiphos fly bait",
      "Thiamethoxam fly bait",
      "Muscalure fly attractant",
      "restaurant dairy house fly control",
    ],
    overview:
      "Spraying indoor dining areas for house flies is unsafe and temporary. Professional fly management lures flies away from food zones using Muscalure pheromone baits placed in exterior stations or painted on non-food pillars.",
    howItWorks:
      "Combines sugar and (Z)-9-tricosene (Muscalure) pheromone attractants with fast-acting ingestion insecticide so flies feed and drop within minutes near outdoor waste corridors.",
    dilutionAndUse:
      "Scatter dry granules inside elevated bait trays or mix paint-on formulation into paste applied to exterior sunny resting boards away from food contact.",
    globalAndIndiaContext:
      "Global standard for restaurants, sweet shops, dairy farms, poultry houses, and resort outdoor dining.",
    safetyPrecautions: [
      "Keep bait trays elevated out of reach of pets, livestock, and children.",
      "Pair with shatterproof UV-A glue-board traps inside kitchens.",
    ],
    relatedServiceSlug: "house-fly-control",
    relatedCategorySlug: "mosquito-larvicides-adulticides",
    faqs: [
      {
        question: "What is Muscalure in fly bait?",
        answer:
          "Muscalure ((Z)-9-tricosene) is a synthetic house-fly aggregation pheromone that draws both male and female flies selectively to the bait station.",
      },
    ],
  },
  // --- NEW 22 MOLECULES & PRODUCTS (SMALL HOME CHEMICALS TO LARGE COMMERCIAL & HARDWARE) ---
  {
    slug: "chlorantraniliprole-termiticide-and-borer-control",
    name: "Chlorantraniliprole (Altriset / 18.5% SC / 0.4% GR)",
    chemicalClass: "Anthranilic Diamide (Ryanodine Receptor Modulator)",
    pesticideType: "Ultra-Low Toxicity Termiticide & Caterpillar Control",
    scale: "Dual Home & Commercial",
    commonFormulations: "18.5% SC • 0.4% GR Granules • Structural SC (Altriset-class)",
    targetPests: ["Subterranean Termites", "Stem Borers", "Fruit Borers", "Lawn Grubs"],
    whoClass: "WHO Class U (Unlikely to Present Acute Hazard — Green Termiticide Benchmark)",
    metaTitle: "Chlorantraniliprole (18.5% SC, 0.4% GR & Termiticide) — Science & Supply | Krupa",
    metaDescription:
      "Explore Chlorantraniliprole (Coragen / Altriset active): ultra-low mammalian toxicity termiticide and borer pesticide with immediate mandible paralysis.",
    keywords: [
      "Chlorantraniliprole",
      "Chlorantraniliprole 18.5 SC",
      "Altriset termiticide",
      "Coragen active ingredient",
      "low toxicity termiticide",
      "eco safe anti termite chemical",
    ],
    overview:
      "Chlorantraniliprole represents the next generation of green-chemistry pest control. In structural termiticide formulations (Altriset-class) and 18.5% SC / 0.4% GR concentrates, it paralyzes insect muscles rapidly while exhibiting remarkably low toxicity to mammals, birds, and fish.",
    howItWorks:
      "Activates insect ryanodine receptors (RyRs), releasing internal calcium stores until insect mouthparts paralyze within hours—stopping termite wood feeding immediately even before colony death.",
    dilutionAndUse:
      "Dilute strictly per registered crop/structural label (typically 0.3–0.4 ml/L for 18.5% SC foliage/borer sprays, or structural termiticide trenching ratios).",
    globalAndIndiaContext:
      "Awarded green-chemistry distinctions globally and approved by the US EPA and CIB&RC India.",
    safetyPrecautions: [
      "Shake suspension concentrate well before measuring.",
      "Follow label pre-harvest intervals if used on garden vegetables.",
    ],
    relatedServiceSlug: "termite-control",
    relatedCategorySlug: "termiticides",
    faqs: [
      {
        question: "Why is Chlorantraniliprole valued around schools and hospitals?",
        answer:
          "Because its target selectivity on insect ryanodine receptors offers an exceptionally wide safety margin for humans and mammals.",
      },
    ],
  },
  {
    slug: "boric-acid-cockroach-ant-powder",
    name: "Boric Acid & Disodium Octaborate (DOT) Timber/Crack Dust",
    chemicalClass: "Inorganic Borate Mineral",
    pesticideType: "Small Home & Timber Preservation Powder",
    scale: "Small Pack / Home Use",
    commonFormulations: "99% Technical Boric Acid Powder • DOT Wood Preservative • Borate Roach Bait",
    targetPests: ["Cockroaches", "Silverfish", "Sugar Ants", "Drywood Termites", "Wood-Boring Beetles"],
    whoClass: "Low Odor Mineral Residual (Long-Term Dry Void Protection)",
    metaTitle: "Boric Acid & Borate (DOT) for Cockroaches, Silverfish & Wood Borers | Krupa",
    metaDescription:
      "Affordable, long-lasting Boric Acid powder & Disodium Octaborate Tetrahydrate (DOT) for crack dusting, silverfish, ants, and wood-borer timber prevention.",
    keywords: [
      "boric acid cockroach powder",
      "boric acid pesticide",
      "borate wood preservative DOT",
      "silverfish ant killer powder",
      "low cost home pesticide",
    ],
    overview:
      "Boric acid and Disodium Octaborate Tetrahydrate (DOT) are timeless, affordable mineral pest-control essentials. When puffed lightly behind kitchen kickboards or brushed into raw unfinished wood, borates remain active indefinitely as long as kept dry.",
    howItWorks:
      "Acts as both a stomach poison (disrupting insect energy metabolism after grooming) and an abrasive cuticular dust that never loses potency over time in dry wall voids.",
    dilutionAndUse:
      "Dust an ultra-thin almost invisible layer using a hand duster under appliances and plumbing cutouts—never dump thick white piles (insects walk around piles!).",
    globalAndIndiaContext:
      "Used globally in US/India green building construction (borate framing sprays) and everyday domestic ant/cockroach/silverfish IPM.",
    safetyPrecautions: [
      "Keep dry crack applications concealed away from children, pets, and exposed foodstuffs.",
      "Do not apply directly to bare soil around sensitive ornamental roots.",
    ],
    relatedServiceSlug: "cockroach-control",
    relatedCategorySlug: "bio-organic-pesticides",
    faqs: [
      {
        question: "Why do cockroaches avoid thick piles of boric acid?",
        answer:
          "Cockroaches detect and detour around visible mounds. Only a microscopic, barely visible dust film sticks to their legs cleanly for grooming ingestion.",
      },
    ],
  },
  {
    slug: "cypermethrin-and-alpha-cypermethrin-insecticide",
    name: "Cypermethrin & Alpha-Cypermethrin (10% EC / 25% EC / 5% WP)",
    chemicalClass: "Synthetic Pyrethroid (Broad-Spectrum Contact)",
    pesticideType: "Economical Perimeter, Drain & Public-Health Spray",
    scale: "Dual Home & Commercial",
    commonFormulations: "Cypermethrin 10% EC & 25% EC • Alpha-Cypermethrin 5% WP & 10% SC",
    targetPests: ["Cockroaches", "Mosquitoes", "House Flies", "Fleas", "Bed Bugs", "Chewing Pests"],
    whoClass: "WHO Class II (Public-Health IRS & Perimeter Residual)",
    metaTitle: "Cypermethrin 10%/25% EC & Alpha-Cypermethrin 5% WP — Uses & Dosage | Krupa",
    metaDescription:
      "Fast-knockdown Cypermethrin 10% EC / 25% EC and low-odour Alpha-Cypermethrin 5% WP / 10% SC for outdoor drains, compound walls, godowns & malaria vector spraying.",
    keywords: [
      "Cypermethrin 10 EC",
      "Cypermethrin 25 EC",
      "Alpha Cypermethrin 5 WP",
      "Alpha Cypermethrin 10 SC",
      "public health spray chemical",
      "drain cockroach perimeter pesticide",
    ],
    overview:
      "Cypermethrin and its purified isomer Alpha-Cypermethrin are workhorse pyrethroid insecticides used from small rural godowns to large municipal IRS (Indoor Residual Spraying) and compound drain barriers.",
    howItWorks:
      "Delivers rapid sodium-channel knockdown upon contact with sprayed exterior walls, garbage chutes, manhole covers, and compound perimeter greenery.",
    dilutionAndUse:
      "Typical public-health wall spray uses Alpha-Cypermethrin 5% WP or 10% SC diluted carefully per CIB&RC label (e.g., 10–20g WP per L or 1–2 ml SC per L) depending on surface porosity.",
    globalAndIndiaContext:
      "Recommended by WHO-WHOPES (Alpha-Cypermethrin 5% WP) and Indian NVBDCP vector programs.",
    safetyPrecautions: [
      "Alpha-Cypermethrin 5% WP / 10% SC has much lower odour than 25% EC solvents for indoor drains.",
      "Avoid aquatic runoff into streams or aquaculture tanks.",
    ],
    relatedServiceSlug: "mosquito-control",
    relatedCategorySlug: "cockroach-gel-baits",
    faqs: [
      {
        question: "What is the difference between Cypermethrin and Alpha-Cypermethrin?",
        answer:
          "Alpha-Cypermethrin isolates the most active insecticidal isomers, meaning it works at significantly lower application doses with less odour in WP/SC formulations.",
      },
    ],
  },
  {
    slug: "propoxur-20-ec-residual-insecticide",
    name: "Propoxur 20% EC (Carbamate Residual Spray)",
    chemicalClass: "Carbamate Insecticide (Cholinesterase Inhibitor)",
    pesticideType: "Fast-Flushing Crack, Bed Bug & Cockroach Residual",
    scale: "Dual Home & Commercial",
    commonFormulations: "20% EC (Public Health) • Ready-to-Use Crack Aerosols (Baygon-class)",
    targetPests: ["German & American Cockroaches", "Bed Bugs", "Crickets", "Fleas", "Wasps"],
    whoClass: "WHO Class II (Professional Crack-and-Crevice Flush & Knockdown)",
    metaTitle: "Propoxur 20% EC Residual Insecticide — Bed Bugs & Flushing Guide | Krupa",
    metaDescription:
      "Propoxur 20% EC carbamate public-health insecticide for rapid flushing and knockdown of pyrethroid-resistant bed bugs and cockroaches in cracks and drains.",
    keywords: [
      "Propoxur 20 EC",
      "Baygon active ingredient",
      "carbamate cockroach chemical",
      "bed bug pyrethroid resistance spray",
      "crack and crevice flushing spray",
    ],
    overview:
      "Propoxur 20% EC belongs to the carbamate chemical family—making it an important non-pyrethroid tool when cockroaches or bed bugs in old buildings have developed pyrethroid resistance.",
    howItWorks:
      "Reversibly inhibits acetylcholinesterase at insect nerve synapses, triggering immediate 'flushing' out of deep wooden cracks followed by rapid knockdown.",
    dilutionAndUse:
      "Dilute 25 ml of Propoxur 20% EC in 1 liter of water (0.5%–1% finished spray per label) and apply strictly to targeted harbourage cracks, drains, and wooden crevices—never broadcast over mattresses.",
    globalAndIndiaContext:
      "Long-established CIB&RC public-health formulation; part of structured resistance-management rotation.",
    safetyPrecautions: [
      "Ventilate treated rooms thoroughly for 2–3 hours before re-entry.",
      "Do not spray over bedding pillows, children's toys, or food-prep surfaces.",
    ],
    relatedServiceSlug: "bed-bugs-treatment",
    relatedCategorySlug: "cockroach-gel-baits",
    faqs: [
      {
        question: "Why use Propoxur if modern odourless gels exist?",
        answer:
          "In heavy drainage manholes, exterior cracks, or pyrethroid-resistant bed bug wooden joints where gels aren't consumed, Propoxur 20% EC breaks resistance cycles.",
      },
    ],
  },
  {
    slug: "malathion-public-health-fogging-spray",
    name: "Malathion (50% EC & 96% Technical ULV)",
    chemicalClass: "Organophosphate Public-Health Adulticide",
    pesticideType: "Municipal Outdoor Mosquito Fogging & Warehouse Hygiene",
    scale: "Commercial / Wholesale",
    commonFormulations: "50% EC (Empty Godown & Surface Spray) • 96% Technical ULV (Outdoor Vector Fog)",
    targetPests: ["Adult Mosquitoes", "Stored-Grain Beetles (Empty Godowns)", "Ticks & Mites"],
    whoClass: "WHO-Evaluated Outdoor Vector Control Standard",
    metaTitle: "Malathion 50% EC & Technical ULV — Public Health & Godown Uses | Krupa",
    metaDescription:
      "Genuine Malathion 50% EC and public-health specifications for municipal outdoor mosquito ULV drives, agro godown disinfection, and veterinary perimeter dips.",
    keywords: [
      "Malathion 50 EC",
      "Malathion technical mosquito fogging",
      "godown prophylactic spray chemical",
      "municipal dengue fogging chemical",
    ],
    overview:
      "Malathion is a classic broad-spectrum organophosphate still specified in municipal dengue/malaria emergency fogging rotation and prophylactic empty-warehouse wall treatments across India and the USA.",
    howItWorks:
      "Breaks down inside the insect into malaoxon, inhibiting acetylcholinesterase with comparatively rapid environmental degradation in sunlight and soil.",
    dilutionAndUse:
      "Empty warehouse wall prophylaxis typically uses Malathion 50% EC at 1:100 water dilution (10 ml/L) onto structural surfaces prior to grain stacking.",
    globalAndIndiaContext:
      "Used by municipalities globally for outdoor truck-mounted ULV mosquito abatement when pyrethroid resistance emerges.",
    safetyPrecautions: [
      "Wear full respirator, apron, and nitrile gloves; store away from high heat to prevent odour/degradation.",
      "Never spray directly on stacked edible grains.",
    ],
    relatedServiceSlug: "mosquito-control",
    relatedCategorySlug: "mosquito-larvicides-adulticides",
    faqs: [
      {
        question: "Where is Malathion still preferred in professional pest control?",
        answer:
          "Mainly in outdoor municipal ULV rotation and empty food-grain godown surface sanitation prior to harvest arrival.",
      },
    ],
  },
  {
    slug: "diflubenzuron-insect-growth-regulator",
    name: "Diflubenzuron 25% WP (Chitin Synthesis Inhibitor IGR)",
    chemicalClass: "Benzoylurea Insect Growth Regulator (IGR)",
    pesticideType: "Mosquito & Fly Larvicide (Zero Resistance Rotation)",
    scale: "Commercial / Wholesale",
    commonFormulations: "25% Wettable Powder (WP) • 2% Granules",
    targetPests: ["Mosquito Larvae", "House Fly Maggots", "Midge & Drain Fly Larvae", "Mushroom Pests"],
    whoClass: "WHO-Recommended Larvicide with Very Low Mammalian Toxicity",
    metaTitle: "Diflubenzuron 25% WP IGR Larvicide — Mosquito & Fly Maggot Control | Krupa",
    metaDescription:
      "Diflubenzuron 25% WP Insect Growth Regulator stops mosquito larvae and dairy/poultry house-fly maggots from molting. WHO-approved public-health IGR.",
    keywords: [
      "Diflubenzuron 25 WP",
      "insect growth regulator mosquito",
      "fly maggot killer chemical poultry dairy",
      "chitin synthesis inhibitor IGR",
    ],
    overview:
      "Instead of attacking the nervous system, Diflubenzuron stops immature mosquito larvae and house-fly maggots from building a new exoskeleton (chitin) during their next molt—making it invaluable for dairy farms, poultry sheds, compost yards, and stormwater drains.",
    howItWorks:
      "Blocks chitin synthase during larval ecdysis (molting), causing larvae and pupae to fail development without harming adult beneficial predators or mammals.",
    dilutionAndUse:
      "Applied per label surface-area rate over polluted wastewater drains, manure pits, or breeding pools every 14–21 days.",
    globalAndIndiaContext:
      "Approved by WHO-WHOPES and CIB&RC India for vector larviciding.",
    safetyPrecautions: [
      "Protect freshwater crustaceans (shrimp/crab hatcheries) from chitin-inhibitor drift.",
      "Store WP packets sealed in dry conditions.",
    ],
    relatedServiceSlug: "house-fly-control",
    relatedCategorySlug: "mosquito-larvicides-adulticides",
    faqs: [
      {
        question: "Why use an IGR like Diflubenzuron on poultry or dairy farms?",
        answer:
          "Spraying adult flies only kills a fraction of the population; treating wet manure breeding spots with Diflubenzuron cuts off 90%+ of emerging maggots.",
      },
    ],
  },
  {
    slug: "pyriproxyfen-igr-mosquito-larvicide",
    name: "Pyriproxyfen (0.5% GR / 10% EC) Juvenile Hormone IGR",
    chemicalClass: "Pyridine Insect Growth Regulator",
    pesticideType: "Potent Container-Breeding Mosquito & Whitefly IGR",
    scale: "Dual Home & Commercial",
    commonFormulations: "0.5% GR (WHO Dengue Larvicide) • 10% EC • Dual Combos",
    targetPests: ["Aedes aegypti Dengue Pupae", "Cockroach Nymphs", "Fleas", "Whiteflies"],
    whoClass: "WHO-Evaluated Ultra-Low-Dose IGR (ppb Potency)",
    metaTitle: "Pyriproxyfen 0.5% GR & 10% EC IGR — Mosquito & Cockroach Growth Control | Krupa",
    metaDescription:
      "Pyriproxyfen Insect Growth Regulator sterilizes adult pests and blocks Aedes dengue mosquito emergence at parts-per-billion levels. Read science & uses.",
    keywords: [
      "Pyriproxyfen 0.5 GR",
      "Pyriproxyfen 10 EC",
      "Pyriproxyfen mosquito larvicide",
      "juvenile hormone IGR pest control",
      "cockroach birth control IGR",
    ],
    overview:
      "Pyriproxyfen is one of the most potent Insect Growth Regulators ever developed, active at parts-per-billion (ppb) concentrations in rainwater containers and capable of halting cockroach and flea egg hatching.",
    howItWorks:
      "Mimics natural insect juvenile hormone, preventing larvae/pupae from metamorphosing into fertile adults and inducing sterility in adult females exposed via autodissemination.",
    dilutionAndUse:
      "0.5% GR granules are dropped directly into stagnant breeding trays, cooler sumps, and storm drains (long residual 3–4+ weeks).",
    globalAndIndiaContext:
      "Recommended globally by WHO-WHOPES for potable/non-potable container vector defense and urban IPM.",
    safetyPrecautions: [
      "Measure small doses carefully—Pyriproxyfen works at micro-gram per liter levels.",
    ],
    relatedServiceSlug: "mosquito-control",
    relatedCategorySlug: "mosquito-larvicides-adulticides",
    faqs: [
      {
        question: "How long does Pyriproxyfen 0.5% GR prevent mosquito emergence?",
        answer:
          "A single slow-release granule treatment in sheltered container water typically blocks adult emergence for 3 to 6 weeks.",
      },
    ],
  },
  {
    slug: "permethrin-bed-bug-flea-tick-spray",
    name: "Permethrin (2% / 5% / 25% EC) Crawling & Fabric-Safe Pyrethroid",
    chemicalClass: "Type I Synthetic Pyrethroid",
    pesticideType: "Bed Bug, Flea, Tick & Mosquito Net Treatment",
    scale: "Small Pack / Home Use",
    commonFormulations: "2% Ready Dust / Lotion • 5% / 25% EC Perimeter & Bed-Net Treatment",
    targetPests: ["Bed Bugs", "Dog/Cat Fleas", "Yard Ticks", "Carpet Beetles", "Scabies / Lice (Pharma Grade)"],
    whoClass: "WHO-Recognized Type I Pyrethroid (Low Dermal Absorption in Mammals)",
    metaTitle: "Permethrin Pesticide Guide — Bed Bugs, Fleas, Ticks & Kennel Control | Krupa",
    metaDescription:
      "Technical guide to Permethrin insecticides for carpet-edge flea control, kennel tick management, wooden bed-frame crevices & vector-barrier nets.",
    keywords: [
      "Permethrin insecticide",
      "Permethrin bed bug spray",
      "Permethrin flea tick yard spray",
      "Permethrin mosquito net treatment",
    ],
    overview:
      "Permethrin is the world's most versatile Type I pyrethroid—trusted internationally for yard tick barriers, flea crack control, military clothing impregnation, and structural wooden bed-frame treatments.",
    howItWorks:
      "Causes rapid excitation of insect sodium channels on contact, delivering fast knockdown of fleas, ticks, and crawling insects without the skin-tingling heat of Type II cyano-pyrethroids.",
    dilutionAndUse:
      "Apply perimeter EC dilutions strictly to baseboards, wooden bed slats, cracks, and kennel floors; keep wet treated areas away from domestic cats.",
    globalAndIndiaContext:
      "Global household & vector-control staple; WHO-approved for long-lasting insecticidal mosquito nets (LLINs).",
    safetyPrecautions: [
      "CRITICAL VET WARNING: Concentrated Permethrin sprays are toxic to cats until completely dry—keep cats strictly isolated from wet treated surfaces.",
      "Also toxic to fish and aquarium life.",
    ],
    relatedServiceSlug: "bed-bugs-treatment",
    relatedCategorySlug: "cockroach-gel-baits",
    faqs: [
      {
        question: "Why must Permethrin sprays be kept away from cats?",
        answer:
          "Cats lack glucuronosyltransferase enzymes needed to metabolize concentrated pyrethroids safely. Dogs tolerate labeled perimeter rates once dry, but cats must be kept completely clear until surfaces dry.",
      },
    ],
  },
  {
    slug: "brodifacoum-commercial-single-feed-rodenticide",
    name: "Brodifacoum 0.005% Commercial Perimeter Bait",
    chemicalClass: "Second-Generation Anticoagulant Rodenticide (Potent SGAR)",
    pesticideType: "Industrial & Resistant-Rat Bait Station Chemical",
    scale: "Commercial / Wholesale",
    commonFormulations: "0.005% Wax Blocks / Pellets (Locked Commercial Stations Only)",
    targetPests: ["Warfarin-Resistant Norway Rats", "Roof Rats", "House Mice"],
    whoClass: "Restricted Commercial PCO Use — Tamper-Proof Locked Stations Only",
    metaTitle: "Brodifacoum 0.005% Commercial Rodenticide — Industrial IPM Protocol | Krupa",
    metaDescription:
      "When and how commercial pest controllers deploy Brodifacoum 0.005% wax blocks safely inside anchored perimeter bait stations for heavy warehouse infestations.",
    keywords: [
      "Brodifacoum 0.005",
      "Brodifacoum rat bait",
      "resistant rat poison commercial",
      "industrial warehouse rodent control",
    ],
    overview:
      "For heavy port-warehouse, cold-storage, or agro-godown rat populations showing partial tolerance to first-generation baits, Brodifacoum 0.005% offers reliable single-feed perimeter control when managed strictly by trained personnel.",
    howItWorks:
      "Blocks Vitamin K epoxide reductase at extremely small single-feed doses so even cautious Nibbling mice consume a lethal meal on visit one.",
    dilutionAndUse:
      "Always secure on steel rods inside bolted, keyed ABS tamper-proof exterior bait stations; monitor weekly and recover carcasses promptly.",
    globalAndIndiaContext:
      "Regulated globally (US EPA structural-only outdoor station rules) to prevent secondary poisoning of raptors and wildlife.",
    safetyPrecautions: [
      "Strictly avoid open residential scattering to prevent pet and owl/kite secondary exposure.",
      "Vitamin K1 clinical antidote protocol must accompany commercial MSDS records.",
    ],
    relatedServiceSlug: "rodent-control",
    relatedCategorySlug: "rodenticides",
    faqs: [
      {
        question: "Should homeowners use Brodifacoum indoors?",
        answer:
          "For homes, non-toxic glue boards/snap traps indoors paired with exterior locked Bromadiolone stations are safer and avoid rats dying inside hidden ceiling voids.",
      },
    ],
  },
  {
    slug: "zinc-phosphide-rodenticide-safety-guide",
    name: "Zinc Phosphide 80% / 2% RB (Acute Field Rodenticide Safety)",
    chemicalClass: "Inorganic Acute Phosphide Rodenticide",
    pesticideType: "Agricultural Burrow & Heavy Plague-Emergency Control",
    scale: "Commercial / Wholesale",
    commonFormulations: "2% Ready Bait / 80% Technical Powder (Strict Agronomic Protocol)",
    targetPests: ["Field Bandicoot Rats (Bandicota bengalensis)", "Agricultural Crop Burrow Rats"],
    whoClass: "WHO Class Ib (Highly Hazardous Acute Poison — No Specific Antidote; Strict Burrow Use Only)",
    metaTitle: "Zinc Phosphide Rodenticide — Safe Field Burrow & Compliance Guide | Krupa",
    metaDescription:
      "Technical safety and compliance guide for Zinc Phosphide rodenticide in open agricultural fields—why pre-baiting prevents shyness and why it must NEVER be used inside homes.",
    keywords: [
      "Zinc Phosphide rat poison",
      "field bandicoot rat control paddy",
      "acute rodenticide safety",
      "Zinc Phosphide 80 powder",
    ],
    overview:
      "Across rural Andhra Pradesh, Telangana paddy belts, and godown perimeters, Zinc Phosphide has historically been used against heavy field bandicoot (B. bengalensis) burrows. Because phosphine gas forms rapidly upon stomach acid contact, strict trained handling is mandatory.",
    howItWorks:
      "Reacts with gastric hydrochloric acid inside the rodent stomach to release toxic phosphine (PH3) gas within hours, requiring plain unpoisoned pre-baiting first so surviving rats do not develop permanent bait shyness.",
    dilutionAndUse:
      "Only placed deep inside active outdoor agricultural burrows after 2–3 days of unpoisoned grain pre-baiting, and plugged immediately with soil.",
    globalAndIndiaContext:
      "Subject to strict label and CIB&RC safety oversight; modern urban buildings use locked Bromadiolone stations and glue traps instead.",
    safetyPrecautions: [
      "NEVER place Zinc Phosphide inside occupied homes, kitchens, schools, or restaurants—phosphine fumes poison children and pets rapidly.",
      "Keep dry at all times; moisture releases flammable/toxic phosphine gas.",
    ],
    relatedServiceSlug: "rodent-control",
    relatedCategorySlug: "rodenticides",
    faqs: [
      {
        question: "Why should Zinc Phosphide NEVER be used inside residential kitchens?",
        answer:
          "Moisture from floors or mopping releases toxic phosphine gas, and there is no simple antidote like Vitamin K1. Use locked exterior anticoagulant stations or non-toxic traps for homes.",
      },
    ],
  },
  {
    slug: "aluminum-phosphide-warehouse-fumigation-protocol",
    name: "Aluminum Phosphide 56% (3g Tablet) — Licensed Warehouse Fumigation",
    chemicalClass: "Inorganic Metal Phosphide Fumigant",
    pesticideType: "Restricted Commercial Grain, Export Container & Silo Fumigant",
    scale: "Commercial / Wholesale",
    commonFormulations: "56% 3g Tablets / 10g Pouches (Strict Accredited License Only)",
    targetPests: ["Rice Weevil", "Khapra Beetle", "Lesser Grain Borer", "Godown Rodents (Burrow/Stack)"],
    whoClass: "Restricted CIB&RC / EPA Fumigant (Requires Licensed Fumigation Operator)",
    metaTitle: "Aluminum Phosphide 56% Fumigation — Grain Godown & Export Protocol | Krupa",
    metaDescription:
      "Licensed commercial warehouse & export container fumigation standards using Aluminum Phosphide 56% (ALP) under NSPM-22 / CIB&RC guidelines.",
    keywords: [
      "Aluminum Phosphide 56",
      "ALP tablet warehouse fumigation",
      "grain godown fumigation service AP",
      "rice mill stored grain pest control",
    ],
    overview:
      "Rice mills, chilly/turmeric cold storages, port containers in Vizag/Kakinada/Chennai, and Food Corporation grain godowns rely on gas-tight tarpaulin fumigation with Aluminum Phosphide (ALP) to achieve 100% egg-to-adult elimination of stored-grain insects.",
    howItWorks:
      "Tablets react slowly with atmospheric humidity to liberate phosphine (PH3) gas that penetrates deep inside sealed jute/PP grain bags and exits cleanly upon post-fumigation aeration without chemical residue.",
    dilutionAndUse:
      "Never sold casually for home use; calculated in grams per metric ton or cubic meter under gas-tight LDPE covers with phosphine gas monitors and 5–7 day exposure by accredited PCOs.",
    globalAndIndiaContext:
      "Regulated worldwide under ISPM / NSPM-22 / Directorate of Plant Protection, Quarantine & Storage (DPPQS) India.",
    safetyPrecautions: [
      "RESTRICTED ACCESS: Only accredited fumigation operators with SCBA/canister respirators and digital phosphine meters may execute ALP fumigation.",
      "Zero water contact allowed; store aluminum flasks cool and ventilated.",
    ],
    relatedServiceSlug: "commercial-pest-control",
    relatedCategorySlug: "rodenticides",
    faqs: [
      {
        question: "Can residents buy Aluminum Phosphide tablets for domestic bed bugs or ants?",
        answer:
          "Absolutely NOT. Phosphine gas generated indoors is lethal to humans and animals. Krupa uses safe steam + non-fumigant residual protocols for occupied residences.",
      },
    ],
  },
  {
    slug: "acetamiprid-and-thiamethoxam-ant-aphid-control",
    name: "Acetamiprid 20% SP & Thiamethoxam 25% WG",
    chemicalClass: "Systemic Neonicotinoids (Water-Soluble)",
    pesticideType: "Sucking-Pest, Nursery, Ant & Turf Insecticide",
    scale: "Small Pack / Home Use",
    commonFormulations: "Acetamiprid 20% SP • Thiamethoxam 25% WG & 30% FS",
    targetPests: ["Whiteflies", "Aphids", "Thrips", "Jassids", "Lawn Ants", "Mealybugs"],
    whoClass: "WHO Class II / III (Fast-Dissolving Clean SP & WG Packets)",
    metaTitle: "Acetamiprid 20% SP & Thiamethoxam 25% WG — Garden, Nursery & Ant Guide | Krupa",
    metaDescription:
      "Technical guide to clean water-soluble Acetamiprid 20% SP and Thiamethoxam 25% WG for aphids, whiteflies, thrips, nursery plants & outdoor landscape pests.",
    keywords: [
      "Acetamiprid 20 SP",
      "Thiamethoxam 25 WG",
      "whitefly aphid pesticide",
      "nursery plant sucking pest spray",
      "small pack water soluble pesticide",
    ],
    overview:
      "Compact 20g–100g pouches of Acetamiprid 20% SP and Thiamethoxam 25% WG dissolve cleanly in water with zero solvent smell, making them widely sought by nurseries, landscape gardeners, greenhouse growers, and agricultural farmers alike.",
    howItWorks:
      "Absorbed systemically through plant leaves and roots (translaminar movement), stopping sap-sucking whiteflies, aphids, and jassids feeding on protected foliage.",
    dilutionAndUse:
      "Typically 0.25g–0.5g per liter of water per registered crop label; always confirm target crop and avoid spraying open blossoms.",
    globalAndIndiaContext:
      "Registered internationally across vegetable, cotton, citrus, and ornamental nurseries.",
    safetyPrecautions: [
      "NEVER spray during active bee pollination hours when flowers are open.",
      "Rotate with Azadirachtin or Spinosad to prevent whitefly resistance.",
    ],
    relatedServiceSlug: "general-disinfection",
    relatedCategorySlug: "bio-organic-pesticides",
    faqs: [
      {
        question: "Why do Wettable Granules (WG) outperform dusty WP powders?",
        answer:
          "WG and SP granules are dust-free when poured into sprayers and dissolve uniformly without clogging fine hollow-cone nozzles.",
      },
    ],
  },
  {
    slug: "emamectin-benzoate-5-sg-caterpillar-thrips",
    name: "Emamectin Benzoate 5% SG (Soluble Granules)",
    chemicalClass: "Avermectin Semi-Synthetic Bio-Derivative",
    pesticideType: "Lepidopteran Caterpillar, Fruit Borer & Thrips Control",
    scale: "Small Pack / Home Use",
    commonFormulations: "5% SG (Soluble Granules) • 1.9% EC",
    targetPests: ["Pod Borers", "Fruit & Shoot Borers", "Diamondback Moth", "Thrips", "Leaf Folders"],
    whoClass: "Translaminar Low-Dose Avermectin Derivative",
    metaTitle: "Emamectin Benzoate 5% SG — Uses, Dosage & Small Pack Guide | Krupa",
    metaDescription:
      "How Emamectin Benzoate 5% SG protects kitchen gardens, nurseries, mango orchards & vegetable plots against caterpillars, borers and thrips at tiny 0.4g/L doses.",
    keywords: [
      "Emamectin Benzoate 5 SG",
      "caterpillar worm killer pesticide",
      "borer thrips chemical dosage",
      "small packet garden pesticide",
    ],
    overview:
      "Derived from soil-actinomycete fermentation (avermectin B1), Emamectin Benzoate 5% SG is one of the highest-volume small-pack insecticides across Indian nurseries, chilli/brinjal/mango belts, and kitchen gardens for rapid caterpillar stop-feeding.",
    howItWorks:
      "Enhances glutamate- and GABA-gated chloride ion flux in nerve cells; larvae stop feeding within hours of eating treated foliage and drop off within 2–4 days.",
    dilutionAndUse:
      "Standard agricultural/garden foliar dilution is very low (around 0.4g–0.5g per liter of water per registered label) sprayed evenly across growing shoots.",
    globalAndIndiaContext:
      "Trusted globally across Asia, Europe, and Americas for IPM caterpillar management with rapid photodegradation on leaf surfaces.",
    safetyPrecautions: [
      "Observe strict pre-harvest intervals (PHI) on edible fruits and leafy vegetables.",
      "Toxic to fish and bees while spray droplets remain wet—spray at dusk.",
    ],
    relatedServiceSlug: "general-disinfection",
    relatedCategorySlug: "bio-organic-pesticides",
    faqs: [
      {
        question: "How quickly do caterpillars stop chewing after Emamectin Benzoate spray?",
        answer:
          "Even though full mortality takes 2–3 days, chewing larvae become paralyzed and stop damaging buds and fruits within a few hours.",
      },
    ],
  },
  {
    slug: "spinosad-organic-spinosyn-insecticide",
    name: "Spinosad 45% SC / 2.5% SC (Organic Spinosyn Bio-Insecticide)",
    chemicalClass: "Natural Bacterial Fermentation (Saccharopolyspora spinosa)",
    pesticideType: "OMRI-Grade Organic Thrips, Fruit Fly & Caterpillar Spray",
    scale: "Dual Home & Commercial",
    commonFormulations: "45% SC • 2.5% SC • Protein-Bait Fruit Fly Formulation",
    targetPests: ["Thrips", "Leaf Miners", "Melon & Mango Fruit Flies", "Fire Ants", "Caterpillars"],
    whoClass: "Organic / OMRI-Compatible Microbial Fermentation Product",
    metaTitle: "Spinosad 45% SC Bio-Insecticide — Organic Fruit Fly, Thrips & Borer Control | Krupa",
    metaDescription:
      "Discover Spinosad 45% SC biological insecticide derived from natural soil microbes—effective organic control for thrips, mango fruit flies & borers.",
    keywords: [
      "Spinosad 45 SC",
      "Spinosad organic insecticide",
      "mango fruit fly organic spray",
      "thrips bio pesticide",
    ],
    overview:
      "Spinosad is derived from natural fermentation of the soil bacterium Saccharopolyspora spinosa—combining organic certification suitability with synthetic-grade knock-down performance against resistant thrips and mango/guava fruit flies.",
    howItWorks:
      "Hyper-excites nicotinic acetylcholine receptors and GABA pathways at a unique binding site unrelated to neonicotinoids or pyrethroids.",
    dilutionAndUse:
      "Extremely low dose (~0.3–0.4 ml per liter for 45% SC per crop label); applied at dawn/dusk with fine mist coverage.",
    globalAndIndiaContext:
      "Famous worldwide in organic gardening and export-residue-free horticulture across Chittoor, Krishna, and Vizag mango/vegetable belts.",
    safetyPrecautions: [
      "Spray in late evening when honeybees have returned to hives; dried residues show dramatically reduced bee risk.",
    ],
    relatedServiceSlug: "general-disinfection",
    relatedCategorySlug: "bio-organic-pesticides",
    faqs: [
      {
        question: "Why is Spinosad popular for export-grade fruits and vegetables?",
        answer:
          "It breaks down cleanly via sunlight and soil microbes while controlling thrips and fruit flies without leaving harsh synthetic residues.",
      },
    ],
  },
  {
    slug: "beauveria-bassiana-entomopathogenic-fungus",
    name: "Beauveria bassiana (Live Bio-Insecticide WP / Liquid)",
    chemicalClass: "Entomopathogenic Fungus (Microbial Bio-Pesticide)",
    pesticideType: "Zero-Residue Organic Fungi for Soil, Lawn & Foliage Pests",
    scale: "Dual Home & Commercial",
    commonFormulations: "1.15% WP (1x10^8 CFU/g) • Oil-Dispersion Liquid Bio-Insecticide",
    targetPests: ["Whiteflies", "Thrips", "Aphids", "White Grubs", "Beetles", "Soil Termites"],
    whoClass: "WHO Class U (Live Natural Fungus — Zero Chemical Toxicity)",
    metaTitle: "Beauveria bassiana Bio-Insecticide — Whiteflies, Grubs & Organic IPM | Krupa",
    metaDescription:
      "How live Beauveria bassiana fungal spores parasitize whiteflies, thrips, soil grubs & borers naturally without harming humans, birds or soil health.",
    keywords: [
      "Beauveria bassiana bio pesticide",
      "white muscardine fungus insecticide",
      "organic whitefly grub control",
      "biological pest control India",
    ],
    overview:
      "Beauveria bassiana is a naturally occurring soil fungus ('white muscardine disease' of insects) increasingly popular in green landscapes, greenhouses, nurseries, and biological termite-bait research.",
    howItWorks:
      "Microscopic fungal spores attach to the insect cuticle, germinate using chitinase enzymes, penetrate inside, and colonize the pest within 4–7 days under humid conditions.",
    dilutionAndUse:
      "Mix 5g WP per liter (or 3–5 ml liquid formulation per liter) and apply during cool overcast/evening hours when humidity supports spore germination.",
    globalAndIndiaContext:
      "CIB&RC-registered bio-pesticide widely promoted by NIPHM (National Institute of Plant Health Management) and organic farms worldwide.",
    safetyPrecautions: [
      "Do NOT mix in the same tank with chemical fungicides (Carbendazim, Mancozeb, Copper), as fungicides kill live Beauveria spores.",
      "Store cool below 25°C.",
    ],
    relatedServiceSlug: "general-disinfection",
    relatedCategorySlug: "bio-organic-pesticides",
    faqs: [
      {
        question: "Why should Beauveria bassiana be sprayed in the evening?",
        answer:
          "Direct midday UV sunlight dries out and inactivates live fungal spores; cool evening humidity maximizes spore attachment and pest infection.",
      },
    ],
  },
  {
    slug: "trichoderma-viride-and-pseudomonas-bio-fungicide",
    name: "Trichoderma viride & Pseudomonas fluorescens (Soil Bio-Fungicide)",
    chemicalClass: "Beneficial Antagonistic Microbes",
    pesticideType: "Nursery, Lawn & Terrace-Garden Root Rot Defense",
    scale: "Small Pack / Home Use",
    commonFormulations: "1.0% / 1.5% WP Carrier Powder • Liquid Consortium",
    targetPests: ["Root Rot (Pythium/Phytophthora)", "Fusarium Wilt", "Damping Off", "Blight"],
    whoClass: "NIPHM / Organic Gold Standard Soil Probiotic Bio-Fungicide",
    metaTitle: "Trichoderma viride & Pseudomonas fluorescens Bio-Fungicide Guide | Krupa",
    metaDescription:
      "Protect nursery saplings, lawns, vegetable pots & estates against root rot and wilt organically using Trichoderma viride and Pseudomonas fluorescens.",
    keywords: [
      "Trichoderma viride bio fungicide",
      "Pseudomonas fluorescens pesticide",
      "organic root rot treatment garden",
      "NIPHM bio pesticide guide",
    ],
    overview:
      "Trichoderma viride and Pseudomonas fluorescens are beneficial living soil microbes championed by India's NIPHM (whose emblem aligns with Krupa's training standards) to protect garden roots, lawns, and nurseries without harsh copper or chemical fungicides.",
    howItWorks:
      "Rapidly colonizes plant root zones (rhizosphere), outcompeting harmful Pythium, Rhizoctonia, and Fusarium fungi by releasing natural enzymes and antibiotics.",
    dilutionAndUse:
      "Mix 10g per kg of organic vermicompost or drench potted plants at 5g per liter water during planting or early monsoon.",
    globalAndIndiaContext:
      "Backbone of global organic horticulture and Indian state agricultural extension programs.",
    safetyPrecautions: [
      "Keep separated from chemical soil fumigants or copper oxychloride drenches by at least 10 days.",
    ],
    relatedServiceSlug: "general-disinfection",
    relatedCategorySlug: "bio-organic-pesticides",
    faqs: [
      {
        question: "How do I boost Trichoderma survival in my garden soil?",
        answer:
          "Enrich Trichoderma viride in moist decomposed farmyard manure or vermicompost under shade for 5–7 days before spreading around plant roots.",
      },
    ],
  },
  {
    slug: "natural-pyrethrum-extract-space-spray",
    name: "Natural Pyrethrum Extract (0.2% / 2% Chrysanthemum Botanical)",
    chemicalClass: "Botanical Pyrethrin (Chrysanthemum cinerariifolium)",
    pesticideType: "Zero-Residual Food-Safe Space & Fogging Spray",
    scale: "Dual Home & Commercial",
    commonFormulations: "0.2% Ready-to-Use Space Spray • 2% Pyrethrum + PBO Synergist",
    targetPests: ["House Flies", "Mosquitoes", "Warehouse Moths", "Fruit Flies", "Wasps"],
    whoClass: "Rapidly Biodegradable Food-Plant & Hospitality Approved Botanical",
    metaTitle: "Natural Pyrethrum Extract Botanical Spray — Food Plants & Hotels | Krupa",
    metaDescription:
      "Fast-knockdown Natural Pyrethrum Extract extracted from Chrysanthemum flowers—zero persistent indoor residue for food factories, sweet shops & luxury hotels.",
    keywords: [
      "natural pyrethrum extract spray",
      "pyrethrin insecticide food plant",
      "botanical fogging solution",
      "organic space spray flies mosquitoes",
    ],
    overview:
      "Harvested from dried Chrysanthemum flowers, Natural Pyrethrum is the gold standard when commercial kitchens, food packaging halls, or daycares require instant knockdown of flying insects with near-zero persistent chemical residue.",
    howItWorks:
      "Delivers lightning-fast sodium-channel flushing and knockdown of mosquitoes, flies, and pantry moths, then breaks down cleanly in daylight within hours.",
    dilutionAndUse:
      "Dilute concentrate in water or deodorized carrier per Cold ULV nozzle specs; apply after production hours with utensils covered.",
    globalAndIndiaContext:
      "Permitted globally inside FDA/FSSAI/HACCP food-handling plants during non-operational sanitation windows.",
    safetyPrecautions: [
      "Avoid skin allergies in individuals sensitive to ragweed/chrysanthemum pollen.",
      "Keep covered away from direct sunlight during storage to preserve pyrethrins.",
    ],
    relatedServiceSlug: "commercial-pest-control",
    relatedCategorySlug: "bio-organic-pesticides",
    faqs: [
      {
        question: "What is the difference between natural Pyrethrins and synthetic Pyrethroids?",
        answer:
          "Natural pyrethrins come from chrysanthemum flowers and break down rapidly within hours—great for zero-residue food halls. Synthetic pyrethroids (like Deltamethrin) are engineered to last weeks on outdoor walls.",
      },
    ],
  },
  // --- APPLICATION HARDWARE & TRAPS (EVERY PRODUCT CATEGORY) ---
  {
    slug: "cold-ulv-electric-fogging-machine",
    name: "Cold ULV Electric Fogging Machine (10–30 Micron Mist)",
    chemicalClass: "Mechanical Cold Aerosol Dispenser (1000W–1400W)",
    pesticideType: "Indoor/Campus Mosquito Knockdown & Disinfection Machine",
    scale: "Application Hardware",
    commonFormulations: "4.5L – 8L Heavy-Duty HDPE Tank • Variable Micron Metering Valve",
    targetPests: ["Indoor Mosquitoes", "House Flies", "Viruses/Bacteria (Disinfection)", "Odour Control"],
    whoClass: "Water-Based Zero-Diesel Smoke Vector Equipment",
    metaTitle: "Cold ULV Electric Fogger Machine (10–30 Micron) — Sales & Training | Krupa",
    metaDescription:
      "Buy calibrated 5L–8L Cold ULV electric foggers for hospitals, hotels, schools, and gated communities. Water-based mosquito & sanitizer misting without diesel soot.",
    keywords: [
      "cold ULV fogger machine",
      "electric ULV mosquito fogger",
      "hospital sanitizer fogging machine",
      "pest control fogger price India",
    ],
    overview:
      "Unlike smoky diesel thermal foggers suited only for outdoor lanes, a Cold ULV (Ultra-Low-Volume) electric fogger shears water-based pesticide or disinfectant into invisible 10–30 micron aerosol droplets that stay suspended inside lobbies, wards, classrooms, and basements.",
    howItWorks:
      "High-velocity cold air vortex atomizes liquid solution uniformly without heat degradation, preserving delicate active ingredients like Deltamethrin, Bti, Pyrethrum, or quaternary ammonium sanitizers.",
    dilutionAndUse:
      "Set micron knob to 15–25 microns for mosquito space knockdown; hold at 45° angle while walking backwards toward exit at steady pace.",
    globalAndIndiaContext:
      "Standard WHO/FSSAI-preferred equipment for indoor hospitality, healthcare, and institutional disinfection.",
    safetyPrecautions: [
      "Flush tank with clean water for 60 seconds after every chemical run to keep brass/polymer nozzles unclogged.",
      "Disconnect power cord before refilling tank.",
    ],
    relatedServiceSlug: "mosquito-control",
    relatedCategorySlug: "sprayers-fogging-equipment",
    faqs: [
      {
        question: "Does Krupa train our facility staff after purchasing a ULV fogger?",
        answer:
          "Yes! Every hardware sale includes flow-rate calibration tips, compatible chemical dilution tables, and maintenance guidance.",
      },
    ],
  },
  {
    slug: "thermal-pulse-jet-fogging-machine",
    name: "Pulse-Jet Thermal Fogging Machine (5L–10L Outdoor Smoke)",
    chemicalClass: "Combustion Pulse-Jet Vector Abatement Machine",
    pesticideType: "Gated Community, Campus & Municipal Mosquito Fogger",
    scale: "Application Hardware",
    commonFormulations: "Stainless Steel Resonator • Double-Carburetor / Manual & Auto-Start",
    targetPests: ["Dengue & Culex Adult Mosquitoes", "Thick Hedge & Drain Vectors"],
    whoClass: "Outdoor Space Fogging Hardware (Ear + Respirator PPE Mandatory)",
    metaTitle: "Thermal Mosquito Fogging Machine (Pulse-Jet) — Sales & Operation | Krupa",
    metaDescription:
      "Heavy-duty stainless-steel pulse-jet thermal foggers for apartments, resorts, municipalities & estates. Genuine machine supply & safe calibration.",
    keywords: [
      "thermal fogging machine",
      "mosquito smoke machine price",
      "pulse jet fogger India",
      "apartment society mosquito fogger",
    ],
    overview:
      "For large apartment complexes, university campuses, agricultural resorts, and municipal lanes surrounded by thick hedges and open storm drains, pulse-jet thermal foggers project visible dense mist deep into dense vegetation where adult mosquitoes rest at dusk.",
    howItWorks:
      "Controlled pulse-jet combustion injects heat near the resonator exit where specially formulated fogging emulsions vaporize instantly into buoyant 5–15 micron droplets.",
    dilutionAndUse:
      "Operate exclusively outdoors at dawn or dusk when wind is calm; mix approved Cyphenothrin or Deltamethrin ULV solution with water/fogging carrier strictly per chemical label.",
    globalAndIndiaContext:
      "Widely deployed by gated residential welfare associations (RWAs), municipalities, and institutions across South India.",
    safetyPrecautions: [
      "Wear hearing protection (earmuffs), heat-resistant gloves, and an organic-vapor mask.",
      "Do NOT operate inside unventilated basements or near open electrical sparks.",
    ],
    relatedServiceSlug: "mosquito-control",
    relatedCategorySlug: "sprayers-fogging-equipment",
    faqs: [
      {
        question: "Can water-based fogging chemicals run in thermal foggers?",
        answer:
          "Many modern pulse-jet foggers include dual/water-cooling nozzles or fogging carrier enhancers so smoke stays dense with less diesel odour.",
      },
    ],
  },
  {
    slug: "stainless-steel-compression-sprayer",
    name: "Stainless Steel Compression PCO Sprayer (5L / 10L Viton Seal)",
    chemicalClass: "Precision Constant-Pressure Crack & Void Sprayer",
    pesticideType: "Professional Anti-Termite, Bed Bug & Baseboard Sprayer",
    scale: "Application Hardware",
    commonFormulations: "5L / 10L SS-304 Tank • Brass Trigger + 4-Way Multi-Jet Nozzle",
    targetPests: ["Termites (Crack Injection)", "Cockroaches", "Bed Bugs", "Ants & Scorpions"],
    whoClass: "Heavy-Duty PCO Application Standard",
    metaTitle: "Stainless Steel Pest Control Compression Sprayer (5L / 10L) | Krupa",
    metaDescription:
      "Buy commercial SS-304 pest control compression sprayers with Viton chemical seals and 4-way crack/fan nozzles for Imidacloprid, Bifenthrin & Deltamethrin spraying.",
    keywords: [
      "pest control sprayer machine",
      "stainless steel compression sprayer",
      "B&G type pest control sprayer India",
      "crack and crevice sprayer nozzle",
    ],
    overview:
      "Ordinary garden plastic sprayers drip, crack, and waste chemical—staining interior walls. Professional stainless-steel (SS-304) PCO sprayers fitted with Viton chemical-resistant seals and drip-free brass shut-off valves deliver pinpoint pin-stream and flat-fan coverage.",
    howItWorks:
      "Manual piston pump pressurizes tank to 40–60 PSI while rotating nozzle tips switch cleanly between coarse flat-fan skirting bands and ultra-thin crack-and-crevice needles.",
    dilutionAndUse:
      "Use flat-fan setting 18 inches from exterior skirting boards; use pin-stream extension inside bed-frame joints, tile cracks, and termite drill holes.",
    globalAndIndiaContext:
      "Matches international PCO standards taught in Krupa's hands-on technician training program.",
    safetyPrecautions: [
      "Depressurize tank safely via relief valve before unscrewing pump assembly.",
      "Clean strainer filters weekly to preserve exact fan pattern.",
    ],
    relatedServiceSlug: "termite-control",
    relatedCategorySlug: "sprayers-fogging-equipment",
    faqs: [
      {
        question: "Why do Viton seals matter in pest control sprayers?",
        answer:
          "Rubber O-rings swell and leak when exposed to EC (Emulsifiable Concentrate) solvents; Viton fluoroelastomer gaskets resist harsh formulations cleanly.",
      },
    ],
  },
  {
    slug: "tamper-proof-rodent-bait-station-and-glue-traps",
    name: "Tamper-Proof Rodent Bait Stations & High-Tack Glue Boards",
    chemicalClass: "Integrated Rodent Exclusion & Monitoring Hardware",
    pesticideType: "FSSAI / HACCP Audit Rodent Stations & Poison-Free Traps",
    scale: "Application Hardware",
    commonFormulations: "Heavy-Duty Keyed ABS Rat Stations • Mouse/Rat High-Tack Glue Books",
    targetPests: ["Norway Rats", "Roof Rats", "House Mice", "Crawling Lizards/Spiders (Monitors)"],
    whoClass: "100% Child/Pet Safe Perimeter Locking & Poison-Free Indoor Monitoring",
    metaTitle: "Tamper-Proof Rodent Bait Stations & Commercial Rat Glue Traps | Krupa",
    metaDescription:
      "Bulk tamper-proof keyed rodent bait stations, vertical metal skewers, and high-tack non-toxic rat/mouse glue boards for restaurants, pharma & warehouses.",
    keywords: [
      "tamper proof rodent bait station",
      "rat bait box bulk India",
      "commercial mouse glue trap",
      "FSSAI rodent monitoring station",
    ],
    overview:
      "No food factory, hospital, supermarket, or gated apartment passes audit without numbered, keyed perimeter rodent bait stations outside and poison-free adhesive/mechanical capture traps indoors.",
    howItWorks:
      "Tamper-proof stations lock Bromadiolone wax cakes onto steel rods unreachable by pets or children while guiding shy rodents along shaded wall runways.",
    dilutionAndUse:
      "Anchor exterior stations flush against walls every 15–30 feet; install glue/snap traps inside multi-catch boxes along interior godown doorways.",
    globalAndIndiaContext:
      "Mandatory hardware under BRCGS, ISO 22000, FSSAI, AIB, and US FDA food-defense inspections.",
    safetyPrecautions: [
      "Log station number, date, and bait consumption weekly on inspection cards.",
    ],
    relatedServiceSlug: "rodent-control",
    relatedCategorySlug: "rodenticides",
    faqs: [
      {
        question: "Why use glue boards inside food areas instead of poison bait?",
        answer:
          "Food-safety regulations prohibit exposed toxic baits inside food production/dining rooms; poison-free glue boards and snap traps eliminate contamination risk.",
      },
    ],
  },
  {
    slug: "uv-shatterproof-fly-catcher-and-pheromone-traps",
    name: "Shatterproof UV-A Glue-Board Fly Catchers & Stored-Grain Pheromone Traps",
    chemicalClass: "Non-Chemical Phototactic & Semiochemical Hardware",
    pesticideType: "Commercial Kitchen Fly Killers & Grain Warehouse Monitoring",
    scale: "Application Hardware",
    commonFormulations: "2x15W / 2x18W Shatterproof UV-A Glue Catcher • Delta/Funnel Pheromone Lures",
    targetPests: ["House Flies", "Fruit Flies", "Indian Meal Moths", "Cigarette Beetles", "Fruit Flies (Bactrocera)"],
    whoClass: "100% Chemical-Free Non-Zapping HACCP Hospitality Standard",
    metaTitle: "UV Glue-Board Fly Catcher Machines & Pheromone Traps — Kitchens & Warehouses | Krupa",
    metaDescription:
      "Silent, shatterproof UV-A glue-board fly killer machines for restaurants & pharma cleanrooms—plus mango/stored-grain pheromone traps.",
    keywords: [
      "UV glue board fly catcher",
      "shatterproof insectocutor FSSAI",
      "restaurant fly killer machine",
      "pheromone traps stored grain mango",
    ],
    overview:
      "Traditional high-voltage 'zapper' fly machines explode dead insect fragments onto nearby food tables! Modern FSSAI/HACCP restaurants, sweet shops, and bakeries require silent, shatterproof UV-A glue-board fly catchers that trap flies intact out of sight.",
    howItWorks:
      "Specialized 365nm UV-A tubes attract flying insects onto concealed sticky pheromone-tinted boards; FEP shatterproof tube sleeves prevent glass shards even if bumped.",
    dilutionAndUse:
      "Mount 5–6 feet high facing away from exterior doors (so you don't draw outdoor flies in); replace UV-A lamps annually and glue boards every 30 days.",
    globalAndIndiaContext:
      "Mandatory for FSSAI hygiene audits, pharmaceutical packaging zones, and export cold storages.",
    safetyPrecautions: [
      "Mount away from direct stove steam/grease so glue boards stay tacky.",
    ],
    relatedServiceSlug: "house-fly-control",
    relatedCategorySlug: "sprayers-fogging-equipment",
    faqs: [
      {
        question: "Why are glue-board UV fly catchers better than electric zapper grills?",
        answer:
          "Zappers blast micro-particles of dead flies up to 6 feet around cooking counters. Glue-board UV catchers trap whole insects silently without aerosol contamination.",
      },
    ],
  },
];

export function getMoleculeBySlug(slug: string): PesticideMolecule | undefined {
  return PESTICIDE_MOLECULES.find((m) => m.slug === slug);
}
