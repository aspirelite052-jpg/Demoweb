import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategoryCard } from "@/components/products/CategoryCard";
import { homeCategoryCards } from "@/lib/products";
import { Button } from "@/components/ui/button";

interface ProductGridProps {
  title?: string;
  subtitle?: string;
  showViewAll?: boolean;
}

export function ProductGrid({
  title = "Industrial Product Categories",
  subtitle = "Engineering supplies and industrial hardware for Malta's workshops, contractors, and manufacturers.",
  showViewAll = true,
}: ProductGridProps) {
  return (
    <section
      className="section-padding bg-background"
      aria-labelledby="product-grid-heading"
    >
      <div className="container-industrial">
        <div className="flex flex-col justify-between gap-8 border-b border-steel-200 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="section-eyebrow">Product range</p>
            <h2 id="product-grid-heading" className="section-heading text-balance">
              {title}
            </h2>
            <p className="section-lead">{subtitle}</p>
          </div>
          {showViewAll && (
            <Button asChild variant="outline" size="lg" className="shrink-0">
              <Link href="/products">
                All categories
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
          )}
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {homeCategoryCards.map((category) => (
            <CategoryCard key={category.slug} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
}
