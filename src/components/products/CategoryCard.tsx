import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface CategoryCardProps {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export function CategoryCard({ slug, title, description, icon: Icon }: CategoryCardProps) {
  return (
    <Card className="group flex h-full flex-col border-steel-200 hover:border-steel-300 hover:shadow-industrial-lg">
      <CardHeader>
        <div
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-industrial border border-steel-200 bg-steel-50 text-accent transition-colors group-hover:border-accent/30 group-hover:bg-accent-muted"
          aria-hidden
        >
          <Icon className="h-6 w-6" strokeWidth={1.75} />
        </div>
        <CardTitle as="h3">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto border-t border-steel-100 pt-4 sm:pt-5">
        <Link
          href={`/products/${slug}`}
          title={`${title} in Malta — industrial supplier`}
          className="inline-flex min-h-[44px] items-center gap-2 font-heading text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
        >
          View range
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      </CardContent>
    </Card>
  );
}
