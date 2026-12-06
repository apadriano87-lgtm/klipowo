import { defineConfig } from 'astro/config';
import { SITE_URL } from './site.config.mjs';

function rehypeArticleHtml() {
  const walk = (node) => {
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
      if (child?.type === 'element' && child.tagName === 'a') {
        const href = String(child.properties?.href ?? '');
        if (href.includes('submagic.co')) {
          child.properties.rel = 'sponsored noopener noreferrer';
          child.properties.target = '_blank';
        }
      }
      walk(child);
    }
  };
  return (tree) => walk(tree);
}

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  markdown: {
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
