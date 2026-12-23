import { useEffect } from 'react';
import {
  generateCanonicalUrl,
  generateAbsoluteImageUrl,
  siteConfig,
} from '../../data/seo';

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([name, value]) => {
    element.setAttribute(name, value);
  });
}

function upsertLink(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('link');
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([name, value]) => {
    element.setAttribute(name, value);
  });
}

/**
 * Client-side metadata + JSON-LD manager.
 * Static HTML metadata is injected at build time by the pre-render script,
 * using the same source of truth (src/data/seo.js).
 */
export function MetaTags({
  title,
  description,
  canonical,
  ogType = 'website',
  ogTitle,
  ogDescription,
  ogImage,
  twitterCard = 'summary_large_image',
  robots = 'index, follow',
  structuredData = [],
}) {
  useEffect(() => {
    const canonicalUrl = canonical ? generateCanonicalUrl(canonical) : null;
    const absoluteOgImage = generateAbsoluteImageUrl(
      ogImage || siteConfig.ogImage
    );

    document.title = title;

    upsertMeta('meta[name="description"]', {
      name: 'description',
      content: description,
    });
    upsertMeta('meta[name="robots"]', { name: 'robots', content: robots });

    if (canonicalUrl) {
      upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl });
    } else {
      document.head.querySelector('link[rel="canonical"]')?.remove();
    }

    upsertMeta('meta[property="og:type"]', {
      property: 'og:type',
      content: ogType,
    });
    if (canonicalUrl) {
      upsertMeta('meta[property="og:url"]', {
        property: 'og:url',
        content: canonicalUrl,
      });
    } else {
      document.head.querySelector('meta[property="og:url"]')?.remove();
    }
    upsertMeta('meta[property="og:title"]', {
      property: 'og:title',
      content: ogTitle || title,
    });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: ogDescription || description,
    });
    upsertMeta('meta[property="og:image"]', {
      property: 'og:image',
      content: absoluteOgImage,
    });

    upsertMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: twitterCard,
    });
    upsertMeta('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: ogTitle || title,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: ogDescription || description,
    });
    upsertMeta('meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: absoluteOgImage,
    });

    // Replace the build-time route JSON-LD with the current route's data so
    // SPA navigation stays in sync without duplicating scripts in <head>.
    document
      .querySelectorAll('script[type="application/ld+json"][data-route-jsonld]')
      .forEach((script) => script.remove());

    for (const data of structuredData) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-route-jsonld', 'true');
      script.textContent = JSON.stringify(data);
      document.head.appendChild(script);
    }
  }, [
    title,
    description,
    canonical,
    ogType,
    ogTitle,
    ogDescription,
    ogImage,
    twitterCard,
    robots,
    structuredData,
  ]);

  return null;
}