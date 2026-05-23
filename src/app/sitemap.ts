import type { MetadataRoute } from "next";
import { productCategories } from "@/lib/products";
import { siteConfig } from "@/lib/site";

const LAST_MOD = new Date("2026-05-23");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/products", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/quote", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  ].map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    lastModified: LAST_MOD,
    changeFrequency,
    priority,
  }));

  const productRoutes: MetadataRoute.Sitemap = productCategories.map(
    (category) => ({
      url: `${baseUrl}/products/${category.slug}`,
      lastModified: LAST_MOD,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })
  );

  return [...staticRoutes, ...productRoutes];
}
