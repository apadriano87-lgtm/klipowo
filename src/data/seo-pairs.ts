/** Matching PL/EN articles. Slugs stay as written in each draft. */
const pairs = [
  ['automatyczne-napisy-tiktok-nie-dzialaja', 'tiktok-auto-captions-not-working', '2026-12-25'],
  ['darmowa-alternatywa-capcut-napisy', 'capcut-alternative-for-captions', '2026-12-21'],
  ['napisy-do-rolek-po-polsku', 'add-captions-to-instagram-reels', '2026-12-25'],
  ['napisy-do-youtube-shorts', 'add-subtitles-to-youtube-shorts', '2026-12-21'],
  ['submagic', 'submagic', '2026-12-25'],
  ['submagic-cena', 'submagic-pricing-plans', '2026-12-25'],
  ['submagic-opinie', 'submagic-review-2026', '2027-01-01'],
  ['jak-dodac-napisy-do-filmu-na-telefonie', 'how-to-add-captions-to-a-video-on-iphone', '2026-12-21'],
  ['jak-dodac-napisy-do-rolki-na-facebooku', 'how-to-add-captions-to-facebook-reels', '2026-12-21'],
  ['jak-dodac-napisy-w-capcut', 'how-to-add-captions-in-capcut-without-pro', '2026-12-06'],
  ['jak-przetlumaczyc-napisy-z-angielskiego-na-polski', 'how-to-translate-captions-on-tiktok', '2027-01-01'],
  ['jak-przerobic-film-na-shorts', 'how-to-make-shorts-from-a-long-video', '2027-01-01'],
  ['jak-zrobic-napisy-do-filmu-ai', 'how-to-burn-captions-into-video', '2027-01-01'],
  ['jak-dodac-emoji-do-napisow', 'how-to-add-emojis-to-captions', '2027-01-01'],
  ['jak-dodac-b-roll-do-shorta', 'how-to-add-b-roll-to-a-short', '2026-12-10'],
  ['jak-dodac-zoom-do-shorta', 'how-to-add-zoom-to-a-short', '2026-12-10'],
  ['jak-zrobic-czytelne-napisy', 'how-to-make-captions-readable', '2026-12-10'],
  ['jak-napisac-hook-do-tiktoka', 'how-to-write-a-tiktok-hook', '2026-12-10'],
  ['jak-wyciac-cisze-z-filmu', 'how-to-remove-silence-from-a-video', '2026-12-10'],
  ['jak-poprawic-automatyczne-napisy', 'how-to-fix-auto-captions', '2026-12-10'],
  ['jak-pociac-podcast-na-shorty', 'how-to-turn-a-podcast-into-shorts', '2027-01-01'],
  ['najlepsze-aplikacje-do-napisow-ai', 'best-ai-caption-apps', '2026-12-21'],
  ['canva-czy-submagic-do-napisow', 'canva-vs-submagic-for-captions', '2026-12-25'],
  ['youtube-shorts-canva', 'youtube-shorts-canva', '2026-12-25'],
  ['neuralese', 'neuralese', '2026-12-26'],
  ['checklista-przed-publikacja-tiktoka', 'checklist-before-posting-a-tiktok', '2026-12-10'],
  ['bezpieczna-strefa-napisow', 'caption-safe-zone-for-shorts', '2026-12-10'],
  ['edytory-wideo-ai-2026', 'ai-video-editors-2026', '2027-01-01'],
  ['awatar-ai-do-shortow', 'ai-avatar-for-shorts', '2027-01-01'],
  ['kanal-bez-twarzy-z-napisami', 'faceless-channel-with-captions', '2027-01-01'],
  ['dubbing-ai-do-shortow', 'ai-dubbing-for-shorts', '2026-12-10'],
  ['submagic-czy-opus-clip', 'opus-clip-vs-submagic', '2026-12-21'],
  ['submagic-czy-captions', 'submagic-vs-captions', '2026-12-21'],
  ['najlepsza-aplikacja-do-napisow-instagram-tiktok', 'best-ai-captions-app-for-reels-and-shorts', '2026-12-21'],
  ['alternatywa-dla-submagic', 'submagic-alternatives', '2027-01-01'],
  ['veed-czy-submagic', 'veed-vs-submagic', '2026-12-21'],
  ['submagic-czy-descript', 'submagic-vs-descript', '2027-01-01'],
  ['submagic-czy-vizard', 'submagic-vs-vizard', '2026-12-25'],
  ['kapwing-czy-submagic', 'kapwing-vs-submagic', '2026-12-30'],
  ['adobe-premiere-pro-czy-submagic', 'adobe-premiere-pro-vs-submagic', '2027-01-01'],
  ['wyciek-gemini-4', 'gemini-4-leak', '2026-12-31'],
  ['openai-skydive', 'openai-skydive', '2026-12-31'],
  ['telegram-tinyasr', 'telegram-tinyasr', '2027-01-01'],
  ['co-ai-zrobi-w-2027', 'what-will-ai-do-in-2027', '2027-01-01'],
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
  return pairs.map(([pl, en, lastmod]) => ({
    pl: `/blog/${pl}/`,
    en: `/en/blog/${en}/`,
    lastmod,
  }));
}
