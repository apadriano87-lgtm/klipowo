import { getCollection } from 'astro:content';
import type { Category } from '../data/categories';
import { posts, type Lang } from '../data/site';
import { coverPng, coverWebp } from './covers';
import { readingMinutes } from './reading';

export interface ArticleCard {
  title: string;
  description: string;
  path: string;
  date: string;
  category: Category;
  minutes: number;
  cover: string;
  coverAlt: string;
  og: string;
}

function iso(value: Date | string) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value).slice(0, 10);
}

export async function listArticles(lang: Lang): Promise<ArticleCard[]> {
  const seo = await getCollection('blog', ({ data }) => data.lang === lang);
  const classic: ArticleCard[] = posts.map((post) => ({
    title: post[lang].title,
    description: post[lang].description,
    path: post[lang].path,
    date: post.date,
    category: post.category,
    minutes: post.minutes,
    cover: post[lang].cover,
    coverAlt: post[lang].coverAlt,
    og: post[lang].cover.replace('/covers/', '/og-').replace('.webp', '.png'),
  }));
  const extra: ArticleCard[] = seo.map((entry) => {
    const slug = entry.data.slug;
    const body = entry.body ?? '';
    return {
      title: entry.data.title,
      description: entry.data.description,
      path: lang === 'pl' ? `/blog/${slug}/` : `/en/blog/${slug}/`,
      date: iso(entry.data.date),
      category: entry.data.category,
      minutes: readingMinutes(body, lang),
      cover: coverWebp(lang, slug),
      coverAlt: entry.data.coverAlt,
      og: coverPng(lang, slug),
    };
  });
  return [...classic, ...extra].sort(
    (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, lang),
  );
}

export function relatedTo(items: ArticleCard[], path: string, category: Category, limit = 3) {
  const others = items.filter((item) => item.path !== path);
  const same = others.filter((item) => item.category === category);
  const rest = others.filter((item) => item.category !== category);
  return [...same, ...rest].slice(0, limit);
}
