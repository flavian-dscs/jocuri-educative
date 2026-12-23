// 📘 Ajutorul din aplicația pentru acasă: articolele manualului pentru părinți (public/js/manual/art-familie.js), cu căutare
// și „▶️ Vezi clipul”. Se deschide din zona părintelui („📘 Ajutor”) și de pe ecranul de intrare („📘 Cum încep?”), deci
// merge și fără cont: articolele sunt fișiere ale aplicației, iar clipurile vin din /manual/clipuri/ (doar la apăsare).
import { h } from './ui.js';
import ARTICOLE from './manual/art-familie.js';
import { DOSAR_CLIPURI } from './manual/clipuri.mjs';

const text = (s) => String(s).split(/\*\*(.+?)\*\*/g).map((p, i) => (i % 2 ? h('b', {}, p) : p));
const fara = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const cuvinte = (s) => fara(s).split(/[^a-z0-9]+/).filter((w) => w.length >= 3).map((w) => w.slice(0, 5));

let stil = null;
const puneStilul = () => (stil ||= document.head.appendChild(h('link', { rel: 'stylesheet', href: '/css/ajutor-familie.css' })));

let lista = null;
/** Clipurile manualului (index.json), cerute o singură dată. */
const clipuri = () =>
  (lista ||= fetch(`${DOSAR_CLIPURI}index.json`, { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : {}))
    .then((x) => x.clipuri || {})
    .catch(() => ((lista = null), {})));

/** Articolele care se potrivesc cu ce s-a scris, cele mai bune întâi. */
export function cautaAjutor(q) {
  const t = [...new Set(cuvinte(q))];
  if (!t.length) return ARTICOLE;
  return ARTICOLE.map((a) => {
    const titlu = new Set(cuvinte(a.titlu));
    const chei = new Set(cuvinte(a.cuvinte));
    const corp = new Set(cuvinte([...a.pasi, ...a.note].join(' ')));
    return { a, scor: t.reduce((s, w) => s + (titlu.has(w) ? 4 : 0) + (chei.has(w) ? 2 : 0) + (corp.has(w) ? 1 : 0), 0) };
  }).filter((x) => x.scor >= 2).sort((x, y) => y.scor - x.scor).map((x) => x.a);
}

/** Playerul clipului, peste ecran: video cu controale și pașii dedesubt (apăsați un pas ca să săriți la el). */
function deschideClip(a, clip) {
  const video = h('video', { controls: true, playsInline: true, preload: 'metadata', src: `${DOSAR_CLIPURI}${clip.fisier}?v=${clip.hash}`, 'aria-label': `Clipul: ${a.titlu}` });
  const pasi = clip.pasi || [];
  const randuri = pasi.map((p) => h('li', { tabindex: 0, onclick: () => sari(p), onkeydown: (e) => e.key === 'Enter' && sari(p) }, text(p.text)));
  const sari = (p) => {
    video.currentTime = p.t + 0.05;
    video.play().catch(() => {});
  };
  video.addEventListener('timeupdate', () => {
    let i = -1;
    for (let k = 0; k < pasi.length; k++) if (video.currentTime + 0.05 >= pasi[k].t) i = k;
    randuri.forEach((r, k) => r.classList.toggle('activ', k === i));
  });
  const mesaj = h('p', { class: 'f-mic' }, 'Apăsați ▶ ca să porniți clipul. E făcut pe o familie de probă, deci numele diferă de ale dumneavoastră.');
  video.addEventListener('error', () => (mesaj.textContent = 'Clipul nu s-a putut încărca (fără internet?). Pașii sunt scriși mai jos.'));
  const inchide = () => {
    removeEventListener('keydown', esc, true);
    video.pause();
    video.removeAttribute('src');
    video.load();
    el.remove();
  };
  const esc = (e) => e.key === 'Escape' && !document.fullscreenElement && (e.stopPropagation(), inchide());
  const el = h('div', { class: 'aj-clip', role: 'dialog', 'aria-label': a.titlu, onclick: (e) => e.target === el && inchide() },
    h('div', { class: 'aj-clip-cutie' },
      h('div', { class: 'aj-clip-cap' }, h('b', {}, `▶️ ${a.titlu}`), h('button', { class: 'btn-mic', 'aria-label': 'Închide', onclick: inchide }, '✕')),
      video, mesaj, pasi.length ? h('ol', { class: 'aj-clip-pasi' }, randuri) : null));
  addEventListener('keydown', esc, true);
  document.body.append(el);
  setTimeout(() => video.focus(), 50);
}

/** Un articol: pașii, notele și (dacă are) butonul clipului. */
function articol(a, deschis) {
  const butoane = h('div', { class: 'aj-butoane' });
  if (a.pasi.length) clipuri().then((c) => c[a.id] && butoane.append(h('button', { class: 'f-btn albastru', onclick: () => deschideClip(a, c[a.id]) }, '▶️ Vezi clipul')));
  return h('details', { class: 'aj-art', id: `aj-${a.id}`, open: deschis || null },
    h('summary', {}, a.titlu),
    a.pasi.length ? h('ol', {}, a.pasi.map((p) => h('li', {}, text(p)))) : null,
    a.note.length ? h('ul', {}, a.note.map((n) => h('li', {}, text(n)))) : null,
    butoane);
}

/**
 * Ecranul „📘 Ajutor”. u: { pagina, card, inapoi, inapoiText } din familie.js; idArticol: articolul de deschis direct.
 */
export function ajutorFamilie(u, idArticol = null) {
  puneStilul();
  const caut = h('input', { type: 'search', class: 'aj-cauta', placeholder: 'Ce vreți să faceți? De ex. „PIN”, „timpul pe zi”, „prieteni”', 'aria-label': 'Căutați în ajutor' });
  const rezultat = h('div', { class: 'aj-lista' });
  const arata = () => {
    const gasite = cautaAjutor(caut.value);
    rezultat.replaceChildren(...(gasite.length
      ? gasite.map((a) => articol(a, a.id === idArticol || (caut.value.trim() && gasite.length === 1)))
      : [h('p', { class: 'f-mic' }, 'N-am găsit nimic. Scrieți altfel, întrebați-l pe Kooli sau scrieți-ne la contact@digitalitysmart.ro.')]));
  };
  caut.addEventListener('input', arata);
  arata();
  u.pagina(
    h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: u.inapoi }, '←'), h('div', { class: 'nume' }, '📘 Ajutor', h('small', {}, 'Cum folosiți aplicația pentru acasă'))),
    u.card(caut, h('p', { class: 'f-mic' }, `${ARTICOLE.length} întrebări, pas cu pas. La cele importante, „▶️ Vezi clipul” arată pașii pe ecran.`), rezultat),
    h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: u.inapoi }, u.inapoiText || '← Înapoi')),
  );
  if (idArticol) setTimeout(() => document.getElementById(`aj-${idArticol}`)?.scrollIntoView({ block: 'start' }), 60);
}
