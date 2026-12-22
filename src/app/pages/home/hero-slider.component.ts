import { ChangeDetectionStrategy, Component, DestroyRef, PLATFORM_ID, afterNextRender, computed, inject, input, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../../shared/icon.component';

export interface Slide { img: string; pos: string; mpos: string; alt: string; title: string; text: string; cta: string; link: string; external?: boolean }

/** Full-width photo slider: 6s autoplay that stops on interaction, pauses on hover/focus, off under reduced motion. */
@Component({
  selector: 'app-hero-slider',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(mouseenter)': 'hold.set(true)', '(mouseleave)': 'hold.set(false)', '(focusin)': 'hold.set(true)', '(focusout)': 'hold.set(false)' },
  template: `
    <section class="hero" [attr.aria-roledescription]="'carousel'" [attr.aria-label]="label()">
      @for (s of slides(); track s.img; let i = $index) {
        <picture class="hero__pic" [class.is-on]="i === current()" [attr.aria-hidden]="i !== current()">
          <source media="(max-width: 700px)" [attr.srcset]="'img/home/' + s.img + '-m.webp'" type="image/webp">
          <source [attr.srcset]="'img/home/' + s.img + '-1280.webp 1280w, img/home/' + s.img + '-1920.webp 1920w'" sizes="100vw" type="image/webp">
          <img [src]="'img/home/' + s.img + '-1280.jpg'" [alt]="s.alt" width="1280" height="533"
               [attr.loading]="i === 0 ? 'eager' : 'lazy'" [attr.fetchpriority]="i === 0 ? 'high' : null"
               [style.--pos]="s.pos" [style.--mpos]="s.mpos">
        </picture>
      }
      <div class="hero__shade"></div>
      <div class="wrap hero__text" [attr.aria-live]="playing() ? 'off' : 'polite'">
        <h1>{{ slide().title }}</h1>
        <p>{{ slide().text }}</p>
        @if (slide().external) {
          <a class="btn hero__cta" [href]="slide().link" target="_blank" rel="noopener">{{ slide().cta }}</a>
        } @else {
          <a class="btn hero__cta" [routerLink]="slide().link">{{ slide().cta }}</a>
        }
      </div>
      <button type="button" class="hero__arrow hero__arrow--l" (click)="go(current() - 1)" [attr.aria-label]="prevLabel()"><app-icon name="arrow-left" [size]="26" /></button>
      <button type="button" class="hero__arrow hero__arrow--r" (click)="go(current() + 1)" [attr.aria-label]="nextLabel()"><app-icon name="arrow-right" [size]="26" /></button>
      <div class="hero__dots" role="group" [attr.aria-label]="dotsLabel()">
        @for (s of slides(); track s.img; let i = $index) {
          <button type="button" class="hero__dot" [class.is-on]="i === current()" (click)="go(i)" [attr.aria-label]="slideLabel() + ' ' + (i + 1)" [attr.aria-current]="i === current() ? 'true' : null"></button>
        }
        @if (canAuto()) {
          <button type="button" class="hero__pause" (click)="togglePlay()" [attr.aria-label]="playing() ? pauseLabel() : playLabel()">
            @if (playing()) { <span class="bars"></span> } @else { <span class="tri"></span> }
          </button>
        }
      </div>
    </section>`,
  styleUrl: './hero-slider.component.scss'
})
export class HeroSliderComponent {
  slides = input.required<Slide[]>();
  label = input('');
  prevLabel = input('');
  nextLabel = input('');
  dotsLabel = input('');
  slideLabel = input('');
  pauseLabel = input('');
  playLabel = input('');

  current = signal(0);
  playing = signal(true);
  hold = signal(false);
  canAuto = signal(false);
  slide = computed(() => this.slides()[this.current()]);

  constructor() {
    const browser = isPlatformBrowser(inject(PLATFORM_ID));
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (!browser) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.canAuto.set(!reduce.matches);
      if (reduce.matches) this.playing.set(false);
      const id = setInterval(() => {
        if (this.playing() && !this.hold() && !document.hidden) this.current.update((c) => (c + 1) % this.slides().length);
      }, 6000);
      destroy.onDestroy(() => clearInterval(id));
    });
  }

  go(i: number) {
    const n = this.slides().length;
    this.current.set((i + n) % n);
    this.playing.set(false);
  }
  togglePlay() { this.playing.update((p) => !p); }
}
