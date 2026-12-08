import Link from "next/link";
import { FlaskConical, MapPin } from "lucide-react";
import { REGION_GROUPS, SERVICE_LOCATIONS } from "@/data/locations";
import { LocationDirectoryClient } from "@/components/LocationDirectoryClient";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title:
    "Pest Control & Pesticides Locations | Cities, Towns, Mandals & Villages in AP, Telangana & India",
  description:
    "Find Krupa Pest Management service & pesticide delivery hubs across 49+ cities, towns, mandals & villages: Tirupati HQ, Vizag, Vijayawada, Hyderabad, Guntur, Nellore, Chittoor, Kadapa, Kurnool, Rajahmundry & more.",
  path: "/locations",
  keywords: [
    "pest control Tirupati",
    "pest control Visakhapatnam Vizag",
    "pest control Vijayawada",
    "pest control Hyderabad",
    "best pesticides Andhra Pradesh Telangana",
    "village town mandal pest control",
  ],
});

export default function LocationsHubPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
        ])}
      />

      <section className="bg-gradient-to-br from-[#061f18] via-[#08281f] to-[#0b3b2d] text-white py-12 lg:py-16">
        <div className="section-container max-w-5xl space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e9ae22] px-3 py-1 text-xs font-extrabold uppercase text-[#061f18]">
            <MapPin className="w-3.5 h-3.5" /> {SERVICE_LOCATIONS.length} Cities, Towns &amp; Mandal Hubs
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Cities, Towns, Mandals &amp; Villages Served by Krupa Pest Management
          </h1>
          <p className="text-white/80 text-base max-w-3xl leading-relaxed">
            Headquartered in Tirupati, Andhra Pradesh, our uniformed technicians, commercial AMC
            teams, and genuine pesticide supply desk cover metro cities, district towns, mandals,
            and rural villages across Andhra Pradesh, Telangana, Tamil Nadu, and Karnataka.
          </p>
          <div className="pt-1">
            <Link href="/best-pesticides-in" className="btn-pill btn-pill-gold text-sm">
              <FlaskConical className="w-4 h-4" /> Browse &ldquo;Best Pesticides in Every City&rdquo;
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#eef5f0]/50">
        <div className="section-container">
          <LocationDirectoryClient locations={SERVICE_LOCATIONS} regionGroups={REGION_GROUPS} />
        </div>
      </section>
    </>
  );
}
