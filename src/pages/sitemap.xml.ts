import type { APIRoute } from 'astro';
import { absolute, CONTENT_UPDATED } from '../config';
import { seoRoutes } from '../data/seo-pairs';
import { allRoutes } from '../data/site';

export const GET: APIRoute = () => {
  const urls = [...allRoutes(CONTENT_UPDATED), ...seoRoutes()]
    .flatMap((route) => {
      const pairs = [
        [route.pl, route.pl, route.en],
        [route.en, route.pl, route.en],
      ] as const;
      return pairs.map(([loc, pl, en]) => `  <url>
    <loc>${absolute(loc)}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <xhtml:link rel="alternate" hreflang="pl" href="${absolute(pl)}" />
    <xhtml:link rel="alternate" hreflang="en" href="${absolute(en)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(pl)}" />
  </url>`);
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
