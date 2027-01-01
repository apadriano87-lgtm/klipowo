import type { Lang } from './site';

export const categoryIds = ['tutorial', 'comparison', 'guide', 'trend'] as const;
export type Category = (typeof categoryIds)[number];

export const categoryMeta: Record<Lang, Record<Category, { label: string; hash: string }>> = {
  pl: {
    trend: { label: 'Nowości AI', hash: 'trendy' },
    tutorial: { label: 'Tutoriale', hash: 'tutoriale' },
    comparison: { label: 'Porównania', hash: 'porownania' },
    guide: { label: 'Poradniki', hash: 'poradniki' },
  },
  en: {
    trend: { label: 'AI news', hash: 'trends' },
    tutorial: { label: 'Tutorials', hash: 'tutorials' },
    comparison: { label: 'Comparisons', hash: 'comparisons' },
    guide: { label: 'Guides', hash: 'guides' },
  },
};
