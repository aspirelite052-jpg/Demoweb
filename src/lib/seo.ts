import type { Metadata } from "next";
import { siteConfig } from "./site";

export interface PageSeoOptions {
  /** Page title without site suffix (template adds brand). */
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  /** Set false for utility pages */
  index?: boolean;
  /** Override Open Graph type */
  ogType?: "website" | "article";
}

const TITLE_TEMPLATE = `%s | ${siteConfig.shortName}`;

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      "Industrial Equipment & Engineering Supplies Malta | Joseph Bezzina & Co Ltd",
    template: TITLE_TEMPLATE,
  },
  description: siteConfig.description,
  applicationName: siteConfig.shortName,
  authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  category: "Industrial Supplies",
  classification: "Business",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.legalName,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.legalName} — industrial equipment supplier in Marsa, Malta`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.legalName,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  other: {
    "geo.region": "MT",
    "geo.placename": "Marsa",
    "geo.position": `${siteConfig.geo.latitude};${siteConfig.geo.longitude}`,
    ICBM: `${siteConfig.geo.latitude}, ${siteConfig.geo.longitude}`,
  },
};

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = siteConfig.ogImage,
  index = true,
  ogType = "website",
}: PageSeoOptions): Metadata {
  const url = `${siteConfig.url}${path}`;
  const uniqueKeywords = [...new Set(keywords)].slice(0, 20);

  return {
    title,
    description,
    keywords: uniqueKeywords.length > 0 ? uniqueKeywords : undefined,
    alternates: {
      canonical: url,
      languages: {
        "en-MT": url,
        en: url,
      },
    },
    openGraph: {
      type: ogType,
      locale: siteConfig.locale,
      url,
      title,
      description,
      siteName: siteConfig.legalName,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${title} — ${siteConfig.shortName}, Malta`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: index
      ? rootMetadata.robots
      : { index: false, follow: false },
  };
}
