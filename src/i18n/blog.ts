import type { Lang } from '../data/site';

const blog = {
  pl: {
    metaTitle: 'Poradnik — Klipowo',
    metaDescription:
      'Teksty Klipowo o napisach AI, pierwszych sekundach shorta i wyborze między Submagic a CapCut.',
    kicker: 'Blog',
    h1: 'Poradnik, który da się zrobić przy biurku',
    lead: 'Trzy teksty na start. Każdy kończy się decyzją, nie listą dziesięciu narzędzi.',
  },
  en: {
    metaTitle: 'Guide — Klipowo',
    metaDescription:
      'Klipowo on AI captions, the first seconds of a short, and choosing between Submagic and CapCut.',
    kicker: 'Blog',
    h1: 'A guide you can use at your desk',
    lead: 'Three pieces to start. Each one ends in a decision, not a roundup of ten tools.',
  },
} as const satisfies Record<Lang, object>;

export function blogCopy(lang: Lang) {
  return blog[lang];
}
