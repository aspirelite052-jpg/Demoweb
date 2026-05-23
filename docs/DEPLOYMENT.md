# Production deployment — Vercel

## Prerequisites

- [Vercel](https://vercel.com) account
- [Resend](https://resend.com) account with verified domain `jbezzina.store`
- Git repository connected to Vercel

## Environment variables

Copy `.env.example` to `.env.local` for local testing.

| Variable | Required | Description |
|----------|----------|-------------|
| `RESEND_API_KEY` | Yes | Resend API key |
| `RESEND_FROM_EMAIL` | Yes | Verified sender (e.g. `quotes@jbezzina.store`) |
| `QUOTE_NOTIFICATION_EMAILS` | Yes | Comma-separated sales inboxes |
| `CONTACT_NOTIFICATION_EMAILS` | No | Defaults to quote emails |
| `NEXT_PUBLIC_SITE_URL` | Yes (prod) | `https://jbezzina.store` |
| `QUOTE_RATE_LIMIT_PER_HOUR` | No | Default `8` |

In Vercel: **Project → Settings → Environment Variables** — add for Production, Preview, and Development.

## Deploy steps

1. Push code to GitHub/GitLab/Bitbucket.
2. Import project in Vercel (Next.js auto-detected).
3. Set environment variables.
4. Deploy.
5. Add custom domain `jbezzina.store` and configure DNS.
6. In Resend, verify domain DNS records.
7. Submit sitemap in Google Search Console.

## Resend setup

1. Add domain `jbezzina.store` in Resend → Domains.
2. Add DNS records (SPF, DKIM) to your DNS provider.
3. Use `RESEND_FROM_EMAIL=quotes@jbezzina.store` (or `onboarding@resend.dev` for testing only).
4. Send a test quote from `/quote` after deploy.

## Quote system

- **Route:** `POST /api/quote` (multipart: fields + files)
- **Contact:** `POST /api/contact` (JSON)
- **Anti-spam:** honeypot, minimum fill time (3s), per-IP rate limit
- **Files:** max 3 × 4 MB — PDF, Office, images, CSV, TXT

For stricter rate limiting across all Vercel instances, add [Vercel KV](https://vercel.com/docs/storage/vercel-kv) or Upstash Redis and replace `src/lib/rate-limit.ts`.

## Performance checklist

- Images use Next.js `Image` with AVIF/WebP (`next.config.ts`)
- Quote wizard lazy-loaded via `dynamic()` on `/quote`
- `loading.tsx` route skeletons
- Static pages pre-rendered at build time

## Local production test

```bash
cp .env.example .env.local
# Fill in Resend values
npm run build
npm start
```

## Troubleshooting

| Issue | Fix |
|-------|-----|
| 503 on form submit | Missing `RESEND_API_KEY` or `RESEND_FROM_EMAIL` |
| Email not received | Check Resend dashboard, domain verification, spam folder |
| 429 Too many requests | Rate limit — wait or increase `QUOTE_RATE_LIMIT_PER_HOUR` |
| File upload fails | Keep total payload under ~4.5 MB on Vercel Hobby |
