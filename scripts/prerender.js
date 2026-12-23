import process from 'node:process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { indexableRoutes } from '../src/data/siteRoutes.js';
import { getRouteSeo, buildHeadTags } from '../src/data/seo.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const templatePath = path.join(distDir, 'index.html');

const siteUrl = (
  process.env.VITE_SITE_URL || 'https://www.cresgrow.com'
).replace(/\/+$/, '');

const template = fs.readFileSync(templatePath, 'utf8');

if (
  !template.includes('<!--seo-head-start-->') ||
  !template.includes('<!--seo-head-end-->')
) {
  throw new Error(
    'index.html is missing the <!--seo-head-start--> / <!--seo-head-end--> markers.'
  );
}

if (!template.includes('<div id="root"></div>')) {
  throw new Error('Built index.html is missing the empty #root container.');
}

const serverEntryUrl = pathToFileURL(
  path.join(projectRoot, 'dist-server', 'entry-server.js')
).href;

const { render } = await import(serverEntryUrl);

function renderHtml(routePath) {
  const { html: appHtml } = render(routePath);
  const { metadata, structuredData } = getRouteSeo(routePath);
  const headHtml = buildHeadTags(metadata, structuredData);

  return template
    .replace(
      /<!--seo-head-start-->[\s\S]*?<!--seo-head-end-->/,
      `<!--seo-head-start-->\n    ${headHtml}\n    <!--seo-head-end-->`
    )
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
}

function writePage(routePath, html) {
  if (routePath === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html);
    return;
  }

  const segments = routePath.split('/').filter(Boolean);

  // Write a flat .html file so extensionless URLs like /about resolve on
  // Vercel (cleanUrls), plus a directory index for hosts that expect /about/.
  const flatFile = path.join(distDir, ...segments) + '.html';
  fs.mkdirSync(path.dirname(flatFile), { recursive: true });
  fs.writeFileSync(flatFile, html);

  const indexDir = path.join(distDir, ...segments);
  fs.mkdirSync(indexDir, { recursive: true });
  fs.writeFileSync(path.join(indexDir, 'index.html'), html);
}

for (const route of indexableRoutes) {
  const html = renderHtml(route.path);
  writePage(route.path, html);
  console.log(`Pre-rendered ${route.path}`);
}

const notFoundHtml = renderHtml('/404');
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml);
console.log('Pre-rendered /404 -> dist/404.html');

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function sitemapLastmod(route) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(route.lastmod || '')) {
    throw new Error(
      `${route.path} is missing a valid YYYY-MM-DD content lastmod date.`
    );
  }
  const parsed = new Date(`${route.lastmod}T00:00:00Z`);
  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.toISOString().slice(0, 10) !== route.lastmod
  ) {
    throw new Error(`${route.path} has an invalid lastmod date: ${route.lastmod}`);
  }
  return route.lastmod;
}

const urlEntries = indexableRoutes
  .map(
    (route) => `  <url>
    <loc>${escapeXml(`${siteUrl}${route.path === '/' ? '/' : route.path}`)}</loc>
    <lastmod>${escapeXml(sitemapLastmod(route))}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority.toFixed(1)}</priority>
  </url>`
  )
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);
console.log(`Generated sitemap.xml with ${indexableRoutes.length} indexable routes`);

const robotsSource = fs.readFileSync(
  path.join(projectRoot, 'public', 'robots.txt'),
  'utf8'
);
const configuredRobots = robotsSource.replaceAll(
  'https://www.cresgrow.com',
  siteUrl
);
fs.writeFileSync(path.join(distDir, 'robots.txt'), configuredRobots);
console.log('Generated robots.txt');

const llmsSource = fs.readFileSync(
  path.join(projectRoot, 'public', 'llms.txt'),
  'utf8'
);
const configuredLlms = llmsSource.replaceAll(
  'https://www.cresgrow.com',
  siteUrl
);
fs.writeFileSync(path.join(distDir, 'llms.txt'), configuredLlms);
console.log('Generated llms.txt with the configured site URL');
