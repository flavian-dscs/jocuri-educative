// 👉 „Arată-mi”: turul ghidat al unui articol din manual. Deschide pagina articolului și, la fiecare pas,
// luminează pe ecran butonul de apăsat (după numele scris în pas). Nu blochează nimic: omul apasă chiar butonul
// luminat, iar turul trece singur la pasul următor; „Mai departe →” sare peste pas.
import { h } from './ui.js';
import { etichete, scorElement, semne } from './arata-mi-etichete.mjs';

const CANDIDATI = 'button, a, summary, label, select, [role="button"], [role="tab"], .nav-title, .nav-sub, legend, h2, h3, th';
const text = (s) => String(s).split(/\*\*(.+?)\*\*/g).map((p, i) => (i % 2 ? h('b', {}, p) : p));

let activ = null;
export const turActiv = () => !!activ;

/** Adresa de pornire a articolului: școala o știm; clasa, după ultima clasă deschisă; elevul, nu. */
export function adresaTur(a, ctx = {}) {
  for (const p of a.pagini || []) {
    let u = p;
    if (u.includes(':orgId')) {
      if (!ctx.orgId) continue;
      u = u.replace(':orgId', ctx.orgId);
    }
    if (u.startsWith('/clasa/:id')) {
      const id = ctx.orgId && Number(localStorage.getItem(`je:clasa:${ctx.orgId}`));
      if (!id) continue;
      u = u.replace(':id', id);
    }
    if (!u.includes(':')) return u;
  }
  return null;
}

const vizibil = (el) => {
  if (!el.isConnected || el.closest('.ghid-bula, .arata-bula, [hidden]')) return false;
  const r = el.getClientRects();
  if (!r.length) return false;
  const s = getComputedStyle(el);
  return s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0.05;
};
const inMeniu = (el) => el.closest('.sidebar');

/** Elementul de pe ecran cu unul dintre numele date: întâi în fereastra deschisă (dacă e una), apoi în pagină. */
export function gasesteDupaNume(nume) {
  if (!nume?.length) return null;
  const ferestre = [...document.querySelectorAll('.modal-back')].filter(vizibil);
  const zone = [ferestre.at(-1), document].filter(Boolean);
  for (const zona of zone) {
    const elemente = [...zona.querySelectorAll(CANDIDATI)];
    for (const n of nume) {
      let best = null;
      let scor = 0;
      for (const el of elemente) {
        // textContent prinde și numele ascunse pe telefon (butoanele care rămân doar cu iconița)
        const s = scorElement(el.innerText || el.getAttribute('aria-label') || '', el.textContent || '', n);
        if (s > scor && (vizibil(el) || inMeniu(el))) {
          best = el;
          scor = s;
          if (s >= 3 + (semne(n) ? 0.5 : 0)) break;
        }
      }
      if (best) return best.closest('a, button, summary, label, select, [role="button"], [role="tab"]') || best;
    }
  }
  return null;
}
/** Elementul de pe ecran pentru un pas scris al unui articol. */
export const gasesteTinta = (pas) => gasesteDupaNume(etichete(pas));

const tintaPas = (p) => {
  if (p.centru) return null;
  if (p.selector) return [...document.querySelectorAll(p.selector)].find((el) => vizibil(el) || inMeniu(el)) || null;
  return gasesteDupaNume(p.nume ?? etichete(p.text));
};
const cuNume = (p) => !!(p.selector || (p.nume ?? etichete(p.text)).length);
const adresa = (p) => (typeof p.adresa === 'function' ? p.adresa() : p.adresa);

/** Pornește turul articolului a (din manual). */
export function aratami(a, ctx = {}) {
  if (!a.pasi?.length) return null;
  // fereastra „Cum fac?” se închide: lăsăm pagina liberă
  for (const f of document.querySelectorAll('.modal-back')) if (f.querySelector('.manual-art')) f.remove();
  return pornesteTur(a.pasi.map((text, i) => ({ titlu: a.titlu, text, adresa: i === 0 ? adresaTur(a, ctx) : null })), {
    antet: (i, n) => `👉 Arată-mi · pasul ${i + 1} din ${n}`,
    eticheta: 'Arată-mi',
  });
}

/**
 * Turul ghidat, pas cu pas. Un pas: { titlu, text (cu **îngroșat**), nume?: [butoane], selector?, adresa? (sau funcție),
 * centru? (bula la mijloc, fără țintă), apasa? (false: apăsarea țintei nu trece la pasul următor), laApasare?(tur)
 * (în locul apăsării), indiciu? (rândul de sub text), butoane?(tur) }.
 */
