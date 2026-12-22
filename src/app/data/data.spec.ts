import { LANGS } from '../i18n/lang';
import { JOBS } from './jobs';
import { STORES, TOWNS, latin, storeAddress, storeMapUrl, storeName, storeTel } from './stores';

describe('store data', () => {
  it('has unique names', () => {
    expect(new Set(STORES.map((s) => s.name)).size).toBe(STORES.length);
  });

  it('has a translated town, a valid phone and a location near Struga for every store', () => {
    for (const s of STORES) {
      for (const l of LANGS) expect(TOWNS[s.town]?.[l]).withContext(`${s.name} town`).toBeTruthy();
      if (s.phone) expect(s.phone).withContext(s.name).toMatch(/^0\d{2} \d{3} \d{3}$/);
      expect(s.lat > 40.8 && s.lat < 41.5 && s.lng > 20.4 && s.lng < 21.1).withContext(`${s.name} location`).toBeTrue();
    }
  });

  it('shows Latin names and addresses outside Macedonian', () => {
    expect(latin('Струга')).toBe('Struga');
    for (const s of STORES) {
      for (const l of ['sq', 'en'] as const) {
        expect(storeName(s, l) + storeAddress(s, l)).withContext(s.name).not.toMatch(/[\u0400-\u04FF]/);
      }
    }
  });

  it('builds phone and map links', () => {
    expect(storeTel(STORES[0])).toBe('tel:+38975408071');
    for (const s of STORES) expect(storeMapUrl(s)).toMatch(/^https:\/\/www\.google\.com\/maps\//);
  });
});

describe('job data', () => {
  it('has unique ids, all three titles and a known town', () => {
    expect(new Set(JOBS.map((j) => j.id)).size).toBe(JOBS.length);
    for (const j of JOBS) {
      for (const l of LANGS) expect(j.title[l]).withContext(j.id).toBeTruthy();
      expect(TOWNS[j.town]).withContext(j.id).toBeDefined();
    }
  });
});
