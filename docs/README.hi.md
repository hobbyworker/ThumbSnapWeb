<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="ऐप आइकॉन"></p>

<h1 align="center">वेब के लिए YouTube थंबनेल और फ़्रेम एक्सट्रैक्टर</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no API key" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20API%20key-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <b>हिन्दी</b> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

यह एक वेब कंपोनेंट है जो YouTube लिंक लेकर हर वीडियो के लिए वे सारी इमेज ढूँढ़ता है जो YouTube देता है — हर साइज़ में थंबनेल, वीडियो के अपने आस्पेक्ट रेशियो वाले फ़्रेम और वे फ़्रेम जो YouTube खुद चुनता है — ताकि आप उन्हें डाउनलोड कर सकें, कॉपी कर सकें, दूसरे फ़ॉर्मैट में बदल सकें या ZIP में सहेज सकें। यह पूरी तरह ब्राउज़र में चलता है: न सर्वर, न API की।

<p align="center"><img src="../.github/screenshot.jpg" width="720" alt="एक वीडियो लोड किए हुए ThumbSnap: लिंक का बॉक्स, फ़ॉर्मैट और फ़ाइल के नाम के विकल्प, और वीडियो का टाइटल, चैनल, बैज, रंग और डाउनलोड बटन"></p>

| इमेज | फ़ाइलें | साइज़ | कौन-से वीडियो |
|---|---|---|---|
| थंबनेल | `maxresdefault` · `sddefault` · `hqdefault` · `mqdefault` · `default`, और `maxresdefault` न हो तो `hq720` | 1280×720 से 120×90 तक | हर वीडियो; 4:3 वाले साइज़ में ऊपर-नीचे काली पट्टियाँ होती हैं, और कम रिज़ॉल्यूशन में अपलोड हुए वीडियो में 1280×720 और 640×480 नहीं होते |
| मूल अनुपात वाले फ़्रेम | `oar1`–`oar3`, और `frame0` (पहला फ़्रेम) | Shorts के लिए 1080×1920, बाकी के लिए 1920×1080 तक | Shorts और पुराने वीडियो; हाल के आम वीडियो में सिर्फ़ `frame0` होता है |
| अपने-आप बने फ़्रेम | `1`–`3` पाँच साइज़ में, सबसे बड़े `maxres1`–`maxres3` | 1280×720 से 120×90 तक | लाइव स्ट्रीम को छोड़कर हर वीडियो |
| WebP संस्करण | थंबनेल वाले साइज़, `vi_webp` के अंदर | थंबनेल जैसा | सिर्फ़ दिखाए और खोले जाते हैं — YouTube इन्हें CORS के बिना भेजता है |

YouTube यह नहीं बताता कि इनमें से कौन-सी फ़ाइलें मौजूद हैं, इसलिए ThumbSnap हर फ़ाइल माँगकर जवाब पढ़ता है: जो फ़ाइल नहीं होती, वह 404 के साथ 120×90 की एक धूसर प्लेसहोल्डर इमेज के रूप में लौटती है। अपलोड किया गया थंबनेल और अपने-आप बना थंबनेल अलग पहचानने के लिए ThumbSnap थंबनेल को अपने-आप बने फ़्रेम से बाइट-दर-बाइट मिलाता है, और टाइटल, चैनल और वीडियो वर्टिकल है या नहीं, यह YouTube के oEmbed एंडपॉइंट से लेता है। YouTube को जाँचकर जो पता चला, वह [docs/youtube-thumbnails.md](youtube-thumbnails.md) में लिखा है।

यह टूल 22 भाषाओं में उपलब्ध है — अंग्रेज़ी, कोरियाई, जापानी, चीनी (सरलीकृत और पारंपरिक), जर्मन, स्पेनिश (स्पेन और लैटिन अमेरिका), फ़्रेंच, इतालवी, पुर्तगाली (पुर्तगाल और ब्राज़ील), डच, स्वीडिश, पोलिश, रूसी, तुर्की, अरबी, हिन्दी, थाई, इंडोनेशियाई और वियतनामी — और जिस पेज पर लगा हो, उसकी भाषा अपनाता है। बाकी भाषाओं में यह अंग्रेज़ी में दिखता है। लाइट या डार्क रंग डिवाइस की सेटिंग के अनुसार होते हैं, या पेज अपनी सेटिंग आगे दे तो पेज के अनुसार।

