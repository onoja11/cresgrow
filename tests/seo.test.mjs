import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { coreRoutes, contentRoutes } from '../src/data/siteRoutes.js';
import {
  buildHeadTags,
  getBreadcrumbs,
  getRouteSeo,
  organizationId,
  siteConfig,
} from '../src/data/seo.js';

test('every core route has unique metadata and indexable canonical URL', () => {
  const titles = new Set();
  const descriptions = new Set();

  for (const route of coreRoutes) {
    const { metadata, structuredData } = getRouteSeo(route.path);
    assert.ok(metadata.title.length > 10, `${route.path} title`);
    assert.ok(metadata.description.length >= 70, `${route.path} description`);
    assert.ok(metadata.description.length <= 180, `${route.path} description length`);
    assert.equal(metadata.canonical, route.path);
    assert.equal(metadata.robots, 'index, follow');
    assert.ok(!titles.has(metadata.title), `duplicate title for ${route.path}`);
    assert.ok(
      !descriptions.has(metadata.description),
      `duplicate description for ${route.path}`
    );
    titles.add(metadata.title);
    descriptions.add(metadata.description);

    assert.ok(structuredData.length > 0, `${route.path} structured data`);
    for (const item of structuredData) {
      assert.equal(item['@context'], 'https://schema.org');
      assert.ok(item['@type']);
      assert.doesNotThrow(() => JSON.parse(JSON.stringify(item)));
    }

    const head = buildHeadTags(metadata, structuredData);
    assert.ok(head.includes(`<title>${metadata.title.replace(/&/g, '&amp;')}</title>`));
    assert.ok(
      head.includes(`<link rel="canonical" href="${siteConfig.url}${route.path}" />`)
    );
    assert.ok(head.includes('application/ld+json'));
    assert.ok(!head.includes('name="keywords"'));
  }
});

test('core routes use explicit valid sitemap lastmod content dates', () => {
  for (const route of coreRoutes) {
    assert.match(route.lastmod, /^\d{4}-\d{2}-\d{2}$/, `${route.path} lastmod`);
    assert.equal(
      new Date(`${route.lastmod}T00:00:00Z`).toISOString().slice(0, 10),
      route.lastmod,
      `${route.path} lastmod is a real calendar date`
    );
  }
  for (const route of contentRoutes) {
    assert.match(route.lastmod, /^\d{4}-\d{2}-\d{2}$/, `${route.path} lastmod`);
  }
});

test('Organization structured data uses confirmed Abuja location and email', () => {
  const { structuredData } = getRouteSeo('/');
  const organization = structuredData.find((item) => item['@type'] === 'Organization');
  assert.equal(organization['@id'], organizationId);
  assert.equal(organization.email, 'cresgrow.co@gmail.com');
  assert.equal(organization.address.addressLocality, 'Abuja');
  assert.equal(organization.address.addressCountry, 'NG');
  assert.ok(!('streetAddress' in organization.address));
});

test('service routes include Service, FAQ and Breadcrumb structured data', () => {
  const servicePaths = coreRoutes
    .map((route) => route.path)
    .filter((path) => path.startsWith('/services/'));

  assert.equal(servicePaths.length, 5);

  for (const path of servicePaths) {
    const { structuredData } = getRouteSeo(path);
    const types = structuredData.map((item) => item['@type']);
    assert.ok(types.includes('Service'), `${path} Service`);
    assert.ok(types.includes('FAQPage'), `${path} FAQPage`);
    assert.ok(types.includes('BreadcrumbList'), `${path} BreadcrumbList`);
    assert.ok(types.includes('Organization'), `${path} Organization`);
  }
});

test('robots policy allows search/answer crawlers and blocks training crawlers', () => {
  const robots = fs.readFileSync(
    new URL('../public/robots.txt', import.meta.url),
    'utf8'
  );
  const groups = robots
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
  const groupFor = (agent) =>
    groups.find((group) =>
      group.agents.some((name) => name.toLowerCase() === agent.toLowerCase())
    );

  for (const agent of [
    'Googlebot',
    'Bingbot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'PerplexityBot',
    'Perplexity-User',
  ]) {
    const group = groupFor(agent);
    assert.ok(group, `missing robots group for ${agent}`);
    assert.ok(
      group.rules.some((rule) => /^Allow:\s*\/$/i.test(rule)),
      `${agent} must be allowed`
    );
  }
  for (const agent of ['Google-Extended', 'GPTBot']) {
    const group = groupFor(agent);
    assert.ok(group, `missing robots group for ${agent}`);
    assert.ok(
      group.rules.some((rule) => /^Disallow:\s*\/$/i.test(rule)),
      `${agent} must be disallowed`
    );
    assert.ok(
      !group.rules.some((rule) => /^Allow:/i.test(rule)),
      `${agent} must not contain Allow rules`
    );
  }
  for (const group of groups) {
    assert.ok(
      group.rules.some((rule) => /^Disallow:\s*\/api\/?$/i.test(rule)),
      `group for ${group.agents.join(', ')} must disallow /api/`
    );
  }
  assert.ok(robots.includes('Sitemap: https://www.cresgrow.com/sitemap.xml'));
});

test('404 metadata is noindex and has no canonical URL', () => {
  const { metadata } = getRouteSeo('/404');
  assert.equal(metadata.robots, 'noindex, follow');
  assert.equal(metadata.canonical, null);
  const head = buildHeadTags(metadata, getRouteSeo('/404').structuredData);
  assert.ok(head.includes('name="robots" content="noindex, follow"'));
  assert.ok(!head.includes('rel="canonical"'));
});

test('unknown routes fall back to noindex metadata', () => {
  const { metadata } = getRouteSeo('/this-route-does-not-exist');
  assert.equal(metadata.robots, 'noindex, follow');
  assert.equal(metadata.canonical, null);
});

test('breadcrumbs reflect service hierarchy and home has none', () => {
  assert.deepEqual(getBreadcrumbs('/'), []);
  const crumbs = getBreadcrumbs('/services/cinematic-ai-ads');
  assert.deepEqual(
    crumbs.map((crumb) => crumb.name),
    ['Home', 'Services', 'Cinematic AI Ads']
  );
});

test('content collections are wired for future articles and case studies', () => {
  for (const route of contentRoutes) {
    const { metadata, structuredData } = getRouteSeo(route.path);
    assert.ok(metadata.title);
    assert.ok(metadata.canonical);
    assert.ok(structuredData.some((item) => item['@type'] === 'Article'));
  }
});

test('service FAQ data and general FAQs are present', async () => {
  const { generalFAQs } = await import('../src/data/faqs.js');
  const { services } = await import('../src/data/services.js');
  assert.ok(generalFAQs.length >= 9);
  assert.equal(services.length, 5);
  for (const service of services) {
    assert.ok(service.faqs.length >= 3, `${service.id} FAQs`);
    assert.ok(service.benefits.length >= 3, `${service.id} benefits`);
    assert.ok(service.process.length >= 3, `${service.id} process`);
  }
});
