import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { BreadcrumbJsonLd } from "./JsonLd";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const jsonLdItems = [
    { name: "Home", url: siteConfig.url },
    ...items.map((item) => ({
      name: item.label,
      url: item.href ? `${siteConfig.url}${item.href}` : siteConfig.url,
    })),
  ];

  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <BreadcrumbJsonLd items={jsonLdItems} />
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted">
        <li>
          <Link
            href="/"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center transition-colors hover:text-accent"
          >
            <Home className="h-4 w-4" aria-hidden />
            <span className="sr-only">Home</span>
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-steel-400" aria-hidden />
            {item.href && index < items.length - 1 ? (
              <Link
                href={item.href}
                className="min-h-[44px] inline-flex items-center py-2 transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className="py-2 font-semibold text-primary"
                aria-current="page"
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
