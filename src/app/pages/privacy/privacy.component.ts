import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LangService } from '../../i18n/lang.service';
import { LEGAL } from '../../data/legal';
import { PRIVACY_T } from './privacy.i18n';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

@Component({
  selector: 'app-privacy',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="wrap head">
      <h1 class="h1">{{ t().title }}</h1>
      <p class="upd">{{ t().updated }}: <span [innerHTML]="updated()"></span></p>
    </section>
    <div class="wrap doc">
      <nav class="toc" [attr.aria-label]="t().toc">
        <div class="toc__h">{{ t().toc }}</div>
        @for (s of t().secs; track s.id) { <a [href]="'#' + s.id" (click)="jump($event, s.id)">{{ s.t }}</a> }
      </nav>
      <div class="body">
        <p class="intro">{{ t().intro }}</p>
        @for (s of secs(); track s.id; let i = $index) {
          <section [id]="s.id" class="sec">
            <h2><span>{{ (i + 1).toString().padStart(2, '0') }}</span>{{ s.t }}</h2>
            <div class="txt" [innerHTML]="s.html"></div>
          </section>
        }
      </div>
    </div>`,
  styles: `
    :host { display: block; }
    .head { padding-top: 48px; padding-bottom: 28px; }
    .upd { margin-top: 10px; font-size: 15px; font-weight: 600; color: var(--muted); }
    .doc { padding-bottom: 72px; display: grid; grid-template-columns: 280px minmax(0, 1fr); gap: 72px; align-items: start; }
    .toc { position: sticky; top: 24px; padding-top: 26px; display: flex; flex-direction: column; }
    .toc__h { font-size: 12px; font-weight: 800; text-transform: uppercase; color: var(--muted); margin-bottom: 8px; }
    .toc a { padding: 8px 0 8px 14px; border-left: 3px solid var(--line); font-size: 14px; font-weight: 600; }
    .toc a:hover { border-left-color: var(--red); }
    .body { max-width: 760px; }
    .intro { padding: 22px 0 4px; font-size: 18px; font-weight: 600; line-height: 1.65; }
    .sec { padding: 26px 0; border-bottom: 1px solid var(--line-soft); scroll-margin-top: 16px; }
    h2 { font-size: 20px; margin-bottom: 10px; }
    h2 span { color: var(--red); margin-right: 10px; }
    .txt { font-size: 16px; line-height: 1.75; color: var(--ink-2); }
    .txt ::ng-deep ul { margin: 8px 0; padding-left: 20px; }
    .txt ::ng-deep li { margin-bottom: 4px; }
    :host ::ng-deep mark { background: #fdecec; color: #b3141c; font-weight: 700; padding: 0 4px; border-radius: 3px; }
    @media (max-width: 900px) {
      .head { padding-top: 18px; padding-bottom: 4px; }
      .upd { font-size: 13px; }
      .doc { grid-template-columns: minmax(0, 1fr); gap: 0; padding-bottom: 32px; }
      .toc { display: none; }
      .intro { font-size: 15px; padding-top: 12px; }
      .sec { padding: 16px 0; }
      h2 { font-size: 15px; }
      .txt { font-size: 14px; line-height: 1.65; }
    }`
})
export class PrivacyComponent {
  private i18n = inject(LangService);
  t = computed(() => PRIVACY_T[this.i18n.lang()]);
  private fill = (key: keyof typeof LEGAL, ph: string) => (LEGAL[key] ? esc(LEGAL[key]) : `<mark>${ph}</mark>`);
  updated = computed(() => this.fill('updated', this.t().ph['updated']));
  secs = computed(() => {
    const t = this.t();
    const map: Record<string, string> = {
      '{company}': this.fill('companyName', t.ph['company']),
      '{dpo}': this.fill('dpo', t.ph['dpo']),
      '{where}': this.fill('dataLocation', t.ph['where']),
      '{retention}': this.fill('applicationRetention', t.ph['retention'])
    };
    return t.secs.map((s) => ({ ...s, html: s.p.replace(/\{(company|dpo|where|retention)\}/g, (m) => map[m]) }));
  });
  /** Scrolls to a section without changing the page address (keeps the router happy). */
  jump(e: Event, id: string) {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
