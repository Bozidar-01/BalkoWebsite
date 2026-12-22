import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LangService } from '../i18n/lang.service';
import { FACEBOOK_URL, INSTAGRAM_URL, LANGS, LANG_LABEL, PRODUCT_LIST_URL, pagePath } from '../i18n/lang';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  i18n = inject(LangService);
  t = this.i18n.t;
  open = signal(false);
  productsUrl = PRODUCT_LIST_URL;
  instagram = INSTAGRAM_URL;
  facebook = FACEBOOK_URL;

  nav = computed(() => {
    const t = this.t().nav;
    return [
      { label: t.flyers, path: this.i18n.path('flyers') },
      { label: t.stores, path: this.i18n.path('stores') },
      { label: t.products, href: PRODUCT_LIST_URL },
      { label: t.story, path: this.i18n.path('story') },
      { label: t.jobs, path: this.i18n.path('jobs') },
      { label: t.contact, path: this.i18n.path('contact') }
    ];
  });

  /** The same page in each language. */
  langs = computed(() => LANGS.map((l) => ({ code: l, label: LANG_LABEL[l], path: pagePath(l, this.i18n.page()), active: l === this.i18n.lang() })));
  current = computed(() => LANG_LABEL[this.i18n.lang()]);
  home = computed(() => this.i18n.path('home'));

  toggle() { this.open.update((v) => !v); }
  close() { this.open.set(false); }
}
