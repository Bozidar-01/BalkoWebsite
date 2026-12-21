import { Lang } from '../../i18n/lang';

export interface HomeText {
  slides: { alt: string; title: string; text: string; cta: string }[];
  prev: string; next: string; slideN: string; pause: string; play: string; slidesLabel: string;
  offers: string; allFlyers: string; allShort: string;
  tiles: { a: string; b: string; note: string }[]; browse: string;
  quick: { stores: string; products: string; jobs: string; contact: string };
  follow: string; fbName: string;
  storesTitle: string; mapAll: string; searchLabel: string; searchPh: string; townsLabel: string; all: string;
  hoursNote: string; mapShort: string; storyShort: string; showAll: string; one: string; many: string; none: string; map: string; onMaps: string;
  storyTitle: string; storyAll: string; historyLabel: string;
  eras: { year: string; title: string; text: string }[];
  jobsTitle: string; jobsText: string; jobsCta: string;
}

export const HOME: Record<Lang, HomeText> = {
  mk: {
    slides: [
      { alt: 'Балко маркет на кејот во Струга навечер', title: 'Маркет за сите', text: '16 маркети во Струга, Охрид, Вевчани и околните села — секојдневна набавка блиску до дома.', cta: 'Најди маркет' },
      { alt: 'Фасада на Балко супермаркет', title: 'Секоја недела нови акции', text: 'Прелистајте ги неделната, супер и флаер понудата пред да тргнете на пазар.', cta: 'Прелистај го флаерот' },
      { alt: 'Полици со производи во Балко маркет', title: 'Сѐ на едно место', text: 'Производи за секое домаќинство, по најповолни цени.', cta: 'Листа на артикли' }
    ],
    prev: 'Претходен слајд', next: 'Следен слајд', slideN: 'Слајд', pause: 'Паузирај', play: 'Пушти', slidesLabel: 'Слајдови',
    offers: 'Акции оваа недела', allFlyers: 'Сите флаери ›', allShort: 'Сите ›',
    tiles: [
      { a: 'Неделна', b: 'понуда', note: 'Важи оваа недела' },
      { a: 'Супер', b: 'понуда', note: 'Издвоени производи' },
      { a: 'Флаер', b: 'понуда', note: 'Целиот флаер' }
    ],
    browse: 'Прелистај',
    quick: { stores: 'Маркети и работно време', products: 'Листа на артикли', jobs: 'Вработување', contact: 'Контакт' },
    follow: 'Следете нѐ', fbName: 'Балко Маркети',
    storesTitle: '16 маркети во вашата близина', mapAll: 'Мапа со сите маркети ›', mapShort: 'Мапа ›', storyShort: 'Приказна ›', showAll: 'Прикажи ги сите', searchLabel: 'Пребарај по место, име или адреса',
    searchPh: 'пр. Охрид или Кеј', townsLabel: 'Филтрирај по место', all: 'Сите',
    hoursNote: 'Работното време за секој маркет е на Google Maps, секогаш ажурно.',
    one: 'маркет', many: 'маркети', none: 'Нема маркет за', map: 'Мапа ›', onMaps: 'на Google Maps',
    storyTitle: 'Семејна компанија од 1990', storyAll: 'Целата приказна ›', historyLabel: 'Историја',
    eras: [
      { year: '1990', title: 'Основање', text: 'Компанијата ја основа најстариот член на семејството Балкоски, како магацин на големо. Мал почеток, поттикнат од желбата да донесеме разновидни и квалитетни производи до нашата заедница.' },
      { year: '1996', title: 'Првиот БАЛКО маркет', text: 'Со првиот маркет во Струга започна нашето малопродажно патување — место познато по топлата атмосфера и услугата.' },
      { year: '2006', title: 'Брендот BALKO', text: 'Почнавме да нудиме производи под сопствено име, по најповолна цена за нашите купувачи.' },
      { year: 'Денес', title: '16 маркети, седум места', text: 'Струга, Охрид, Вевчани, Ложани, Враништа, Мороишта и Мислешево — и сѐ уште семејна компанија.' }
    ],
    jobsTitle: 'Работи кај нас, блиску до дома', jobsText: 'Редовни месечни плати, платен годишен одмор и пријатна работна атмосфера.', jobsCta: 'Отворени позиции'
  },
  sq: {
    slides: [
      { alt: 'Marketi Balko në bregun e liqenit në Strugë natën', title: 'Market për të gjithë', text: '16 markete në Strugë, Ohër, Vevçan dhe fshatrat përreth — blerjet e përditshme pranë shtëpisë.', cta: 'Gjej marketin' },
      { alt: 'Fasada e supermarketit Balko', title: 'Çdo javë oferta të reja', text: 'Shfletoni ofertën javore, super ofertën dhe fletushkën para se të dilni për pazar.', cta: 'Shfleto fletushkën' },
      { alt: 'Rafte me produkte në marketin Balko', title: 'Gjithçka në një vend', text: 'Produkte për çdo shtëpi, me çmimet më të volitshme.', cta: 'Lista e artikujve' }
    ],
    prev: 'Sllajdi i mëparshëm', next: 'Sllajdi tjetër', slideN: 'Sllajdi', pause: 'Ndal', play: 'Luaj', slidesLabel: 'Sllajdet',
    offers: 'Ofertat e kësaj jave', allFlyers: 'Të gjitha fletushkat ›', allShort: 'Të gjitha ›',
    tiles: [
      { a: 'Oferta', b: 'javore', note: 'Vlen këtë javë' },
      { a: 'Super', b: 'oferta', note: 'Produkte të veçuara' },
      { a: 'Oferta e', b: 'fletushkës', note: 'E gjithë fletushka' }
    ],
    browse: 'Shfleto',
    quick: { stores: 'Marketet dhe orari', products: 'Lista e artikujve', jobs: 'Punësim', contact: 'Kontakt' },
    follow: 'Na ndiqni', fbName: 'Balko Marketi',
    storesTitle: '16 markete pranë jush', mapAll: 'Harta me të gjitha marketet ›', mapShort: 'Harta ›', storyShort: 'Historia ›', showAll: 'Shfaqi të gjitha', searchLabel: 'Kërko sipas vendit, emrit ose adresës',
    searchPh: 'p.sh. Ohër ose Kej', townsLabel: 'Filtro sipas vendit', all: 'Të gjitha',
    hoursNote: 'Orari i punës për çdo market gjendet në Google Maps, gjithmonë i përditësuar.',
    one: 'market', many: 'markete', none: 'Nuk ka market për', map: 'Harta ›', onMaps: 'në Google Maps',
    storyTitle: 'Kompani familjare që nga 1990', storyAll: 'E gjithë historia ›', historyLabel: 'Historia',
    eras: [
      { year: '1990', title: 'Themelimi', text: 'Kompaninë e themeloi anëtari më i vjetër i familjes Balkoski, si depo me shumicë. Një fillim i vogël, i nxitur nga dëshira për t’i sjellë komunitetit tonë produkte të larmishme dhe cilësore.' },
      { year: '1996', title: 'Marketi i parë BALKO', text: 'Me marketin e parë në Strugë filloi rrugëtimi ynë në shitjen me pakicë — një vend i njohur për atmosferën e ngrohtë dhe shërbimin.' },
      { year: '2006', title: 'Marka BALKO', text: 'Filluam të ofrojmë produkte me emrin tonë, me çmimin më të volitshëm për blerësit tanë.' },
      { year: 'Sot', title: '16 markete, shtatë vende', text: 'Strugë, Ohër, Vevçan, Llozhan, Vranisht, Moroishtë dhe Misleshevë — dhe ende kompani familjare.' }
    ],
    jobsTitle: 'Puno me ne, pranë shtëpisë', jobsText: 'Paga të rregullta mujore, pushim vjetor i paguar dhe atmosferë e këndshme pune.', jobsCta: 'Pozitat e hapura'
  },
  en: {
    slides: [
      { alt: 'Balko market on the Struga riverside at night', title: 'A market for everyone', text: '16 markets in Struga, Ohrid, Vevchani and the villages around — everyday shopping close to home.', cta: 'Find a store' },
      { alt: 'Front of a Balko supermarket', title: 'New offers every week', text: 'Browse the weekly offer, super offer and flyer before you go shopping.', cta: 'Browse the flyer' },
      { alt: 'Shelves of products in a Balko market', title: 'Everything in one place', text: 'Products for every household, at the best prices.', cta: 'Product list' }
    ],
    prev: 'Previous slide', next: 'Next slide', slideN: 'Slide', pause: 'Pause', play: 'Play', slidesLabel: 'Slides',
    offers: 'This week’s offers', allFlyers: 'All flyers ›', allShort: 'All ›',
    tiles: [
      { a: 'Weekly', b: 'offer', note: 'Valid this week' },
      { a: 'Super', b: 'offer', note: 'Featured products' },
      { a: 'Flyer', b: 'offer', note: 'The whole flyer' }
    ],
    browse: 'Browse',
    quick: { stores: 'Stores and opening hours', products: 'Product list', jobs: 'Careers', contact: 'Contact' },
    follow: 'Follow us', fbName: 'Balko Marketi',
    storesTitle: '16 markets near you', mapAll: 'Map of all stores ›', mapShort: 'Map ›', storyShort: 'Story ›', showAll: 'Show all', searchLabel: 'Search by town, name or address',
    searchPh: 'e.g. Ohrid or Kej', townsLabel: 'Filter by town', all: 'All',
    hoursNote: 'Opening hours for every store are on Google Maps, always up to date.',
    one: 'store', many: 'stores', none: 'No store for', map: 'Map ›', onMaps: 'on Google Maps',
    storyTitle: 'A family company since 1990', storyAll: 'The whole story ›', historyLabel: 'History',
    eras: [
      { year: '1990', title: 'Founded', text: 'The company was founded by the eldest member of the Balkoski family as a wholesale warehouse. A small start, driven by the wish to bring varied, quality products to our community.' },
      { year: '1996', title: 'The first BALKO market', text: 'Our first market in Struga began our retail journey — a place known for its warm atmosphere and service.' },
      { year: '2006', title: 'The BALKO brand', text: 'We started offering products under our own name, at the best price for our customers.' },
      { year: 'Today', title: '16 markets, seven places', text: 'Struga, Ohrid, Vevchani, Lozhani, Vranishta, Moroishta and Misleshevo — and still a family company.' }
    ],
    jobsTitle: 'Work with us, close to home', jobsText: 'Regular monthly pay, paid annual leave and a pleasant place to work.', jobsCta: 'Open positions'
  }
};
