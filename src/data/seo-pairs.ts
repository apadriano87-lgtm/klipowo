/** Matching PL/EN SEO articles. Slugs stay as written in each draft. */
const pairs = [
  ['automatyczne-napisy-tiktok-nie-dzialaja', 'tiktok-auto-captions-not-working'],
  ['darmowa-alternatywa-capcut-napisy', 'capcut-alternative-for-captions'],
  ['napisy-do-rolek-po-polsku', 'add-captions-to-instagram-reels'],
  ['napisy-do-youtube-shorts', 'add-subtitles-to-youtube-shorts'],
  ['submagic-cena', 'submagic-pricing-plans'],
  ['submagic-opinie', 'submagic-review-2026'],
  ['jak-dodac-napisy-do-filmu-na-telefonie', 'how-to-add-captions-to-a-video-on-iphone'],
  ['jak-dodac-napisy-do-rolki-na-facebooku', 'how-to-add-captions-to-facebook-reels'],
  ['jak-dodac-napisy-w-capcut', 'how-to-add-captions-in-capcut-without-pro'],
  ['jak-przetlumaczyc-napisy-z-angielskiego-na-polski', 'how-to-translate-captions-on-tiktok'],
  ['jak-przerobic-film-na-shorts', 'how-to-make-shorts-from-a-long-video'],
  ['jak-zrobic-napisy-do-filmu-ai', 'how-to-burn-captions-into-video'],
] as const;

export function pathsForSlug(slug: string) {
  for (const [pl, en] of pairs) {
    if (slug === pl || slug === en) {
      return { pl: `/blog/${pl}/`, en: `/en/blog/${en}/` };
    }
  }
  return { pl: `/blog/${slug}/`, en: `/en/blog/${slug}/` };
}

export function seoRoutes() {
  return pairs.map(([pl, en]) => ({
    pl: `/blog/${pl}/`,
    en: `/en/blog/${en}/`,
    lastmod: '2026-12-06',
  }));
}
