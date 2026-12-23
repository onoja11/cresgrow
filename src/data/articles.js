/**
 * Educational articles / insights collection.
 *
 * Intentionally empty until genuine, original articles are written.
 * Do not add placeholder or AI-spun copy here.
 *
 * To publish an article, add an object with:
 * {
 *   slug: 'url-friendly-slug',
 *   title: 'Article title',
 *   description: 'Unique meta description (140-160 characters).',
 *   excerpt: 'Short summary shown on the Insights index.',
 *   datePublished: 'YYYY-MM-DD',
 *   dateModified: 'YYYY-MM-DD',
 *   author: 'Author or Cresgrow',
 *   readingTime: '6 min read',
 *   body: [ ... structured content blocks ... ],
 * }
 *
 * Once added, the route `/insights/:slug`, its metadata, Article JSON-LD,
 * breadcrumb schema, sitemap entry and static pre-rendered page are generated
 * automatically by routes.jsx, seo.js and the build scripts.
 */
export const articles = [];