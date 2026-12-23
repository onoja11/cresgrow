# Cresgrow — SEO, AEO, GEO and Pre-Deployment Audit Report

**Date:** 2026-12-23  
**Workspace:** `C:\Users\ochig\Desktop\cresgrow`  
**Status:** Final independent pre-deployment audit completed locally. Changes remain uncommitted. No commit, push, deployment, DNS change or external account verification was performed.

## 1. Executive summary

The site now pre-renders 12 canonical, indexable routes to static HTML and generates `sitemap.xml`, `robots.txt`, `llms.txt` and `404.html` during `npm run build`. It passes lint, 14 unit tests, 9 browser tests and the build-time SEO validator.

The final audit found and fixed these material issues:

1. `sitemap.xml` derived every `<lastmod>` from the build clock, so every URL changed date on every build without content changes. Each route now carries an explicit content date; future article/case-study entries derive it from their content records.
2. Confirmed business details were not fully applied: visible copy/schema did not consistently name Abuja, and Organization schema had no locality. Abuja, Nigeria is now used consistently in visible copy, metadata, `llms.txt` and Organization `PostalAddress` (`addressLocality: Abuja`, `addressCountry: NG`), with no invented street address. The correct email is `cresgrow.co@gmail.com` everywhere.
3. Organization entities were repeated in nested structured data without stable identifiers. `Organization` and `WebSite` now use stable `@id` values, and nested references use the same identifier and consistent fields.
4. Named crawler groups in `robots.txt` did not inherit `Disallow: /api/` from the wildcard group. Every explicit group now has its own `Disallow: /api/`. The final owner-approved policy allows search/answer crawlers (Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, plus Applebot/DuckDuckBot) and disallows training crawlers Google-Extended and GPTBot. The generator reads `public/robots.txt` as the single source, and validation/tests enforce the policy.
5. `vercel.json` now explicitly sets the Vite framework, build command and `dist` output directory alongside `cleanUrls`, `trailingSlash: false` and headers. No catch-all rewrite exists.
6. GA4 measurement-ID validation was tightened to exact `G-` plus 10 alphanumeric characters.

No fabricated social profiles, testimonials, client results, street addresses or other unverified business details were added. No outcome such as rankings, AI citations, rich results or traffic growth is guaranteed.

## 2. Verified facts and guardrails

### Confirmed business facts

- Brand: **Cresgrow**.
- Business email: **cresgrow.co@gmail.com**.
- Location: **Abuja, Nigeria**.
- Organization address schema uses `addressLocality: Abuja` and `addressCountry: NG`; no street address is declared.
- Production canonical origin defaults to **https://www.cresgrow.com** and can be changed with `VITE_SITE_URL`.

### Constraints followed

- No unconfirmed pricing, fixed timelines, team size, history, awards, client logos, metrics, testimonials or social URLs were invented.
- FORME and STILL STUDIO remain labelled self-initiated concepts, not clients.
- The Tangem AI video is presented as an example; no client relationship or result is claimed.
- No push to GitHub, Vercel deployment, DNS edit or external account verification was performed.
- The existing React + Vite architecture was preserved.

## 3. Original implementation summary

| Area | Before | Implemented |
| --- | --- | --- |
| Crawlable routes | Single SPA shell served one document for all paths | 12 routes pre-rendered at build time, plus `404.html`; flat `.html` and directory `index.html` copies |
| Metadata | Generic document metadata shared by every URL | Unique per-route title, description, canonical, Open Graph, Twitter and structured data |
| Architecture | One long homepage with hash sections | Dedicated service, about, work, process, FAQ and contact routes with descriptive links; homepage sections retained |
| Structured data | No route-specific JSON-LD | Organization, WebSite, Service/OfferCatalog, FAQPage, BreadcrumbList, AboutPage, CollectionPage, HowTo and ContactPage where relevant |
| Sitemap/robots | No generated sitemap | Generated `sitemap.xml`, `robots.txt` with absolute sitemap reference and `/api/` disallow, and `llms.txt` |
| Analytics/verification | No optional GA4 or verification hooks | Env-gated GA4 and Google/Bing verification tags; omitted when unset or invalid |
| Accessibility/performance | Partial interaction and responsive coverage | Axe checks on all routes, one H1 per route, fixed contrast/overflow issues, clean production build |

