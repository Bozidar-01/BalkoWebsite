import { Lang } from '../../i18n/lang';
import { FlyerKey } from '../../data/flyers.service';

export const FLYERS_T: Record<Lang, {
  title: string; intro: string; list: string; pagesList: string;
  names: Record<FlyerKey, [string, string]>; notes: Record<FlyerKey, string>;
  page: string; of: string; pages1: string; pagesN: string; prev: string; next: string; open: string; updated: string;
  soon: string; soonText: string; disclaimer: string; loading: string; error: string; retry: string; swipe: string;
}> = {
  mk: {
    title: 'Флаери и акции', intro: 'Изберете флаер и прелистајте го страна по страна. Акциите важат во сите БАЛКО маркети.', list: 'Флаери', pagesList: 'Страни',
    names: { nedelna: ['Неделна', 'понуда'], super: ['Супер', 'понуда'], flaer: ['Флаер', 'понуда'] },
    notes: { nedelna: 'Важи оваа недела', super: 'Издвоени производи', flaer: 'Целиот флаер' },
    page: 'Страна', of: '/', pages1: 'страна', pagesN: 'страни', prev: 'Претходна страна', next: 'Следна страна',
    open: 'Отвори во цела големина', updated: 'Објавено', soon: 'Наскоро', disclaimer: 'Цените и попустите важат во наведениот период или до распродажба на залихите. Сликите се илустративни. Не одговараме за печатни грешки.',
    soonText: 'Новиот флаер ќе биде објавен наскоро. Следете нѐ на Instagram и Facebook за да не пропуштите.',
    loading: 'Се вчитуваат флаерите…', error: 'Флаерите не можеа да се вчитаат.', retry: 'Обиди се повторно', swipe: 'Повлечете за следна страна'
  },
  sq: {
    title: 'Fletushka dhe oferta', intro: 'Zgjidhni një fletushkë dhe shfletojeni faqe pas faqeje. Ofertat vlejnë në të gjitha marketet BALKO.', list: 'Fletushkat', pagesList: 'Faqet',
    names: { nedelna: ['Oferta', 'javore'], super: ['Super', 'oferta'], flaer: ['Oferta e', 'fletushkës'] },
    notes: { nedelna: 'Vlen këtë javë', super: 'Produkte të veçuara', flaer: 'E gjithë fletushka' },
    page: 'Faqja', of: '/', pages1: 'faqe', pagesN: 'faqe', prev: 'Faqja e mëparshme', next: 'Faqja tjetër',
    open: 'Hape në madhësi të plotë', updated: 'Publikuar', soon: 'Së shpejti', disclaimer: 'Çmimet dhe zbritjet vlejnë në periudhën e treguar ose deri në shitjen e stokut. Fotot janë ilustruese. Nuk mbajmë përgjegjësi për gabime shtypi.',
    soonText: 'Fletushka e re do të publikohet së shpejti. Na ndiqni në Instagram dhe Facebook që të mos e humbisni.',
    loading: 'Po ngarkohen fletushkat…', error: 'Fletushkat nuk u ngarkuan dot.', retry: 'Provo përsëri', swipe: 'Rrëshqitni për faqen tjetër'
  },
  en: {
    title: 'Flyers and offers', intro: 'Choose a flyer and browse it page by page. Offers are valid in all BALKO markets.', list: 'Flyers', pagesList: 'Pages',
    names: { nedelna: ['Weekly', 'offer'], super: ['Super', 'offer'], flaer: ['Flyer', 'offer'] },
    notes: { nedelna: 'Valid this week', super: 'Featured products', flaer: 'The whole flyer' },
    page: 'Page', of: '/', pages1: 'page', pagesN: 'pages', prev: 'Previous page', next: 'Next page',
    open: 'Open full size', updated: 'Published', soon: 'Coming soon', disclaimer: 'Prices and discounts are valid for the period shown or while stocks last. Images are for illustration only. We are not responsible for printing errors.',
    soonText: 'The new flyer will be published soon. Follow us on Instagram and Facebook so you don’t miss it.',
    loading: 'Loading flyers…', error: 'The flyers could not be loaded.', retry: 'Try again', swipe: 'Swipe for the next page'
  }
};
