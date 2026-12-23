import process from 'node:process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { indexableRoutes } from '../src/data/siteRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');

const siteUrl = (
  process.env.VITE_SITE_URL || 'https://www.cresgrow.com'
).replace(/\/+$/, '');

const errors = [];
const fail = (message) => errors.push(message);

function pageFile(routePath) {
  if (routePath === '/') return path.join(distDir, 'index.html');
  return path.join(distDir, ...routePath.split('/').filter(Boolean), 'index.html');
}

function flatPageFile(routePath) {
  if (routePath === '/') return path.join(distDir, 'index.html');
  return path.join(distDir, ...routePath.split('/').filter(Boolean)) + '.html';
}

function extractAll(html, regex) {
  return [...html.matchAll(regex)].map((match) => match[1]);
}

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function collectJsonLdTypes(value, types) {
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value)) {
    value.forEach((item) => collectJsonLdTypes(item, types));
    return;
  }
  if (value['@type']) {
    if (Array.isArray(value['@type'])) types.push(...value['@type']);
    else types.push(value['@type']);
  }
  Object.values(value).forEach((child) => collectJsonLdTypes(child, types));
}

function hasFile(routePath) {
  const clean = routePath.split('?')[0].split('#')[0];
  if (!clean || clean === '/') return true;
  const routeExists =
    indexableRoutes.some((route) => route.path === clean) ||
    clean === '/404';
  if (routeExists) return true;
  const assetPath = path.join(distDir, clean.replace(/^\/+/, ''));
  return fs.existsSync(assetPath) && fs.statSync(assetPath).isFile();
}

const expectedTypes = {
  '/': ['Organization', 'WebSite', 'FAQPage'],
  '/services': ['OfferCatalog', 'BreadcrumbList'],
  '/about': ['AboutPage', 'BreadcrumbList'],
  '/work': ['CollectionPage', 'ItemList', 'BreadcrumbList'],
  '/process': ['HowTo', 'BreadcrumbList'],
  '/faq': ['FAQPage', 'BreadcrumbList'],
  '/contact': ['ContactPage', 'BreadcrumbList'],
};

const seenTitles = new Map();
const seenDescriptions = new Map();

function validatePage(routePath, html, { notFound = false } = {}) {
  const label = routePath;
  const title = decodeEntities(extractAll(html, /<title>([\s\S]*?)<\/title>/g)[0] || '');
  const descriptions = extractAll(
    html,
    /<meta name="description" content="([^"]*)"/g
  );
  const robots = extractAll(html, /<meta name="robots" content="([^"]*)"/g);
  const canonical = extractAll(
    html,
    /<link rel="canonical" href="([^"]*)"/g
  );

  if (!title) fail(`${label}: missing title`);
  if (!descriptions[0]) fail(`${label}: missing meta description`);
  if (descriptions[0] && descriptions[0].length > 180) {
    fail(`${label}: description is longer than 160-180 characters`);
  }
  if (title) {
    const key = title.toLowerCase();
    if (seenTitles.has(key)) {
      fail(`${label}: duplicate title also used by ${seenTitles.get(key)}`);
    }
    seenTitles.set(key, label);
  }
  if (descriptions[0]) {
    const key = descriptions[0].toLowerCase();
    if (seenDescriptions.has(key)) {
      fail(
        `${label}: duplicate description also used by ${seenDescriptions.get(key)}`
      );
    }
    seenDescriptions.set(key, label);
  }

  if (notFound) {
    if (!robots[0]?.includes('noindex')) fail(`${label}: 404 must be noindex`);
    if (canonical.length) fail(`${label}: 404 must not declare a canonical URL`);
  } else {
    const expectedCanonical = `${siteUrl}${routePath === '/' ? '/' : routePath}`;
    if (!robots[0]?.includes('index')) fail(`${label}: missing index robots directive`);
    if (canonical.length !== 1) fail(`${label}: expected one canonical URL`);
    if (canonical[0] !== expectedCanonical) {
      fail(`${label}: canonical ${canonical[0]} != ${expectedCanonical}`);
    }
    if (!html.includes(`<meta property="og:url" content="${expectedCanonical}" />`)) {
      fail(`${label}: missing or incorrect og:url`);
    }
  }

  for (const property of [
    'og:type',
    'og:title',
    'og:description',
    'og:image',
    'og:locale',
    'og:site_name',
  ]) {
    if (!html.includes(`property="${property}"`)) {
      fail(`${label}: missing ${property}`);
    }
  }
  for (const name of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
    if (!html.includes(`name="${name}"`)) {
      fail(`${label}: missing ${name}`);
    }
  }
  if (!/property="og:image" content="https:\/\//.test(html)) {
    fail(`${label}: og:image is not an absolute HTTPS URL`);
  }
  if (html.includes('name="keywords"')) {
    fail(`${label}: obsolete meta keywords tag should not be emitted`);
  }

  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) fail(`${label}: expected exactly one H1, found ${h1Count}`);

  const rootMatch = html.match(/<div id="root">([\s\S]*?)<noscript/);
  if (!rootMatch || rootMatch[1].trim().length < 1500) {
    fail(`${label}: pre-rendered content in #root looks empty or too thin`);
  }

  const jsonLdBlocks = extractAll(
    html,
    /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g
  );
  if (!jsonLdBlocks.length) fail(`${label}: no JSON-LD structured data found`);

  const types = [];
  jsonLdBlocks.forEach((block, index) => {
    try {
      const parsed = JSON.parse(block);
      if (parsed['@context'] !== 'https://schema.org') {
        fail(`${label}: JSON-LD block ${index + 1} has wrong @context`);
      }
      collectJsonLdTypes(parsed, types);
    } catch (error) {
      fail(`${label}: JSON-LD block ${index + 1} is invalid JSON (${error.message})`);
    }
  });

  if (notFound) {
    if (!types.includes('Organization')) fail(`${label}: missing Organization JSON-LD`);
  } else {
    const expected = routePath.startsWith('/services/')
      ? ['Service', 'FAQPage', 'BreadcrumbList']
      : expectedTypes[routePath] || ['Organization'];
    for (const type of expected) {
      if (!types.includes(type)) fail(`${label}: missing ${type} JSON-LD`);
    }
  }

  // Internal links: routes, assets and same-page anchor targets.
  const anchors = extractAll(html, /<a\b[^>]*href="([^"]+)"/g);
  for (const rawHref of anchors) {
    const href = decodeEntities(rawHref);
    if (/^(https?:|mailto:|tel:)/.test(href)) continue;
    if (href.startsWith('#')) {
      const id = href.slice(1);
      if (id && !html.includes(`id="${id}"`)) {
        fail(`${label}: hash link ${href} has no matching element id`);
      }
      continue;
    }
    if (!href.startsWith('/')) continue;
    if (!hasFile(href)) {
      fail(`${label}: internal link ${href} does not resolve to a page or asset`);
    }
  }
}

