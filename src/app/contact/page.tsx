import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactPageJsonLd, FaqJsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/seo/PageHeader";
import { FaqSection } from "@/components/seo/FaqSection";
import { contactFaqs } from "@/lib/faqs";
import { contactKeywords } from "@/lib/keywords";
import { createPageMetadata } from "@/lib/seo";
import { formatPhoneTel, fullAddressLine, siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Contact — Marsa Industrial Supplier Malta",
  description:
    "Contact Joseph Bezzina & Co Ltd in Marsa, Malta. Phone, email, business hours, and enquiry form for industrial equipment and engineering supplies.",
  path: "/contact",
  keywords: contactKeywords,
});

export default function ContactPage() {
  return (
    <>
      <ContactPageJsonLd />
      <FaqJsonLd faqs={contactFaqs} />

      <PageHeader
        title="Contact Our Industrial Supply Team in Malta"
        description="Reach our Marsa team for product enquiries, stock checks, and engineering supply questions."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section
        className="section-padding bg-background"
        aria-labelledby="contact-details-heading"
      >
        <div className="container-industrial grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="section-eyebrow">Contact</p>
            <h2
              id="contact-details-heading"
              className="font-heading text-xl font-bold text-primary"
            >
              Company Details
            </h2>
            <address className="mt-6 not-italic">
              <ul className="space-y-6">
                <li className="flex gap-3">
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0 text-accent"
                    aria-hidden
                  />
                  <div>
                    <p className="font-medium text-primary">
                      {siteConfig.legalName}
                    </p>
                    <p className="mt-1 text-muted">{fullAddressLine}</p>
                    <a
                      href={siteConfig.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-accent hover:underline"
                    >
                      Get directions on Google Maps
                    </a>
                  </div>
                </li>
                {siteConfig.phones.map((phone) => (
                  <li key={phone} className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                    <a
                      href={`tel:${formatPhoneTel(phone)}`}
                      className="font-medium text-primary hover:text-accent"
                    >
                      {phone}
                    </a>
                  </li>
                ))}
                {siteConfig.emails.map((email) => (
                  <li key={email} className="flex items-center gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                    <a
                      href={`mailto:${email}`}
                      className="font-medium text-primary hover:text-accent"
                    >
                      {email}
                    </a>
                  </li>
                ))}
                <li className="flex gap-3">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden />
                  <div className="text-muted">
                    <p className="font-medium text-primary">Business Hours</p>
                    <p className="mt-1">{siteConfig.businessHours.weekdays}</p>
                    <p>{siteConfig.businessHours.saturday}</p>
                    <p>{siteConfig.businessHours.sunday}</p>
                  </div>
                </li>
              </ul>
            </address>
          </div>

          <div className="industrial-panel p-6 md:p-8 lg:col-span-3">
            <h2 className="font-heading text-xl font-bold text-primary">
              Send an Enquiry
            </h2>
            <p className="mt-2 text-sm text-muted">
              Complete the form and our team will respond during business hours.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border pb-16" aria-label="Map location">
        <div className="container-industrial aspect-[21/9] w-full overflow-hidden rounded-lg">
          <iframe
            title={`${siteConfig.legalName} — ${fullAddressLine}`}
            src={siteConfig.mapEmbedUrl}
            className="h-full min-h-[280px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      <FaqSection title="Contact & Location — FAQ" faqs={contactFaqs} id="contact-faq" />
    </>
  );
}
