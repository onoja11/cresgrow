import { services, getServiceById } from './services.js';
import { projects } from './projects.js';
import { generalFAQs, getFAQsByService } from './faqs.js';
import { articles } from './articles.js';
import { caseStudies } from './caseStudies.js';

const env =
  (typeof import.meta !== 'undefined' && import.meta.env) ||
  (globalThis.process?.env || {});

const siteUrl = (env.VITE_SITE_URL || 'https://www.cresgrow.com').replace(/\/+$/, '');

const verifiedSocialUrls = [
  env.VITE_INSTAGRAM_URL,
  env.VITE_LINKEDIN_URL,
  env.VITE_X_URL,
].filter((url) => {
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
});

export const siteConfig = {
  name: 'Cresgrow',
  tagline: 'Independent minds. Unforgettable creative.',
  description:
    'Cresgrow is an independent creative partner for cinematic AI ads, UGC ads, web and landing page design with SEO, graphic design and branding. One service or your whole creative world.',
  url: siteUrl,
  ogImage: '/social-preview.png',
  email: 'cresgrow.co@gmail.com',
  address: {
    locality: 'Abuja',
    country: 'Nigeria',
    countryCode: 'NG',
  },
  social: {
    instagram: verifiedSocialUrls[0] || '',
    linkedin: verifiedSocialUrls[1] || '',
    twitter: verifiedSocialUrls[2] || '',
  },
  sameAs: verifiedSocialUrls,
};

export const organizationId = `${siteConfig.url}/#organization`;
export const websiteId = `${siteConfig.url}/#website`;

