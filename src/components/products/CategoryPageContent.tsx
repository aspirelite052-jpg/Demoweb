import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CTASection } from "@/components/sections/CTASection";
import { QuoteForm } from "@/components/forms/QuoteForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { ProductCategory } from "@/lib/products";
import { siteConfig } from "@/lib/site";

interface CategoryPageContentProps {
  category: ProductCategory;
}

export function CategoryPageContent({ category }: CategoryPageContentProps) {
  const Icon = category.icon;

  return (
    <article>
      <header className="page-header">
        <div className="container-industrial relative">
          <Breadcrumbs
            items={[
              { label: "Products", href: "/products" },
              { label: category.title },
            ]}
          />
          <div className="flex items-start gap-5">
            <div
              className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-industrial border border-steel-200 bg-steel-50 text-accent sm:flex"
              aria-hidden
            >
              <Icon className="h-7 w-7" strokeWidth={1.75} />
            </div>
            <div>
              <p className="section-eyebrow">Product category</p>
              <h1 className="max-w-4xl text-balance font-heading text-[1.75rem] font-bold leading-tight sm:text-display">
                {category.h1}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
                {category.overview}
              </p>
              <p className="mt-3 text-sm text-steel-500">
                {siteConfig.legalName} · {siteConfig.address.region},{" "}
                {siteConfig.address.countryName}
              </p>
            </div>
          </div>
        </div>
      </header>

      <section
        className="section-padding bg-background"
        aria-labelledby="product-range-heading"
      >
        <div className="container-industrial">
          <p className="section-eyebrow">Range</p>
          <h2
            id="product-range-heading"
            className="section-heading"
          >
            {category.title} Product Range
          </h2>
          <p className="section-lead">{category.description}</p>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {category.subcategories.map((sub) => (
              <Card key={sub.name} className="industrial-panel-accent">
                <CardHeader>
                  <CardTitle as="h3">{sub.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-[15px]">
                    {sub.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section-padding border-t border-steel-200 bg-surface"
        aria-labelledby="applications-heading"
      >
        <div className="container-industrial grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="section-eyebrow">Applications</p>
            <h2
              id="applications-heading"
              className="section-heading"
            >
              Typical Applications in Malta
            </h2>
            <ul className="mt-8 space-y-4">
              {category.applications.map((app) => (
                <li key={app} className="flex items-start gap-3 text-muted">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    aria-hidden
                  />
                  <span className="text-[15px] leading-relaxed">{app}</span>
                </li>
              ))}
            </ul>
            <Button asChild variant="cta" size="lg" className="mt-10">
              <Link href="/quote">
                Request a Quote
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
          </div>
          <aside
            className="industrial-panel p-6 md:p-8 lg:p-10"
            aria-labelledby="quote-form-heading"
          >
            <p className="section-eyebrow mb-0 before:hidden">Quotation</p>
            <h2
              id="quote-form-heading"
              className="font-heading text-xl font-bold text-primary"
            >
              Request {category.shortTitle} Pricing
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Submit part numbers, quantities, or specifications for a quotation
              from our Marsa team.
            </p>
            <div className="mt-8">
              <QuoteForm defaultCategory={category.slug} />
            </div>
          </aside>
        </div>
      </section>

      <CTASection
        headline={`Need ${category.shortTitle} in Malta?`}
        description="Speak with our team for stock availability, technical support, and B2B pricing."
      />
    </article>
  );
}