## 4. Final audit findings and changes

### 4.1 Sitemap accuracy

**Issue found:** `scripts/prerender.js` used `new Date().toISOString().split('T')[0]` for every `<lastmod>`, meaning all dates changed on each build regardless of content edits.

**Fix:**

- Added explicit `lastmod` to each core route in `src/data/siteRoutes.js`.
- Future content routes derive `lastmod` from `article.dateModified || article.datePublished` (or the case-study equivalent). Missing/invalid dates fail the build.
- `scripts/prerender.js` validates each date as a real `YYYY-MM-DD` and emits it in `sitemap.xml`.
- `scripts/validate-seo.js` checks URL count, uniqueness, production origin, no query/fragment/trailing slash except root, exclusion of `/404`, exact URL order and exact route `lastmod` match.
- Added a unit regression test for route `lastmod` values.

**Verified result:** `sitemap.xml` parses as valid XML with 12 URLs, all `https://www.cresgrow.com` canonical URLs, all `lastmod` dates `2026-12-23` (the route content implementation/audit date). Consecutive clean builds produced the byte-identical SHA-256 `220E194D5D5B6DEAF8F02B6914E2A44AC87747AE8FF99CEF83EF62AF83D1CFD3`.

**Maintenance rule:** when a route's visible content changes materially, update that route's `lastmod` in `src/data/siteRoutes.js`; do not derive it from the build clock. `<changefreq>` and `<priority>` are hints only.

### 4.2 Confirmed location and contact details

**Issue found:** schema declared only `addressCountry: NG`, visible copy generally said only "Nigeria", and the report/README carried an outdated conflicting city reference.

**Fix:**

- Home, About, Contact, Footer (already Abuja), `public/llms.txt` and relevant metadata descriptions now consistently use Abuja, Nigeria.
- Organization schema now declares:

```json
"address": {
  "@type": "PostalAddress",
  "addressLocality": "Abuja",
  "addressCountry": "NG"
}
```

- No `streetAddress` is declared.
- Email `cresgrow.co@gmail.com` is consistent across visible contact points, metadata, structured data, `.env.example` and `llms.txt`.
- Removed the conflicting city reference from README/report.
- Added a unit test asserting Abuja, `NG`, the confirmed email and absence of a street address.

### 4.3 Structured data audit

Actual JSON-LD was extracted and parsed from all 12 generated route pages.

**Issue found:** multiple Organization nodes (for example in `WebSite.publisher`, `Service.provider`, OfferCatalog providers, `ContactPage.mainEntity` and publication references) lacked stable identifiers, creating avoidable ambiguity about whether they were separate entities.

**Fix:**

- Added stable `@id` values: `https://www.cresgrow.com/#organization` and `https://www.cresgrow.com/#website`.
- Organization, WebSite, Service provider, OfferCatalog, AboutPage/CollectionPage `isPartOf`, ContactPage `mainEntity` and future Article/case-study publisher/author references now use consistent identifiers and fields.

**Verified result on all 12 routes:**

- Every JSON-LD block has `@context: https://schema.org` and valid JSON.
- Every page has one top-level Organization block; all nested Organization references share the stable `#organization` `@id`.
- All inspected `url`, `item`, `mainEntityOfPage` and `serviceUrl` values are absolute `https://www.cresgrow.com` URLs.
- Top-level types per route are listed in section 6.
- FAQPage entries correspond to visible FAQ content; HowTo steps correspond to visible process steps.
- No schema claims unverified awards, ratings, prices, clients, address details or social profiles.

**Unnecessary/misleading-schema assessment:**

- No misleading schema was found.
- `FAQPage` and `HowTo` are valid semantic markup but do **not** guarantee Google rich results. Google currently limits FAQ rich results to select authoritative sites and has retired broad HowTo rich-result display. Retaining them is harmless for semantic clarity; removing them would only reduce payload. Their presence is not claimed as a ranking or rich-result benefit.
- `/work` uses a `CollectionPage` with an `ItemList`. Because concept projects open in dialogs and have no individual canonical URLs, item URLs point back to `/work`; this accurately describes the visible collection but has limited search value. It is not misleading and was left unchanged.