export function pornesteTur(pasi, { antet = (i, n) => `${i + 1} din ${n}`, eticheta = 'Ghid', laInchidere } = {}) {
  activ?.inchide();
  if (!pasi?.length) return null;
  let i = 0;
  let tinta = null;
  let cautare = null;
  let urmeaza = null;
  const sidebar = () => document.querySelector('.sidebar');
  const umbra = h('div', { class: 'ghid-umbra' });
  const lumina = h('div', { class: 'ghid-lumina arata-lumina' });
  const bula = h('div', { class: 'ghid-bula arata-bula', role: 'dialog', 'aria-live': 'polite', 'aria-label': eticheta });

  const inchide = () => {
    clearInterval(cautare);
    clearTimeout(urmeaza);
    umbra.remove();
    lumina.remove();
    bula.remove();
    sidebar()?.classList.remove('open');
    removeEventListener('resize', pozitie);
    removeEventListener('scroll', pozitie, true);
    removeEventListener('keydown', taste, true);
    document.removeEventListener('click', apasat, true);
    activ = null;
    laInchidere?.();
  };
  const mergi = (d) => {
    clearTimeout(urmeaza);
    i += d;
    if (i >= pasi.length) return inchide();
    i = Math.max(0, i);
    tinta = null;
    deseneaza();
  };
  const tur = { inchide, mergi, pas: () => i };
  const taste = (e) => {
    if (e.key === 'Escape' && !document.querySelector('.ghid-vitrina')) (e.stopPropagation(), inchide());
  };
  // omul a apăsat chiar butonul luminat: după ce se deschide ce trebuie, trecem la pasul următor
  const apasat = (e) => {
    if (!tinta || bula.contains(e.target) || !tinta.contains(e.target)) return;
    const p = pasi[i];
    if (p.laApasare) {
      e.preventDefault();
      e.stopPropagation();
      return p.laApasare(tur);
    }
    if (p.apasa === false) return;
    clearTimeout(urmeaza);
    urmeaza = setTimeout(() => (i < pasi.length - 1 ? mergi(1) : inchide()), 700);
  };

  function deseneaza() {
    const p = pasi[i];
    const ultim = i === pasi.length - 1;
    const u = adresa(p);
    if (u && u !== location.pathname) {
      history.pushState(null, '', u);
      dispatchEvent(new PopStateEvent('popstate'));
    }
    bula.classList.toggle('tur-centru', !!p.centru);
    umbra.style.display = p.centru ? '' : 'none';
    bula.replaceChildren(...[
      h('div', { class: 'ghid-pas' }, antet(i, pasi.length)),
      h('h3', {}, p.titlu),
      h('p', {}, text(p.text)),
      p.butoane ? h('div', { class: 'tur-extra' }, p.butoane(tur)) : null,
      h('p', { class: 'arata-unde muted small' }, mesaj(p, null)),
      h('div', { class: 'ghid-butoane' },
        h('button', { class: 'btn btn-sm', onclick: inchide }, ultim ? 'Închide' : eticheta === 'Arată-mi' ? 'Închide' : 'Sari peste'),
        h('span', { style: { flex: 1 } }),
        i > 0 ? h('button', { class: 'btn btn-sm', onclick: () => mergi(-1) }, '← Înapoi') : null,
        h('button', { class: 'btn btn-sm btn-primary', onclick: () => mergi(1) }, ultim ? 'Gata 👍' : 'Mai departe →')),
    ].filter(Boolean));
    cauta();
  }

  function mesaj(p, t) {
    if (p.centru) return '';
    if (t) {
      if (p.indiciu != null) return p.indiciu;
      const aici = t.matches('a[href]') && t.getAttribute('href') === location.pathname;
      return aici ? '✓ Sunteți deja pe pagina aceasta: apăsați „Mai departe”.' : '👆 Apăsați butonul luminat (sau „Mai departe”).';
    }
    return cuNume(p) ? 'Caut butonul pe ecran… Dacă nu apare, faceți pasul și apăsați „Mai departe”.' : 'Faceți pasul acesta, apoi apăsați „Mai departe”.';
  }

  // ținta poate apărea mai târziu (pagina se încarcă, se deschide o fereastră): o căutăm cât timp suntem la pas
  function cauta() {
    const t = tintaPas(pasi[i]);
    if (t !== tinta) {
      tinta = t;
      if (t) {
        // o pagină dintr-un grup strâns al meniului (💼 Contabilitate, 🗂️ Biroul școlii): deschidem grupul
        const g = t.closest('.nav-grup:not(.deschis)');
        if (g && !g.querySelector('.nav-grup-cap')?.contains(t)) g.dispatchEvent(new Event('deschide-grup'));
        const s = sidebar();
        if (s && s.contains(t) && innerWidth <= 900) s.classList.add('open');
        else s?.classList.remove('open');
        t.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
      const m = bula.querySelector('.arata-unde');
      if (m) m.textContent = mesaj(pasi[i], t);
    }
    pozitie();
  }

  function pozitie() {
    if (!tinta || !tinta.isConnected) {
      if (tinta) tinta = null;
      lumina.style.display = 'none';
      if (pasi[i]?.centru) Object.assign(bula.style, { right: '', bottom: '', left: '50%', top: '50%', transform: 'translate(-50%, -50%)' });
      else Object.assign(bula.style, { transform: 'none', left: '', top: '', right: '16px', bottom: '16px' });
      return;
    }
    const r = tinta.getBoundingClientRect();
    const m = 6;
    Object.assign(lumina.style, { display: '', left: `${r.left - m}px`, top: `${r.top - m}px`, width: `${r.width + 2 * m}px`, height: `${r.height + 2 * m}px` });
    const b = bula.getBoundingClientRect();
    let left = r.right + 18;
    let top = r.top + r.height / 2 - b.height / 2;
    if (left + b.width > innerWidth - 12) {
      left = Math.min(innerWidth - b.width - 12, Math.max(12, r.left + r.width / 2 - b.width / 2));
      top = r.bottom + 14 + b.height > innerHeight ? r.top - b.height - 14 : r.bottom + 14;
    }
    Object.assign(bula.style, { transform: 'none', right: '', bottom: '', left: `${Math.max(12, left)}px`, top: `${Math.max(12, Math.min(innerHeight - b.height - 12, top))}px` });
  }

  (document.fullscreenElement || document.body).append(umbra, lumina, bula);
  addEventListener('resize', pozitie);
  addEventListener('scroll', pozitie, true);
  addEventListener('keydown', taste, true);
  document.addEventListener('click', apasat, true);
  cautare = setInterval(cauta, 400);
  deseneaza();
  activ = tur;
  return activ;
}
