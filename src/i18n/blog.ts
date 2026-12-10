import type { Lang } from '../data/site';

const blog = {
  pl: {
    metaTitle: 'Poradnik — Klipowo',
    metaDescription:
      'Tutoriale, porównania i poradniki Klipowo: napisy AI, hooki, cięcie shortów i wybór narzędzia. Po polsku.',
    kicker: 'Blog',
    h1: 'Poradnik, który da się zrobić przy biurku',
    lead: 'Tutoriale krok po kroku, porównania narzędzi i listy kontrolne. Każdy tekst kończy się decyzją, co zrobić na własnym nagraniu.',
    filters: 'Kategorie',
    toolHooks: 'Pomysły na hooki',
    toolCheck: 'Checklista przed publikacją',
    toolTemplates: 'Szablony napisów',
    toolPdf: 'PDF: 50 hooków',
  },
  en: {
    metaTitle: 'Guide — Klipowo',
    metaDescription:
      'Klipowo tutorials, comparisons and guides: AI captions, hooks, cutting shorts and choosing a tool.',
    kicker: 'Blog',
    h1: 'A guide you can use at your desk',
    lead: 'Step-by-step tutorials, tool comparisons and checklists. Each piece ends with what to do on your own recording.',
    filters: 'Categories',
    toolHooks: 'Hook ideas',
    toolCheck: 'Pre-publish checklist',
    toolTemplates: 'Caption templates',
    toolPdf: 'PDF: 50 hooks',
  },
} as const satisfies Record<Lang, object>;

export function blogCopy(lang: Lang) {
  return blog[lang];
}