### 4.4 Final crawler policy and robots.txt

**Issue found:** Specific `User-agent` groups override the `*` group in robots.txt. Named groups such as Googlebot, Bingbot, OAI-SearchBot, etc. originally had only `Allow: /`, so they did not inherit `Disallow: /api/`. `GPTBot` was also only implicitly covered by `*`.

**Changes made:**

- Every explicit named group and the wildcard group now includes `Disallow: /api/`.
- `scripts/prerender.js` reads `public/robots.txt` as the single source of truth and rewrites the production Sitemap URL at build time. With the default origin, generated `dist/robots.txt` matches `public/robots.txt`.
- `public/robots.txt` retains `Sitemap: https://www.cresgrow.com/sitemap.xml`.
- `scripts/validate-seo.js` enforces group-level crawler rules and `/api/` disallows; `tests/seo.test.mjs` adds a unit test for the policy.

**Final owner-approved policy:**

- **Allow:** Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User. Existing Applebot and DuckDuckBot groups also remain allowed; the wildcard group allows `/` except `/api/`.
- **Disallow:** Google-Extended (`Disallow: /`) and GPTBot (`Disallow: /`). These groups contain no `Allow` rules and also explicitly include `Disallow: /api/`.
- **All groups:** include `Disallow: /api/`.

**Implications of the final policy:**

- **Googlebot / Bingbot:** Allow normal Google and Bing search crawling and indexing. Blocking either would remove the site from that search engine's index; they remain allowed.
- **OAI-SearchBot:** OpenAI's search-index crawler used for ChatGPT search citations; allowing supports AI-search visibility.
- **ChatGPT-User:** Fetches pages when a ChatGPT user explicitly requests them; allowing supports user-initiated access and is not model training.
- **PerplexityBot / Perplexity-User:** Perplexity's crawler and user-initiated fetch agent; allowing supports Perplexity answers/citations.
- **GPTBot:** OpenAI's model-training crawler; now disallowed, so Cresgrow is opting out of that training crawl. This should not remove the site from ChatGPT search results, which are handled separately by OAI-SearchBot.
- **Google-Extended:** A Google control token for Gemini training/grounding, not a Google Search indexing requirement; now disallowed. Google Search indexing via Googlebot remains allowed; disallowing this token may reduce Gemini training/grounding use.
- **Applebot / DuckDuckBot and `*`:** Other search engines and unlisted compliant crawlers remain allowed by their groups or `*`. The wildcard group still allows other unnamed crawlers, including other training crawlers (for example CCBot or Applebot-Extended depending on token matching); add explicit disallow groups if a broader training opt-out is desired.

**Security note:** robots.txt is a voluntary crawler directive, not authentication, access control or rate limiting. `Disallow: /api/` does not protect `/api/inquiry` from direct POSTs or abuse; use Vercel Firewall/rate limiting and input validation as needed.

### 4.5 Vercel compatibility and 404 behavior

**Configuration confirmed:**

- `vercel.json` now explicitly sets `$schema`, `framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`, `cleanUrls: true`, `trailingSlash: false`, immutable caching for `/assets/(.*)` and security headers for all routes.
- There is no catch-all rewrite, so `/api/inquiry` is not redirected to static HTML.
- `api/inquiry.js` exists as a Vercel serverless function.
- `dist/` contains flat `.html` files and route directories, `404.html`, `sitemap.xml`, `robots.txt`, `llms.txt` and hashed assets.
- Vercel's documented contract: a `404.html` at the root of the output directory is served with HTTP `404` for unmatched requests, excluding `/api` functions. `cleanUrls` serves extensionless URLs (e.g. `/about` from `about.html`) and `trailingSlash: false` canonicalizes away trailing slashes. See Vercel "Custom 404 Pages" and `vercel.json` docs checked during this audit.

**Local observations that are not Vercel proof:**

