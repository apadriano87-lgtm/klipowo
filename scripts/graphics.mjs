/**
 * Crafted covers (also used as og:image) and in-article diagrams.
 * Palette only: #FF4F01 #FF7A1A #FF9A3C #FFE3D1 #F6F6F8 #FFFFFF, #201515 for text.
 * No third-party logos, no product screenshots. Run via `npm run assets`.
 */
import { mkdir, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const pub = path.join(root, 'public');
const FONT = 'Inter, DejaVu Sans, Liberation Sans, sans-serif';

const classic = [
  ['pl', 'napisy-ai-na-tiktoku', 'tutorial', 'caption', 'Napisy AI w 2 minuty'],
  ['en', 'ai-captions-for-tiktok', 'tutorial', 'caption', 'AI captions in 2 minutes'],
  ['pl', '5-hakow-na-pierwsze-3-sekundy', 'guide', 'hook', 'Pięć hooków'],
  ['en', '5-hooks-for-the-first-3-seconds', 'guide', 'hook', 'Five hooks'],
  ['pl', 'submagic-czy-capcut', 'comparison', 'split', 'Submagic czy CapCut'],
  ['en', 'submagic-vs-capcut', 'comparison', 'split', 'Submagic vs CapCut'],
];

const kickers = {
  pl: { tutorial: 'Tutorial', comparison: 'Porównanie', guide: 'Poradnik', trend: 'Trendy AI' },
  en: { tutorial: 'Tutorial', comparison: 'Comparison', guide: 'Guide', trend: 'AI trends' },
};

function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function wrap(text, max) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > max && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 4);
}

function frontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const data = {};
  if (!match) return data;
  for (const line of match[1].split('\n')) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    let value = kv[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[kv[1]] = value;
  }
  return data;
}

function defs() {
  return `<defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FF4F01"/>
      <stop offset="0.55" stop-color="#FF7A1A"/>
      <stop offset="1" stop-color="#FF9A3C"/>
    </linearGradient>
    <linearGradient id="soft" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFE3D1"/>
      <stop offset="1" stop-color="#FFFFFF"/>
    </linearGradient>
  </defs>`;
}

function shadow(x, y, w, h, r) {
  return `<rect x="${x + 10}" y="${y + 14}" width="${w}" height="${h}" rx="${r}" fill="#201515" opacity="0.08"/>`;
}

function phone(x, y, w, chips) {
  const h = Math.round(w * 1.72);
  const r = Math.round(w * 0.14);
  const pad = Math.round(w * 0.07);
  const sx = x + pad;
  const sy = y + pad * 1.7;
  const sw = w - pad * 2;
  const sh = h - pad * 2.5;
  const pills = chips
    .map((label, i) => {
      const py = sy + sh * 0.58 + i * w * 0.145;
      const pw = Math.min(sw * 0.86, Math.max(w * 0.42, 18 + label.length * (w * 0.075)));
      const px = sx + (sw - pw) / 2;
      const fill = i === chips.length - 1 ? 'url(#g)' : '#FFFFFF';
      return `<rect x="${px}" y="${py}" width="${pw}" height="${w * 0.12}" rx="${w * 0.045}" fill="${fill}"/>
        <text x="${px + pw / 2}" y="${py + w * 0.082}" text-anchor="middle" font-family="${FONT}" font-size="${Math.max(12, Math.round(w * 0.062))}" font-weight="700" fill="#201515">${esc(label)}</text>`;
    })
    .join('');
  return `${shadow(x, y, w, h, r)}
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#FFFFFF"/>
    <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${Math.round(r * 0.62)}" fill="#F6F6F8"/>
    <rect x="${x + w * 0.34}" y="${y + pad * 0.55}" width="${w * 0.32}" height="${Math.max(6, w * 0.035)}" rx="8" fill="#FFE3D1"/>
    ${pills}`;
}

