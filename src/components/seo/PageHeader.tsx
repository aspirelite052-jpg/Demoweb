import { Breadcrumbs, type BreadcrumbItem } from "@/components/seo/Breadcrumbs";

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  eyebrow?: string;
}

export function PageHeader({
  title,
  description,
  breadcrumbs,
  eyebrow,
}: PageHeaderProps) {
  return (
    <header className="page-header">
      <div className="container-industrial relative">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumbs items={breadcrumbs} />
        )}
        {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
        {!eyebrow && breadcrumbs && <p className="section-eyebrow">Joseph Bezzina &amp; Co</p>}
        <h1 className="max-w-4xl text-balance font-heading text-[1.75rem] font-bold leading-tight tracking-tight text-primary sm:text-display md:text-[2.5rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
            {description}
          </p>
        )}
      </div>
    </header>
  );
}
