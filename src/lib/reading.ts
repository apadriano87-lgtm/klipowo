import type { Lang } from '../data/site';

export function readingMinutes(markdown: string, lang: Lang) {
  const words = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_\[\]()`]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 1).length;
  const perMinute = lang === 'pl' ? 180 : 210;
  return Math.max(3, Math.round(words / perMinute));
}