- `vite preview` served all 12 routes with HTTP 200, correct titles/canonicals, and served the JS asset, `sitemap.xml`, `robots.txt`, `llms.txt` and `404.html` with HTTP 200 and expected content types.
- `vite preview` does **not** emulate Vercel 404 or serverless Function behavior: locally, an unknown path and `GET /api/inquiry` returned HTTP 200 SPA fallback. Do not use local preview to claim genuine 404 or API runtime status.
- No live Vercel deployment was permitted or performed. Live HTTP 404 status, `/api/inquiry` runtime behavior, clean-URL redirects and function logs remain post-deploy verification items.

### 4.6 Analytics and contact functionality

**GA4:**

- Analytics remains optional. No GA4 tag is present in the final clean `dist/` when env values are unset.
- `vite.config.js` requires `VITE_GA4_MEASUREMENT_ID` to match `^G-[A-Z0-9]{10}$` (case-insensitive), tightened to exact GA4 format.
- Tested with temporary Vite builds: malformed `G-SHORT` injected no analytics tag; valid `G-TEST123456` injected `googletagmanager.com/gtag/js?id=G-TEST123456`; temporary build directories were removed.
- `src/utils/analytics.js` only sends events if `window.gtag` exists. Event parameters inspected: CTA identifiers, email method, service names/IDs, project IDs and `generate_lead` with `form_name` and `service_count`. No name, email, message, company, budget or other inquiry PII is sent. `generate_lead` is recorded only after the API reports success.
- GA4 privacy/consent obligations (disclosure, consent mode where required, retention) still require owner/legal review before enabling analytics.

**Contact delivery and fallback:**

- `api/inquiry.js` validates POST method, same-site JSON requests, honeypot, service whitelist and field lengths; returns 405/415/403/400 as appropriate.
- If `RESEND_API_KEY`, `CRESGROW_FROM_EMAIL` or `CRESGROW_TO_EMAIL` is missing, it returns HTTP 503 with an honest unavailability message.
- Provider failures/timeouts return HTTP 502; success returns HTTP 200 only after Resend accepts the email.
- On API failure/non-OK response, `InquiryForm` switches to a fallback state preserving the draft and offering a `mailto:cresgrow.co@gmail.com` draft plus `.txt` download; it does not claim delivery succeeded.
- Unit tests cover invalid input, method/origin checks, missing configuration and mocked provider success/failure. Browser tests cover mocked successful delivery and failed-delivery fallback.
- Still required before relying on the form in production: configure Resend env vars in Vercel, verify the sending domain, confirm `cresgrow.co@gmail.com` is monitored, and add rate limiting/spam/WAF protection. No real email was sent during this audit.

## 5. Verification performed

All commands ran from the repository root on 2026-12-23.

| Check | Result |
| --- | --- |
| `npm run lint` | Passed (exit 0) |
| `npm test` | Passed: 14/14 tests (4 inquiry + 10 SEO), including final robots policy test |
| `npm run build` | Passed after the final robots policy update: client + SSR build, 12 routes + 404 pre-rendered, sitemap/robots/llms generated, validation passed; earlier consecutive-build check produced byte-identical sitemap output |
| `npm run verify:seo` | Passed after the final robots policy update; generated `dist/robots.txt` matches `public/robots.txt` |
| `$env:PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH='C:\Program Files\Google\Chrome\Application\chrome.exe'; npm run test:browser` | Passed: 9/9 Playwright tests in the prior audit run (not rerun for the final text-only robots policy update) |
| `npm run test:browser` without env var | Not rerun after final changes; on this machine Playwright's managed Chromium is not installed, so `npx playwright install chromium` is needed on a clean machine or set the executable path env var |
| PowerShell `[xml]` parse of `dist/sitemap.xml` | Valid XML; 12 `<url>` entries; all `loc` production HTTPS; all `lastmod` valid dates |
| Ad-hoc Node JSON-LD audit of all 12 generated pages | All blocks parse; `@context` present; no relative inspected URLs; all Organization nodes share stable `@id`; no malformed blocks |
| `vite preview` route sweep | All 12 routes HTTP 200 with unique titles and expected canonical URLs; asset, sitemap, robots, llms and 404 file HTTP 200; unknown route/API fallback locally returns 200 (preview limitation, not Vercel proof) |
| Temporary Vite GA injection builds | Malformed ID injected no tag; valid `G-TEST123456` injected analytics tag only when configured; temp dirs removed |
| `git status --short` | Intended modified/untracked implementation files only; no commits, pushes or deployments |