इस रिपॉज़िटरी का सोर्स कोड MIT लाइसेंस के तहत है। ThumbSnap नाम और उसका आइकॉन इस सोर्स का हिस्सा नहीं हैं। सबसे ऊपर का आइकॉन सिर्फ़ दिखाने के लिए है: यह MIT लाइसेंस में शामिल नहीं है, और इस रिपॉज़िटरी से बने बिल्ड में नहीं आता। ThumbSnap का YouTube या Google से कोई संबंध नहीं है, और थंबनेल उनके क्रिएटर के हैं।

## आज़माकर देखें

ThumbSnap [hobbyworker.me](https://hobbyworker.me/hi/services/thumbsnap/) पर चलता है, सभी 22 भाषाओं में।

## ज़रूरतें

- नया ब्राउज़र: Chrome या Edge 111 या उसके बाद का, Safari 16.4 या उसके बाद का, Firefox 113 या उसके बाद का।
- `i.ytimg.com` (इमेज) और `www.youtube.com` (oEmbed) तक पहुँच। इनके अलावा किसी और से संपर्क नहीं किया जाता।
- इमेज कॉपी करने और शेयर करने के लिए पेज सुरक्षित होना चाहिए — HTTPS या `localhost`।

## बिल्ड करना

```sh
npm install
npm run dev     # डेमो पेज, भाषा और थीम बदलने के स्विच के साथ
npm test        # यूनिट टेस्ट (Vitest)
npm run build   # dist/thumbsnap.js, उसका सोर्स मैप और THIRD_PARTY_LICENSES.txt
```

बिल्ड और टेस्ट Node.js 24 पर जाँचे गए हैं।

`dist/thumbsnap.js` एक अकेला ES मॉड्यूल है जिसमें Lit शामिल है और जो लोड होते ही `<thumb-snap>` रजिस्टर करता है। इसके साथ `THIRD_PARTY_LICENSES.txt` भी दें।

## इस्तेमाल करना

1. एक या ज़्यादा YouTube लिंक या वीडियो आईडी पेस्ट करें। watch, `youtu.be`, Shorts, लाइव और एम्बेड लिंक, और `music.youtube.com` के लिंक भी चलते हैं; प्लेलिस्ट डालने पर उसके कवर वाला वीडियो आता है। पेस्ट किया गया लिंक तुरंत लोड होता है; कई लिंक हों तो हर लाइन में एक डालें, या लिंक को टूल पर खींचकर छोड़ दें।
2. थंबनेल हर उस साइज़ में आता है जो YouTube के पास है, हर एक के साथ उसका असली साइज़ और फ़ाइल साइज़, और सबसे बड़े पर **सबसे अच्छा** लिखा होता है।
   <p align="center"><img src="../.github/thumbnails.jpg" width="720" alt="थंबनेल वाला हिस्सा: 1280×720 से 120×90 तक पाँच साइज़, सबसे बड़े पर “सबसे अच्छा” लिखा है, और हर एक के साथ डाउनलोड, कॉपी, लिंक, शेयर और खोलने के बटन"></p>
3. **मूल अनुपात वाले फ़्रेम** वे हैं जो YouTube ने वीडियो के अपने आकार में कैप्चर किए — किसी Short के लिए 1080×1920 के तीन वर्टिकल फ़्रेम और उसका पहला फ़्रेम।
   <p align="center"><img src="../.github/shorts.jpg" width="720" alt="एक Short के मूल अनुपात वाले फ़्रेम: 1080×1920 के तीन फ़्रेम और 268×480 का पहला फ़्रेम"></p>
4. **अपने-आप बने फ़्रेम** वे तीन फ़्रेम हैं जो YouTube खुद चुनता है; हर फ़्रेम के नीचे दिए नंबरों से उसके पाँच साइज़ में से कोई भी चुना जा सकता है।
   <p align="center"><img src="../.github/frames.jpg" width="720" alt="1280×720 में अपने-आप बने फ़्रेम 1 से 3, साथ में 1280, 640, 480, 320 और 120 के साइज़ बटन"></p>
5. हर इमेज को डाउनलोड किया जा सकता है, इमेज के रूप में कॉपी किया जा सकता है, उसका पता कॉपी किया जा सकता है, जहाँ डिवाइस फ़ाइलें शेयर कर सके वहाँ शेयर किया जा सकता है, या खोला जा सकता है। **सबसे अच्छा डाउनलोड करें** और **सब डाउनलोड करें (ZIP)** पूरे वीडियो के लिए हैं; कई वीडियो हों तो **सभी वीडियो डाउनलोड करें (ZIP)** हर वीडियो को अलग फ़ोल्डर में रखता है।
6. **फ़ॉर्मैट** से PNG या WebP में बदला जा सकता है (सिर्फ़ वही दिखता है जिसे ब्राउज़र एनकोड कर सके), **काली पट्टियाँ हटाएँ** 4:3 इमेज से ऊपर-नीचे की काली पट्टियाँ काट देता है, और **फ़ाइल का नाम** में वीडियो आईडी या टाइटल और आईडी इस्तेमाल होते हैं।
7. **एम्बेड कोड** क्लिक करने लायक थंबनेल के लिए Markdown और HTML देता है। एड्रेस बार में `?v=` बना रहता है, इसलिए नतीजा शेयर किया जा सकता है, और हाल के वीडियो ब्राउज़र में ही रहते हैं।
   <p align="center"><img src="../.github/embed.jpg" width="720" alt="एम्बेड कोड: Markdown, HTML और इमेज URL, हर एक के साथ “कॉपी करें” बटन"></p>

## किसी पेज में लगाना

```html
<script type="module" src="thumbsnap.js"></script>
<thumb-snap></thumb-snap>
```

| एट्रिब्यूट | डिफ़ॉल्ट | |
|---|---|---|
| `locale` | सबसे नज़दीकी `lang` एट्रिब्यूट | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (स्पेन) `es-419` (लैटिन अमेरिका) `fr` `pt` (पुर्तगाल) `pt-br` (ब्राज़ील) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; `zh-TW` या `pt-BR` जैसे टैग सही भाषा से जोड़ दिए जाते हैं |
| `value` | | शुरू में लोड होने वाले लिंक या आईडी |
| `no-url-sync` | बंद | एड्रेस बार के `?v=` और `?list=` को नहीं छूता |
| `no-history` | बंद | हाल के वीडियो `localStorage` में नहीं रखता |
| `max-videos` | `20` | एक बार में ज़्यादा से ज़्यादा कितने वीडियो लोड हों |

- लाइट या डार्क CSS `color-scheme` से तय होता है, डिफ़ॉल्ट रूप से डिवाइस की सेटिंग से। पेज के डार्क मोड के अनुसार चलाना हो तो एलिमेंट को एक `color-scheme` दें: `thumb-snap { color-scheme: inherit; }` पेज वाला ले लेता है, या पेज डार्क होने तक `thumb-snap { color-scheme: dark; }`। जिन ब्राउज़र में `light-dark()` नहीं है (123 से पहले के Chrome और Edge, 120 से पहले का Firefox, 17.5 से पहले का Safari), उनमें लाइट रंग दिखते हैं।
- CSS कस्टम प्रॉपर्टी: `--thumbsnap-accent`, `--thumbsnap-accent-hover`, `--thumbsnap-radius`, `--thumbsnap-font`।
- हर ऐक्शन पर एक `thumbsnap` इवेंट चलता है, जो bubble होता है और composed है। उसका `detail` `{ action, videoId?, variant?, format?, count? }` है, और `action` इनमें से एक होता है: `resolve`, `download`, `download-zip`, `copy-image`, `copy-text`, `share` या `error`।
- `load(text)` लिंक को ऐसे लोड करता है जैसे उन्हें टाइप किया गया हो; `clear()` टूल को खाली कर देता है।

कोई सबक्लास टूल का लेआउट खुद तय कर सकती है। `render()` दो हिस्सों से बना है — `renderTop()` (लिंक का बॉक्स और उसके विकल्प) और `renderBottom()` (हाल के वीडियो, नतीजे, सूचना और इमेज व्यूअर) — और हर हिस्सा अपनी स्पेसिंग साथ लाता है, इसलिए इन्हें दोबारा जोड़ा जा सकता है, इनसे पहले, बीच में या बाद में कुछ भी रखकर:

```js
import { ThumbSnapElement, defineThumbSnap, html } from './src/index.ts';

class MyThumbSnap extends ThumbSnapElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineThumbSnap('thumb-snap', MyThumbSnap);
```

`src/index.ts` कुछ भी रजिस्टर नहीं करता, इसलिए सबक्लास `thumb-snap` नाम ले सकती है। खाली स्लॉट कोई जगह नहीं लेता, और उसमें जो भी रखा जाए, उसे टूल के बाकी हिस्सों जैसी स्पेसिंग मिलती है।

ऊपर वाले हिस्से में `renderActions()` **पेस्ट करें** और **थंबनेल पाएँ** बटन बनाता है, इसलिए सबक्लास उनके पास अपना बटन रख सकता है: `` html`${myButton}${super.renderActions()}` ``। जगह हो तो बटन एक कतार में रहते हैं, नहीं तो एक के नीचे एक।

इंटरफ़ेस के बिना इस्तेमाल के लिए इसके हिस्से — `parseTarget`, `extractTargets`, `imageUrl`, `loadImage`, `fetchOEmbed`, `transformImage`, `findContentRect`, `extractPalette`, `createZip` वगैरह — भी एक्सपोर्ट किए गए हैं।

## ढाँचा

```
src/
├── core/       लिंक, CDN की फ़ाइलें, लोड करना और जाँचना, oEmbed, क्रॉप करना, बदलना और रंग, ZIP, फ़ाइल के नाम (इंटरफ़ेस नहीं)
├── i18n/       en (मूल), ko, ja, zh-hans, zh-hant, id, es, es-419, fr, pt, pt-br, vi, de, it, pl, ru, th, ar, nl, sv, tr, hi
├── ui/         <thumb-snap> एलिमेंट (Lit) — पेज की भाषा, एक वीडियो की स्थिति, टेम्पलेट, स्टाइल
├── index.ts    पब्लिक API; कुछ भी रजिस्टर नहीं करता
└── auto.ts     बंडल का एंट्री पॉइंट; <thumb-snap> रजिस्टर करता है
tests/          Vitest — लिंक, फ़ाइलें, ZIP, क्रॉप करना, oEmbed, कैटलॉग, सबसे अच्छा साइज़ चुनना
docs/           YouTube क्या देता है, और ये README
index.html      डेमो पेज
```

हर कैटलॉग में `en.ts` जैसी ही कुंजियाँ और प्लेसहोल्डर होते हैं; टाइप चेकर और टेस्ट इसे पक्का करते हैं।

## सीमाएँ

- YouTube इनमें से किसी भी फ़ाइल का दस्तावेज़ नहीं देता। क्या मौजूद है और कहाँ, यह बदल सकता है।
- अपलोड किए गए थंबनेल को अपने-आप बने थंबनेल से अलग पहचानने के लिए `hq1`–`hq3` से बाइट मिलाए जाते हैं। अगर क्रिएटर ने Studio के दूसरे सुझावों में से कोई चुना हो, तो वह भी अपलोड जैसा दिखता है।
- YouTube की WebP फ़ाइलें सिर्फ़ खोली जा सकती हैं: CORS के बिना पेज उन्हें न सहेज सकता है, न बदल सकता है। JPEG को WebP में बदलने पर भी वही नतीजा मिलता है।
- जिन फ़ाइलों के लिए YouTube के सिग्नेचर चाहिए — किसी Short का वर्टिकल कवर, एनिमेटेड प्रीव्यू, स्टोरीबोर्ड — और पूरी प्लेलिस्ट या चैनल, ये सर्वर के बिना नहीं मिल सकते।
- जो फ़ाइलें मौजूद नहीं हैं, उन्हें जाँचने पर ब्राउज़र कंसोल में 404 दिखते हैं।