function chipsFor(motif, lang) {
  const pl = {
    phone: ['mów', 'wolniej', 'konkret'],
    emoji: ['jedno', 'emoji', 'tu'],
    broll: ['twarz', 'ujęcie', 'napis'],
    zoom: ['szerzej', 'bliżej', 'punkt'],
    readable: ['duży', 'kontrast', 'środek'],
    hook: ['zostań', 'bo', 'to'],
    silence: ['tnij', 'yyy', 'zostaw'],
    clips: ['temat', 'cytat', 'koniec'],
    apps: ['napisy', 'montaż', 'projekt'],
    safe: ['środek', 'kadru', 'zostaw'],
    checklist: ['dźwięk', 'napis', 'eksport'],
    trend: ['napisy', 'cięcie', 'głos'],
    avatar: ['skrypt', 'postać', 'napis'],
    voice: ['język', 'A', 'język B'],
    faceless: ['hook', 'b-roll', 'napis'],
    split: ['zadanie', 'A', 'albo B'],
    caption: ['słowo', 'po', 'słowie'],
    fix: ['imię', 'liczba', 'marka'],
    bars: ['krótki', 'dłuższy', 'zespół'],
  };
  const en = {
    phone: ['speak', 'closer', 'point'],
    emoji: ['one', 'mark', 'here'],
    broll: ['face', 'cutaway', 'line'],
    zoom: ['wide', 'tighter', 'point'],
    readable: ['large', 'contrast', 'center'],
    hook: ['stay', 'for', 'this'],
    silence: ['cut', 'um', 'keep'],
    clips: ['topic', 'quote', 'end'],
    apps: ['captions', 'edit', 'design'],
    safe: ['keep', 'the', 'middle'],
    checklist: ['audio', 'type', 'export'],
    trend: ['caption', 'clip', 'voice'],
    avatar: ['script', 'figure', 'type'],
    voice: ['lang', 'A', 'lang B'],
    faceless: ['hook', 'b-roll', 'type'],
    split: ['the job', 'A', 'or B'],
    caption: ['word', 'by', 'word'],
    fix: ['name', 'number', 'brand'],
    bars: ['short', 'longer', 'team'],
  };
  const set = (lang === 'pl' ? pl : en)[motif] || (lang === 'pl' ? pl.phone : en.phone);
  return set;
}