### Not verified live

- No live Vercel deployment, DNS, clean-URL redirect or HTTP 404 response was observed.
- No real `/api/inquiry` Vercel Function invocation or Resend email delivery was performed.
- No Google Search Console, Bing Webmaster Tools or GA4 account was accessed.
- No real crawler, indexing or AI citation was observed.

## 6. Route inventory and generated artifacts

| Route | Title | Title length | Description length | Primary JSON-LD types |
| --- | --- | --- | --- | --- |
| `/` | Cresgrow — Creative Agency \| Branding, Ads & Web Design | 55 | 124 | Organization, WebSite, FAQPage |
| `/services` | Our Services \| Cresgrow | 23 | 132 | Organization, WebSite, OfferCatalog, BreadcrumbList |
| `/services/cinematic-ai-ads` | Cinematic AI Advertising \| Cresgrow | 35 | 128 | Organization, Service, FAQPage, BreadcrumbList |
| `/services/ugc-ads` | UGC Advertising \| Cresgrow | 26 | 120 | Organization, Service, FAQPage, BreadcrumbList |
| `/services/branding` | Branding & Brand Identity \| Cresgrow | 36 | 133 | Organization, Service, FAQPage, BreadcrumbList |
| `/services/web-design` | Website Design & Development with SEO \| Cresgrow | 48 | 138 | Organization, Service, FAQPage, BreadcrumbList |
| `/services/graphic-design` | Graphic Design \| Cresgrow | 25 | 138 | Organization, Service, FAQPage, BreadcrumbList |
| `/about` | About Us \| Cresgrow | 19 | 148 | Organization, WebSite, AboutPage, BreadcrumbList |
| `/work` | Our Work & Creative Explorations \| Cresgrow | 43 | 141 | Organization, WebSite, CollectionPage, BreadcrumbList |
| `/process` | Our Process \| Cresgrow | 22 | 130 | Organization, WebSite, HowTo, BreadcrumbList |
| `/faq` | Frequently Asked Questions \| Cresgrow | 37 | 139 | Organization, WebSite, FAQPage, BreadcrumbList |
| `/contact` | Start a Project \| Cresgrow | 26 | 142 | Organization, WebSite, ContactPage, BreadcrumbList |

All 12 routes return `index, follow` and a self-referencing absolute canonical URL. `404.html` uses `noindex, follow` and has no canonical.

Final clean `dist/` includes:

- `dist/index.html`
- Flat `dist/<route>.html` and directory `dist/<route>/index.html` copies for non-home routes
- `dist/404.html`
- `dist/sitemap.xml` (12 canonical URLs with explicit content `lastmod`)
- `dist/robots.txt`
- `dist/llms.txt`
- Hashed assets in `dist/assets/`

No analytics or verification tags are present in the final default-origin `dist/index.html`.

## 7. Files changed or added

**Configuration / docs**

- `package.json`, `package-lock.json`: added `react-router-dom` and build/verification scripts.
- `vite.config.js`: optional verification/GA4 injection; GA4 ID regex tightened to `G-` + 10 alphanumeric characters.
- `index.html`: SEO head markers, font preloads and base metadata cleanup.
- `vercel.json`: explicit Vite framework/build command/output directory, `cleanUrls`, `trailingSlash`, asset caching and security headers.
- `.env.example`, `README.md`: env vars, Abuja/email facts, build/verify workflow and sitemap `lastmod` maintenance.
- `scripts/build.js`, `scripts/prerender.js`, `scripts/validate-seo.js`: build orchestration, static generation (HTML/sitemap/robots/llms/404) and automated validation.
- `public/robots.txt`, `public/llms.txt`: crawler policy and AEO summary source; production URLs rewritten at build time.

