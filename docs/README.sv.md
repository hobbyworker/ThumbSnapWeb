<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Appsymbol"></p>

<h1 align="center">Hämta miniatyrbilder och bildrutor från YouTube på webben</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no API key" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20API%20key-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <b>Svenska</b> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

En webbkomponent som tar emot YouTube-länkar och hittar alla bilder som YouTube har för varje video –
miniatyrbilden i alla storlekar, bildrutor i videons eget bildformat och de bildrutor som YouTube väljer själv –
så att du kan ladda ned, kopiera, konvertera eller spara dem som ZIP. Allt sker i webbläsaren: ingen server,
ingen API-nyckel.

<p align="center"><img src="../.github/screenshot.jpg" width="720" alt="ThumbSnap med en inläst video: länkfältet, inställningarna för format och filnamn samt videons titel, kanal, etiketter, färger och knappar för nedladdning"></p>

| Bilder | Filer | Storlek | Vilka videor |
|---|---|---|---|
| Miniatyrbild | `maxresdefault` · `sddefault` · `hqdefault` · `mqdefault` · `default`, och `hq720` när `maxresdefault` saknas | från 1280×720 ned till 120×90 | alla videor; storlekarna i 4:3 har svarta kanter upptill och nedtill, och videor som laddats upp i låg upplösning saknar 1280×720 och 640×480 |
| Bildrutor i originalformat | `oar1`–`oar3` och `frame0` (den första bildrutan) | 1080×1920 för Shorts, annars upp till 1920×1080 | Shorts och äldre videor; nyare vanliga videor har bara `frame0` |
| Automatiska bildrutor | `1`–`3` i fem storlekar, störst `maxres1`–`maxres3` | från 1280×720 ned till 120×90 | alla videor utom livesändningar |
| WebP-versioner | miniatyrbildens storlekar, under `vi_webp` | som miniatyrbilden | kan bara visas och öppnas – YouTube skickar dem utan CORS |

YouTube talar inte om vilka av de här filerna som finns, så ThumbSnap frågar efter varje fil och läser svaret:
en fil som saknas kommer tillbaka som 404 med en grå platshållarbild på 120×90. För att skilja en uppladdad
miniatyrbild från en automatisk jämför ThumbSnap miniatyrbilden byte för byte med de automatiska bildrutorna, och
titel, kanal och om videon är stående hämtas från YouTubes oEmbed-slutpunkt. Det som har kommit fram när
YouTube undersöktes finns samlat i [docs/youtube-thumbnails.md](youtube-thumbnails.md).

Verktyget finns på 22 språk – engelska, koreanska, japanska, kinesiska (förenklad och traditionell), tyska,
spanska (Spanien och Latinamerika), franska, italienska, portugisiska (Portugal och Brasilien), nederländska,
svenska, polska, ryska, turkiska, arabiska, hindi, thailändska, indonesiska och vietnamesiska – och följer
språket på sidan där det ligger. På alla andra språk visas det på engelska. Ljust eller mörkt följer enhetens
inställning, eller sidans mörka läge när sidan skickar det vidare.

Källkoden i det här repot är MIT-licensierad. Namnet ThumbSnap och dess symbol ingår inte i källkoden. Symbolen
högst upp visas bara som exempel: den omfattas inte av MIT-licensen och finns inte med i det som byggs från det
här repot. ThumbSnap har ingen koppling till YouTube eller Google, och miniatyrbilderna tillhör sina skapare.

## Prova