export const pageMetadata = {
  home: {
    title: 'Cresgrow — Creative Agency | Branding, Ads & Web Design',
    description:
      'Cresgrow is an independent creative partner for cinematic AI ads, UGC ads, web design with SEO, graphic design and branding.',
    canonical: '/',
    ogType: 'website',
    ogTitle: 'Cresgrow — Independent minds. Unforgettable creative.',
    ogDescription:
      'Cinematic ads, thoughtful branding and digital experiences that work. Your next creative advantage starts here.',
    twitterCard: 'summary_large_image',
    robots: 'index, follow',
    keywords: [
      'creative agency',
      'branding agency',
      'digital creative agency',
      'cinematic AI advertising',
      'UGC advertising',
      'website design',
      'graphic design',
      'SEO services',
    ],
    jsonLd: ['organization', 'website', 'faq'],
  },
  services: {
    title: 'Our Services | Cresgrow',
    description:
      "Explore Cresgrow's creative services: cinematic AI ads, UGC ads, branding, web and landing page design with SEO, and graphic design.",
    canonical: '/services',
    ogType: 'website',
    ogTitle: 'Creative Services | Cresgrow',
    ogDescription:
      'From cinematic AI ads to brand identity and SEO-ready websites. Discover the creative expertise your brand needs.',
    twitterCard: 'summary_large_image',
    robots: 'index, follow',
    keywords: [
      'creative services',
      'branding services',
      'AI advertising services',
      'UGC ad production',
      'website design services',
      'graphic design services',
    ],
    jsonLd: ['organization', 'serviceCatalog', 'breadcrumb'],
  },
  'cinematic-ai-ads': {
    title: 'Cinematic AI Advertising | Cresgrow',
    description:
      'Turn your message into a story worth watching. Strategy, cinematic art direction and AI production create distinctive video ads.',
    canonical: '/services/cinematic-ai-ads',
    ogType: 'website',
    ogTitle: 'Cinematic AI Advertising | Cresgrow',
    ogDescription:
      'Turn your message into a story worth watching. Cinematic AI video ads with professional art direction and platform-ready delivery.',
    twitterCard: 'summary_large_image',
    robots: 'index, follow',
    keywords: [
      'cinematic AI advertising',
      'AI video production',
      'AI commercial production',
      'generative AI video ads',
      'AI filmmaking services',
      'video advertising agency',
    ],
    jsonLd: ['organization', 'service', 'faq', 'breadcrumb'],
  },
  'ugc-ads': {
    title: 'UGC Advertising | Cresgrow',
    description:
      'Authentic, creator-style UGC ads that feel native to the feed. Hook-driven concepts and creative variations for testing.',
    canonical: '/services/ugc-ads',
    ogType: 'website',
    ogTitle: 'UGC Advertising | Cresgrow',
    ogDescription:
      'Feel-native creative that starts a conversation. UGC ads with hook-driven concepts, creator-style storytelling and creative variations for testing.',
    twitterCard: 'summary_large_image',
    robots: 'index, follow',
    keywords: [
      'UGC advertising',
      'user generated content ads',
      'creator style advertising',
      'creative variations for testing',
      'social media video ads',
    ],
    jsonLd: ['organization', 'service', 'faq', 'breadcrumb'],
  },
  branding: {
    title: 'Branding & Brand Identity | Cresgrow',
    description:
      'Strategic branding that finds your difference and makes it visible. Brand strategy, logo and visual identity, guidelines and rollout.',
    canonical: '/services/branding',
    ogType: 'website',
    ogTitle: 'Branding & Brand Identity | Cresgrow',
    ogDescription:
      'Find your point of difference, then make it visible. Brand strategy, visual identity and guidelines for ambitious businesses.',
    twitterCard: 'summary_large_image',
    robots: 'index, follow',
    keywords: [
      'branding agency',
      'brand strategy',
      'brand identity design',
      'logo design agency',
      'brand positioning',
      'brand guidelines',
      'rebranding services',
    ],
    jsonLd: ['organization', 'service', 'faq', 'breadcrumb'],
  },
  'web-design': {
    title: 'Website Design & Development with SEO | Cresgrow',
    description:
      'Responsive websites and landing pages with clear journeys and a strong SEO foundation. UX strategy, design, development and technical SEO.',
    canonical: '/services/web-design',
    ogType: 'website',
    ogTitle: 'Website Design & Development with SEO | Cresgrow',
    ogDescription:
      'A beautiful website should work as hard as you do. Responsive design, technical SEO foundation and conversion-focused landing pages.',
    twitterCard: 'summary_large_image',
    robots: 'index, follow',
    keywords: [
      'website design agency',
      'landing page design',
      'web development with SEO',
      'responsive website design',
      'conversion focused web design',
      'technical SEO website',
    ],
    jsonLd: ['organization', 'service', 'faq', 'breadcrumb'],
  },
  'graphic-design': {
    title: 'Graphic Design | Cresgrow',
    description:
      'Graphic design that brings clarity and consistency to every touchpoint. Campaign creative, presentations, marketing materials and artwork.',
    canonical: '/services/graphic-design',
    ogType: 'website',
    ogTitle: 'Graphic Design | Cresgrow',
    ogDescription:
      'Make every touchpoint feel unmistakably yours. Campaign creative, presentations, marketing materials and print-ready artwork.',
    twitterCard: 'summary_large_image',
    robots: 'index, follow',
    keywords: [
      'graphic design agency',
      'brand design services',
      'marketing design agency',
      'presentation design',
      'social media design',
      'print design services',
    ],
    jsonLd: ['organization', 'service', 'faq', 'breadcrumb'],
  },
  about: {
    title: 'About Us | Cresgrow',
    description:
      'Cresgrow is an independent creative partner based in Abuja, Nigeria, working with ambitious businesses worldwide. Strategy, storytelling and design.',
    canonical: '/about',
    ogType: 'website',
    ogTitle: 'About Cresgrow | Independent Creative Partner',
    ogDescription:
      'Not just a studio. Your next creative advantage. Based in Abuja, Nigeria, thinking beyond borders.',
    twitterCard: 'summary_large_image',
    robots: 'index, follow',
    keywords: [
      'about Cresgrow',
      'creative agency Nigeria',
      'independent creative partner',
      'branding agency team',
    ],
    jsonLd: ['organization', 'aboutPage', 'breadcrumb'],
  },
  work: {
    title: 'Our Work & Creative Explorations | Cresgrow',
    description:
      "Explore Cresgrow's portfolio: AI video work, brand identity concepts and web design explorations. Different worlds, same attention to detail.",
    canonical: '/work',
    ogType: 'website',
    ogTitle: 'Our Work | Cresgrow',
    ogDescription:
      'A glimpse of what\'s possible. AI video work and independent concepts in brand and digital.',
    twitterCard: 'summary_large_image',
    robots: 'index, follow',
    keywords: [
      'creative portfolio',
      'AI video portfolio',
      'branding case studies',
      'web design portfolio',
      'creative agency work',
    ],
    jsonLd: ['organization', 'collectionPage', 'breadcrumb'],
  },
  process: {
    title: 'Our Process | Cresgrow',
    description:
      'A clear path from \'what if\' to \'it\'s live.\' Discover, Define, Create, Deliver — great work with no guesswork and clear next steps.',
    canonical: '/process',
    ogType: 'website',
    ogTitle: 'Our Creative Process | Cresgrow',
    ogDescription:
      'Great work. No guesswork. A clear four-step process from discovery to delivery.',
    twitterCard: 'summary_large_image',
    robots: 'index, follow',
    keywords: [
      'creative agency process',
      'branding process',
      'web design process',
      'video production process',
    ],
    jsonLd: ['organization', 'howTo', 'breadcrumb'],
  },
  faq: {
    title: 'Frequently Asked Questions | Cresgrow',
    description:
      'Answers to common questions about Cresgrow\'s services, pricing, timeline, process and remote collaboration. Good questions. Honest answers.',
    canonical: '/faq',
    ogType: 'website',
    ogTitle: 'FAQ | Cresgrow',
    ogDescription:
      'Good questions. Honest answers. Pricing, timeline, process, remote work and more.',
    twitterCard: 'summary_large_image',
    robots: 'index, follow',
    keywords: [
      'creative agency FAQ',
      'branding questions',
      'web design FAQ',
      'AI advertising questions',
      'UGC ads FAQ',
    ],
    jsonLd: ['organization', 'faq', 'breadcrumb'],
  },
  contact: {
    title: 'Start a Project | Cresgrow',
    description:
      'Ready to create something great? Tell us where you want to go and let\'s work out how to get there. Based in Abuja, Nigeria, working worldwide.',
    canonical: '/contact',
    ogType: 'website',
    ogTitle: 'Contact Cresgrow | Start a Project',
    ogDescription:
      'Something great starts with a conversation. Get in touch about branding, AI ads, UGC, web design or graphic design.',
    twitterCard: 'summary_large_image',
    robots: 'index, follow',
    keywords: [
      'contact creative agency',
      'hire branding agency',
      'AI advertising inquiry',
      'web design quote',
      'creative agency contact',
    ],
    jsonLd: ['organization', 'contactPage', 'breadcrumb'],
  },
  notFound: {
    title: 'Page Not Found | Cresgrow',
    description:
      'The page you are looking for could not be found. Explore Cresgrow\'s creative services or contact us to start a project.',
    canonical: null,
    ogType: 'website',
    ogTitle: 'Page Not Found | Cresgrow',
    ogDescription:
      'The page you are looking for could not be found. Explore Cresgrow\'s creative services or contact us to start a project.',
    twitterCard: 'summary_large_image',
    robots: 'noindex, follow',
    keywords: [],
    jsonLd: ['organization'],
  },
};

