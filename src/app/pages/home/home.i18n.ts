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
      { alt: 'Балко маркет на кејот во Струга навечер', title: 'Маркет за сите', text: '16 маркети во Струга, Охрид, Вевчани и околните села.', cta: 'Најди маркет' },
      { alt: 'Фасада на Балко супермаркет', title: 'Секоја недела нови акции', text: 'Нови понуди, одлични попусти и најдобри цени на вашите омилени производи.', cta: 'Прелистај го флаерот' },
      { alt: 'Полици со производи во Балко маркет', title: 'Сѐ на едно место', text: 'Производи за секое домаќинство, по најповолни цени.', cta: 'Листа на артикли' }
    ],
    prev: 'Претходен слајд', next: 'Следен слајд', slideN: 'Слајд', pause: 'Паузирај', play: 'Пушти', slidesLabel: 'Слајдови',
    offers: 'Актуелни понуди', allFlyers: 'Сите флаери ›', allShort: 'Сите ›',
    tiles: [
      { a: 'Неделна', b: 'понуда', note: 'Важи оваа недела' },
      { a: 'Супер', b: 'понуда', note: 'Издвоени производи' },
      { a: 'Флаер', b: 'понуда', note: 'Целиот флаер' }
    ],
    browse: 'Прелистај',
    quick: { stores: 'Маркети и работно време', products: 'Листа на артикли', jobs: 'Вработување', contact: 'Контакт' },
    follow: 'Следете нѐ', fbName: 'Балко Маркети',
    storesTitle: '16 маркети во регионот', mapAll: 'Мапа со сите маркети ›', mapShort: 'Мапа ›', storyShort: 'Приказна ›', showAll: 'Прикажи ги сите', searchLabel: 'Пребарај по место, име или адреса',
    searchPh: 'пр. Охрид или Кеј', townsLabel: 'Филтрирај по место', all: 'Сите',
    hoursNote: 'Работното време за секој маркет е на Google Maps.',
    one: 'маркет', many: 'маркети', none: 'Нема маркет за', map: 'Мапа ›', onMaps: 'на Google Maps',
    storyTitle: 'Семејна компанија од 1990', storyAll: 'Целата приказна ›', historyLabel: 'Историја',
    eras: [
      { year: '1990', title: 'Основање', text: 'Компанијата е основана во 1990 година од најстариот член на семејството Балкоски, првично како магацин за трговија на големо. Она што започна како мал потфат наскоро почна да расте, поттикнато од посветеноста и заложбата да донесеме разновидни и висококвалитетни производи до нашата заедница.' },
      { year: '1996', title: 'Првиот БАЛКО маркет', text: 'Во 1996 година ја проширивме дејноста со отворањето на првиот БАЛКО маркет. Овој чекор го означи почетокот на нашето малопродажно патување и ни овозможи директно да ги услужуваме купувачите со широк избор квалитетни производи. Нашиот супермаркет стана омилено место во заедницата, познат по пријатната атмосфера и одличната услуга.' },
      { year: '2006', title: 'Брендот BALKO', text: 'До 2006 година го развивме нашиот бренд BALKO. Овој клучен чекор ни овозможи да понудиме широк избор висококвалитетни производи под сопствен бренд. Со BALKO ја проширивме понудата и ја зајакнавме дистрибутивната мрежа, за нашите купувачи секогаш да добиваат најдобра вредност и квалитет. Воведувањето на брендот означи значаен чекор во растот на компанијата и во нашата посветеност кон извонредност.' }
    ],
    jobsTitle: 'Работи кај нас, блиску до дома', jobsText: 'Редовни месечни плати, платен годишен одмор и пријатна работна атмосфера.', jobsCta: 'Отворени позиции'
  },
  sq: {
    slides: [
      { alt: 'Marketi Balko në bregun e liqenit në Strugë natën', title: 'Market për të gjithë', text: '16 markete në Strugë, Ohër, Vevçan dhe fshatrat përreth.', cta: 'Gjej marketin' },
      { alt: 'Fasada e supermarketit Balko', title: 'Çdo javë oferta të reja', text: 'Oferta të reja, zbritje të shkëlqyera dhe çmimet më të mira për produktet tuaja të preferuara.', cta: 'Shfleto fletushkën' },
      { alt: 'Rafte me produkte në marketin Balko', title: 'Gjithçka në një vend', text: 'Produkte për çdo shtëpi, me çmimet më të volitshme.', cta: 'Lista e artikujve' }
    ],
    prev: 'Sllajdi i mëparshëm', next: 'Sllajdi tjetër', slideN: 'Sllajdi', pause: 'Ndal', play: 'Luaj', slidesLabel: 'Sllajdet',
    offers: 'Ofertat aktuale', allFlyers: 'Të gjitha fletushkat ›', allShort: 'Të gjitha ›',
    tiles: [
      { a: 'Oferta', b: 'javore', note: 'Vlen këtë javë' },
      { a: 'Super', b: 'oferta', note: 'Produkte të veçuara' },
      { a: 'Oferta e', b: 'fletushkës', note: 'E gjithë fletushka' }
    ],
    browse: 'Shfleto',
    quick: { stores: 'Marketet dhe orari', products: 'Lista e artikujve', jobs: 'Punësim', contact: 'Kontakt' },
    follow: 'Na ndiqni', fbName: 'Balko Marketi',
    storesTitle: '16 markete në rajon', mapAll: 'Harta me të gjitha marketet ›', mapShort: 'Harta ›', storyShort: 'Historia ›', showAll: 'Shfaqi të gjitha', searchLabel: 'Kërko sipas vendit, emrit ose adresës',
    searchPh: 'p.sh. Ohër ose Kej', townsLabel: 'Filtro sipas vendit', all: 'Të gjitha',
    hoursNote: 'Orari i punës për çdo market gjendet në Google Maps.',
    one: 'market', many: 'markete', none: 'Nuk ka market për', map: 'Harta ›', onMaps: 'në Google Maps',
    storyTitle: 'Kompani familjare që nga 1990', storyAll: 'E gjithë historia ›', historyLabel: 'Historia',
    eras: [
      { year: '1990', title: 'Themelimi', text: 'Kompania u themelua në vitin 1990 nga anëtari më i vjetër i familjes Balkoski, fillimisht si depo për tregti me shumicë. Ajo që nisi si një sipërmarrje e vogël shpejt filloi të rritej, e nxitur nga përkushtimi dhe angazhimi për t’i sjellë komunitetit tonë produkte të larmishme dhe me cilësi të lartë.' },
      { year: '1996', title: 'Marketi i parë BALKO', text: 'Në vitin 1996 e zgjeruam veprimtarinë me hapjen e marketit të parë BALKO. Ky hap shënoi fillimin e rrugëtimit tonë në shitjen me pakicë dhe na mundësoi t’u shërbejmë drejtpërdrejt blerësve me një zgjedhje të gjerë produktesh cilësore. Supermarketi ynë u bë një vend i dashur për komunitetin, i njohur për atmosferën mikpritëse dhe shërbimin e shkëlqyer.' },
      { year: '2006', title: 'Marka BALKO', text: 'Deri në vitin 2006 e zhvilluam markën tonë BALKO. Ky hap vendimtar na mundësoi të ofrojmë një gamë të gjerë produktesh me cilësi të lartë nën markën tonë. Me BALKO e zgjeruam ofertën dhe e forcuam rrjetin e shpërndarjes, që blerësit tanë të marrin gjithmonë vlerën dhe cilësinë më të mirë. Lansimi i markës shënoi një hap të rëndësishëm në rritjen e kompanisë dhe në përkushtimin tonë ndaj përsosmërisë.' }
    ],
    jobsTitle: 'Puno me ne, pranë shtëpisë', jobsText: 'Paga të rregullta mujore, pushim vjetor i paguar dhe atmosferë e këndshme pune.', jobsCta: 'Pozitat e hapura'
  },
  en: {
    slides: [
      { alt: 'Balko market on the Struga riverside at night', title: 'A market for everyone', text: '16 markets in Struga, Ohrid, Vevchani and the villages around.', cta: 'Find a store' },
      { alt: 'Front of a Balko supermarket', title: 'New offers every week', text: 'New offers, great discounts and the best prices on your favourite products.', cta: 'Browse the flyer' },
      { alt: 'Shelves of products in a Balko market', title: 'Everything in one place', text: 'Products for every household, at the best prices.', cta: 'Product list' }
    ],
    prev: 'Previous slide', next: 'Next slide', slideN: 'Slide', pause: 'Pause', play: 'Play', slidesLabel: 'Slides',
    offers: 'Current offers', allFlyers: 'All flyers ›', allShort: 'All ›',
    tiles: [
      { a: 'Weekly', b: 'offer', note: 'Valid this week' },
      { a: 'Super', b: 'offer', note: 'Featured products' },
      { a: 'Flyer', b: 'offer', note: 'The whole flyer' }
    ],
    browse: 'Browse',
    quick: { stores: 'Stores and opening hours', products: 'Product list', jobs: 'Careers', contact: 'Contact' },
    follow: 'Follow us', fbName: 'Balko Marketi',
    storesTitle: '16 markets in the region', mapAll: 'Map of all stores ›', mapShort: 'Map ›', storyShort: 'Story ›', showAll: 'Show all', searchLabel: 'Search by town, name or address',
    searchPh: 'e.g. Ohrid or Kej', townsLabel: 'Filter by town', all: 'All',
    hoursNote: 'Opening hours for every store are on Google Maps.',
    one: 'store', many: 'stores', none: 'No store for', map: 'Map ›', onMaps: 'on Google Maps',
    storyTitle: 'A family company since 1990', storyAll: 'The whole story ›', historyLabel: 'History',
    eras: [
      { year: '1990', title: 'Founded', text: 'The company was established in 1990 by the eldest member of the Balkoski family, initially operating as a wholesale warehouse. What started as a small venture soon began to grow, driven by dedication and a commitment to bring diverse, high-quality products to our community.' },
      { year: '1996', title: 'The first BALKO market', text: 'In 1996, we expanded our operations by opening the first BALKO market. This milestone marked the beginning of our retail journey, allowing us to serve our customers directly with a wide range of quality products. Our supermarket became a beloved spot in the community, known for its welcoming atmosphere and exceptional service.' },
      { year: '2006', title: 'The BALKO brand', text: 'By 2006, we had developed our own brand, BALKO. This pivotal step allowed us to introduce a diverse range of high-quality products under our own name. With BALKO, we expanded our product offering and strengthened our distribution network, ensuring that our customers receive the best value and quality. Introducing the brand marked a significant step in our company’s growth and in our commitment to excellence.' }
    ],
    jobsTitle: 'Work with us, close to home', jobsText: 'Regular monthly pay, paid annual leave and a pleasant place to work.', jobsCta: 'Open positions'
  }
};
