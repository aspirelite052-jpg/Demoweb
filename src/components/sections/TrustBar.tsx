import { Award, Clock, MapPin, Truck } from "lucide-react";
import { siteConfig } from "@/lib/site";

const trustItems = [
  {
    icon: MapPin,
    label: "Marsa Industrial Area",
    detail: "Malta headquarters",
  },
  {
    icon: Award,
    label: "Established Supplier",
    detail: "Industrial & engineering B2B",
  },
  {
    icon: Truck,
    label: "Reliable Supply",
    detail: "Workshops & contractors",
  },
  {
    icon: Clock,
    label: "Business Hours",
    detail: "Mon–Fri 7:30 – 16:30",
  },
];

interface TrustBarProps {
  variant?: "light" | "dark";
}

export function TrustBar({ variant = "light" }: TrustBarProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={
        isDark
          ? "border-t border-steel-700/80 bg-steel-900/50"
          : "border-y border-steel-200 bg-steel-50"
      }
      role="list"
      aria-label="Company credentials"
    >
      <div className="container-industrial">
        <ul className="grid grid-cols-1 divide-y divide-steel-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.label}
                role="listitem"
                className={`flex items-start gap-4 px-0 py-5 sm:px-6 sm:py-6 lg:px-8 lg:first:pl-0 ${
                  isDark ? "divide-steel-700 sm:divide-steel-700" : ""
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-industrial ${
                    isDark
                      ? "bg-steel-800 text-accent"
                      : "border border-steel-200 bg-surface text-accent"
                  }`}
                  aria-hidden
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div>
                  <p
                    className={`font-heading text-sm font-bold tracking-tight ${
                      isDark ? "text-primary-foreground" : "text-primary"
                    }`}
                  >
                    {item.label}
                  </p>
                  <p
                    className={`mt-0.5 text-xs leading-relaxed ${
                      isDark ? "text-steel-400" : "text-muted"
                    }`}
                  >
                    {item.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function TrustStripCompact() {
  return (
    <p className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-wider text-steel-400">
      <span>{siteConfig.address.region}</span>
      <span className="hidden h-3 w-px bg-steel-600 sm:inline" aria-hidden />
      <span className="hidden sm:inline">B2B Industrial Supply</span>
      <span className="hidden h-3 w-px bg-steel-600 md:inline" aria-hidden />
      <span className="hidden md:inline">Malta &amp; Gozo</span>
    </p>
  );
}