for (const route of indexableRoutes) {
  const file = pageFile(route.path);
  const flatFile = flatPageFile(route.path);
  if (!fs.existsSync(file)) {
    fail(`Missing pre-rendered directory index for ${route.path}: ${file}`);
  }
  if (!fs.existsSync(flatFile)) {
    fail(`Missing flat pre-rendered file for ${route.path}: ${flatFile}`);
  }
  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, 'utf8');
  if (
    route.path !== '/' &&
    fs.existsSync(flatFile) &&
    fs.readFileSync(flatFile, 'utf8') !== html
  ) {
    fail(`${route.path}: flat HTML and directory index HTML differ`);
  }
  validatePage(route.path, html);
}

const notFoundPath = path.join(distDir, '404.html');
if (!fs.existsSync(notFoundPath)) {
  fail('Missing dist/404.html');
} else {
  validatePage('/404', fs.readFileSync(notFoundPath, 'utf8'), { notFound: true });
}

// Sitemap
const sitemapPath = path.join(distDir, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  fail('Missing dist/sitemap.xml');
} else {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  if (!sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) {
    fail('sitemap.xml missing XML declaration');
  }
  if (!sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')) {
    fail('sitemap.xml missing urlset namespace');
  }
  const locs = extractAll(sitemap, /<loc>([\s\S]*?)<\/loc>/g);
  const expectedLocs = indexableRoutes.map((route) =>
    `${siteUrl}${route.path === '/' ? '/' : route.path}`
  );
  if (locs.length !== expectedLocs.length) {
    fail(`sitemap.xml has ${locs.length} URLs, expected ${expectedLocs.length}`);
  }
  if (new Set(locs).size !== locs.length) {
    fail('sitemap.xml contains duplicate <loc> entries');
  }
  for (const loc of expectedLocs) {
    if (!locs.includes(loc)) fail(`sitemap.xml missing ${loc}`);
  }
  if (locs.some((loc) => loc.includes('/404'))) fail('sitemap.xml must not list /404');
  if (locs.some((loc) => /[?#]/.test(loc) || loc !== loc.replace(/\/+$/, '') && loc !== `${siteUrl}/`)) {
    fail('sitemap.xml contains a non-canonical URL, query string or fragment');
  }

  const urlBlocks = [
    ...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g),
  ].map((match) => match[1]);
  if (urlBlocks.length !== indexableRoutes.length) {
    fail(
      `sitemap.xml has ${urlBlocks.length} <url> blocks, expected ${indexableRoutes.length}`
    );
  }
  indexableRoutes.forEach((route, index) => {
    const block = urlBlocks[index] || '';
    const loc = (block.match(/<loc>([\s\S]*?)<\/loc>/) || [])[1];
    const lastmod = (block.match(/<lastmod>([\s\S]*?)<\/lastmod>/) || [])[1];
    const expectedLoc = expectedLocs[index];
    if (loc !== expectedLoc) {
      fail(`sitemap.xml entry ${index + 1} has loc ${loc || '(missing)'}, expected ${expectedLoc}`);
    }
    if (!lastmod || !/^\d{4}-\d{2}-\d{2}$/.test(lastmod)) {
      fail(`sitemap.xml entry ${index + 1} has missing or invalid lastmod`);
    } else if (lastmod !== route.lastmod) {
      fail(
        `sitemap.xml lastmod ${lastmod} for ${route.path} does not match content date ${route.lastmod}`
      );
    }
  });
  if (!sitemap.trim().endsWith('</urlset>')) fail('sitemap.xml closing tag missing');
}

// robots.txt
const robotsPath = path.join(distDir, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  fail('Missing dist/robots.txt');
} else {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  if (!robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`)) {
    fail('robots.txt missing absolute Sitemap directive');
  }
  if (/Crawl-delay|Clean-param|^Host:/im.test(robots)) {
    fail('robots.txt contains unsupported or unnecessary directives');
  }

  const robotGroups = robots
    .split(/\r?\n\s*\r?\n/)
    .map((block) => {
      const lines = block.split(/\r?\n/).map((line) => line.trim());
      return {
        agents: lines
          .filter((line) => /^User-agent:/i.test(line))
          .map((line) => line.split(':').slice(1).join(':').trim()),
        rules: lines.filter((line) => /^(Allow|Disallow):/i.test(line)),
      };
    })
    .filter((group) => group.agents.length);
  const findAgentGroup = (agent) =>
    robotGroups.find((group) =>
      group.agents.some((name) => name.toLowerCase() === agent.toLowerCase())
    );

  for (const agent of [
    '*',
    'Googlebot',
    'Bingbot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'PerplexityBot',
    'Perplexity-User',
  ]) {
    const group = findAgentGroup(agent);
    if (!group) {
      fail(`robots.txt missing group for ${agent}`);
      continue;
    }
    if (!group.rules.some((rule) => /^Allow:\s*\/$/i.test(rule))) {
      fail(`robots.txt group for ${agent} must allow /`);
    }
  }
  for (const agent of ['Google-Extended', 'GPTBot']) {
    const group = findAgentGroup(agent);
    if (!group) {
      fail(`robots.txt missing group for ${agent}`);
      continue;
    }
    if (!group.rules.some((rule) => /^Disallow:\s*\/$/i.test(rule))) {
      fail(`robots.txt group for ${agent} must disallow /`);
    }
    if (group.rules.some((rule) => /^Allow:/i.test(rule))) {
      fail(`robots.txt group for ${agent} must not contain Allow rules`);
    }
  }
  for (const group of robotGroups) {
    if (!group.rules.some((rule) => /^Disallow:\s*\/api\/?$/i.test(rule))) {
      fail(
        `robots.txt group for ${group.agents.join(', ')} must disallow /api/`
      );
    }
  }
}

// llms.txt
const llmsPath = path.join(distDir, 'llms.txt');
if (!fs.existsSync(llmsPath)) {
  fail('Missing dist/llms.txt');
} else {
  const llms = fs.readFileSync(llmsPath, 'utf8');
  for (const servicePath of [
    '/services/cinematic-ai-ads',
    '/services/ugc-ads',
    '/services/branding',
    '/services/web-design',
    '/services/graphic-design',
  ]) {
    if (!llms.includes(`${siteUrl}${servicePath}`)) {
      fail(`llms.txt missing ${servicePath}`);
    }
  }
}

// Core client assets referenced by index.html
const rootHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
for (const asset of extractAll(rootHtml, /(?:src|href)="(\/assets\/[^"]+)"/g)) {
  const assetFile = path.join(distDir, asset.replace(/^\/+/, ''));
  if (!fs.existsSync(assetFile)) fail(`index.html references missing asset ${asset}`);
}

if (errors.length) {
  console.error(`SEO validation failed with ${errors.length} issue(s):`);
  errors.forEach((error) => console.error(` - ${error}`));
  process.exit(1);
}

console.log(
  `SEO validation passed: ${indexableRoutes.length} indexable routes + 404, sitemap.xml, robots.txt, llms.txt and JSON-LD are valid.`
);
