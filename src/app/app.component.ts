import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { HeaderComponent } from './layout/header.component';
import { FooterComponent } from './layout/footer.component';
import { BottomBarComponent } from './layout/bottom-bar.component';
import { LangService } from './i18n/lang.service';
import { Lang, PageKey } from './i18n/lang';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, BottomBarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-header />
    <main id="main" tabindex="-1"><router-outlet /></main>
    <app-footer />
    <app-bottom-bar />`,
  styles: `main { display: block; min-height: 50vh; } main:focus { outline: none; }`
})
export class AppComponent {
  constructor() {
    const router = inject(Router);
    const route = inject(ActivatedRoute);
    const i18n = inject(LangService);
    const sub = router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      let r = route.snapshot;
      while (r.firstChild) r = r.firstChild;
      const d = r.data as { lang?: Lang; page?: PageKey };
      i18n.set(d.lang ?? 'mk', d.page ?? 'home');
    });
    inject(DestroyRef).onDestroy(() => sub.unsubscribe());
  }
}
