import type { Messages } from '../types';

const tr: Messages = {
  inputLabel: 'YouTube bağlantısı veya video kimliği',
  inputPlaceholder: 'Bir YouTube bağlantısı yapıştırın: video, Shorts, canlı yayın veya oynatma listesi',
  inputHint: 'Her satıra bir tane olmak üzere birden çok bağlantıyı aynı anda ekleyebilirsiniz.',
  paste: 'Yapıştır',
  submit: 'Küçük resimleri getir',
  clearInput: 'Girişi temizle',
  recent: 'Son görüntülenenler',
  clearRecent: 'Geçmişi temizle',
  noTargets: 'YouTube bağlantısı veya video kimliği bulunamadı. Adresi kontrol edip tekrar deneyin.',
  tooMany: 'Yalnızca ilk {max} video gösteriliyor.',
  pasteBlocked: 'Tarayıcı panoya erişimi engelledi. Bunun yerine Ctrl+V veya ⌘V ile yapıştırın.',

  optFormat: 'Biçim',
  formatOriginal: 'Orijinal (JPG)',
  optCrop: 'Siyah şeritleri kaldır',
  optCropHint: '4:3 resimleri indirirken veya kopyalarken üstteki ve alttaki siyah şeritleri kırpar.',
  optFilename: 'Dosya adı',
  filenameId: 'Video kimliği',
  filenameTitle: 'Başlık + video kimliği',
  formatFallback: 'Bu tarayıcı {format} dosyası oluşturamadığı için PNG kullanıldı.',

  loading: 'Yükleniyor…',
  unavailable: 'Mevcut değil',
  metaUnavailable:
    'Video bilgileri alınamıyor (gizli, kaldırılmış veya kısıtlanmış), ancak küçük resimler hâlâ mevcut olabilir.',
  notFound: 'Küçük resim bulunamadı. Video gizli veya kaldırılmış olabilir ya da kimlik yanlış olabilir.',
  networkError: 'Ağ hatası. Bağlantınızı kontrol edip tekrar deneyin.',
  retry: 'Tekrar dene',
  playlistCover: '“{title}” oynatma listesi: kapaktaki video gösteriliyor.',
  playlistUnavailable:
    'Bu oynatma listesi okunamıyor. Gizli olabilir ya da “Daha sonra izle” gibi kişisel bir liste olabilir.',

  sectionThumbnails: 'Küçük resimler',
  sectionThumbnailsHint: 'Videonun küçük resmi, YouTube’un sunduğu tüm boyutlarda.',
  sectionOriginal: 'Orijinal oranlı kareler',
  sectionOriginalHint:
    'YouTube’un videonun kendi en boy oranında, siyah şerit olmadan yakaladığı kareler: Shorts için dikey, 1080p’ye kadar.',
  originalMissing:
    'Bu videonun orijinal oranlı 1–3. kareleri yok. YouTube bunları genellikle yalnızca Shorts ve eski videolar için saklar.',
  sectionFrames: 'Otomatik kareler',
  sectionFramesHint: 'YouTube’un videonun başından, ortasından ve sonundan kendiliğinden seçtiği üç kare.',
  sectionWebp: 'WebP sürümleri',
  sectionWebpHint:
    'YouTube’un sunduğu daha hafif WebP dosyaları. Kaydetmek için birini açın ya da herhangi bir resmi dönüştürmek için biçimi WebP yapın.',
  sectionEmbed: 'Yerleştirme kodu',
  sectionEmbedHint: 'Bloglar, README dosyaları ve forumlar için tıklanabilir bir küçük resim.',

  colors: 'Renkler',
  copyColor: '{color} rengini kopyala',

  sizeMaxres: 'En yüksek çözünürlük',
  size720: 'HD 720p',
  sizeSd: 'Standart',
  sizeHq: 'Yüksek',
  sizeMq: 'Orta',
  sizeDefault: 'Küçük',
  frameN: 'Kare {n}',
  firstFrame: 'İlk kare',
  imageSize: 'Boyut',

  best: 'En iyi',
  downloadBest: 'En iyisini indir',
  downloadZip: 'Tümünü indir (ZIP)',
  downloadEverything: 'Tüm videoları indir (ZIP)',
  zipping: 'ZIP hazırlanıyor…',
  download: 'İndir',
  copyImage: 'Resmi kopyala',
  copyImageUrl: 'Resim adresini kopyala',
  copyVideoLink: 'Video bağlantısını kopyala',
  openImage: 'Resmi aç',
  openVideo: 'YouTube’da izle',
  share: 'Paylaş',
  remove: 'Kaldır',
  showImages: 'Resimleri göster',
  hideImages: 'Resimleri gizle',
  copied: 'Kopyalandı',
  copyFailed: 'Kopyalanamadı. Tarayıcınız burada buna izin vermiyor olabilir.',
  downloadFailed: 'İndirme başarısız oldu. Lütfen tekrar deneyin.',
  close: 'Kapat',
  videoCount: 'Videolar: {n}',

  badgeShorts: 'Dikey (Shorts)',
  badgeCustom: 'Özel küçük resim',
  badgeAuto: 'Küçük resim: otomatik kare {n}',

  embedUrl: 'Resim adresi',
  copy: 'Kopyala',
};

export default tr;
