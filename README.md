# Klipowo

Bilingual static site (Polish by default, English at `/en/`) about making short-form video with AI captions. It recommends [Submagic](https://www.submagic.co) through one affiliate link and one partner code. Klipowo is not Submagic and does not speak for them.

The build is a folder of HTML, CSS and a little JavaScript. Upload that folder by FTP. The server does not need Node, a database or a build step.

## Configure

Edit only [`site.config.mjs`](site.config.mjs):

| Value | Role |
| --- | --- |
| `SITE_URL` | Public origin for canonical URLs, Open Graph, `sitemap.xml` and `robots.txt`. No trailing slash. Placeholder: `https://klipowo.pl`. |
| `AFFILIATE_URL` | The Submagic affiliate link used by every button. Set to the real FirstPromoter link (`fp_sid=web`). |
| `PROMO_CODE` | Partner code. Empty = promo box and all code wording are hidden. |
| `CONTACT_EMAIL` | Address on the about and legal pages. |
| `PUBLISHER_NAME`, `PUBLISHER_ADDRESS` | Leave empty until you can publish a real name and address. The legal page says they are missing instead of inventing a company. |
| `CONTENT_UPDATED` | Date on the legal page (`YYYY-MM-DD`). |

Do not paste the affiliate URL anywhere else. A check script fails the build output if a Submagic link differs from `AFFILIATE_URL`.

## Requirements

- Node.js 20 or newer (22 works)
- npm

## Build

```bash
npm install
npm run build
```

- **Command:** `npm run build`
- **Output folder:** `dist/`

`npm run build` draws the social images, then Astro writes the static site into `dist/`. Useful extras:

```bash
npm run dev       # local preview with reload, http://localhost:4321
npm run preview   # serve the built dist/ folder
npm run check     # check links, hreflang, the affiliate URL and the disclosure
```

## Deploy (FTP, including home.pl)

1. Run `npm run build` on your computer.
2. Open the FTP client and turn on hidden files, or `.htaccess` will be skipped.
3. Upload the **contents** of `dist/` into the domain’s web root (on home.pl this is often `public_html`, or the folder tied to the domain). `index.html` must land in that root, not inside an extra `dist` directory.
4. Do not upload `node_modules/`, `src/` or the rest of the project. The host does not run Node.
5. In the host panel, point `klipowo.pl` at that folder and turn on HTTPS. The canonical host in `SITE_URL` is `https://klipowo.pl` without `www`. If you use `www`, change `SITE_URL` and rebuild.
6. Open `/`, `/en/`, a blog post and `/prawne/`. If the host returns 500, delete `.htaccess` and reload. Pages still resolve, because every URL is a directory with `index.html`.

`.htaccess` sets the directory index, compresses text, caches assets and serves `/404.html` for missing paths.

## Pages

| Polish | English |
| --- | --- |
| `/` | `/en/` |
| `/blog/` | `/en/blog/` |
| `/blog/napisy-ai-na-tiktoku/` | `/en/blog/ai-captions-for-tiktok/` |
| `/blog/5-hakow-na-pierwsze-3-sekundy/` | `/en/blog/5-hooks-for-the-first-3-seconds/` |
| `/blog/submagic-czy-capcut/` | `/en/blog/submagic-vs-capcut/` |
| `/o-nas/` | `/en/about/` |
| `/prawne/` | `/en/legal/` |

Also generated: `/sitemap.xml`, `/robots.txt`, `/404.html`.

Prices in the comparison post were read from Submagic’s public pages on 5 December 2026. When they change, edit that post. Don’t add testimonials, view counts or earnings figures.

---

## Po polsku

Statyczna, dwujęzyczna strona (polski pod `/`, angielski pod `/en/`) o shortach i napisach AI. Poleca Submagic jednym linkiem partnerskim i jednym kodem. Klipowo nie jest Submagic i nie występuje w ich imieniu.

Wynik buildu to katalog HTML, CSS i odrobiny JavaScriptu. Wgrywa się go przez FTP. Serwer nie potrzebuje Node, bazy ani budowania.

### Konfiguracja

Jedno miejsce: [`site.config.mjs`](site.config.mjs).

- `SITE_URL` — adres w linkach kanonicznych, Open Graph, mapie strony i robots. Bez ukośnika na końcu. Na razie `https://klipowo.pl`.
- `AFFILIATE_URL` — link partnerski Submagic. Na razie `https://www.submagic.co/` (replace with the real affiliate link).
- `PROMO_CODE` — kod w ramce. Na razie pusty (ramka ukryta).
- `CONTACT_EMAIL` — poczta na stronach O nas i Prawne.
- `PUBLISHER_NAME` i `PUBLISHER_ADDRESS` — zostaw puste, dopóki nie ma prawdziwych danych wydawcy. Strona prawna mówi wtedy, że danych brakuje, zamiast wymyślać firmę.
- `CONTENT_UPDATED` — data na stronie prawnej, format `RRRR-MM-DD`.

Nie wklejaj linku partnerskiego w innych plikach. Skrypt sprawdzający wywali wynik, jeśli odnośnik do Submagic różni się od `AFFILIATE_URL`.

### Budowanie

Potrzebny jest Node.js 20 albo nowszy.

```bash
npm install
npm run build
```

- **Polecenie:** `npm run build`
- **Katalog wynikowy:** `dist/`

`npm run dev` odpala podgląd na `http://localhost:4321`. `npm run check` sprawdza linki, hreflang, adres partnerski i zdanie o prowizji.

### Wgranie na home.pl (FTP)

1. Zbuduj stronę u siebie (`npm run build`).
2. W kliencie FTP włącz pliki ukryte, inaczej nie wejdzie `.htaccess`.
3. Wgraj **zawartość** katalogu `dist/` do katalogu domeny (zwykle `public_html` albo folder przypisany do domeny). `index.html` ma leżeć w tym katalogu, nie w podfolderze `dist`.
4. Nie wgrywaj `node_modules/` ani źródeł. Hosting nie uruchamia Node.
5. W panelu podepnij `klipowo.pl` i włącz HTTPS. Kanoniczny adres to `https://klipowo.pl` bez `www`. Jak zostajesz przy `www`, zmień `SITE_URL` i zbuduj jeszcze raz.
6. Wejdź na `/`, `/en/`, jeden tekst z bloga i `/prawne/`. Przy błędzie 500 usuń `.htaccess` i odśwież. Strony i tak działają: każdy adres to katalog z `index.html`.

Ceny w porównaniu Submagic i CapCut są odczytem z publicznych stron Submagic z 5 grudnia 2026. Jak się zmienią, popraw ten tekst. Nie dokładaj opinii, liczb wyświetleń ani obietnic zarobku.

## Lead magnet

Darmowy PDF bez zapisu: [`/50-hookow.pdf`](https://klipowo.pl/50-hookow.pdf) (PL) i [`/en/50-hooks.pdf`](https://klipowo.pl/en/50-hooks.pdf) (EN).