export const getMetadata = (page) => pageMetadata[page] || pageMetadata.home;

export const generateCanonicalUrl = (path) => `${siteConfig.url}${path}`;

export const generateAbsoluteImageUrl = (imagePath) =>
  `${siteConfig.url}${imagePath.startsWith('/') ? imagePath : `/${imagePath}`}`;

/* ---------- Structured data generators ---------- */

export function generateBreadcrumbSchema(breadcrumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: generateCanonicalUrl(item.path),
    })),
  };
}

export function generateOrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: generateAbsoluteImageUrl('/favicon.svg'),
    description: siteConfig.description,
    email: siteConfig.email,
    areaServed: 'Worldwide',
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.address.locality,
      addressCountry: siteConfig.address.countryCode,
    },
  };
  if (siteConfig.sameAs.length) schema.sameAs = siteConfig.sameAs;
  return schema;
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: 'en',
    publisher: {
      '@type': 'Organization',
      '@id': organizationId,
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function generateServiceSchema(service) {
  const url = generateCanonicalUrl(`/services/${service.id}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url,
    provider: {
      '@type': 'Organization',
      '@id': organizationId,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: generateAbsoluteImageUrl('/favicon.svg'),
    },
    areaServed: 'Worldwide',
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: url,
      serviceEmail: siteConfig.email,
      availableLanguage: 'English',
    },
  };
}

export function generateFAQSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateItemListSchema(items, listName) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: listName,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name || item.title,
      url: item.url,
      description: item.description || item.summary,
    })),
  };
}

export function generateServiceCatalogSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'Cresgrow Creative Services',
    itemListElement: services.map((service, index) => ({
      '@type': 'Offer',
      position: index + 1,
      itemOffered: {
        '@type': 'Service',
        name: service.name,
        description: service.description,
        url: generateCanonicalUrl(`/services/${service.id}`),
        provider: {
          '@type': 'Organization',
          '@id': organizationId,
          name: siteConfig.name,
          url: siteConfig.url,
        },
      },
    })),
  };
}

export function generateProcessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Cresgrow Creative Process',
    description:
      'A clear four-step creative process from discovery to delivery: Discover, Define, Create, Deliver.',
    step: processSteps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.description,
      url: generateCanonicalUrl(`/process#step-${index + 1}`),
    })),
  };
}

