import type { Metadata } from "next";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { CTASection } from "@/components/sections/CTASection";
import { FeatureCards } from "@/components/sections/FeatureCards";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { TrustBar } from "@/components/sections/TrustBar";
import { FaqJsonLd } from "@/components/seo/JsonLd";
import { FaqSection } from "@/components/seo/FaqSection";
import { LocalSeoSection } from "@/components/seo/LocalSeoSection";
import { homeFaqs } from "@/lib/faqs";
import { homeKeywords } from "@/lib/keywords";
import { whyChooseUs } from "@/lib/products";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Industrial Equipment & Engineering Supplies Malta",
  description:
    "Joseph Bezzina & Co Ltd — industrial equipment, fasteners, engineering tools, and workshop hardware in Malta. B2B supplier in Marsa for contractors, shipyards, factories, and workshops.",
  path: "/",
  keywords: homeKeywords,
});

export default function HomePage() {
  return (
    <>
      <FaqJsonLd faqs={homeFaqs} />
      <HeroSection />
      <TrustBar />
      <AboutPreview />
      <ProductGrid />
      <FeatureCards
        title="Why Choose Joseph Bezzina & Co"
        subtitle="Industrial buyers across Malta rely on consistent supply and professional service."
        features={whyChooseUs}
      />
      <LocalSeoSection />
      <FaqSection
        title="Industrial Supply in Malta — Common Questions"
        faqs={homeFaqs}
      />
      <CTASection />
    </>
  );
}
