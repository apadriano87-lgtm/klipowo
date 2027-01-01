import type { Lang } from '../data/site';

const about = {
  pl: {
    metaTitle: 'O nas — Klipowo',
    metaDescription:
      'Klipowo to niezależny poradnik o shortach i napisach AI. Jak zarabiamy na linkach partnerskich i czym nie jesteśmy.',
    kicker: 'O nas',
    h1: 'Poradnik, nie obietnica zasięgów',
    lead: 'Klipowo jest dwujęzyczną stroną o krótkich filmach. Po polsku, bo konkretnego warsztatu brakowało w tym języku, i po angielsku, bo sam fach jest ten sam.',
    sections: [
      {
        h2: 'Co tu znajdziesz',
        paragraphs: [
          'Instrukcje, które da się zrobić przy biurku. Jak nagrać mówiony short, jak ułożyć pierwsze sekundy, jak sprawdzić napisy i kiedy edytor AI pomaga, a kiedy tylko dodaje roboty.',
          'Teksty podpisujemy marką Klipowo. Nie podstawiamy wymyślonych ekspertów ani zdjęć stockowych ludzi, którzy „kochają to narzędzie”.',
        ],
      },
      {
        h2: 'Dlaczego Submagic, i kiedy nie',
        paragraphs: [
          'Polecamy Submagic do animowanych napisów i krótkiego montażu filmów, w których ktoś mówi do kamery. Nie jest jedynym sensownym narzędziem.',
          'CapCut zostaje lepszy tam, gdzie składasz materiał ręcznie, mieszasz dużo ujęć albo chcesz wyeksportować film bez płacenia za napisy. Porównanie jest na blogu i zaczyna się od informacji, że link do Submagic jest partnerski.',
        ],
      },
      {
        h2: 'Skąd się biorą pieniądze',
        paragraphs: [
          'Na stronie są linki partnerskie do narzędzi AI: Submagic, quso.ai, Klap i Revid.ai. Jeśli przejdziesz z oznaczonego linku i kupisz plan, możemy dostać prowizję. Nie doliczamy jej do Twojej ceny.',
          'Nie sprzedajemy miejsc na opinie i nie przyjmujemy opłat za recenzje. Na stronie nie ma cudzych „historii sukcesu”, bo ich nie zbieraliśmy.',
        ],
      },
      {
        h2: 'Czym nie jesteśmy',
        paragraphs: [
          'Nie jesteśmy Submagic, ich oddziałem, supportem ani sklepem. Nie logujemy się do cudzych kont. Nie mamy wglądu w Twoje filmy, płatności ani statystyki.',
          'Jak coś nie działa w edytorze, piszesz do nich. Poczta na tej stronie dotyczy samej strony Klipowo.',
        ],
      },
    ],
  },
  en: {
    metaTitle: 'About — Klipowo',
    metaDescription:
      'Klipowo is an independent guide to short-form video and AI captions. How affiliate links pay for the site, and what we are not.',
    kicker: 'About',
    h1: 'A guide, not a promise of reach',
    lead: 'Klipowo is a bilingual site about short video. Polish first, because a practical version of this craft was thin in that language, and English as well, because the work itself is the same.',
    sections: [
      {
        h2: 'What you’ll find',
        paragraphs: [
          'Instructions you can finish at a desk. How to record a talking-head short, how to shape the opening seconds, how to check captions, and when an AI editor helps rather than adding chores.',
          'The pieces are signed Klipowo. We don’t invent experts, and we don’t paste stock photos of people who “love the tool”.',
        ],
      },
      {
        h2: 'Why Submagic, and when not',
        paragraphs: [
          'We recommend Submagic for animated captions and a short finishing pass on videos where someone is talking to the camera. It is not the only sensible tool.',
          'CapCut stays the better choice when you edit by hand, mix a lot of shots, or want to export without paying for captions. The comparison on the blog opens by saying the Submagic link is an affiliate link.',
        ],
      },
      {
        h2: 'Where the money comes from',
        paragraphs: [
          'This site contains affiliate links to AI tools: Submagic, quso.ai, Klap and Revid.ai. If you follow a marked link and buy a plan, we may earn a commission. It is not added to your price.',
          'We don’t sell review placements and we don’t take fees to mention a product. There are no borrowed “success stories” here, because we didn’t collect any.',
        ],
      },
      {
        h2: 'What we are not',
        paragraphs: [
          'We are not Submagic, a branch of Submagic, their support team or their store. We don’t log into anyone’s account. We can’t see your videos, payments or stats.',
          'If the editor misbehaves, you write to them. Mail to this site is about Klipowo itself.',
        ],
      },
    ],
  },
} as const satisfies Record<Lang, object>;

export function aboutCopy(lang: Lang) {
  return about[lang];
}
