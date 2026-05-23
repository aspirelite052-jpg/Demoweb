import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { productCategories } from "@/lib/products";
import { formatPhoneTel, fullAddressLine, siteConfig } from "@/lib/site";

interface LocalSeoSectionProps {
  variant?: "full" | "compact";
}

export function LocalSeoSection({ variant = "full" }: LocalSeoSectionProps) {
  return (
    <section
      className="section-padding border-t border-steel-200 bg-surface"
      aria-labelledby="local-supplier-heading"
    >
      <div className="container-industrial">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="section-eyebrow">Local supplier</p>
            <h2 id="local-supplier-heading" className="section-heading text-balance">
              Industrial Supplier in Marsa, Malta
            </h2>
            <p className="section-lead">
              {siteConfig.legalName} is located in the{" "}
              <strong className="font-medium text-primary">
                {siteConfig.address.region}
              </strong>
              , supplying industrial equipment and engineering products to
              businesses across Malta and Gozo.
            </p>

            <address className="mt-8 not-italic">
              <div className="industrial-panel-accent p-6">
                <ul className="space-y-4 text-sm">
                  <li className="flex gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                      aria-hidden
                    />
                    <span className="text-muted">
                      <span className="block font-heading font-bold text-primary">
                        {siteConfig.legalName}
                      </span>
                      {fullAddressLine}
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                    <a
                      href={`tel:${formatPhoneTel(siteConfig.phones[0])}`}
                      className="font-heading font-semibold text-primary hover:text-accent"
                    >
                      {siteConfig.phones[0]}
                    </a>
                  </li>
                </ul>
              </div>
            </address>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="cta" size="lg">
                <Link href="/quote">Request a Quote</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Contact</Link>
              </Button>
            </div>
          </div>

          {variant === "full" && (
            <div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-primary">
                Product categories
              </h3>
              <nav className="mt-5" aria-label="Product categories in Malta">
                <ul className="divide-y divide-steel-200 border border-steel-200 bg-steel-50">
                  {productCategories.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        href={`/products/${cat.slug}`}
                        className="flex min-h-[48px] items-center justify-between px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-surface hover:text-accent"
                      >
                        {cat.title}
                        <span className="text-xs text-muted">Malta</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
