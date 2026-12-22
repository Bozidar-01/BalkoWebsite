import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../../i18n/lang.service';
import { PARTNERS_URL } from '../../i18n/lang';
import { STORY_T } from './story.i18n';

/** Archive photo for the intro; set to e.g. 'img/story/archive.webp' once you have one. */
const INTRO_PHOTO: string | null = null;

@Component({
  selector: 'app-story',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="wrap intro">
      <div>
        <h1 class="h1">{{ t().title }}</h1>
        @for (p of t().intro; track $index) { <p class="lead">{{ p }}</p> }
      </div>
      @if (photo) {
        <img class="intro__img" [src]="photo" alt="" loading="eager">
      } @else {
        <div class="intro__motto" aria-hidden="true"><span>1990</span><strong>{{ t().motto }}</strong></div>
      }
    </section>

    <section class="band" aria-labelledby="tl-h">
      <div class="wrap tl">
        <h2 id="tl-h" class="h2 tl__h">{{ t().timeline }}</h2>
        <ol class="tl__list">
          @for (m of t().milestones; track m.id) {
            <li class="ms" [class.ms--today]="m.id === 'today'" [class.ms--img]="m.img">
              <div class="ms__year">{{ m.year }}</div>
              <div class="ms__txt"><h3>{{ m.title }}</h3><p>{{ m.text }}</p></div>
              @if (m.id === 'today') {
                <a class="btn btn--white ms__cta" [routerLink]="i18n.path('stores')">{{ t().todayCta }}</a>
              } @else if (m.img) {
                <img class="ms__img" [src]="m.img" [alt]="m.title + ', ' + m.year" loading="lazy">
              }
            </li>
          }
        </ol>
      </div>
    </section>

    <section class="wrap mvv">
      @for (b of t().mvv; track b.title) {
        <div><h2>{{ b.title }}</h2><p>{{ b.text }}</p></div>
      }
    </section>

    <section class="wrap brand-wrap">
      <div class="brand">
        <div><h2>{{ t().brandTitle }}</h2><p>{{ t().brandText }}</p></div>
        <a class="btn btn--ghost" [href]="partners" target="_blank" rel="noopener">balko.com.mk</a>
      </div>
    </section>`,
  styles: `
    :host { display: block; }
    .intro { padding-top: 56px; padding-bottom: 56px; display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: 56px; align-items: center; }
    .lead { margin-top: 16px; line-height: 1.7; max-width: 640px; }
    .intro__img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: var(--radius); }
    .intro__motto { aspect-ratio: 4 / 3; border-radius: var(--radius); background: var(--red); color: #fff; padding: 40px; display: flex; flex-direction: column; justify-content: space-between; }
    .intro__motto span { font-weight: 900; font-size: 22px; opacity: .85; }
    .intro__motto strong { font-weight: 900; font-size: 54px; line-height: 1; text-transform: uppercase; }
    .tl { padding-top: 64px; padding-bottom: 72px; }
    .tl__h { font-size: 34px; margin-bottom: 26px; }
    .tl__list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px; }
    .ms { display: grid; grid-template-columns: 180px minmax(0, 1fr) auto; gap: 32px; align-items: center; background: #fff; border-radius: var(--radius); padding: 28px 32px; }
    .ms__year { font-weight: 900; font-size: 48px; line-height: 1; color: var(--red); }
    .ms__txt h3 { font-size: 22px; margin-bottom: 8px; }
    .ms__txt p { color: #4a4a46; line-height: 1.7; max-width: 680px; }
    .ms__img { width: 240px; aspect-ratio: 4 / 3; object-fit: cover; border-radius: var(--radius-s); }
    .ms--today { background: var(--red); color: #fff; }
    .ms--today .ms__year { color: #fff; }
    .ms--today .ms__txt p { color: #fff; }
    .ms__cta { min-height: 52px; }
    .ms__cta:hover { background: var(--ink); border-color: var(--ink); color: #fff; }
    .mvv { padding-top: 64px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px; }
    .mvv h2 { font-size: 22px; color: var(--red); margin-bottom: 10px; }
    .mvv p { color: #4a4a46; line-height: 1.7; }
    .brand-wrap { padding-top: 56px; padding-bottom: 72px; }
    .brand { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 28px 32px; border-radius: var(--radius); background: var(--strip); }
    .brand h2 { font-size: 22px; }
    .brand p { margin-top: 6px; color: #4a4a46; }
    @media (max-width: 900px) {
      .intro { grid-template-columns: minmax(0, 1fr); gap: 24px; padding-top: 20px; padding-bottom: 28px; }
      .lead { font-size: 15px; margin-top: 12px; }
      .intro__motto { aspect-ratio: auto; padding: 24px; gap: 24px; }
      .intro__motto strong { font-size: 32px; }
      .tl { padding-top: 32px; padding-bottom: 36px; }
      .tl__h { font-size: 20px; margin-bottom: 14px; }
      .ms { grid-template-columns: minmax(0, 1fr); gap: 10px; padding: 18px; }
      .ms__year { font-size: 32px; }
      .ms__txt h3 { font-size: 17px; }
      .ms__txt p { font-size: 15px; }
      .ms__img { width: 100%; }
      .ms__cta { justify-self: start; }
      .mvv { grid-template-columns: minmax(0, 1fr); gap: 24px; padding-top: 32px; }
      .mvv h2 { font-size: 18px; }
      .brand-wrap { padding-top: 28px; padding-bottom: 32px; }
      .brand { flex-direction: column; align-items: flex-start; padding: 20px; }
      .brand h2 { font-size: 17px; }
    }`
})
export class StoryComponent {
  i18n = inject(LangService);
  t = computed(() => STORY_T[this.i18n.lang()]);
  partners = PARTNERS_URL;
  photo = INTRO_PHOTO;
}
