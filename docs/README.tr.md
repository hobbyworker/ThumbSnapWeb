<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Uygulama simgesi"></p>

<h1 align="center">Web için YouTube küçük resim ve kare çıkarıcı</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no API key" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20API%20key-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <b>Türkçe</b> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

YouTube bağlantılarını alıp her video için YouTube’un sunduğu tüm resimleri bulan bir web bileşeni: her
boyuttaki küçük resim, videonun kendi en boy oranındaki kareler ve YouTube’un kendiliğinden seçtiği kareler.
Bunları indirebilir, kopyalayabilir, başka biçime dönüştürebilir ya da ZIP olarak kaydedebilirsiniz. Tamamen
tarayıcıda çalışır: sunucu da API anahtarı da gerekmez.

<p align="center"><img src="../.github/screenshot.jpg" width="720" alt="Bir video yüklenmiş ThumbSnap: bağlantı alanı, biçim ve dosya adı seçenekleri; videonun başlığı, kanalı, rozetleri, renkleri ve indirme düğmeleri"></p>

| Resimler | Dosyalar | Boyut | Hangi videolar |
|---|---|---|---|
| Küçük resim | `maxresdefault` · `sddefault` · `hqdefault` · `mqdefault` · `default`; `maxresdefault` yoksa bir de `hq720` | 1280×720’den 120×90’a kadar | her video; 4:3 boyutlarda üstte ve altta siyah şerit vardır, düşük çözünürlükte yüklenen videolarda 1280×720 ve 640×480 bulunmaz |
| Orijinal oranlı kareler | `oar1`–`oar3` ve `frame0` (ilk kare) | Shorts’ta 1080×1920, diğerlerinde en fazla 1920×1080 | Shorts ve eski videolar; yeni normal videolarda yalnızca `frame0` vardır |
| Otomatik kareler | beş boyutta `1`–`3`, en büyüğü `maxres1`–`maxres3` | 1280×720’den 120×90’a kadar | canlı yayınlar dışındaki her video |
| WebP sürümleri | `vi_webp` altında, küçük resimle aynı boyutlar | küçük resimdeki gibi | yalnızca gösterilir ve açılır; YouTube bunları CORS olmadan gönderir |

YouTube bu dosyalardan hangilerinin var olduğunu söylemez. Bu yüzden ThumbSnap her dosyayı tek tek ister ve gelen
yanıta bakar: olmayan bir dosya, gri bir 120×90 yer tutucu resimle birlikte 404 olarak döner. Yüklenmiş bir
küçük resmi otomatik oluşturulandan ayırmak için küçük resmi otomatik karelerle bayt bayt karşılaştırır; başlığı,
kanalı ve videonun dikey olup olmadığını YouTube’un oEmbed uç noktasından alır. YouTube’u yoklarken ortaya
çıkanlar [docs/youtube-thumbnails.md](youtube-thumbnails.md) dosyasında yazılı.

Araç 22 dilde kullanılabilir: İngilizce, Korece, Japonca, Çince (Basitleştirilmiş ve Geleneksel), Almanca,
İspanyolca (İspanya ve Latin Amerika), Fransızca, İtalyanca, Portekizce (Portekiz ve Brezilya), Felemenkçe,
İsveççe, Lehçe, Rusça, Türkçe, Arapça, Hintçe, Tayca, Endonezce ve Vietnamca. İçinde bulunduğu sayfanın dilini
izler; diğer dillerde İngilizce görünür. Açık ya da koyu görünüm cihazın ayarına uyar; sayfa kendi ayarını
aktarırsa sayfanın koyu moduna uyar.

Bu depodaki kaynak kod MIT lisanslıdır. ThumbSnap adı ve simgesi bu kaynak kodun parçası değildir. En üstteki
simge yalnızca tanıtım amacıyla gösterilir: MIT lisansının kapsamında değildir ve bu depodan yapılan derlemelere
dahil edilmez. ThumbSnap’in YouTube veya Google ile bir bağlantısı yoktur; küçük resimler, içerik üreticilerine
aittir.

## Deneyin

