import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DICT } from './dict';
import { LANGS, LANG_HTML, Lang, PageKey, SITE_URL, pagePath } from './lang';

@Injectable({ providedIn: 'root' })
export class LangService {
  private doc = inject(DOCUMENT);
  private title = inject(Title);
  private meta = inject(Meta);

  readonly lang = signal<Lang>('mk');
  readonly page = signal<PageKey>('home');
  readonly t = computed(() => DICT[this.lang()]);

  /** Path to a page in the current language. */
  path(page: PageKey): string { return pagePath(this.lang(), page); }

  /** Called on every navigation: sets language, <html lang>, title, description and alternate links. */
  set(lang: Lang, page: PageKey) {
    this.lang.set(lang);
    this.page.set(page);
    const m = DICT[lang].meta[page];
    this.doc.documentElement.lang = LANG_HTML[lang];
    this.title.setTitle(m.title);
    this.meta.updateTag({ name: 'description', content: m.description });
    this.meta.updateTag({ property: 'og:title', content: m.title });
    this.meta.updateTag({ property: 'og:description', content: m.description });
    this.meta.updateTag({ property: 'og:url', content: SITE_URL + pagePath(lang, page) });
    this.meta.updateTag({ name: 'twitter:title', content: m.title });
    this.meta.updateTag({ name: 'twitter:description', content: m.description });
    this.setLinks(lang, page);
  }

  private setLinks(lang: Lang, page: PageKey) {
    const head = this.doc.head;
    head.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    const add = (attrs: Record<string, string>) => {
      const l = this.doc.createElement('link');
      Object.entries(attrs).forEach(([k, v]) => l.setAttribute(k, v));
      head.appendChild(l);
    };
    add({ rel: 'canonical', href: SITE_URL + pagePath(lang, page) });
    LANGS.forEach((l) => add({ rel: 'alternate', hreflang: LANG_HTML[l], href: SITE_URL + pagePath(l, page) }));
    add({ rel: 'alternate', hreflang: 'x-default', href: SITE_URL + pagePath('mk', page) });
  }
}