export const processSteps = [
  {
    title: 'Discover',
    description:
      'We listen first. Your goals, audience and ambitions become the foundation of a focused creative brief.',
  },
  {
    title: 'Define',
    description:
      'We align on the direction, deliverables, budget and timeline. A shared plan before the making begins.',
  },
  {
    title: 'Create',
    description:
      'We bring the idea to life, share progress and refine the details with your feedback at agreed checkpoints.',
  },
  {
    title: 'Deliver',
    description:
      'We check the work, prepare your final assets and make the handover clear, so you\'re ready for what\'s next.',
  },
];

/* ---------- Breadcrumbs ---------- */

const staticBreadcrumbLabels = {
  '/services': 'Services',
  '/about': 'About Us',
  '/work': 'Our Work',
  '/process': 'Our Process',
  '/faq': 'FAQ',
  '/contact': 'Contact',
};

export function getBreadcrumbs(pathname) {
  const path = normalizePath(pathname);
  if (path === '/' || path === '/404') return [];

  const crumbs = [{ name: 'Home', path: '/' }];

  if (path.startsWith('/services/')) {
    const service = getServiceById(path.split('/')[2]);
    crumbs.push({ name: 'Services', path: '/services' });
    if (service) crumbs.push({ name: service.name, path: `/services/${service.id}` });
    return crumbs;
  }

  const articleMatch = path.match(/^\/insights\/([^/]+)$/);
  if (articleMatch) {
    const article = articles.find((a) => a.slug === articleMatch[1]);
    crumbs.push({ name: 'Insights', path: '/insights' });
    if (article) crumbs.push({ name: article.title, path });
    return crumbs;
  }

  const caseStudyMatch = path.match(/^\/case-studies\/([^/]+)$/);
  if (caseStudyMatch) {
    const study = caseStudies.find((c) => c.slug === caseStudyMatch[1]);
    crumbs.push({ name: 'Case Studies', path: '/case-studies' });
    if (study) crumbs.push({ name: study.title, path });
    return crumbs;
  }

  if (path === '/insights') crumbs.push({ name: 'Insights', path });
  else if (path === '/case-studies') crumbs.push({ name: 'Case Studies', path });
  else if (staticBreadcrumbLabels[path]) {
    crumbs.push({ name: staticBreadcrumbLabels[path], path });
  }

  return crumbs;
}

/* ---------- Route SEO ---------- */

function normalizePath(pathname) {
  if (!pathname) return '/';
  const clean = pathname.split('?')[0].split('#')[0];
  if (clean.length > 1) return clean.replace(/\/+$/, '');
  return clean || '/';
}

function buildBreadcrumbList(pathname) {
  return getBreadcrumbs(pathname).map((crumb) => ({
    name: crumb.name,
    path: crumb.path,
  }));
}

