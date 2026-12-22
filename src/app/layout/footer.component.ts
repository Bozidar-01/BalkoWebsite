import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../i18n/lang.service';
import { FACEBOOK_URL, INSTAGRAM_URL, PARTNERS_URL, PRODUCT_LIST_URL } from '../i18n/lang';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="ftr">
      <div class="wrap ftr__grid">
        <div>
          <img src="img/logo-mark.svg" alt="BALKO" width="120" height="40" class="ftr__logo">
          <p class="ftr__tag">{{ t().footer.tagline }}<br>{{ t().footer.address }}</p>
        </div>
        <div>
          <h2>{{ t().footer.contact }}</h2>
          <a href="tel:+38946784295">+389 46 784 295</a>
          <a href="tel:+38946784185">+389 46 784 185</a>
          <a href="mailto:info&#64;balkomarketi.com">info&#64;balkomarketi.com</a>
          <span>{{ t().footer.hours }}</span>
        </div>
        <div>
          <h2>{{ t().footer.pages }}</h2>
          <a [routerLink]="i18n.path('flyers')">{{ t().nav.flyers }}</a>
          <a [routerLink]="i18n.path('stores')">{{ t().nav.stores }}</a>
          <a [routerLink]="i18n.path('story')">{{ t().nav.story }}</a>
          <a [href]="products" target="_blank" rel="noopener">{{ t().nav.products }}</a>
          <a [routerLink]="i18n.path('jobs')">{{ t().nav.jobs }}</a>
          <a [routerLink]="i18n.path('contact')">{{ t().nav.contact }}</a>
        </div>
        <div>
          <h2>{{ t().footer.follow }}</h2>
          <a [href]="instagram" target="_blank" rel="noopener">Instagram</a>
          <a [href]="facebook" target="_blank" rel="noopener">Facebook</a>
          <strong class="ftr__partners">{{ t().footer.partners }}</strong>
          <a [href]="partners" target="_blank" rel="noopener">balko.com.mk</a>
        </div>
      </div>
      <div class="wrap ftr__bottom">
        <span>© {{ year }} {{ t().footer.rights }}</span>
        <a [routerLink]="i18n.path('privacy')">{{ t().footer.privacy }}</a>
      </div>
    </footer>`,
  styles: `
    :host { display: block; }
    .ftr { background: var(--ink); color: #c9c9c4; font-size: 14px; }
    .ftr__grid { padding-top: 56px; padding-bottom: 24px; display: grid; grid-template-columns: minmax(0, 2fr) repeat(3, minmax(0, 1fr)); gap: 40px; }
    .ftr__logo { height: 40px; width: auto; }
    .ftr__tag { margin-top: 18px; line-height: 1.7; }
    h2 { color: #fff; font-size: 14px; font-weight: 800; margin-bottom: 8px; }
    .ftr__grid > div:not(:first-child) { display: flex; flex-direction: column; align-items: flex-start; line-height: 1.9; }
    a:hover { color: #fff; text-decoration: underline; }
    .ftr__partners { color: #fff; font-weight: 800; margin-top: 4px; }
    .ftr__bottom { border-top: 1px solid #3a3a37; padding-top: 18px; padding-bottom: 28px; font-size: 13px; display: flex; justify-content: space-between; gap: 16px; }
    @media (max-width: 900px) {
      .ftr__grid { grid-template-columns: 1fr 1fr; gap: 28px; padding-top: 40px; }
      .ftr__grid > div:first-child { grid-column: 1 / -1; }
    }`
})
export class FooterComponent {
  i18n = inject(LangService);
  t = this.i18n.t;
  year = new Date().getFullYear();
  products = PRODUCT_LIST_URL;
  instagram = INSTAGRAM_URL;
  facebook = FACEBOOK_URL;
  partners = PARTNERS_URL;
}
