import { Lang } from '../../i18n/lang';

export const STORES_T: Record<Lang, {
  title: string; intro: string; search: string; ph: string; towns: string; all: string; one: string; many: string; none: string;
  mapLabel: string; lake: string; back: string; overview: string; hours: string; call: string; directions: string; onMaps: string;
  view: string; list: string; map: string; mapHint: string; mapNote: string; openGoogle: string; area: string;
}> = {
  mk: {
    title: 'Нашите маркети', intro: '16 маркети во Струга, Охрид, Вевчани и околните села. Изберете маркет за адреса, телефон и насоки.',
    search: 'Пребарај по место, име или адреса', ph: 'пр. Охрид или Кеј', towns: 'Филтрирај по место', all: 'Сите', one: 'маркет', many: 'маркети', none: 'Нема маркет за',
    mapLabel: 'Мапа на маркетите', lake: 'Охридско Езеро', back: '‹ Сите места', overview: '7 места · 16 маркети',
    hours: 'Работно време: на Google Maps', call: 'Јави се во', directions: 'Насоки', onMaps: 'на Google Maps',
    view: 'Приказ', list: 'Листа', map: 'Мапа', mapHint: 'Допрете место, па маркет.', mapNote: 'Работното време е на Google Maps.',
    openGoogle: 'Отвори во Google Maps', area: 'Струга и околина'
  },
  sq: {
    title: 'Marketet tona', intro: '16 markete në Strugë, Ohër, Vevçan dhe fshatrat përreth. Zgjidhni një market për adresën, telefonin dhe udhëzimet.',
    search: 'Kërko sipas vendit, emrit ose adresës', ph: 'p.sh. Ohër ose Kej', towns: 'Filtro sipas vendit', all: 'Të gjitha', one: 'market', many: 'markete', none: 'Nuk ka market për',
    mapLabel: 'Harta e marketeve', lake: 'Liqeni i Ohrit', back: '‹ Të gjitha vendet', overview: '7 vende · 16 markete',
    hours: 'Orari: në Google Maps', call: 'Telefono', directions: 'Udhëzime', onMaps: 'në Google Maps',
    view: 'Pamja', list: 'Lista', map: 'Harta', mapHint: 'Prekni një vend, pastaj një market.', mapNote: 'Orari i punës është në Google Maps.',
    openGoogle: 'Hape në Google Maps', area: 'Struga dhe rrethina'
  },
  en: {
    title: 'Our stores', intro: '16 markets in Struga, Ohrid, Vevchani and the villages around. Choose a store for its address, phone and directions.',
    search: 'Search by town, name or address', ph: 'e.g. Ohrid or Kej', towns: 'Filter by town', all: 'All', one: 'store', many: 'stores', none: 'No store for',
    mapLabel: 'Map of the stores', lake: 'Lake Ohrid', back: '‹ All places', overview: '7 places · 16 stores',
    hours: 'Opening hours: on Google Maps', call: 'Call', directions: 'Directions', onMaps: 'on Google Maps',
    view: 'View', list: 'List', map: 'Map', mapHint: 'Tap a place, then a store.', mapNote: 'Opening hours are on Google Maps.',
    openGoogle: 'Open in Google Maps', area: 'Struga and around'
  }
};
