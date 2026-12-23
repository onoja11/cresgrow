/**
 * Client case studies collection.
 *
 * Intentionally empty until verified client projects and approved results exist.
 * Do not fabricate clients, metrics or testimonials.
 *
 * To publish a case study, add an object with:
 * {
 *   slug: 'url-friendly-slug',
 *   client: 'Client name',
 *   title: 'Case study title',
 *   description: 'Unique meta description (140-160 characters).',
 *   summary: 'Short summary of the challenge and outcome.',
 *   datePublished: 'YYYY-MM-DD',
 *   dateModified: 'YYYY-MM-DD',
 *   services: ['service-id'],
 *   results: [{ metric: 'Approved metric', value: 'Approved value' }],
 *   body: [ ... structured content blocks ... ],
 * }
 *
 * Once added, the route `/case-studies/:slug`, its metadata, Article JSON-LD,
 * breadcrumb schema, sitemap entry and static pre-rendered page are generated
 * automatically by routes.jsx, seo.js and the build scripts.
 */
export const caseStudies = [];