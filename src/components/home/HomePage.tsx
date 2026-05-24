import Link from "next/link";

/* ─── Inline SVG icons (no external deps) ─── */

function IconShield() {
  return (
    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9 12l2 2 4-4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconTruck() {
  return (
    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3 6h11v9H3V6zm11 2h4l3 3v4h-7V8z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="7.5" cy="17.5" r="1.5" fill="currentColor" />
      <circle cx="17.5" cy="17.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

function IconHeadset() {
  return (
    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 14v-2a8 8 0 0116 0v2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <rect x="2" y="14" width="5" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
      <rect x="17" y="14" width="5" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

function IconBoxes() {
  return (
    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 8l8-4 8 4-8 4-8-4zm0 0v8l8 4 8-4V8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconPowerTool() {
  return (
    <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M14 4h-4v4H6v4h4v8h4v-8h4v-4h-4V4z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconSafety() {
  return (
    <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3L4 7v6c0 4.5 3.5 8 8 9 4.5-1 8-4.5 8-9V7l-8-4z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function IconHydraulic() {
  return (
    <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="5" y="4" width="14" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 10v4M8 18h8M12 14v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconElectrical() {
  return (
    <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M13 2L5 14h6l-1 8 8-14h-6l1-6z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const TRUST_BADGES = [
  { icon: IconShield, label: "Certified Industrial Supplier" },
  { icon: IconTruck, label: "Fast EU Shipping" },
  { icon: IconHeadset, label: "Technical Support" },
  { icon: IconBoxes, label: "Bulk Order Discounts" },
] as const;

// TODO: Map href values to your product catalog / CMS category IDs
const FEATURED_CATEGORIES = [
  {
    name: "Power Tools",
    href: "/products/engineering-tools-malta",
    icon: IconPowerTool,
    description: "Grinders, drills, and workshop power equipment.",
  },
  {
    name: "Safety Equipment",
    href: "/products/workshop-equipment-malta",
    icon: IconSafety,
    description: "PPE, signage, and site safety essentials.",
  },
  {
    name: "Hydraulics",
    href: "/products/industrial-hardware-malta",
    icon: IconHydraulic,
    description: "Hoses, fittings, pumps, and fluid power parts.",
  },
  {
    name: "Electrical",
    href: "/products/mechanical-components-malta",
    icon: IconElectrical,
    description: "Cables, connectors, and industrial electrical supply.",
  },
] as const;

// TODO: Connect to your product data source here — replace with API/CMS fetch
const BEST_SELLERS = [
  {
    id: "bs-1",
    name: "Heavy-Duty Angle Grinder 1100W",
    price: "€189.00",
    sku: "PWR-AG-1100",
  },
  {
    id: "bs-2",
    name: "Industrial Safety Helmet — EN397",
    price: "€34.50",
    sku: "SAF-HLM-EN397",
  },
  {
    id: "bs-3",
    name: "Hydraulic Hose Assembly Kit 2SN",
    price: "€124.00",
    sku: "HYD-HOS-2SN",
  },
  {
    id: "bs-4",
    name: "3-Phase Motor Starter Panel 32A",
    price: "€412.00",
    sku: "ELC-MS-32A",
  },
] as const;

const WHY_CHOOSE = [
  {
    title: "Quality Guaranteed",
    description:
      "Sourced from trusted manufacturers with full traceability for engineering applications.",
  },
  {
    title: "Expert Advice",
    description:
      "Technical staff who understand industrial specs, compatibility, and site requirements.",
  },
  {
    title: "Fast Delivery",
    description:
      "Reliable dispatch across Malta and EU for workshop, factory, and project deadlines.",
  },
] as const;

const FOOTER_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  // TODO: Create policy pages or link to CMS content
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "FAQ", href: "/contact#contact-faq" },
  { label: "Privacy Policy", href: "/privacy-policy" },
] as const;

export default function HomePage() {
  return (
    <div className="bg-steel-50">
      {/* ─── HERO ─── */}
      <section
        className="relative overflow-hidden bg-steel-900 text-white"
        aria-labelledby="home-hero-heading"
      >
        <div className="container-industrial">
          <div className="grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
            <div>
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-accent">
                Joseph Bezzina &amp; Co Ltd · Malta
              </p>
              <h1
                id="home-hero-heading"
                className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
              >
                Precision Equipment for Serious Engineering
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-steel-300 sm:text-lg">
                Professional-grade tools, safety gear, hydraulics, and electrical
                supply for workshops, contractors, and industrial operations across
                Malta and the EU.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/products"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-industrial bg-accent px-8 py-3 font-heading text-sm font-semibold tracking-wide text-white transition-colors hover:bg-accent-hover"
                >
                  Browse Equipment
                </Link>
                <Link
                  href="/quote"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-industrial border-2 border-steel-500 bg-transparent px-8 py-3 font-heading text-sm font-semibold tracking-wide text-white transition-colors hover:border-steel-300 hover:bg-white/10"
                >
                  Request a Quote
                </Link>
              </div>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-industrial-lg border border-steel-700 bg-steel-800 lg:aspect-[5/4]">
              {/* Replace with industrial lifestyle image */}
              <div
                className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-steel-800 to-steel-900 p-8 text-center"
                role="img"
                aria-label="Industrial equipment hero image placeholder"
              >
                <div className="h-24 w-24 rounded-industrial border-2 border-dashed border-steel-600" />
                <p className="mt-4 text-sm font-medium text-steel-400">
                  Hero image placeholder
                </p>
                <p className="mt-1 text-xs text-steel-500">
                  Workshop / machinery photography
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TRUST BADGES ─── */}
      <section
        className="border-b border-steel-200 bg-white py-8"
        aria-label="Trust credentials"
      >
        <div className="container-industrial">
          <ul className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-stretch sm:justify-between lg:gap-6">
            {TRUST_BADGES.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex flex-1 min-w-[200px] items-center gap-4 rounded-industrial-lg border border-steel-200 bg-steel-50 px-5 py-4 shadow-industrial"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-industrial bg-steel-900 text-accent">
                  <Icon />
                </span>
                <span className="font-heading text-sm font-bold leading-snug text-steel-900">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── FEATURED CATEGORIES ─── */}
      <section
        className="section-padding-sm bg-steel-50"
        aria-labelledby="categories-heading"
      >
        <div className="container-industrial">
          <h2
            id="categories-heading"
            className="font-heading text-2xl font-bold text-steel-900 sm:text-3xl"
          >
            Featured Categories
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            Shop core equipment lines for maintenance, fabrication, and on-site
            engineering work.
          </p>
          <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {FEATURED_CATEGORIES.map(({ name, href, icon: Icon, description }) => (
              <li key={name}>
                <article className="flex h-full flex-col rounded-industrial-lg border border-steel-200 bg-white p-5 shadow-industrial transition-shadow hover:shadow-industrial-lg sm:p-6">
                  <span className="flex h-14 w-14 items-center justify-center rounded-industrial bg-steel-900 text-accent">
                    <Icon />
                  </span>
                  <h3 className="mt-4 font-heading text-base font-bold text-steel-900 sm:text-lg">
                    {name}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-muted sm:text-sm">
                    {description}
                  </p>
                  <Link
                    href={href}
                    className="mt-4 inline-flex min-h-[44px] items-center text-sm font-semibold text-accent hover:text-accent-hover"
                  >
                    Shop Now →
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── BEST SELLERS ─── */}
      <section
        className="section-padding-sm border-y border-steel-200 bg-white"
        aria-labelledby="bestsellers-heading"
      >
        <div className="container-industrial">
          <h2
            id="bestsellers-heading"
            className="font-heading text-2xl font-bold text-steel-900 sm:text-3xl"
          >
            Best Sellers
          </h2>
          <p className="mt-2 text-muted">
            Popular items ordered by workshops and industrial buyers this month.
          </p>
          {/* Connect to your product data source here */}
          <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BEST_SELLERS.map((product) => (
              <li key={product.id}>
                <article className="flex h-full flex-col overflow-hidden rounded-industrial-lg border border-steel-200 bg-steel-50 shadow-industrial">
                  {/* TODO: Replace with product.imageUrl from catalog */}
                  <div
                    className="aspect-square w-full bg-steel-200"
                    role="img"
                    aria-label={`${product.name} product image placeholder`}
                  >
                    <div className="flex h-full items-center justify-center text-xs font-medium uppercase tracking-wider text-steel-500">
                      Product image
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-steel-500">
                      SKU: {product.sku}
                    </p>
                    <h3 className="mt-1 font-heading text-sm font-bold leading-snug text-steel-900 sm:text-base">
                      {product.name}
                    </h3>
                    <p className="mt-2 font-heading text-lg font-bold text-accent">
                      {product.price}
                    </p>
                    {/* TODO: Wire to cart state / ecommerce backend — addToCart(product.id) */}
                    <button
                      type="button"
                      className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-industrial bg-steel-900 px-4 py-2 font-heading text-sm font-semibold text-white transition-colors hover:bg-steel-800"
                    >
                      Add to Cart
                    </button>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section
        className="section-padding-sm bg-steel-900 text-white"
        aria-labelledby="why-heading"
      >
        <div className="container-industrial">
          <h2
            id="why-heading"
            className="text-center font-heading text-2xl font-bold sm:text-3xl"
          >
            Why Choose Us
          </h2>
          <ul className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
            {WHY_CHOOSE.map(({ title, description }) => (
              <li key={title} className="text-center md:text-left">
                <div className="mx-auto h-1 w-12 bg-accent md:mx-0" aria-hidden />
                <h3 className="mt-4 font-heading text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-300">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── HOMEPAGE FOOTER (policy links) — site layout also renders global Footer */}
      <footer className="border-t border-steel-200 bg-steel-100 py-10">
        <div className="container-industrial">
          <nav aria-label="Footer policies">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 sm:gap-x-8">
              {FOOTER_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm font-medium text-steel-700 transition-colors hover:text-accent"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-8 text-center text-xs text-steel-500">
            © {new Date().getFullYear()} Joseph Bezzina &amp; Co Ltd. All rights
            reserved. Industrial equipment &amp; engineering supplies — Malta.
          </p>
        </div>
      </footer>
    </div>
  );
}
