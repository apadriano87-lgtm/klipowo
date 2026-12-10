import type { APIRoute } from 'astro';
import { absolute } from '../config';
import { clips } from '../data/clips';

export const GET: APIRoute = () => {
  const urls = clips
    .map(
      (clip) => `  <url>
    <loc>${absolute(clip.article)}</loc>
    <video:video>
      <video:thumbnail_loc>${absolute(clip.poster)}</video:thumbnail_loc>
      <video:title>${escapeXml(clip.title)}</video:title>
      <video:description>${escapeXml(clip.description)}</video:description>
      <video:content_loc>${absolute(clip.src)}</video:content_loc>
      <video:duration>${clip.seconds}</video:duration>
      <video:publication_date>${clip.uploaded}</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
      <video:live>no</video:live>
    </video:video>
  </url>`,
    )
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
