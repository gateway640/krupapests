import { SITE_CONFIG } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions | Krupa Pest Management",
  description:
    "Service terms, Price Fixed First policy, pesticide compliance & warranty conditions for Krupashield Pest Management (OPC) Private Limited.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="section-container max-w-3xl space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-slate-950">Terms &amp; Conditions</h1>
        <p>
          All residential, commercial, pesticide supply, and training engagements with{" "}
          <strong>{SITE_CONFIG.legalName}</strong> are governed by our Price Fixed First policy:
          pricing and treatment scope are confirmed prior to service execution.
        </p>
        <p>
          Service warranties apply strictly when post-treatment hygiene, moisture control, and
          safety instructions provided by our technicians are followed. All pesticide products sold
          must be stored and applied strictly according to registered label directions and safety
          PPE guidelines.
        </p>
      </div>
    </section>
  );
}
