import type { ProductCategory } from "@/lib/products";
import { siteConfig } from "@/lib/site";

export interface FaqItem {
  question: string;
  answer: string;
}

const ORG_ID = `${siteConfig.url}/#organization`;
const LOCAL_BUSINESS_ID = `${siteConfig.url}/#localbusiness`;
const WEBSITE_ID = `${siteConfig.url}/#website`;

export function buildOrganizationNode() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.legalName,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.ogImage}`,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    description: siteConfig.description,
    email: siteConfig.emails,
    telephone: siteConfig.phones,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
      addressRegion: siteConfig.address.region,
    },
    areaServed: siteConfig.serviceAreas.map((area) => ({
      "@type": "AdministrativeArea",
      name: area,
    })),
    sameAs: [siteConfig.social.facebook, siteConfig.social.linkedin],
  };
}

export function buildLocalBusinessNode() {
  return {
    "@type": ["LocalBusiness", "HardwareStore"],
    "@id": LOCAL_BUSINESS_ID,
    name: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phones,
    email: siteConfig.emails,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    priceRange: "$$",
    parentOrganization: { "@id": ORG_ID },
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.countryName,
      addressRegion: siteConfig.address.region,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    openingHoursSpecification: siteConfig.openingHoursSpecification.map(
      (hours) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: hours.dayOfWeek,
        opens: hours.opens,
        closes: hours.closes,
      })
    ),
    areaServed: [
      { "@type": "Country", name: "Malta" },
      ...siteConfig.serviceAreas.map((name) => ({
        "@type": "City",
        name,
      })),
    ],
    knowsAbout: [
      "Industrial equipment",
      "Engineering supplies",
      "Fasteners",
      "Workshop tools",
      "Industrial hardware",
    ],
  };
}

export function buildWebSiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.legalName,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: { "@id": ORG_ID },
  };
}

export function buildSiteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      buildLocalBusinessNode(),
      buildWebSiteNode(),
    ],
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildItemListSchema(
  categories: Pick<ProductCategory, "title" | "slug" | "description">[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Industrial Product Categories — Malta",
    description:
      "Engineering and industrial product categories supplied by Joseph Bezzina & Co Ltd in Malta.",
    numberOfItems: categories.length,
    itemListElement: categories.map((cat, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${cat.title} Malta`,
      url: `${siteConfig.url}/products/${cat.slug}`,
      description: cat.description,
    })),
  };
}

export function buildCategoryServiceSchema(category: ProductCategory) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${category.title} Supply Malta`,
    description: category.overview,
    provider: { "@id": LOCAL_BUSINESS_ID },
    areaServed: { "@type": "Country", name: "Malta" },
    serviceType: category.title,
    url: `${siteConfig.url}/products/${category.slug}`,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${category.title} product range`,
      itemListElement: category.subcategories.map((sub, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Product",
          name: sub.name,
          description: sub.description,
          category: category.title,
        },
      })),
    },
  };
}

export function buildContactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.shortName}`,
    url: `${siteConfig.url}/contact`,
    description:
      "Contact Joseph Bezzina & Co Ltd for industrial equipment and engineering supplies in Marsa, Malta.",
    mainEntity: { "@id": LOCAL_BUSINESS_ID },
  };
}
