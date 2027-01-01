---
title: "Wyciek Gemini 4: co ukradziono z Google i czy Twoje dane są bezpieczne?"
slug: wyciek-gemini-4
description: "Wyciek Gemini 4: co według Google i Alphabetu ukradziono 24–25 grudnia 2026, czego nie wiadomo i czy użytkownicy Gemini mają się czym martwić."
lang: pl
keyword: wyciek Gemini 4
date: 2026-12-31
updated: 2026-12-31
category: trend
motif: trend
cover: "Wyciek Gemini 4"
coverAlt: "Ilustracja: rosnące słupki jako schemat tematu, bez wykresu pomiaru i bez logotypów firm."
disclosure: "#reklama · linki partnerskie"
---

Google potwierdza, że napastnik skopiował kod z wersji dwóch modeli Gemini 4, ale według firmy nie ma oznak dostępu do danych klientów ani użytkowników. 29 grudnia 2026 Alphabet, spółka matka Google, zgłosiła ten incydent amerykańskiej komisji papierów wartościowych (SEC) jako „istotny incydent cyberbezpieczeństwa”. Tego samego dnia Google opisało sprawę na swoim blogu.

**W skrócie:** 24 i 25 grudnia 2026 napastnik włamał się do samodzielnego środowiska testowego w chmurze, w którym działały modele Gemini. Wykorzystał lukę związaną z danymi logowania pracownika i uzyskał „kopie kodu z wersji” dwóch powszechnie dostępnych modeli: Gemini 4 Hydrogen i Gemini 4 Carbon. Google pisze, że zablokowało dostęp napastnika i że nie ma oznak ingerencji w modele, udziału osoby z wewnątrz ani nieuprawnionego dostępu do danych klientów, użytkowników lub danych treningowych. Nie ma też wskazania, że napastnik dotarł do innych modeli, w tym niewydanych. Nie wiadomo natomiast dokładnie, jaki kod skopiowano ani kto to zrobił. Stan na 31.12.2026.

## Co się stało

Zgłoszenie Alphabetu w formularzu 8-K, złożone 29 grudnia 2026, opisuje zdarzenie w kilku zdaniach. W oryginale:

> „On December 24 and 25, 2026, Google LLC (“Google”), a subsidiary of Alphabet Inc. (Alphabet”), experienced a cyber intrusion into a standalone cloud testing environment hosting Gemini models. The attacker exploited a vulnerability involving an employee credential to obtain copies of code from versions of two widely available AI models - Gemini 4 Hydrogen and Gemini 4 Carbon.”

W tłumaczeniu: 24 i 25 grudnia 2026 Google LLC, spółka zależna Alphabet Inc., doświadczyła cyberwłamania do samodzielnego środowiska testowego w chmurze, w którym działały modele Gemini. Napastnik wykorzystał lukę związaną z danymi logowania pracownika, aby uzyskać kopie kodu z wersji dwóch powszechnie dostępnych modeli AI: Gemini 4 Hydrogen i Gemini 4 Carbon.

Ten sam opis, słowo w słowo w kluczowych zdaniach, Google opublikowało 29 grudnia 2026 na swoim blogu w tekście „Unauthorized exfiltration from a testing environment”, podpisanym przez Heather Adkins (wiceprezes ds. inżynierii bezpieczeństwa) i Chrisa Betza (dyrektor ds. bezpieczeństwa informacji Google Cloud).

Warto zwrócić uwagę na dwa sformułowania. Po pierwsze, chodzi o „samodzielne” środowisko testowe, a nie o systemy obsługujące użytkowników. Po drugie, Google pisze o „kopiach kodu z wersji” modeli, a nie o kradzieży samych modeli.

## Co mówi Google o danych i modelach

Dalej zgłoszenie 8-K i wpis na blogu Google mówią to samo:

> „Google’s security teams blocked the attacker’s access to the testing environment. There are no signs of model tampering, insider involvement, or unauthorized access to customer, user, or training data.”

W tłumaczeniu: zespoły bezpieczeństwa Google zablokowały dostęp napastnika do środowiska testowego. Nie ma oznak ingerencji w modele, udziału osoby z wewnątrz ani nieuprawnionego dostępu do danych klientów, użytkowników lub danych treningowych.

I dalej:

> „Google has seen no indication that the perpetrator accessed its other models – including its unreleased, next-generation offerings, and its products and operations continue to operate normally.”

W tłumaczeniu: Google nie widziało wskazania, że sprawca uzyskał dostęp do jego innych modeli, w tym do niewydanych modeli następnej generacji, a produkty i operacje firmy działają normalnie.

Google dodaje, że współpracuje z organami ścigania przy śledztwie i ustaleniu tożsamości napastnika. The Verge, powołując się na Financial Times i „osobę znającą sprawę”, napisał 30 grudnia 2026, że sprawą zajmuje się FBI. To doniesienie medialne, a nie informacja z oficjalnego zgłoszenia.

## Czego jeszcze nie wiadomo

W zgłoszeniu 8-K i na blogu Google, sprawdzonych 31.12.2026, nie ma:

- wyjaśnienia, czym dokładnie był skopiowany „kod”: wagami modelu, kodem obsługującym model czy narzędziami z otoczenia testowego,
- informacji, czy skopiowane wersje to te same wersje, które Google udostępnia klientom,
- tożsamości napastnika ani informacji, czy kod gdzieś wyciekł lub został opublikowany,
- szczegółów luki związanej z danymi logowania pracownika.