**Application source**

- `src/routes.jsx`, `src/entry-server.jsx`, `src/main.jsx`: routing, SSR entry and hydration fallback.
- `src/App.jsx`, `src/App.css`: router shell, page layouts and contrast fixes.
- `src/components/Layout/*`: `Header`, `Footer` (Abuja), `MainLayout`, `Breadcrumbs`.
- `src/components/SEO/MetaTags.jsx`: client metadata/JSON-LD synchronization.
- `src/components/UI/*`: `InquiryForm` with fallback, `Artwork`, `Button`, `ProjectDialog`, `SectionLabel`.
- `src/data/seo.js`: metadata, Abuja/email, stable Organization/WebSite IDs and JSON-LD.
- `src/data/siteRoutes.js`: explicit per-route `lastmod` and content-route dates.
- Other data/pages/utils: services, FAQs, projects, articles, case studies, Home/About/Contact/FAQ/Process/Work/Service pages, `src/utils/analytics.js`.

**Tests**

- `tests/inquiry.test.mjs`: inquiry API validation, unavailability and provider behavior.
- `tests/seo.test.mjs`: metadata uniqueness/canonical, lastmod, Abuja/email schema, Service/FAQ/Breadcrumb data, final robots policy, 404, unknown-route fallback, breadcrumbs and collection wiring.
- `tests/browser/site.spec.js`: interaction/responsive/accessibility/fallback tests plus dedicated-route prerendered HTML test.

## 8. Environment variables

### Build-time public variables (rebuild and redeploy after changes)

| Variable | Purpose | When blank/default |
| --- | --- | --- |
| `VITE_SITE_URL` | Canonical production origin for canonicals, sitemap, robots, OG URLs, JSON-LD and `llms.txt` | `https://www.cresgrow.com` |
| `VITE_GA4_MEASUREMENT_ID` | GA4 measurement ID (`G-` + 10 alphanumeric chars) | No GA4 tag injected |
| `VITE_GOOGLE_SITE_VERIFICATION` | Google Search Console HTML verification content value | No verification meta tag |
| `VITE_BING_SITE_VERIFICATION` | Bing Webmaster Tools `msvalidate.01` value | No verification meta tag |
| `VITE_INSTAGRAM_URL` | Verified HTTPS Instagram profile | Omitted from footer and `sameAs` |
| `VITE_LINKEDIN_URL` | Verified HTTPS LinkedIn profile | Omitted from footer and `sameAs` |
| `VITE_X_URL` | Verified HTTPS X profile | Omitted from footer and `sameAs` |

### Server-only runtime variables (Vercel project settings; never `VITE_`)

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key for `/api/inquiry` |
| `CRESGROW_FROM_EMAIL` | Sender on a Resend-verified domain |
| `CRESGROW_TO_EMAIL` | Monitored inbox, e.g. `cresgrow.co@gmail.com` |

When delivery variables are absent, the API returns honest unavailability (503) and the form offers preserved email/download fallbacks.

## 9. Remaining issues and launch requirements

1. **No verified social profiles:** `VITE_INSTAGRAM_URL`, `VITE_LINKEDIN_URL` and `VITE_X_URL` are blank; footer and schema omit them. Supply only owned/verified HTTPS URLs.
2. **No approved proof:** testimonials, client logos, named clients, campaign metrics, team size, history, awards and case studies remain unpopulated. Do not invent them.
3. **Concept disclosure:** FORME and STILL STUDIO are self-initiated concepts; Tangem video is an example only. Preserve these labels.
4. **Video accessibility:** no approved transcript/caption file was supplied. Add captions/transcript and consider `VideoObject` only from verified data.
5. **Content collections empty:** `src/data/articles.js` and `src/data/caseStudies.js` have no entries; `/insights/:slug` and `/case-studies/:slug` templates are wired, but `/insights` and `/case-studies` index routes do not exist yet.
6. **Crawler policy finalized:** `robots.txt` now allows Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, Applebot and DuckDuckBot, and disallows Google-Extended and GPTBot, with `Disallow: /api/` in every group. The wildcard group still allows unlisted compliant crawlers, including other training crawlers; add explicit groups if broader training opt-out is desired. Do not treat robots.txt as security.
7. **Inquiry delivery configuration:** configure Resend env vars, verify sending domain and confirm `cresgrow.co@gmail.com` is monitored before launch. No real delivery test has occurred.
8. **Rate limiting/spam protection:** add Vercel Firewall/rate limiting or equivalent for `/api/inquiry`; the in-handler validation/honeypot is not rate limiting.
9. **Privacy/consent/legal review:** if GA4 is enabled or inquiries are stored/emailed, confirm privacy policy, consent requirements and retention obligations. No legal/privacy pages were verified.
10. **Live post-deployment verification:** live Vercel 404 HTTP status for unknown routes, cleanUrls/trailing-slash redirects, `/api/inquiry` function runtime and headers cannot be confirmed from local `vite preview`.
11. **Clean-machine browser tests:** install Playwright Chromium (`npx playwright install chromium`) or set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to an existing Chrome/Chromium binary.

