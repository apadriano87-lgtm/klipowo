---
title: "Telegram TinyASR: darmowa transkrypcja mowy bez internetu, także po polsku?"
slug: telegram-tinyasr
description: "Telegram TinyASR zamienia mowę na tekst na telefonie, komputerze i w przeglądarce, bez wysyłania nagrania. Czy obsługuje polski, jaka jest licencja i jak wypróbować."
lang: pl
keyword: Telegram TinyASR
date: 2027-01-01
updated: 2027-01-01
category: trend
motif: trend
cover: "Telegram TinyASR"
coverAlt: "Ilustracja: rosnące słupki jako schemat tematu, bez wykresu pomiaru i bez logotypów firm."
disclosure: "#reklama · linki partnerskie"
---

Tak, Telegram TinyASR obsługuje język polski. To biblioteka do rozpoznawania mowy, która zamienia nagranie na tekst bezpośrednio na telefonie, komputerze albo w przeglądarce, więc dźwięk nie musi trafiać na żaden serwer. 29 grudnia 2026 projekt zmienił licencję na Apache 2.0, a tego samego dnia Paweł Durow napisał, że każdy może używać modelu za darmo we własnych projektach.

**W skrócie:** TinyASR działa lokalnie, bez internetu, i według opisu projektu obejmuje 75 języków i wariantów pisma. Polski jest na liście języków w repozytorium na Hugging Face, ma wspólny model z czeskim i słowackim, a w oficjalnym demo w przeglądarce jest pozycja „Polish, Czech, Slovak”. Modele są małe: około 30–38 MiB na pobranie. Od 29 grudnia 2026 kod i pliki modeli są na licencji Apache 2.0, która pozwala używać ich także w aplikacjach komercyjnych. Dla twórców to sposób na darmową transkrypcję i szkic napisów bez wysyłania materiału, ale to biblioteka dla programistów, a nie gotowy edytor napisów. Stan na 1.01.2027.

## Co to jest Telegram TinyASR

TinyASR to biblioteka napisana w Ruście oraz zestaw skompresowanych modeli rozpoznawania mowy. Repozytorium na GitHubie opisuje ją tak: „Lightweight speech recognition library and collection of quantized INT4 models bringing competitive, multilingual ASR accuracy at a tiny download size (~30–38 MiB per model) for 75 languages to every device — mobile, desktop, and browser (WebAssembly)”.

W tłumaczeniu: lekka biblioteka do rozpoznawania mowy i zbiór skwantyzowanych modeli INT4, które dają konkurencyjną, wielojęzyczną dokładność przy bardzo małym rozmiarze pobierania (około 30–38 MiB na model) dla 75 języków, na każdym urządzeniu: mobilnym, komputerze i w przeglądarce (WebAssembly).

Najważniejsze cechy według README projektu:

- modele zajmują około 30–38 MiB po spakowaniu i około 120 MiB pamięci RAM podczas działania,
- biblioteka działa na Androidzie, iOS, komputerach i w przeglądarce przez WebAssembly,
- tekst może pojawiać się na żywo w trakcie mówienia, a po zakończeniu nagrania drugi przebieg poprawia transkrypcję z pełniejszym kontekstem,
- wynik zawiera interpunkcję, wielkie litery i znaczniki czasu słów, a dłuższe teksty (powyżej 300 znaków) są dzielone na akapity,
- w zestawie jest wykrywanie mowy (Silero VAD) oraz rozpoznawanie języka mówionego (tinylid).

Repozytorium na GitHubie należy do konta dkaraush, a modele są publikowane na Hugging Face na koncie TelegramMessenger. Pierwszy commit w repozytorium pochodzi z 10 listopada 2026, a modele na Hugging Face pojawiły się 17 grudnia 2026. Projekt stał się głośny pod koniec grudnia, po wpisach Durowa.

## Czy TinyASR obsługuje język polski?

Tak. Polski jest na liście języków w karcie modelu TelegramMessenger/TinyASR na Hugging Face (kod „pl”). W repozytorium jest plik modelu `pl-cs-sk`, czyli wspólny model dla polskiego, czeskiego i słowackiego, dodany 3 grudnia 2026. Oficjalne demo w przeglądarce ma w swojej liście pozycję „Polish, Czech, Slovak”.

