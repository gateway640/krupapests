import { Mail, MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { QuoteForm } from "@/components/QuoteForm";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Krupa Pest Management | Tirupati HQ, Dispatch 08639888638",
  description:
    "Contact Krupashield Pest Management (OPC) Pvt Ltd: Door No 18-3-51, Shanthi Nagar, Khadi Colony, Tirupati, AP 517501. Call 08639888638 or email info@krupapestmanagement.com.",
  path: "/contact",
  keywords: [
    "Krupa Pest Management contact number",
    "08639888638 pest control",
    "pest control near Municipal Park Khadi Colony Tirupati",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <section className="bg-gradient-to-br from-[#eef7f1] to-white border-b border-emerald-100 py-12 lg:py-16">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-5">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950">
              Contact Krupa Pest Management
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Reach out for residential or commercial pest control dispatch, genuine pesticide &amp;
              equipment sales, or NIPHM-aligned training inquiries.
            </p>

            <div className="rounded-2xl border border-emerald-200 bg-white p-6 space-y-4 shadow-xs">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0f6b33] shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500">Head Office Address</p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">
                    {SITE_CONFIG.legalName}
                  </p>
                  <p className="text-sm text-slate-600 mt-0.5">{SITE_CONFIG.address.full}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#0f6b33] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500">Direct Dispatch Line</p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="text-lg font-extrabold text-[#094b23] hover:underline"
                  >
                    {SITE_CONFIG.phoneDisplay} ({SITE_CONFIG.phoneFormatted})
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#0f6b33] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500">Email</p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-sm font-bold text-[#094b23] hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#0f6b33] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500">Operating Hours</p>
                  <p className="text-sm text-slate-700">Monday – Sunday: 7:00 AM to 10:00 PM</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#168a3e] hover:bg-[#0f6b33] px-4 py-2.5 text-sm font-bold text-white"
                >
                  <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
                </a>
                <a
                  href="https://maps.google.com/?q=18-3-51+Shanthi+Nagar+Khadi+Colony+Tirupati+517501"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 px-4 py-2.5 text-sm font-bold text-[#094b23] hover:bg-emerald-50"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
