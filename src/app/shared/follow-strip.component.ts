import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LangService } from '../i18n/lang.service';
import { FACEBOOK_URL, INSTAGRAM_URL } from '../i18n/lang';
import { IconComponent } from './icon.component';

const T = { mk: { follow: 'Следете нѐ', fb: 'Балко Маркети' }, sq: { follow: 'Na ndiqni', fb: 'Balko Marketi' }, en: { follow: 'Follow us', fb: 'Balko Marketi' } };

/** "Follow us" strip with the Instagram and Facebook account cards. */
@Component({
  selector: 'app-follow-strip',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="follow" aria-labelledby="follow-h">
      <h2 id="follow-h">{{ t().follow }}</h2>
      <a class="acct" [href]="instagram" target="_blank" rel="noopener" aria-label="Instagram @balkomarketi">
        <span class="acct__ic"><app-icon name="instagram" /></span>
        <span class="acct__txt"><strong>Instagram</strong><span>&#64;balkomarketi</span></span>
      </a>
      <a class="acct" [href]="facebook" target="_blank" rel="noopener" [attr.aria-label]="'Facebook ' + t().fb">
        <span class="acct__ic"><app-icon name="facebook" /></span>
        <span class="acct__txt"><strong>Facebook</strong><span>{{ t().fb }}</span></span>
      </a>
    </section>`,
  styles: `
    :host { display: block; }
    .follow { display: flex; align-items: center; gap: 16px; padding: 16px 16px 16px 28px; border-radius: var(--radius); background: var(--strip); }
    h2 { margin-right: auto; font-size: 22px; }
    .acct { display: flex; align-items: center; gap: 14px; padding: 14px 22px 14px 14px; border-radius: var(--radius); background: #fff; border: 1px solid var(--line); color: var(--ink); }
    .acct:hover { border-color: var(--red); color: var(--ink); }
    .acct__ic { width: 44px; height: 44px; border-radius: 50%; background: var(--red); color: #fff; display: grid; place-items: center; flex: none; }
    .acct__txt { display: flex; flex-direction: column; }
    .acct__txt strong { font-weight: 900; font-size: 16px; }
    .acct__txt span { font-weight: 600; font-size: 13px; color: var(--muted); }
    @media (max-width: 900px) {
      .follow { padding: 10px 10px 10px 16px; gap: 10px; }
      h2 { font-size: 15px; }
      .acct { padding: 0; border: 0; background: none; }
      .acct__txt { display: none; }
    }`
})
export class FollowStripComponent {
  private i18n = inject(LangService);
  t = computed(() => T[this.i18n.lang()]);
  instagram = INSTAGRAM_URL;
  facebook = FACEBOOK_URL;
}
