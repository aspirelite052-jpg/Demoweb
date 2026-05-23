# Joseph Bezzina & Co Ltd — Industrial B2B Website

Production-ready Next.js 15 website for **Joseph Bezzina & Co Ltd**, an industrial equipment and engineering supplies supplier in Marsa, Malta.

**Live domain:** [https://jbezzina.store](https://jbezzina.store)

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (minimal fade-in motion)
- **Shadcn-style UI** (Button, Input, Card, Label, Textarea)
- **Lucide Icons**
- SEO: metadata, Open Graph, JSON-LD (LocalBusiness, WebSite, Breadcrumbs), sitemap, robots

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, global SEO
│   ├── page.tsx            # Homepage
│   ├── globals.css
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── not-found.tsx
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── quote/page.tsx
│   └── products/
│       ├── page.tsx
│       └── [slug]/page.tsx # Category pages (SSG)
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── sections/           # Hero, CTA, ProductGrid, etc.
│   ├── products/           # CategoryCard, CategoryPageContent
│   ├── forms/              # ContactForm, QuoteForm
│   ├── seo/                # JsonLd, Breadcrumbs
│   └── ui/                 # Shadcn UI primitives
└── lib/
    ├── site.ts             # Company config
    ├── products.ts         # Categories & content
    ├── seo.ts              # Metadata helper
    └── utils.ts
public/
└── robots.txt
```

## Pages & Routes

| Route | Purpose |
|-------|---------|
| `/` | Homepage |
| `/about` | Company history & values |
| `/products` | Product category hub |
| `/products/fasteners-malta` | Fasteners category |
| `/products/engineering-tools-malta` | Engineering tools |
| `/products/industrial-hardware-malta` | Industrial hardware |
| `/products/workshop-equipment-malta` | Workshop equipment |
| `/products/mechanical-components-malta` | Mechanical components |
| `/products/engineering-consumables-malta` | Engineering consumables |
| `/contact` | Contact form & map |
| `/quote` | Quote request form |

## Getting Started

### Prerequisites

- Node.js 18.18+ (recommended: 20 LTS)
- npm

### Install & Run

```bash
cd Demoweb
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## Production deployment

See **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** for full Vercel + Resend setup.

### Quick start

```bash
cp .env.example .env.local
# Add RESEND_API_KEY, RESEND_FROM_EMAIL, QUOTE_NOTIFICATION_EMAILS
npm install
npm run dev
```

### Environment variables

| Variable | Purpose |
|----------|---------|
| `RESEND_API_KEY` | Resend API key |
| `RESEND_FROM_EMAIL` | Verified sender address |
| `QUOTE_NOTIFICATION_EMAILS` | Sales inbox(es), comma-separated |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL |

### Quote request system

- **3-step wizard:** categories → contact & requirements → review & files
- **API:** `POST /api/quote` (multipart) · `POST /api/contact` (JSON)
- **Email:** Resend with HTML templates + customer confirmation
- **Anti-spam:** honeypot, timing check, rate limiting
- **Files:** up to 3 attachments, 4 MB each

### Deploy to Vercel

1. Push to Git and import on [vercel.com/new](https://vercel.com/new).
2. Add all variables from `.env.example` in project settings.
3. Deploy — region defaults to `fra1` (EU) in `vercel.json`.
4. Add domain `jbezzina.store`.

### Post-deploy checklist

- [ ] Verify Resend domain DNS
- [ ] Test quote + contact forms on production
- [ ] Add `/public/og-image.jpg`
- [ ] Update Google Maps embed in `src/lib/site.ts`
- [ ] Submit sitemap in Google Search Console

## SEO Configuration

Full SEO documentation: [`docs/SEO.md`](docs/SEO.md)

- **Keywords:** `src/lib/keywords.ts` (Malta-focused clusters per page)
- **Metadata:** `src/lib/seo.ts` (canonical, hreflang, Open Graph, geo tags)
- **Schema:** `src/lib/schema.ts` + `src/components/seo/JsonLd.tsx`
- **FAQs:** `src/lib/faqs.ts` (FAQPage schema on home + contact)
- **Categories:** `src/lib/products.ts` (`h1`, `seoTitle`, `seoDescription`, `keywords`)

Edit `src/lib/site.ts` for NAP, geo coordinates, and map links.

## Forms (Production)

Forms currently show a client-side success state. For production:

1. Use [Formspree](https://formspree.io), [Resend](https://resend.com), or a Next.js Route Handler.
2. Update `ContactForm.tsx` and `QuoteForm.tsx` to POST to your endpoint.
3. Send notifications to `jason@jbezzina.com` and `clayton@jbezzina.com`.

## Design System

| Token | Value |
|-------|-------|
| Primary | `#0F172A` |
| Secondary | `#475569` |
| Accent | `#F97316` |
| Background | `#F8FAFC` |
| Heading font | Montserrat |
| Body font | Inter |

## License

Proprietary — Joseph Bezzina & Co Ltd.