W tabeli wyników w README model dla polskiego, czeskiego i słowackiego ma 30,3 MiB. Dla polskiego autorzy podają współczynnik błędów słów (WER) 7,0% na zbiorze FLEURS i 6,0% na Common Voice 17, a dla Google ML Kit odpowiednio 11,9% i 10,6%. To wyniki z testów samych autorów, których nie sprawdzaliśmy niezależnie.

## Co zmieniła licencja Apache 2.0

29 grudnia 2026 w repozytorium pojawił się commit „License update from GPL-v3 to Apache 2.0”. Dzień wcześniej, 28 grudnia, dodano wyjątek licencyjny dla sklepów z aplikacjami, a 29 grudnia został on usunięty razem ze zmianą licencji. Obecne README mówi: „tinyasr, including the model files in `models/`, is licensed under the Apache License 2.0”. Karta modelu na Hugging Face również podaje licencję Apache 2.0.

Różnica jest praktyczna. Przy GPLv3 aplikacja, która dołączała TinyASR, musiała udostępnić swój kod na tych samych warunkach, co wykluczało większość zamkniętych, komercyjnych programów. Apache 2.0 pozwala używać, zmieniać i rozpowszechniać kod także w zamkniętych aplikacjach, pod warunkiem zachowania informacji o prawach autorskich i licencji.

Tego samego dnia, 29 grudnia 2026, Paweł Durow napisał na X: „As I promised earlier this month, TinyASR can now be used by anyone in their projects for free (Apache 2.0 license).” W tłumaczeniu: tak jak obiecałem wcześniej w tym miesiącu, TinyASR może być teraz używany przez każdego w jego projektach za darmo (licencja Apache 2.0).

Kilka godzin wcześniej Durow napisał też, że TinyASR jest „the #1 model on Hugging Face across all categories”, czyli modelem numer 1 na Hugging Face we wszystkich kategoriach, i nazwał go najlepszym modelem do zamiany mowy na tekst na urządzeniu w 75 językach. To jego deklaracja. Nie sprawdzaliśmy tego rankingu niezależnie.

## Co to znaczy dla twórców filmów

Dla osób, które robią shorty, rolki i filmy na YouTube, najważniejsze są trzy rzeczy:

- **Prywatność.** Nagranie jest przetwarzane na urządzeniu. To przydatne przy materiałach, których nie chcesz wysyłać do chmury, na przykład rozmowach z klientami albo niepublikowanych filmach.
- **Brak opłat za minutę.** Model jest darmowy i działa lokalnie, więc sama transkrypcja nie wymaga abonamentu ani płatnego API.
- **Polski w zestawie.** Transkrypcja po polsku jest możliwa bez internetu, a wynik ma interpunkcję i znaczniki czasu słów, które są podstawą napisów.

Są też ograniczenia. TinyASR to biblioteka dla programistów, a nie aplikacja z przyciskiem „dodaj napisy”. Sam z siebie nie nadaje stylu napisom, nie dodaje emoji ani animacji słów i nie eksportuje gotowego filmu z wypalonymi napisami. Żeby zamienić transkrypcję w plik napisów albo w napisy na filmie, potrzebne jest dodatkowe narzędzie albo własny kod. Jeśli chcesz zobaczyć, jak wygląda cały proces od transkrypcji do eksportu, zajrzyj do poradnika [jak zrobić napisy do filmu AI](/blog/jak-zrobic-napisy-do-filmu-ai/).

## Jak wypróbować TinyASR

Najprościej bez instalowania czegokolwiek, w oficjalnym demo w przeglądarce:

