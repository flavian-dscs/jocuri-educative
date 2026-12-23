// Ghidul de pornire: un tur scurt prin meniu, la prima intrare a fiecărui profesor pe acest dispozitiv.
// Fiecare pas evidențiază un element din pagină; pașii al căror element lipsește se sar.
import { h } from './ui.js';

const PASI = [
  { titlu: '👋 Bun venit!', text: 'În două minute îți arăt unde sunt lucrurile importante. Poți închide ghidul oricând și îl poți porni din nou de la butonul „❓ Ghid” din dreapta sus.' },
  { tinta: '.nav-clasa .nav-title', titlu: '🏫 Clasa mea', text: 'Aici, în stânga, e tot ce ai nevoie pentru clasa ta, grupat pe trei: pe tablă, lecții și teme, rapoarte și părinți.' },
  { tinta: '.nav-clasa a.nav-link', titlu: '▶ Jocurile pe tablă', text: 'Pe pagina clasei alegi un joc, împarți clasa în două echipe și pornești. Copiii primesc bănuți și XP, iar tu vezi ce au greșit.' },
  { tinta: '.nav-clasa a[href$="/azi"]', titlu: '📋 Ce facem azi', text: 'Planul zilei, pe tablă: copiii văd ce urmează. Un pas poate deschide direct un joc, o poveste sau steluțele.' },
  { tinta: '.nav-clasa a[href$="/teme"]', titlu: '📝 Teme pentru acasă', text: 'Alegi lecția și primești un link pentru părinți. Copiii rezolvă acasă, pe telefon sau calculator, fără cont.' },
  { tinta: '.nav-clasa a[href$="/raport"]', titlu: '📊 Ce le e greu', text: 'Raportul îți arată lecțiile la care clasa greșește cel mai des, ca să știi ce reiei.' },
  { tinta: 'a[href$="/profesori"]', titlu: '🎓 Profesorii școlii', text: 'Ca director, adaugi aici profesorii. Fiecare primește un email cu un link ca să-și aleagă parola.' },
  { tinta: '.bara-sus .scris', titlu: '🔍 Scrisul', text: 'Faci scrisul mai mare sau mai mic, oriunde. „Ușor de citit” ajută copiii cu dislexie, iar „Contrast” ajută pe tablele cu imagine slabă.' },
  { tinta: 'a[href="/invita"]', titlu: '🤝 Invită un coleg', text: 'Trimite-i unui coleg din altă școală o invitație: școala lui primește 45 de zile gratuite.' },
  { tinta: 'a[href="/adeverinta"]', titlu: '🎖️ Adeverință pentru portofoliu', text: 'La sfârșitul semestrului sau al anului îți tipărești activitatea de pe platformă, cu cod de verificare.' },
  { titlu: '🎉 Gata!', text: 'Asta e tot. Pe tabla clasei, jocurile merg și dacă pică internetul. Spor la ore!' },
];

const cheie = (userId) => `je:ghid:${userId}`;
export const ghidVazut = (userId) => localStorage.getItem(cheie(userId)) === '1';

let activ = null;
export function pornesteGhid(userId) {
  activ?.inchide();
  const pasi = PASI.filter((p) => !p.tinta || document.querySelector(p.tinta));
  let i = 0;
  const sidebar = document.querySelector('.sidebar');
  const umbra = h('div', { class: 'ghid-umbra' });
  const lumina = h('div', { class: 'ghid-lumina' });
  const bula = h('div', { class: 'ghid-bula', role: 'dialog', 'aria-live': 'polite' });
  const inchide = () => {
    localStorage.setItem(cheie(userId), '1');
    umbra.remove();
    lumina.remove();
    bula.remove();
    sidebar?.classList.remove('open');
    removeEventListener('resize', arata);
    removeEventListener('keydown', taste);
    activ = null;
  };
  const taste = (e) => {
    if (e.key === 'Escape') inchide();
    if (e.key === 'ArrowRight') mergi(1);
    if (e.key === 'ArrowLeft') mergi(-1);
  };
  const mergi = (d) => {
    i += d;
    if (i >= pasi.length) return inchide();
    i = Math.max(0, i);
    arata();
  };
  function arata() {
    const p = pasi[i];
    const t = p.tinta ? document.querySelector(p.tinta) : null;
    // pe ecran mic, meniul din stânga e ascuns: îl deschidem cât arătăm ceva din el
    if (t && sidebar?.contains(t)) sidebar.classList.add('open');
    else sidebar?.classList.remove('open');
    t?.scrollIntoView({ block: 'nearest' });
    bula.replaceChildren(
      h('div', { class: 'ghid-pas' }, `${i + 1} din ${pasi.length}`),
      h('h3', {}, p.titlu),
      h('p', {}, p.text),
      h('div', { class: 'ghid-butoane' },
        h('button', { class: 'btn btn-sm', onclick: inchide }, i === pasi.length - 1 ? 'Închide' : 'Sari peste ghid'),
        h('span', { style: { flex: 1 } }),
        i > 0 ? h('button', { class: 'btn btn-sm', onclick: () => mergi(-1) }, '← Înapoi') : null,
        h('button', { class: 'btn btn-sm btn-primary', onclick: () => mergi(1) }, i === pasi.length - 1 ? 'Am înțeles 👍' : 'Mai departe →')));
    requestAnimationFrame(() => {
      if (!t) {
        lumina.style.display = 'none';
        umbra.style.display = '';
        Object.assign(bula.style, { left: '50%', top: '50%', transform: 'translate(-50%, -50%)' });
        return;
      }
      const r = t.getBoundingClientRect();
      const m = 6;
      umbra.style.display = 'none';
      Object.assign(lumina.style, { display: '', left: `${r.left - m}px`, top: `${r.top - m}px`, width: `${r.width + 2 * m}px`, height: `${r.height + 2 * m}px` });
      const b = bula.getBoundingClientRect();
      let left = r.right + 18;
      let top = r.top + r.height / 2 - b.height / 2;
      if (left + b.width > innerWidth - 12) {
        left = Math.min(innerWidth - b.width - 12, Math.max(12, r.left + r.width / 2 - b.width / 2));
        top = r.bottom + 14 + b.height > innerHeight ? r.top - b.height - 14 : r.bottom + 14;
      }
      Object.assign(bula.style, { transform: 'none', left: `${Math.max(12, left)}px`, top: `${Math.max(12, Math.min(innerHeight - b.height - 12, top))}px` });
    });
  }
  document.body.append(umbra, lumina, bula);
  addEventListener('resize', arata);
  addEventListener('keydown', taste);
  arata();
  activ = { inchide };
}

/** La prima intrare: pornește singur după ce s-a încărcat meniul clasei. */
export function ghidLaPrimaIntrare(userId) {
  if (ghidVazut(userId) || activ) return;
  // nu peste un joc pornit la tablă: ghidul apare la următoarea intrare, când nu se joacă
  setTimeout(() => !ghidVazut(userId) && !activ && document.querySelector('.sidebar') && !document.querySelector('.play-stage') && pornesteGhid(userId), 1500);
}
