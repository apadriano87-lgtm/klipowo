import type { APIRoute } from 'astro';
import { absolute } from '../config';

/** Explicit allow list for major search and AI crawlers, plus a global allow. */
const CRAWLERS = [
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
] as const;

export const GET: APIRoute = () => {
  const blocks = ['User-agent: *\nAllow: /']
    .concat(CRAWLERS.map((agent) => `User-agent: ${agent}\nAllow: /`))
    .join('\n\n');

  const body = `${blocks}

Sitemap: ${absolute('/sitemap.xml')}
Sitemap: ${absolute('/sitemap-video.xml')}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
