import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../../i18n/lang.service';
import { PARTNERS_URL } from '../../i18n/lang';
import { IconComponent } from '../../shared/icon.component';
import { FollowStripComponent } from '../../shared/follow-strip.component';

const OFFICE_MAP = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Наум Наумовски Борче 3, 6330 Струга');

const T = {
  mk: { title: 'Контакт', intro: 'Централна канцеларија на БАЛКО Маркети во Струга.', address: 'Адреса', addr: 'Наум Наумовски Борче бр.3, 6330 Струга',
    phone: 'Телефон', email: 'Е-пошта', hoursL: 'Работно време на канцеларијата', hours: 'Понеделник – сабота, 08:00 – 15:00', call: 'Јави се', dir: 'Насоки',
    mapAlt: 'Локација на канцеларијата во Струга', mapCap: 'БАЛКО · Централна канцеларија', mapOpen: 'Отвори во Google Maps ›', lake: 'Охридско Езеро',
    who: 'Кому да се обратите',
    tiles: [{ t: 'Прашање за маркет', p: 'За асортиман, работно време или нарачка, најбрзо е директно со маркетот кај вас.', b: 'Најди маркет' },
      { t: 'Работа кај нас', p: 'Отворени позиции и пријава со CV за сите наши маркети и магацинот.', b: 'Вработување' },
      { t: 'Партнери и добавувачи', p: 'Соработка, дистрибуција и производи BALKO се во надлежност на БАЛКО Компани.', b: 'balko.com.mk' }],
    social: 'Најбрзо одговараме на социјалните мрежи — пишете ни порака.' },
  sq: { title: 'Kontakt', intro: 'Zyra qendrore e BALKO Marketi në Strugë.', address: 'Adresa', addr: 'Naum Naumovski Borçe nr.3, 6330 Strugë',
    phone: 'Telefoni', email: 'E-mail', hoursL: 'Orari i zyrës', hours: 'E hënë – e shtunë, 08:00 – 15:00', call: 'Telefono', dir: 'Udhëzime',
    mapAlt: 'Vendndodhja e zyrës në Strugë', mapCap: 'BALKO · Zyra qendrore', mapOpen: 'Hape në Google Maps ›', lake: 'Liqeni i Ohrit',
    who: 'Kujt t’i drejtoheni',
    tiles: [{ t: 'Pyetje për një market', p: 'Për asortimentin, orarin ose porosi, më shpejt është drejtpërdrejt me marketin tuaj.', b: 'Gjej marketin' },
      { t: 'Puno me ne', p: 'Pozita të hapura dhe aplikim me CV për të gjitha marketet tona dhe depon.', b: 'Punësim' },
      { t: 'Partnerë dhe furnitorë', p: 'Bashkëpunimi, shpërndarja dhe produktet BALKO janë në përgjegjësi të BALKO Kompani.', b: 'balko.com.mk' }],
    social: 'Përgjigjemi më shpejt në rrjetet sociale — na shkruani një mesazh.' },
  en: { title: 'Contact', intro: 'BALKO Marketi head office in Struga.', address: 'Address', addr: 'Naum Naumovski Borche 3, 6330 Struga',
    phone: 'Phone', email: 'Email', hoursL: 'Office hours', hours: 'Monday – Saturday, 08:00 – 15:00', call: 'Call', dir: 'Directions',
    mapAlt: 'Location of the office in Struga', mapCap: 'BALKO · Head office', mapOpen: 'Open in Google Maps ›', lake: 'Lake Ohrid',
    who: 'Who to contact',
    tiles: [{ t: 'A question about a store', p: 'For products, opening hours or an order, it’s quickest to contact your store directly.', b: 'Find a store' },
      { t: 'Work with us', p: 'Open positions and applying with your CV, for all our markets and the warehouse.', b: 'Careers' },
      { t: 'Partners and suppliers', p: 'Partnerships, distribution and BALKO products are handled by BALKO Kompani.', b: 'balko.com.mk' }],
    social: 'We reply fastest on social media — send us a message.' }
};

