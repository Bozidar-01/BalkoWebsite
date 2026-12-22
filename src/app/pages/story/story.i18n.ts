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
      { id: '1990', year: '1990', title: 'Основање', text: 'Компанијата е основана во 1990 година од најстариот член на семејството Балкоски, првично како магацин за трговија на големо. Она што започна како мал потфат наскоро почна да расте, поттикнато од посветеноста и заложбата да донесеме разновидни и висококвалитетни производи до нашата заедница.' },
      { id: '1996', year: '1996', title: 'Првиот БАЛКО маркет', text: 'Во 1996 година ја проширивме дејноста со отворањето на првиот БАЛКО маркет. Овој чекор го означи почетокот на нашето малопродажно патување и ни овозможи директно да ги услужуваме купувачите со широк избор квалитетни производи. Нашиот супермаркет стана омилено место во заедницата, познат по пријатната атмосфера и одличната услуга.' },
      { id: '2006', year: '2006', title: 'Брендот BALKO', text: 'До 2006 година го развивме нашиот бренд BALKO. Овој клучен чекор ни овозможи да понудиме широк избор висококвалитетни производи под сопствен бренд. Со BALKO ја проширивме понудата и ја зајакнавме дистрибутивната мрежа, за нашите купувачи секогаш да добиваат најдобра вредност и квалитет. Воведувањето на брендот означи значаен чекор во растот на компанијата и во нашата посветеност кон извонредност.' },
      { id: 'today', year: 'Денес', title: '16 маркети, седум места', text: 'Струга, Охрид, Вевчани, Ложани, Враништа, Мороишта и Мислешево.' }
    ],
    todayCta: 'Најди маркет',
    mvv: [
      { title: 'Мисија', text: 'Да обезбедиме сигурна и достапна набавка за сите — со квалитетни производи, пријатна услуга и прифатливи цени.' },
      { title: 'Визија', text: 'Да бидеме прв избор за секојдневна набавка во нашиот регион — супермаркети што се препознаваат по квалитет, сигурност и услуга.' },
      { title: 'Вредности', text: 'Достапност, квалитет и грижа за секој купувач. Еднакво внимание и почит за секој што ќе влезе во БАЛКО Маркети.' }
    ],
    brandTitle: 'Повеќе за BALKO брендот', brandText: 'Производите BALKO, дистрибуција и извоз.'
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
      { id: '1990', year: '1990', title: 'Themelimi', text: 'Kompania u themelua në vitin 1990 nga anëtari më i vjetër i familjes Balkoski, fillimisht si depo për tregti me shumicë. Ajo që nisi si një sipërmarrje e vogël shpejt filloi të rritej, e nxitur nga përkushtimi dhe angazhimi për t’i sjellë komunitetit tonë produkte të larmishme dhe me cilësi të lartë.' },
      { id: '1996', year: '1996', title: 'Marketi i parë BALKO', text: 'Në vitin 1996 e zgjeruam veprimtarinë me hapjen e marketit të parë BALKO. Ky hap shënoi fillimin e rrugëtimit tonë në shitjen me pakicë dhe na mundësoi t’u shërbejmë drejtpërdrejt blerësve me një zgjedhje të gjerë produktesh cilësore. Supermarketi ynë u bë një vend i dashur për komunitetin, i njohur për atmosferën mikpritëse dhe shërbimin e shkëlqyer.' },
      { id: '2006', year: '2006', title: 'Marka BALKO', text: 'Deri në vitin 2006 e zhvilluam markën tonë BALKO. Ky hap vendimtar na mundësoi të ofrojmë një gamë të gjerë produktesh me cilësi të lartë nën markën tonë. Me BALKO e zgjeruam ofertën dhe e forcuam rrjetin e shpërndarjes, që blerësit tanë të marrin gjithmonë vlerën dhe cilësinë më të mirë. Lansimi i markës shënoi një hap të rëndësishëm në rritjen e kompanisë dhe në përkushtimin tonë ndaj përsosmërisë.' },
      { id: 'today', year: 'Sot', title: '16 markete, shtatë vende', text: 'Strugë, Ohër, Vevçan, Llozhan, Vranisht, Moroishtë dhe Misleshevë.' }
    ],
    todayCta: 'Gjej marketin',
    mvv: [
      { title: 'Misioni', text: 'Të sigurojmë furnizim të sigurt dhe të arritshëm për të gjithë — me produkte cilësore, shërbim të këndshëm dhe çmime të përballueshme.' },
      { title: 'Vizioni', text: 'Të jemi zgjedhja e parë për blerjet e përditshme në rajonin tonë — supermarkete që njihen për cilësi, siguri dhe shërbim.' },
      { title: 'Vlerat', text: 'Arritshmëri, cilësi dhe kujdes për çdo blerës. Vëmendje dhe respekt i barabartë për këdo që hyn në BALKO Marketi.' }
    ],
    brandTitle: 'Më shumë për markën BALKO', brandText: 'Produktet BALKO, shpërndarja dhe eksporti.'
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
      { id: '1990', year: '1990', title: 'Founded', text: 'The company was established in 1990 by the eldest member of the Balkoski family, initially operating as a wholesale warehouse. What started as a small venture soon began to grow, driven by dedication and a commitment to bring diverse, high-quality products to our community.' },
      { id: '1996', year: '1996', title: 'The first BALKO market', text: 'In 1996, we expanded our operations by opening the first BALKO market. This milestone marked the beginning of our retail journey, allowing us to serve our customers directly with a wide range of quality products. Our supermarket became a beloved spot in the community, known for its welcoming atmosphere and exceptional service.' },
      { id: '2006', year: '2006', title: 'The BALKO brand', text: 'By 2006, we had developed our own brand, BALKO. This pivotal step allowed us to introduce a diverse range of high-quality products under our own name. With BALKO, we expanded our product offering and strengthened our distribution network, ensuring that our customers receive the best value and quality. Introducing the brand marked a significant step in our company’s growth and in our commitment to excellence.' },
      { id: 'today', year: 'Today', title: '16 markets, seven places', text: 'Struga, Ohrid, Vevchani, Lozhani, Vranishta, Moroishta and Misleshevo.' }
    ],
    todayCta: 'Find a store',
    mvv: [
      { title: 'Mission', text: 'To provide reliable, affordable shopping for everyone — with quality products, friendly service and fair prices.' },
      { title: 'Vision', text: 'To be the first choice for everyday shopping in our region — supermarkets known for quality, reliability and service.' },
      { title: 'Values', text: 'Accessibility, quality and care for every customer. Equal attention and respect for everyone who walks into BALKO Marketi.' }
    ],
    brandTitle: 'More about the BALKO brand', brandText: 'BALKO products, distribution and export.'
  }
};
