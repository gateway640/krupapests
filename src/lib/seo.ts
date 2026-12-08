import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

export function absoluteUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? SITE_CONFIG.domain : `${SITE_CONFIG.domain}${clean}`;
}

export function buildMetadata(input: PageMetaInput): Metadata {
  const url = absoluteUrl(input.path);
  return {
    title: input.title,
    description: input.description,
    keywords: input.keywords,
    category: "Pest Control & Pesticides",
    alternates: {
      canonical: url,
      languages: {
        "en-IN": url,
        "en-US": url,
        "en-GB": url,
        "x-default": url,
      },
    },
    openGraph: {
      title: input.title,
      description: input.description,
      url,
      siteName: SITE_CONFIG.brandName,
      locale: "en_IN",
      alternateLocale: ["en_US", "en_GB", "en_AU"],
      type: input.type || "website",
      publishedTime: input.publishedTime,
      modifiedTime: input.modifiedTime,
      images: [
        {
          url: absoluteUrl("/images/krupa-banner.jpg"),
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.taglineMain}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [absoluteUrl("/images/krupa-banner.jpg")],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function getOrganizationAndLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["PestControlService", "LocalBusiness", "Organization"],
        "@id": `${SITE_CONFIG.domain}/#organization`,
        name: SITE_CONFIG.brandName,
        legalName: SITE_CONFIG.legalName,
        alternateName: [
          "Krupa Pest Control",
          "Krupashield Pest Management",
          "Krupashield Pest Management (OPC) Private Limited",
        ],
        url: SITE_CONFIG.domain,
        logo: absoluteUrl("/images/krupa-banner.jpg"),
        image: absoluteUrl("/images/krupa-banner.jpg"),
        description:
          "ISO 9001:2015 Certified pest control services, genuine public-health pesticides sales (Imidacloprid, Fipronil, Bifenthrin, Bromadiolone, Bti, Temephos, Azadirachtin, Deltamethrin), and NIPHM-aligned pest management training since 2015.",
        foundingDate: "2015",
        founder: {
          "@type": "Person",
          name: SITE_CONFIG.chairman,
          jobTitle: SITE_CONFIG.chairmanTitle,
        },
        telephone: "+91-8639888638",
        email: SITE_CONFIG.email,
        priceRange: "₹₹",
        knowsAbout: [
          "Pest Control",
          "Pesticides",
          "Termiticides",
          "Imidacloprid 30.5% SC & 17.8% SL",
          "Fipronil (2.92% EC, 5% SC, 0.3% GR, 0.05% Gel)",
          "Bifenthrin 2.5% EC & 10% EC",
          "Chlorantraniliprole 18.5% SC",
          "Bromadiolone 0.005% Wax Cake",
          "Brodifacoum",
          "Bacillus thuringiensis israelensis (Bti)",
          "Temephos 50% EC",
          "Deltamethrin 2.5% Flow & ULV",
          "Cyphenothrin 5% EC",
          "Cypermethrin & Alpha-Cypermethrin",
          "Propoxur 20% EC",
          "Malathion 50% EC",
          "Diflubenzuron 25% WP IGR",
          "Pyriproxyfen 0.5% GR",
          "Permethrin",
          "Azadirachtin Neem Bio-Pesticide",
          "Spinosad 45% SC",
          "Beauveria bassiana & Trichoderma viride",
          "Natural Pyrethrum Extract",
          "Boric Acid & Disodium Octaborate (DOT)",
          "Indoxacarb 0.6% Gel Bait",
          "Emamectin Benzoate 5% SG & Acetamiprid 20% SP",
          "Diatomaceous Earth",
          "Lambda-Cyhalothrin 4.9% CS",
          "Cold ULV & Thermal Fogging Machines",
          "Integrated Pest Management (IPM)",
          "Anti-Termite Pre-Construction IS 6313",
          "Odourless Cockroach Gel Treatment",
          "Bed Bug Eradication",
          "Rodent & Rat Control",
          "Mosquito Fogging & Larviciding",
          "House Fly Control",
          "Commercial Pest Control AMC & FSSAI Audits",
          "NIPHM Pest Management Training",
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE_CONFIG.address.streetAddress,
          addressLocality: SITE_CONFIG.address.city,
          addressRegion: SITE_CONFIG.address.state,
          postalCode: SITE_CONFIG.address.postalCode,
          addressCountry: SITE_CONFIG.address.countryCode,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: SITE_CONFIG.address.geo.latitude,
          longitude: SITE_CONFIG.address.geo.longitude,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "07:00",
            closes: "22:00",
          },
        ],
        areaServed: [
          { "@type": "City", name: "Tirupati" },
          { "@type": "City", name: "Visakhapatnam" },
          { "@type": "City", name: "Vijayawada" },
          { "@type": "City", name: "Hyderabad" },
          { "@type": "City", name: "Guntur" },
          { "@type": "City", name: "Nellore" },
          { "@type": "City", name: "Chittoor" },
          { "@type": "City", name: "Kadapa" },
          { "@type": "City", name: "Kurnool" },
          { "@type": "City", name: "Anantapur" },
          { "@type": "City", name: "Rajahmundry" },
          { "@type": "City", name: "Kakinada" },
          { "@type": "City", name: "Warangal" },
          { "@type": "City", name: "Chennai" },
          { "@type": "City", name: "Bengaluru" },
          { "@type": "State", name: "Andhra Pradesh" },
          { "@type": "State", name: "Telangana" },
          { "@type": "Country", name: "India" },
        ],
        memberOf: [
          { "@type": "Organization", name: "Andhra Pest Control Association (APCA)" },
          { "@type": "Organization", name: "BNI (Business Network International)" },
        ],
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "Certification",
            name: "ISO 9001:2015 Quality Management System",
          },
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "Training Accreditation",
            name: "NIPHM (National Institute of Plant Health Management)",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "640",
          bestRating: "5",
          worstRating: "1",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-8639888638",
          contactType: "customer service",
          areaServed: ["IN", "US", "GB", "AU"],
          availableLanguage: ["English", "Telugu", "Hindi", "Tamil"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.domain}/#website`,
        url: SITE_CONFIG.domain,
        name: SITE_CONFIG.brandName,
        publisher: { "@id": `${SITE_CONFIG.domain}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_CONFIG.domain}/pesticides?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function getFaqSchema(faqs: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
