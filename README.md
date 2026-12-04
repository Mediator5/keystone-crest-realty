# Keystone Crest Realty

A concept website for a luxury real estate agency, built with **Next.js 16 (App Router)**, **Tailwind CSS 4**, **Framer Motion** and **Lenis** smooth scrolling. It includes featured listings, property search, listing pages and lead forms that send email.

## Quick start

```bash
npm install
cp .env.example .env.local   # then add your SMTP details and inbox addresses
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

The site deploys to Vercel as-is. Add the same environment variables in the Vercel project settings.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: cinematic hero with search, market ticker, featured homes, pinned horizontal collections, stats, process, advisors, testimonials, valuation form |
| `/properties` | Search and filter by market, type, price, bedrooms and keyword, with sorting. Filters are kept in the URL so searches can be shared |
| `/properties/[slug]` | Listing page: gallery with lightbox, key facts, description, amenities, mortgage calculator, listing advisor, sticky viewing request form, similar homes |
| `/sell` | Seller page with marketing pillars and a full valuation form |
| `/about` | Story, values, milestones timeline and the advisor team |
| `/contact` | Tabbed viewing request / general inquiry form, office details and map. `/contact?inquiry=viewing` opens the viewing tab |

## Forms and email routing

All forms post to `src/app/api/inquiry/route.ts`. It validates input with Zod, filters bots with a hidden honeypot field, rate-limits by IP and sends mail through SMTP (Nodemailer).

| Form | Where it appears | Delivered to |
| --- | --- | --- |
| Viewing request | Every listing page, Contact page | `VIEWINGS_TO_EMAIL` (+ listing agent when `CC_LISTING_AGENT=true`) |
| General inquiry | Contact page | `CONTACT_TO_EMAIL` |
| Home valuation | Home page, Sell page | `VALUATIONS_TO_EMAIL` |
| Private previews (newsletter) | Footer | `NEWSLETTER_TO_EMAIL` |

Any blank address falls back to `LEADS_TO_EMAIL`. Separate several addresses with commas. Each team email has **Reply-To** set to the visitor, so hitting Reply answers them directly. Visitors also get a branded confirmation email unless `SEND_AUTOREPLY=false`.

During `npm run dev` with no SMTP settings, submissions succeed and the email is printed to the terminal, so you can test the forms right away.

**Gmail / Google Workspace:** use `smtp.gmail.com`, port `465`, `SMTP_SECURE=true`, and an [App Password](https://support.google.com/accounts/answer/185833) for `SMTP_PASS`.

## Editing content

- **Listings, advisors, testimonials:** `src/lib/properties.ts`
- **Company details, phone, offices, markets, photo IDs:** `src/lib/site.ts`
- **Colors and fonts:** the `@theme` block in `src/app/globals.css`

Images come from Unsplash (`images.unsplash.com`) and are optimized by `next/image`. To use your own photos, put them in `public/` and change the `img()` calls, or add your CDN host to `next.config.ts`.

## Motion system

Reusable pieces live in `src/components/motion/index.tsx`:

- `SplitText`: word-by-word masked headline reveal (wrap words in `*asterisks*` for a gold italic accent)
- `ScrollText`: words light up one by one as you scroll
- `ParallaxImage`: parallax drift with a clip-path reveal
- `Reveal`, `RevealGroup` and `RevealItem`: staggered fade-and-rise on scroll
- `Counter`, `Marquee`, `Magnetic` and `ScrollProgress`

Section-level effects include the pinned hero with rounding corners, the horizontal-scroll collections (`sections/Collections.tsx`), stacked sticky process cards (`sections/Process.tsx`), a curtain page transition (`app/template.tsx`) and Lenis smooth scrolling (`components/SmoothScroll.tsx`). All motion respects the visitor's "reduce motion" setting.