ThumbSnap, [hobbyworker.me](https://hobbyworker.me/tr/services/thumbsnap/) üzerinde 22 dilin tamamında çalışır.

## Gereksinimler

- Güncel bir tarayıcı: Chrome veya Edge 111 ve üzeri, Safari 16.4 ve üzeri, Firefox 113 ve üzeri.
- `i.ytimg.com` (resimler) ve `www.youtube.com` (oEmbed) adreslerine erişim. Başka hiçbir yere bağlanılmaz.
- Resim kopyalamak ve paylaşmak için sayfanın güvenli olması gerekir: HTTPS veya `localhost`.

## Derleme

```sh
npm install
npm run dev     # dil ve tema seçimli demo sayfası
npm test        # birim testleri (Vitest)
npm run build   # dist/thumbsnap.js, kaynak haritası ve THIRD_PARTY_LICENSES.txt
```

Derleme ve testler Node.js 24 ile denenmiştir.

`dist/thumbsnap.js`, Lit’i de içeren tek bir ES modülüdür ve yüklendiğinde `<thumb-snap>` öğesini kaydeder.
`THIRD_PARTY_LICENSES.txt` dosyasını da onunla birlikte dağıtın.

## Kullanım

1. Bir ya da birden çok YouTube bağlantısı veya video kimliği yapıştırın. İzleme, `youtu.be`, Shorts, canlı
   yayın ve yerleştirme bağlantılarının yanı sıra `music.youtube.com` bağlantıları da çalışır; bir oynatma
   listesi ise kapaktaki videoyu getirir. Yapıştırılan bağlantı hemen yüklenir; birden çok bağlantıyı her
   satıra bir tane gelecek şekilde yazın ya da bağlantıyı aracın üzerine sürükleyip bırakın.
2. Küçük resim, YouTube’da bulunan her boyutta gelir; her birinin gerçek boyutu ve dosya boyutu yazar, en büyüğü
   de **En iyi** olarak işaretlenir.
   <p align="center"><img src="../.github/thumbnails.jpg" width="720" alt="Küçük resimler bölümü: 1280×720’den 120×90’a beş boyut, en büyüğü En iyi olarak işaretli; her birinde indirme, kopyalama, bağlantı, paylaşma ve açma düğmeleri"></p>
3. **Orijinal oranlı kareler**, YouTube’un videonun kendi biçiminde yakaladığı karelerdir: bir Shorts videosu için
   1080×1920 boyutunda üç dikey kare ve videonun ilk karesi.
   <p align="center"><img src="../.github/shorts.jpg" width="720" alt="Bir Shorts videosunun orijinal oranlı kareleri: 1080×1920 boyutunda üç kare ve 268×480 boyutunda ilk kare"></p>
4. **Otomatik kareler**, YouTube’un kendiliğinden seçtiği üç karedir; her birinin altındaki sayılarla karenin beş
   boyutu arasında geçiş yapabilirsiniz.
   <p align="center"><img src="../.github/frames.jpg" width="720" alt="1280×720 boyutunda 1’den 3’e otomatik kareler ve 1280, 640, 480, 320, 120 boyut düğmeleri"></p>
5. Her resmi indirebilir, resim olarak kopyalayabilir, adresini kopyalayabilir, cihaz dosya paylaşabiliyorsa
   paylaşabilir ya da açabilirsiniz. **En iyisini indir** ve **Tümünü indir (ZIP)** videonun tamamı içindir;
   birden çok video varsa **Tüm videoları indir (ZIP)** her videoyu ayrı bir klasöre koyar.
6. **Biçim** resimleri PNG’ye veya WebP’ye dönüştürür (yalnızca tarayıcının kodlayabildiği biçimler sunulur),
   **Siyah şeritleri kaldır** 4:3 resimlerin üstündeki ve altındaki siyah şeritleri kırpar, **Dosya adı** ise
   video kimliğini ya da başlıkla birlikte kimliği kullanır.
7. **Yerleştirme kodu**, tıklanabilir bir küçük resim için Markdown ve HTML verir. Adres çubuğu `?v=` değerini
   tuttuğu için sonuçlar paylaşılabilir; son görüntülenen videolar da tarayıcıda kalır.
   <p align="center"><img src="../.github/embed.jpg" width="720" alt="Yerleştirme kodu: Markdown, HTML ve resim adresi, her birinde Kopyala düğmesi"></p>

## Bir sayfada kullanma

```html
<script type="module" src="thumbsnap.js"></script>
<thumb-snap></thumb-snap>
```

| Öznitelik | Varsayılan | |
|---|---|---|
| `locale` | en yakın `lang` özniteliği | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (İspanya) `es-419` (Latin Amerika) `fr` `pt` (Portekiz) `pt-br` (Brezilya) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; `zh-TW` veya `pt-BR` gibi etiketler uygun dile eşlenir |
| `value` | | başlangıçta yüklenecek bağlantılar veya kimlikler |
| `no-url-sync` | kapalı | adres çubuğundaki `?v=` ve `?list=` değerlerine dokunmaz |
| `no-history` | kapalı | son görüntülenen videoları `localStorage` içinde tutmaz |
| `max-videos` | `20` | bir seferde yüklenecek en fazla video sayısı |

- Açık ya da koyu görünüm CSS `color-scheme` değerinden gelir; varsayılan olarak cihazın ayarıdır. Sayfanın
  koyu moduna uyması için öğeye bir değer verin: `thumb-snap { color-scheme: inherit; }` sayfanınkini alır,
  sayfa koyuyken `thumb-snap { color-scheme: dark; }` de kullanılabilir. `light-dark()` desteklemeyen
  tarayıcılar (123’ten önceki Chrome ve Edge, 120’den önceki Firefox, 17.5’ten önceki Safari) açık renkleri
  gösterir.
- CSS özel özellikleri: `--thumbsnap-accent`, `--thumbsnap-accent-hover`, `--thumbsnap-radius`,
  `--thumbsnap-font`.
- Her işlem, kabarcıklanan (`bubbles`) ve `composed` bir `thumbsnap` olayı tetikler. Olayın `detail` değeri
  `{ action, videoId?, variant?, format?, count? }` şeklindedir; `action` ise `resolve`, `download`,
  `download-zip`, `copy-image`, `copy-text`, `share` veya `error` olur.
- `load(text)` bağlantıları elle yazılmış gibi yükler; `clear()` aracı boşaltır.

Bir alt sınıf aracın düzenini kendisi kurabilir. `render()` iki parçadan oluşur: `renderTop()` (bağlantı alanı
ve seçenekleri) ve `renderBottom()` (son görüntülenen videolar, sonuçlar, bildirim ve resim görüntüleyici). Her
parça kendi boşluğunu getirdiği için parçalar, önlerine, aralarına ya da arkalarına herhangi bir şey konarak
yeniden bir araya getirilebilir:

```js
import { ThumbSnapElement, defineThumbSnap, html } from './src/index.ts';

class MyThumbSnap extends ThumbSnapElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineThumbSnap('thumb-snap', MyThumbSnap);
```

`src/index.ts` hiçbir şeyi kaydetmez; bu sayede alt sınıf `thumb-snap` adını alabilir. Boş bir slot yer
kaplamaz; içine konan her şey de aracın geri kalanıyla aynı boşluklarla yerleşir.

Üst parçanın içinde `renderActions()`, **Yapıştır** ve **Küçük resimleri getir** düğmelerini çizer;
böylece bir alt sınıf yanlarına kendi düğmesini koyabilir:
`` html`${myButton}${super.renderActions()}` ``. Düğmeler sığarsa yan yana, sığmazsa alt alta durur.

Yapı taşları da (`parseTarget`, `extractTargets`, `imageUrl`, `loadImage`, `fetchOEmbed`, `transformImage`,
`findContentRect`, `extractPalette`, `createZip` ve diğerleri) dışa aktarılır; arayüz olmadan da
kullanılabilirler.

## Yapı

```
src/
├── core/       bağlantılar, CDN dosyaları, yükleme ve yoklama, oEmbed, kırpma, dönüştürme ve renkler, ZIP, dosya adları (arayüz yok)
├── i18n/       en (kaynak), ko, ja, zh-hans, zh-hant, id, es, es-419, fr, pt, pt-br, vi, de, it, pl, ru, th, ar, nl, sv, tr, hi
├── ui/         <thumb-snap> öğesi (Lit): sayfanın dili, tek bir videonun durumu, şablonlar, stiller
├── index.ts    genel API; hiçbir şeyi kaydetmez
└── auto.ts     paketin giriş noktası; <thumb-snap> öğesini kaydeder
tests/          Vitest: bağlantılar, dosyalar, ZIP, kırpma, oEmbed, kataloglar, en iyi boyutun seçimi
docs/           YouTube’un sunduğu dosyalar ve bu README dosyaları
index.html      demo sayfası
```

Her katalog, `en.ts` ile aynı anahtarlara ve yer tutuculara sahiptir; bunu tür denetleyicisi ve testler
sağlar.

## Sınırlamalar

- YouTube bu dosyaların hiçbirini belgelemez. Hangilerinin nerede bulunduğu değişebilir.
- Yüklenmiş bir küçük resim, `hq1`–`hq3` ile bayt bayt karşılaştırılarak otomatik oluşturulandan ayırt edilir.
  Studio’nun diğer önerilerinden birini seçen bir içerik üreticisinin küçük resmi de yüklenmiş gibi görünür.
- YouTube’un WebP dosyaları yalnızca açılabilir: CORS olmadığı için sayfa bunları kaydedemez ve dönüştüremez.
  Bir JPEG’i WebP’ye dönüştürmek aynı sonucu verir.
- YouTube imzası gerektiren dosyalara (bir Shorts videosunun dikey kapağı, animasyonlu önizlemeler, storyboard’lar)
  ve oynatma listelerinin ya da kanalların tamamına sunucu olmadan ulaşılamaz.
- Var olmayan dosyaların denetlenmesi, tarayıcı konsolunda 404 hataları bırakır.
