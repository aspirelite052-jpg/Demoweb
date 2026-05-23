import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { PageHeader } from "@/components/seo/PageHeader";
import { quoteKeywords } from "@/lib/keywords";
import { createPageMetadata } from "@/lib/seo";
import { formatPhoneTel, siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Request a Quote — Industrial Supplies Malta",
  description:
    "Request a B2B quotation for industrial equipment, fasteners, engineering tools, and workshop supplies in Malta. Joseph Bezzina & Co Ltd, Marsa Industrial Area.",
  path: "/quote",
  keywords: quoteKeywords,
});

export default function QuotePage() {
  return (
    <>
      <PageHeader
        title="Request a Quote for Industrial & Engineering Supplies"
        description="Submit your requirements for pricing and availability. Include part numbers, quantities, and specifications where possible."
        breadcrumbs={[{ label: "Request a Quote" }]}
      />

      <section className="section-padding bg-background" aria-labelledby="quote-form-section">
        <div className="container-industrial grid gap-12 lg:grid-cols-3">
          <aside className="lg:col-span-1">
            <div className="industrial-panel-accent p-6 md:p-7">
              <h2 className="font-heading text-lg font-semibold text-primary">
                Prefer to call?
              </h2>
              <p className="mt-2 text-sm text-muted">
                For urgent supply needs in Malta, contact us directly during
                business hours.
              </p>
              <ul className="mt-4 space-y-2">
                {siteConfig.phones.map((phone) => (
                  <li key={phone}>
                    <a
                      href={`tel:${formatPhoneTel(phone)}`}
                      className="flex items-center gap-2 text-sm font-medium text-accent hover:underline"
                    >
                      <Phone className="h-4 w-4" aria-hidden />
                      {phone}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-muted">
                {siteConfig.businessHours.weekdays}
              </p>
            </div>
          </aside>
          <div
            id="quote-form-section"
            className="industrial-panel p-6 md:p-8 lg:col-span-2"
          >
            <h2 className="sr-only">Multi-step quote request form</h2>
            <p className="mb-8 text-sm text-muted">
              Three quick steps — select products, enter details, review and submit.
              Attach drawings or specifications on the final step.
            </p>
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
