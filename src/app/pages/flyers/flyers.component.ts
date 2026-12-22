import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { LangService } from '../../i18n/lang.service';
import { FLYER_KEYS, FlyerKey, FlyersService } from '../../data/flyers.service';
import { FollowStripComponent } from '../../shared/follow-strip.component';
import { IconComponent } from '../../shared/icon.component';
import { FLYERS_T } from './flyers.i18n';

const STYLE: Record<FlyerKey, string> = { nedelna: 't-rasp', super: 't-lav', flaer: 't-pink' };

@Component({
  selector: 'app-flyers',
  imports: [FollowStripComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './flyers.component.html',
  styleUrl: './flyers.component.scss'
})
export class FlyersComponent {
  i18n = inject(LangService);
  data = inject(FlyersService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  t = computed(() => FLYERS_T[this.i18n.lang()]);
  track = viewChild<ElementRef<HTMLElement>>('track');

  private param = toSignal(this.route.queryParamMap.pipe(map((q) => q.get('f'))), { initialValue: null });
  active = computed<FlyerKey>(() => (FLYER_KEYS.includes(this.param() as FlyerKey) ? (this.param() as FlyerKey) : 'nedelna'));
  page = signal(0);

  tiles = computed(() => {
    const f = this.data.flyers(), t = this.t();
    return FLYER_KEYS.map((k) => {
      const n = f?.[k].pages.length ?? null;
      return { key: k, cls: STYLE[k], a: t.names[k][0], b: t.names[k][1], note: t.notes[k],
        count: n === null ? '' : n === 0 ? t.soon : `${n} ${n === 1 ? t.pages1 : t.pagesN}` };
    });
  });
  current = computed(() => {
    const k = this.active(), t = this.t(), f = this.data.flyers()?.[k];
    const d = f?.updated, pad = (n: number) => String(n).padStart(2, '0');
    const date = d ? `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}` : '';
    return { key: k, cls: STYLE[k], title: `${t.names[k][0]} ${t.names[k][1]}`, note: t.notes[k], pages: f?.pages ?? [], date };
  });

  constructor() {
    this.data.load();
    // New flyer chosen: back to its first page.
    effect(() => { this.active(); this.page.set(0); this.track()?.nativeElement.scrollTo({ left: 0 }); });
  }

  pick(k: FlyerKey) {
    this.router.navigate([], { relativeTo: this.route, queryParams: { f: k === 'nedelna' ? null : k }, replaceUrl: true });
  }
  go(i: number) {
    const n = this.current().pages.length;
    if (!n) return;
    const p = Math.max(0, Math.min(n - 1, i));
    this.page.set(p);
    const el = this.track()?.nativeElement;
    el?.scrollTo({ left: p * el.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  /** Keeps the page number in step when the reader swipes. */
  onScroll(el: HTMLElement) {
    const p = Math.round(el.scrollLeft / el.clientWidth);
    if (p !== this.page()) this.page.set(p);
  }
  onKey(e: KeyboardEvent) {
    if (e.key === 'ArrowRight') { e.preventDefault(); this.go(this.page() + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); this.go(this.page() - 1); }
  }
  retry() { this.data.load(); }
}
