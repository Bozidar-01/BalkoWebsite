import { Lang, PageKey } from './lang';

/** Interface text shared by every page. Albanian needs a native-speaker review before launch. */
export interface Dict {
  nav: Record<'flyers' | 'stores' | 'products' | 'story' | 'jobs' | 'contact', string>;
  bottom: Record<'stores' | 'flyers' | 'products' | 'jobs', string>;
  menu: string; close: string; skip: string; langLabel: string;
  footer: {
    tagline: string; address: string; contact: string; hours: string; pages: string; follow: string;
    partners: string; privacy: string; rights: string;
  };
  meta: Record<PageKey, { title: string; description: string }>;
}

export const DICT: Record<Lang, Dict> = {
  mk: {
    nav: { flyers: 'Флаери', stores: 'Маркети', products: 'Листа на артикли', story: 'Нашата приказна', jobs: 'Вработување', contact: 'Контакт' },
    bottom: { stores: 'Маркети', flyers: 'Флаери', products: 'Артикли', jobs: 'Работа' },
    menu: 'Мени', close: 'Затвори', skip: 'Прескокни до содржината', langLabel: 'Јазик',
    footer: {
      tagline: 'Маркет за сите · Market për të gjithë', address: 'Наум Наумовски Борче бр.3, 6330 Струга',
      contact: 'Контакт', hours: 'Пон–Саб, 08:00–15:00', pages: 'Страници', follow: 'Следете нѐ',
      partners: 'Повеќе за BALKO брендот', privacy: 'Приватност', rights: 'Балко Маркети'
    },
    meta: {
      home: { title: 'Балко Маркети — Маркет за сите', description: 'Семејна мрежа од 16 маркети во Струга, Охрид, Вевчани и околината. Неделни акции, локации и вработување.' },
      stores: { title: 'Маркети — Балко Маркети', description: 'Сите 16 маркети на мапа, со адреса, телефон и насоки.' },
      flyers: { title: 'Флаери и акции — Балко Маркети', description: 'Актуелните флаери и акции во Балко Маркети.' },
      story: { title: 'Нашата приказна — Балко Маркети', description: 'Од магацин на големо во 1990 до 16 маркети денес — семејната приказна на БАЛКО.' },
      jobs: { title: 'Вработување — Балко Маркети', description: 'Отворени позиции во Балко Маркети. Пријавете се онлајн со CV.' },
      contact: { title: 'Контакт — Балко Маркети', description: 'Централна канцеларија во Струга: телефон, е-пошта и насоки.' },
      privacy: { title: 'Политика за приватност — Балко Маркети', description: 'Како Балко Маркети ги обработува личните податоци.' }
    }
  },
  sq: {
    nav: { flyers: 'Fletushka', stores: 'Marketet', products: 'Lista e artikujve', story: 'Historia jonë', jobs: 'Punësim', contact: 'Kontakt' },
    bottom: { stores: 'Marketet', flyers: 'Fletushka', products: 'Artikujt', jobs: 'Punë' },
    menu: 'Menyja', close: 'Mbyll', skip: 'Kalo te përmbajtja', langLabel: 'Gjuha',
    footer: {
      tagline: 'Market për të gjithë · Маркет за сите', address: 'Naum Naumovski Borçe nr.3, 6330 Strugë',
      contact: 'Kontakt', hours: 'Hën–Sht, 08:00–15:00', pages: 'Faqet', follow: 'Na ndiqni',
      partners: 'Më shumë për markën BALKO', privacy: 'Privatësia', rights: 'Balko Marketi'
    },
    meta: {
      home: { title: 'Balko Marketi — Market për të gjithë', description: 'Rrjet familjar me 16 markete në Strugë, Ohër, Vevçan dhe rrethinë. Oferta javore, lokacione dhe punësim.' },
      stores: { title: 'Marketet — Balko Marketi', description: 'Të 16 marketet në hartë, me adresë, telefon dhe udhëzime.' },
      flyers: { title: 'Fletushka dhe oferta — Balko Marketi', description: 'Fletushkat dhe ofertat aktuale në Balko Marketi.' },
      story: { title: 'Historia jonë — Balko Marketi', description: 'Nga një depo me shumicë në vitin 1990 deri te 16 markete sot — historia familjare e BALKO.' },
      jobs: { title: 'Punësim — Balko Marketi', description: 'Pozita të hapura në Balko Marketi. Aplikoni online me CV.' },
      contact: { title: 'Kontakt — Balko Marketi', description: 'Zyra qendrore në Strugë: telefon, e-mail dhe udhëzime.' },
      privacy: { title: 'Politika e privatësisë — Balko Marketi', description: 'Si i përpunon Balko Marketi të dhënat personale.' }
    }
  },
  en: {
    nav: { flyers: 'Flyers', stores: 'Stores', products: 'Product list', story: 'Our story', jobs: 'Careers', contact: 'Contact' },
    bottom: { stores: 'Stores', flyers: 'Flyers', products: 'Products', jobs: 'Jobs' },
    menu: 'Menu', close: 'Close', skip: 'Skip to content', langLabel: 'Language',
    footer: {
      tagline: 'A market for everyone', address: 'Naum Naumovski Borche 3, 6330 Struga',
      contact: 'Contact', hours: 'Mon–Sat, 08:00–15:00', pages: 'Pages', follow: 'Follow us',
      partners: 'More about the BALKO brand', privacy: 'Privacy', rights: 'Balko Marketi'
    },
    meta: {
      home: { title: 'Balko Marketi — A market for everyone', description: 'A family network of 16 markets in Struga, Ohrid, Vevchani and the surrounding area. Weekly offers, locations and careers.' },
      stores: { title: 'Stores — Balko Marketi', description: 'All 16 stores on a map, with address, phone and directions.' },
      flyers: { title: 'Flyers and offers — Balko Marketi', description: 'The current flyers and offers at Balko Marketi.' },
      story: { title: 'Our story — Balko Marketi', description: 'From a wholesale warehouse in 1990 to 16 markets today — the BALKO family story.' },
      jobs: { title: 'Careers — Balko Marketi', description: 'Open positions at Balko Marketi. Apply online with your CV.' },
      contact: { title: 'Contact — Balko Marketi', description: 'Head office in Struga: phone, email and directions.' },
      privacy: { title: 'Privacy policy — Balko Marketi', description: 'How Balko Marketi processes personal data.' }
    }
  }
};
