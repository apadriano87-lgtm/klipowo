import { slugifyHeading } from './slug';

export interface Heading {
  depth: 2 | 3;
  id: string;
  text: string;
}

export function headingsFromMarkdown(markdown: string): Heading[] {
  const counts = new Map<string, number>();
  const headings: Heading[] = [];
  for (const match of markdown.matchAll(/^(#{2,3})\s+(.+)$/gm)) {
    const depth = (match[1].length === 2 ? 2 : 3) as 2 | 3;
    const text = match[2].replace(/[`*]/g, '').trim();
    let id = slugifyHeading(text);
    const seen = counts.get(id) ?? 0;
    counts.set(id, seen + 1);
    if (seen) id = `${id}-${seen + 1}`;
    headings.push({ depth, id, text });
  }
  return headings;
}
