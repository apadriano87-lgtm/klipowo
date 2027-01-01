import type { Lang } from '../data/site';

export interface LegalLink {
  href: string;
  label: string;
}

export interface LegalSection {
  id: string;
  h2: string;
  paragraphs: string[];
  links?: LegalLink[];
  cta?: boolean;
}

const legal = {
  pl: {
    metaTitle: 'Prywatność i linki partnerskie — Klipowo',
    metaDescription:
      'Polityka prywatności Klipowo i informacja o linkach partnerskich do narzędzi AI. Strona statyczna, bez kont i bez analityki.',
    kicker: 'Prawne',
    h1: 'Prywatność i linki partnerskie',
    updatedLabel: 'Aktualizacja',
    disclaimer: 'To opis działania strony, nie porada prawna.',
    publisherMissing:
      'Imię i nazwisko albo firma oraz adres wydawcy nie są jeszcze wpisane. Przed publicznym startem uzupełnij PUBLISHER_NAME i PUBLISHER_ADDRESS w pliku site.config.mjs. Do tego czasu w sprawach strony pisz na adres kontaktowy.',
    publisherLead: 'Serwis działa pod nazwą Klipowo.',
    sections: [
      {
        id: 'scope',
        h2: 'Czego ta strona nie robi',
        paragraphs: [
          'Nie ma tu rejestracji, komentarzy ani płatności. Nie osadzamy analityki, pikseli reklamowych ani odtwarzaczy TikToka, YouTube albo Instagrama. Krótkie przykłady leżą jako pliki na tym serwerze. Nie ustawiamy własnych ciasteczek.',
          'Przy darmowej liście hooków jest pole e-mail. W tej wersji strony nie ma podłączonego adresu Brevo, więc przeglądarka nie wysyła wpisanego adresu, a PDF pobiera się bezpośrednio. Gdy w site.config.mjs pojawi się adres formularza Brevo, pole zacznie wysyłać e-mail do Brevo i ten opis trzeba zaktualizować przed publikacją tej zmiany.',
          'Nie zakładamy Ci konta w serwisach narzędzi AI, do których prowadzą linki partnerskie. Kliknięcie wynosi Cię na serwis danego dostawcy. Od tego momentu obowiązują jego zasady, w tym zasady dotyczące ciasteczek, nie nasze.',
        ],
      },
      {
        id: 'logs',
        h2: 'Logi hostingu',
        paragraphs: [
          'Pliki strony leżą na hostingu współdzielonym. Operator serwera może zapisywać techniczne logi żądań: adres IP, datę, żądany adres i identyfikator przeglądarki. Służy to utrzymaniu i bezpieczeństwu usługi, na zasadach jego regulaminu.',
          'Nie prowadzimy własnej bazy, do której kopiowalibyśmy te logi. Nie wiemy, jak długo trzyma je konkretny hosting. Jak będziesz chciał usunąć ślad po wizycie na naszej stronie, napisz na adres kontaktowy, a powiemy, co realnie jesteśmy w stanie zrobić, a co leży po stronie operatora serwera.',
        ],
      },
      {
        id: 'affiliate',
        h2: 'Linki partnerskie',
        paragraphs: [
          'Klipowo zawiera linki partnerskie do narzędzi AI: Submagic, quso.ai, Klap (klap.app) i Revid.ai. W kodzie strony mają atrybut rel="sponsored". Adres zawiera parametr polecenia, żeby dostawca narzędzia mógł rozpoznać wejście z Klipowo.',
          'Jeśli później kupisz u nich plan, możemy otrzymać prowizję. Nie podnosi to Twojej ceny. Za samo kliknięcie prowizji nie ma.',
          'Nie dostajemy Twojego hasła, treści filmów ani danych karty. Nie jesteśmy żadną z tych firm, nie reprezentujemy ich marek i nie jesteśmy ich sklepem.',
          'Opis funkcji opieramy na publicznych stronach dostawców narzędzi. Funkcje i ceny zmieniają się u nich. Zanim zapłacisz, przeczytaj aktualny cennik już na ich stronie.',
        ],
        cta: true,
      },
      {
        id: 'cookies',
        h2: 'Ciasteczka',
        paragraphs: [
          'Ta strona nie ustawia ciasteczek analitycznych ani reklamowych. Przeglądarka może pamiętać historię odwiedzin lokalnie. To nie jest nasz zbiór danych.',
          'Jeśli hosting albo przeglądarka dołoży własne, techniczne ciasteczko, nie używamy go do profilowania.',
        ],
      },
      {
        id: 'rights',
        h2: 'Twoje prawa',
        paragraphs: [
          'W zakresie, w jakim bylibyśmy administratorem danych z logów, przysługuje Ci dostęp, sprostowanie, usunięcie, ograniczenie, sprzeciw i skarga do Prezesa Urzędu Ochrony Danych Osobowych. Napisz na {{email}}.',
          'Żądania dotyczące konta, płatności albo filmów w Submagic kieruj do Submagic. Ich polityka prywatności jest na ich stronie, nie tutaj.',
        ],
        links: [{ href: 'https://uodo.gov.pl/', label: 'uodo.gov.pl' }],
      },
      {
        id: 'changes',
        h2: 'Zmiany',
        paragraphs: [
          'Datę aktualizacji trzymamy na górze tej strony. Pole e-mail przy hookach jest opisane wyżej i na dziś nic nie zbiera. Analityki i kont nie dodajemy bez zmiany tego tekstu.',
        ],
      },
    ] satisfies LegalSection[],
  },
  en: {
    metaTitle: 'Privacy and affiliate links — Klipowo',
    metaDescription:
      'Klipowo’s privacy notice and the affiliate disclosure for AI tool links. A static site, with no accounts and no analytics.',
    kicker: 'Legal',
    h1: 'Privacy and affiliate links',
    updatedLabel: 'Updated',
    disclaimer: 'This describes how the site works. It is not legal advice.',
    publisherMissing:
      'The publisher’s name and address are not filled in yet. Before the domain goes public, set PUBLISHER_NAME and PUBLISHER_ADDRESS in site.config.mjs. Until then, write to the contact address about the site.',
    publisherLead: 'The site is published under the name Klipowo.',
    sections: [
      {
        id: 'scope',
        h2: 'What this site does not do',
        paragraphs: [
          'There is no account signup, comment box or payment here. We don’t embed analytics, ad pixels, or TikTok, YouTube or Instagram players. Short examples are files on this server. We don’t set our own cookies.',
          'The free hooks list has an email field. This version of the site has no Brevo address connected, so the browser does not send what you type and the PDF downloads directly. If site.config.mjs later contains a Brevo form address, the field will post the email to Brevo and this notice has to be updated before that change is published.',
          'We don’t open accounts for you on the AI tools linked through affiliate links. A click takes you to the provider’s site. From that moment their rules apply, including their cookie policies, not ours.',
        ],
      },
      {
        id: 'logs',
        h2: 'Hosting logs',
        paragraphs: [
          'The files sit on shared hosting. The server operator may store technical request logs: IP address, date, requested URL and browser identifier. That is for keeping the service up and secure, under the host’s own terms.',
          'We don’t run a database that copies those logs. We don’t know how long a given host keeps them. If you want a visit to this site removed, write to the contact address and we’ll say what we can actually do, and what sits with the host.',
        ],
      },
      {
        id: 'affiliate',
        h2: 'Affiliate links',
        paragraphs: [
          'Klipowo contains affiliate links to AI tools: Submagic, quso.ai, Klap (klap.app) and Revid.ai. In the page markup they use rel="sponsored". The address includes a referral parameter so the tool’s provider can tell the visit came from Klipowo.',
          'If you later buy a plan from them, we may earn a commission. It does not raise your price. A click on its own pays us nothing.',
          'We never receive your password, your videos or your card details. We are not any of these companies, we don’t represent their brands and we are not their store.',
          'Feature descriptions follow the tool providers’ public pages. Features and prices change on their side. Read the current pricing on their site before you pay.',
        ],
        cta: true,
      },
      {
        id: 'cookies',
        h2: 'Cookies',
        paragraphs: [
          'This site does not set analytics or advertising cookies. Your browser may keep a local history of pages you opened. That history is not a database of ours.',
          'If the host or the browser adds a technical cookie of its own, we don’t use it to profile anyone.',
        ],
      },
      {
        id: 'rights',
        h2: 'Your rights',
        paragraphs: [
          'Where we would be the controller of data in those logs, you can ask for access, correction, deletion, restriction or objection, and you can complain to your data protection authority. Write to {{email}}.',
          'Requests about a Submagic account, a payment or a video belong with Submagic. Their privacy policy is on their site, not here.',
        ],
        links: [{ href: 'https://uodo.gov.pl/', label: 'uodo.gov.pl' }],
      },
      {
        id: 'changes',
        h2: 'Changes',
        paragraphs: [
          'The date at the top of this page is the last update. The email field next to the hooks list is described above and collects nothing today. We don’t add analytics or accounts without changing this text.',
        ],
      },
    ] satisfies LegalSection[],
  },
} as const;

export function legalCopy(lang: Lang) {
  return legal[lang];
}
