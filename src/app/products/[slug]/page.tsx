import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPageContent } from "@/components/products/CategoryPageContent";
import { CategoryServiceJsonLd } from "@/components/seo/JsonLd";
import { keywordClusters } from "@/lib/keywords";
import { createPageMetadata } from "@/lib/seo";
import { getCategoryBySlug, productCategories } from "@/lib/products";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return productCategories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return { title: "Product Not Found", robots: { index: false, follow: false } };
  }

  return createPageMetadata({
    title: category.seoTitle,
    description: category.seoDescription,
    path: `/products/${category.slug}`,
    keywords: [...category.keywords, ...keywordClusters.local.slice(0, 2)],
  });
}

export default async function ProductCategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  return (
    <>
      <CategoryServiceJsonLd category={category} />
      <CategoryPageContent category={category} />
    </>
  );
}
