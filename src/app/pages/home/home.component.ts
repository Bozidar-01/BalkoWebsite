import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../../i18n/lang.service';
import { FACEBOOK_URL, INSTAGRAM_URL, PRODUCT_LIST_URL } from '../../i18n/lang';
import { IconComponent } from '../../shared/icon.component';
import { STORES, storeAddress, storeMapUrl, storeName, storeTel, townName } from '../../data/stores';
import { HeroSliderComponent, Slide } from './hero-slider.component';
import { FollowStripComponent } from '../../shared/follow-strip.component';
import { HOME } from './home.i18n';

@Component({
  selector: 'app-home',
  imports: [RouterLink, IconComponent, HeroSliderComponent, FollowStripComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  i18n = inject(LangService);
  h = computed(() => HOME[this.i18n.lang()]);
  instagram = INSTAGRAM_URL;
  facebook = FACEBOOK_URL;
  products = PRODUCT_LIST_URL;

  slides = computed<Slide[]>(() => {
    const s = this.h().slides;
    return [
      { img: 'riverside-crop', pos: 'center 15%', mpos: 'center', ...s[0], link: this.i18n.path('stores') },
      { img: 'storefront-day', pos: 'center 30%', mpos: 'center', ...s[1], link: this.i18n.path('flyers') },
      { img: 'aisle-wide', pos: 'center', mpos: 'center', ...s[2], link: PRODUCT_LIST_URL, external: true }
    ];
  });

  tiles = computed(() => {
    const t = this.h().tiles;
    return [
      { ...t[0], key: 'nedelna', cls: 't-rasp' },
      { ...t[1], key: 'super', cls: 't-lav' },
      { ...t[2], key: 'flaer', cls: 't-pink' }
    ];
  });

  // --- store finder ---
  query = signal('');
  town = signal('');
  towns = computed(() => {
    const lang = this.i18n.lang();
    const counts = new Map<string, number>();
    STORES.forEach((s) => counts.set(s.town, (counts.get(s.town) ?? 0) + 1));
    const list = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'mk'));
    return [{ key: '', name: this.h().all, count: STORES.length }, ...list.map(([k, c]) => ({ key: k, name: townName(k, lang), count: c }))];
  });
  stores = computed(() => {
    const lang = this.i18n.lang();
    const q = this.query().trim().toLocaleLowerCase();
    return STORES.filter((s) => !this.town() || s.town === this.town())
      .map((s) => {
        const name = storeName(s, lang), town = townName(s.town, lang), addr = storeAddress(s, lang);
        return { name, where: addr ? `${addr}, ${town}` : town, phone: s.phone, tel: storeTel(s), map: storeMapUrl(s),
          hay: [s.name, name, s.town, town, s.address, addr].join(' ').toLocaleLowerCase() };
      })
      .filter((s) => !q || s.hay.includes(q));
  });
  /** On phones the list starts with 5 stores until expanded, searched or filtered. */
  expanded = signal(false);
  short = computed(() => !this.expanded() && !this.query().trim() && !this.town() && this.stores().length > 5);
  countLabel = computed(() => `${this.stores().length} ${this.stores().length === 1 ? this.h().one : this.h().many}`);

  // --- history tabs ---
  era = signal(0);
  onTabKey(e: KeyboardEvent) {
    const n = this.h().eras.length;
    const map: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next: number | null = null;
    if (e.key in map) next = (this.era() + map[e.key] + n) % n;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = n - 1;
    if (next === null) return;
    e.preventDefault();
    this.era.set(next);
    (document.getElementById('era-tab-' + next) as HTMLElement | null)?.focus();
  }
}
