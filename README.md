# Cresgrow creative agency

A single-page React/Vite agency website with local photography and fonts, original CSS concept artwork, responsive layouts, service selection, portfolio filters and accessible project dialogs.

## Run locally

```sh
npm install
npm run dev
```

## Verify

```sh
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

Browser tests serve the production build and cover 320, 390, 768, 1024 and 1440px layouts, navigation, service selection, project dialogs, FAQs, form validation, delivery states and axe accessibility checks. Screenshots are written to the ignored `test-results` directory. `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` can select an existing Chromium installation.

## Inquiry delivery

The Vercel function in `api/inquiry.js` validates the request and sends a plain-text email through Resend. In the Vercel project's server environment, configure:

- `RESEND_API_KEY`: your Resend key.
- `CRESGROW_FROM_EMAIL`: a sender on your verified domain, for example `Cresgrow <projects@your-verified-domain.com>`.
- `CRESGROW_TO_EMAIL`: the confirmed agency inbox.

Never put email API keys in `VITE_` variables. Redeploy after setting server environment variables. Configure rate limiting in your hosting provider for the public `/api/inquiry` endpoint before public promotion.

Vite's local development/preview server does not execute Vercel functions. Use `vercel dev` to test the real handler locally with credentials. Without a working handler or delivery credentials, the form preserves the brief and clearly offers an email draft and a text download; it never claims the inquiry was sent. The browser suite mocks email delivery, and the API tests mock the provider; no real emails are sent by tests.

## Content and launch details

- `cresgrow.co@gmail.com` and Jos, Nigeria are retained from the original site. Confirm that the inbox is owned and monitored before launch. If changing it, update the visible links and fallback in `src/App.jsx`, the metadata in `index.html`, and `CRESGROW_TO_EMAIL`.
- `public/videos/video1.mp4` is the supplied Cresgrow AI video example featuring Tangem (43 seconds, 640×360). Its poster is a frame from the clip. It loads only when the project dialog opens and uses native controls with inline mobile playback. No client relationship or campaign results are claimed. A visual description accompanies the film; an approved audio transcript/caption file was not supplied and should be added for spoken-audio accessibility.
- FORME and STILL STUDIO are explicitly labelled self-initiated concepts. They are not claims of commissioned client work or measured results.
- The client-stories section intentionally contains no invented testimonials, logos, statistics or awards. Replace it with approved real material when available.
- Set `VITE_INSTAGRAM_URL`, `VITE_LINKEDIN_URL` and/or `VITE_X_URL` to verified HTTPS profiles to display footer social links. Empty values omit the links. Vite variables are applied at build time.
- Metadata, robots.txt, semantic landmarks, one H1, local social preview and organization structured data are included. After confirming the production domain, add an absolute canonical URL, `og:url`, and an absolute `og:image` URL to `index.html`.
- The site is strictly one page; navigation uses section anchors. The former catch-all hosting rewrite was removed so it cannot intercept API requests.

## Assets

Landscape photography: [Unsplash source](https://unsplash.com/photos/1464822759023-fed622ff2c3b) / downloaded from `images.unsplash.com/photo-1464822759023-fed622ff2c3b` at 1920px, quality 85. Photography illustrates creative direction, not a client campaign.

DM Sans and Instrument Serif are distributed under the SIL Open Font License. Local font files are in `public/fonts`. The social preview source is `public/social-preview.svg`; the PNG is used for sharing. Other concept visuals are original HTML/CSS artwork.
