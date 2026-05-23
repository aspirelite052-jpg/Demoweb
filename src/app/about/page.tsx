import Image from "next/image";
import Link from "next/link";
import { Building2, MapPin, Users, Wrench } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/seo/PageHeader";
import { CTASection } from "@/components/sections/CTASection";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { aboutKeywords } from "@/lib/keywords";
import { createPageMetadata } from "@/lib/seo";
import { fullAddressLine } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "About Us — Industrial Supplier Malta",
  description:
    "About Joseph Bezzina & Co Ltd — established industrial equipment and engineering supplies distributor in Marsa, Malta. Serving workshops, contractors, shipyards, and manufacturers.",
  path: "/about",
  keywords: aboutKeywords,
});

const values = [
  {
    icon: Building2,
    title: "Established Local Presence",
    description:
      "Operating from the Marsa Industrial Area, we understand Malta's industrial landscape and supply requirements.",
  },
  {
    icon: Wrench,
    title: "Engineering Expertise",
    description:
      "Technical product knowledge across fasteners, tools, hardware, and workshop equipment for professional buyers.",
  },
  {
    icon: Users,
    title: "Long-Term Relationships",
    description:
      "We build trust through consistent supply, honest communication, and support for recurring project needs.",
  },
  {
    icon: MapPin,
    title: "Malta-Wide Service",
    description:
      "Supporting contractors, shipyards, factories, workshops, and maintenance teams across the Maltese islands.",
  },
];

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c3?w=800&q=75";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Joseph Bezzina & Co Ltd"
        title="About Our Industrial Supply Business in Malta"
        description="A trusted engineering distributor delivering industrial products and equipment to Malta's professional trades and manufacturing sector."
        breadcrumbs={[{ label: "About" }]}
      />

      <section
        className="section-padding bg-background"
        aria-labelledby="company-overview-heading"
      >
        <div className="container-industrial grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2
              id="company-overview-heading"
              className="font-heading text-2xl font-bold text-primary"
            >
              Company Overview
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Joseph Bezzina &amp; Co Ltd is a traditional industrial supplier and
              engineering distributor based in Marsa, Malta. For decades, we have
              supported businesses that depend on reliable access to fasteners,
              tools, hardware, workshop equipment, and mechanical components.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Our customers include engineering companies, contractors, workshops,
              shipyards, factories, and maintenance teams. We focus on what matters
              to industrial buyers: stock availability, product quality, technical
              clarity, and responsive quotations.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              We are a working B2B supplier built for professionals who need
              equipment and parts that perform in demanding Maltese industrial
              environments.
            </p>
          </div>
          <figure className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src={ABOUT_IMAGE}
              alt="Engineering workshop in Malta with industrial tools supplied by Joseph Bezzina & Co Ltd, Marsa"
              fill
              loading="lazy"
              quality={75}
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </figure>
        </div>
      </section>

      <section
        className="section-padding border-t border-border bg-surface"
        aria-labelledby="values-heading"
      >
        <div className="container-industrial">
          <h2
            id="values-heading"
            className="text-center font-heading text-2xl font-bold text-primary"
          >
            What We Stand For
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {values.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title}>
                  <CardHeader>
                    <div
                      className="mb-2 flex h-10 w-10 items-center justify-center rounded-md bg-primary text-accent"
                      aria-hidden
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle as="h3">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {item.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="section-padding-sm border-y border-steel-700 bg-steel-800 text-primary-foreground"
        aria-labelledby="visit-heading"
      >
        <div className="container-industrial text-center">
          <p className="section-eyebrow mx-auto w-fit text-accent">
            Visit us
          </p>
          <h2 id="visit-heading" className="font-heading text-2xl font-bold md:text-heading-lg">
            Marsa Industrial Area Premises
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-steel-300">{fullAddressLine}</p>
          <Button asChild variant="cta" size="lg" className="mt-10">
            <Link href="/contact">Contact &amp; Directions</Link>
          </Button>
        </div>
      </section>

      <CTASection />
    </>
  );
}
