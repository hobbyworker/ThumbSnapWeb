<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App-symbool"></p>

<h1 align="center">YouTube-thumbnails en -frames ophalen op het web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no API key" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20API%20key-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <b>Nederlands</b> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Een webcomponent die YouTube-links aanneemt en bij elke video alle afbeeldingen vindt die YouTube aanbiedt – de
thumbnail in al zijn afmetingen, frames in de eigen beeldverhouding van de video en de frames die YouTube zelf
kiest – om te downloaden, te kopiëren, om te zetten of als ZIP te bewaren. Alles gebeurt in de browser: geen
server, geen API-sleutel.

<p align="center"><img src="../.github/screenshot.jpg" width="720" alt="ThumbSnap met een geladen video: het linkveld, de opties voor formaat en bestandsnaam, en de titel, het kanaal, de labels, de kleuren en de downloadknoppen van de video"></p>

| Afbeeldingen | Bestanden | Afmetingen | Welke video's |
|---|---|---|---|
| Thumbnail | `maxresdefault` · `sddefault` · `hqdefault` · `mqdefault` · `default`, plus `hq720` als `maxresdefault` ontbreekt | van 1280×720 tot 120×90 | elke video; de 4:3-formaten hebben zwarte balken, en bij uploads in lage resolutie ontbreken 1280×720 en 640×480 |
| Frames in originele verhouding | `oar1`–`oar3`, en `frame0` (het eerste frame) | 1080×1920 bij Shorts, anders tot 1920×1080 | Shorts en oudere video's; recente gewone video's hebben alleen `frame0` |
| Automatische frames | `1`–`3` in vijf afmetingen, `maxres1`–`maxres3` de grootste | van 1280×720 tot 120×90 | elke video behalve livestreams |
| WebP-versies | de thumbnailafmetingen, onder `vi_webp` | als de thumbnail | alleen te bekijken en te openen – YouTube stuurt ze zonder CORS |

YouTube vertelt niet welke van deze bestanden bestaan, dus vraagt ThumbSnap elk bestand op en kijkt naar het
antwoord: een ontbrekend bestand komt terug als 404 met een grijze tijdelijke afbeelding van 120×90. Om een
geüploade thumbnail te onderscheiden van een automatisch gemaakte, vergelijkt ThumbSnap de thumbnail byte voor
byte met de automatische frames; de titel, het kanaal en of de video staand is, haalt het op bij het
oEmbed-endpoint van YouTube. Wat het onderzoek naar YouTube heeft opgeleverd, staat in
[docs/youtube-thumbnails.md](youtube-thumbnails.md).

De tool is er in 22 talen – Engels, Koreaans, Japans, Chinees (vereenvoudigd en traditioneel), Duits, Spaans
(Spanje en Latijns-Amerika), Frans, Italiaans, Portugees (Portugal en Brazilië), Nederlands, Zweeds, Pools,
Russisch, Turks, Arabisch, Hindi, Thai, Indonesisch en Vietnamees – en volgt de taal van de pagina waarin hij
staat. In alle andere talen verschijnt hij in het Engels. Licht of donker volgt de instelling van het apparaat,
of de donkere modus van de pagina als die hem doorgeeft.

De broncode in deze repository valt onder de MIT-licentie. De naam ThumbSnap en het bijbehorende symbool horen
niet bij deze broncode. Het symbool bovenaan staat er alleen ter illustratie: het valt niet onder de MIT-licentie
en zit niet in builds uit deze repository. ThumbSnap is niet verbonden aan YouTube of Google, en thumbnails zijn
van hun makers.

## Uitproberen

