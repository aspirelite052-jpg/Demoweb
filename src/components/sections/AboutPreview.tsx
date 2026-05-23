import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=75";

export function AboutPreview() {
  return (
    <section
      className="section-padding bg-surface"
      aria-labelledby="about-preview-heading"
    >
      <div className="container-industrial">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <figure className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-industrial-lg border border-steel-200 shadow-industrial-lg">
              <Image
                src={ABOUT_IMAGE}
                alt="Industrial warehouse in Marsa Malta stocking engineering supplies, fasteners, and workshop equipment"
                fill
                loading="lazy"
                quality={75}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <figcaption className="mt-4 border-l-2 border-accent pl-4 text-sm text-muted">
              Marsa Industrial Area · Serving Malta&apos;s engineering sector
            </figcaption>
          </figure>

          <div className="order-1 lg:order-2">
            <p className="section-eyebrow">About us</p>
            <h2
              id="about-preview-heading"
              className="section-heading text-balance"
            >
              Trusted Industrial Supply in Malta
            </h2>
            <p className="mt-6 text-muted leading-relaxed">
              Joseph Bezzina &amp; Co Ltd has built a reputation for supplying
              reliable industrial equipment and engineering products to businesses
              across Malta. Based in the Marsa Industrial Area, we support
              contractors, workshops, shipyards, factories, and maintenance teams.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Our focus is dependable stock, technical understanding, and
              responsive service — the fundamentals industrial buyers expect from
              an established engineering distributor.
            </p>
            <Button asChild variant="outline" size="lg" className="mt-10">
              <Link href="/about">
                Company overview
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
