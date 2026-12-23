// 👉 „Arată-mi”: turul ghidat al unui articol din manual. Deschide pagina articolului și, la fiecare pas,
// luminează pe ecran butonul de apăsat (după numele scris în pas). Nu blochează nimic: omul apasă chiar butonul
// luminat, iar turul trece singur la pasul următor; „Mai departe →” sare peste pas.
import { h } from './ui.js';
import { etichete, potrivire } from './arata-mi-etichete.mjs';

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

/** Elementul de pe ecran pentru un pas: întâi în fereastra deschisă (dacă e una), apoi în pagină. */
export function gasesteTinta(pas) {
  const nume = etichete(pas);
  if (!nume.length) return null;
  const ferestre = [...document.querySelectorAll('.modal-back')].filter(vizibil);
  const zone = [ferestre.at(-1), document].filter(Boolean);
  for (const zona of zone) {
    const elemente = [...zona.querySelectorAll(CANDIDATI)];
    for (const n of nume) {
      let best = null;
      let scor = 0;
      for (const el of elemente) {
        const s = potrivire(el.innerText || el.textContent || el.getAttribute('aria-label') || '', n);
        if (s > scor && (vizibil(el) || inMeniu(el))) {
          best = el;
          scor = s;
          if (s === 3) break;
        }
      }
      if (best) return best.closest('a, button, summary, label, select, [role="button"], [role="tab"]') || best;
    }
  }
  return null;
}

/** Pornește turul articolului a (din manual). */
export function aratami(a, ctx = {}) {
  activ?.inchide();
  const pasi = a.pasi;
  if (!pasi?.length) return null;
  // fereastra „Cum fac?” se închide: lăsăm pagina liberă
  for (const f of document.querySelectorAll('.modal-back')) if (f.querySelector('.manual-art')) f.remove();
  const unde = adresaTur(a, ctx);
  if (unde && unde !== location.pathname) {
    history.pushState(null, '', unde);
    dispatchEvent(new PopStateEvent('popstate'));
  }

  let i = 0;
  let tinta = null;
  let cautare = null;
  let urmeaza = null;
  const sidebar = () => document.querySelector('.sidebar');
  const lumina = h('div', { class: 'ghid-lumina arata-lumina' });
  const bula = h('div', { class: 'ghid-bula arata-bula', role: 'dialog', 'aria-live': 'polite', 'aria-label': 'Arată-mi' });

  const inchide = () => {
    clearInterval(cautare);
    clearTimeout(urmeaza);
    lumina.remove();
    bula.remove();
    sidebar()?.classList.remove('open');
    removeEventListener('resize', pozitie);
    removeEventListener('scroll', pozitie, true);
    removeEventListener('keydown', taste, true);
    document.removeEventListener('click', apasat, true);
    activ = null;
  };
  const mergi = (d) => {
    clearTimeout(urmeaza);
    i += d;
    if (i >= pasi.length) return inchide();
    i = Math.max(0, i);
    tinta = null;
    deseneaza();
  };
  const taste = (e) => {
    if (e.key === 'Escape') (e.stopPropagation(), inchide());
  };
  // omul a apăsat chiar butonul luminat: după ce se deschide ce trebuie, trecem la pasul următor
  const apasat = (e) => {
    if (!tinta || bula.contains(e.target) || !tinta.contains(e.target)) return;
    clearTimeout(urmeaza);
    urmeaza = setTimeout(() => (i < pasi.length - 1 ? mergi(1) : inchide()), 700);
  };

  function deseneaza() {
    const ultim = i === pasi.length - 1;
    const areNume = etichete(pasi[i]).length > 0;
    bula.replaceChildren(
      h('div', { class: 'ghid-pas' }, `👉 Arată-mi · pasul ${i + 1} din ${pasi.length}`),
      h('h3', {}, a.titlu),
      h('p', {}, text(pasi[i])),
      h('p', { class: 'arata-unde muted small' }, tinta ? '' : areNume ? 'Caut butonul pe ecran… Dacă nu apare, faceți pasul și apăsați „Mai departe”.' : 'Faceți pasul acesta, apoi apăsați „Mai departe”.'),
      h('div', { class: 'ghid-butoane' },
        h('button', { class: 'btn btn-sm', onclick: inchide }, 'Închide'),
        h('span', { style: { flex: 1 } }),
        i > 0 ? h('button', { class: 'btn btn-sm', onclick: () => mergi(-1) }, '← Înapoi') : null,
        h('button', { class: 'btn btn-sm btn-primary', onclick: () => mergi(1) }, ultim ? 'Gata 👍' : 'Mai departe →')));
    cauta();
  }

  // ținta poate apărea mai târziu (pagina se încarcă, se deschide o fereastră): o căutăm cât timp suntem la pas
  function cauta() {
    const t = gasesteTinta(pasi[i]);
    if (t !== tinta) {
      tinta = t;
      if (t) {
        const s = sidebar();
        if (s && s.contains(t) && innerWidth <= 900) s.classList.add('open');
        else s?.classList.remove('open');
        t.scrollIntoView({ block: 'center', behavior: 'smooth' });
        const mesaj = bula.querySelector('.arata-unde');
        if (mesaj) {
          const aici = t.matches('a[href]') && t.getAttribute('href') === location.pathname;
          mesaj.textContent = aici ? '✓ Sunteți deja pe pagina aceasta: apăsați „Mai departe”.' : '👆 Apăsați butonul luminat (sau „Mai departe”).';
        }
      } else {
        const mesaj = bula.querySelector('.arata-unde');
        if (mesaj) mesaj.textContent = 'Caut butonul pe ecran… Dacă nu apare, faceți pasul și apăsați „Mai departe”.';
      }
    }
    pozitie();
  }

  function pozitie() {
    if (!tinta || !tinta.isConnected) {
      if (tinta) tinta = null;
      lumina.style.display = 'none';
      Object.assign(bula.style, { transform: 'none', left: '', top: '', right: '16px', bottom: '16px' });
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

  (document.fullscreenElement || document.body).append(lumina, bula);
  addEventListener('resize', pozitie);
  addEventListener('scroll', pozitie, true);
  addEventListener('keydown', taste, true);
  document.addEventListener('click', apasat, true);
  cautare = setInterval(cauta, 400);
  deseneaza();
  activ = { inchide };
  return activ;
}
