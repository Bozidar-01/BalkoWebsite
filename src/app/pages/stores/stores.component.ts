import { ChangeDetectionStrategy, Component, DestroyRef, PLATFORM_ID, afterNextRender, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { LangService } from '../../i18n/lang.service';
import { IconComponent } from '../../shared/icon.component';
import { STORES, Store, storeAddress, storeDirectionsUrl, storeMapUrl, storeName, storeTel, townName } from '../../data/stores';
import { STORES_T } from './stores.i18n';

interface Box { minLat: number; maxLat: number; minLng: number; maxLng: number }
const RATIO = 4 / 3;
/** On phones these towns share one pin in the overview: Struga and the villages around it. */
const AREA = ['Струга', 'Ложани', 'Враништа', 'Мороишта', 'Мислешево'];
const AREA_KEY = '@struga';
const KX = Math.cos(41.18 * Math.PI / 180);
/** Rough outline of the northern part of Lake Ohrid, for orientation only. */
const LAKE: [number, number][] = [[20.55, 41.16], [20.62, 41.158], [20.655, 41.166], [20.668, 41.1715], [20.69, 41.171], [20.71, 41.162], [20.74, 41.147], [20.77, 41.131], [20.795, 41.116], [20.808, 41.104], [20.83, 41.09], [20.86, 41.0], [20.55, 41.0]];

function fit(pts: [number, number][], pad: number, min: number): Box {
  const lats = pts.map((p) => p[0]), lngs = pts.map((p) => p[1]);
  const a = Math.min(...lats), b = Math.max(...lats), c = Math.min(...lngs), d = Math.max(...lngs);
  let la = Math.max(b - a, min) * (1 + pad), lo = Math.max(d - c, min / KX) * (1 + pad);
  if ((lo * KX) / la < RATIO) lo = (la * RATIO) / KX; else la = (lo * KX) / RATIO;
  const cla = (a + b) / 2, clo = (c + d) / 2;
  return { minLat: cla - la / 2, maxLat: cla + la / 2, minLng: clo - lo / 2, maxLng: clo + lo / 2 };
}

/**
 * Store map. A self-drawn map (no Google script, no API key, no visitor data sent anywhere);
 * each store links to its own Google Maps listing and to directions.
 */
@Component({
  selector: 'app-stores',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stores.component.html',
  styleUrl: './stores.component.scss'
})
export class StoresComponent {
  i18n = inject(LangService);
  t = computed(() => STORES_T[this.i18n.lang()]);

  query = signal('');
  town = signal('');
  sel = signal(-1);
  view = signal<'list' | 'map'>('list');
  /** Phone-sized screen (map groups the Struga area). */
  compact = signal(false);
  /** Map zoomed to the Struga area group (phones only). */
  area = signal(false);

  constructor() {
    const browser = isPlatformBrowser(inject(PLATFORM_ID));
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (!browser) return;
      const mq = window.matchMedia('(max-width: 900px)');
      const on = () => this.compact.set(mq.matches);
      on();
      mq.addEventListener('change', on);
      destroy.onDestroy(() => mq.removeEventListener('change', on));
    });
  }

  private all = STORES.map((s, i) => ({ ...s, i }));
  private counts = computed(() => {
    const m = new Map<string, number>();
    this.all.forEach((s) => m.set(s.town, (m.get(s.town) ?? 0) + 1));
    return m;
  });
  private townKeys = computed(() => [...this.counts().entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'mk')).map((e) => e[0]));

  towns = computed(() => {
    const lang = this.i18n.lang();
    return [{ key: '', name: this.t().all, count: this.all.length },
      ...this.townKeys().map((k) => ({ key: k, name: townName(k, lang), count: this.counts().get(k)! }))];
  });

  selected = computed(() => (this.sel() >= 0 ? this.fmt(this.all[this.sel()]) : null));
  /** Town the map is zoomed to: the selected store's town, else the town filter. */
  viewTown = computed(() => (this.sel() >= 0 ? this.all[this.sel()].town : this.town()));
  private numbers = computed(() => {
    const vt = this.viewTown(), n: Record<number, number> = {};
    this.all.filter((s) => s.town === vt).forEach((s, k) => (n[s.i] = k + 1));
    return n;
  });

  list = computed(() => {
    const lang = this.i18n.lang(), q = this.query().trim().toLocaleLowerCase(), vt = this.viewTown();
    return this.all
      .filter((s) => !this.town() || s.town === this.town())
      .map((s) => ({ ...this.fmt(s), num: vt ? this.numbers()[s.i] ?? '' : '', hay: [s.name, storeName(s, lang), s.town, townName(s.town, lang), s.address, storeAddress(s, lang)].join(' ').toLocaleLowerCase() }))
      .filter((s) => !q || s.hay.includes(q));
  });
  countLabel = computed(() => `${this.list().length} ${this.list().length === 1 ? this.t().one : this.t().many}`);

  map = computed(() => {
    const vt = this.viewTown(), lang = this.i18n.lang();
    let box: Box;
    const pins: { key: string; x: number; y: number; text: string | number; label: string; big: boolean; on: boolean; town?: string; i?: number }[] = [];
    const labels: { name: string; x: number; y: number; big: boolean; show?: boolean }[] = [];
    const proj = (lng: number, lat: number) => ({ x: ((lng - box.minLng) / (box.maxLng - box.minLng)) * 100, y: ((box.maxLat - lat) / (box.maxLat - box.minLat)) * 100 });
    const inArea = this.compact() && this.area() && (!vt || AREA.includes(vt));
    if (inArea) {
      // Struga as one pin (opens Struga), the villages as single store pins.
      const g = this.all.filter((s) => AREA.includes(s.town));
      box = fit(g.map((s) => [s.lat, s.lng]), 0.35, 0.006);
      const str = g.filter((s) => s.town === 'Струга');
      const sp = proj(str.reduce((a, s) => a + s.lng, 0) / str.length, str.reduce((a, s) => a + s.lat, 0) / str.length);
      pins.push({ key: 'Струга', ...sp, text: str.length, big: true, on: false, town: 'Струга', label: `${townName('Струга', lang)}, ${str.length} ${this.t().many}` });
      labels.push({ name: townName('Струга', lang), ...sp, big: true });
      g.filter((s) => s.town !== 'Струга').forEach((s) => {
        const p = proj(s.lng, s.lat);
        pins.push({ key: 's' + s.i, ...p, text: 1, big: false, on: s.i === this.sel(), i: s.i, label: storeName(s, lang) });
        labels.push({ name: townName(s.town, lang), ...p, big: false, show: true });
      });
    } else if (!vt) {
      let keys = this.townKeys().map((k) => [k]);
      if (this.compact()) keys = [AREA, ...keys.filter((k) => !AREA.includes(k[0]))];
      const groups = keys.map((ks) => {
        const g = this.all.filter((s) => ks.includes(s.town));
        return { k: ks.length > 1 ? AREA_KEY : ks[0], lat: g.reduce((a, s) => a + s.lat, 0) / g.length, lng: g.reduce((a, s) => a + s.lng, 0) / g.length, c: g.length };
      });
      box = fit(groups.map((g) => [g.lat, g.lng]), 0.5, 0.02);
      groups.forEach((g) => {
        const p = proj(g.lng, g.lat), name = g.k === AREA_KEY ? this.t().area : townName(g.k, lang);
        pins.push({ key: g.k, ...p, text: g.c, big: g.c > 1, on: false, town: g.k, label: `${name}, ${g.c} ${g.c === 1 ? this.t().one : this.t().many}` });
        labels.push({ name, ...p, big: g.c > 1 });
      });
    } else {
      const g = this.all.filter((s) => s.town === vt);
      box = fit(g.map((s) => [s.lat, s.lng]), 0.5, 0.006);
      g.forEach((s) => pins.push({ key: 's' + s.i, ...proj(s.lng, s.lat), text: this.numbers()[s.i], big: false, on: s.i === this.sel(), i: s.i, label: storeName(s, lang) }));
    }
    const lake = LAKE.map(([lng, lat]) => { const p = proj(lng, lat); return `${p.x.toFixed(2)},${p.y.toFixed(2)}`; }).join(' ');
    const lp = proj(20.7, 41.125);
    if (inArea) {
      const c = this.all.filter((s) => AREA.includes(s.town)).length;
      return { pins, labels, lake, lakeLabel: null, title: `${this.t().area} · ${c} ${this.t().many}`, zoomed: true };
    }
    const title = vt ? `${townName(vt, lang)} · ${this.counts().get(vt)} ${this.counts().get(vt) === 1 ? this.t().one : this.t().many}` : this.t().overview;
    return { pins, labels, lake, lakeLabel: lp.x > 5 && lp.x < 95 && lp.y > 5 && lp.y < 95 ? lp : null, title, zoomed: !!vt };
  });

  private fmt(s: Store & { i: number }) {
    const lang = this.i18n.lang(), name = storeName(s, lang), town = townName(s.town, lang), addr = storeAddress(s, lang);
    return { i: s.i, name, where: addr ? `${addr}, ${town}` : town, phone: s.phone, tel: storeTel(s), map: storeMapUrl(s), dir: storeDirectionsUrl(s) };
  }

  pickTown(k: string) { this.town.set(k); this.sel.set(-1); this.area.set(false); }
  pickStore(i: number) { this.sel.set(i); this.area.set(false); }
  pickPin(p: { town?: string; i?: number }) {
    if (p.town === AREA_KEY) { this.area.set(true); this.town.set(''); this.sel.set(-1); }
    else if (p.town !== undefined) this.pickTown(p.town);
    else if (p.i !== undefined) this.sel.set(p.i);
  }
  /** From the list on phones: select and show it on the map. */
  showOnMap(i: number) {
    this.sel.set(i);
    this.area.set(false);
    this.view.set('map');
    setTimeout(() => document.getElementById('storemap')?.scrollIntoView({ block: 'start' }));
  }
  back() { this.town.set(''); this.sel.set(-1); this.area.set(false); }
}
