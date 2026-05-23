# SEO Architecture — Joseph Bezzina & Co Ltd

## Malta keyword strategy

Primary clusters live in `src/lib/keywords.ts`:

- **Core:** industrial equipment, engineering supplies, industrial hardware (Malta)
- **Local:** Marsa Industrial Area, industrial supplier Marsa
- **Product:** fasteners, tools, workshop equipment, bearings, consumables
- **Audience:** B2B, contractors, shipyards, factories

Each page receives a focused keyword set (max ~20) via `createPageMetadata()` — avoid duplicating the full list on every URL.

## Technical SEO checklist

| Item | Implementation |
|------|----------------|
| Canonical URLs | `alternates.canonical` per page in `src/lib/seo.ts` |
| hreflang | `en-MT` + `en` in metadata alternates |
| Sitemap | `src/app/sitemap.ts` — priorities for home, products, categories |
| robots | `src/app/robots.ts` + `public/robots.txt` with `host` |
| Manifest | `src/app/manifest.ts` |
| Geo meta | `geo.region`, `geo.position`, `ICBM` in root metadata |
| JSON-LD | `@graph`: Organization + LocalBusiness + HardwareStore + WebSite |
| FAQ schema | Homepage + contact (`src/lib/faqs.ts`) |
| ItemList | Products hub |
| Service + OfferCatalog | Each product category page |
| ContactPage | Contact page |

## Schema graph

```
Organization (#organization)
    ↑ parentOrganization
LocalBusiness + HardwareStore (#localbusiness)
WebSite (#website) → publisher → Organization
```

## Heading hierarchy

- **One H1 per page** (hero, PageHeader, or category `h1` field)
- **H2** for major sections
- **H3** for cards/subcategories (`CardTitle as="h3"`)

## Core Web Vitals

- Hero: server-rendered, `priority` + `fetchPriority="high"`, AVIF/WebP, blur placeholder
- Fonts: subset weights, `display: swap`, preload
- Images: `loading="lazy"` below fold, explicit `sizes`
- No Framer Motion on LCP hero (CSS fade-in only)
- `compress: true`, security/cache headers in `next.config.ts`

## Post-launch

1. Add `/public/og-image.jpg` (1200×630)
2. Replace Google Maps embed with exact Place ID coordinates
3. Google Search Console: verify domain, submit sitemap
4. Google Business Profile: match NAP with `src/lib/site.ts`
5. Replace Unsplash URLs with owned, compressed WebP in `/public/images/`
