import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TrustStripCompact } from "@/components/sections/TrustBar";

const HERO_BLUR =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAA8A/9k=";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=75";

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-primary text-primary-foreground"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src={HERO_IMAGE}
          alt="Industrial workshop in Malta with engineering tools, machinery, and equipment supplied by Joseph Bezzina & Co Ltd"
          fill
          priority
          fetchPriority="high"
          quality={75}
          placeholder="blur"
          blurDataURL={HERO_BLUR}
          className="object-cover opacity-20"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/97 to-steel-800/90" />
        <div className="absolute inset-0 bg-grid-industrial-dark bg-grid-industrial opacity-40" />
      </div>

      <div className="container-industrial relative animate-fade-in py-24 md:py-32 lg:py-36">
        <div className="max-w-4xl">
          <p className="section-eyebrow text-accent before:bg-accent">
            <span className="text-steel-300">Joseph Bezzina &amp; Co Ltd</span>
          </p>

          <h1
            id="hero-heading"
            className="text-balance font-heading text-[2rem] font-bold leading-[1.12] tracking-tight sm:text-display md:text-display-lg"
          >
            Industrial Equipment &amp; Engineering Supplies in Malta
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-relaxed text-steel-300 md:text-xl md:leading-relaxed">
            Reliable industrial supply for workshops, contractors, manufacturers,
            and engineering professionals — from the Marsa Industrial Area.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Button asChild variant="cta" size="xl" className="w-full sm:w-auto">
              <Link href="/quote">
                Request a Quote
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </Button>
            <Button
              asChild
              variant="hero-outline"
              size="xl"
              className="w-full sm:w-auto"
            >
              <Link href="/contact">Contact Our Team</Link>
            </Button>
          </div>

          <div className="mt-14 border-t border-steel-700/80 pt-8">
            <TrustStripCompact />
          </div>
        </div>
      </div>
    </section>
  );
}
