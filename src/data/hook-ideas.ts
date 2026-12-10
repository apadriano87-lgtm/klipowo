import type { Lang } from './site';

export interface HookIdea {
  id: string;
  kind: string;
  pattern: string;
  line: string;
}

const ideas: Record<Lang, HookIdea[]> = {
  pl: [
    { id: 'q1', kind: 'Pytanie', pattern: 'Pytanie, na które widz już kiwa głową.', line: 'Czemu napisy są, a i tak nic nie rozumiesz?' },
    { id: 'q2', kind: 'Pytanie', pattern: 'Pytanie z konkretem, nie z „jak leci”.', line: 'Które słowo w pierwszej linijce ma zostać?' },
    { id: 'c1', kind: 'Kontrast', pattern: 'Dwie rzeczy, które ludzie mylą.', line: 'To nie jest problem mikrofonu. To jest problem pierwszej sekundy.' },
    { id: 'c2', kind: 'Kontrast', pattern: 'Zaprzeczenie nawykowi.', line: 'Nie zaczynaj od „cześć”. Zacznij od zdania, które da się przeczytać bez dźwięku.' },
    { id: 'n1', kind: 'Liczba', pattern: 'Liczba, którą sam sprawdzisz, nie cudzy wynik.', line: 'Trzy miejsca, w których napis znika pod przyciskami.' },
    { id: 'n2', kind: 'Liczba', pattern: 'Krótka lista obiecana w pierwszym zdaniu.', line: 'Cztery rzeczy sprawdzam, zanim wrzucę shorta.' },
    { id: 'm1', kind: 'Błąd', pattern: 'Nazwij błąd, który sam robisz.', line: 'Większość moich pierwszych ujęć zaczyna się od słowa, którego bym nie zostawił.' },
    { id: 'm2', kind: 'Błąd', pattern: 'Błąd narzędzia, nie obietnica zasięgu.', line: 'Automat napisał markę źle. Dlatego czytam napisy na głos.' },
    { id: 's1', kind: 'Scena', pattern: 'Jedno miejsce i jedna czynność.', line: 'Stoję przy oknie, bez muzyki, i mówię pierwsze zdanie dwa razy.' },
    { id: 's2', kind: 'Scena', pattern: 'Mini-historia w jednym zdaniu.', line: 'Wgrałem ten sam klip do dwóch narzędzi i porównałem tylko imię na ekranie.' },
    { id: 'r1', kind: 'Obietnica', pattern: 'Co widz będzie umiał po filmie.', line: 'Za chwilę ustawisz napis tak, żeby dało się go czytać w słońcu.' },
    { id: 'r2', kind: 'Obietnica', pattern: 'Jedna decyzja na końcu.', line: 'Zostawisz albo CapCut, albo narzędzie do napisów. Pokażę, po czym poznać.' },
  ],
  en: [
    { id: 'q1', kind: 'Question', pattern: 'A question the viewer already nods at.', line: 'Why are the captions on, and you still can’t follow?' },
    { id: 'q2', kind: 'Question', pattern: 'A specific question, not “how’s it going”.', line: 'Which word in the first line is the one worth keeping?' },
    { id: 'c1', kind: 'Contrast', pattern: 'Two things people mix up.', line: 'This isn’t a microphone problem. It’s a first-second problem.' },
    { id: 'c2', kind: 'Contrast', pattern: 'A habit, contradicted.', line: 'Don’t open with “hey”. Open with a sentence that still works on mute.' },
    { id: 'n1', kind: 'Number', pattern: 'A number you can check yourself.', line: 'Three places a caption disappears under the buttons.' },
    { id: 'n2', kind: 'Number', pattern: 'A short list promised in line one.', line: 'Four things I check before I post a short.' },
    { id: 'm1', kind: 'Mistake', pattern: 'Name a mistake you actually make.', line: 'Most of my first takes start with a word I wouldn’t keep.' },
    { id: 'm2', kind: 'Mistake', pattern: 'A tool mistake, not a promise of reach.', line: 'The automatic captions misspelled the brand. That’s why I read them aloud.' },
    { id: 's1', kind: 'Scene', pattern: 'One place and one action.', line: 'I stand by the window, no music, and say the first sentence twice.' },
    { id: 's2', kind: 'Scene', pattern: 'A one-sentence story.', line: 'I uploaded the same clip to two tools and compared only the name on screen.' },
    { id: 'r1', kind: 'Promise', pattern: 'What the viewer can do after the video.', line: 'In a minute you’ll set type that is still readable in sunlight.' },
    { id: 'r2', kind: 'Promise', pattern: 'One decision at the end.', line: 'You’ll keep CapCut or a captions tool. I’ll show the tell.' },
  ],
};

export function hookIdeas(lang: Lang) {
  return ideas[lang];
}

export function hookKinds(lang: Lang) {
  return [...new Set(ideas[lang].map((item) => item.kind))];
}
