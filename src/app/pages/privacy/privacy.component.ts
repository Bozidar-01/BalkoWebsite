import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LangService } from '../../i18n/lang.service';
import { LEGAL } from '../../data/legal';
import { PRIVACY_T } from './privacy.i18n';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

@Component({
  selector: 'app-privacy',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="wrap doc">
      <h1>{{ t().title }}</h1>
      <p class="upd">{{ t().updated }}: <span [innerHTML]="updated()"></span></p>
      <p class="intro">{{ t().intro }}</p>
      @for (s of secs(); track s.id) {
        <section [id]="s.id">
          <h2>{{ s.t }}</h2>
          <div class="txt" [innerHTML]="s.html"></div>
        </section>
      }
    </article>`,
  styles: `
    :host { display: block; }
    /* Deliberately plain: a legal text, not a feature page. */
    .doc { max-width: 720px; padding-top: 40px; padding-bottom: 64px; color: var(--ink-2); }
    h1, h2 { text-transform: none; letter-spacing: 0; }
    h1 { font-size: 24px; font-weight: 700; color: var(--ink); }
    .upd { margin-top: 6px; font-size: 13px; color: var(--muted); }
    .intro, .txt { font-size: 14px; line-height: 1.7; }
    .intro { margin-top: 20px; }
    section { margin-top: 22px; scroll-margin-top: 16px; }
    h2 { font-size: 15px; font-weight: 700; color: var(--ink); margin-bottom: 6px; }
    .txt ::ng-deep strong { font-weight: 600; }
    .txt ::ng-deep ul { margin: 6px 0; padding-left: 18px; }
    .txt ::ng-deep li { margin-bottom: 2px; }
    @media (max-width: 900px) {
      .doc { padding-top: 20px; padding-bottom: 32px; }
      h1 { font-size: 20px; }
      .intro, .txt { font-size: 13px; }
      h2 { font-size: 14px; }
    }`
})
export class PrivacyComponent {
  private i18n = inject(LangService);
  t = computed(() => PRIVACY_T[this.i18n.lang()]);
  updated = computed(() => esc(LEGAL.updated));
  secs = computed(() => this.t().secs.map((s) => ({ ...s, html: s.p })));
}
