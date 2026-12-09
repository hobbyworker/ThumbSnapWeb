import type { Messages } from '../types';

const sv: Messages = {
  inputLabel: 'YouTube-länk eller video-ID',
  inputPlaceholder: 'Klistra in en YouTube-länk: video, Shorts, livesändning eller spellista',
  inputHint: 'Du kan lägga till flera länkar på en gång, en per rad.',
  paste: 'Klistra in',
  submit: 'Hämta miniatyrbilder',
  clearInput: 'Rensa fältet',
  recent: 'Senaste',
  clearRecent: 'Rensa historik',
  noTargets: 'Ingen YouTube-länk eller video-ID hittades. Kontrollera adressen och försök igen.',
  tooMany: 'Endast de första {max} videorna visas.',
  pasteBlocked: 'Webbläsaren blockerade åtkomsten till urklipp. Klistra in med Ctrl+V eller ⌘V i stället.',

  optFormat: 'Format',
  formatOriginal: 'Original (JPG)',
  optCrop: 'Ta bort svarta kanter',
  optCropHint: 'Beskär de svarta kanterna på 4:3-bilder när du laddar ned eller kopierar dem.',
  optFilename: 'Filnamn',
  filenameId: 'Video-ID',
  filenameTitle: 'Titel + video-ID',
  formatFallback: 'Den här webbläsaren kan inte skapa {format}-filer, så PNG användes i stället.',

  loading: 'Läser in…',
  unavailable: 'Finns inte',
  metaUnavailable:
    'Information om videon är inte tillgänglig (privat, borttagen eller begränsad), men miniatyrbilderna kan finnas kvar.',
  notFound: 'Inga miniatyrbilder hittades. Videon kan vara privat eller borttagen, eller så är ID:t fel.',
  networkError: 'Nätverksfel. Kontrollera anslutningen och försök igen.',
  retry: 'Försök igen',
  playlistCover: 'Spellistan ”{title}”: videon från omslaget visas.',
  playlistUnavailable:
    'Den här spellistan går inte att läsa. Den kan vara privat eller en personlig lista som ”Titta senare”.',

  sectionThumbnails: 'Miniatyrbilder',
  sectionThumbnailsHint: 'Videons miniatyrbild i alla storlekar som YouTube erbjuder.',
  sectionOriginal: 'Bildrutor i originalformat',
  sectionOriginalHint:
    'Bildrutor som YouTube har sparat i videons ursprungliga bildformat, utan svarta kanter: stående för Shorts, upp till 1080p.',
  originalMissing:
    'Den här videon har inga bildrutor 1–3 i originalformat. YouTube sparar dem oftast bara för Shorts och äldre videor.',
  sectionFrames: 'Automatiska bildrutor',
  sectionFramesHint: 'De tre bildrutor som YouTube själv väljer från början, mitten och slutet av videon.',
  sectionWebp: 'WebP-versioner',
  sectionWebpHint:
    'Mindre WebP-filer från YouTube. Öppna en för att spara den, eller välj formatet WebP för att konvertera vilken bild som helst.',
  sectionEmbed: 'Inbäddningskod',
  sectionEmbedHint: 'En klickbar miniatyrbild för bloggar, README-filer och forum.',

  colors: 'Färger',
  copyColor: 'Kopiera {color}',

  sizeMaxres: 'Högsta upplösning',
  size720: 'HD 720p',
  sizeSd: 'Standard',
  sizeHq: 'Hög',
  sizeMq: 'Medel',
  sizeDefault: 'Liten',
  frameN: 'Bildruta {n}',
  firstFrame: 'Första bildrutan',
  imageSize: 'Storlek',

  best: 'Bäst',
  downloadBest: 'Ladda ned bästa bilden',
  downloadZip: 'Ladda ned alla (ZIP)',
  downloadEverything: 'Ladda ned alla videor (ZIP)',
  zipping: 'Förbereder ZIP…',
  download: 'Ladda ned',
  copyImage: 'Kopiera bild',
  copyImageUrl: 'Kopiera bildens URL',
  copyVideoLink: 'Kopiera videolänk',
  openImage: 'Öppna bild',
  openVideo: 'Titta på YouTube',
  share: 'Dela',
  remove: 'Ta bort',
  showImages: 'Visa bilder',
  hideImages: 'Dölj bilder',
  copied: 'Kopierat',
  copyFailed: 'Det gick inte att kopiera. Webbläsaren tillåter det kanske inte här.',
  downloadFailed: 'Det gick inte att ladda ned. Försök igen.',
  close: 'Stäng',
  videoCount: 'Videor: {n}',

  badgeShorts: 'Stående (Shorts)',
  badgeCustom: 'Anpassad miniatyrbild',
  badgeAuto: 'Automatisk bildruta {n} är miniatyrbilden',

  embedUrl: 'Bildens URL',
  copy: 'Kopiera',
};

export default sv;
