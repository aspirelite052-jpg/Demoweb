import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPhoneTel, siteConfig } from "@/lib/site";

interface CTASectionProps {
  headline?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
  variant?: "default" | "steel";
}

export function CTASection({
  headline = "Need Industrial Supplies?",
  description = "Contact our Marsa team for product availability, technical specifications, and competitive B2B quotations.",
  buttonText = "Request a Quote",
  buttonHref = "/quote",
  variant = "default",
}: CTASectionProps) {
  const isSteel = variant === "steel";

  return (
    <section
      className={
        isSteel
          ? "relative overflow-hidden border-y border-steel-700 bg-steel-800 py-16 text-primary-foreground md:py-20"
          : "relative overflow-hidden border-y border-steel-800 bg-primary py-16 text-primary-foreground md:py-20"
      }
      aria-labelledby="cta-section-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-grid-industrial-dark bg-grid-industrial opacity-30"
        aria-hidden
      />
      <div className="container-industrial relative">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="section-eyebrow text-accent before:bg-accent">
              B2B Enquiries
            </p>
            <h2
              id="cta-section-heading"
              className="text-balance font-heading text-2xl font-bold tracking-tight md:text-heading-lg"
            >
              {headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-steel-300 md:text-lg">
              {description}
            </p>
            <a
              href={`tel:${formatPhoneTel(siteConfig.phones[0])}`}
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent/90"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {siteConfig.phones[0]}
            </a>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Button asChild variant="cta" size="xl" className="w-full sm:w-auto">
              <Link href={buttonHref}>
                {buttonText}
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </Button>
            <Button
              asChild
              variant="hero-outline"
              size="xl"
              className="w-full sm:w-auto"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