export function getRouteSeo(pathname) {
  const path = normalizePath(pathname);

  if (path === '/') {
    return {
      metadata: pageMetadata.home,
      structuredData: [
        generateOrganizationSchema(),
        generateWebSiteSchema(),
        generateFAQSchema(generalFAQs),
      ],
    };
  }

  if (path === '/services') {
    return {
      metadata: pageMetadata.services,
      structuredData: [
        generateOrganizationSchema(),
        generateWebSiteSchema(),
        generateServiceCatalogSchema(),
        generateBreadcrumbSchema(buildBreadcrumbList(path)),
      ],
    };
  }

  const serviceMatch = path.match(/^\/services\/([^/]+)$/);
  if (serviceMatch) {
    const service = getServiceById(serviceMatch[1]);
    if (service) {
      return {
        metadata: pageMetadata[service.id],
        structuredData: [
          generateOrganizationSchema(),
          generateServiceSchema(service),
          generateFAQSchema(service.faqs),
          generateBreadcrumbSchema(buildBreadcrumbList(path)),
        ],
      };
    }
  }

  if (path === '/about') {
    return {
      metadata: pageMetadata.about,
      structuredData: [
        generateOrganizationSchema(),
        generateWebSiteSchema(),
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Cresgrow',
          description: pageMetadata.about.description,
          url: generateCanonicalUrl('/about'),
          isPartOf: {
            '@type': 'WebSite',
            '@id': websiteId,
            name: siteConfig.name,
            url: siteConfig.url,
          },
        },
        generateBreadcrumbSchema(buildBreadcrumbList('/about')),
      ],
    };
  }

  if (path === '/work') {
    return {
      metadata: pageMetadata.work,
      structuredData: [
        generateOrganizationSchema(),
        generateWebSiteSchema(),
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Our Work & Creative Explorations',
          description: pageMetadata.work.description,
          url: generateCanonicalUrl('/work'),
          isPartOf: {
            '@type': 'WebSite',
            '@id': websiteId,
            name: siteConfig.name,
            url: siteConfig.url,
          },
          mainEntity: generateItemListSchema(
            projects.map((p) => ({
              name: `${p.brand} — ${p.title}`,
              url: generateCanonicalUrl('/work'),
              description: p.summary,
            })),
            'Cresgrow Creative Work & Explorations'
          ),
        },
        generateBreadcrumbSchema(buildBreadcrumbList(path)),
      ],
    };
  }

  if (path === '/process') {
    return {
      metadata: pageMetadata.process,
      structuredData: [
        generateOrganizationSchema(),
        generateWebSiteSchema(),
        generateProcessSchema(),
        generateBreadcrumbSchema(buildBreadcrumbList(path)),
      ],
    };
  }

  if (path === '/faq') {
    const allFAQs = [
      ...generalFAQs,
      ...services.flatMap((service) => getFAQsByService(service.id)),
    ];
    return {
      metadata: pageMetadata.faq,
      structuredData: [
        generateOrganizationSchema(),
        generateWebSiteSchema(),
        generateFAQSchema(allFAQs),
        generateBreadcrumbSchema(buildBreadcrumbList(path)),
      ],
    };
  }

  if (path === '/contact') {
    return {
      metadata: pageMetadata.contact,
      structuredData: [
        generateOrganizationSchema(),
        generateWebSiteSchema(),
        {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact Cresgrow',
          description: pageMetadata.contact.description,
          url: generateCanonicalUrl('/contact'),
          mainEntity: {
            '@type': 'Organization',
            '@id': organizationId,
            name: siteConfig.name,
            url: siteConfig.url,
            email: siteConfig.email,
            address: {
              '@type': 'PostalAddress',
              addressLocality: siteConfig.address.locality,
              addressCountry: siteConfig.address.countryCode,
            },
          },
        },
        generateBreadcrumbSchema(buildBreadcrumbList(path)),
      ],
    };
  }

  const articleMatch = path.match(/^\/insights\/([^/]+)$/);
  if (articleMatch) {
    const article = articles.find((a) => a.slug === articleMatch[1]);
    if (article) {
      const url = generateCanonicalUrl(path);
      return {
        metadata: {
          title: `${article.title} | Cresgrow`,
          description: article.description,
          canonical: path,
          ogType: 'article',
          ogTitle: article.title,
          ogDescription: article.description,
          ogImage: article.ogImage || siteConfig.ogImage,
          twitterCard: 'summary_large_image',
          robots: 'index, follow',
          jsonLd: ['organization', 'article', 'breadcrumb'],
        },
        structuredData: [
          generateOrganizationSchema(),
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description: article.description,
            datePublished: article.datePublished,
            dateModified: article.dateModified || article.datePublished,
            author: {
              '@type': 'Organization',
              '@id': organizationId,
              name: article.author || siteConfig.name,
              url: siteConfig.url,
            },
            publisher: {
              '@type': 'Organization',
              '@id': organizationId,
              name: siteConfig.name,
              url: siteConfig.url,
              logo: { '@type': 'ImageObject', url: generateAbsoluteImageUrl('/favicon.svg') },
            },
            mainEntityOfPage: url,
            image: generateAbsoluteImageUrl(article.ogImage || siteConfig.ogImage),
          },
          generateBreadcrumbSchema(buildBreadcrumbList(path)),
        ],
      };
    }
  }

  const caseStudyMatch = path.match(/^\/case-studies\/([^/]+)$/);
  if (caseStudyMatch) {
    const study = caseStudies.find((c) => c.slug === caseStudyMatch[1]);
    if (study) {
      const url = generateCanonicalUrl(path);
      return {
        metadata: {
          title: `${study.title} | Cresgrow`,
          description: study.description,
          canonical: path,
          ogType: 'article',
          ogTitle: study.title,
          ogDescription: study.description,
          ogImage: study.ogImage || siteConfig.ogImage,
          twitterCard: 'summary_large_image',
          robots: 'index, follow',
          jsonLd: ['organization', 'article', 'breadcrumb'],
        },
        structuredData: [
          generateOrganizationSchema(),
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: study.title,
            description: study.description,
            datePublished: study.datePublished,
            dateModified: study.dateModified || study.datePublished,
            author: {
              '@type': 'Organization',
              '@id': organizationId,
              name: siteConfig.name,
              url: siteConfig.url,
            },
            publisher: {
              '@type': 'Organization',
              '@id': organizationId,
              name: siteConfig.name,
              url: siteConfig.url,
              logo: { '@type': 'ImageObject', url: generateAbsoluteImageUrl('/favicon.svg') },
            },
            mainEntityOfPage: url,
            image: generateAbsoluteImageUrl(study.ogImage || siteConfig.ogImage),
          },
          generateBreadcrumbSchema(buildBreadcrumbList(path)),
        ],
      };
    }
  }

  if (path === '/404') {
    return { metadata: pageMetadata.notFound, structuredData: [generateOrganizationSchema()] };
  }

  return { metadata: pageMetadata.notFound, structuredData: [generateOrganizationSchema()] };
}