## 10. Manual post-deploy tasks

1. Review and commit the working tree, push to GitHub only when approved, and deploy to Vercel.
2. Confirm production serves `https://www.cresgrow.com`, or set `VITE_SITE_URL` to the final origin and rebuild/redeploy.
3. Confirm direct requests to all 12 routes return 200 with route-specific HTML/title/canonical.
4. Confirm unknown routes such as `/this-route-does-not-exist` return HTTP 404 (not a soft 200) and render `404.html` with `noindex`.
5. Confirm `/sitemap.xml`, `/robots.txt`, `/llms.txt` and hashed assets return expected content types; confirm `/api/inquiry` dispatches as a Vercel Function.
6. Configure Resend env vars, add rate limiting/WAF, submit a real test inquiry, and confirm reply-to behavior and fallback behavior.
7. Add Google Search Console and Bing Webmaster Tools via DNS or HTML verification; set env verification tokens if using meta tags; submit `https://www.cresgrow.com/sitemap.xml`; inspect/request indexing for the 12 routes.
8. If enabling GA4, set `VITE_GA4_MEASUREMENT_ID`, rebuild/redeploy and verify realtime events; never add PII to event parameters.
9. Recheck structured data in Google Rich Results Test / Schema Markup Validator and monitor enhancement reports without assuming FAQ/HowTo rich results will appear.
10. Monitor 404s, crawl errors, Core Web Vitals, sitemap status and AI/search referrals after launch; add captions, verified social URLs, approved proof and real case studies as they become available.

## 11. Content and AEO/GEO roadmap

- Update only with verified facts; label speculative concepts clearly.
- Keep entity facts consistent (Cresgrow, Abuja, `cresgrow.co@gmail.com`, service names and verified social URLs) across pages, schema, `llms.txt` and external listings.
- Add genuine FAQs, approved deliverable detail, transcripts, testimonials and case studies with permission; do not chase thin AI-generated pages.
- Populate `src/data/articles.js` and `src/data/caseStudies.js` using existing date/metadata fields so `lastmod`, Article JSON-LD and sitemap update from content records; add collection index pages when first approved entries are ready.
- Only add local/NAP detail beyond Abuja/country if a real street address or service area is confirmed; avoid doorway location pages.
- Measure indexed valid URLs, crawl/404 errors, organic queries/clicks, structured-data validity, Core Web Vitals, inquiry completions/delivery success and AI referrals as directional signals, not guarantees.

## 12. Final local state and readiness

- Working tree contains intended uncommitted/untracked implementation and audit changes; no commits, pushes, deployments, DNS edits or external account changes were made.
- Final clean `dist/` is built with the default `https://www.cresgrow.com` origin, 12 pre-rendered routes, valid generated sitemap/robots/llms/404, and no optional analytics, verification or unverified social tags.
- **Ready for GitHub and Vercel deployment** from a code/build/config standpoint, subject to owner review/approval. For a production launch with working inquiry delivery, configure Resend, rate limiting/WAF, monitored inbox and legal/privacy review first; live Vercel 404/function behavior must be verified immediately after deployment.
