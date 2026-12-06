import type { APIRoute } from 'astro';
import { renderLlms } from '../lib/llms';

export const GET: APIRoute = async () => {
  const body = await renderLlms('short');
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
