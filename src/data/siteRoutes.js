import { articles } from './articles.js';
import { caseStudies } from './caseStudies.js';

/**
 * Canonical, indexable routes used for static pre-rendering and sitemap.xml.
 * Keep in sync with the public routes in src/routes.jsx.
 */
export const coreRoutes = [
  // `lastmod` records the date the route's visible content was last changed.
  // Update the affected route(s) manually when content changes; never derive
  // it from the build clock or the sitemap will claim every page changed daily.
  { path: '/', lastmod: '2026-12-23', changefreq: 'weekly', priority: 1.0 },
  {
    path: '/services',
    lastmod: '2026-12-23',
    changefreq: 'weekly',
    priority: 0.9,
  },
  {
    path: '/services/cinematic-ai-ads',
    lastmod: '2026-12-23',
    changefreq: 'monthly',
    priority: 0.8,
  },
  {
    path: '/services/ugc-ads',
    lastmod: '2026-12-23',
    changefreq: 'monthly',
    priority: 0.8,
  },
  {
    path: '/services/branding',
    lastmod: '2026-12-23',
    changefreq: 'monthly',
    priority: 0.8,
  },
  {
    path: '/services/web-design',
    lastmod: '2026-12-23',
    changefreq: 'monthly',
    priority: 0.8,
  },
  {
    path: '/services/graphic-design',
    lastmod: '2026-12-23',
    changefreq: 'monthly',
    priority: 0.8,
  },
  {
    path: '/about',
    lastmod: '2026-12-23',
    changefreq: 'monthly',
    priority: 0.7,
  },
  {
    path: '/work',
    lastmod: '2026-12-23',
    changefreq: 'weekly',
    priority: 0.7,
  },
  {
    path: '/process',
    lastmod: '2026-12-23',
    changefreq: 'monthly',
    priority: 0.6,
  },
  {
    path: '/faq',
    lastmod: '2026-12-23',
    changefreq: 'monthly',
    priority: 0.6,
  },
  {
    path: '/contact',
    lastmod: '2026-12-23',
    changefreq: 'monthly',
    priority: 0.7,
  },
];

export const contentRoutes = [
  ...articles.map((article) => ({
    path: `/insights/${article.slug}`,
    lastmod: article.dateModified || article.datePublished,
    changefreq: 'monthly',
    priority: 0.7,
  })),
  ...caseStudies.map((study) => ({
    path: `/case-studies/${study.slug}`,
    lastmod: study.dateModified || study.datePublished,
    changefreq: 'monthly',
    priority: 0.7,
  })),
];

export const indexableRoutes = [...coreRoutes, ...contentRoutes];