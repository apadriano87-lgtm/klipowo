import type { Lang } from '../data/site';

const blog = {
  pl: {
    metaTitle: 'AI: nowości, narzędzia i poradniki — Klipowo',
    metaDescription:
      'Nowości ze świata AI, testy narzędzi i praktyczne poradniki Klipowo: modele AI, agenci, napisy do shortów, hooki i montaż. Po polsku.',
    kicker: 'Blog AI · Klipowo',
    h1: 'AI: nowości, narzędzia i poradniki',
    lead: 'Najważniejsze nowości ze świata sztucznej inteligencji oraz praktyczne narzędzia i poradniki dla twórców. Konkretne fakty, porównania i instrukcje, które przydają się od razu.',
    filters: 'Kategorie bloga',
    featuredLabel: 'Najnowszy wpis',
    readArticle: 'Czytaj artykuł',
    toolsGroup: 'Narzędzia i poradniki',
    toolsGroupHash: 'narzedzia',
    toolHooks: 'Pomysły na hooki',
    toolCheck: 'Checklista przed publikacją',
    toolTemplates: 'Szablony napisów',
    toolPdf: 'PDF: 50 hooków',
  },
  en: {
    metaTitle: 'AI news, tools and guides — Klipowo',
    metaDescription:
      'AI news, tool comparisons and practical guides from Klipowo: AI models, agents, video captions, hooks and short-form workflows.',
    kicker: 'AI Blog · Klipowo',
    h1: 'AI news, tools and guides',
    lead: 'Key developments across AI alongside practical tools and step-by-step guides for creators. Verified facts, comparisons and workflows you can use right away.',
    filters: 'Blog categories',
    featuredLabel: 'Latest featured',
    readArticle: 'Read article',
    toolsGroup: 'Tools & guides',
    toolsGroupHash: 'tools',
    toolHooks: 'Hook ideas',
    toolCheck: 'Pre-publish checklist',
    toolTemplates: 'Caption templates',
    toolPdf: 'PDF: 50 hooks',
  },
} as const;

export function blogCopy(lang: Lang) {
  return blog[lang];
}
