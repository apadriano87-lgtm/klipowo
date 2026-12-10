export function coverWebp(lang: string, slug: string) {
  return `/covers/${lang}-${slug}.webp`;
}

export function coverPng(lang: string, slug: string) {
  return `/og-${lang}-${slug}.png`;
}

export function ogFromCover(cover: string) {
  const file = cover.split('/').pop() || 'og-pl.png';
  return `/og-${file.replace(/\.webp$/, '.png')}`;
}