ThumbSnap finns på [hobbyworker.me](https://hobbyworker.me/sv/services/thumbsnap/), på alla 22 språk.

## Krav

- En aktuell webbläsare: Chrome eller Edge 111 eller senare, Safari 16.4 eller senare, Firefox 113 eller senare.
- Åtkomst till `i.ytimg.com` (bilder) och `www.youtube.com` (oEmbed). Inget annat kontaktas.
- För att kopiera bilder och dela behöver sidan vara säker – HTTPS eller `localhost`.

## Bygga

```sh
npm install
npm run dev     # demosidan, med val av språk och tema
npm test        # enhetstester (Vitest)
npm run build   # dist/thumbsnap.js, dess källkarta och THIRD_PARTY_LICENSES.txt
```

Bygget och testerna är kontrollerade med Node.js 24.

`dist/thumbsnap.js` är en enda ES-modul som innehåller Lit och registrerar `<thumb-snap>` när den läses in.
Skicka med `THIRD_PARTY_LICENSES.txt`.

## Användning

1. Klistra in en eller flera YouTube-länkar eller video-ID:n. Länkar till watch, `youtu.be`, Shorts,
   livesändningar, inbäddningar och `music.youtube.com` fungerar, och en spellista ger videon från sitt omslag.
   En inklistrad länk läses in direkt; flera länkar skrivs en per rad, eller så drar du en länk till verktyget.
2. Miniatyrbilden visas i alla storlekar som YouTube har, var och en med sina faktiska mått och sin filstorlek,
   och den största är märkt **Bäst**.
   <p align="center"><img src="../.github/thumbnails.jpg" width="720" alt="Avsnittet Miniatyrbilder: fem storlekar från 1280×720 till 120×90, den största märkt Bäst, var och en med knappar för att ladda ned, kopiera, kopiera länk, dela och öppna"></p>
3. **Bildrutor i originalformat** är det som YouTube har sparat i videons egen form – för en Short tre stående
   bildrutor i 1080×1920 och dess första bildruta.
   <p align="center"><img src="../.github/shorts.jpg" width="720" alt="Bildrutor i originalformat från en Short: tre bildrutor i 1080×1920 och en första bildruta i 268×480"></p>
4. **Automatiska bildrutor** är de tre bildrutor som YouTube väljer själv; med siffrorna under varje bildruta
   växlar du mellan dess fem storlekar.
   <p align="center"><img src="../.github/frames.jpg" width="720" alt="Automatiska bildrutor 1 till 3 i 1280×720, med storleksknapparna 1280, 640, 480, 320 och 120"></p>
5. Varje bild kan laddas ned, kopieras som bild, få sin adress kopierad, delas där enheten kan dela filer, eller
   öppnas. **Ladda ned bästa bilden** och **Ladda ned alla (ZIP)** gäller hela videon; med flera videor lägger
   **Ladda ned alla videor (ZIP)** varje video i en egen mapp.
6. **Format** konverterar till PNG eller WebP (bara det som webbläsaren kan koda erbjuds), **Ta bort svarta
   kanter** beskär de svarta kanterna från bilder i 4:3, och **Filnamn** använder video-ID:t, eller titeln och
   ID:t.
7. **Inbäddningskod** ger Markdown och HTML för en klickbar miniatyrbild. Adressfältet behåller `?v=`, så att ett
   resultat kan delas, och de senaste videorna sparas i webbläsaren.
   <p align="center"><img src="../.github/embed.jpg" width="720" alt="Inbäddningskod: Markdown, HTML och bildens URL, var och en med knappen Kopiera"></p>

## Använda det på en sida

```html
<script type="module" src="thumbsnap.js"></script>
<thumb-snap></thumb-snap>
```

| Attribut | Standard | |
|---|---|---|
| `locale` | närmaste `lang`-attribut | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spanien) `es-419` (Latinamerika) `fr` `pt` (Portugal) `pt-br` (Brasilien) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; taggar som `zh-TW` eller `pt-BR` kopplas till rätt språk |
| `value` | | länkar eller ID:n som läses in vid start |
| `no-url-sync` | av | låter `?v=` och `?list=` i adressfältet vara |
| `no-history` | av | sparar inga senaste videor i `localStorage` |
| `max-videos` | `20` | det största antalet videor som läses in på en gång |

