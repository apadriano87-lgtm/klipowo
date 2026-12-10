export interface FaqItem {
  q: string;
  a: string;
}

/** Visible FAQ stays in the markdown. This reads the same text for FAQPage schema. */
export function faqFromMarkdown(markdown: string): FaqItem[] {
  const match = markdown.match(/^## FAQ\s*$/m);
  if (!match || match.index === undefined) return [];
  const tail = markdown.slice(match.index + match[0].length);
  const next = tail.search(/\n## [^#]/);
  const block = next === -1 ? tail : tail.slice(0, next);
  return block
    .split(/^### /m)
    .slice(1)
    .map((part) => {
      const [question, ...rest] = part.split('\n');
      const answer = rest.join(' ').replace(/\s+/g, ' ').trim();
      return { q: question.trim(), a: answer };
    })
    .filter((item) => item.q && item.a);
}
