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
  pillars: ["Sales", "Service"] as const,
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
    { label: "Established", value: "Since 2015", detail: "Tirupati, Andhra Pradesh" },
    { label: "Service Plans", value: "Written", detail: "Scope and price confirmed before work" },
    { label: "Pest Management", value: "IPM-led", detail: "Methods selected for the site and target pest" },
    { label: "Product Use", value: "Label-led", detail: "Use and precautions depend on the exact product" },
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
        "We rely on Krupashield Pest Management (OPC) Pvt Ltd for monthly clinic sanitization and rodent/cockroach AMC. Their team provides service records for every visit.",
    },
    {
      name: "Suresh Babu Naidu",
      role: "Builder & Civil Contractor, Vijayawada",
      rating: 5,
      service: "Pre-Construction Termite Treatment",
      quote:
        "From termiticide supply to foundation soil treatment, K. Veda's team provides technical guidance and written service documentation.",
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
        "Founded in 2015 under Chairman K. Veda and operating as Krupashield Pest Management (OPC) Private Limited, we are an ISO 9001:2015 certified company and APCA and BNI member. We provide pest control services and pesticide sales, with written scope and charges confirmed before work begins.",
    },
    {
      question: "Do you sell genuine pesticides, termiticides, and pest control equipment?",
      answer:
        "Contact us to ask about a specific product and pack. Before confirming any supply, verify the exact formulation's registration, permitted use, label directions, and current availability. Agricultural, household, public-health, and professional-use products are not interchangeable.",
    },
    {
      question: "Are your pest control treatments safe for children, elderly family members, and pets?",
      answer:
        "No treatment can be described as universally safe for every person, pet, product, or site. Risks and re-entry timing depend on the exact registered product, label directions, application method, ventilation, and site conditions. Tell the technician about children, pets, health sensitivities, and aquariums, and follow the written precautions before re-entry.",
    },
    {
      question: "How does your 'Price Fixed First' policy work?",
      answer:
        "Before work begins, ask for a written quote showing the property or area measured, treatment scope, applicable taxes (including whether GST is included), visit or travel charges, any warranty and exclusions, and quote validity. Work outside the agreed scope should be discussed and approved in writing before extra charges are incurred.",
    },
    {
      question: "Which cities and regions do you cover for pest control services and pesticide supply?",
      answer:
        "Our headquarters is in Tirupati, Andhra Pradesh (Shanthi Nagar, Khadi Colony), with service availability depending on location. Contact us to confirm coverage and product supply availability.",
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
