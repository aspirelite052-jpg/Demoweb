import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { formatPhoneTel, navLinks, siteConfig } from "@/lib/site";
import { productCategories } from "@/lib/products";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-accent bg-primary text-primary-foreground">
      <div className="container-industrial grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        <div className="lg:col-span-1">
          <p className="font-heading text-xl font-bold tracking-tight">
            {siteConfig.legalName}
          </p>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-steel-400">
            Industrial &amp; Engineering Supply
          </p>
          <p className="mt-5 text-sm leading-relaxed text-steel-300">
            B2B supplier of industrial equipment, fasteners, tools, and workshop
            hardware from the Marsa Industrial Area, Malta.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-steel-400">
            Navigation
          </h3>
          <ul className="mt-5 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-steel-300 transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-steel-400">
            Products
          </h3>
          <ul className="mt-5 space-y-2.5">
            {productCategories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/products/${cat.slug}`}
                  className="text-sm text-steel-300 transition-colors hover:text-accent"
                >
                  {cat.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-steel-400">
            Contact
          </h3>
          <ul className="mt-5 space-y-4 text-sm text-steel-300">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <address className="not-italic leading-relaxed">
                {siteConfig.address.street}
                <br />
                {siteConfig.address.city} {siteConfig.address.postalCode}
                <br />
                {siteConfig.address.countryName}
              </address>
            </li>
            {siteConfig.phones.map((phone) => (
              <li key={phone} className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                <a
                  href={`tel:${formatPhoneTel(phone)}`}
                  className="font-medium hover:text-accent"
                >
                  {phone}
                </a>
              </li>
            ))}
            {siteConfig.emails.map((email) => (
              <li key={email} className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                <a href={`mailto:${email}`} className="hover:text-accent">
                  {email}
                </a>
              </li>
            ))}
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <div className="leading-relaxed">
                <p>{siteConfig.businessHours.weekdays}</p>
                <p>{siteConfig.businessHours.saturday}</p>
                <p>{siteConfig.businessHours.sunday}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-steel-700">
        <div className="container-industrial aspect-[21/9] w-full overflow-hidden sm:aspect-[3/1]">
          <iframe
            title="Joseph Bezzina & Co Ltd location map"
            src={siteConfig.mapEmbedUrl}
            className="h-full min-h-[200px] w-full border-0 opacity-90"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>

      <div className="border-t border-steel-700 bg-steel-900/50 py-6">
        <div className="container-industrial flex flex-col items-center justify-between gap-4 text-center text-xs text-steel-400 sm:flex-row sm:text-left">
          <p>
            &copy; {currentYear} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>
            <a
              href={siteConfig.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              {siteConfig.address.region}, Malta
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
