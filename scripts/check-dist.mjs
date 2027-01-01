import fs from 'node:fs';
import path from 'node:path';
import { AFFILIATE_URL, PARTNER_TOOLS, PROMO_CODE, SITE_URL } from '../site.config.mjs';

const affiliate = new URL(AFFILIATE_URL);
function samePartner(href) {
  try {
    const url = new URL(href);
    const host = (value) => value.replace(/^www\./, '');
    return (
      host(url.hostname) === host(affiliate.hostname) &&
      url.searchParams.get('via') === affiliate.searchParams.get('via')
    );
  } catch {
    return false;
  }
}

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const disclosurePl =
  'Linki partnerskie: jeśli kupisz, dostaniemy prowizję bez dodatkowych kosztów dla Ciebie.';
const disclosureEn =
  'Affiliate links: if you buy, we earn a commission at no extra cost to you.';

const expected = [
  'index.html',
  'blog/index.html',
  'blog/napisy-ai-na-tiktoku/index.html',
  'blog/5-hakow-na-pierwsze-3-sekundy/index.html',
  'blog/submagic-czy-capcut/index.html',
  'o-nas/index.html',
  'prawne/index.html',
  'en/index.html',
  'en/blog/index.html',
  'en/blog/ai-captions-for-tiktok/index.html',
  'en/blog/5-hooks-for-the-first-3-seconds/index.html',
  'en/blog/submagic-vs-capcut/index.html',
  'en/about/index.html',
  'en/legal/index.html',
  '404.html',
  '50-hookow.pdf',
  'en/50-hooks.pdf',
  'sitemap.xml',
  'robots.txt',
  'llms.txt',
  'llms-full.txt',
  'favicon.svg',
  '.htaccess',
];

const failures = [];
function fail(message) {
  failures.push(message);
}

function walk(dir, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

function decode(value) {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'");
}

if (!fs.existsSync(dist)) fail('dist/ is missing. Run npm run build first.');

for (const rel of expected) {
  if (!fs.existsSync(path.join(dist, rel))) fail(`missing ${rel}`);
}

const htmlFiles = fs.existsSync(dist)
  ? walk(dist).filter((file) => file.endsWith('.html'))
  : [];

for (const file of htmlFiles) {
  const rel = path.relative(dist, file);
  const html = fs.readFileSync(file, 'utf8');
  const h1 = html.match(/<h1[\s>]/g) ?? [];
  if (h1.length !== 1) fail(`${rel} has ${h1.length} h1 tags`);

  const isEn = rel === 'en' || rel.startsWith(`en${path.sep}`);
  const is404 = rel === '404.html';
  if (!is404 && !html.includes(isEn ? 'lang="en"' : 'lang="pl"')) {
    fail(`${rel} has the wrong html lang`);
  }
  if (!html.includes(isEn ? disclosureEn : disclosurePl)) {
    fail(`${rel} is missing the affiliate disclosure`);
  }
  if (html.includes('partner-tool:')) fail(rel + ' contains an unrendered partner tool');

  if (is404) {
    if (!html.includes('noindex')) fail('404 is indexable');
    continue;
  }

  if (!html.includes('rel="canonical"')) fail(`${rel} has no canonical`);
  if (!html.includes('hreflang="pl"') || !html.includes('hreflang="en"') || !html.includes('hreflang="x-default"')) {
    fail(`${rel} is missing hreflang`);
  }
  if (!html.includes('property="og:title"') || !html.includes('name="description"')) {
    fail(`${rel} is missing title metadata`);
  }
  if (html.includes('og:image') && !html.includes(`${SITE_URL}/og-`)) {
    fail(`${rel} og:image is not on ${SITE_URL}`);
  }

  const anchors = html.match(/<a\b[^>]*>/g) ?? [];
  for (const tag of anchors) {
    const hrefMatch = tag.match(/href="([^"]*)"/);
    if (!hrefMatch) continue;
    const href = decode(hrefMatch[1]);
    if (href.includes('submagic.co') && !samePartner(href)) {
      fail(`${rel} has a Submagic href outside the configured partner: ${href}`);
    }
    for (const tool of Object.values(PARTNER_TOOLS)) {
      if (href === tool.url) {
        if (!tag.includes('rel="sponsored nofollow noopener"') || !tag.includes('target="_blank"')) {
          fail(rel + ' partner link has incorrect rel or target: ' + href);
        }
        const note = isEn ? '(affiliate link) #ad' : '(link partnerski) #reklama';
        if (!html.includes(note)) fail(rel + ' is missing the partner link note');
      }
    }
    if (samePartner(href) && !tag.includes('sponsored')) {
      fail(`${rel} affiliate anchor is missing rel=sponsored`);
    }
    if (href.startsWith('/') && !href.startsWith('//')) {
      const clean = href.split('#')[0].split('?')[0];
      const target = clean.endsWith('/')
        ? path.join(dist, clean, 'index.html')
        : path.join(dist, clean);
      if (!fs.existsSync(target)) fail(`${rel} links to missing ${href}`);
    }
  }
}

