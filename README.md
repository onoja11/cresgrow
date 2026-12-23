# Cresgrow

Independent creative partner website built with React, Vite and React Router, with build-time static pre-rendering for search engines and AI crawlers.

## Run locally

```sh
npm install
npm run dev
```

## Build and verify

```sh
npm run lint
npm test
npm run build
npm run verify:seo
npx playwright install chromium
npm run test:browser
```

`npm run build` creates the client bundle, builds a server bundle with Vite, pre-renders every public route to static HTML (including unique title, description, canonical URL, Open Graph/Twitter tags and JSON-LD), writes both extensionless-ready flat `.html` files and directory `index.html` files, generates `sitemap.xml`, `robots.txt` and `404.html`, validates the result and removes the temporary server bundle. `vercel.json` enables `cleanUrls` so `/about` serves `about.html` without a redirect and canonical URLs have no trailing slash.

Browser tests serve the production build and cover 320, 390, 768, 1024 and 1440px layouts, navigation, service selection, portfolio filters and dialogs, FAQs, form validation, delivery states and axe accessibility checks. Screenshots are written to the ignored `test-results` directory. `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` can select an existing Chromium installation.

## Routes and SEO architecture

- `src/data/seo.js`: single source of truth for route metadata, canonical URLs, Open Graph/Twitter fields, JSON-LD generators, breadcrumbs and build-time `<head>` tags.
- `src/data/siteRoutes.js`: public indexable routes used for pre-rendering and `sitemap.xml`, with an explicit content `lastmod` date per route. Update the affected route's `lastmod` when its content changes; article/case-study dates come from their collection entries. Sitemap dates are not generated from the build clock.
- `src/routes.jsx`: React Router route definitions, including future article (`/insights/:slug`) and case study (`/case-studies/:slug`) templates.
- `src/pages/Home.jsx`: complete interactive homepage (hero, service accordion, portfolio filters and dialog, about, process, trust, FAQs and contact form).
- Dedicated pages: `/services`, five `/services/:id` pages, `/about`, `/work`, `/process`, `/faq`, `/contact` and a noindex `/404` fallback.
- `scripts/build.js`, `scripts/prerender.js`, `scripts/validate-seo.js`: build orchestration, static HTML generation with sitemap/robots/404 and automated SEO validation. `public/robots.txt` and `public/llms.txt` are the source files whose production URLs are rewritten to `VITE_SITE_URL` during the build.
- `public/llms.txt`: concise, factual site summary for AI answer engines.
- `src/utils/analytics.js`: privacy-friendly GA4 event helper. The GA4 tag is only injected when `VITE_GA4_MEASUREMENT_ID` is set at build time; form events exclude personal data.

### Scalable content collections

- `src/data/articles.js` and `src/pages/ArticlePage.jsx`: educational insights architecture. The collection is intentionally empty until original articles are supplied.
- `src/data/caseStudies.js` and `src/pages/CaseStudyPage.jsx`: case study architecture. The collection is intentionally empty until verified client work and approved results exist.
- Adding an item to either collection automatically creates its React route, metadata, structured data and sitemap/pre-render entry through `src/data/siteRoutes.js`, `src/routes.jsx` and `src/data/seo.js`.

## Environment variables

Server-only values (configure in your Vercel project; never use the `VITE_` prefix for secrets):

- `RESEND_API_KEY`: your Resend key.
- `CRESGROW_FROM_EMAIL`: a sender on your verified Resend domain.
- `CRESGROW_TO_EMAIL`: the confirmed agency inbox (`cresgrow.co@gmail.com` in `.env.example`).

Build-time public values:

- `VITE_SITE_URL`: canonical production origin, default `https://www.cresgrow.com`.
- `VITE_GA4_MEASUREMENT_ID`: GA4 measurement ID (`G-` plus 10 alphanumeric characters). Leave empty (or malformed) to omit analytics.
- `VITE_GOOGLE_SITE_VERIFICATION`: Google Search Console HTML meta verification value.
- `VITE_BING_SITE_VERIFICATION`: Bing Webmaster Tools `msvalidate.01` verification value.
- `VITE_INSTAGRAM_URL`, `VITE_LINKEDIN_URL`, `VITE_X_URL`: verified HTTPS social profiles; blank values are omitted from the footer and Organization `sameAs`.

See `.env.example`. Rebuild after changing any `VITE_` value because these are injected at build time.

## Inquiry delivery

The Vercel function in `api/inquiry.js` validates the request and sends a plain-text email through Resend. Configure the three server-only variables above in the Vercel project's server environment. Never put email API keys in `VITE_` variables. Redeploy after setting server environment variables. Configure rate limiting in your hosting provider for the public `/api/inquiry` endpoint before public promotion.

Vite's local development/preview server does not execute Vercel functions. Use `vercel dev` to test the real handler locally with credentials. Without a working handler or delivery credentials, the form preserves the brief and clearly offers an email draft and a text download; it never claims the inquiry was sent. The browser suite mocks email delivery, and the API tests mock the provider; no real emails are sent by tests.

## Content and launch details

- `cresgrow.co@gmail.com` is the confirmed business contact email and is used in visible contact points, metadata, structured data, `public/llms.txt`, `.env.example` and `CRESGROW_TO_EMAIL`. Confirm the inbox is monitored before launch. If changing it, update `src/data/seo.js`, `src/components/Layout/Footer.jsx`, `src/pages/Home.jsx`, `src/pages/Contact.jsx`, `src/pages/FAQ.jsx`, `src/components/UI/InquiryForm.jsx`, `public/llms.txt`, `.env.example`, `index.html` and `CRESGROW_TO_EMAIL`.
- Cresgrow is based in Abuja, Nigeria (confirmed by the business). The footer, About page, Home/Contact copy, `public/llms.txt` and Organization structured data use Abuja. The Organization `PostalAddress` declares `addressLocality: Abuja` and `addressCountry: NG`; no street address is invented.
- `public/videos/video1.mp4` is the supplied Cresgrow AI video example featuring Tangem (43 seconds, 640×360). Its poster is a frame from the clip. It loads only when the project dialog opens and uses native controls with inline mobile playback. No client relationship or campaign results are claimed. A visual description accompanies the film; an approved audio transcript/caption file was not supplied and should be added for spoken-audio accessibility.
- FORME and STILL STUDIO are explicitly labelled self-initiated concepts. They are not claims of commissioned client work or measured results.
- The trust section intentionally contains no invented testimonials, logos, statistics or awards. Replace it with approved real material when available.
- Office hours, phone number, specific prices, fixed timelines, named software platforms and guarantees are intentionally not invented in copy or schema.
- The site is pre-rendered to static HTML for every public route. `vercel.json` keeps API and static files intact without a catch-all rewrite. Unknown URLs are served by `dist/404.html` with a noindex meta tag on hosts that honour `404.html`.

## Assets

Landscape photography: [Unsplash source](https://unsplash.com/photos/1464822759023-fed622ff2c3b) / downloaded from `images.unsplash.com/photo-1464822759023-fed622ff2c3b` at 1920px, quality 85. Photography illustrates creative direction, not a client campaign.

DM Sans and Instrument Serif are distributed under the SIL Open Font License. Local font files are in `public/fonts`. The social preview source is `public/social-preview.svg`; the 1200×630 PNG is used for sharing. Other concept visuals are original HTML/CSS artwork.
