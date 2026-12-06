import { defineConfig } from 'astro/config';
import { SITE_URL } from './site.config.mjs';

function rehypeAffiliateLinks() {
  const walk = (node) => {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'element' && node.tagName === 'a') {
      const href = String(node.properties?.href ?? '');
      if (href.includes('submagic.co')) {
        node.properties.rel = 'sponsored noopener noreferrer';
        node.properties.target = '_blank';
      }
    }
    for (const child of node.children ?? []) walk(child);
  };
  return (tree) => walk(tree);
}

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  markdown: {
    rehypePlugins: [rehypeAffiliateLinks],
  },
  build: {
    format: 'directory',
  },
  i18n: {
    defaultLocale: 'pl',
    locales: ['pl', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
