import type { Messages } from '../types';

const nl: Messages = {
  inputLabel: 'YouTube-link of video-ID',
  inputPlaceholder: 'Plak een YouTube-link: video, Shorts, livestream of playlist',
  inputHint: 'Je kunt meerdere links tegelijk toevoegen, één per regel.',
  paste: 'Plak',
  submit: 'Haal thumbnails op',
  clearInput: 'Wis invoer',
  recent: 'Onlangs bekeken',
  clearRecent: 'Wis geschiedenis',
  noTargets: 'Geen YouTube-link of video-ID gevonden. Controleer het adres en probeer het opnieuw.',
  tooMany: "Alleen de eerste {max} video's worden getoond.",
  pasteBlocked: 'De browser heeft de toegang tot het klembord geblokkeerd. Plak in plaats daarvan met Ctrl+V of ⌘V.',

  optFormat: 'Formaat',
  formatOriginal: 'Origineel (JPG)',
  optCrop: 'Verwijder zwarte balken',
  optCropHint: 'Snijdt de zwarte balken van 4:3-afbeeldingen weg als je ze downloadt of kopieert.',
  optFilename: 'Bestandsnaam',
  filenameId: 'Video-ID',
  filenameTitle: 'Titel + video-ID',
  formatFallback: 'Deze browser kan geen {format}-bestanden maken, daarom is PNG gebruikt.',

  loading: 'Laden…',
  unavailable: 'Niet beschikbaar',
  metaUnavailable:
    'De videogegevens zijn niet beschikbaar (privé, verwijderd of beperkt), maar de thumbnails kunnen nog bestaan.',
  notFound: 'Geen thumbnails gevonden. De video is misschien privé of verwijderd, of de ID klopt niet.',
  networkError: 'Netwerkfout. Controleer je verbinding en probeer het opnieuw.',
  retry: 'Probeer opnieuw',
  playlistCover: 'Playlist ‘{title}’: de video van de cover wordt getoond.',
  playlistUnavailable:
    'Deze playlist kan niet worden gelezen. Hij is misschien privé, of het is een persoonlijke lijst zoals ‘Later bekijken’.',

  sectionThumbnails: 'Thumbnails',
  sectionThumbnailsHint: 'De thumbnail van de video in alle afmetingen die YouTube aanbiedt.',
  sectionOriginal: 'Frames in originele verhouding',
  sectionOriginalHint:
    'Frames die YouTube in de oorspronkelijke beeldverhouding van de video heeft vastgelegd, zonder zwarte balken: staand bij Shorts, tot 1080p.',
  originalMissing:
    "Deze video heeft geen frames 1–3 in originele verhouding. YouTube bewaart ze meestal alleen voor Shorts en oudere video's.",
  sectionFrames: 'Automatische frames',
  sectionFramesHint: 'De drie frames die YouTube zelf kiest uit het begin, het midden en het einde van de video.',
  sectionWebp: 'WebP-versies',
  sectionWebpHint:
    'Lichtere WebP-bestanden van YouTube. Open er een om hem te bewaren, of kies WebP als formaat om elke afbeelding om te zetten.',
  sectionEmbed: 'Insluitcode',
  sectionEmbedHint: "Een klikbare thumbnail voor blogs, README's en forums.",

  colors: 'Kleuren',
  copyColor: 'Kopieer {color}',

  sizeMaxres: 'Maximale resolutie',
  size720: 'HD 720p',
  sizeSd: 'Standaard',
  sizeHq: 'Hoog',
  sizeMq: 'Gemiddeld',
  sizeDefault: 'Klein',
  frameN: 'Frame {n}',
  firstFrame: 'Eerste frame',
  imageSize: 'Afmeting',

  best: 'Beste',
  downloadBest: 'Download beste kwaliteit',
  downloadZip: 'Download alles (ZIP)',
  downloadEverything: "Download alle video's (ZIP)",
  zipping: 'ZIP wordt gemaakt…',
  download: 'Download',
  copyImage: 'Kopieer afbeelding',
  copyImageUrl: 'Kopieer afbeeldings-URL',
  copyVideoLink: 'Kopieer videolink',
  openImage: 'Open afbeelding',
  openVideo: 'Bekijk op YouTube',
  share: 'Deel',
  remove: 'Verwijder',
  showImages: 'Toon afbeeldingen',
  hideImages: 'Verberg afbeeldingen',
  copied: 'Gekopieerd',
  copyFailed: 'Kopiëren is niet gelukt. Je browser staat het hier misschien niet toe.',
  downloadFailed: 'Downloaden is mislukt. Probeer het opnieuw.',
  close: 'Sluit',
  videoCount: "Video's: {n}",

  badgeShorts: 'Staand (Shorts)',
  badgeCustom: 'Aangepaste thumbnail',
  badgeAuto: 'Automatisch frame {n} is de thumbnail',

  embedUrl: 'Afbeeldings-URL',
  copy: 'Kopieer',
};

export default nl;
