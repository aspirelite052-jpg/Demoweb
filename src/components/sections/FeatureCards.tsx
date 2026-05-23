import type { LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

interface FeatureCardsProps {
  title: string;
  subtitle?: string;
  features: Feature[];
}

export function FeatureCards({ title, subtitle, features }: FeatureCardsProps) {
  return (
    <section
      className="section-padding border-t border-steel-200 bg-steel-50"
      aria-labelledby="features-heading"
    >
      <div className="container-industrial">
        <div className="max-w-3xl">
          <p className="section-eyebrow">Why choose us</p>
          <h2 id="features-heading" className="section-heading text-balance">
            {title}
          </h2>
          {subtitle && <p className="section-lead">{subtitle}</p>}
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="industrial-panel-accent h-full bg-surface"
              >
                <CardHeader className="pb-2">
                  <span
                    className="font-heading text-[11px] font-bold tabular-nums text-steel-400"
                    aria-hidden
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div
                    className="mt-3 flex h-10 w-10 items-center justify-center rounded-industrial border border-steel-200 bg-steel-50 text-accent"
                    aria-hidden
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <CardTitle as="h3" className="mt-4 text-base">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
