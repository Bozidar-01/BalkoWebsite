import { LANGS, PAGES, PageKey, pagePath, splitLang } from './lang';

describe('page paths', () => {
  it('keeps Macedonian at the root and prefixes the others', () => {
    expect(pagePath('mk', 'home')).toBe('/');
    expect(pagePath('mk', 'stores')).toBe('/marketi');
    expect(pagePath('sq', 'home')).toBe('/sq');
    expect(pagePath('en', 'jobs')).toBe('/en/vrabotuvanje');
  });

  it('splits every page path back into its language', () => {
    for (const lang of LANGS) {
      for (const page of Object.keys(PAGES) as PageKey[]) {
        expect(splitLang(pagePath(lang, page))[0]).withContext(`${lang}/${page}`).toBe(lang);
      }
    }
    expect(splitLang('/en/marketi?x=1#top')).toEqual(['en', '/marketi']);
  });
});
