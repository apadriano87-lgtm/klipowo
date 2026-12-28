import { absolute } from '../config';
import type { Lang } from './site';

/** One file for every example clip. Add a row, drop the mp4 and poster into public/examples/. */
export const TIKTOK_PROFILE = 'https://www.tiktok.com/@klipowo.pl';

export interface Clip {
  id: string;
  lang: Lang;
  title: string;
  description: string;
  src: string;
  poster: string;
  posterAlt: string;
  width: number;
  height: number;
  /** ISO 8601 duration. */
  duration: string;
  seconds: number;
  /** Date the clip was added to the site. */
  uploaded: string;
  /** Page that should carry the video sitemap entry. */
  article: string;
}

export const clips: readonly Clip[] = [
  {
    id: 'pl-01',
    lang: 'pl',
    title: 'Napisy AI w 2 minuty',
    description:
      'Ilustracja czterech kroków dodawania napisów: wgranie filmu, język, szablon i podgląd. To nie jest nagranie panelu narzędzia. Głos jest syntetyczny. Eksport gotowego filmu w edytorze wymaga planu płatnego.',
    src: '/examples/klip-01-PL-napisy-ai-w-2-minuty.mp4',
    poster: '/examples/klip-01-PL-napisy-ai-w-2-minuty-cover.png',
    posterAlt: 'Kadr klipu: napisy AI w 2 minuty, pionowy przykład Klipowo.',
    width: 1080,
    height: 1920,
    duration: 'PT34S',
    seconds: 34,
    uploaded: '2026-12-10',
    article: '/blog/napisy-ai-na-tiktoku/',
  },
  {
    id: 'pl-02',
    lang: 'pl',
    title: '3 hooki do skopiowania',
    description:
      'Trzy gotowe początki krótkiego filmu do przerobienia własnym tematem. Pełniejsza lista jest w darmowym PDF. Głos w klipie jest syntetyczny.',
    src: '/examples/klip-02-PL-3-hooki-do-skopiowania.mp4',
    poster: '/examples/klip-02-PL-3-hooki-do-skopiowania-cover.png',
    posterAlt: 'Kadr klipu: trzy hooki do skopiowania na pierwsze sekundy shorta.',
    width: 1080,
    height: 1920,
    duration: 'PT26S',
    seconds: 26,
    uploaded: '2026-12-10',
    article: '/blog/5-hakow-na-pierwsze-3-sekundy/',
  },
  {
    id: 'pl-03',
    lang: 'pl',
    title: 'Ten sam klip: A czy B',
    description:
      'Ten sam przykładowy kadr w trzech ujęciach stylu: bez napisów, słowo po słowie i blok tekstu. To przykład układu napisu, nie czyjś wynik. Głos jest syntetyczny.',
    src: '/examples/klip-03-PL-ten-sam-klip-a-czy-b.mp4',
    poster: '/examples/klip-03-PL-ten-sam-klip-a-czy-b-cover.png',
    posterAlt: 'Kadr klipu porównującego ten sam film bez napisów i w dwóch stylach napisów.',
    width: 1080,
    height: 1920,
    duration: 'PT28S',
    seconds: 28,
    uploaded: '2026-12-10',
    article: '/blog/jak-zrobic-czytelne-napisy/',
  },
  {
    id: 'en-04',
    lang: 'en',
    title: 'AI captions in 2 minutes',
    description:
      'An illustration of four steps: upload a video, choose the caption language, pick a template and check the preview. This is not a recording of the tool. The voice is synthetic. Exporting a finished video needs a paid plan.',
    src: '/examples/clip-04-EN-ai-captions-in-2-minutes.mp4',
    poster: '/examples/clip-04-EN-ai-captions-in-2-minutes-cover.png',
    posterAlt: 'Still from the clip AI captions in 2 minutes, a vertical Klipowo example.',
    width: 1080,
    height: 1920,
    duration: 'PT27S',
    seconds: 27,
    uploaded: '2026-12-10',
    article: '/en/blog/ai-captions-for-tiktok/',
  },
  {
    id: 'en-05',
    lang: 'en',
    title: '3 hooks to steal',
    description:
      'Three openings for a short video, meant to be rewritten in your own topic. A longer list is in the free PDF. The voice in the clip is synthetic.',
    src: '/examples/clip-05-EN-3-hooks-to-steal.mp4',
    poster: '/examples/clip-05-EN-3-hooks-to-steal-cover.png',
    posterAlt: 'Still from the clip 3 hooks to steal, for the first seconds of a short.',
    width: 1080,
    height: 1920,
    duration: 'PT23S',
    seconds: 23,
    uploaded: '2026-12-10',
    article: '/en/blog/5-hooks-for-the-first-3-seconds/',
  },
  {
    id: 'en-06',
    lang: 'en',
    title: 'Same clip: A or B',
    description:
      'The same sample frame three ways: no captions, word-by-word captions and a text block. A caption-style example, not anyone’s result. The voice is synthetic.',
    src: '/examples/clip-06-EN-same-clip-a-or-b.mp4',
    poster: '/examples/clip-06-EN-same-clip-a-or-b-cover.png',
    posterAlt: 'Still comparing the same clip with no captions and two caption styles.',
    width: 1080,
    height: 1920,
    duration: 'PT23S',
    seconds: 23,
    uploaded: '2026-12-10',
    article: '/en/blog/how-to-make-captions-readable/',
  },
];

export function clipsFor(lang: Lang) {
  return clips.filter((clip) => clip.lang === lang);
}

export function clipById(id: string) {
  return clips.find((clip) => clip.id === id);
}

export function videoObject(clip: Clip, pagePath: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: clip.title,
    description: clip.description,
    thumbnailUrl: [absolute(clip.poster)],
    uploadDate: `${clip.uploaded}T00:00:00+01:00`,
    duration: clip.duration,
    contentUrl: absolute(clip.src),
    embedUrl: absolute(pagePath),
    inLanguage: clip.lang === 'pl' ? 'pl-PL' : 'en-US',
    isFamilyFriendly: true,
    publisher: { '@id': absolute('/#organization') },
  };
}
