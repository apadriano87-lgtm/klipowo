export type Lang = 'pl' | 'en';

export interface LocalizedPost {
  path: string;
  title: string;
  seoTitle?: string;
  description: string;
  kicker: string;
}

export interface Post {
  key: string;
  date: string;
  minutes: number;
  pl: LocalizedPost;
  en: LocalizedPost;
}

export const pages = {
  home: { pl: '/', en: '/en/' },
  blog: { pl: '/blog/', en: '/en/blog/' },
  about: { pl: '/o-nas/', en: '/en/about/' },
  legal: { pl: '/prawne/', en: '/en/legal/' },
} as const;

export const posts: Post[] = [
  {
    key: 'captions',
    date: '2026-12-05',
    minutes: 5,
    pl: {
      path: '/blog/napisy-ai-na-tiktoku/',
      title: 'Jak dodać animowane napisy AI do TikToka',
      description:
        'Nagranie, język, styl słowo po słowie, korekta i eksport 9:16 w Submagic. Ścieżka praktyczna, bez obietnicy zasięgów.',
      kicker: 'Napisy',
    },
    en: {
      path: '/en/blog/ai-captions-for-tiktok/',
      title: 'How to add animated AI captions to a TikTok',
      description:
        'Record, set the language, pick word-by-word captions, fix the transcript and export 9:16. A practical Submagic path, with no promise of views.',
      kicker: 'Captions',
    },
  },
  {
    key: 'hooks',
    date: '2026-12-05',
    minutes: 3,
    pl: {
      path: '/blog/5-hakow-na-pierwsze-3-sekundy/',
      title: '5 hooków na pierwsze 3 sekundy shorta',
      description:
        'Pięć układów pierwszego zdania do TikToka, Shorts i Reels. Przykładowe linijki do przerobienia własnym tematem, bez cudzych wyników.',
      kicker: 'Hook',
    },
    en: {
      path: '/en/blog/5-hooks-for-the-first-3-seconds/',
      title: '5 hooks for the first 3 seconds of a short',
      description:
        'Five shapes for the opening line of a TikTok, Short or Reel. Sample lines to rewrite in your own topic, not borrowed results.',
      kicker: 'Hook',
    },
  },
  {
    key: 'compare',
    date: '2026-12-05',
    minutes: 4,
    pl: {
      path: '/blog/submagic-czy-capcut/',
      title: 'Submagic czy CapCut',
      seoTitle: 'Submagic czy CapCut — szczere porównanie',
      description:
        'Kiedy zostawić montaż w CapCut, a kiedy sięgnąć po Submagic do napisów. Ceny z grudnia 2026 i jasna informacja, że link jest partnerski.',
      kicker: 'Porównanie',
    },
    en: {
      path: '/en/blog/submagic-vs-capcut/',
      title: 'Submagic or CapCut',
      seoTitle: 'Submagic vs CapCut, an honest comparison',
      description:
        'When to stay in CapCut and when Submagic is the better captions pass. Prices as of December 2026, and a plain affiliate disclosure.',
      kicker: 'Comparison',
    },
  },
];

export interface RoutePair {
  pl: string;
  en: string;
  lastmod: string;
}

export function allRoutes(updated: string): RoutePair[] {
  return [
    { pl: pages.home.pl, en: pages.home.en, lastmod: updated },
    { pl: pages.blog.pl, en: pages.blog.en, lastmod: updated },
    { pl: pages.about.pl, en: pages.about.en, lastmod: updated },
    { pl: pages.legal.pl, en: pages.legal.en, lastmod: updated },
    ...posts.map((post) => ({
      pl: post.pl.path,
      en: post.en.path,
      lastmod: post.date,
    })),
  ];
}

export function getPost(key: string) {
  const post = posts.find((item) => item.key === key);
  if (!post) throw new Error(`Unknown post: ${key}`);
  return post;
}

export function otherPosts(key: string) {
  return posts.filter((item) => item.key !== key);
}

export interface ExampleClip {
  src: string;
  poster: string;
  title: string;
}

export const examples: Record<Lang, readonly ExampleClip[]> = {
  pl: [
    {
      src: '/examples/klip-01-PL-napisy-ai-w-2-minuty.mp4',
      poster: '/examples/klip-01-PL-napisy-ai-w-2-minuty-cover.png',
      title: 'Napisy AI w 2 minuty',
    },
    {
      src: '/examples/klip-02-PL-3-hooki-do-skopiowania.mp4',
      poster: '/examples/klip-02-PL-3-hooki-do-skopiowania-cover.png',
      title: '3 hooki do skopiowania',
    },
    {
      src: '/examples/klip-03-PL-ten-sam-klip-a-czy-b.mp4',
      poster: '/examples/klip-03-PL-ten-sam-klip-a-czy-b-cover.png',
      title: 'Ten sam klip: A czy B',
    },
  ],
  en: [
    {
      src: '/examples/clip-04-EN-ai-captions-in-2-minutes.mp4',
      poster: '/examples/clip-04-EN-ai-captions-in-2-minutes-cover.png',
      title: 'AI captions in 2 minutes',
    },
    {
      src: '/examples/clip-05-EN-3-hooks-to-steal.mp4',
      poster: '/examples/clip-05-EN-3-hooks-to-steal-cover.png',
      title: '3 hooks to steal',
    },
    {
      src: '/examples/clip-06-EN-same-clip-a-or-b.mp4',
      poster: '/examples/clip-06-EN-same-clip-a-or-b-cover.png',
      title: 'Same clip: A or B',
    },
  ],
};
