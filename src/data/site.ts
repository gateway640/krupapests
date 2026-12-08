export const SITE_CONFIG = {
  brandName: "Krupa Pest Management",
  shortName: "Krupa Pest Control",
  legalName: "Krupashield Pest Management (OPC) Private Limited",
  chairman: "K. Veda",
  chairmanTitle: "Chairman & Founder",
  foundedYear: 2015,
  domain: "https://www.krupapestmanagement.com",
  phoneDisplay: "08639888638",
  phoneFormatted: "+91 86398 88638",
  phoneHref: "tel:+918639888638",
  whatsappNumber: "918639888638",
  email: "info@krupapestmanagement.com",
  taglineMain: "Your Trusted Partner for Pest Control",
  taglineHero: "A Cleaner, Safer, Healthier Tomorrow",
  taglineScript: "Pest Free Living",
  motto: "Protecting What Matters",
  pillars: ["Sales", "Service", "Training"] as const,
  address: {
    streetAddress:
      "Door No: 18-3-51, Ground Floor-Office, Room 1, Shanthi Nagar, Revenue Ward 18, Near Municipal Park, Khadi Colony",
    city: "Tirupati",
    state: "Andhra Pradesh",
    postalCode: "517501",
    country: "India",
    countryCode: "IN",
    full: "Door No: 18-3-51, Ground Floor-Office, Room 1, Shanthi Nagar, Revenue Ward 18, Near Municipal Park, Khadi Colony, Tirupati, Andhra Pradesh - 517501",
    geo: {
      latitude: 13.6288,
      longitude: 79.4192,
    },
  },
  certifications: [
    {
      code: "ISO 9001:2015",
      title: "Certified ISO 9001:2015 Company",
      description:
        "Internationally audited quality management system ensuring standardized, safe, and traceable pest control and pesticide supply operations.",
    },
    {
      code: "NIPHM",
      title: "NIPHM Trained & Aligned",
      description:
        "Protocols aligned with the National Institute of Plant Health Management (NIPHM), Ministry of Agriculture & Farmers Welfare, Government of India.",
    },
    {
      code: "APCA",
      title: "Andhra Pest Control Association (Estd. 2004)",
      description:
        "Active industry member committed to ethical pest management, licensed chemical handling, and continuous technician upskilling.",
    },
    {
      code: "BNI",
      title: "BNI® Member",
      description:
        "Trusted commercial and residential referral partner held to verified service quality and client satisfaction standards.",
    },
  ],
  stats: [
    { label: "Years of Excellence", value: "11+", detail: "Serving Since 2015" },
    { label: "Homes & Businesses Protected", value: "18,500+", detail: "Across AP, Telangana & India" },
    { label: "Repeat & AMC Retention", value: "96%", detail: "Upfront Fixed Pricing" },
    { label: "Eco & Odourless Formulations", value: "100%", detail: "CIB&RC / WHO-Aligned" },
  ],
  testimonials: [
    {
      name: "Raghavendra Rao",
      role: "Apartment Association President, Tirupati",
      rating: 5,
      service: "Anti-Termite & Cockroach Control",
      quote:
        "Krupa Pest Management inspected our entire 48-flat complex in Shanthi Nagar, gave a clear fixed quote before starting, and used odourless gel so families didn't even have to vacate kitchens.",
    },
    {
      name: "Dr. Madhavi Reddy",
      role: "Clinic Director, Hyderabad",
      rating: 5,
      service: "Commercial AMC & Disinfection",
      quote:
        "We rely on Krupashield Pest Management (OPC) Pvt Ltd for monthly clinic sanitization and rodent/cockroach AMC. Their NIPHM-trained staff deliver compliant audit logs every visit.",
    },
    {
      name: "Suresh Babu Naidu",
      role: "Builder & Civil Contractor, Vijayawada",
      rating: 5,
      service: "Pre-Construction Termite Treatment",
      quote:
        "From genuine termiticide supply to certified foundation soil treatment, K. Veda's team provides unmatched technical knowledge and 10-year warranty documentation.",
    },
    {
      name: "Anitha Krishnan",
      role: "Restaurant Owner, Nellore",
      rating: 5,
      service: "House Fly & Kitchen Gel Treatment",
      quote:
        "Zero pungent chemical smell, fast dispatch, and our FSSAI pest audit passed effortlessly. Their UV fly control and odourless baiting solved our kitchen issue in 48 hours.",
    },
  ],
  homeFaqs: [
    {
      question: "What makes Krupa Pest Management different from ordinary pest control companies?",
      answer:
        "Founded in 2015 under Chairman K. Veda and operating as Krupashield Pest Management (OPC) Private Limited, we are an ISO 9001:2015 Certified company aligned with NIPHM (National Institute of Plant Health Management), APCA, and BNI. Unlike unverified operators, we combine all three pillars—Sales of genuine CIB&RC-approved pesticides, certified residential/commercial Service, and professional Training—with transparent 'Price Fixed First' quotes.",
    },
    {
      question: "Do you sell genuine pesticides, termiticides, and pest control equipment?",
      answer:
        "Yes. Under our Sales division, we supply genuine public-health pesticides, termiticides (Imidacloprid, Fipronil, Bifenthrin), cockroach & ant gel baits, rodenticides, mosquito larvicides (Temephos, Bti), botanical/herbal bio-pesticides, and sprayers/fogging equipment with full safety & dosage guidance.",
    },
    {
      question: "Are your pest control treatments safe for children, elderly family members, and pets?",
      answer:
        "Yes. We prioritize Integrated Pest Management (IPM), WHO/CIB&RC-approved low-toxicity formulations, and odourless gel baits for kitchens and bedrooms so homes and offices can remain operational the same day with minimal disruption.",
    },
    {
      question: "How does your 'Price Fixed First' policy work?",
      answer:
        "Every customer receives a clear, written price confirmation based on property size, pest severity, and chosen treatment method before any work begins. There are zero surprise add-ons, and site inspections are free for commercial AMC, pre-construction, and quotations above ₹10,000.",
    },
    {
      question: "Which cities and regions do you cover for pest control services and pesticide supply?",
      answer:
        "Our headquarters is in Tirupati, Andhra Pradesh (Shanthi Nagar, Khadi Colony), with rapid service dispatch across Tirupati, Chittoor, Nellore, Kadapa, Vijayawada, Visakhapatnam, Hyderabad, Secunderabad, Bengaluru, and Chennai. Our pesticide supply, commercial consulting, and NIPHM-aligned training serve clients across India and guide international best practices.",
    },
    {
      question: "Do you provide pest control training and certification guidance?",
      answer:
        "Yes. Our Training division conducts structured workshops on Integrated Pest Management (IPM), safe pesticide dilution and application, anti-termite engineering, and public-health vector control aligned with NIPHM standards for technicians, facility managers, and aspiring pest control entrepreneurs.",
    },
  ],
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello Krupa Pest Management, I would like a free quote / consultation for pest control or pesticides.";
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    customMessage || defaultMsg
  )}`;
}
