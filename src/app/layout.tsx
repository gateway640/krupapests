import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingCta } from "@/components/FloatingCta";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/data/site";
import { getOrganizationAndLocalBusinessSchema } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default:
      "Krupa Pest Management | ISO 9001:2015 Pest Control, Pesticides Sales & Training",
    template: "%s | Krupa Pest Management",
  },
  description:
    "Krupashield Pest Management (OPC) Pvt Ltd — ISO 9001:2015 & NIPHM-aligned pest control services, genuine pesticides sales, and training since 2015. Termite, cockroach, rodent, bed bug, house fly & mosquito control. Call 08639888638.",
  keywords: [
    "Krupa Pest Management",
    "Krupashield Pest Management",
    "pest control services",
    "pesticides sales India",
    "termite control",
    "cockroach odourless gel",
    "rodent control",
    "bed bugs treatment",
    "mosquito fogging larvicide",
    "pest control Tirupati",
    "pest control Hyderabad",
    "NIPHM pest control training",
  ],
  authors: [{ name: SITE_CONFIG.chairman }],
  creator: SITE_CONFIG.legalName,
  publisher: SITE_CONFIG.legalName,
  icons: {
    icon: "/images/krupa-mark.png",
    apple: "/images/krupa-mark.png",
  },
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Urbanist:wght@600;700;800;900&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#11241d] pb-14 md:pb-0">
        <JsonLd data={getOrganizationAndLocalBusinessSchema()} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingCta />
      </body>
    </html>
  );
}
