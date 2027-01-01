import { PARTNER_TOOLS } from '../../site.config.mjs';

const escape = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

const content = {
  quso: {
    pl: {
      description:
        'quso.ai (dawniej vidyo.ai) to narzędzie AI, które przerabia długie filmy na krótkie klipy. Tworzy klipy w formatach 16:9, 9:16 i 1:1 oraz pozwala dodawać do nich napisy.',
      audience:
        'Dla twórców podcastów, webinarów i dłuższych filmów, którzy chcą zacząć od darmowego planu.',
      pricing:
        'Darmowy plan Free daje 75 kredytów miesięcznie; klipy mają rozdzielczość 720p i znak wodny quso.ai. Plan Lite kosztuje 29 USD miesięcznie przy płatności miesięcznej i obejmuje 100 kredytów miesięcznie oraz klipy 1080p. Jeden kredyt to w przybliżeniu jedna minuta przetworzonego wideo. Przy płatności może zostać doliczony podatek.',
    },
    en: {
      description:
        'quso.ai (formerly vidyo.ai) is an AI tool that turns long videos into short clips. It creates clips in 16:9, 9:16 and 1:1 formats and lets you add captions.',
      audience:
        'For creators of podcasts, webinars and longer videos who want to start with a free plan.',
      pricing:
        'The Free plan gives you 75 credits a month; clips are 720p and carry a quso.ai watermark. Lite costs $29 a month when billed monthly and includes 100 credits a month and 1080p clips. One credit is roughly one minute of processed video. Tax may be added at checkout.',
    },
  },
  klap: {
    pl: {
      description:
        'Klap to narzędzie AI, które zamienia długie filmy, między innymi z YouTube, w pionowe shorty. Dopasowuje kadr do mówiącej osoby i dodaje animowane napisy.',
      audience:
        'Dla twórców i podcasterów publikujących długie rozmowy, którzy wolą plan rozliczany według liczby wygenerowanych klipów.',
      pricing:
        'Plan Basic kosztuje 29 USD przy płatności miesięcznej albo 174 USD rocznie (14,50 USD w przeliczeniu na miesiąc) i obejmuje 100 klipów miesięcznie. Każdy wygenerowany short liczy się jako jeden klip. Pobieranie i publikowanie klipów wymaga płatnego planu.',
      promo:
        'Kod partnerski {code} daje 30% zniżki na pierwszą płatność. Według cennika Klap kody od twórców wpisuje się podczas płatności za plan miesięczny.',
    },
    en: {
      description:
        'Klap is an AI tool that turns long videos, including YouTube videos, into vertical shorts. It reframes each clip around the active speaker and adds animated captions.',
      audience:
        'For creators and podcasters publishing long conversations who prefer a plan measured by the number of clips generated.',
      pricing:
        'Basic costs $29 month to month, or $174 a year ($14.50 per month), and includes 100 clips a month. Each generated short counts as one clip. Downloading and posting clips requires a paid plan.',
      promo:
        'The partner code {code} gives you 30% off your first payment. According to Klap’s pricing page, codes shared by creators are entered at checkout on a monthly plan.',
    },
  },
  revid: {
    pl: {
      description:
        'Revid.ai to generator wideo AI, który tworzy filmy z tekstu lub linków. W jednym procesie łączy scenariusz, obraz, głos, napisy i eksport. W planie Growth są też awatary.',
      audience:
        'Dla osób prowadzących kanał bez twarzy i twórców, którzy zaczynają od pomysłu lub tekstu, a nie od własnego długiego nagrania.',
      pricing:
        'Konto można założyć bez karty płatniczej, a nowe konta zwykle dostają darmowe kredyty do wypróbowania generowania. Eksport, pobranie i publikacja filmu wymagają płatnego planu. Plan Growth kosztuje 39 USD miesięcznie albo 32 USD miesięcznie przy płatności rocznej i obejmuje 2000 kredytów AI miesięcznie.',
      promo:
        'Jeśli tworzysz za pomocą Revid.ai swój pierwszy film i zakładasz płatny plan, kod partnerski {code} daje nowym klientom 20% zniżki na pierwszy miesiąc.',
    },
    en: {
      description:
        'Revid.ai is an AI video generator that creates videos from text or links. It combines scripting, visuals, voice, captions and export in one workflow. The Growth plan also includes avatars.',
      audience:
        'For people running a faceless channel and creators who start with an idea or text rather than their own long recording.',
      pricing:
        'You can sign up without a credit card, and new accounts usually get free credits to try video generation. Exporting, downloading and publishing a video requires a paid plan. Growth costs $39 a month, or $32 a month when billed yearly, and includes 2,000 AI credits a month.',
      promo:
        'If you make your first video with Revid.ai and move to a paid plan, the partner code {code} gives new customers 20% off the first month.',
    },
  },
};

/** Renders one shared partner-tool card. The affiliate URL stays in site.config.mjs. */
export function partnerToolHtml(id, lang) {
  const tool = PARTNER_TOOLS[id];
  const text = content[id]?.[lang];
  if (!tool || !text) throw new Error(`Unknown partner tool: ${id} (${lang})`);
  const pl = lang === 'pl';
  const promo =
    tool.code && text.promo
      ? `<p>${escape(text.promo).replace('{code}', `<strong translate="no">${escape(tool.code)}</strong>`)}</p>`
      : '';
  const label = pl ? `Sprawdź ${tool.name}` : `Check out ${tool.name}`;
  const disclosure = pl ? '(link partnerski) #reklama' : '(affiliate link) #ad';
  const newTab = pl ? 'otwiera się w nowej karcie' : 'opens in a new tab';
  const date = pl ? 'Stan: 1.01.2027' : 'As of 1 Jan 2027';
  const source = pl ? 'Źródło' : 'Source';
  return [
    '<div class="partner-tool">',
    `<p>${escape(text.description)}</p>`,
    `<p><strong>${pl ? 'Dla kogo:' : 'Who it’s for:'}</strong> ${escape(text.audience)}</p>`,
    `<p><strong>${pl ? 'Ceny:' : 'Pricing:'}</strong> ${escape(text.pricing)}</p>`,
    promo,
    `<p class="partner-tool-source">${date}. ${source}: <a href="${escape(tool.pricingUrl)}" rel="noopener noreferrer" target="_blank">${escape(tool.pricingUrl.replace('https://', '').replace('www.', ''))}</a></p>`,
    '<div class="cta-block">',
    `<a class="btn" href="${escape(tool.url)}" rel="sponsored nofollow noopener" target="_blank">${escape(label)}<span class="sr-only"> (${newTab})</span></a>`,
    `<p class="partner-line">${disclosure}</p>`,
    '</div>',
    '</div>',
  ].join('');
}

/** Expands <!-- partner-tool:pl:quso --> markers in Markdown articles. */
export function remarkPartnerTools() {
  const walk = (node) => {
    if (!node || !Array.isArray(node.children)) return;
    node.children = node.children.map((child) => {
      if (child.type === 'html') {
        const match = child.value.trim().match(/^<!--\s*partner-tool:([a-z]+):([a-z]+)\s*-->$/);
        if (match) return { type: 'html', value: partnerToolHtml(match[2], match[1]) };
      }
      walk(child);
      return child;
    });
  };
  return (tree) => walk(tree);
}
