/**
 * Open positions. Edit this list to add or close a job (ids must be unique).
 * Planned: Bozidar moves this into the admin panel so jobs can be posted without a developer.
 */
export interface Job { id: string; title: { mk: string; sq: string; en: string }; town: string }

export const JOBS: Job[] = [
  { id: 'kasier-struga', title: { mk: 'Касиер/ка', sq: 'Arkëtar/e', en: 'Cashier' }, town: 'Струга' },
  { id: 'magacioner-struga', title: { mk: 'Магационер', sq: 'Magazinier', en: 'Warehouse worker' }, town: 'Струга' },
  { id: 'vozac-struga', title: { mk: 'Возач со Ц категорија', sq: 'Shofer me kategori C', en: 'Driver (C licence)' }, town: 'Струга' },
  { id: 'kasier-ohrid', title: { mk: 'Касиер/ка', sq: 'Arkëtar/e', en: 'Cashier' }, town: 'Охрид' }
];

/** Where the form is sent. Same server by default; can point to the admin panel instead. */
export const APPLY_URL = '/api/apply';
