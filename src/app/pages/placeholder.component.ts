import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LangService } from '../i18n/lang.service';

/** Temporary page body until each page is built (stages 2–6). */
@Component({
  selector: 'app-placeholder',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section class="wrap ph"><h1 class="h1">{{ title() }}</h1><p class="lead">Страницата се гради.</p></section>`,
  styles: `.ph { padding-top: 48px; padding-bottom: 96px; } .lead { margin-top: 10px; }`
})
export class PlaceholderComponent {
  private i18n = inject(LangService);
  title = computed(() => this.i18n.t().meta[this.i18n.page()].title.split(' — ')[0]);
}
