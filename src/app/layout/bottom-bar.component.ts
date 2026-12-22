import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LangService } from '../i18n/lang.service';
import { PRODUCT_LIST_URL } from '../i18n/lang';
import { IconComponent } from '../shared/icon.component';

/** Fixed quick-link bar on phones. */
@Component({
  selector: 'app-bottom-bar',
  imports: [RouterLink, RouterLinkActive, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="bb" aria-label="Quick links">
      <a [routerLink]="i18n.path('stores')" routerLinkActive="is-active"><app-icon name="pin" />{{ t().bottom.stores }}</a>
      <a [routerLink]="i18n.path('flyers')" routerLinkActive="is-active"><app-icon name="book" />{{ t().bottom.flyers }}</a>
      <a [href]="products" target="_blank" rel="noopener"><app-icon name="list" />{{ t().bottom.products }}</a>
      <a [routerLink]="i18n.path('jobs')" routerLinkActive="is-active"><app-icon name="bag" />{{ t().bottom.jobs }}</a>
    </nav>`,
  styles: `
    :host { display: none; }
    @media (max-width: 900px) { :host { display: block; height: calc(66px + env(safe-area-inset-bottom)); } }
    .bb { position: fixed; left: 0; right: 0; bottom: 0; z-index: 30; height: calc(66px + env(safe-area-inset-bottom)); padding-bottom: env(safe-area-inset-bottom);
      background: #fff; border-top: 1px solid var(--line); display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
    a { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; font-size: 11px; font-weight: 700; }
    a.is-active { color: var(--red); font-weight: 800; }`
})
export class BottomBarComponent {
  i18n = inject(LangService);
  t = this.i18n.t;
  products = PRODUCT_LIST_URL;
}
