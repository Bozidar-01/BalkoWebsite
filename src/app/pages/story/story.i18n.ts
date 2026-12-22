import { Lang } from '../../i18n/lang';

/**
 * Milestones. To add one (e.g. the Ohrid or Vevchani openings), add an entry with the same `id`
 * in all three languages, in date order, before "today". Photos: put the file in public/img/story/
 * and set `img` (e.g. 'img/story/1996.webp'); entries without a photo simply show text.
 */
export interface Milestone { id: string; year: string; title: string; text: string; img?: string }

export const STORY_T: Record<Lang, {
  title: string; intro: string[]; motto: string; timeline: string; milestones: Milestone[];
  todayCta: string; mvv: { title: string; text: string }[]; brandTitle: string; brandText: string;
}> = {
  mk: {
    title: 'Нашата приказна',
    intro: [
      'БАЛКО Маркети е семејна мрежа од 16 маркети и супермаркети што ги снабдува локалните заедници со широк избор на прехранбени производи и производи за домаќинството.',
      'Нѐ води нашето мото „Маркет за сите“: секој купувач добива исто внимание, почит и вредност — со фер цени и грижа за секое домаќинство.'
    ],
    motto: 'Маркет за сите',
    timeline: 'Од 1990 до денес',
    milestones: [
      { id: '1990', year: '1990', title: 'Основање', text: 'Компанијата ја основа најстариот член на семејството Балкоски, првично како магацин на големо. Она што започна како мал потфат наскоро почна да расте, поттикнато од посветеноста да донесеме разновидни и квалитетни производи до нашата заедница.' },
      { id: '1996', year: '1996', title: 'Првиот БАЛКО маркет', text: 'Со отворањето на првиот БАЛКО маркет започна нашето малопродажно патување. Маркетот стана омилено место во заедницата, познат по топлата атмосфера и услугата.' },
      { id: '2006', year: '2006', title: 'Брендот BALKO', text: 'Почнавме да нудиме производи под сопствено име, по најповолна цена за нашите купувачи.' },
      { id: 'today', year: 'Денес', title: '16 маркети, седум места', text: 'Струга, Охрид, Вевчани, Ложани, Враништа, Мороишта и Мислешево — и сѐ уште семејна компанија.' }
    ],
    todayCta: 'Најди маркет',
    mvv: [
      { title: 'Мисија', text: 'Да обезбедиме сигурна и достапна набавка за сите — со квалитетни производи, пријатна услуга и прифатливи цени.' },
      { title: 'Визија', text: 'Да бидеме прв избор за секојдневна набавка во нашиот регион — супермаркети што се препознаваат по квалитет, сигурност и услуга.' },
      { title: 'Вредности', text: 'Достапност, квалитет и грижа за секој купувач. Еднакво внимание и почит за секој што ќе влезе во БАЛКО.' }
    ],
    brandTitle: 'Брендот BALKO и дистрибуција', brandText: 'За производите BALKO, партнерства и соработка со добавувачи.'
  },
  sq: {
    title: 'Historia jonë',
    intro: [
      'BALKO Marketi është një rrjet familjar me 16 markete dhe supermarkete që furnizon komunitetet lokale me një zgjedhje të gjerë ushqimesh dhe produktesh për shtëpinë.',
      'Na udhëheq motoja jonë “Market për të gjithë”: çdo blerës merr të njëjtën vëmendje, respekt dhe vlerë — me çmime të drejta dhe kujdes për çdo shtëpi.'
    ],
    motto: 'Market për të gjithë',
    timeline: 'Nga 1990 deri sot',
    milestones: [
      { id: '1990', year: '1990', title: 'Themelimi', text: 'Kompaninë e themeloi anëtari më i vjetër i familjes Balkoski, fillimisht si depo me shumicë. Ajo që nisi si një sipërmarrje e vogël shpejt filloi të rritej, e nxitur nga përkushtimi për t’i sjellë komunitetit tonë produkte të larmishme dhe cilësore.' },
      { id: '1996', year: '1996', title: 'Marketi i parë BALKO', text: 'Me hapjen e marketit të parë BALKO nisi rrugëtimi ynë në shitjen me pakicë. Marketi u bë një vend i dashur për komunitetin, i njohur për atmosferën e ngrohtë dhe shërbimin.' },
      { id: '2006', year: '2006', title: 'Marka BALKO', text: 'Filluam të ofrojmë produkte me emrin tonë, me çmimin më të volitshëm për blerësit tanë.' },
      { id: 'today', year: 'Sot', title: '16 markete, shtatë vende', text: 'Strugë, Ohër, Vevçan, Llozhan, Vranisht, Moroishtë dhe Misleshevë — dhe ende kompani familjare.' }
    ],
    todayCta: 'Gjej marketin',
    mvv: [
      { title: 'Misioni', text: 'Të sigurojmë furnizim të sigurt dhe të arritshëm për të gjithë — me produkte cilësore, shërbim të këndshëm dhe çmime të përballueshme.' },
      { title: 'Vizioni', text: 'Të jemi zgjedhja e parë për blerjet e përditshme në rajonin tonë — supermarkete që njihen për cilësi, siguri dhe shërbim.' },
      { title: 'Vlerat', text: 'Arritshmëri, cilësi dhe kujdes për çdo blerës. Vëmendje dhe respekt i barabartë për këdo që hyn në BALKO.' }
    ],
    brandTitle: 'Marka BALKO dhe shpërndarja', brandText: 'Për produktet BALKO, partneritete dhe bashkëpunim me furnitorë.'
  },
  en: {
    title: 'Our story',
    intro: [
      'BALKO Marketi is a family network of 16 markets and supermarkets supplying local communities with a wide choice of groceries and household products.',
      'We are guided by our motto, “A market for everyone”: every customer gets the same attention, respect and value — with fair prices and care for every household.'
    ],
    motto: 'A market for everyone',
    timeline: 'From 1990 to today',
    milestones: [
      { id: '1990', year: '1990', title: 'Founded', text: 'The company was founded by the eldest member of the Balkoski family, first as a wholesale warehouse. What began as a small venture soon started to grow, driven by a commitment to bring varied, quality products to our community.' },
      { id: '1996', year: '1996', title: 'The first BALKO market', text: 'Opening the first BALKO market began our retail journey. It became a favourite place in the community, known for its warm atmosphere and service.' },
      { id: '2006', year: '2006', title: 'The BALKO brand', text: 'We started offering products under our own name, at the best price for our customers.' },
      { id: 'today', year: 'Today', title: '16 markets, seven places', text: 'Struga, Ohrid, Vevchani, Lozhani, Vranishta, Moroishta and Misleshevo — and still a family company.' }
    ],
    todayCta: 'Find a store',
    mvv: [
      { title: 'Mission', text: 'To provide reliable, affordable shopping for everyone — with quality products, friendly service and fair prices.' },
      { title: 'Vision', text: 'To be the first choice for everyday shopping in our region — supermarkets known for quality, reliability and service.' },
      { title: 'Values', text: 'Accessibility, quality and care for every customer. Equal attention and respect for everyone who walks into BALKO.' }
    ],
    brandTitle: 'The BALKO brand and distribution', brandText: 'For BALKO products, partnerships and working with suppliers.'
  }
};
