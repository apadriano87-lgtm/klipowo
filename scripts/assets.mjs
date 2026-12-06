import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'public');
await mkdir(out, { recursive: true });

function escape(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function ogCard({ eyebrow, subtitle }) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F6F6F8"/>
  <rect width="1200" height="14" fill="#FF4F01"/>
  <rect x="0" y="0" width="280" height="14" fill="#FF9A3C"/>
  <circle cx="96" cy="168" r="10" fill="#FF4F01"/>
  <text x="120" y="176" fill="#B81500" font-family="Inter, Liberation Sans, DejaVu Sans, sans-serif" font-size="26" font-weight="700" letter-spacing="4">${escape(eyebrow)}</text>
  <text x="80" y="320" fill="#201515" font-family="Inter, Liberation Sans, DejaVu Sans, sans-serif" font-size="124" font-weight="800">Klipowo</text>
  <text x="84" y="400" fill="#5C5658" font-family="Inter, Liberation Sans, DejaVu Sans, sans-serif" font-size="40" font-weight="600">${escape(subtitle)}</text>
  <text x="84" y="540" fill="#201515" font-family="Inter, Liberation Sans, DejaVu Sans, sans-serif" font-size="28" font-weight="700">klipowo.pl</text>
  <rect x="860" y="110" width="230" height="420" rx="36" fill="none" stroke="#201515" stroke-opacity="0.35" stroke-width="4"/>
  <rect x="910" y="360" width="130" height="36" rx="8" fill="#FF4F01"/>
  <rect x="940" y="414" width="80" height="18" rx="6" fill="#FF9A3C"/>
</svg>`;
}

const mark = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 36 36">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FF4F01"/>
      <stop offset="1" stop-color="#FF9A3C"/>
    </linearGradient>
  </defs>
  <rect width="36" height="36" rx="10" fill="url(#g)"/>
  <path d="M14.2 11.2v13.6L26.4 18 14.2 11.2z" fill="#201515"/>
  <path d="M10 28.2h16" stroke="#201515" stroke-width="2.2" stroke-linecap="round" opacity=".45"/>
</svg>`;

async function png(svg, file, width, height) {
  await sharp(Buffer.from(svg)).resize(width, height).png().toFile(path.join(out, file));
}

await png(
  ogCard({ eyebrow: 'PORADNIK O SHORTACH', subtitle: 'Shorty z napisami AI' }),
  'og-pl.png',
  1200,
  630,
);
await png(
  ogCard({ eyebrow: 'A GUIDE TO SHORT-FORM VIDEO', subtitle: 'Shorts with AI captions' }),
  'og-en.png',
  1200,
  630,
);
await png(mark, 'favicon-32.png', 32, 32);
await png(mark, 'apple-touch-icon.png', 180, 180);
await png(mark, 'icon-192.png', 192, 192);
await png(mark, 'icon-512.png', 512, 512);
