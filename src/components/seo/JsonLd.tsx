import {
  buildBreadcrumbSchema,
  buildCategoryServiceSchema,
  buildContactPageSchema,
  buildFaqSchema,
  buildItemListSchema,
  buildSiteGraph,
  type FaqItem,
} from "@/lib/schema";
import type { ProductCategory } from "@/lib/products";

function JsonLdScript({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function SiteGraphJsonLd() {
  return <JsonLdScript data={buildSiteGraph()} />;
}

interface BreadcrumbItem {
  name: string;
  url: string;
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  return <JsonLdScript data={buildBreadcrumbSchema(items)} />;
}

export function FaqJsonLd({ faqs }: { faqs: FaqItem[] }) {
  if (faqs.length === 0) return null;
  return <JsonLdScript data={buildFaqSchema(faqs)} />;
}

export function ProductItemListJsonLd({
  categories,
}: {
  categories: Pick<ProductCategory, "title" | "slug" | "description">[];
}) {
  return <JsonLdScript data={buildItemListSchema(categories)} />;
}

export function CategoryServiceJsonLd({
  category,
}: {
  category: ProductCategory;
}) {
  return <JsonLdScript data={buildCategoryServiceSchema(category)} />;
}

export function ContactPageJsonLd() {
  return <JsonLdScript data={buildContactPageSchema()} />;
}

/** @deprecated Use SiteGraphJsonLd — kept for gradual migration */
export function LocalBusinessJsonLd() {
  return <SiteGraphJsonLd />;
}

export function WebSiteJsonLd() {
  return null;
}
