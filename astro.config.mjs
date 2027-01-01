import { defineConfig } from 'astro/config';
import { SITE_URL } from './site.config.mjs';
import { remarkPartnerTools } from './src/data/partner-tools.mjs';
import { slugifyHeading } from './src/lib/slug.ts';

function textOf(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value || '';
  if (!Array.isArray(node.children)) return '';
  return node.children.map(textOf).join('');
}

function rehypeArticleHtml() {
  const walk = (node, counts) => {
    if (!node || typeof node !== 'object' || !Array.isArray(node.children)) return;
    for (let i = 0; i < node.children.length; i += 1) {
      const child = node.children[i];
      if (child?.type === 'element' && child.tagName === 'table') {
        node.children[i] = {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-wrap'] },
          children: [child],
        };
        continue;
      }
      if (child?.type === 'element' && (child.tagName === 'h2' || child.tagName === 'h3')) {
        child.properties = child.properties || {};
        if (!child.properties.id) {
          let id = slugifyHeading(textOf(child));
          const seen = counts.get(id) || 0;
          counts.set(id, seen + 1);
          if (seen) id = `${id}-${seen + 1}`;
          child.properties.id = id;
        }
      }
      if (child?.type === 'element' && child.tagName === 'img') {
        child.properties = child.properties || {};
        if (!child.properties.loading) child.properties.loading = 'lazy';
        if (!child.properties.decoding) child.properties.decoding = 'async';
        const src = String(child.properties.src || '');
        if (src.includes('/graphics/') && !child.properties.width) {
          child.properties.width = 1400;
          child.properties.height = 900;
        }
      }
      if (child?.type === 'element' && child.tagName === 'a') {
        const href = String(child.properties?.href ?? '');
        if (href.includes('submagic.co')) {
          child.properties.rel = 'sponsored noopener noreferrer';
          child.properties.target = '_blank';
        }
      }
      walk(child, counts);
    }
  };
  return (tree) => walk(tree, new Map());
}

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  markdown: {
    remarkPlugins: [remarkPartnerTools],
    rehypePlugins: [rehypeArticleHtml],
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
