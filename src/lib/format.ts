import type { Lang } from '../data/site';

export function formatDate(iso: string, lang: Lang) {
  const [year, month, day] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(lang === 'pl' ? 'pl-PL' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function seoTitle(title: string) {
  return title.includes('Klipowo') ? title : `${title} — Klipowo`;
}
