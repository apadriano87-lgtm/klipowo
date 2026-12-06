import { getCollection } from 'astro:content';
import { posts, type Lang } from '../data/site';

export interface ArticleCard {
  title: string;
  description: string;
  path: string;
  date: string;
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
  }));
  const extra: ArticleCard[] = seo.map((entry) => ({
    title: entry.data.title,
    description: entry.data.description,
    path: lang === 'pl' ? `/blog/${entry.data.slug}/` : `/en/blog/${entry.data.slug}/`,
    date: iso(entry.data.date),
  }));
  return [...classic, ...extra].sort(
    (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title),
  );
}