function scene(motif, lang) {
  const chips = chipsFor(motif, lang);
  const x = 742;
  const y = 78;
  if (motif === 'emoji') {
    return `${phone(x + 70, y + 10, 250, chips)}
      <circle cx="790" cy="150" r="36" fill="url(#g)"/>
      <circle cx="1125" cy="210" r="28" fill="#FFE3D1"/>
      <circle cx="1088" cy="430" r="22" fill="#FF9A3C"/>
      <path d="M778 150 l12 8 16-18" fill="none" stroke="#201515" stroke-width="3" stroke-linecap="round"/>`;
  }
  if (motif === 'broll') {
    return `${shadow(760, 250, 280, 250, 28)}
      <rect x="750" y="236" width="280" height="250" rx="28" fill="#FFFFFF"/>
      <rect x="774" y="260" width="232" height="120" rx="16" fill="#F6F6F8"/>
      <rect x="980" y="150" width="180" height="110" rx="18" fill="url(#g)"/>
      <rect x="800" y="120" width="160" height="96" rx="18" fill="#FFE3D1"/>
      <rect x="800" y="410" width="150" height="36" rx="12" fill="url(#g)"/>`;
  }
  if (motif === 'zoom') {
    return `<rect x="760" y="120" width="380" height="400" rx="36" fill="#FFE3D1"/>
      <rect x="820" y="170" width="270" height="300" rx="30" fill="#FFFFFF"/>
      <rect x="880" y="230" width="160" height="190" rx="24" fill="url(#g)"/>
      <circle cx="960" cy="320" r="18" fill="#FFFFFF"/>`;
  }
  if (motif === 'readable') {
    return `${shadow(760, 140, 200, 320, 28)}
      ${shadow(990, 180, 180, 250, 28)}
      <rect x="750" y="126" width="200" height="320" rx="28" fill="#FFFFFF"/>
      <text x="850" y="280" text-anchor="middle" font-family="${FONT}" font-size="72" font-weight="800" fill="#201515">Aa</text>
      <rect x="800" y="320" width="100" height="28" rx="10" fill="url(#g)"/>
      <rect x="980" y="166" width="180" height="250" rx="28" fill="#FFE3D1"/>
      <text x="1070" y="290" text-anchor="middle" font-family="${FONT}" font-size="28" font-weight="700" fill="#201515" opacity="0.45">Aa</text>`;
  }
  if (motif === 'hook') {
    return `${shadow(750, 220, 390, 180, 28)}
      <rect x="740" y="206" width="390" height="180" rx="28" fill="#FFFFFF"/>
      <rect x="776" y="286" width="320" height="16" rx="8" fill="#FFE3D1"/>
      <rect x="776" y="286" width="92" height="16" rx="8" fill="url(#g)"/>
      <circle cx="868" cy="294" r="14" fill="#FFFFFF" stroke="#FF4F01" stroke-width="4"/>
      <text x="776" y="260" font-family="${FONT}" font-size="18" font-weight="700" fill="#201515">0s</text>
      <text x="1040" y="260" font-family="${FONT}" font-size="18" font-weight="700" fill="#201515">3s</text>`;
  }
  if (motif === 'silence') {
    const bars = Array.from({ length: 26 }, (_, i) => {
      if (i > 10 && i < 15) return '';
      const bh = 30 + Math.abs(Math.sin(i * 0.85)) * 90;
      return `<rect x="${760 + i * 16}" y="${300 - bh / 2}" width="10" height="${bh}" rx="5" fill="${i % 4 === 0 ? '#FF4F01' : '#FF9A3C'}"/>`;
    }).join('');
    return `<rect x="740" y="160" width="400" height="280" rx="32" fill="#FFFFFF"/>${bars}
      <path d="M930 250 v100" stroke="#FFE3D1" stroke-width="10" stroke-linecap="round"/>`;
  }
  if (motif === 'clips') {
    return `<rect x="760" y="150" width="380" height="54" rx="16" fill="#FFE3D1"/>
      <rect x="760" y="250" width="110" height="150" rx="20" fill="url(#g)"/>
      <rect x="890" y="250" width="110" height="150" rx="20" fill="#FF9A3C"/>
      <rect x="1020" y="250" width="120" height="150" rx="20" fill="#FFFFFF"/>
      <rect x="1044" y="330" width="72" height="22" rx="8" fill="url(#g)"/>`;
  }
  if (motif === 'apps') {
    return [0, 1, 2]
      .map((i) => {
        const y0 = 110 + i * 130;
        return `${shadow(780, y0, 340, 110, 24)}
          <rect x="770" y="${y0 - 10}" width="340" height="110" rx="24" fill="#FFFFFF"/>
          <rect x="796" y="${y0 + 22}" width="64" height="64" rx="18" fill="${i === 1 ? 'url(#g)' : '#FFE3D1'}"/>
          <rect x="884" y="${y0 + 34}" width="160" height="16" rx="8" fill="#F6F6F8"/>
          <rect x="884" y="${y0 + 60}" width="100" height="12" rx="6" fill="#FFE3D1"/>`;
      })
      .join('');
  }
  if (motif === 'safe') {
    return `${phone(x + 80, y, 240, chips.slice(0, 2))}
      <rect x="830" y="90" width="240" height="48" rx="12" fill="#FFE3D1" opacity="0.95"/>
      <rect x="830" y="430" width="240" height="70" rx="12" fill="#FFE3D1" opacity="0.95"/>
      <rect x="1008" y="140" width="54" height="280" rx="12" fill="#FFE3D1" opacity="0.95"/>
      <rect x="858" y="160" width="130" height="240" rx="18" fill="none" stroke="#FF4F01" stroke-width="4" stroke-dasharray="8 8"/>`;
  }
  if (motif === 'checklist') {
    const rows = [0, 1, 2, 3, 4]
      .map((i) => {
        const y0 = 150 + i * 72;
        return `<rect x="800" y="${y0}" width="300" height="56" rx="16" fill="#FFFFFF"/>
          <circle cx="832" cy="${y0 + 28}" r="12" fill="${i < 4 ? 'url(#g)' : '#FFE3D1'}"/>
          <rect x="858" y="${y0 + 20}" width="${150 - i * 12}" height="14" rx="7" fill="#F6F6F8"/>`;
      })
      .join('');
    return rows;
  }
  if (motif === 'trend') {
    const heights = [120, 180, 240, 310];
    return heights
      .map((h, i) => {
        const x0 = 770 + i * 100;
        const y0 = 470 - h;
        return `<rect x="${x0}" y="${y0}" width="72" height="${h}" rx="18" fill="${i === 3 ? 'url(#g)' : i % 2 ? '#FF9A3C' : '#FFE3D1'}"/>`;
      })
      .join('');
  }
  if (motif === 'avatar') {
    return `<rect x="760" y="140" width="160" height="200" rx="24" fill="#FFFFFF"/>
      <rect x="788" y="176" width="104" height="12" rx="6" fill="#FFE3D1"/>
      <rect x="788" y="202" width="80" height="12" rx="6" fill="#F6F6F8"/>
      <rect x="788" y="228" width="96" height="12" rx="6" fill="#F6F6F8"/>
      <circle cx="1040" cy="230" r="54" fill="url(#g)"/>
      <rect x="986" y="300" width="108" height="120" rx="36" fill="#FFE3D1"/>
      <path d="M930 230 H970" stroke="#FF7A1A" stroke-width="6" stroke-linecap="round"/>`;
  }
  if (motif === 'voice') {
    const wave = (x0, color) =>
      Array.from({ length: 12 }, (_, i) => {
        const bh = 24 + Math.abs(Math.sin(i)) * 70;
        return `<rect x="${x0 + i * 14}" y="${250 - bh / 2}" width="8" height="${bh}" rx="4" fill="${color}"/>`;
      }).join('');
    return `<rect x="740" y="160" width="190" height="220" rx="24" fill="#FFFFFF"/>
      ${wave(758, '#FF9A3C')}
      <rect x="980" y="160" width="190" height="220" rx="24" fill="#FFFFFF"/>
      ${wave(998, '#FF4F01')}
      <path d="M940 270 h30" stroke="#FF7A1A" stroke-width="6" stroke-linecap="round"/>`;
  }
  if (motif === 'faceless') {
    return `<rect x="780" y="110" width="300" height="380" rx="36" fill="#FFFFFF"/>
      <circle cx="930" cy="230" r="46" fill="none" stroke="#FFE3D1" stroke-width="12"/>
      <rect x="850" y="320" width="160" height="36" rx="12" fill="url(#g)"/>
      <rect x="830" y="372" width="200" height="70" rx="16" fill="#FFE3D1"/>`;
  }
  if (motif === 'split') {
    return `<rect x="750" y="130" width="180" height="340" rx="28" fill="#FFFFFF"/>
      <rect x="990" y="130" width="180" height="340" rx="28" fill="url(#g)"/>
      <text x="840" y="310" text-anchor="middle" font-family="${FONT}" font-size="42" font-weight="800" fill="#201515">A</text>
      <text x="1080" y="310" text-anchor="middle" font-family="${FONT}" font-size="42" font-weight="800" fill="#201515">B</text>`;
  }
  if (motif === 'fix') {
    return `${phone(x + 40, y + 20, 250, chips)}
      <rect x="760" y="150" width="150" height="64" rx="18" fill="#FFFFFF"/>
      <path d="M784 182 H880" stroke="#FF4F01" stroke-width="6" stroke-linecap="round"/>
      <circle cx="900" cy="174" r="16" fill="#FFE3D1"/>`;
  }
  if (motif === 'bars') {
    return [150, 230, 320]
      .map((h, i) => {
        const x0 = 790 + i * 120;
        return `<rect x="${x0}" y="${460 - h}" width="88" height="${h}" rx="20" fill="${i === 2 ? 'url(#g)' : i === 1 ? '#FF9A3C' : '#FFE3D1'}"/>`;
      })
      .join('');
  }
  return phone(x + 60, y + 8, 270, chips);
}

