import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { LangService } from '../../i18n/lang.service';
import { IconComponent } from '../../shared/icon.component';
import { APPLY_URL, JOBS } from '../../data/jobs';
import { STORES, townName } from '../../data/stores';
import { PREVIEW } from '../../preview';
import { JOBS_T } from './jobs.i18n';

const MAX_CV = 5 * 1024 * 1024;
const GENERAL = 'opsta';
const empty = () => ({ name: '', phone: '', email: '', pos: '', town: '', msg: '', consent: false, website: '' });
type Field = 'name' | 'phone' | 'email' | 'pos' | 'town' | 'consent' | 'cv';

@Component({
  selector: 'app-jobs',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './jobs.component.html',
  styleUrl: './jobs.component.scss'
})
export class JobsComponent {
  i18n = inject(LangService);
  private http = inject(HttpClient);
  t = computed(() => JOBS_T[this.i18n.lang()]);
  formEl = viewChild<ElementRef<HTMLElement>>('formBox');
  preview = PREVIEW;

  f = signal(empty());
  cv = signal<File | null>(null);
  tried = signal(false);
  status = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');
  error = signal('');
  /** Phones: the form opens as its own view (approved mobile design). */
  formOpen = signal(false);
  sentTo = signal({ pos: '', phone: '' });

  jobs = computed(() => {
    const lang = this.i18n.lang();
    return JOBS.map((j) => ({ id: j.id, title: j.title[lang], town: townName(j.town, lang), townKey: j.town }));
  });
  towns = computed(() => {
    const lang = this.i18n.lang();
    return [...new Set(STORES.map((s) => s.town))].map((k) => ({ key: k, name: townName(k, lang) }));
  });
  posLabel = computed(() => {
    const p = this.f().pos;
    if (p === GENERAL) return this.t()['general'];
    const j = this.jobs().find((x) => x.id === p);
    return j ? `${j.title} · ${j.town}` : '';
  });

  errors = computed(() => {
    const f = this.f(), cv = this.cv(), t = this.t();
    const e: Partial<Record<Field, string>> = {};
    if (!f.name.trim()) e.name = t['eName'];
    if (f.phone.replace(/[^\d]/g, '').length < 6) e.phone = t['ePhone'];
    if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = t['eEmail'];
    if (!f.pos) e.pos = t['ePos'];
    if (!f.town) e.town = t['eTown'];
    if (!f.consent) e.consent = t['eConsent'];
    if (cv && !/\.(pdf|docx?)$/i.test(cv.name)) e.cv = t['eCvType'];
    else if (cv && cv.size > MAX_CV) e.cv = t['eCvSize'];
    return e;
  });
  err(k: Field) { return this.tried() || (k === 'cv' && this.cv()) ? this.errors()[k] ?? '' : ''; }

  set<K extends keyof ReturnType<typeof empty>>(k: K, v: ReturnType<typeof empty>[K]) {
    this.f.update((f) => ({ ...f, [k]: v }));
  }
  pickCv(input: HTMLInputElement) { this.cv.set(input.files?.[0] ?? null); }
  clearCv(input: HTMLInputElement) { input.value = ''; this.cv.set(null); }

  apply(id: string, townKey?: string) {
    this.f.update((f) => ({ ...f, pos: id, town: townKey ?? f.town }));
    this.status.set('idle');
    this.formOpen.set(true);
    setTimeout(() => this.formEl()?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }
  general() { this.apply(GENERAL); }
  backToList() { this.formOpen.set(false); window.scrollTo({ top: 0 }); }

  submit() {
    this.tried.set(true);
    if (Object.keys(this.errors()).length) {
      this.error.set(this.t()['eFix']);
      setTimeout(() => (document.querySelector('.form [aria-invalid="true"]') as HTMLElement | null)?.focus());
      return;
    }
    const f = this.f();
    this.error.set('');
    this.status.set('sending');
    const done = () => {
      this.sentTo.set({ pos: this.posLabel(), phone: f.phone });
      this.status.set('sent');
      this.formEl()?.nativeElement.scrollIntoView({ block: 'start' });
    };
    if (PREVIEW) { setTimeout(done, 600); return; }
    const body = new FormData();
    body.append('name', f.name.trim());
    body.append('phone', f.phone.trim());
    body.append('email', f.email.trim());
    body.append('position', this.posLabel());
    body.append('town', f.town);
    body.append('message', f.msg.trim());
    body.append('consent', String(f.consent));
    body.append('website', f.website);
    body.append('lang', this.i18n.lang());
    const cv = this.cv();
    if (cv) body.append('cv', cv, cv.name);
    this.http.post<{ ok: boolean }>(APPLY_URL, body).subscribe({
      next: (r) => (r?.ok ? done() : this.fail()),
      error: (e) => this.fail(e?.status === 429 ? this.t()['errMany'] : e?.error?.error === 'cv_type' ? this.t()['eCvType'] : e?.error?.error === 'cv_too_big' ? this.t()['eCvSize'] : undefined)
    });
  }
  private fail(msg?: string) { this.status.set('error'); this.error.set(msg ?? this.t()['errSend']); }

  reset() {
    this.f.set(empty());
    this.cv.set(null);
    this.tried.set(false);
    this.status.set('idle');
    this.error.set('');
    this.formOpen.set(false);
  }
}