Dlatego część relacji jest ostrożna. Tom’s Hardware zauważa, że sformułowanie „kopie kodu” wydaje się wykluczać kradzież wag modelu, czyli liczb, które decydują o tym, jak model przetwarza dane. To jednak interpretacja redakcji, a nie stwierdzenie Google. SiliconANGLE pisze wprost, że Google nie sprecyzowało, jaki kod skopiowano. The Verge dodaje, że zakres tego, co zabrano, pozostaje niepotwierdzony.

Nie ma też zgodności co do dat premier modeli. Android Authority pisze, że Gemini 4 Carbon wyszedł w październiku, a Hydrogen w listopadzie 2026, a The Verge, że oba ukazały się w listopadzie 2026. Ten wpis nie rozstrzyga tej różnicy.

## Czy Twoje dane są bezpieczne

Według Google tak: firma pisze, że nie ma oznak nieuprawnionego dostępu do danych klientów, użytkowników ani danych treningowych, a jej produkty działają normalnie. Nie ma w źródłach informacji, że wyciekły rozmowy, pliki czy konta użytkowników Gemini.

To, czego nie wiemy, dotyczy kodu modeli, a nie danych użytkowników. Nawet gdyby skopiowany kod okazał się cenny dla konkurencji albo napastników, nie oznacza to automatycznie, że ktoś widział Twoje dane.

Kilka rozsądnych kroków, niezależnie od tej sprawy:

- Nie klikaj linków w mailach ani wiadomościach, które powołują się na „wyciek Gemini” i proszą o zalogowanie. Takie wiadomości mogą być próbą wyłudzenia danych.
- Loguj się do konta Google tylko przez oficjalną stronę lub aplikację.
- Jeśli chcesz, sprawdź w ustawieniach konta Google ostatnią aktywność i włącz weryfikację dwuetapową. To dobra praktyka przy każdym koncie, a nie reakcja wymagana przez ten incydent.

## Co to znaczy dla osób korzystających z narzędzi AI

Dla codziennej pracy z Gemini, ChatGPT czy narzędziami do wideo ta wiadomość nie zmienia sposobu obsługi aplikacji. Pokazuje natomiast, że kod modeli AI stał się celem ataków. Google samo pisze, że widziało wiele prób uzyskania dostępu do kodu modeli AI, jego destylacji albo wykradzenia, zarówno u siebie, jak i w innych firmach AI.

## Co czytać dalej

- [Co AI zrobi w 2027? 15 przewidywań szefa Microsoft AI](/blog/co-ai-zrobi-w-2027/)
- [OpenAI Skydive: co to jest i jak ChatGPT obsługuje komputer?](/blog/openai-skydive/)
- [Czy AI ze sobą rozmawia w nieznanym języku?](/blog/neuralese/)
- [Edytory wideo AI 2026](/blog/edytory-wideo-ai-2026/)
- [Blog Klipowo, dział Trendy AI](/blog/)

<p class="sources">Źródła (sprawdzone 31.12.2026): Alphabet Inc., Form 8-K, Item 1.05, złożony 29.12.2026, SEC: https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm; Google, Heather Adkins i Chris Betz, „Unauthorized exfiltration from a testing environment”, 29.12.2026: https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/; The Verge, Jess Weatherbed, „Google’s Gemini AI code breach is being investigated by the FBI”, 30.12.2026: https://www.theverge.com/tech/1063534/google-gemini-hydrogen-carbon-ai-code-theft-fbi; Tom’s Hardware, Chandraveer Mathur, „Hackers steal ’copies of code’ for Google’s Gemini 4 Hydrogen and Carbon models”, 30.12.2026: https://www.tomshardware.com/tech-industry/cyber-security/google-reports-that-hackers-got-their-hands-on-copies-of-code-related-to-its-latest-gemini-4-models-company-stops-short-of-saying-that-crucial-model-weights-were-stolen; SiliconANGLE, Maria Deutscher, „Hackers steal code of Google’s Carbon and Hydrogen models”, 29.12.2026: https://siliconangle.com/2026/12/29/hackers-steal-code-of-googles-carbon-and-hydrogen-models/; Android Authority, Akshay Gangwar, „Google says an attacker made off with Gemini 4 Hydrogen and Carbon code”, 30.12.2026: https://www.androidauthority.com/google-gemini-4-hydrogen-carbon-code-stolen-3750838/</p>

## FAQ

### Co ukradziono w wycieku Gemini 4?

Według Alphabetu i Google napastnik uzyskał „kopie kodu z wersji” dwóch modeli: Gemini 4 Hydrogen i Gemini 4 Carbon. Google nie sprecyzowało, jaki dokładnie był to kod, a zakres tego, co zabrano, pozostaje niepotwierdzony.

### Kiedy doszło do włamania do Google?

24 i 25 grudnia 2026, w samodzielnym środowisku testowym w chmurze, w którym działały modele Gemini. Alphabet zgłosił incydent do SEC 29 grudnia 2026.

### Czy wyciekły dane użytkowników Gemini?

Google pisze, że nie ma oznak nieuprawnionego dostępu do danych klientów, użytkowników ani danych treningowych. Nie ma też oznak ingerencji w modele.

### Czy napastnik zdobył niewydane modele Google?

Google pisze, że nie widziało wskazania, by sprawca uzyskał dostęp do jego innych modeli, w tym do niewydanych modeli następnej generacji.

### Jak napastnik dostał się do środowiska testowego?

Według Google wykorzystał lukę związaną z danymi logowania pracownika. Google nie podało szczegółów tej luki.

### Czy wiadomo, kto ukradł kod Gemini 4?

Nie. Google pisze, że współpracuje z organami ścigania, aby ustalić tożsamość napastnika. The Verge, powołując się na Financial Times, podał, że sprawą zajmuje się FBI.