function coverSvg({ kicker, title, motif, lang }) {
  const lines = wrap(title, 16);
  const size = lines.length > 2 ? 50 : 62;
  const titles = lines
    .map(
      (line, i) =>
        `<text x="76" y="${268 + i * (size + 10)}" font-family="${FONT}" font-size="${size}" font-weight="800" fill="#201515">${esc(line)}</text>`,
    )
    .join('');
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  ${defs()}
  <rect width="1200" height="630" fill="#F6F6F8"/>
  <rect width="1200" height="12" fill="url(#g)"/>
  <circle cx="180" cy="560" r="120" fill="#FFE3D1"/>
  <circle cx="1040" cy="80" r="160" fill="#FFE3D1"/>
  <circle cx="118" cy="168" r="8" fill="#FF4F01"/>
  <text x="140" y="176" font-family="${FONT}" font-size="22" font-weight="700" letter-spacing="2" fill="#201515">${esc(kicker.toUpperCase())}</text>
  ${titles}
  <text x="76" y="560" font-family="${FONT}" font-size="22" font-weight="700" fill="#201515">klipowo.pl</text>
  ${scene(motif, lang)}
</svg>`;
}

function label(x, y, text, size = 28) {
  return `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="700" fill="#201515">${esc(text)}</text>`;
}

function figureSvg(id, lang) {
  const L = lang === 'pl';
  const head = (title, note) => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="900" viewBox="0 0 1400 900">
  ${defs()}
  <rect width="1400" height="900" fill="#F6F6F8"/>
  <rect width="1400" height="14" fill="url(#g)"/>
  <circle cx="1240" cy="140" r="180" fill="#FFE3D1"/>
  ${label(72, 110, title, 40)}
  ${label(72, 158, note, 22)}
  <text x="72" y="850" font-family="${FONT}" font-size="18" font-weight="700" fill="#201515">klipowo.pl</text>`;

  if (id === 'caption-styles') {
    const titles = L
      ? ['Blok na dole', 'Słowo po słowie', 'Jedno wyróżnienie']
      : ['Block at the bottom', 'Word by word', 'One highlight'];
    const cols = titles
      .map((title, i) => {
        const x = 90 + i * 430;
        return `${shadow(x, 230, 360, 520, 36)}
          <rect x="${x - 8}" y="216" width="360" height="520" rx="36" fill="#FFFFFF"/>
          <rect x="${x + 28}" y="252" width="304" height="400" rx="28" fill="#F6F6F8"/>
          ${
            i === 0
              ? `<rect x="${x + 70}" y="560" width="210" height="48" rx="14" fill="#FFE3D1"/>`
              : i === 1
                ? `<rect x="${x + 78}" y="500" width="120" height="40" rx="12" fill="#FFFFFF"/>
                   <rect x="${x + 210}" y="500" width="100" height="40" rx="12" fill="url(#g)"/>`
                : `<rect x="${x + 90}" y="500" width="180" height="44" rx="14" fill="url(#g)"/>
                   <circle cx="${x + 250}" cy="470" r="16" fill="#FF9A3C"/>`
          }
          ${label(x + 28, 700, title, 24)}`;
      })
      .join('');
    return `${head(L ? 'Trzy układy napisu' : 'Three caption layouts', L ? 'Ilustracja stylu, nie zrzut edytora.' : 'A style sketch, not an editor screenshot.')}
      ${cols}</svg>`;
  }

  if (id === 'phone-safe') {
    return `${head(L ? 'Środkowy pas jest do czytania' : 'The middle band is for reading', L ? 'Schemat poglądowy. To nie jest oficjalny szablon platformy.' : 'A diagram, not an official platform template.')}
      ${phone(560, 210, 280, L ? ['tu', 'zostaw', 'tekst'] : ['keep', 'type', 'here'])}
      <rect x="575" y="230" width="250" height="54" rx="14" fill="#FFE3D1" opacity="0.92"/>
      <rect x="575" y="600" width="250" height="78" rx="14" fill="#FFE3D1" opacity="0.92"/>
      <rect x="770" y="290" width="58" height="300" rx="14" fill="#FFE3D1" opacity="0.92"/>
      <rect x="610" y="300" width="150" height="270" rx="20" fill="none" stroke="#FF4F01" stroke-width="5" stroke-dasharray="10 8"/>
      ${label(80, 280, L ? 'Góra: nazwa konta i czas' : 'Top: account name', 24)}
      ${label(80, 420, L ? 'Dół: opis i przyciski' : 'Bottom: caption and buttons', 24)}
      ${label(80, 560, L ? 'Bok: polub, komentarz' : 'Side: like and comment', 24)}
      </svg>`;
  }

  if (id === 'before-after') {
    return `${head(L ? 'Ten sam kadr, inny powód zostać' : 'Same frame, a better reason to stay', L ? 'Po lewej linia na dole. Po prawej słowo, które właśnie pada.' : 'Left: a line dumped at the bottom. Right: the word being spoken.')}
      <rect x="80" y="230" width="560" height="520" rx="36" fill="#FFFFFF"/>
      <rect x="120" y="270" width="480" height="360" rx="24" fill="#F6F6F8"/>
      <rect x="200" y="560" width="320" height="40" rx="12" fill="#FFE3D1"/>
      ${label(120, 700, L ? 'A. Pasek, który da się zignorować' : 'A. A bar you can ignore', 26)}
      <rect x="760" y="230" width="560" height="520" rx="36" fill="#FFFFFF"/>
      <rect x="800" y="270" width="480" height="360" rx="24" fill="#F6F6F8"/>
      <rect x="900" y="470" width="140" height="48" rx="14" fill="#FFFFFF"/>
      <rect x="1060" y="470" width="160" height="48" rx="14" fill="url(#g)"/>
      ${label(800, 700, L ? 'B. Słowo, które idzie za głosem' : 'B. A word that follows the voice', 26)}
      </svg>`;
  }

  if (id === 'broll-layers') {
    return `${head(L ? 'Twarz zostaje, ujęcie ją na chwilę zasłania' : 'The face stays, a cutaway covers it briefly', L ? 'B-roll wchodzi na konkretne zdanie, nie na cały film.' : 'B-roll covers one sentence, not the whole video.')}
      <rect x="160" y="240" width="420" height="520" rx="40" fill="#FFFFFF"/>
      <circle cx="370" cy="430" r="70" fill="url(#g)"/>
      <rect x="250" y="640" width="240" height="40" rx="12" fill="#FFE3D1"/>
      <rect x="620" y="300" width="560" height="180" rx="28" fill="#FFE3D1"/>
      <rect x="620" y="520" width="560" height="180" rx="28" fill="url(#g)"/>
      ${label(650, 390, L ? 'Zdanie 1: własne ujęcie' : 'Sentence 1: your own cutaway', 28)}
      ${label(650, 610, L ? 'Zdanie 2: materiał, do którego masz prawo' : 'Sentence 2: footage you have rights to', 28)}
      </svg>`;
  }

  if (id === 'zoom-punch') {
    return `${head(L ? 'Zbliżenie na słowie, nie na całym ujęciu' : 'A punch-in on the word, not the whole shot', L ? 'Trzy kadry tego samego nagrania. Rusza się skala, nie temat.' : 'Three frames of the same recording. Scale moves, the topic does not.')}
      <rect x="80" y="240" width="360" height="500" rx="32" fill="#FFE3D1"/>
      <rect x="520" y="280" width="320" height="440" rx="32" fill="#FFFFFF"/>
      <rect x="960" y="330" width="280" height="360" rx="32" fill="url(#g)"/>
      <circle cx="1100" cy="500" r="28" fill="#FFFFFF"/>
      ${label(100, 800, '1', 28)}
      ${label(540, 800, '2', 28)}
      ${label(980, 800, '3', 28)}
      </svg>`;
  }

  if (id === 'silence-cut') {
    const bars = Array.from({ length: 42 }, (_, i) => {
      if (i > 16 && i < 23) return '';
      const bh = 40 + Math.abs(Math.sin(i * 0.6)) * 140;
      return `<rect x="${100 + i * 30}" y="${430 - bh / 2}" width="16" height="${bh}" rx="8" fill="${i < 16 ? '#FF9A3C' : '#FF4F01'}"/>`;
    }).join('');
    return `${head(L ? 'Wytnij ciszę, zostaw oddech, który coś znaczy' : 'Cut the dead air, keep a breath that means something', L ? 'Luka w fali to miejsce cięcia. Nie każda pauza jest pusta.' : 'The gap is a cut. Not every pause is empty.')}
      ${bars}
      ${label(560, 640, L ? 'tu było „yyy”' : 'the “um” was here', 26)}
      </svg>`;
  }

  if (id === 'hook-timeline') {
    return `${head(L ? 'Pierwsze trzy sekundy niosą zdanie' : 'The first three seconds carry the sentence', L ? 'Hook jest na obrazie, nie tylko w dźwięku.' : 'The hook is on screen, not only in the audio.')}
      <rect x="100" y="340" width="1200" height="36" rx="18" fill="#FFE3D1"/>
      <rect x="100" y="340" width="360" height="36" rx="18" fill="url(#g)"/>
      <circle cx="460" cy="358" r="22" fill="#FFFFFF" stroke="#FF4F01" stroke-width="6"/>
      ${label(100, 300, '0s', 24)}
      ${label(430, 300, '3s', 24)}
      ${label(1180, 300, L ? 'koniec' : 'end', 24)}
      <rect x="100" y="460" width="340" height="200" rx="24" fill="#FFFFFF"/>
      ${label(128, 540, L ? 'Obietnica' : 'Promise', 28)}
      ${label(128, 590, L ? 'jedno zdanie' : 'one sentence', 22)}
      <rect x="500" y="460" width="340" height="200" rx="24" fill="#FFFFFF"/>
      ${label(528, 540, L ? 'Dowód' : 'Proof', 28)}
      ${label(528, 590, L ? 'przykład albo liczba' : 'an example or a number', 22)}
      <rect x="900" y="460" width="340" height="200" rx="24" fill="#FFFFFF"/>
      ${label(928, 540, L ? 'Reszta filmu' : 'The rest', 28)}
      ${label(928, 590, L ? 'dopiero po tym' : 'only after that', 22)}
      </svg>`;
  }

  if (id === 'podcast-cut') {
    return `${head(L ? 'Z jednego nagrania kilka krótkich tematów' : 'Several short topics from one recording', L ? 'Każdy klocek ma własny początek i koniec myśli.' : 'Each block has its own start and a finished thought.')}
      <rect x="100" y="240" width="1200" height="80" rx="20" fill="#FFE3D1"/>
      <rect x="100" y="420" width="340" height="240" rx="28" fill="url(#g)"/>
      <rect x="500" y="420" width="340" height="240" rx="28" fill="#FFFFFF"/>
      <rect x="900" y="420" width="340" height="240" rx="28" fill="#FF9A3C"/>
      ${label(130, 540, L ? 'Temat 1' : 'Topic 1', 32)}
      ${label(530, 540, L ? 'Temat 2' : 'Topic 2', 32)}
      ${label(930, 540, L ? 'Temat 3' : 'Topic 3', 32)}
      </svg>`;
  }

  if (id === 'app-map') {
    const cols = [
      [L ? 'Napisy do mówienia' : 'Captions for speech', L ? 'Słowo po słowie, korekta, pion.' : 'Word by word, a fix, vertical.'],
      [L ? 'Pełny montaż' : 'A full edit', L ? 'Wiele ujęć, tempo, telefon.' : 'Many shots, pace, the phone.'],
      [L ? 'Projekt i okładka' : 'Design and covers', L ? 'Karta, miniatura, napis na grafice.' : 'A card, a thumbnail, type on a design.'],
    ];
    const body = cols
      .map(([title, text], i) => {
        const x = 80 + i * 440;
        return `<rect x="${x}" y="240" width="400" height="460" rx="32" fill="#FFFFFF"/>
          <rect x="${x + 36}" y="284" width="88" height="88" rx="24" fill="${i === 0 ? 'url(#g)' : '#FFE3D1'}"/>
          ${label(x + 36, 450, title, 30)}
          ${label(x + 36, 520, text, 22)}`;
      })
      .join('');
    return `${head(L ? 'Najpierw zadanie, potem narzędzie' : 'The job first, then the tool', L ? 'Trzy różne prace. Jedna aplikacja rzadko wygrywa wszystkie.' : 'Three different jobs. One app rarely wins all of them.')}
      ${body}</svg>`;
  }

  if (id === 'checklist-card') {
    const items = L
      ? ['Cicho w tle', 'Język nagrania', 'Imiona i liczby', 'Tekst w środku', 'Podgląd bez dźwięku', 'Eksport 9:16']
      : ['Quiet background', 'Spoken language', 'Names and numbers', 'Type in the middle', 'Preview on mute', 'Export 9:16'];
    const rows = items
      .map((item, i) => {
        const col = i < 3 ? 0 : 1;
        const row = i % 3;
        const x = 100 + col * 620;
        const y = 240 + row * 160;
        return `<rect x="${x}" y="${y}" width="560" height="130" rx="24" fill="#FFFFFF"/>
          <circle cx="${x + 56}" cy="${y + 65}" r="22" fill="url(#g)"/>
          ${label(x + 100, y + 74, item, 30)}`;
      })
      .join('');
    return `${head(L ? 'Sześć rzeczy przed publikacją' : 'Six checks before you post', L ? 'Odznaczasz je na własnym pliku, nie na cudzym przykładzie.' : 'You tick these on your own file, not on someone else’s example.')}
      ${rows}</svg>`;
  }

  if (id === 'trend-map') {
    const items = L
      ? [
          ['Napisy', 'żeby film działał bez dźwięku'],
          ['Cięcie', 'długi materiał na krótkie tematy'],
          ['Awatar', 'postać ze skryptu, nie z planu'],
          ['Głos', 'inna ścieżka, ten sam obraz'],
        ]
      : [
          ['Captions', 'so the video works on mute'],
          ['Clipping', 'a long recording into short topics'],
          ['Avatar', 'a figure from a script, not a set'],
          ['Voice', 'another track, the same picture'],
        ];
    const body = items
      .map(([title, text], i) => {
        const y = 220 + i * 150;
        return `<rect x="80" y="${y}" width="1240" height="130" rx="28" fill="#FFFFFF"/>
          <rect x="112" y="${y + 32}" width="66" height="66" rx="20" fill="${i === 0 ? 'url(#g)' : '#FFE3D1'}"/>
          ${label(210, y + 62, title, 32)}
          ${label(210, y + 100, text, 22)}`;
      })
      .join('');
    return `${head(L ? 'Cztery prace, które w 2026 roku robi automat' : 'Four jobs automation is doing in 2026', L ? 'Aktualizacja: grudzień 2026. To kategorie, nie ranking sprzedaży.' : 'Updated December 2026. Categories, not a sales ranking.')}
      ${body}</svg>`;
  }

  if (id === 'avatar-flow') {
    return `${head(L ? 'Skrypt, postać, potem i tak napisy' : 'Script, figure, then captions anyway', L ? 'Awatar nie zdejmuje korekty tekstu.' : 'An avatar does not remove the text pass.')}
      <rect x="80" y="300" width="320" height="280" rx="28" fill="#FFFFFF"/>
      ${label(112, 400, L ? 'Skrypt' : 'Script', 32)}
      <rect x="112" y="440" width="200" height="16" rx="8" fill="#FFE3D1"/>
      <rect x="112" y="470" width="160" height="16" rx="8" fill="#F6F6F8"/>
      <path d="M420 440 H500" stroke="#FF7A1A" stroke-width="8" stroke-linecap="round"/>
      <circle cx="640" cy="400" r="70" fill="url(#g)"/>
      <rect x="570" y="490" width="140" height="140" rx="40" fill="#FFE3D1"/>
      <path d="M760 440 H840" stroke="#FF7A1A" stroke-width="8" stroke-linecap="round"/>
      ${phone(900, 250, 220, L ? ['napis', 'zostaje'] : ['captions', 'stay'])}
      </svg>`;
  }

  if (id === 'voice-flow') {
    const wave = (x, color) =>
      Array.from({ length: 16 }, (_, i) => {
        const bh = 28 + (i % 5) * 22;
        return `<rect x="${x + i * 18}" y="${430 - bh / 2}" width="10" height="${bh}" rx="5" fill="${color}"/>`;
      }).join('');
    return `${head(L ? 'Inny głos nie zastępuje napisu' : 'Another voice does not replace the caption', L ? 'Ścieżka może być przetłumaczona. Kto ogląda bez dźwięku, i tak czyta.' : 'The track can be translated. Someone on mute still has to read.')}
      <rect x="80" y="280" width="480" height="320" rx="32" fill="#FFFFFF"/>
      ${wave(120, '#FF9A3C')}
      ${label(120, 540, L ? 'Język nagrania' : 'Language you spoke', 26)}
      <path d="M600 440 H760" stroke="#FF7A1A" stroke-width="8" stroke-linecap="round"/>
      <rect x="800" y="280" width="480" height="320" rx="32" fill="#FFFFFF"/>
      ${wave(840, '#FF4F01')}
      ${label(840, 540, L ? 'Druga ścieżka + napis' : 'Second track + caption', 26)}
      </svg>`;
  }

  if (id === 'faceless-layout') {
    return `${head(L ? 'Kanał bez twarzy nadal ma kadr' : 'A faceless channel still has a frame', L ? 'Zamiast twarzy: hook, ujęcie i napis w środku.' : 'Instead of a face: a hook, a cutaway and type in the middle.')}
      <rect x="430" y="220" width="540" height="560" rx="40" fill="#FFFFFF"/>
      <rect x="480" y="270" width="440" height="70" rx="16" fill="url(#g)"/>
      <rect x="480" y="370" width="440" height="180" rx="20" fill="#FFE3D1"/>
      <rect x="560" y="590" width="280" height="48" rx="14" fill="#F6F6F8"/>
      ${label(500, 318, L ? 'Hook w pierwszej linijce' : 'Hook in the first line', 28)}
      </svg>`;
  }

  if (id === 'emoji-line') {
    return `${head(L ? 'Jeden znak przy słowie, nie girlanda' : 'One mark next to a word, not a garland', L ? 'Znak podkreśla rzeczownik. Reszta linijki zostaje czysta.' : 'The mark stresses a noun. The rest of the line stays clean.')}
      <rect x="160" y="320" width="1080" height="200" rx="36" fill="#FFFFFF"/>
      <rect x="220" y="385" width="220" height="70" rx="18" fill="#F6F6F8"/>
      <rect x="470" y="385" width="260" height="70" rx="18" fill="url(#g)"/>
      <circle cx="820" cy="420" r="36" fill="#FFE3D1"/>
      <circle cx="920" cy="420" r="28" fill="#FF9A3C"/>
      ${label(220, 600, L ? 'Słowo niesie sens. Drugi znak już go rozmywa.' : 'The word carries the point. A second mark blurs it.', 26)}
      </svg>`;
  }

  return `${head(id, '')}</svg>`;
}

