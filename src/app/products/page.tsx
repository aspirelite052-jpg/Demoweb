import type { Metadata } from "next";
import { ProductItemListJsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/seo/PageHeader";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { CTASection } from "@/components/sections/CTASection";
import { LocalSeoSection } from "@/components/seo/LocalSeoSection";
import { productsHubKeywords } from "@/lib/keywords";
import { productCategories } from "@/lib/products";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Industrial Products & Engineering Supplies Malta",
  description:
    "Browse industrial product categories in Malta — fasteners, engineering tools, hardware, workshop equipment, mechanical components, and consumables. Joseph Bezzina & Co Ltd, Marsa.",
  path: "/products",
  keywords: productsHubKeywords,
});

export default function ProductsPage() {
  return (
    <>
      <ProductItemListJsonLd categories={productCategories} />
      <PageHeader
        eyebrow="Product Categories"
        title="Industrial Products & Engineering Supplies in Malta"
        description="Browse our core supply categories. For specifications, stock availability, and B2B pricing, submit a quote request or contact our Marsa sales team."
        breadcrumbs={[{ label: "Products" }]}
      />
      <ProductGrid showViewAll={false} />
      <LocalSeoSection variant="compact" />
      <CTASection />
    </>
  );
}