ThumbSnap draait op [hobbyworker.me](https://hobbyworker.me/nl/services/thumbsnap/), in alle 22 talen.

## Vereisten

- Een recente browser: Chrome of Edge 111 of nieuwer, Safari 16.4 of nieuwer, Firefox 113 of nieuwer.
- Toegang tot `i.ytimg.com` (afbeeldingen) en `www.youtube.com` (oEmbed). Er wordt geen andere server benaderd.
- Afbeeldingen kopiëren en delen kan alleen op een beveiligde pagina – HTTPS of `localhost`.

## Bouwen

```sh
npm install
npm run dev     # de demopagina, met schakelaars voor taal en thema
npm test        # unittests (Vitest)
npm run build   # dist/thumbsnap.js, de bijbehorende source map en THIRD_PARTY_LICENSES.txt
```

Bouwen en testen zijn gecontroleerd met Node.js 24.

`dist/thumbsnap.js` is één ES-module waarin Lit zit en die bij het laden `<thumb-snap>` registreert. Lever
`THIRD_PARTY_LICENSES.txt` erbij.

## Gebruik

1. Plak een of meer YouTube-links of video-ID's. Watch-, `youtu.be`-, Shorts-, live- en embedlinks werken
   allemaal, net als links van `music.youtube.com`, en een playlist geeft de video van de cover. Een geplakte
   link wordt meteen geladen; meerdere links zet je elk op een eigen regel, of je sleept een link op de tool.
2. De thumbnail verschijnt in elke afmeting die YouTube heeft, elk met de echte afmetingen en bestandsgrootte,
   en de grootste krijgt het label **Beste**.
   <p align="center"><img src="../.github/thumbnails.jpg" width="720" alt="Het onderdeel ‘Thumbnails’: vijf afmetingen van 1280×720 tot 120×90, de grootste met het label ‘Beste’, elk met knoppen om te downloaden, te kopiëren, de link te kopiëren, te delen en te openen"></p>
3. **Frames in originele verhouding** zijn wat YouTube in de eigen vorm van de video heeft vastgelegd – bij een
   Short drie staande frames van 1080×1920 en het eerste frame.
   <p align="center"><img src="../.github/shorts.jpg" width="720" alt="Frames in originele verhouding van een Short: drie frames van 1080×1920 en een eerste frame van 268×480"></p>
4. **Automatische frames** zijn de drie frames die YouTube zelf kiest; met de getallen eronder wissel je tussen
   de vijf afmetingen van elk frame.
   <p align="center"><img src="../.github/frames.jpg" width="720" alt="Automatische frames 1 tot en met 3 van 1280×720, met de afmetingsknoppen 1280, 640, 480, 320 en 120"></p>
5. Elke afbeelding kun je downloaden, als afbeelding kopiëren, het adres ervan kopiëren, delen (als het apparaat
   bestanden kan delen) of openen. **Download beste kwaliteit** en **Download alles (ZIP)** gelden voor de hele
   video; bij meerdere video's zet **Download alle video's (ZIP)** elke video in een eigen map.
6. **Formaat** zet om naar PNG of WebP (alleen wat de browser kan coderen wordt aangeboden),
   **Verwijder zwarte balken** snijdt de zwarte balken van 4:3-afbeeldingen weg, en **Bestandsnaam** gebruikt de
   video-ID, of de titel en de ID.
7. **Insluitcode** geeft Markdown en HTML voor een klikbare thumbnail. De adresbalk houdt `?v=` bij, zodat je een
   resultaat kunt delen, en onlangs bekeken video's blijven in de browser bewaard.
   <p align="center"><img src="../.github/embed.jpg" width="720" alt="Insluitcode: Markdown, HTML en de afbeeldings-URL, elk met een knop ‘Kopieer’"></p>

## Gebruiken in een pagina

```html
<script type="module" src="thumbsnap.js"></script>
<thumb-snap></thumb-snap>
```

| Attribuut | Standaard | |
|---|---|---|
| `locale` | het dichtstbijzijnde `lang`-attribuut | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spanje) `es-419` (Latijns-Amerika) `fr` `pt` (Portugal) `pt-br` (Brazilië) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tags zoals `zh-TW` of `pt-BR` worden aan de juiste taal gekoppeld |
| `value` | | links of ID's om bij de start te laden |
| `no-url-sync` | uit | laat `?v=` en `?list=` in de adresbalk ongemoeid |
| `no-history` | uit | bewaart geen onlangs bekeken video's in `localStorage` |
| `max-videos` | `20` | het maximale aantal video's dat in één keer wordt geladen |