/* ---------- Static head tag builder (build-time prerender) ---------- */

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildHeadTags(metadata, structuredData = []) {
  const title = escapeHtml(metadata.title);
  const description = escapeHtml(metadata.description);
  const canonical = metadata.canonical
    ? generateCanonicalUrl(metadata.canonical)
    : null;
  const ogImage = generateAbsoluteImageUrl(metadata.ogImage || siteConfig.ogImage);
  const ogTitle = escapeHtml(metadata.ogTitle || metadata.title);
  const ogDescription = escapeHtml(metadata.ogDescription || metadata.description);
  const robots = escapeHtml(metadata.robots || 'index, follow');

  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${robots}" />`,
  ];

  if (canonical) tags.push(`<link rel="canonical" href="${escapeHtml(canonical)}" />`);

  tags.push(
    `<meta property="og:type" content="${escapeHtml(metadata.ogType || 'website')}" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta property="og:site_name" content="Cresgrow" />`,
    `<meta property="og:title" content="${ogTitle}" />`,
    `<meta property="og:description" content="${ogDescription}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Cresgrow — Good ideas deserve an unforgettable presence." />`
  );

  if (canonical) tags.push(`<meta property="og:url" content="${escapeHtml(canonical)}" />`);

  tags.push(
    `<meta name="twitter:card" content="${escapeHtml(metadata.twitterCard || 'summary_large_image')}" />`,
    `<meta name="twitter:title" content="${ogTitle}" />`,
    `<meta name="twitter:description" content="${ogDescription}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
    `<meta name="twitter:image:alt" content="Cresgrow — Good ideas deserve an unforgettable presence." />`
  );

  for (const data of structuredData) {
    tags.push(
      `<script type="application/ld+json" data-route-jsonld="true">${escapeJsonLd(data)}</script>`
    );
  }

  return tags.join('\n    ');
}