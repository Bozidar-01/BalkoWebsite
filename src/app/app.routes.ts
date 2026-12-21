import { Routes } from '@angular/router';
import { LANGS, Lang, PAGES, PageKey } from './i18n/lang';

/** Page components, loaded per page. */
const LOADERS: Record<PageKey, () => Promise<any>> = {
  home: () => import('./pages/placeholder.component').then((m) => m.PlaceholderComponent),
  stores: () => import('./pages/placeholder.component').then((m) => m.PlaceholderComponent),
  flyers: () => import('./pages/placeholder.component').then((m) => m.PlaceholderComponent),
  story: () => import('./pages/placeholder.component').then((m) => m.PlaceholderComponent),
  jobs: () => import('./pages/placeholder.component').then((m) => m.PlaceholderComponent),
  contact: () => import('./pages/placeholder.component').then((m) => m.PlaceholderComponent),
  privacy: () => import('./pages/placeholder.component').then((m) => m.PlaceholderComponent)
};

function pagesFor(lang: Lang): Routes {
  return (Object.keys(PAGES) as PageKey[]).map((page) => ({
    path: PAGES[page],
    pathMatch: 'full' as const,
    loadComponent: LOADERS[page],
    data: { lang, page }
  }));
}

/** МК at the current URLs; Albanian and English under /sq and /en. */
export const routes: Routes = [
  ...LANGS.filter((l) => l !== 'mk').map((l) => ({ path: l, children: pagesFor(l) })),
  ...pagesFor('mk'),
  { path: '**', redirectTo: '' }
];
