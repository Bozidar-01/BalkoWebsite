import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { APPLY_URL } from '../../data/jobs';
import { JobsComponent } from './jobs.component';

describe('job application form', () => {
  let c: JobsComponent;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()] });
    const fixture = TestBed.createComponent(JobsComponent);
    fixture.detectChanges();
    c = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  function fill() {
    c.set('name', 'Test Person');
    c.set('phone', '070 000 000');
    c.set('pos', 'opsta');
    c.set('town', 'Струга');
    c.set('consent', true);
  }

  it('does not send an empty form', () => {
    c.submit();
    http.expectNone(APPLY_URL);
    expect(Object.keys(c.errors()).sort()).toEqual(['consent', 'name', 'phone', 'pos', 'town']);
  });

  it('rejects a bad email and a CV that is not PDF or Word', () => {
    fill();
    c.set('email', 'not-an-email');
    c.cv.set(new File(['x'], 'cv.exe'));
    c.submit();
    http.expectNone(APPLY_URL);
    expect(Object.keys(c.errors()).sort()).toEqual(['cv', 'email']);
  });

  it('sends a complete application and shows the confirmation', () => {
    fill();
    c.submit();
    const req = http.expectOne(APPLY_URL);
    expect(req.request.method).toBe('POST');
    expect((req.request.body as FormData).get('name')).toBe('Test Person');
    req.flush({ ok: true });
    expect(c.status()).toBe('sent');
  });

  it('shows an error when the server fails', () => {
    fill();
    c.submit();
    http.expectOne(APPLY_URL).flush({ ok: false }, { status: 502, statusText: 'Bad Gateway' });
    expect(c.status()).toBe('error');
    expect(c.error()).toBeTruthy();
  });
});
