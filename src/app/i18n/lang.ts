export type Lang = 'mk' | 'sq' | 'en';
export const LANGS: Lang[] = ['mk', 'sq', 'en'];
export const LANG_LABEL: Record<Lang, string> = { mk: 'МК', sq: 'SQ', en: 'EN' };
export const LANG_HTML: Record<Lang, string> = { mk: 'mk', sq: 'sq', en: 'en' };

/** Page keys and their URL slugs (same slug in every language; '' is home). */
export const PAGES = {
  home: '',
  stores: 'marketi',
  flyers: 'promocii',
  story: 'zanas',
  jobs: 'vrabotuvanje',
  contact: 'kontakt',
  privacy: 'privatnost'
} as const;
export type PageKey = keyof typeof PAGES;

export const PRODUCT_LIST_URL = 'https://marketi.balko.com.mk/';
export const INSTAGRAM_URL = 'https://www.instagram.com/balkomarketi/';
export const FACEBOOK_URL = 'https://www.facebook.com/balkomarketi2/';
export const PARTNERS_URL = 'https://balko.com.mk/';
export const SITE_URL = 'https://balkomarketi.com';

/** Path for a page in a language, e.g. ('sq','stores') -> '/sq/marketi'. */
export function pagePath(lang: Lang, page: PageKey): string {
  const slug = PAGES[page];
  const prefix = lang === 'mk' ? '' : `/${lang}`;
  return slug ? `${prefix}/${slug}` : prefix || '/';
}

/** Splits a URL path into its language and the rest, e.g. '/en/marketi' -> ['en', '/marketi']. */
export function splitLang(path: string): [Lang, string] {
  const clean = path.split(/[?#]/)[0];
  const m = clean.match(/^\/(sq|en)(\/.*)?$/);
  if (m) return [m[1] as Lang, m[2] || '/'];
  return ['mk', clean || '/'];
}
