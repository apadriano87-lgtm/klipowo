import { PROMO_CODE } from '../config';
import type { Lang } from '../data/site';

const home = {
  pl: {
    metaTitle: 'Klipowo — shorty z napisami AI',
    metaDescription: `Poradnik, jak składać TikToki, Shorty i Reels z animowanymi napisami. Polecamy edytor Submagic. Link partnerski i kod ${PROMO_CODE}.`,
    eyebrow: 'Poradnik dla twórców shortów',
    h1Before: 'Rób viralowe shorty z ',
    h1Mark: 'napisami AI',
    h1After: ' w minutę',
    lead: 'Klipowo to niezależny poradnik o TikTokach, YouTube Shorts i Instagram Reels. Uczymy hooka, napisów i cięcia. Do edycji polecamy Submagic: animowane napisy i krótki montaż mówionych filmów. Nie jesteśmy Submagic i nie piszemy w ich imieniu.',
    fine: '„Viralowe” znaczy tu: zrobione tak, żeby dało się je oglądać w pionie i bez dźwięku. Nie znaczy, że znamy Twój zasięg.',
    cta: 'Otwórz Submagic',
    cta2: 'Zobacz trzy kroki',
    notes: [
      'Strona niezależna od Submagic',
      'Prowizja nie dolicza się do Twojej ceny',
      'Tekst napisów i tak czytasz przed publikacją',
    ],
    previewKicker: 'Podgląd',
    previewTitle: 'Ten sam kadr. Inny powód, żeby zostać.',
    previewText:
      'Po lewej zwykła linijka na dole. Po prawej napisy, które idą za głosem i podświetlają słowo. To ilustracja stylu, nie raport z czyjegoś konta.',
    beforeLabel: 'Zwykły podpis',
    afterLabel: 'Napisy słowo po słowie',
    beforeLine: 'cześć, witajcie na kanale…',
    words: ['Zacznij', 'od', 'konkretu.'],
    previewNote: 'Ilustracja. Nie pokazujemy tu prawdziwego filmu ani obietnicy wyświetleń.',
    benefitKicker: 'Po co to',
    benefitTitle: 'Napisy robią robotę, której nie widać na osi czasu',
    benefits: [
      {
        title: 'Da się oglądać bez dźwięku',
        text: 'W autobusie, przy biurku, obok śpiącej osoby. Jeśli sens filmu jest też na ekranie, wyciszenie go nie kasuje.',
      },
      {
        title: 'Wzrok ma za czym iść',
        text: 'Podświetlenie bieżącego słowa trzyma uwagę na środku kadru. To typografia w ruchu, nie sztuczka na zasięgi.',
      },
      {
        title: 'Poprawiasz zdania, nie klatki',
        text: 'W Submagic wycinasz fragment z transkrypcji. Zdanie schodzi z filmu razem z tekstem. Oś czasu zostawiasz ludziom, którzy ją lubią.',
      },
      {
        title: 'Jeden pion pod trzy aplikacje',
        text: 'Plik 9:16 mieści się w TikToku, Reels i Shorts. Inne proporcje zależą od planu. Aktualną listę zobaczysz w ich edytorze, nie u nas.',
      },
      {
        title: 'Język ustawiasz na starcie',
        text: 'Submagic opisuje transkrypcję w 118 językach, a na liście jest polski. Imiona, marki i liczby i tak popraw ręcznie. Hałas psuje wynik tak samo jak w każdym innym narzędziu.',
      },
      {
        title: 'Wiesz, za co płacisz',
        text: 'Wypalony plik z napisami jest w planach płatnych. Konto próbne pozwala zobaczyć tekst i pobrać SRT. Cennik zmienia się u nich. My go nie ustalamy.',
      },
    ],
    stepsKicker: 'Trzy kroki',
    stepsTitle: 'Od nagrania do pliku, który można wrzucić',
    stepsIntro:
      'Hasło na górze jest o tempie napisów, nie o tym, że cały film układa się sam. Nagranie, czytanie tekstu i poprawki są Twoje. Submagic opisuje samą transkrypcję jako rzecz, która wraca w ciągu minuty. I tak czytasz wynik.',
    steps: [
      {
        title: 'Nagraj jedną myśl',
        text: 'Pionowo, blisko mikrofonu, bez muzyki pod głosem. Pierwsze zdanie jest powodem, żeby nie scrollować. Zwykły pokój wystarczy za plan.',
      },
      {
        title: 'Wgraj plik do Submagic',
        text: 'MP4 albo MOV. Wybierz język, w którym naprawdę mówisz, i styl napisów słowo po słowie. Limity długości na ich cenniku to 2, 5 i 30 minut, zależnie od planu. Mogą się zmienić.',
      },
      {
        title: 'Przeczytaj, skróć, wyślij',
        text: `Popraw niepewne słowa, wytnij puste wstępy i sprawdź, czy tekst nie wchodzi w przyciski aplikacji. Przy płatności możesz wpisać kod ${PROMO_CODE}, jeśli pole jest na stronie.`,
      },
    ],
    finalTitle: 'Otwórz edytor na własnym klipie',
    finalText:
      'Najszybciej ocenisz narzędzie na swoim nagraniu, nie na naszym opisie. Wgraj krótki pionowy plik i przeczytaj napisy. Zostajesz tylko wtedy, gdy tekst nadaje się do publikacji.',
    faqKicker: 'Wprost',
    faqTitle: 'Pytania, które i tak padną',
    faq: [
      {
        q: 'Czy Klipowo to Submagic?',
        a: 'Nie. Klipowo jest niezależnym poradnikiem. Submagic jest osobną firmą i osobnym produktem. Nie obsługujemy ich kont, nie mamy ich panelu i nie występujemy w ich imieniu.',
      },
      {
        q: 'Dlaczego polecacie akurat to narzędzie?',
        a: 'Bo jest zbudowane pod shorty z napisami: transkrypcja, style słowo po słowie, cięcie z tekstu i eksport pionowy. Do swobodnego montażu z efektami często lepszy jest CapCut. Na blogu jest porównanie i wprost piszemy, gdzie Submagic nie wygrywa.',
      },
      {
        q: 'Czy dostajecie pieniądze, jak kliknę?',
        a: 'Za samo kliknięcie nie. Jeśli kupisz plan Submagic po przejściu z naszego linku, możemy dostać od nich prowizję. Dla Ciebie cena nie rośnie o tę prowizję.',
      },
      {
        q: 'Czy kod obniża cenę?',
        a: `Nie podajemy kwoty zniżki, bo jej nie ustalamy. Kod ${PROMO_CODE} jest partnerski. Przy płatności zobaczysz aktualną ofertę Submagic albo informację, że kod nie działa. Wtedy decydujesz sam.`,
      },
      {
        q: 'Czy napisy AI zrobią z filmu viral?',
        a: 'Nie. Napisy pomagają zrozumieć film bez dźwięku i trzymać rytm zdania. Temat, pierwsze sekundy i to, czy masz coś do powiedzenia, zostają po Twojej stronie. Nie publikujemy cudzych wyników jako obietnicy.',
      },
      {
        q: 'Czy polski jest obsługiwany?',
        a: 'Na publicznej liście języków Submagic jest polski. Jakość spada przy hałasie, gwarze i dwóch osobach naraz. Przed publikacją przeczytaj cały tekst, szczególnie imiona i liczby.',
      },
      {
        q: 'Czy ta strona zbiera moje dane?',
        a: 'Nie mamy kont, formularzy ani własnej analityki. Hosting może zapisywać techniczne logi serwera. Po kliknięciu w Submagic obowiązuje już ich polityka prywatności. Szczegóły są na stronie prawnej.',
      },
    ],
    stepsId: 'kroki',
    codeId: 'kod',
    faqId: 'pytania',
  },
  en: {
    metaTitle: 'Klipowo — shorts with AI captions',
    metaDescription: `A guide to TikToks, Shorts and Reels with animated captions. We recommend Submagic. Affiliate link and code ${PROMO_CODE}.`,
    eyebrow: 'A field guide for short-form creators',
    h1Before: 'Make viral shorts with ',
    h1Mark: 'AI captions',
    h1After: ' in a minute',
    lead: 'Klipowo is an independent guide to TikToks, YouTube Shorts and Instagram Reels. We teach the hook, the captions and the cut. For the edit we recommend Submagic: animated captions and a short finishing pass on videos where someone is talking. We are not Submagic, and we don’t speak for them.',
    fine: '“Viral”, here, means made to be watched vertical and with the sound off. It does not mean we know your reach.',
    cta: 'Open Submagic',
    cta2: 'See the three steps',
    notes: [
      'Independent of Submagic',
      'The commission is not added to your price',
      'You still read every caption before you post',
    ],
    previewKicker: 'A look',
    previewTitle: 'Same frame. A better reason to stay.',
    previewText:
      'On the left, a plain line dumped at the bottom. On the right, captions that follow the voice and highlight the live word. This is a style sketch, not a case study.',
    beforeLabel: 'Plain subtitles',
    afterLabel: 'Word-by-word captions',
    beforeLine: 'hey guys, welcome back…',
    words: ['Start', 'with', 'the', 'point.'],
    previewNote: 'Illustration only. Not a real video and not a promise of reach.',
    benefitKicker: 'Why bother',
    benefitTitle: 'Captions do the work a timeline never shows',
    benefits: [
      {
        title: 'Watchable with the sound off',
        text: 'On a bus, at a desk, next to a sleeping person. If the point of the video is also on screen, mute doesn’t delete it.',
      },
      {
        title: 'The eye has somewhere to go',
        text: 'A highlight on the current word keeps attention in the middle of the frame. It’s moving type, not a growth trick.',
      },
      {
        title: 'You edit sentences, not keyframes',
        text: 'In Submagic you cut from the transcript. The sentence leaves the video when you delete the words. The timeline stays with people who like timelines.',
      },
      {
        title: 'One vertical file, three apps',
        text: 'A 9:16 export fits TikTok, Reels and Shorts. Other frame sizes depend on the plan. That list lives in their editor, not on this page.',
      },
      {
        title: 'You set the spoken language first',
        text: 'Submagic describes transcription in 118 languages, and Polish is on the public list. Names, brands and numbers still need a human pass. Noise hurts here the same way it hurts everywhere.',
      },
      {
        title: 'The paywall is obvious',
        text: 'Exporting the finished captioned video sits on a paid plan. A free try lets you see the words and download an SRT. Their prices move. We don’t set them.',
      },
    ],
    stepsKicker: 'Three steps',
    stepsTitle: 'From a recording to a file you can post',
    stepsIntro:
      'The line at the top is about how fast captions come back, not about the whole craft folding itself. Filming, reading and fixes are still yours. Submagic describes the transcription pass as something that returns within a minute. You still read every word.',
    steps: [
      {
        title: 'Record one idea',
        text: 'Vertical, close to the mic, no bed of music under the voice. The first sentence is the reason not to swipe. A normal room is a fine set.',
      },
      {
        title: 'Upload it to Submagic',
        text: 'MP4 or MOV. Pick the language you actually spoke and a word-by-word caption style. Their pricing page lists length caps of 2, 5 and 30 minutes by plan. Those caps can change.',
      },
      {
        title: 'Read it, cut it, export',
        text: `Fix uncertain words, delete the empty intro and check that type isn’t sitting under the app’s buttons. At checkout you can enter ${PROMO_CODE} if the field is there.`,
      },
    ],
    finalTitle: 'Open the editor on your own clip',
    finalText:
      'The only useful trial is your footage, not our paragraphs. Upload a short vertical video and read the captions. Keep the tool only if the text is something you’d post.',
    faqKicker: 'Plainly',
    faqTitle: 'Questions that come up anyway',
    faq: [
      {
        q: 'Is Klipowo the same as Submagic?',
        a: 'No. Klipowo is an independent guide. Submagic is a separate company and a separate product. We don’t run their accounts, we don’t have their dashboard and we don’t speak for them.',
      },
      {
        q: 'Why recommend this tool?',
        a: 'Because it is built for captioned shorts: transcription, word-by-word styles, cutting from the text and a vertical export. For a freeform edit with effects, CapCut is often the better tool. The blog comparison says where Submagic does not win.',
      },
      {
        q: 'Do you get paid if I click?',
        a: 'Not for the click itself. If you buy a Submagic plan after coming from our link, we may earn a commission from them. That commission is not added to your price.',
      },
      {
        q: 'Does the code lower the price?',
        a: `We don’t state a discount, because we don’t set one. ${PROMO_CODE} is a partner code. At checkout you’ll see Submagic’s current offer, or a note that the code doesn’t apply. You decide from that screen.`,
      },
      {
        q: 'Will AI captions make a video go viral?',
        a: 'No. Captions help a muted video stay understandable and keep the rhythm of the sentence. The topic, the opening seconds and whether you have something to say stay with you. We don’t publish other people’s results as a promise.',
      },
      {
        q: 'Does it handle Polish?',
        a: 'Polish is on Submagic’s public language list. Quality drops with noise, overlap and two people talking at once. Read the whole transcript before you post, especially names and numbers.',
      },
      {
        q: 'Does this site collect my data?',
        a: 'We have no accounts, no forms and no analytics of our own. The host may keep technical server logs. After you click through to Submagic, their privacy policy applies. The legal page has the detail.',
      },
    ],
    stepsId: 'steps',
    codeId: 'code',
    faqId: 'faq',
  },
} as const satisfies Record<Lang, object>;

export function homeCopy(lang: Lang) {
  return home[lang];
}