- Ljust eller mörkt kommer från CSS `color-scheme`, som standard enhetens inställning. Ska verktyget
  följa sidans mörka läge ger du elementet ett: `thumb-snap { color-scheme: inherit; }` tar sidans,
  eller `thumb-snap { color-scheme: dark; }` medan sidan är mörk. Webbläsare utan `light-dark()`
  (Chrome och Edge före 123, Firefox före 120, Safari före 17.5) visar de ljusa färgerna.
- Anpassade CSS-egenskaper: `--thumbsnap-accent`, `--thumbsnap-accent-hover`, `--thumbsnap-radius`,
  `--thumbsnap-font`.
- Varje åtgärd utlöser en `thumbsnap`-händelse som bubblar och är `composed`. Dess `detail` är
  `{ action, videoId?, variant?, format?, count? }`, och `action` är `resolve`, `download`,
  `download-zip`, `copy-image`, `copy-text`, `share` eller `error`.
- `load(text)` läser in länkar som om de hade skrivits in; `clear()` tömmer verktyget.

En underklass kan ordna verktyget själv. `render()` består av två delar – `renderTop()` (länkfältet och dess
inställningar) och `renderBottom()` (de senaste videorna, resultaten, aviseringen och bildvisaren) – och varje
del har med sig sina egna avstånd, så de kan sättas ihop igen med vad som helst före, mellan eller efter dem:

```js
import { ThumbSnapElement, defineThumbSnap, html } from './src/index.ts';

class MyThumbSnap extends ThumbSnapElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineThumbSnap('thumb-snap', MyThumbSnap);
```

`src/index.ts` registrerar ingenting, så underklassen kan ta namnet `thumb-snap`. En tom slot tar ingen plats,
och det som läggs i den får samma avstånd som resten av verktyget.

I den övre delen ritar `renderActions()` knapparna **Klistra in** och **Hämta miniatyrbilder**, så
att en underklass kan lägga en egen knapp bredvid dem:
`` html`${myButton}${super.renderActions()}` ``. De står bredvid varandra när de får plats och
annars under varandra.

Byggstenarna – `parseTarget`, `extractTargets`, `imageUrl`, `loadImage`, `fetchOEmbed`, `transformImage`,
`findContentRect`, `extractPalette`, `createZip` med flera – exporteras också och kan användas utan
gränssnittet.

## Struktur

```
src/
├── core/       länkar, CDN:ets filer, inläsning och kontroll, oEmbed, beskärning, konvertering och färger, ZIP, filnamn (inget gränssnitt)
├── i18n/       en (original), ko, ja, zh-hans, zh-hant, id, es, es-419, fr, pt, pt-br, vi, de, it, pl, ru, th, ar, nl, sv, tr, hi
├── ui/         elementet <thumb-snap> (Lit) – sidans språk, en videos tillstånd, mallar, stilar
├── index.ts    det publika API:et; registrerar ingenting
└── auto.ts     paketets startpunkt; registrerar <thumb-snap>
tests/          Vitest – länkar, filer, ZIP, beskärning, oEmbed, katalogerna, valet av bästa storlek
docs/           vad YouTube levererar, och de här README-filerna
index.html      demosidan
```

Varje katalog har samma nycklar och platshållare som `en.ts`; typkontrollen och testerna ser till det.

## Begränsningar

- YouTube dokumenterar inga av de här filerna. Vad som finns, och var, kan ändras.
- En uppladdad miniatyrbild skiljs från en automatisk genom att byte jämförs med `hq1`–`hq3`. En kreatör som
  har valt något av Studios andra förslag ser också ut att ha laddat upp en egen.
- WebP-filer från YouTube kan bara öppnas: utan CORS kan sidan inte spara eller konvertera dem. Att konvertera
  en JPEG till WebP ger samma resultat.
- Filer som kräver YouTubes signaturer – det stående omslaget till en Short, animerade förhandsvisningar,
  storyboards – och hela spellistor eller kanaler går inte att nå utan en server.
- Kontrollen av filer som inte finns lämnar 404-fel i webbläsarens konsol.