1. Otwórz [demo TinyASR](https://dkaraush.github.io/tinyasr/web/). Strona informuje, że rozpoznawanie mowy działa w samej stronie (WebAssembly) i że żaden dźwięk nie opuszcza urządzenia.
2. Wybierz język. Na liście jest „Auto-detect language” oraz pozycja „Polish, Czech, Slovak”.
3. Kliknij „Record”, aby nagrać głos, albo „Transcribe a file…”, aby wczytać plik audio lub wideo. Plik można też przeciągnąć na stronę.
4. Poczekaj na transkrypcję i sprawdź ją ze słuchu, zwłaszcza imiona, nazwy i liczby.

Programiści mogą pobrać bibliotekę i modele z [repozytorium na GitHubie](https://github.com/dkaraush/tinyasr) albo z [Hugging Face](https://huggingface.co/TelegramMessenger/TinyASR). Wokół projektu pojawiło się już wiele aplikacji społeczności, na przykład do dyktowania na komputerze czy napisów na żywo, ale nie są to oficjalne aplikacje Telegrama i nie testowaliśmy ich.

## Kiedy lepsze będzie gotowe narzędzie do napisów

Jeśli potrzebujesz nie samej transkrypcji, tylko gotowych, stylizowanych napisów na shortsie, prościej będzie użyć edytora napisów AI. [Submagic](https://submagic.co/?via=adrian-99c6f8&fp_sid=blog-telegram-tinyasr) (link partnerski) robi napisy z nagrania i pozwala je stylizować. Porównanie takich narzędzi znajdziesz w zestawieniu [najlepszych aplikacji do napisów AI](/blog/najlepsze-aplikacje-do-napisow-ai/), a wskazówki do polskich napisów w tekście o [napisach do rolek po polsku](/blog/napisy-do-rolek-po-polsku/).

## Co czytać dalej

- [Jak zrobić napisy do filmu AI: transkrypcja, korekta i eksport](/blog/jak-zrobic-napisy-do-filmu-ai/)
- [Najlepsze aplikacje do napisów AI w 2026: najpierw zadanie](/blog/najlepsze-aplikacje-do-napisow-ai/)
- [Napisy do rolek po polsku: 3 sposoby, które da się sprawdzić](/blog/napisy-do-rolek-po-polsku/)
- [Co AI zrobi w 2027? 15 przewidywań szefa Microsoft AI](/blog/co-ai-zrobi-w-2027/)
- [Blog Klipowo, dział Trendy AI](/blog/)

<p class="sources">Źródła (sprawdzone 1.01.2027): repozytorium dkaraush/tinyasr na GitHubie, README, historia commitów (m.in. „Polish, Czech, Slovak language model”, 3.12.2026, oraz „License update from GPL-v3 to Apache 2.0”, 29.12.2026): https://github.com/dkaraush/tinyasr; Hugging Face, karta modelu TelegramMessenger/TinyASR (licencja apache-2.0, lista języków z „pl”, utworzona 17.12.2026): https://huggingface.co/TelegramMessenger/TinyASR; oficjalne demo w przeglądarce: https://dkaraush.github.io/tinyasr/web/; Paweł Durow, kanał na Telegramie, wpis z 29.12.2026: https://t.me/durov/585; Paweł Durow na X, wpisy z 29.12.2026: https://x.com/durov/status/2137949554876313742 oraz https://x.com/durov/status/2138023826835623977; H2S News, „Telegram’s TinyASR Is Now Apache 2.0: Offline Speech-to-Text in 75 Languages”, 31.12.2026: https://news.how2shout.com/telegrams-tinyasr-is-now-apache-2-0-offline-speech-to-text-in-75-languages/. Wyniki dokładności i szybkości pochodzą z testów autorów projektu.</p>

## FAQ

### Czy Telegram TinyASR obsługuje język polski?

Tak. Polski jest na liście języków modelu na Hugging Face, ma wspólny model z czeskim i słowackim (plik pl-cs-sk), a oficjalne demo w przeglądarce ma pozycję „Polish, Czech, Slovak”.

### Czy TinyASR działa bez internetu?

Tak. Rozpoznawanie mowy odbywa się na urządzeniu: na telefonie, komputerze albo w przeglądarce przez WebAssembly. Według opisu demo w przeglądarce żaden dźwięk nie opuszcza urządzenia. Przy pierwszym użyciu trzeba pobrać model.

### Czy TinyASR jest darmowy?

Tak. Od 29 grudnia 2026 kod i pliki modeli są na licencji Apache 2.0, a Paweł Durow napisał, że każdy może używać modelu za darmo we własnych projektach.

### Ile zajmuje model TinyASR?

Według README projektu modele mają około 30–38 MiB po spakowaniu i zajmują około 120 MiB pamięci RAM podczas działania. Model dla polskiego, czeskiego i słowackiego ma w tabeli README 30,3 MiB.

### Czy TinyASR robi gotowe napisy do filmów?

Nie. To biblioteka do zamiany mowy na tekst. Wynik ma interpunkcję, wielkie litery i znaczniki czasu słów, ale stylizowane napisy, emoji czy wypalenie napisów w filmie wymagają dodatkowego narzędzia.

### Kiedy TinyASR zmienił licencję na Apache 2.0?

29 grudnia 2026, w commicie „License update from GPL-v3 to Apache 2.0”. Tego samego dnia Paweł Durow ogłosił, że modelu można używać za darmo.