- Licht of donker komt uit CSS `color-scheme`, standaard de instelling van het apparaat. Wil je dat de tool
  de donkere modus van de pagina volgt, geef het element dan een `color-scheme`:
  `thumb-snap { color-scheme: inherit; }` neemt die van de pagina over, of
  `thumb-snap { color-scheme: dark; }` zolang de pagina donker is. Browsers zonder `light-dark()`
  (Chrome en Edge vóór 123, Firefox vóór 120, Safari vóór 17.5) tonen de lichte kleuren.
- CSS custom properties: `--thumbsnap-accent`, `--thumbsnap-accent-hover`, `--thumbsnap-radius`,
  `--thumbsnap-font`.
- Elke actie vuurt een `thumbsnap`-event af dat opborrelt (bubbles) en `composed` is. De `detail` ervan is
  `{ action, videoId?, variant?, format?, count? }`, en `action` is `resolve`, `download`,
  `download-zip`, `copy-image`, `copy-text`, `share` of `error`.
- `load(text)` laadt links alsof ze waren ingetypt; `clear()` maakt de tool leeg.

Een subklasse kan de tool zelf indelen. `render()` bestaat uit twee delen – `renderTop()` (het linkveld met
zijn opties) en `renderBottom()` (onlangs bekeken video's, de resultaten, de melding en de afbeeldingsviewer) –
en elk deel brengt zijn eigen tussenruimte mee, zodat je ze opnieuw kunt samenstellen met wat je maar wilt
ervoor, ertussen of erna:

```js
import { ThumbSnapElement, defineThumbSnap, html } from './src/index.ts';

class MyThumbSnap extends ThumbSnapElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineThumbSnap('thumb-snap', MyThumbSnap);
```

`src/index.ts` registreert niets, dus de subklasse kan de naam `thumb-snap` gebruiken. Een lege slot neemt geen
ruimte in, en wat erin komt, krijgt dezelfde tussenruimte als de rest van de tool.

Binnen het bovenste deel tekent `renderActions()` de knoppen **Plak** en **Haal thumbnails op**,
zodat een subklasse er een eigen knop naast kan zetten:
`` html`${myButton}${super.renderActions()}` ``. Ze staan naast elkaar als ze passen, anders onder
elkaar.

Ook de bouwstenen – `parseTarget`, `extractTargets`, `imageUrl`, `loadImage`, `fetchOEmbed`, `transformImage`,
`findContentRect`, `extractPalette`, `createZip` en meer – worden geëxporteerd, zodat je ze zonder de interface
kunt gebruiken.

## Opbouw

```
src/
├── core/       links, de bestanden van het CDN, laden en controleren, oEmbed, bijsnijden, omzetten en kleuren, ZIP, bestandsnamen (zonder interface)
├── i18n/       en (brontekst), ko, ja, zh-hans, zh-hant, id, es, es-419, fr, pt, pt-br, vi, de, it, pl, ru, th, ar, nl, sv, tr, hi
├── ui/         het element <thumb-snap> (Lit) – de taal van de pagina, de toestand van één video, templates, stijlen
├── index.ts    de publieke API; registreert niets
└── auto.ts     het startpunt van de bundel; registreert <thumb-snap>
tests/          Vitest – links, bestanden, ZIP, bijsnijden, oEmbed, de catalogi, de keuze van de beste afmeting
docs/           wat YouTube aanbiedt, en deze README's
index.html      de demopagina
```

Elke catalogus heeft dezelfde sleutels en plaatshouders als `en.ts`; de typecontrole en de tests zorgen daarvoor.

## Beperkingen

- YouTube documenteert geen van deze bestanden. Wat er bestaat, en waar, kan veranderen.
- Een geüploade thumbnail wordt van een automatisch gemaakte onderscheiden door bytes te vergelijken met
  `hq1`–`hq3`. Een maker die in Studio een van de andere suggesties heeft gekozen, lijkt daardoor ook een upload.
- WebP-bestanden van YouTube kun je alleen openen: zonder CORS kan de pagina ze niet bewaren of omzetten. Een JPEG
  omzetten naar WebP geeft hetzelfde resultaat.
- Bestanden waarvoor de handtekeningen van YouTube nodig zijn – de staande cover van een Short, geanimeerde
  voorbeelden, storyboards – en complete playlists of kanalen zijn zonder server niet bereikbaar.
- Het controleren op bestanden die niet bestaan, laat 404-fouten achter in de console van de browser.
