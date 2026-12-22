import { HttpClient } from '@angular/common/http';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PREVIEW } from '../preview';

export type FlyerKey = 'nedelna' | 'super' | 'flaer';
export const FLYER_KEYS: FlyerKey[] = ['nedelna', 'super', 'flaer'];

export interface Flyer { key: FlyerKey; pages: string[]; updated: Date | null }
interface ApiPromotion { id: number; title: string; image_paths: string[] | string | null; updated_at?: string }

const API = 'https://admin.balkomarketi.com/api/promotions';

/** Matches an admin entry to a flyer by its title ("Nedelna Ponuda", "Super Ponuda", "Flaer Ponuda"), else by position. */
function keyOf(p: ApiPromotion, index: number): FlyerKey {
  const t = (p.title || '').toLowerCase();
  if (/nedel|недел/.test(t)) return 'nedelna';
  if (/super|супер/.test(t)) return 'super';
  if (/fla[ej]r|флаер/.test(t)) return 'flaer';
  return FLYER_KEYS[index] ?? 'flaer';
}
function pagesOf(v: ApiPromotion['image_paths']): string[] {
  let list: unknown = v;
  if (typeof v === 'string') { try { list = JSON.parse(v); } catch { list = [v]; } }
  return Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string' && x.length > 0)
    .map((u) => (/^https?:\/\//.test(u) ? u : 'https://admin.balkomarketi.com/' + u.replace(/^\//, ''))) : [];
}

/**
 * Flyers uploaded in the admin panel. Loaded in the browser only, so a newly uploaded flyer
 * shows at once without rebuilding the site.
 */
@Injectable({ providedIn: 'root' })
export class FlyersService {
  private http = inject(HttpClient);
  private browser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly flyers = signal<Record<FlyerKey, Flyer> | null>(null);
  readonly failed = signal(false);
  private started = false;

  load() {
    if (this.started || !this.browser) return;
    this.started = true;
    if (PREVIEW) { this.flyers.set(previewFlyers()); return; }
    this.http.get<ApiPromotion[]>(API).subscribe({
      next: (res) => {
        const out = Object.fromEntries(FLYER_KEYS.map((k) => [k, { key: k, pages: [], updated: null }])) as unknown as Record<FlyerKey, Flyer>;
        (Array.isArray(res) ? res : []).forEach((p, i) => {
          const k = keyOf(p, i);
          out[k] = { key: k, pages: pagesOf(p.image_paths), updated: p.updated_at ? new Date(p.updated_at) : null };
        });
        this.flyers.set(out);
      },
      error: () => { this.failed.set(true); this.started = false; }
    });
  }
}

/** Sample pages for the offline preview only (the preview cannot reach the admin panel). */
function previewFlyers(): Record<FlyerKey, Flyer> {
  const page = (bg: string, fg: string, title: string, n: number) =>
    'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="1188" viewBox="0 0 840 1188"><rect width="840" height="1188" fill="${bg}"/>` +
      `<text x="420" y="520" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="88" fill="${fg}">${title}</text>` +
      `<text x="420" y="640" text-anchor="middle" font-family="Arial" font-weight="700" font-size="40" fill="${fg}">Пример · страна ${n}</text></svg>`);
  const make = (k: FlyerKey, n: number, bg: string, fg: string, title: string): Flyer =>
    ({ key: k, pages: Array.from({ length: n }, (_, i) => page(bg, fg, title, i + 1)), updated: new Date() });
  return {
    nedelna: make('nedelna', 4, '#e5195e', '#ffffff', 'НЕДЕЛНА'),
    super: make('super', 2, '#e6e4ee', '#1d1d1b', 'СУПЕР'),
    flaer: { key: 'flaer', pages: [], updated: null }
  };
}