const figureIds = [
  'caption-styles',
  'phone-safe',
  'before-after',
  'broll-layers',
  'zoom-punch',
  'silence-cut',
  'hook-timeline',
  'podcast-cut',
  'app-map',
  'checklist-card',
  'trend-map',
  'avatar-flow',
  'voice-flow',
  'faceless-layout',
  'emoji-line',
];

async function writeCover(entry) {
  const kicker = kickers[entry.lang][entry.category] || entry.category;
  const svg = coverSvg({
    kicker,
    title: entry.cover || entry.title,
    motif: entry.motif || 'phone',
    lang: entry.lang,
  });
  const png = path.join(pub, `og-${entry.lang}-${entry.slug}.png`);
  const webp = path.join(pub, 'covers', `${entry.lang}-${entry.slug}.webp`);
  const buffer = Buffer.from(svg);
  await sharp(buffer).png({ compressionLevel: 9 }).toFile(png);
  await sharp(buffer).webp({ quality: 84 }).toFile(webp);
}

async function postsFromDisk() {
  const dir = path.join(root, 'src/content/blog');
  const found = [];
  for (const lang of ['pl', 'en']) {
    const folder = path.join(dir, lang);
    let names = [];
    try {
      names = await readdir(folder);
    } catch {
      continue;
    }
    for (const name of names) {
      if (!name.endsWith('.md')) continue;
      const raw = await readFile(path.join(folder, name), 'utf8');
      const data = frontmatter(raw);
      if (!data.slug || !data.lang) continue;
      found.push({
        lang: data.lang,
        slug: data.slug,
        category: data.category || 'guide',
        motif: data.motif || 'phone',
        cover: data.cover || data.title || data.slug,
        title: data.title || data.slug,
      });
    }
  }
  return found;
}

async function main() {
  await mkdir(path.join(pub, 'covers'), { recursive: true });
  await mkdir(path.join(pub, 'graphics'), { recursive: true });
  const posts = await postsFromDisk();
  const seen = new Set(posts.map((item) => `${item.lang}-${item.slug}`));
  for (const [lang, slug, category, motif, cover] of classic) {
    const key = `${lang}-${slug}`;
    if (seen.has(key)) continue;
    posts.push({ lang, slug, category, motif, cover, title: cover });
  }
  for (const entry of posts) await writeCover(entry);
  for (const id of figureIds) {
    for (const lang of ['pl', 'en']) {
      const svg = figureSvg(id, lang);
      await sharp(Buffer.from(svg)).webp({ quality: 84 }).toFile(path.join(pub, 'graphics', `${id}-${lang}.webp`));
    }
  }
  console.log(`Graphics: ${posts.length} covers, ${figureIds.length * 2} figures.`);
}

await main();
