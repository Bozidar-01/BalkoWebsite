import { Lang } from '../i18n/lang';

/**
 * The 16 BALKO markets. Source: owner's store spreadsheet + Google Business Profile export
 * and Google Maps links (Dec 2026). Balko Kompani 7 is permanently closed and left out.
 * TODO(owner): confirm Balko Kompani 6 phone (075 008 076 vs 075 408 076).
 */
export interface Store {
  name: string;      // Macedonian name, e.g. "Балкопром 1"
  town: string;      // Macedonian town name (key into TOWNS)
  address: string;   // Macedonian street address, may be empty
  phone: string;     // local format, may be empty
  lat: number;
  lng: number;
  gid: string | null; // Google Maps place id (ftid) when known
}

export const STORES: Store[] = [
  { name: "Балкопром 1", town: "Струга", address: "Ул. Пролетерски Бригади бб", phone: "075 408 071", lat: 41.1792906, lng: 20.6762032, gid: "0x62d266d0877f1c27:0x65c0688ba52a101c" },
  { name: "Балкопром 2", town: "Струга", address: "Ул. Моша Пијаде бр.24", phone: "075 408 069", lat: 41.1811907, lng: 20.6726952, gid: "0x1350e722779df907:0x9c4cf6bfeb6a27e2" },
  { name: "Балкопром 3", town: "Струга", address: "Ул. ЈНА бр.9", phone: "075 408 068", lat: 41.177712, lng: 20.6881076, gid: "0x1350e73b9c7ed8db:0xdba30cd79ef60c7" },
  { name: "Балкопром 4", town: "Струга", address: "Ул. Ристо Крле бб", phone: "075 408 056", lat: 41.181696, lng: 20.68172, gid: null },
  { name: "Балкопром 5", town: "Струга", address: "Ул. Вељко Влаховиќ бр.1", phone: "075 408 017", lat: 41.1739522, lng: 20.6683481, gid: "0x1350e71cefed0f6b:0x153d23682c930bb" },
  { name: "Балкопром 6", town: "Ложани", address: "", phone: "075 408 019", lat: 41.226824, lng: 20.6759433, gid: "0x1350e126dced6c59:0x768b714474587c00" },
  { name: "Балкопром 7", town: "Враништа", address: "", phone: "075 408 077", lat: 41.2106172, lng: 20.663375, gid: "0x1350e14877070907:0xb4489e36702a767e" },
  { name: "Балкопром 8", town: "Охрид", address: "Ул. Ристо Чадо бр.1", phone: "075 408 051", lat: 41.1220913, lng: 20.8224841, gid: "0x1350db6fad315a69:0x1beed84bb57c7ea8" },
  { name: "Балкопром 9", town: "Охрид", address: "Ул. Карпош Војвода бр.46", phone: "075 435 715", lat: 41.1129258, lng: 20.8166897, gid: "0x1350db331629615b:0x5edd8da28dab070e" },
  { name: "Балкопром 11", town: "Мороишта", address: "", phone: "075 408 067", lat: 41.2024838, lng: 20.7003946, gid: "0x1350e1dd6026185f:0x9b6a23da9a611d61" },
  { name: "Балко Компани 1", town: "Струга", address: "Ул. Кеј 8-ми Ноември бр.22", phone: "075 408 057", lat: 41.1814651, lng: 20.6789188, gid: "0x1350e78ab0c9b567:0x6458d20b45b087a9" },
  { name: "Балко Компани 2", town: "Мислешево", address: "Ул. Едвард Кардељ", phone: "075 408 058", lat: 41.1823021, lng: 20.7014004, gid: null },
  { name: "Балко Компани 3", town: "Струга", address: "Ул. Маршал Тито бб", phone: "075 408 061", lat: 41.17743, lng: 20.6752731, gid: "0x1350e7af0e5519ab:0xf5654b53fc07f944" },
  { name: "Балко Компани 4", town: "Струга", address: "Ул. 15-ти Корпус бр.38а", phone: "075 408 064", lat: 41.1753407, lng: 20.6761317, gid: "0x1350e71a017f195b:0x346026270d4cb1a" },
  { name: "Балко Компани 5", town: "Вевчани", address: "", phone: "075 408 074", lat: 41.2374586, lng: 20.5928577, gid: "0x1350e3ab2628bfe3:0xdfac64a2cf7fc7d6" },
  { name: "Балко Компани 6", town: "Вевчани", address: "", phone: "075 008 076", lat: 41.2411933, lng: 20.5953899, gid: "0x1350e32d4188e867:0xa834abd5fb874526" }
];

/** Town names per language. */
export const TOWNS: Record<string, Record<Lang, string>> = {
  'Струга': { mk: 'Струга', sq: 'Strugë', en: 'Struga' },
  'Охрид': { mk: 'Охрид', sq: 'Ohër', en: 'Ohrid' },
  'Вевчани': { mk: 'Вевчани', sq: 'Vevçan', en: 'Vevchani' },
  'Ложани': { mk: 'Ложани', sq: 'Llozhan', en: 'Lozhani' },
  'Враништа': { mk: 'Враништа', sq: 'Vranisht', en: 'Vranishta' },
  'Мороишта': { mk: 'Мороишта', sq: 'Moroishtë', en: 'Moroishta' },
  'Мислешево': { mk: 'Мислешево', sq: 'Misleshevë', en: 'Misleshevo' }
};

const LAT: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ѓ: 'gj', е: 'e', ж: 'zh', з: 'z', ѕ: 'dz', и: 'i', ј: 'j', к: 'k', л: 'l', љ: 'lj', м: 'm',
  н: 'n', њ: 'nj', о: 'o', п: 'p', р: 'r', с: 's', т: 't', ќ: 'kj', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'ch', џ: 'dzh', ш: 'sh'
};
/** Macedonian Cyrillic to Latin, for Albanian and English pages. */
export function latin(s: string): string {
  return s.replace(/[а-шА-Шѓѕјљњќџ]/gi, (ch) => {
    const lower = ch.toLowerCase();
    const out = LAT[lower] ?? ch;
    return ch === lower ? out : out.charAt(0).toUpperCase() + out.slice(1);
  });
}

export function storeName(s: Store, lang: Lang): string {
  return lang === 'mk' ? s.name : latin(s.name);
}
export function townName(town: string, lang: Lang): string {
  return TOWNS[town]?.[lang] ?? town;
}
export function storeAddress(s: Store, lang: Lang): string {
  if (!s.address) return '';
  if (lang === 'mk') return s.address;
  const a = latin(s.address).replace(/^Ul\. /, '').replace(/ br\./, ' ');
  return lang === 'sq' ? 'Rr. ' + a.replace(/ bb$/, ' p.n.') : a.replace(/ bb$/, '');
}
export function storeTel(s: Store): string {
  return s.phone ? 'tel:+389' + s.phone.replace(/\s/g, '').replace(/^0/, '') : '';
}
/** Opens the store's own Google listing when known, else the exact point. */
export function storeMapUrl(s: Store): string {
  return s.gid
    ? `https://www.google.com/maps/place/data=!4m2!3m1!1s${s.gid}`
    : `https://www.google.com/maps/search/?api=1&query=${s.lat},${s.lng}`;
}
export function storeDirectionsUrl(s: Store): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}`;
}