const home = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const homeEn = fs.readFileSync(path.join(dist, 'en/index.html'), 'utf8');
if (PROMO_CODE && (!home.includes(PROMO_CODE) || !homeEn.includes(PROMO_CODE))) {
  fail('home pages do not show the promo code');
}
if (!home.includes('Rób viralowe shorty') || !homeEn.includes('Make viral shorts')) {
  fail('hero copy is missing');
}
if (!home.includes('Link partnerski #reklama') || !homeEn.includes('Affiliate link #ad')) {
  fail('home is missing the short affiliate note');
}
if (!home.includes('/examples/klip-01-PL-napisy-ai-w-2-minuty.mp4')) {
  fail('Polish home is missing example clips');
}
if (!homeEn.includes('/examples/clip-04-EN-ai-captions-in-2-minutes.mp4')) {
  fail('English home is missing example clips');
}
if (home.includes('disclose-bar') || homeEn.includes('disclose-bar')) {
  fail('disclosure banner is still on the home page');
}
if (!home.includes('Pobierz za darmo 50 hooków') || !home.includes('/50-hookow.pdf')) {
  fail('Polish home is missing the lead-magnet download');
}
if (!homeEn.includes('Free: 50 hooks') || !homeEn.includes('/en/50-hooks.pdf')) {
  fail('English home is missing the lead-magnet download');
}

const robots = fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8');
if (!robots.includes(`${SITE_URL}/sitemap.xml`)) fail('robots.txt sitemap URL is wrong');
if (!robots.includes('User-agent: *') || !robots.includes('Allow: /')) fail('robots.txt is missing the global allow');
for (const agent of [
  'Googlebot',
  'Bingbot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'ClaudeBot',
  'Claude-SearchBot',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
]) {
  if (!robots.includes(`User-agent: ${agent}`)) fail(`robots.txt is missing ${agent}`);
}

const llms = fs.readFileSync(path.join(dist, 'llms.txt'), 'utf8');
const llmsFull = fs.readFileSync(path.join(dist, 'llms-full.txt'), 'utf8');
for (const [name, body] of [
  ['llms.txt', llms],
  ['llms-full.txt', llmsFull],
]) {
  if (!body.startsWith('# Klipowo')) fail(`${name} is missing the H1 title`);
  if (!body.includes(`${SITE_URL}/`)) fail(`${name} is missing the site URL`);
  if (!body.includes(`${SITE_URL}/en/`)) fail(`${name} is missing the English home URL`);
  if (!body.includes(`${SITE_URL}/50-hookow.pdf`)) fail(`${name} is missing the Polish PDF`);
  if (!body.includes(`${SITE_URL}/en/50-hooks.pdf`)) fail(`${name} is missing the English PDF`);
  if (!body.includes(`${SITE_URL}/blog/automatyczne-napisy-tiktok-nie-dzialaja/`)) {
    fail(`${name} is missing a Polish blog URL`);
  }
  if (!body.includes(`${SITE_URL}/en/blog/tiktok-auto-captions-not-working/`)) {
    fail(`${name} is missing an English blog URL`);
  }
}

const indexNowKeys = fs
  .readdirSync(dist)
  .filter((name) => /^[A-Za-z0-9-]{8,128}\.txt$/.test(name) && !['robots.txt', 'llms.txt', 'llms-full.txt'].includes(name));
if (indexNowKeys.length !== 1) {
  fail(`expected exactly one IndexNow key file in dist/, found ${indexNowKeys.join(', ') || 'none'}`);
} else {
  const key = indexNowKeys[0].slice(0, -4);
  const body = fs.readFileSync(path.join(dist, indexNowKeys[0]), 'utf8').trim();
  if (body !== key) fail(`IndexNow key file ${indexNowKeys[0]} does not contain its own key`);
}

if (!home.includes('"@type":"Organization"') || !homeEn.includes('"@type":"Organization"')) {
  fail('home pages are missing Organization JSON-LD');
}
if (!home.includes('"@type":"WebSite"') || !homeEn.includes('"@type":"WebSite"')) {
  fail('home pages are missing WebSite JSON-LD');
}

const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
for (const needle of [
  `${SITE_URL}/`,
  `${SITE_URL}/en/`,
  `${SITE_URL}/blog/napisy-ai-na-tiktoku/`,
  `${SITE_URL}/en/blog/ai-captions-for-tiktok/`,
  `${SITE_URL}/o-nas/`,
  `${SITE_URL}/en/about/`,
  `${SITE_URL}/prawne/`,
  `${SITE_URL}/en/legal/`,
  `${SITE_URL}/blog/submagic/`,
  `${SITE_URL}/en/blog/submagic/`,
  `${SITE_URL}/blog/youtube-shorts-canva/`,
  `${SITE_URL}/en/blog/youtube-shorts-canva/`,
  `${SITE_URL}/blog/neuralese/`,
  `${SITE_URL}/en/blog/neuralese/`,
  `${SITE_URL}/blog/submagic-cena/`,
  `${SITE_URL}/en/blog/submagic-pricing-plans/`,
  `${SITE_URL}/blog/napisy-do-rolek-po-polsku/`,
  `${SITE_URL}/en/blog/add-captions-to-instagram-reels/`,
]) {
  if (!sitemap.includes(needle)) fail(`sitemap missing ${needle}`);
}

const banned = ['lorem ipsum', 'TODO', '4,000,000', '4 million users'];
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8').toLowerCase();
  for (const word of banned) {
    if (html.includes(word.toLowerCase())) {
      fail(`${path.relative(dist, file)} contains banned copy: ${word}`);
    }
  }
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log(`Checked ${htmlFiles.length} HTML files and ${expected.length} expected outputs.`);