@Component({
  selector: 'app-contact',
  imports: [RouterLink, IconComponent, FollowStripComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="wrap intro">
      <h1 class="h1">{{ t().title }}</h1>
      <p class="lead">{{ t().intro }}</p>
    </section>
    <section class="wrap office">
      <div>
        <div class="row"><span class="ic"><app-icon name="pin" /></span><div><span class="k">{{ t().address }}</span><span class="v">{{ t().addr }}</span></div></div>
        <div class="row"><span class="ic"><app-icon name="phone" /></span><div><span class="k">{{ t().phone }}</span><span class="v"><a href="tel:+38946784295">+389 46 784 295</a> · <a href="tel:+38946784185">+389 46 784 185</a></span></div></div>
        <div class="row"><span class="ic"><app-icon name="mail" /></span><div><span class="k">{{ t().email }}</span><span class="v"><a href="mailto:info&#64;balkomarketi.com">info&#64;balkomarketi.com</a></span></div></div>
        <div class="row"><span class="ic"><app-icon name="clock" /></span><div><span class="k">{{ t().hoursL }}</span><span class="v">{{ t().hours }}</span></div></div>
        <div class="acts">
          <a class="btn" href="tel:+38946784295">{{ t().call }}</a>
          <a class="btn btn--ghost" [href]="map" target="_blank" rel="noopener">{{ t().dir }}</a>
        </div>
      </div>
      <!-- Drawn map: nothing is loaded from Google until the visitor clicks. -->
      <a class="map" [href]="map" target="_blank" rel="noopener" [attr.aria-label]="t().mapAlt + ' — ' + t().mapOpen">
        <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M0 300 C140 280 220 300 320 290 S520 270 600 280 L600 400 L0 400 Z" fill="#cfe0e8"/>
          <path d="M282 0 C286 90 300 190 312 292" stroke="#cfe0e8" stroke-width="22" fill="none"/>
          <path d="M40 0 L140 400 M0 120 L600 150 M420 0 L450 290 M0 230 L600 210" stroke="#fff" stroke-width="10" fill="none"/>
        </svg>
        <span class="map__lake" aria-hidden="true">{{ t().lake }}</span>
        <span class="map__pin" aria-hidden="true"><svg width="44" height="56" viewBox="0 0 24 30"><path d="M12 29s-10-9-10-17a10 10 0 0 1 20 0c0 8-10 17-10 17z" fill="#e2252f"/><circle cx="12" cy="12" r="4" fill="#fff"/></svg></span>
        <span class="map__cap"><strong>{{ t().mapCap }}</strong><span>{{ t().mapOpen }}</span></span>
      </a>
    </section>
    <section class="band">
      <div class="wrap who">
        <h2 class="h2 who__h">{{ t().who }}</h2>
        <div class="tiles">
          <div class="tile"><h3>{{ t().tiles[0].t }}</h3><p>{{ t().tiles[0].p }}</p><a class="btn" [routerLink]="i18n.path('stores')">{{ t().tiles[0].b }}</a></div>
          <div class="tile"><h3>{{ t().tiles[1].t }}</h3><p>{{ t().tiles[1].p }}</p><a class="btn" [routerLink]="i18n.path('jobs')">{{ t().tiles[1].b }}</a></div>
          <div class="tile"><h3>{{ t().tiles[2].t }}</h3><p>{{ t().tiles[2].p }}</p><a class="btn btn--ghost" [href]="partners" target="_blank" rel="noopener">{{ t().tiles[2].b }}</a></div>
        </div>
        <p class="social">{{ t().social }}</p>
        <app-follow-strip />
      </div>
    </section>`,
  styles: `
    :host { display: block; }
    .intro { padding-top: 48px; padding-bottom: 36px; }
    .lead { margin-top: 10px; }
    .office { padding-bottom: 56px; display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 40px; align-items: stretch; }
    .row { display: flex; gap: 16px; align-items: center; padding: 16px 0; border-bottom: 1px solid var(--line-soft); }
    .ic { flex: none; width: 44px; height: 44px; border-radius: 50%; background: var(--red); color: #fff; display: grid; place-items: center; }
    .k { display: block; font-size: 13px; font-weight: 700; color: var(--muted); text-transform: uppercase; }
    .v { display: block; font-size: 18px; font-weight: 800; margin-top: 2px; }
    .acts { display: flex; gap: 10px; margin-top: 22px; }
    .acts .btn { min-height: 50px; padding: 0 22px; }
    .map { position: relative; display: block; min-height: 400px; border-radius: var(--radius); overflow: hidden; background: #ecebe6; color: var(--ink); }
    .map > svg { position: absolute; inset: 0; width: 100%; height: 100%; }
    .map__pin svg { display: block; }
    .map__lake { position: absolute; right: 8%; bottom: 10%; font-size: 13px; font-weight: 700; font-style: italic; color: #5d7f8f; }
    .map__pin { position: absolute; left: 50%; top: 44%; transform: translate(-50%, -100%); }
    .map__cap { position: absolute; left: 20px; bottom: 20px; background: #fff; border-radius: var(--radius-s); padding: 12px 16px; font-size: 14px; display: flex; flex-direction: column; box-shadow: 0 1px 4px rgba(0, 0, 0, .12); }
    .map__cap span { color: var(--red); font-weight: 800; font-size: 13px; margin-top: 2px; }
    .map:hover .map__cap { outline: 2px solid var(--red); }
    .who { padding-top: 56px; padding-bottom: 64px; }
    .who__h { margin-bottom: 20px; }
    .tiles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
    .tile { background: #fff; border-radius: var(--radius); padding: 24px; display: flex; flex-direction: column; align-items: flex-start; }
    .tile h3 { font-size: 18px; }
    .tile p { margin: 8px 0 18px; font-size: 14px; line-height: 1.6; color: #4a4a46; flex: 1; }
    .social { margin: 32px 0 12px; font-weight: 600; }
    @media (max-width: 900px) {
      .intro { padding-top: 18px; padding-bottom: 8px; }
      .lead { font-size: 15px; }
      .office { grid-template-columns: minmax(0, 1fr); gap: 20px; padding-bottom: 28px; }
      .v { font-size: 16px; }
      .acts .btn { flex: 1; }
      .map { min-height: 220px; }
      .who { padding-top: 28px; padding-bottom: 32px; }
      .tiles { grid-template-columns: minmax(0, 1fr); gap: 10px; }
      .tile { padding: 18px; }
      .social { margin-top: 20px; font-size: 14px; }
    }`
})
export class ContactComponent {
  i18n = inject(LangService);
  t = computed(() => T[this.i18n.lang()]);
  map = OFFICE_MAP;
  partners = PARTNERS_URL;
}
