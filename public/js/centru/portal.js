// 🧸🎒 Portalul centrelor: grădinița (/gradinita: director, educatoare, secretariat) și after-school-ul
// (/after-school: administrator, animatori, recepție). Același cod, alte cuvinte (cuvinte.js) și alte module:
// hrana pe lună, porțiile și biroul sunt doar la grădiniță; clasa și școala copilului doar la after-school.
// Produse separate de școală: nu importă nimic din portalul școlii (app.js, views/), doar uneltele comune (ui.js).
// Adresele (B = /gradinita sau /after-school): B (prima pagină), B/grupa/<id>/<fila>, B/meniu, B/grupe,
// B/ajutor și B/p/<cod> (pagina părintelui, fără cont: parinte.js).
import { h } from '../ui.js';
import { api } from './api.js';
import CUVINTE from './cuvinte.js';

const AS = location.pathname.startsWith('/after-school');
const B = AS ? '/after-school' : '/gradinita'; // și pagina, și rutele serverului (/api/gradinita, /api/after-school)
const CHEIE = AS ? 'je:after-school' : 'je:gradinita';
/** Textele noastre (nu datele oamenilor) cu cuvintele after-school-ului. */
const t = (x) => (AS ? CUVINTE.reduce((s, [a, b]) => s.split(a).join(b), String(x)) : x);
const MODULE = { hrana: !AS, birou: !AS, seara: true, varsta: !AS, clasa: AS, nivel: !AS, aviz: !AS, preluare: true, teme: AS, joc: AS, idei: !AS }; // aviz: avizul epidemiologic (grădinița)

const app = document.getElementById('app');
const stare = { eu: null, org: null, info: null };
const ETICHETA_ROL = AS
  ? { director: 'Administrator', profesor: 'Animator', secretariat: 'Recepție', contabilitate: 'Contabilitate', proiect: 'Personal' }
  : { director: 'Director', profesor: 'Educatoare', secretariat: 'Secretariat', contabilitate: 'Contabilitate', proiect: 'Personal proiect' };
const ROLURI_AJUTOR = { ingrijitoare: 'Îngrijitoare', sprijin: 'Profesor de sprijin', ajutor: 'Ajutor la grupă' }; // ca pe server (gradinita.js)
const ZILE = ['duminică', 'luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă'];
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const data = (zi) => { const d = new Date(`${zi}T12:00:00Z`); return `${ZILE[d.getUTCDay()]}, ${d.getUTCDate()} ${LUNI[d.getUTCMonth()]}`; };
const scurt = (zi) => { const d = new Date(`${zi}T12:00:00Z`); return `${d.getUTCDate()}.${String(d.getUTCMonth() + 1).padStart(2, '0')}`; };
const ziPlus = (zi, n) => { const d = new Date(`${zi}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const numeCopil = (c) => `${c.prenume} ${c.nume || ''}`.trim();

const pune = (loc, ...copii) => loc.replaceChildren(...copii.filter(Boolean));
const pagina = (...copii) => app.replaceChildren(cadru(h('main', { class: 'g-pagina' }, ...copii.filter(Boolean))));
const card = (titlu, ...continut) => h('section', { class: 'g-card' }, titlu ? h('h2', {}, titlu) : null, ...continut.filter(Boolean));
const eroare = (m) => h('p', { class: 'g-eroare', role: 'alert' }, m);
const nota = (m) => h('p', { class: 'g-nota' }, m);
const btn = (text, onclick, cls = '') => h('button', { class: `g-btn ${cls}`.trim(), type: 'button', onclick }, text);
const link = (text, href, cls = 'g-btn alb') => h('a', { class: cls, href, onclick: (e) => { e.preventDefault(); mergi(href); } }, text);
/** O fereastră peste pagină, cu butonul „Închide”; se șterge singură la închidere. */
function dialog(titlu, ...corp) {
  const dl = h('dialog', { class: 'g-dialog' }, h('h2', {}, titlu), ...corp.filter(Boolean), h('div', { class: 'g-rand' }, h('span', { class: 'g-spatiu' }), btn('Închide', () => dl.close(), 'alb')));
  dl.addEventListener('close', () => dl.remove());
  document.body.append(dl);
  dl.showModal();
  return dl;
}
function mesaj(loc, text, ok = true) {
  pune(loc, h('p', { class: ok ? 'g-ok' : 'g-eroare', role: ok ? 'status' : 'alert' }, text));
  if (ok) setTimeout(() => loc.replaceChildren(), 3500);
}
const roleAdmin = () => ['director', 'secretariat'].includes(stare.info?.gradinita.role);
/** 🍲 Porțiile și hrana pe lună: directorul, secretariatul și contabilitatea. */
const birouHrana = () => MODULE.hrana && ['director', 'secretariat', 'contabilitate'].includes(stare.info?.gradinita.role);
const lei = (b) => `${(Number(b || 0) / 100).toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} lei`;
const numeLuna = (l) => `${LUNI[Number(l.slice(5, 7)) - 1]} ${l.slice(0, 4)}`;
const lunaPlus = (l, n) => { const [a, m] = l.split('-').map(Number); return new Date(Date.UTC(a, m - 1 + n, 15)).toISOString().slice(0, 7); };

// ---------------------------------------------------------------- cadrul: meniul din stânga, ca în platforma școlii
// Aceeași așezare ca școala (Flavian, 28.12: „același UI UX și într-o parte și în alta”): meniul în stânga, cu sigla,
// numele grădiniței, paginile și grupurile care se deschid în jos (🗂️ Biroul, 💼 Contabilitate), jos contul și ieșirea;
// se strânge la iconițe (« ) și, pe telefon, se deschide cu „☰ Meniu”. Tema rămâne cea mov a portalului.
const sigla = () => h('span', { class: 'sigla in-bara' },
  h('img', { class: 'sigla-tot', src: '/img/logo/skoolplay.webp', alt: 'sKOOLplay', draggable: 'false', width: '480', height: '497' }),
  h('img', { class: 'sigla-semn', src: '/img/logo/skoolplay-semn-192.webp', alt: '', 'aria-hidden': 'true', draggable: 'false', width: '192', height: '192', loading: 'lazy' }),
  h('small', { class: 'sigla-by' }, AS ? 'After-school' : 'Grădinița'));
const CHEIE_MIC = `${CHEIE}:meniu-mic`;
const meniuMic = () => { try { return localStorage.getItem(CHEIE_MIC) === '1'; } catch { return false; } };
const cheieGrup = (k) => `${CHEIE}:meniu-grup:${k}`;

function cadru(main) {
  const aside = h('aside', { class: 'g-sidebar' },
    h('div', { class: 'g-sidebar-top' },
      h('a', { class: 'g-logo', href: B, title: 'Prima pagină', onclick: (e) => { e.preventDefault(); mergi(B); } }, sigla()),
      h('button', { class: 'g-meniu-strange', type: 'button', title: 'Micșorează / mărește meniul', 'aria-label': 'Micșorează sau mărește meniul', onclick: (e) => {
        const mic = e.currentTarget.closest('.g-cadru').classList.toggle('meniu-mic');
        try { localStorage.setItem(CHEIE_MIC, mic ? '1' : '0'); } catch { /* rămâne doar pe pagina aceasta */ }
      } }, h('span', { 'aria-hidden': 'true' }, '«'))),
    ...meniu(),
    h('div', { class: 'g-sidebar-footer' },
      stare.eu?.user ? h('div', { class: 'g-me' }, h('div', { class: 'g-me-nume' }, stare.eu.user.name), h('div', { class: 'g-me-rol' }, stare.org ? ETICHETA_ROL[stare.org.role] || '' : stare.eu.user.is_superadmin ? 'Administrator platformă' : '')) : null,
      stare.eu?.user?.is_superadmin ? navAfaraSimplu('/platforma', '📊', 'Panoul platformei') : null,
      stare.info ? navLink(`${B}/ajutor`, '📘', t('Manualul grădiniței')) : null,
      // contul (parola, numele) e pagina comună a platformei; din grădiniță se deschide cu meniul grădiniței
      stare.eu?.user && stare.info ? navAfaraSimplu(AS ? '/profil' : `/profil?gradinita=${stare.org.id}&scoala=${scoalaCoord()?.id || stare.org.id}&nume=${encodeURIComponent(stare.org.name)}${stare.info.gradinita.privat ? '&privat=1' : ''}`, '👤', 'Contul meu') : null,
      stare.eu?.user ? h('a', { href: '#', class: 'g-nav-link', title: 'Ieșire', onclick: (e) => { e.preventDefault(); iesi(); } }, h('span', { class: 'ico' }, '🚪'), h('span', { class: 'nav-text' }, 'Ieșire')) : null));
  aside.addEventListener('click', (e) => e.target.closest('a') && aside.classList.remove('open'));
  const sus = h('div', { class: 'g-bara-sus' },
    h('button', { class: 'g-btn alb mic g-meniu-telefon', type: 'button', onclick: () => aside.classList.toggle('open') }, '☰ Meniu'),
    h('span', { class: 'g-spatiu' }),
    stare.info ? link('❔ Cum fac?', `${B}/ajutor`, 'g-btn alb mic') : null);
  return h('div', { class: `g-cadru ${meniuMic() ? 'meniu-mic' : ''}` }, aside, h('div', { class: 'g-coloana' }, sus, main));
}

/** Un link din meniu; activ pe pagina lui (și pe paginile de sub ea, dacă nu e „exact”). */
function navLink(href, ico, text, exact = false) {
  const p = location.pathname.replace(/\/+$/, '') || B;
  const activ = exact ? p === href : p === href || p.startsWith(`${href}/`);
  return h('a', { class: `g-nav-link ${activ ? 'active' : ''}`, href, title: text, 'aria-current': activ ? 'page' : null, onclick: (e) => { e.preventDefault(); mergi(href); } },
    h('span', { class: 'ico' }, ico), h('span', { class: 'nav-text' }, text));
}
/** Link spre biroul și contabilitatea din aplicația de birou (altă pagină, se încarcă de la capăt). */
const navAfaraSimplu = (href, ico, text) => h('a', { class: 'g-nav-link', href, title: text }, h('span', { class: 'ico' }, ico), h('span', { class: 'nav-text' }, text));
/** Grup care se deschide în jos (▾), ca la școală; ține minte cum l-a lăsat omul. Un singur link = linkul simplu. */
function grup(cheie, ico, text, linkuri) {
  const l = linkuri.filter(Boolean);
  if (l.length < 2) return l[0] || null;
  const aici = l.some((x) => x.classList.contains('active'));
  let tinut = false;
  try { tinut = localStorage.getItem(cheieGrup(cheie)) === '1'; } catch { /* fără localStorage */ }
  const copii = h('div', { class: 'g-nav-grup-copii', role: 'group', 'aria-label': text }, ...l);
  const el = h('div', { class: 'g-nav-grup' });
  const cap = h('button', { type: 'button', class: `g-nav-link g-nav-grup-cap ${aici ? 'are-activ' : ''}`, title: text, onclick: () => pune(!el.classList.contains('deschis'), true) },
    h('span', { class: 'ico' }, ico), h('span', { class: 'nav-text' }, text), h('span', { class: 'g-nav-sageata', 'aria-hidden': 'true' }, '▾'));
  const pune = (deschis, tine) => {
    el.classList.toggle('deschis', deschis);
    cap.setAttribute('aria-expanded', String(deschis));
    if (tine) try { localStorage.setItem(cheieGrup(cheie), deschis ? '1' : '0'); } catch { /* fără localStorage */ }
  };
  el.append(cap, copii);
  pune(aici || tinut, false);
  return el;
}

/** Școala coordonatoare a grădiniței-structură (și pentru administratorul platformei, care intră direct). */
const scoalaCoord = () => { const g = stare.info?.gradinita; return g ? g.prin_scoala || (stare.eu?.user?.is_superadmin && g.scoala) || null : null; };
/** Paginile din meniu, după rol. Biroul și contabilitatea se deschid în aplicația de birou (aceleași ca la școală). */
function meniu() {
  const info = stare.info;
  if (!info) return [];
  const g = info.gradinita;
  const r = g.role;
  const multe = stare.eu.gradinite.filter((o) => o.deschisa);
  const grupe = (info.grupe || []).map((x) => navLink(`${B}/grupa/${x.id}`, AS ? '🎒' : '🧸', x.nume));
  const luna = r === 'contabilitate' && !grupe.length ? (info.toate_grupele || []).map((x) => navLink(`${B}/luna/${x.id}`, '📅', `Prezența: ${x.nume}`)) : [];
  const baza = `/scoala/${stare.org.id}`;
  const sec = ['director', 'secretariat'].includes(r);
  const birou = [];
  // pe paginile biroului rămâne meniul grădiniței (Flavian, 28.12): linkul spune de unde venim, și pentru administratorul platformei
  const coord = scoalaCoord();
  const dinGr = `gradinita=${stare.org.id}&nume=${encodeURIComponent(stare.org.name)}${g.privat ? '&privat=1' : ''}`;
  const navAfara = (href, ico, text) => navAfaraSimplu(href.startsWith('/scoala/') ? `${href}${href.includes('?') ? '&' : '?'}${dinGr}` : href, ico, text);
  // 🧸 grădinița-structură: educatoarele (și ceilalți oameni ai grădiniței) își trec pontajul la școala coordonatoare
  const pontajStructura = !coord && g.scoala ? `/scoala/${g.scoala.id}/pontaj` : null;
  if (MODULE.birou) {
    if (coord) birou.push(navAfara(`/scoala/${coord.id}/birou`, '🗂️', 'Biroul școlii coordonatoare'));
    else if (pontajStructura) birou.push(navAfara(pontajStructura, '⏱️', 'Pontajul meu'));
    else if (g.privat) { if (['director', 'secretariat', 'contabilitate', 'profesor'].includes(r)) birou.push(navAfara(`${baza}/pontaj`, '⏱️', r === 'profesor' ? 'Pontajul meu' : 'Pontajul')); }
    else if (['director', 'secretariat', 'contabilitate'].includes(r)) {
      birou.push(grup('birou', '🗂️', 'Biroul grădiniței', [
        navAfara(`${baza}/birou`, '🏠', 'Panoul biroului'),
        navAfara(`${baza}/pontaj`, '⏱️', 'Pontaj'),
        navAfara(`${baza}/documente-birou`, '🗄️', 'Documentele biroului'),
        sec ? navAfara(`${baza}/registru`, '📒', 'Registrul de intrări-ieșiri') : null,
      ]));
      birou.push(grup('contabilitate', '💼', 'Contabilitate', [
        navAfara(`${baza}/plata-cu-ora`, '🕐', 'Plata cu ora'),
        navAfara(`${baza}/alop`, '🧾', 'ALOP și CFP'),
        navAfara(`${baza}/cab`, '📑', 'Bugetul și CAB'),
        navAfara(`${baza}/opme`, '💸', 'Plăți (OPME)'),
        navAfara(`${baza}/forexebug`, '📅', 'Forexebug'),
        navAfara(`${baza}/salarii`, '💶', 'Salarii (EduSAL)'),
        navAfara(`${baza}/rapoarte`, '📊', 'Rapoarte'),
      ]));
    } else if (r === 'profesor') birou.push(navAfara(`${baza}/pontaj`, '⏱️', 'Pontajul meu'));
  }
  return [h('nav', { class: 'g-nav-section' },
    h('div', { class: 'g-nav-title' }, stare.org.name),
    multe.length > 1 ? h('select', { class: 'g-org-switch', 'aria-label': t('Grădinița'), onchange: (e) => (localStorage.setItem(CHEIE, e.target.value), mergi(B, true), porneste()) }, multe.map((o) => h('option', { value: o.id, selected: o.id === stare.org.id }, o.name))) : null,
    navLink(B, '🏠', 'Prima pagină', true),
    grup('grupe', AS ? '🎒' : '🧸', grupe.length === 1 ? t('Grupa mea') : t('Grupele mele'), grupe),
    ...luna,
    navLink(`${B}/meniu`, '🍽️', 'Meniul săptămânii'),
    MODULE.idei ? navLink(`${B}/saptamani`, '📅', 'Programul pe tot anul') : null,
    MODULE.idei || AS ? navLink(`${B}/idei`, '💡', AS ? 'Idei după teme' : 'Idei de activități') : null,
    roleAdmin() ? navLink(`${B}/grupe`, '🧩', t('Grupele și educatoarele')) : null,
    info.poate.personal ? navLink(`${B}/personal`, '👥', 'Personalul') : null,
    birouHrana() ? navLink(`${B}/portii`, '🍲', 'Porțiile pentru mâine') : null,
    birouHrana() ? navLink(`${B}/hrana`, '💰', g.privat ? 'Situația lunară de plată' : 'Hrana pe lună') : null,
    ...birou)];
}

async function iesi() {
  await api.post('/auth/logout').catch(() => {});
  location.replace(B);
}

function mergi(url, inlocuieste = false) {
  history[inlocuieste ? 'replaceState' : 'pushState'](null, '', url);
  ruta();
}
window.addEventListener('popstate', () => ruta());

function intrare(mesajText) {
  const err = h('div', {}, mesajText ? eroare(mesajText) : null);
  const f = h('form', { class: 'g-form' },
    h('label', {}, 'Email', h('input', { name: 'email', type: 'email', required: true, autocomplete: 'username' })),
    h('label', {}, 'Parolă', h('input', { name: 'password', type: 'password', required: true, autocomplete: 'current-password' })),
    err,
    h('button', { class: 'g-btn', type: 'submit' }, 'Intră în cont'));
  f.onsubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/login', Object.fromEntries(new FormData(f)));
      porneste();
    } catch (ex) {
      err.replaceChildren(eroare(ex.message));
    }
  };
  app.replaceChildren(h('main', { class: 'g-pagina g-centru' }, card(t('🧸 Portalul grădiniței'), h('p', { class: 'g-muted' }, t('Pentru director, educatoare și secretariat. Intrați cu contul primit de la grădiniță.')), f,
    h('p', { class: 'g-mic' }, 'Ați uitat parola? ', h('a', { href: '/' }, 'O puteți schimba din pagina de intrare a platformei.')))));
}

async function porneste() {
  if (location.pathname.startsWith(`${B}/p/`)) return (await import('./parinte.js')).parinte(app, location.pathname.split('/')[3]);
  try {
    stare.eu = await api.get(`${B}/eu`);
  } catch (e) {
    if (e.status === 401) return intrare();
    if (e.status === 403 && /parola/i.test(e.message)) return location.replace('/schimba-parola'); // parola temporară se schimbă în pagina de intrare a platformei
    return app.replaceChildren(h('main', { class: 'g-pagina g-centru' }, card(null, eroare(e.message), btn('Încearcă din nou', porneste))));
  }
  if (!stare.eu.user.acord) return location.replace('/'); // acordul cu termenii se dă o dată, în pagina de intrare a platformei
  const deschise = stare.eu.gradinite.filter((o) => o.deschisa);
  if (!stare.eu.gradinite.length && !stare.eu.user.is_superadmin) return pagina(card(t('🧸 Nicio grădiniță'), h('p', {}, t('Contul dumneavoastră nu face parte încă dintr-o grădiniță. Cereți directorului o invitație.')), h('p', {}, h('a', { href: '/' }, '← Portalul școlii'))));
  if (!deschise.length) {
    if (stare.eu.user.is_superadmin) return pagina(cardDemo());
    return pagina(card(t('🧸 În curând'), h('p', {}, t('Portalul grădiniței nu este deschis încă. Vă anunțăm când îl puteți folosi.'))));
  }
  // 🏫 din biroul școlii coordonatoare: /gradinita?org=<id> deschide structura aleasă
  const dinLink = Number(new URLSearchParams(location.search).get('org'));
  if (dinLink) { localStorage.setItem(CHEIE, dinLink); history.replaceState(null, '', location.pathname); }
  const salvat = Number(localStorage.getItem(CHEIE));
  stare.org = deschise.find((o) => o.id === salvat) || deschise[0];
  await incarcaInfo();
  ruta();
  baraDemo();
}

// 🎬 bara de jos a centrului demo, ca la școala demo: în ce cont sunteți acum și trecerea, fără parole, la director,
// la oricare educatoare (animator) sau la pagina unui părinte. Doar administratorul platformei, doar la centrul demo.
async function baraDemo() {
  document.querySelector('.demo-bara')?.remove();
  if (!stare.org?.demo || !(stare.eu.user.is_superadmin || stare.eu.demo_admin)) return;
  let s;
  try { s = await api.get(`${B}/demo/stare`); } catch { return; }
  if (!s.activ || s.org.id !== stare.org.id) return;
  if (!document.querySelector('link[href="/css/demo-bara.css"]')) document.head.append(h('link', { rel: 'stylesheet', href: '/css/demo-bara.css' }));
  const curent = s.conturi.find((c) => c.id === s.eu);
  const mergiLa = async (url) => { try { if (window.caches) await caches.delete('je-api-v1'); } catch {} location.href = url; };
  const schimba = async (ev, id) => {
    ev.currentTarget.disabled = true;
    try { mergiLa((await api.post(`${B}/demo/schimba`, { id })).url); }
    catch (e) { alert(e.message); ev.currentTarget.disabled = false; }
  };
  const panou = h('div', { class: 'demo-panou', hidden: '' },
    h('div', { class: 'demo-cap' }, h('b', {}, t('🎬 Grădinița demo')), h('small', {}, t('Alegeți contul în care arătați grădinița. Copiii și părinții sunt inventați.'))),
    h('div', { class: 'demo-sectiune' }, h('div', { class: 'demo-titlu' }, t('La grădiniță')),
      ...s.conturi.map((c) => h('button', { class: `demo-cont${c === curent ? ' acum' : ''}`, type: 'button', onclick: (ev) => schimba(ev, c.id) }, h('b', {}, c.nume), h('span', {}, c.rol)))),
    s.parinti.length ? h('div', { class: 'demo-sectiune' }, h('div', { class: 'demo-titlu' }, 'Părinții (pagina lor, fără cont, se deschide într-o filă nouă)'),
      ...s.parinti.map((p) => h('a', { class: 'demo-cont', href: p.link, target: '_blank', rel: 'noopener' }, h('b', {}, p.nume), h('span', {}, p.rol)))) : null,
    h('div', { class: 'demo-jos' },
      h('button', { class: 'demo-actiune', type: 'button', onclick: async (ev) => {
        if (!confirm(t('Datele grădiniței demo se refac de la capăt. Ce s-a schimbat în timpul prezentării se pierde. Continuați?'))) return;
        ev.currentTarget.disabled = true;
        try { await api.post(`${B}/demo`); mergiLa(B); } catch (e) { alert(e.message); ev.currentTarget.disabled = false; }
      } }, '↻ Reîncarcă datele demo'),
      s.eu !== s.admin_id ? h('button', { class: 'demo-actiune demo-iesi', type: 'button', onclick: (ev) => schimba(ev, s.admin_id) }, 'Ieși din demo') : null));
  const buton = h('button', { class: 'demo-buton', type: 'button', 'aria-expanded': 'false', onclick: () => {
    const deschis = panou.hidden;
    panou.hidden = !deschis;
    buton.setAttribute('aria-expanded', String(deschis));
  } }, '🎬 ', h('span', {}, curent ? `${curent.nume} · ${curent.rol.split(' · ')[0]}` : 'Administratorul platformei'), ' ▾');
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panou.hidden) buton.click(); });
  document.body.append(h('div', { class: 'demo-bara' }, panou, buton));
}
async function incarcaInfo() {
  stare.info = await api.get(`${B}/${stare.org.id}`);
}

function cardDemo() {
  const loc = h('div');
  return card(t('🧪 Grădinița demo'), h('p', {}, AS ? 'Pentru prezentări: două grupe cu copii inventați de la CP la clasa a IV-a, prezența ultimelor zile, alergii, prânzul și gustarea, anunțuri și cereri de la părinți. Se deschide și cât portalul e oprit pentru after-school-uri.' : 'Pentru prezentări: trei grupe cu copii inventați, prezența ultimelor zile, alergii, meniul, anunțuri și cereri de la părinți. Se deschide și cât portalul e oprit pentru grădinițe.'), loc,
    btn(stare.eu.gradinite.some((o) => o.demo) ? '🔄 Refă datele demo' : t('🧪 Fă grădinița demo'), async (e) => {
      e.target.disabled = true;
      try {
        const r = await api.post(`${B}/demo`);
        localStorage.setItem(CHEIE, r.org.id);
        porneste();
      } catch (ex) { mesaj(loc, ex.message, false); e.target.disabled = false; }
    }));
}

async function ruta() {
  if (!stare.info) return;
  const p = location.pathname.replace(/\/+$/, '').slice(B.length);
  window.scrollTo(0, 0);
  try {
    let m;
    if ((m = p.match(/^\/grupa\/(\d+)(?:\/([a-z]+))?$/))) return await grupaPagina(Number(m[1]), m[2] || 'prezenta');
    if ((m = p.match(/^\/luna\/(\d+)$/))) return await lunaContabilitate(Number(m[1]));
    if (p === '/meniu') return await meniuPagina();
    if (p === '/idei' && MODULE.idei) return await ideiPagina();
    if (p === '/idei' && AS) return await ideiAS();
    if (p === '/saptamani' && MODULE.idei) return await saptamaniPagina();
    if ((m = p.match(/^\/saptamani\/([a-z-]+)$/)) && MODULE.idei) return await saptamanaPagina(m[1]);
    if (p === '/portii' && birouHrana()) return await portiiPagina();
    if (p === '/hrana' && birouHrana()) return await hranaPagina();
    if (p === '/grupe' && roleAdmin()) return await grupePagina();
    if (p === '/personal' && stare.info.poate.personal) return await personalPagina();
    if (p === '/ajutor') return await ajutorPagina();
    return acasa();
  } catch (e) {
    pagina(card(null, eroare(e.message), link('← Prima pagină', B)));
  }
}

// ---------------------------------------------------------------- prima pagină
function acasa() {
  const { info } = stare;
  const grupe = info.grupe;
  pagina(
    h('div', { class: 'g-titlu' }, h('h1', {}, `Bun venit, ${stare.eu.user.name.split(' ')[0]}!`), h('p', { class: 'g-muted' }, `Azi: ${data(info.zi)}`)),
    info.gradinita.demo ? nota(t('🧪 Este grădinița demo: copiii, părinții și cererile sunt inventate.')) : null,
    info.gradinita.prin_scoala ? nota(`🏫 Intrați din contul școlii coordonatoare (${info.gradinita.prin_scoala.name}), ca ${info.gradinita.eticheta.toLowerCase()}.`) : null,
    grupe.length
      ? h('div', { class: 'g-grila' }, ...grupe.map((g) => h('a', { class: 'g-grupa', href: `${B}/grupa/${g.id}`, onclick: (e) => { e.preventDefault(); mergi(`${B}/grupa/${g.id}`); } },
        h('b', {}, g.nume),
        h('span', { class: 'g-muted' }, [g.nivel_text, g.program_text].filter(Boolean).join(' · ')),
        h('span', {}, `👧 ${g.copii} copii`),
        g.educatoare.length ? h('span', { class: 'g-mic' }, g.educatoare.map((e) => e.name).join(', ')) : h('span', { class: 'g-mic' }, t('Fără educatoare')),
        (g.ajutor || []).length ? h('span', { class: 'g-mic' }, g.ajutor.map((a) => `${a.nume} (${t(ROLURI_AJUTOR[a.rol] || '').toLowerCase()})`).join(', ')) : null,
        h('span', { class: g.notata_azi ? 'g-eticheta verde' : 'g-eticheta galben' }, g.notata_azi ? `✓ Prezența de azi: ${g.prezenti_azi} prezenți` : '📋 Prezența de azi nu e notată'),
        g.cereri_noi ? h('span', { class: 'g-eticheta rosu' }, `✉️ ${g.cereri_noi} ${g.cereri_noi === 1 ? 'cerere nouă' : 'cereri noi'}`) : null)))
      : info.gradinita.role === 'contabilitate'
        ? card('📅 Prezența pe lună, pentru hrană', h('p', { class: 'g-mic' }, 'Alegeți grupa: vedeți tabelul de lucru al lunii, de tipărit sau pentru Excel.'), h('div', { class: 'g-scurtaturi' }, ...(info.toate_grupele || []).map((x) => link(x.nume, `${B}/luna/${x.id}`))))
        : card('🧩 Nicio grupă încă', h('p', {}, roleAdmin() ? t('Începeți cu grupele: apăsați „🧩 Grupele și educatoarele”, faceți grupele și alegeți educatoarele. Apoi adăugați copiii, cu mâna sau din Excel.') : t('Directorul nu v-a trecut încă la o grupă. Când o face, grupa apare aici.'))),
    stare.info.poate.anunt_toata ? anuntToata() : null,
    AS && stare.info.poate.personal ? familiiAcasa() : null,
    !AS && stare.info.poate.personal && !info.gradinita.privat ? scoalaCoordonatoare() : null,
    !AS && stare.info.poate.personal && !info.gradinita.prin_scoala ? tipGradinita() : null,
    stare.eu.user.is_superadmin ? cardDemo() : null,
  );
}

/** 📲 After-school: codul centrului pentru aplicația de acasă și cifrele (fără nume, fără cine plătește). */
function familiiAcasa() {
  const loc = card('📲 Familiile acasă, în aplicația sKOOLplay', h('p', { class: 'g-mic' }, 'Se încarcă…'));
  api.get(`${B}/${stare.org.id}/familii`).then((x) => {
    if (!x) return loc.remove();
    pune(loc, h('h2', {}, '📲 Familiile acasă, în aplicația sKOOLplay'),
      h('p', {}, 'Codul after-school-ului: ', h('b', { class: 'g-cod' }, x.cod), x.activ ? ` · ${x.zile} de zile de Premium pentru fiecare familie nouă, o singură dată.` : ' · oprit deocamdată.'),
      h('p', { class: 'g-mic' }, 'Codul și butonul către aplicație apar singure pe pagina fiecărui părinte. Copiii nu văd nimic din toate acestea.'),
      h('div', { class: 'g-cifre' },
        h('div', {}, h('b', {}, x.conectate), h('span', {}, x.conectate === 1 ? 'familie conectată' : 'familii conectate')),
        h('div', {}, h('b', {}, x.aduse), h('span', {}, 'familii venite prin after-school')),
        h('div', {}, h('b', {}, x.credite), h('span', {}, x.credite === 1 ? 'credit' : 'credite'))),
      h('p', { class: 'g-mic' }, `Un credit = o familie venită prin after-school care are abonament Premium. ${x.credite_pe_luna} credite = o lună gratuită din abonamentul after-school-ului${x.luni_gratuite ? `: până acum, ${x.luni_gratuite} ${x.luni_gratuite === 1 ? 'lună' : 'luni'}` : ''}. Nu vedeți cine sunt familiile și nici cine plătește.`));
  }).catch(() => loc.remove());
  return loc;
}

// 🏡 De stat sau privată (directorul grădiniței). Privata nu are contabilitatea bugetară (ALOP, CAB, OPME, Forexebug, EduSAL)
// și nici legătura cu o școală; la „💰 Situația lunară de plată” are și taxa lunară.
function tipGradinita() {
  const privat = !!stare.info.gradinita.privat;
  const msg = h('div');
  const schimba = async (e, v) => {
    e.target.disabled = true;
    try { await api.put(`${B}/${stare.org.id}/setari`, { privat: v }); await incarcaInfo(); acasa(); } catch (ex) { mesaj(msg, ex.message, false); e.target.disabled = false; }
  };
  return card('⚙️ Tipul grădiniței',
    h('p', {}, privat ? 'Grădiniță privată.' : 'Grădiniță de stat.'),
    h('p', { class: 'g-mic' }, privat
      ? 'La privată: plata lunară are și taxa lunară, pe lângă masă; nu apar contabilitatea bugetară și legătura cu o școală.'
      : 'Grădinița este privată? Alegeți „Este grădiniță privată”: plata lunară primește taxa lunară, iar contabilitatea bugetară (ALOP, CAB, OPME, Forexebug, EduSAL) nu mai apare.'),
    btn(privat ? 'Este grădiniță de stat' : 'Este grădiniță privată', (e) => schimba(e, !privat), 'alb'), msg);
}

// 🏫 Școala coordonatoare (directorul grădiniței): codul de legare sau școala de care e legată structura
function scoalaCoordonatoare() {
  const loc = h('div', {}, h('p', { class: 'g-mic' }, 'Se încarcă…'));
  const msg = h('div');
  const c = card('🏫 Școala coordonatoare', loc, msg);
  const deseneaza = (x) => {
    if (x.scoala) {
      return loc.replaceChildren(
        h('p', {}, 'Grădinița este structură a școlii ', h('b', {}, x.scoala.name), '.'),
        h('p', { class: 'g-mic' }, 'Directorul, secretariatul și contabilitatea școlii intră aici din contul lor, cu același rol: grupele, prezența, porțiile și hrana pe lună. Profesorii școlii nu văd nimic.'),
        btn('Desface legătura', async (e) => {
          if (!confirm(`Desfaceți legătura cu ${x.scoala.name}? Oamenii școlii nu mai intră în portalul grădiniței (datele grădiniței rămân).`)) return;
          e.target.disabled = true;
          try { await api.del(`${B}/${stare.org.id}/scoala`); await incarcaInfo(); acasa(); } catch (ex) { mesaj(msg, ex.message, false); e.target.disabled = false; }
        }, 'alb'));
    }
    loc.replaceChildren(
      h('p', {}, 'Grădinița este structură a unei școli (fără personalitate juridică)? Dați codul de mai jos directorului școlii. El îl scrie în biroul școlii, la „🧸 Grădinițele-structură”.'),
      h('p', {}, 'Codul de legare: ', h('b', { class: 'g-cod' }, x.cod)),
      h('p', { class: 'g-mic' }, 'După legare, directorul, secretariatul și contabilitatea școlii văd grădinița din contul lor, fără conturi noi. Codul merge o singură dată.'),
      btn('Fă alt cod', async (e) => {
        e.target.disabled = true;
        try { deseneaza({ cod: (await api.post(`${B}/${stare.org.id}/scoala/cod-nou`)).cod }); } catch (ex) { mesaj(msg, ex.message, false); e.target.disabled = false; }
      }, 'alb'));
  };
  api.get(`${B}/${stare.org.id}/scoala`).then(deseneaza).catch((e) => mesaj(loc, e.message, false));
  return c;
}

function anuntToata() {
  const loc = h('div');
  const f = formAnunt(async (b) => {
    await api.post(`${B}/${stare.org.id}/anunturi`, b);
    mesaj(loc, '✓ Anunțul a ajuns la toate familiile.');
  });
  return card(t('📣 Anunț pentru toată grădinița'), h('p', { class: 'g-mic' }, 'Îl văd părinții tuturor grupelor, pe pagina lor.'), f, loc);
}
function formAnunt(trimite) {
  const err = h('div');
  const f = h('form', { class: 'g-form' },
    h('label', {}, 'Titlul', h('input', { name: 'titlu', maxLength: 120, required: true, placeholder: 'De exemplu: Serbarea de iarnă' })),
    h('label', {}, 'Textul', h('textarea', { name: 'text', rows: 4, maxLength: 5000, required: true })),
    h('label', { class: 'g-bifa' }, h('input', { type: 'checkbox', name: 'important' }), ' Important: vreau să văd cine l-a citit'),
    err,
    h('button', { class: 'g-btn', type: 'submit' }, '📤 Trimite părinților'));
  f.onsubmit = async (e) => {
    e.preventDefault();
    const d = new FormData(f);
    try {
      await trimite({ titlu: d.get('titlu'), text: d.get('text'), important: d.get('important') === 'on' });
      f.reset();
      err.replaceChildren();
    } catch (ex) { err.replaceChildren(eroare(ex.message)); }
  };
  return f;
}

// ---------------------------------------------------------------- grupa
const FILE = [
  ['prezenta', '📋 Prezența'],
  ...(MODULE.preluare ? [['sosire', '🚪 Sosire și plecare']] : []),
  ...(MODULE.teme ? [['teme', '📚 Temele']] : []),
  ...(MODULE.joc ? [['joc', '🎲 După teme']] : []),
  ['copii', '👧 Copiii'],
  ['anunturi', '📣 Anunțuri'],
  ['cereri', '✉️ Cereri'],
  ...(MODULE.seara ? [['seara', '🌙 Raportul de seară']] : []),
  ['luna', '📅 Pe lună'],
  ...(MODULE.idei ? [['an', '🗓️ Anul grupei']] : []),
];
async function grupaPagina(id, fila) {
  const d = await api.get(`${B}/${stare.org.id}/grupe/${id}`);
  const g = d.grupa;
  const info = stare.info.grupe.find((x) => x.id === id);
  const continut = h('div', { class: 'g-continut' }, h('p', { class: 'g-muted' }, 'Se încarcă…'));
  // ▶ azi la grupă: săptămâna în curs din „🗓️ Anul grupei”, programul zilei și „Arată copiilor”
  const aziLaGrupa = h('div', { class: 'g-azi-grupa nu-tipari' });
  const dimineata = (c) => btn('☀️ Dimineața grupei', () => import('./dimineata.js').then((m) => m.pentruGrupa(`${B}/${stare.org.id}/grupe/${id}`, stare.info.zi, c?.id, info?.nivel || g.nivel, arataCopiilor, jocGrupa)).catch((e) => alert(e.message)), 'mic'); // ☀️ dimineata.js
  if (MODULE.idei) api.get(`${B}/${stare.org.id}/grupe/${id}/plan`).then((pl) => {
    const c = pl.sloturi.find((x) => x.slot === pl.curenta)?.saptamana;
    if (!c) { pune(aziLaGrupa, h('span', {}, h('b', {}, '▶ Azi la grupă')), dimineata(null)); return; }
    pune(aziLaGrupa, h('span', {}, h('b', {}, `▶ Săptămâna aceasta: ${c.emoji} ${c.titlu}`)),
      link('📖 Programul zilei', `${B}/saptamani/${c.id}?grupa=${id}`, 'g-btn alb mic'),
      dimineata(c),
      btn('🖥️ Arată copiilor azi', () => arataCopiilor(c.id), 'mic'),
      btn('🎲 Jocul grupei', () => jocGrupa(c.id, 0, info?.nivel || g.nivel), 'mic'));
  }).catch(() => {});
  pagina(
    h('div', { class: 'g-titlu' }, link('← Grupele', B, 'g-inapoi'), h('h1', {}, g.nume), h('p', { class: 'g-muted' }, [g.nivel_text, g.program_text, `${g.copii} copii`, g.educatoare.map((e) => e.name).join(', ')].filter(Boolean).join(' · '))),
    d.atentionari?.length ? h('div', { class: 'g-alerta', role: 'alert' }, h('b', {}, '⚠️ Alergii la meniul de azi'), h('ul', {}, ...d.atentionari.map((a) => h('li', {}, `${a.copil}: ${a.masa} (${a.fel}) are ${a.alergeni.join(', ').toLowerCase()}.`)))) : null,
    MODULE.idei ? aziLaGrupa : null,
    h('nav', { class: 'g-file', role: 'tablist' }, ...FILE.map(([k, t]) => h('a', { role: 'tab', class: k === fila ? 'activ' : '', 'aria-selected': k === fila ? 'true' : 'false', href: `${B}/grupa/${id}/${k}`, onclick: (e) => { e.preventDefault(); mergi(`${B}/grupa/${id}/${k}`, true); } }, t, k === 'cereri' && info?.cereri_noi ? h('span', { class: 'g-bulina' }, String(info.cereri_noi)) : null))),
    continut,
  );
  const fn = { prezenta: filaPrezenta, sosire: filaSosire, teme: filaTeme, joc: filaJoc, copii: filaCopii, anunturi: filaAnunturi, cereri: filaCereri, seara: filaSeara, luna: filaLuna, an: filaAn }[fila] || filaPrezenta;
  try { await fn(continut, g, d); } catch (e) { continut.replaceChildren(eroare(e.message)); }
}

// prezența zilei: „Toți prezenți”, apoi atingeți copiii care lipsesc
async function filaPrezenta(loc, g, _d, zi = stare.info.zi) {
  const p = await api.get(`${B}/${stare.org.id}/grupe/${g.id}/prezenta?zi=${zi}`);
  const alegeri = new Map(p.copii.map((c) => [c.id, { prezent: c.prezent ?? (c.anuntat ? false : null), motiv: c.motiv || (c.anuntat === 'invoire' ? 'invoire' : c.anuntat ? 'boala' : null) }]));
  const mesajLoc = h('div');
  const lista = h('div', { class: 'g-prezenta' });
  const numar = h('p', { class: 'g-muted' });
  const deseneaza = () => {
    const pr = [...alegeri.values()].filter((x) => x.prezent === true).length;
    const ab = [...alegeri.values()].filter((x) => x.prezent === false).length;
    numar.textContent = `${pr} prezenți · ${ab} absenți · ${p.copii.length - pr - ab} nenotați`;
    lista.replaceChildren(...p.copii.map((c) => {
      const a = alegeri.get(c.id);
      const aviz = MODULE.aviz && a.prezent === true && c.zile_absent > stare.info.zile_aviz;
      return h('div', { class: `g-copil ${a.prezent === true ? 'prezent' : a.prezent === false ? 'absent' : ''}` },
        h('button', { type: 'button', class: 'g-comuta', 'aria-pressed': a.prezent === true ? 'true' : 'false', onclick: () => { a.prezent = a.prezent === true ? false : true; if (a.prezent) a.motiv = null; deseneaza(); } },
          h('span', { class: 'g-semn' }, a.prezent === true ? '✓' : a.prezent === false ? '✗' : '·'), h('span', {}, numeCopil(c))),
        a.prezent === false ? h('select', { 'aria-label': `Motivul absenței: ${numeCopil(c)}`, onchange: (e) => { a.motiv = e.target.value || null; } }, h('option', { value: '' }, 'Motivul…'), ...Object.entries(stare.info.motive).map(([k, t]) => h('option', { value: k, selected: a.motiv === k }, t))) : null,
        c.anuntat ? h('span', { class: 'g-eticheta' }, c.anuntat === 'invoire' ? '🗓️ învoit de familie' : '🤒 anunțat de familie') : null,
        aviz ? h('span', { class: 'g-eticheta rosu', title: 'A lipsit mai mult de 3 zile la rând' }, `🩺 cereți avizul epidemiologic (a lipsit ${c.zile_absent} zile)`) : null);
    }));
  };
  deseneaza();
  const viitor = zi >= stare.info.zi;
  pune(loc, card(null,
    h('div', { class: 'g-rand' },
      btn('◀', () => filaPrezenta(loc, g, _d, ziPlus(zi, -1)), 'alb mic'),
      h('b', { class: 'g-zi' }, data(zi)),
      !viitor ? btn('▶', () => filaPrezenta(loc, g, _d, ziPlus(zi, 1)), 'alb mic') : null,
      h('span', { class: 'g-spatiu' }),
      p.notata ? h('span', { class: 'g-mic' }, `Notată de ${p.notata.de}`) : null),
    p.weekend ? nota(t('E zi de weekend. Dacă grădinița are program și azi, notați prezența ca de obicei.')) : null,
    h('div', { class: 'g-rand' }, btn('✓ Toți prezenți', () => { for (const c of p.copii) { const a = alegeri.get(c.id); if (!c.anuntat || a.prezent === null) { a.prezent = true; a.motiv = null; } } deseneaza(); }, 'alb'), numar),
    h('p', { class: 'g-mic' }, 'Atingeți numele unui copil ca să-l treceți absent (✗) sau prezent (✓).'),
    lista,
    mesajLoc,
    btn('💾 Salvează prezența', async (e) => {
      e.target.disabled = true;
      try {
        await api.put(`${B}/${stare.org.id}/grupe/${g.id}/prezenta`, { zi, copii: [...alegeri].filter(([, a]) => a.prezent !== null).map(([id, a]) => ({ id, prezent: a.prezent, motiv: a.motiv })) });
        await incarcaInfo();
        mesaj(mesajLoc, '✓ Prezența e salvată.');
      } catch (ex) { mesaj(mesajLoc, ex.message, false); }
      e.target.disabled = false;
    })));
}

// 🚪 sosirea, plecarea și cine îl ia (grădinița și after-school-ul): „A sosit” dintr-o atingere; la plecare, cine l-a luat, din lista
// persoanelor autorizate sau anunțat de familie azi. Pe cineva care nu e pe listă aplicația nu-l oprește: atenționează.
const oraAcum = () => new Intl.DateTimeFormat('ro-RO', { timeZone: 'Europe/Bucharest', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
const fara = (s) => String(s || '').toLocaleLowerCase('ro').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
/** Ca pe server: numele e pe listă (oricare ordine a cuvintelor) sau apare întreg într-un anunț de azi al familiei. */
function peLista(c, nume) {
  const cuv = fara(nume).split(' ').filter(Boolean);
  if (!cuv.length) return false;
  const are = (text) => { const a = fara(text).split(' '); return cuv.every((w) => w.length > 1 && a.includes(w)); };
  return c.persoane.some((p) => fara(p.nume) === cuv.join(' ') || are(p.nume)) || (cuv.length >= 2 && c.anuntat.some(are));
}
async function filaSosire(loc, g, _d, zi = stare.info.zi) {
  const p = await api.get(`${B}/${stare.org.id}/grupe/${g.id}/preluare?zi=${zi}`);
  const poate = ['director', 'profesor', 'secretariat'].includes(stare.info.gradinita.role);
  const azi = zi === p.azi;
  const mesajLoc = h('div');
  const url = (c) => `${B}/${stare.org.id}/grupe/${g.id}/preluare/${c.id}`;
  const reia = () => filaSosire(loc, g, _d, zi);
  async function trimite(c, corp, buton) {
    if (buton) buton.disabled = true;
    try { await api.put(url(c), { zi, ...corp }); reia(); } catch (ex) { mesaj(mesajLoc, ex.message, false); if (buton) buton.disabled = false; }
  }
  function oraDialog(titlu, ce, c) { // pentru o zi trecută: ora se scrie de mână
    const ora = h('input', { type: 'time', value: ce === 'sosire' ? (AS ? '13:00' : '08:00') : (AS ? '17:00' : '16:00'), 'aria-label': 'Ora' });
    const err = h('div');
    const dl = dialog(titlu, h('label', { class: 'g-form' }, 'Ora', ora), err,
      btn('💾 Salvează', async () => { try { await api.put(url(c), { zi, ce, la: ora.value }); dl.close(); reia(); } catch (ex) { err.replaceChildren(eroare(ex.message)); } }));
  }
  function pleaca(c) {
    const cine = h('input', { maxLength: 60, placeholder: 'Numele și prenumele', 'aria-label': 'Cine a venit după copil', autocomplete: 'off' });
    const ora = h('input', { type: 'time', value: azi ? oraAcum() : (AS ? '17:00' : '16:00'), 'aria-label': 'Ora plecării' });
    const err = h('div');
    const atentie = h('div');
    const verifica = () => {
      const n = cine.value.trim();
      pune(atentie, n.length >= 3 && !peLista(c, n) ? h('p', { class: 'g-alerta', role: 'alert' }, `⚠️ ${n} nu e pe lista copilului și familia nu a anunțat această persoană azi. Verificați actul de identitate și sunați părintele înainte ca ${c.prenume} să plece.`) : null);
    };
    cine.addEventListener('input', verifica);
    const dl = dialog(`🚪 Pleacă ${c.prenume}`,
      c.anuntat.length ? h('div', { class: 'g-nota' }, h('b', {}, '🚸 Familia a anunțat azi: '), c.anuntat.join(' · ')) : null,
      c.persoane.length
        ? h('div', {}, h('p', { class: 'g-mic' }, 'Cine a venit? Atingeți numele:'), h('div', { class: 'g-rand' }, ...c.persoane.map((x) => btn(`${x.nume}${x.relatie ? ` (${x.relatie})` : ''}`, () => { cine.value = x.nume; verifica(); }, 'alb mic'))))
        : nota(`Lista celor care pot veni după ${c.prenume} e goală. Completați-o (👥) cu ce a scris familia.`),
      h('label', { class: 'g-form' }, 'Cine a venit după copil', cine),
      h('label', { class: 'g-form' }, 'Ora', ora),
      atentie, err,
      btn('🚪 Notează plecarea', async (e) => {
        e.target.disabled = true;
        try { await api.put(url(c), { zi, ce: 'plecare', luat_de: cine.value, la: ora.value }); dl.close(); reia(); } catch (ex) { err.replaceChildren(eroare(ex.message)); e.target.disabled = false; }
      }));
    setTimeout(() => cine.focus(), 50);
  }
  function lista(c) {
    const loc2 = h('div');
    const err = h('div');
    const deseneaza = () => pune(loc2, c.persoane.length
      ? h('ul', { class: 'g-lista' }, ...c.persoane.map((x) => h('li', {}, h('b', {}, x.nume), x.relatie ? ` · ${x.relatie}` : '', x.telefon ? h('span', { class: 'g-mic' }, ` · ${x.telefon}`) : '',
        x.de_familie ? h('span', { class: 'g-eticheta' }, '✍️ de la familie') : null,
        poate ? btn('🗑️', async () => {
          if (!confirm(`Îl scoateți pe ${x.nume} de pe listă?`)) return;
          try { c.persoane = (await api.del(`${B}/${stare.org.id}/grupe/${g.id}/copii/${c.id}/persoane/${x.id}`)).persoane; deseneaza(); } catch (ex) { err.replaceChildren(eroare(ex.message)); }
        }, 'alb mic') : null)))
      : h('p', { class: 'g-muted' }, 'Nu e nimeni pe listă.'));
    deseneaza();
    const f = h('form', { class: 'g-form' },
      h('label', {}, 'Numele și prenumele', h('input', { name: 'nume', maxLength: 60, required: true })),
      h('label', {}, 'Cine este', h('select', { name: 'relatie' }, h('option', { value: '' }, '—'), ...p.relatii.map((r) => h('option', { value: r }, r)))),
      h('label', {}, 'Telefonul (opțional)', h('input', { name: 'telefon', type: 'tel', maxLength: 20 })));
    dialog(`👥 Cine poate veni după ${c.prenume}`,
      h('p', { class: 'g-mic' }, 'Treceți doar persoanele scrise de familie (cererea de înscriere sau un mesaj). Familia poate adăuga și ea persoane (✍️). Telefonul îl vedeți doar dumneavoastră; părintele vede pe pagina lui numele și cine este. Nu treceți CNP, data nașterii sau seria buletinului.'),
      loc2,
      poate ? f : null,
      err,
      poate ? btn('+ Adaugă pe listă', async () => {
        try { c.persoane = (await api.post(`${B}/${stare.org.id}/grupe/${g.id}/copii/${c.id}/persoane`, Object.fromEntries(new FormData(f)))).persoane; f.reset(); err.replaceChildren(); deseneaza(); reia(); } catch (ex) { err.replaceChildren(eroare(ex.message)); }
      }) : null);
  }
  const sositi = p.copii.filter((c) => c.sosit_la).length;
  const plecati = p.copii.filter((c) => c.plecat_la).length;
  pune(loc, card(null,
    h('div', { class: 'g-rand' },
      btn('◀', () => filaSosire(loc, g, _d, ziPlus(zi, -1)), 'alb mic'),
      h('b', { class: 'g-zi' }, data(zi)),
      !azi ? btn('▶', () => filaSosire(loc, g, _d, ziPlus(zi, 1)), 'alb mic') : null,
      h('span', { class: 'g-spatiu' }),
      h('span', { class: 'g-mic' }, `${sositi} au sosit · ${sositi - plecati} sunt aici · ${plecati} au plecat`)),
    h('p', { class: 'g-mic' }, azi ? 'Atingeți „A sosit” când copilul ajunge (îl trece și prezent). La plecare, alegeți cine a venit după copil.' : 'O zi trecută: ora se scrie de mână. Se poate corecta cel mult 7 zile în urmă.'),
    [0, 6].includes(new Date(`${zi}T12:00:00Z`).getUTCDay()) ? nota(t('E zi de weekend. Dacă grădinița are program și azi, notați ca de obicei.')) : null,
    mesajLoc,
    h('div', { class: 'g-preluare' }, ...p.copii.map((c) => h('div', { class: `g-copil ${c.plecat_la ? 'plecat' : c.sosit_la ? 'prezent' : ''}` },
      h('div', { class: 'g-nume' }, h('b', {}, numeCopil(c)),
        h('span', { class: 'g-mic' }, c.plecat_la ? ` · sosit ${c.sosit_la} · plecat ${c.plecat_la} cu ${c.luat_de}` : c.sosit_la ? ` · sosit la ${c.sosit_la}` : ' · nu a sosit')),
      c.plecat_la && c.autorizat === false ? h('span', { class: 'g-eticheta rosu' }, '⚠️ nu era pe listă') : null,
      c.anuntat.length && !c.plecat_la ? h('span', { class: 'g-eticheta', title: c.anuntat.join(' · ') }, `🚸 ${c.anuntat[0].slice(0, 60)}`) : null,
      h('div', { class: 'g-rand' },
        poate && !c.sosit_la ? btn('✓ A sosit', (e) => (azi ? trimite(c, { ce: 'sosire' }, e.target) : oraDialog(`✓ A sosit ${c.prenume}`, 'sosire', c)), 'mic') : null,
        poate && c.sosit_la && !c.plecat_la ? btn('🚪 Pleacă', () => pleaca(c), 'mic') : null,
        poate && c.sosit_la && !c.plecat_la ? btn('↩︎', () => confirm('Anulați sosirea?') && trimite(c, { ce: 'anuleaza_sosirea' }), 'alb mic') : null,
        poate && c.plecat_la ? btn('↩︎ Anulează plecarea', () => confirm('Anulați plecarea?') && trimite(c, { ce: 'anuleaza_plecarea' }), 'alb mic') : null,
        btn(`👥 ${c.persoane.length}`, () => lista(c), 'alb mic')))))));
  for (const b of loc.querySelectorAll('.g-preluare .g-rand button:last-child')) b.setAttribute('aria-label', 'Cine poate veni după copil');
}

// 📚 temele pe copil (after-school): la fiecare copil, materia, cum a rămas tema și cât ajutor i-a trebuit
const CULOARE_TEMA = { gata: 'verde', partial: 'galben', acasa: 'rosu', fara: '' };
async function filaTeme(loc, g, _d, zi = stare.info.zi) {
  const r = await api.get(`${B}/${stare.org.id}/grupe/${g.id}/teme?zi=${zi}`);
  const poate = ['director', 'profesor', 'secretariat'].includes(stare.info.gradinita.role);
  const azi = zi === r.azi;
  const mesajLoc = h('div');
  const url = (c) => `${B}/${stare.org.id}/grupe/${g.id}/teme/${c.id}`;
  const reia = () => filaTeme(loc, g, _d, zi);
  const alegeri = (titlu, optiuni, ales, la) => h('fieldset', { class: 'g-alegeri' }, h('legend', {}, titlu),
    ...optiuni.map(([k, v]) => h('button', { type: 'button', class: `g-chip ${ales === k ? 'activ' : ''}`, 'aria-pressed': ales === k ? 'true' : 'false', onclick: (e) => {
      la(k);
      e.currentTarget.parentElement.querySelectorAll('.g-chip').forEach((b) => { const a = b === e.currentTarget; b.classList.toggle('activ', a); b.setAttribute('aria-pressed', a ? 'true' : 'false'); });
    } }, v)));
  function tema(c, vechi) {
    const v = { materie: vechi?.materie || null, stare: vechi?.stare || 'gata', ajutor: vechi?.ajutor || '' };
    const notaIn = h('input', { maxLength: 200, value: vechi?.nota || '', placeholder: 'De exemplu: exercițiile 3 și 4 rămân pentru acasă', 'aria-label': 'O notă pentru familie (opțional)' });
    const err = h('div');
    const facute = new Set(c.teme.map((x) => x.materie));
    const dl = dialog(`📚 ${numeCopil(c)}${c.clasa_text ? ` · ${c.clasa_text}` : ''}`,
      alegeri('Materia', c.materii.filter((m) => !facute.has(m.id) || m.id === vechi?.materie).map((m) => [m.id, m.nume]), v.materie, (k) => { v.materie = k; }),
      alegeri('Cum a rămas tema', Object.entries(r.stari).filter(([k]) => k !== 'fara'), v.stare, (k) => { v.stare = k; }),
      alegeri('Ajutor', Object.entries(r.ajutor), v.ajutor, (k) => { v.ajutor = k; }),
      h('label', { class: 'g-form' }, 'O notă pentru familie (opțional)', notaIn),
      err,
      h('div', { class: 'g-rand' },
        btn('💾 Salvează', async () => {
          if (!v.materie) { err.replaceChildren(eroare('Alegeți materia.')); return; }
          try { await api.put(url(c), { zi, ...v, nota: notaIn.value }); dl.close(); reia(); } catch (ex) { err.replaceChildren(eroare(ex.message)); }
        }),
        vechi ? btn('🗑️ Șterge', async () => { try { await api.put(url(c), { zi, materie: vechi.materie, stare: 'sterge' }); dl.close(); reia(); } catch (ex) { err.replaceChildren(eroare(ex.message)); } }, 'alb') : null));
    return dl;
  }
  const cuTeme = r.copii.filter((c) => c.teme.length).length;
  pune(loc, card(null,
    h('div', { class: 'g-rand' },
      btn('◀', () => filaTeme(loc, g, _d, ziPlus(zi, -1)), 'alb mic'),
      h('b', { class: 'g-zi' }, data(zi)),
      !azi ? btn('▶', () => filaTeme(loc, g, _d, ziPlus(zi, 1)), 'alb mic') : null,
      h('span', { class: 'g-spatiu' }),
      h('span', { class: 'g-mic' }, `${cuTeme} din ${r.copii.length} copii au temele notate`)),
    h('p', { class: 'g-mic' }, 'La fiecare copil: „+ Temă”, alegeți materia, cum a rămas și cât ajutor i-a trebuit. Familia vede pe pagina ei temele de azi. Nu e catalog: nu se dau note.'),
    mesajLoc,
    h('div', { class: 'g-preluare' }, ...r.copii.map((c) => h('div', { class: `g-copil ${c.teme.length && c.teme.every((x) => x.stare === 'gata' || x.stare === 'fara') ? 'prezent' : ''}` },
      h('div', { class: 'g-nume' }, h('b', {}, numeCopil(c)), c.clasa_text ? h('span', { class: 'g-mic' }, ` · ${c.clasa_text}`) : null),
      c.teme.length ? h('div', { class: 'g-rand' }, ...c.teme.map((x) => h('button', { type: 'button', class: `g-eticheta ${CULOARE_TEMA[x.stare]}`, disabled: !poate || x.materie === 'toate', title: x.nota || '', onclick: () => tema(c, x) },
        x.materie === 'toate' ? '— Nu are teme azi' : `${x.materie_text}: ${x.stare_text.replace(/^\S+ /, '').toLowerCase()}${x.ajutor ? ` · ${x.ajutor_text.toLowerCase()}` : ''}${x.nota ? ' · 📝' : ''}`))) : null,
      poate ? h('div', { class: 'g-rand' },
        btn('+ Temă', () => tema(c), 'mic'),
        !c.teme.length ? btn('— Nu are teme', async (e) => { e.target.disabled = true; try { await api.put(url(c), { zi, materie: 'toate', stare: 'fara' }); reia(); } catch (ex) { mesaj(mesajLoc, ex.message, false); e.target.disabled = false; } }, 'alb mic') : null,
        c.teme.some((x) => x.materie === 'toate') ? btn('↩︎', async () => { await api.put(url(c), { zi, materie: 'toate', stare: 'sterge' }); reia(); }, 'alb mic') : null) : null)))));
}

// 💡 idei de activități: banca de activități pe teme anuale, domenii și grupe, plus întâlnirea de dimineață
// și tranzițiile. Sunt idei de adaptat, nu documente oficiale; nu se salvează nimic.
async function ideiPagina(ales = {}) {
  const q = new URLSearchParams(Object.entries(ales).filter(([, v]) => v)).toString();
  const r = await api.get(`${B}/${stare.org.id}/idei${q ? `?${q}` : ''}`);
  const alege = (camp, v) => ideiPagina({ ...ales, [camp]: ales[camp] === v ? '' : v });
  const chips = (titlu, camp, optiuni) => h('fieldset', { class: 'g-alegeri' }, h('legend', {}, titlu),
    h('button', { type: 'button', class: `g-chip ${!ales[camp] ? 'activ' : ''}`, 'aria-pressed': !ales[camp] ? 'true' : 'false', onclick: () => alege(camp, '') }, 'Toate'),
    ...Object.entries(optiuni).map(([k, v]) => h('button', { type: 'button', class: `g-chip ${ales[camp] === k ? 'activ' : ''}`, 'aria-pressed': ales[camp] === k ? 'true' : 'false', onclick: () => alege(camp, k) }, v)));
  const cauta = h('input', { type: 'search', value: r.ales.cauta, placeholder: 'de exemplu: frunze, apă, numărat', 'aria-label': 'Caută în activități' });
  const formCauta = h('form', { class: 'g-rand nu-tipari', onsubmit: (e) => { e.preventDefault(); ideiPagina({ ...ales, cauta: cauta.value.trim() }); } }, cauta, h('button', { class: 'g-btn alb', type: 'submit' }, '🔍 Caută'));
  pagina(
    h('div', { class: 'g-titlu' }, link('← Prima pagină', B, 'g-inapoi'), h('h1', {}, '💡 Idei de activități')),
    card(null,
      h('p', {}, `${r.total} de activități originale, pe cele 6 teme anuale și cele 5 domenii experiențiale, pentru grupa mică, mijlocie și mare. Sunt idei de pornire: le alegeți și le adaptați grupei dumneavoastră.`),
      chips('Tema anuală', 'tema', r.teme),
      chips('Domeniul', 'domeniu', r.domenii),
      chips('Categoria', 'categorie', r.categorii),
      chips('Domeniul de dezvoltare', 'dezvoltare', Object.fromEntries(Object.entries(r.dezvoltari).map(([k, v]) => [k, `${k}. ${DEZV_SCURT[k] || v}`]))),
      chips('Grupa', 'nivel', r.niveluri),
      formCauta,
      h('div', { class: 'g-rand' }, btn('🌅 Întâlnirea de dimineață și tranzițiile', () => ideiDimineata()), h('span', { class: 'g-spatiu' }), btn('🖨️ Tipărește lista', () => window.print(), 'alb'))),
    h('p', { class: 'g-muted' }, r.activitati.length === r.total ? `Toate cele ${r.total} de activități.` : `${r.activitati.length} ${r.activitati.length === 1 ? 'activitate' : 'activități'} din ${r.total}.`),
    r.activitati.length ? h('div', { class: 'g-idei' }, ...r.activitati.map((a) => ideeCard(a, r))) : card(null, h('p', {}, 'Nicio activitate pentru alegerea aceasta. Încercați „Toate” la unul dintre filtre.')));
}
// 🧭 domeniile de dezvoltare A–E, pe scurt (pe butoane); numele întregi vin de la server
const DEZV_SCURT = { A: 'Fizică și sănătate', B: 'Socio-emoțională', C: 'Atitudini în învățare', D: 'Limbaj și comunicare', E: 'Cognitivă, cunoașterea lumii' };
function ideeCard(a, r) {
  const sec = (titlu, ...x) => h('div', { class: 'g-idee-sec' }, h('b', {}, titlu), ...x);
  return h('details', { class: 'g-card g-idee' },
    h('summary', {}, h('span', { class: 'g-idee-titlu' }, a.titlu),
      h('span', { class: 'g-idee-etichete' },
        h('span', { class: 'g-eticheta' }, r.domenii[a.domeniu] || a.domeniu),
        h('span', { class: 'g-eticheta' }, a.categorie),
        h('span', { class: 'g-eticheta' }, a.tip),
        h('span', { class: 'g-eticheta' }, `⏱️ ${a.durata}`))),
    h('p', { class: 'g-mic' }, `Tema: ${r.teme[a.tema]} · ${a.nivel.map((n) => r.niveluri[n]).join(', ')}${a.centru ? ` · centrul ${a.centru}` : ''}${a.saptamana && r.saptamani ? ` · din săptămâna „${r.saptamani[a.saptamana]}”, ziua ${a.zi}` : ''}`),
    sec('🎯 Ce urmărim', h('p', {}, a.ce_urmarim)),
    a.dezvoltare?.length && r.dezvoltari ? sec('🧭 Domeniile de dezvoltare', h('p', {}, a.dezvoltare.map((k) => `${k}. ${r.dezvoltari[k]}`).join(' · '))) : null,
    sec('🧺 Materiale', h('ul', {}, ...a.materiale.map((m) => h('li', {}, m)))),
    sec('👣 Pașii', h('ol', {}, ...a.pasi.map((p) => h('li', {}, p)))),
    sec('🐣 Mai ușor', h('p', {}, a.mai_usor)),
    sec('🚀 Mai greu', h('p', {}, a.mai_greu)),
    sec('👀 Ce puteți observa', h('p', {}, a.observare)),
    sec('🏠 Pentru părinți, acasă', h('p', {}, a.acasa)));
}
// 💡 Idei după teme (after-school, CP–IV): activități fără ecran pentru grupa amestecată, cu filtre.
async function ideiAS(ales = {}) {
  const q = new URLSearchParams(Object.entries(ales).filter(([, v]) => v)).toString();
  const r = await api.get(`${B}/${stare.org.id}/idei${q ? `?${q}` : ''}`);
  const alege = (camp, v) => ideiAS({ ...ales, [camp]: ales[camp] === v ? '' : v });
  const chips = (titlu, camp, optiuni) => h('fieldset', { class: 'g-alegeri' }, h('legend', {}, titlu),
    h('button', { type: 'button', class: `g-chip ${!ales[camp] ? 'activ' : ''}`, 'aria-pressed': !ales[camp] ? 'true' : 'false', onclick: () => alege(camp, '') }, 'Toate'),
    ...Object.entries(optiuni).map(([k, v]) => h('button', { type: 'button', class: `g-chip ${ales[camp] === k ? 'activ' : ''}`, 'aria-pressed': ales[camp] === k ? 'true' : 'false', onclick: () => alege(camp, k) }, v)));
  const cauta = h('input', { type: 'search', value: r.ales.cauta, placeholder: 'de exemplu: minge, bani, poveste, carton', 'aria-label': 'Caută în activități' });
  const formCauta = h('form', { class: 'g-rand nu-tipari', onsubmit: (e) => { e.preventDefault(); ideiAS({ ...ales, cauta: cauta.value.trim() }); } }, cauta, h('button', { class: 'g-btn alb', type: 'submit' }, '🔍 Caută'));
  const n = r.activitati.length;
  pagina(
    h('div', { class: 'g-titlu' }, link('← Prima pagină', B, 'g-inapoi'), h('h1', {}, '💡 Idei după teme')),
    card(null,
      h('p', {}, `${r.total} de activități originale pentru după teme, fără ecran, gândite pentru o grupă amestecată (de la CP la clasa a IV-a): cum joacă împreună cei mici și cei mari, varianta mai ușoară și mai grea, și 5 minute pentru acasă, de pus în raportul de seară.`),
      chips('Domeniul', 'domeniu', r.domenii),
      chips('Clasa', 'clasa', r.clase),
      chips('Unde', 'loc', { sala: 'În sală', afara: 'Afară' }),
      chips('Cât durează', 'durata', r.durate),
      h('div', { class: 'g-rand' }, h('button', { type: 'button', class: `g-chip ${ales.fara_materiale ? 'activ' : ''}`, 'aria-pressed': ales.fara_materiale ? 'true' : 'false', onclick: () => alege('fara_materiale', '1') }, '🙌 Fără materiale')),
      formCauta,
      h('div', { class: 'g-rand' }, h('span', { class: 'g-spatiu' }), btn('🖨️ Tipărește lista', () => window.print(), 'alb'))),
    h('p', { class: 'g-muted' }, n === r.total ? `Toate cele ${r.total} de activități.` : `${n} ${n === 1 ? 'activitate' : 'activități'} din ${r.total}.`),
    n ? h('div', { class: 'g-idei' }, ...r.activitati.map((a) => ideeASCard(a, r))) : card(null, h('p', {}, 'Nicio activitate pentru alegerea aceasta. Încercați „Toate” la unul dintre filtre.')));
}
function ideeASCard(a, r) {
  const sec = (titlu, ...x) => h('div', { class: 'g-idee-sec' }, h('b', {}, titlu), ...x);
  const clase = a.clase.length === 5 ? 'CP–IV' : a.clase.join(', ');
  return h('details', { class: 'g-card g-idee' },
    h('summary', {}, h('span', { class: 'g-idee-titlu' }, a.titlu),
      h('span', { class: 'g-idee-etichete' },
        h('span', { class: 'g-eticheta' }, r.domenii[a.domeniu] || a.domeniu),
        h('span', { class: 'g-eticheta' }, a.tip),
        h('span', { class: 'g-eticheta' }, `⏱️ ${a.durata}`),
        h('span', { class: 'g-eticheta' }, clase))),
    h('p', { class: 'g-mic' }, `${r.grupari[a.grupare] || a.grupare} · ${r.locuri[a.loc] || a.loc}${a.materiale.length ? '' : ' · fără materiale'}`),
    sec('🎯 Ce exersează', h('p', {}, a.ce_exerseaza)),
    a.materiale.length ? sec('🧺 Materiale', h('ul', {}, ...a.materiale.map((m) => h('li', {}, m)))) : null,
    sec('👣 Pașii', h('ol', {}, ...a.pasi.map((p) => h('li', {}, p)))),
    sec('👫 Cei mici și cei mari împreună', h('p', {}, a.grupa_mixta)),
    sec('🐣 Mai ușor', h('p', {}, a.mai_usor)),
    sec('🚀 Mai greu', h('p', {}, a.mai_greu)),
    sec('🏠 5 minute acasă', h('p', {}, a.acasa)));
}
async function ideiDimineata() {
  const r = await api.get(`${B}/${stare.org.id}/idei/dimineata`);
  pagina(
    h('div', { class: 'g-titlu' }, link('← Ideile de activități', `${B}/idei`, 'g-inapoi'), h('h1', {}, '🌅 Întâlnirea de dimineață și tranzițiile')),
    card('🌅 Pentru întâlnirea de dimineață',
      h('p', { class: 'g-mic' }, 'Salutul, prezența și calendarul naturii rămân ca de obicei. Aici sunt idei pentru partea care se schimbă în fiecare zi. Nu e o verificare de cunoștințe: copiii povestesc, ascultă și fac ceva împreună.'),
      ...Object.entries(r.tipuri).map(([k, v]) => h('div', { class: 'g-idee-sec' }, h('h3', {}, v),
        h('ul', { class: 'g-lista' }, ...r.intalnire.filter((x) => x.tip === k).map((x) => h('li', {}, h('b', {}, x.titlu), `: ${x.cum}`)))))),
    card('🔔 Tranziții: numărători și jocuri scurte',
      h('p', { class: 'g-mic' }, 'Pentru trecerea de la o activitate la alta, la strânsul jucăriilor sau la așezatul în cerc. Toate sunt scrise de noi.'),
      h('div', { class: 'g-idei' }, ...r.tranzitii.map((x) => h('div', { class: 'g-card g-tranzitie' }, h('b', {}, x.titlu), h('p', { class: 'g-vers' }, x.text))))),
    h('div', { class: 'g-rand' }, btn('🖨️ Tipărește', () => window.print(), 'alb')));
}

// 📅 programul pe tot anul (36 de săptămâni): aceeași temă și aceleași subiecte, zi de zi, ca „Ideea zilei” din aplicația
// de acasă. Pe zi: întâlnirea, 2 activități, mișcarea, încheierea; mesajul săptămânii poate pleca la părinți ca anunț.
const ZILE_SAPT = ['Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri'];
const CHEIE_SAPT = 'gradinita:saptamana';
async function saptamaniPagina() {
  const r = await api.get(`${B}/${stare.org.id}/saptamani`);
  const ultima = localStorage.getItem(CHEIE_SAPT);
  pagina(
    h('div', { class: 'g-titlu' }, link('← Prima pagină', B, 'g-inapoi'), h('h1', {}, '📅 Programul pe tot anul')),
    card(null,
      h('p', {}, '36 de săptămâni tematice gata pregătite, tot anul școlar (câte 6 pe fiecare temă anuală): pentru fiecare zi, noutatea de la întâlnirea de dimineață, două activități pe domenii diferite, un joc de mișcare și încheierea zilei. Pentru fiecare săptămână: scopul, cuvintele noi, centrele și mesajul pentru părinți.'),
      h('p', { class: 'g-mic' }, '🏠 Familiile care folosesc sKOOLplay acasă (3–6 ani) găsesc la „📚 Împreună” aceeași temă, cu același subiect în aceeași zi. Ordinea e o propunere: alegeți săptămâna potrivită grupei și anotimpului.')),
    h('div', { class: 'g-grila' }, ...r.saptamani.map((s) => h('a', { class: `g-grupa${s.id === ultima ? ' g-ales' : ''}`, href: `${B}/saptamani/${s.id}`, onclick: (e) => { e.preventDefault(); mergi(`${B}/saptamani/${s.id}`); } },
      h('span', { class: 'g-mic' }, `Săptămâna ${s.nr}${s.id === ultima ? ' · deschisă ultima dată' : ''}`),
      h('b', {}, `${s.emoji} ${s.titlu}`),
      h('span', { class: 'g-muted' }, s.tema_text),
      h('span', { class: 'g-mic' }, s.scop)))));
}
async function saptamanaPagina(id) {
  const s = await api.get(`${B}/${stare.org.id}/saptamani/${id}`);
  localStorage.setItem(CHEIE_SAPT, id);
  const sec = (titlu, ...x) => h('div', { class: 'g-idee-sec' }, h('b', {}, titlu), ...x);
  const vecin = (v, sageata) => (v ? link(sageata === '←' ? `← ${v.emoji} ${v.titlu}` : `${v.emoji} ${v.titlu} →`, `${B}/saptamani/${v.id}`, 'g-link-btn') : h('span'));
  const roluri = ['director', 'profesor', 'secretariat'].includes(stare.info.gradinita.role);
  const grupe = stare.info.grupe || [];
  const mLoc = h('div');
  const textParinti = `${s.parinti}\n\nPentru weekend: ${s.weekend}`;
  const alegGrupa = h('select', {}, ...grupe.map((g) => h('option', { value: g.id }, g.nume)));
  // ✓ bifele activităților făcute, pe grupă (din „🗓️ Anul grupei” sau grupa educatoarei)
  const gidBife = Number(new URLSearchParams(location.search).get('grupa')) || (grupe.length === 1 ? grupe[0].id : 0);
  const grupaBife = grupe.find((g) => g.id === gidBife);
  let bife = null;
  if (roluri && grupaBife) {
    try { const pl = await api.get(`${B}/${stare.org.id}/grupe/${grupaBife.id}/plan`); if (pl.poate_schimba) bife = new Set(pl.bife); } catch { bife = null; }
  }
  if (grupaBife) alegGrupa.value = String(grupaBife.id);
  const bifa = (a) => (bife ? h('label', { class: 'g-bifa-act nu-tipari' },
    h('input', { type: 'checkbox', checked: bife.has(a.id), onchange: async (e) => {
      try { const r = await api.post(`${B}/${stare.org.id}/grupe/${grupaBife.id}/bife`, { activitate_id: a.id, facut: e.target.checked }); bife = new Set(r.bife); }
      catch (ex) { e.target.checked = !e.target.checked; alert(ex.message); }
    } }), `Am făcut-o cu grupa ${grupaBife.nume}`) : null);
  const trimite = roluri && grupe.length ? h('div', { class: 'g-rand nu-tipari' }, grupe.length > 1 ? alegGrupa : null,
    btn('📣 Trimite părinților grupei', async (e) => {
      const gid = Number(alegGrupa.value || grupe[0].id);
      if (!confirm(`Trimiteți mesajul săptămânii „${s.titlu}” familiilor grupei ${grupe.find((g) => g.id === gid)?.nume || ''}?`)) return;
      e.target.disabled = true;
      try {
        await api.post(`${B}/${stare.org.id}/anunturi`, { grupa_id: gid, titlu: `Săptămâna aceasta: ${s.emoji} ${s.titlu}`, text: textParinti });
        mesaj(mLoc, '✓ Mesajul a ajuns la familiile grupei, la „📣 Anunțuri”.');
      } catch (ex) { mesaj(mLoc, ex.message, false); e.target.disabled = false; }
    })) : null;
  pagina(
    h('div', { class: 'g-titlu' }, grupaBife && new URLSearchParams(location.search).get('grupa') ? link(`← Anul grupei ${grupaBife.nume}`, `${B}/grupa/${grupaBife.id}/an`, 'g-inapoi') : link('← Programul pe tot anul', `${B}/saptamani`, 'g-inapoi'), h('h1', {}, `${s.emoji} Săptămâna ${s.nr}: ${s.titlu}`), h('p', { class: 'g-muted' }, `Tema anuală: „${s.tema_text}”`)),
    card('🎯 Ce urmărim săptămâna aceasta', h('p', {}, s.scop),
      sec('🔤 Cuvintele noi', h('p', {}, s.cuvinte.join(', '))),
      sec('🧩 Centrele deschise toată săptămâna', h('ul', {}, ...s.centre.map((c) => h('li', {}, h('b', {}, c.centru), `: ${c.ce_pregatim}`)))),
      h('div', { class: 'g-rand nu-tipari' }, btn('🖨️ Tipărește săptămâna', () => { document.querySelectorAll('.g-idee').forEach((d) => (d.open = true)); window.print(); }, 'alb'))),
    ...s.zile.map((z) => card(`${ZILE_SAPT[z.zi - 1]}${z.zi === 5 ? ': ce am aflat săptămâna aceasta' : ''}`,
      h('div', { class: 'g-rand nu-tipari' }, btn('🖥️ Arată copiilor', () => arataCopiilor(s.id, z.zi), 'alb mic'),
        btn('🎲 Jocul grupei', () => jocGrupa(s.id, z.zi, grupaBife?.nivel), 'alb mic'),
        h('span', { class: 'g-mic' }, 'Ideea zilei și jocul cu 8 întrebări, pe tot ecranul, pentru tablă sau proiector')),
      sec('🌅 La întâlnirea de dimineață', h('p', {}, z.intalnire)),
      h('div', { class: 'g-idei' }, ...z.activitati.flatMap((a) => [ideeCard(a, s), bifa(a)].filter(Boolean))),
      sec('🤸 Mișcare', h('p', {}, z.miscare)),
      sec('👋 La sfârșitul zilei', h('p', {}, z.final)))),
    card('🏠 Mesajul săptămânii pentru părinți', h('p', { class: 'g-text' }, textParinti), trimite, mLoc,
      h('p', { class: 'g-mic' }, 'Îl puteți și copia în grupul părinților. Familiile cu sKOOLplay acasă găsesc tema la „📚 Împreună”.')),
    h('div', { class: 'g-rand nu-tipari' }, vecin(s.inainte, '←'), h('span', { class: 'g-spatiu' }), vecin(s.dupa, '→')));
}

/** 🖥️ Arată copiilor (ideea zilei pe tot ecranul); ziua implicită: azi (luni–vineri), altfel luni. */
// 🎲 jocul grupei: 8 întrebări pe zi, toată grupa sau două echipe (public/js/centru/joc-grupa.js)
async function jocGrupa(saptamana, zi, nivel) {
  const azi = new Date().getDay();
  try { (await import('./joc-grupa.js')).jocGrupa({ saptamana, zi: zi || (azi >= 1 && azi <= 5 ? azi : 1), nivel }); }
  catch (e) { alert(e.message); }
}
async function arataCopiilor(saptamana, zi) {
  const azi = new Date().getDay();
  try { (await import('./arata.js')).arataCopiilor({ saptamana, zi: zi || (azi >= 1 && azi <= 5 ? azi : 1) }); }
  catch (e) { alert(e.message); }
}

// ---------------------------------------------------------------- 🗓️ anul grupei: 36 de săptămâni, trase în ordinea dorită
// Propunerea noastră e ordinea programului; educatoarea trage săptămânile (⠿) cu degetul sau mouse-ul, ori le mută cu ↑ ↓.
// Locurile goale sunt săptămâni libere (de exemplu „Școala altfel”, „Săptămâna verde” sau o temă a grădiniței).
// Bifa „✓ Am terminat” trece la săptămâna următoare; părinții grupei o văd pe pagina lor.
async function filaAn(loc, g, _d, r = null) {
  if (!r) r = await api.get(`${B}/${stare.org.id}/grupe/${g.id}/plan`);
  const bife = new Set(r.bife);
  const mLoc = h('div', { 'aria-live': 'polite' });
  const poate = r.poate_schimba;
  const curenta = r.sloturi.find((s) => s.slot === r.curenta);
  const salveaza = async (ordine) => {
    try { await filaAn(loc, g, _d, await api.put(`${B}/${stare.org.id}/grupe/${g.id}/plan`, { ordine })); }
    catch (e) { mesaj(mLoc, e.message, false); }
  };
  const ordine = () => r.sloturi.map((s) => s.saptamana?.id || null);
  const muta = (de, la) => {
    if (de === la || la < 0 || la >= r.sloturi.length) return;
    const o = ordine();
    const [x] = o.splice(de, 1);
    o.splice(la, 0, x);
    salveaza(o);
  };
  const puse = new Set(ordine().filter(Boolean));
  const libere = r.saptamani.filter((s) => !puse.has(s.id));
  const facute = r.sloturi.filter((s) => s.facut).length;
  const cuTema = r.sloturi.filter((s) => s.saptamana).length;

  const cardSlot = (s, i) => {
    const w = s.saptamana;
    const nrBife = w ? w.activitati.filter((a) => bife.has(a)).length : 0;
    const el = h('li', { class: `g-an-slot${w ? '' : ' gol'}${s.facut ? ' facut' : ''}${s.slot === r.curenta ? ' curenta' : ''}`, 'data-i': String(i) },
      poate && w ? h('span', { class: 'g-an-trage', title: 'Trageți ca să mutați săptămâna', 'aria-hidden': 'true' }, '⠿') : h('span', { class: 'g-an-trage gol', 'aria-hidden': 'true' }),
      h('span', { class: 'g-an-nr' }, String(s.slot)),
      w ? h('div', { class: 'g-an-corp' },
        h('a', { href: `${B}/saptamani/${w.id}`, onclick: (e) => { e.preventDefault(); mergi(`${B}/saptamani/${w.id}?grupa=${g.id}`); } }, h('b', {}, `${w.emoji} ${w.titlu}`)),
        h('span', { class: `g-an-tema tema-${w.tema}` }, w.tema_text),
        h('span', { class: 'g-mic' }, `${s.facut ? '✓ Făcută' : s.slot === r.curenta ? '▶ În curs' : 'Urmează'} · ${nrBife}/${w.activitati.length} activități bifate`))
        : h('div', { class: 'g-an-corp' }, h('span', { class: 'g-muted' }, 'Săptămână liberă'),
          poate && libere.length ? h('select', { 'aria-label': `Puneți o temă la săptămâna ${s.slot}`, onchange: (e) => { const o = ordine(); o[i] = e.target.value; salveaza(o); } },
            h('option', { value: '' }, '+ Puneți o temă…'), ...libere.map((x) => h('option', { value: x.id }, `${x.emoji} ${x.titlu}`))) : null),
      poate && w ? h('span', { class: 'g-an-butoane' },
        btn(s.facut ? '↺' : '✓', async () => {
          try { await filaAn(loc, g, _d, await api.post(`${B}/${stare.org.id}/grupe/${g.id}/plan/${s.slot}/facut`, { facut: !s.facut })); }
          catch (e) { mesaj(mLoc, e.message, false); }
        }, s.facut ? 'alb mic' : 'mic'),
        btn('↑', () => muta(i, i - 1), 'alb mic'), btn('↓', () => muta(i, i + 1), 'alb mic'),
        btn('✕', () => { const o = ordine(); o[i] = null; salveaza(o); }, 'alb mic')) : null);
    for (const b of el.querySelectorAll('.g-an-butoane button')) {
      const t0 = b.textContent;
      b.setAttribute('aria-label', { '✓': `Am terminat săptămâna ${s.slot}`, '↺': `Săptămâna ${s.slot} nu e terminată`, '↑': `Mută săptămâna ${s.slot} mai sus`, '↓': `Mută săptămâna ${s.slot} mai jos`, '✕': `Scoate tema de la săptămâna ${s.slot}` }[t0] || t0);
    }
    return el;
  };
  const lista = h('ol', { class: 'g-an-lista' }, ...r.sloturi.map(cardSlot));
  if (poate) tragere(lista, muta);

  // tot anul dintr-o privire: temele anuale × domeniile experiențiale, câte activități are planul în fiecare
  const dom = Object.entries(r.domenii);
  const tabel = h('table', { class: 'g-tabel g-an-tabel' },
    h('thead', {}, h('tr', {}, h('th', {}, 'Tema anuală'), h('th', {}, 'Săpt.'), ...dom.map(([k, v]) => h('th', { title: v }, k)))),
    h('tbody', {}, ...Object.entries(r.teme).map(([k, v]) => h('tr', {},
      h('th', {}, h('span', { class: `g-an-tema tema-${k}` }, v)),
      h('td', {}, String(r.acoperire.saptamani_pe_tema[k])),
      ...dom.map(([d]) => { const n = r.acoperire.tabel[k][d]; return h('td', { class: n ? '' : 'g-an-lipsa' }, n ? String(n) : '—'); })))));
  const dz = Object.entries(r.dezvoltari || {});
  const tabelDz = dz.length ? h('table', { class: 'g-tabel g-an-tabel' },
    h('thead', {}, h('tr', {}, h('th', {}, 'Tema anuală'), ...dz.map(([k, v]) => h('th', { title: v }, k)))),
    h('tbody', {}, ...Object.entries(r.teme).map(([k, v]) => h('tr', {},
      h('th', {}, h('span', { class: `g-an-tema tema-${k}` }, v)),
      ...dz.map(([d]) => { const n = r.acoperire.dezvoltare[k][d]; return h('td', { class: n ? '' : 'g-an-lipsa' }, n ? String(n) : '—'); }))))) : null;
  const fara = Object.entries(r.acoperire.saptamani_pe_tema).filter(([, n]) => !n).map(([k]) => `„${r.teme[k]}”`);

  pune(loc,
    card(`🗓️ Anul grupei ${g.nume}: 36 de săptămâni`,
      h('p', {}, `Anul școlar 2026–2027 are 36 de săptămâni de cursuri (Ordinul 3.194/2026), cu „Școala altfel” și „Săptămâna verde”. Ordinea de mai jos e propunerea noastră; ${poate ? 'o puteți schimba trăgând de ⠿ sau cu ↑ ↓' : 'o schimbă educatoarele grupei'}.`),
      h('p', { class: 'g-mic' }, `${facute} din ${cuTema} săptămâni cu temă sunt făcute · ${r.sloturi.length - cuTema} săptămâni libere${r.propusa ? ' · ordinea propusă (încă neschimbată)' : ''}`),
      curenta ? h('div', { class: 'g-an-acum' }, h('b', {}, `▶ Săptămâna aceasta (${curenta.slot}): ${curenta.saptamana.emoji} ${curenta.saptamana.titlu}`),
        h('span', { class: 'g-mic' }, 'Părinții grupei o văd pe pagina lor, cu mesajul săptămânii.'),
        h('div', { class: 'g-rand' }, link('📖 Deschide programul săptămânii', `${B}/saptamani/${curenta.saptamana.id}?grupa=${g.id}`, 'g-btn'),
          btn('🖥️ Arată copiilor azi', () => arataCopiilor(curenta.saptamana.id), 'alb'),
          btn('🎲 Jocul grupei', () => jocGrupa(curenta.saptamana.id, 0, g.nivel), 'alb'))) : null,
      mLoc),
    card(null, lista),
    card('🧭 Tot anul dintr-o privire',
      h('p', { class: 'g-mic' }, 'Câte activități din planul grupei cad pe fiecare temă anuală și pe fiecare domeniu experiențial (DLC limbă și comunicare, DS științe, DOS om și societate, DEC estetic și creativ, DPM psihomotric). Liniuța arată ce lipsește.'),
      h('div', { class: 'g-tabel-loc' }, tabel),
      tabelDz ? h('p', { class: 'g-mic' }, `Și pe cele 5 domenii de dezvoltare din curriculum: ${dz.map(([k, v]) => `${k}. ${v}`).join('; ')}. O activitate susține de obicei 2–3 domenii; etichetele sunt propunerile noastre.`) : null,
      tabelDz ? h('div', { class: 'g-tabel-loc' }, tabelDz) : null,
      fara.length ? nota(`Fără nicio săptămână încă: ${fara.join(', ')}. Pregătim materialul pentru tot anul.`) : null));
}

/** Tragere cu degetul sau cu mouse-ul (⠿): elementul urmează degetul, iar la ridicare se mută acolo. */
function tragere(lista, muta) {
  lista.addEventListener('pointerdown', (e) => {
    const maner = e.target.closest('.g-an-trage:not(.gol)');
    if (!maner) return;
    const el = maner.closest('.g-an-slot');
    const de = Number(el.dataset.i);
    e.preventDefault();
    maner.setPointerCapture(e.pointerId);
    const y0 = e.clientY;
    let tinta = de;
    el.classList.add('trag');
    const peste = (y) => {
      const sub = [...lista.children].filter((x) => x !== el);
      let i = sub.findIndex((x) => { const b = x.getBoundingClientRect(); return y < b.top + b.height / 2; });
      if (i < 0) i = sub.length;
      return i;
    };
    const misca = (ev) => {
      el.style.transform = `translateY(${ev.clientY - y0}px)`;
      tinta = peste(ev.clientY);
      [...lista.children].forEach((x) => x.classList.remove('aici'));
      const ref = [...lista.children].filter((x) => x !== el)[tinta];
      if (ref) ref.classList.add('aici');
      if (ev.clientY < 60) window.scrollBy(0, -12);
      else if (ev.clientY > window.innerHeight - 60) window.scrollBy(0, 12);
    };
    const gata = () => {
      maner.removeEventListener('pointermove', misca);
      maner.removeEventListener('pointerup', gata);
      maner.removeEventListener('pointercancel', gata);
      el.classList.remove('trag');
      el.style.transform = '';
      [...lista.children].forEach((x) => x.classList.remove('aici'));
      muta(de, tinta);
    };
    maner.addEventListener('pointermove', misca);
    maner.addEventListener('pointerup', gata);
    maner.addEventListener('pointercancel', gata);
  });
}

// 🎲 jocul „după teme”: echipe, fiecare copil răspunde la o întrebare de clasa lui, steluțele merg la echipă;
// 15 minute pe tabletă, apoi un joc fără ecran. Nu se salvează nimic.
async function filaJoc(loc, g, _d, ales = { materie: 'teme', echipe: 2 }) {
  pune(loc, h('p', { class: 'g-muted' }, 'Se pregătesc întrebările…'));
  const r = await api.get(`${B}/${stare.org.id}/grupe/${g.id}/joc?materie=${ales.materie}`);
  const chips = (titlu, optiuni, activ, la) => h('fieldset', { class: 'g-alegeri' }, h('legend', {}, titlu),
    ...optiuni.map(([k, v]) => h('button', { type: 'button', class: `g-chip ${activ === k ? 'activ' : ''}`, 'aria-pressed': activ === k ? 'true' : 'false', onclick: () => la(k) }, v)));
  const fara = r.clase.filter((c) => !c.intrebari.length);
  pune(loc, card(null,
    h('h2', {}, '🎲 Jocul de după teme'),
    h('p', {}, `${r.minute} minute pe tabletă, pe echipe. Fiecare copil răspunde la o întrebare de clasa lui, iar steluțele merg la echipă. La final, un joc fără ecran pentru toată grupa.`),
    chips('Câte echipe', [[2, '2 echipe'], [3, '3 echipe'], [4, '4 echipe']], ales.echipe, (k) => filaJoc(loc, g, _d, { ...ales, echipe: k })),
    chips('Întrebările', Object.entries(r.materii), r.materie, (k) => filaJoc(loc, g, _d, { ...ales, materie: k })),
    r.materie === 'teme' && !r.teme_azi ? nota('Azi nu sunt teme notate în fila „📚 Temele”: întrebările sunt de matematică și limba română.') : null,
    h('ul', { class: 'g-lista' }, ...r.clase.map((c) => h('li', {}, h('b', {}, c.clasa_text), c.copii ? ` (${c.copii} ${c.copii === 1 ? 'copil' : 'copii'})` : '', `: ${c.materii.join(', ').toLowerCase()}`, c.intrebari.length ? '' : ' · nu avem încă întrebări aici'))),
    fara.length === r.clase.length ? nota('Nu avem întrebări pentru alegerea aceasta. Alegeți „Matematică” sau „Limba română”.') : null,
    h('p', { class: 'g-mic' }, 'La clasa pregătitoare și clasa I citiți întrebarea cu voce tare. Nu se salvează nimic: nici răspunsurile, nici steluțele.'),
    fara.length < r.clase.length ? btn(`▶ Pornește jocul (${r.minute} minute)`, () => jocPornit(loc, g, _d, r, ales)) : null));
}
function jocPornit(loc, g, _d, r, ales) {
  const echipe = r.echipe.slice(0, ales.echipe).map((e) => ({ ...e, stele: 0 }));
  const clase = r.clase.filter((c) => c.intrebari.length);
  const pozitie = new Map(clase.map((c) => [c.clasa, 0]));
  const sfarsit = Date.now() + r.minute * 60000;
  let rand = 0;
  const ceas = h('b', { class: 'g-joc-ceas', 'aria-live': 'off' });
  const tabla = h('div', { class: 'g-joc-echipe' });
  const scena = h('div', { class: 'g-joc-scena' });
  const gata = () => { clearInterval(tic); jocFinal(loc, g, _d, r, ales, echipe); };
  const tic = setInterval(() => {
    if (!ceas.isConnected) { clearInterval(tic); return; }
    const ramas = Math.max(0, sfarsit - Date.now());
    ceas.textContent = `⏱️ ${Math.floor(ramas / 60000)}:${String(Math.floor((ramas % 60000) / 1000)).padStart(2, '0')}`;
    if (!ramas) gata();
  }, 500);
  const arataEchipele = () => tabla.replaceChildren(...echipe.map((e, i) => h('span', { class: `g-joc-echipa ${i === rand ? 'activ' : ''}` }, `${e.nume} `, h('b', {}, `${e.stele} ⭐`))));
  function alegeClasa() {
    arataEchipele();
    if (clase.length === 1) { intrebare(clase[0]); return; }
    pune(scena, h('p', { class: 'g-joc-rand' }, `Rândul echipei ${echipe[rand].nume}`),
      h('p', {}, 'Din ce clasă e copilul care răspunde?'),
      h('div', { class: 'g-joc-variante' }, ...clase.map((c) => btn(c.clasa_text, () => intrebare(c), 'alb mare'))));
  }
  function intrebare(c) {
    const lista = c.intrebari;
    const i = pozitie.get(c.clasa);
    pozitie.set(c.clasa, (i + 1) % lista.length);
    const q = lista[i];
    const rezultat = h('div', { 'aria-live': 'polite' });
    const variante = q.choices.map((v, k) => btn(v, () => {
      variante.forEach((b, j) => { b.disabled = true; b.classList.toggle('bun', j === q.corect); if (j === k && k !== q.corect) b.classList.add('gresit'); });
      if (k === q.corect) echipe[rand].stele += 1;
      arataEchipele();
      pune(rezultat, h('p', { class: 'g-joc-rand' }, k === q.corect ? `✓ Corect! +1 ⭐ pentru ${echipe[rand].nume}` : `Răspunsul bun: ${q.choices[q.corect]}. Data viitoare!`),
        btn('Mai departe ➜', () => { rand = (rand + 1) % echipe.length; alegeClasa(); }, 'mare'));
    }, 'alb mare'));
    pune(scena, h('p', { class: 'g-mic' }, `${echipe[rand].nume} · ${c.clasa_text} · ${q.materie}`),
      h('p', { class: 'g-joc-intrebare' }, q.prompt),
      h('div', { class: 'g-joc-variante' }, ...variante),
      rezultat);
  }
  pune(loc, card(null, h('div', { class: 'g-rand' }, ceas, h('span', { class: 'g-spatiu' }), btn('⏹ Gata, terminăm', gata, 'alb mic')), tabla, scena));
  alegeClasa();
}
function jocFinal(loc, g, _d, r, ales, echipe) {
  let k = 0;
  const joc = h('div');
  const arata = () => { const x = r.fara_ecran[k % r.fara_ecran.length]; pune(joc, h('h3', {}, `🤸 ${x.titlu}`), h('p', {}, x.cum), h('p', { class: 'g-mic' }, `🐣 ${x.mici}`)); };
  arata();
  pune(loc,
    card(null, h('h2', {}, '🎉 Bravo tuturor!'), h('div', { class: 'g-joc-echipe' }, ...echipe.map((e) => h('span', { class: 'g-joc-echipa' }, `${e.nume} `, h('b', {}, `${e.stele} ⭐`)))),
      h('p', { class: 'g-mic' }, 'Steluțele rămân aici: nu se salvează și nu ajung la nimeni.')),
    card('Acum, un joc fără ecran', joc, h('div', { class: 'g-rand' }, btn('🔀 Alt joc', () => { k += 1; arata(); }, 'alb'), btn('↺ Încă o rundă', () => filaJoc(loc, g, _d, ales), 'alb'), link('💡 Mai multe idei după teme', `${B}/idei`, 'g-btn alb'))));
}

// copiii grupei: adăugare, import din Excel, alergii, linkul pentru părinți, biletele
async function filaCopii(loc, g, d) {
  const admin = roleAdmin();
  const mesajLoc = h('div');
  const rand = (c) => h('tr', {},
    h('td', {}, h('b', {}, numeCopil(c)), MODULE.clasa ? (c.clasa_text || c.scoala ? h('span', { class: 'g-mic' }, ` · ${[c.clasa_text, c.scoala].filter(Boolean).join(', ')}`) : null) : c.varsta ? h('span', { class: 'g-mic' }, ` · ${c.varsta} ani`) : null),
    d.alergii ? h('td', {}, c.alergii?.alergeni?.length ? h('span', { class: 'g-eticheta rosu' }, '⚠️ ' + c.alergii.alergeni.map((a) => stare.info.alergeni[a]).join(', ')) : h('span', { class: 'g-mic' }, '—'), c.alergii?.nota ? h('div', { class: 'g-mic' }, c.alergii.nota) : null) : null,
    h('td', { class: 'g-actiuni' },
      d.alergii ? btn('⚠️ Alergii', () => alergii(c), 'alb mic') : null,
      btn('🔗 Linkul părintelui', () => linkParinte(c), 'alb mic'),
      admin ? btn('✏️', () => editeaza(c), 'alb mic') : null));
  const tabel = h('table', { class: 'g-tabel' },
    h('thead', {}, h('tr', {}, h('th', {}, 'Copilul'), d.alergii ? h('th', {}, 'Alergii') : null, h('th', {}, ''))),
    h('tbody', {}, ...d.copii.map(rand)));
  const reincarca = async () => grupaPagina(g.id, 'copii');
  function alergii(c) {
    const ales = new Set(c.alergii?.alergeni || []);
    const notaIn = h('textarea', { rows: 3, maxLength: 500, placeholder: 'De exemplu: lapte vegetal la micul dejun; tratamentul de urgență e la cabinet.' }, c.alergii?.nota || '');
    const err = h('div');
    const dl = dialog(`⚠️ Alergiile lui ${c.prenume}`,
      h('p', { class: 'g-mic' }, t('Le văd doar directorul și educatoarele grupei. Treceți doar ce a scris familia sau medicul.')),
      h('div', { class: 'g-bife' }, ...Object.entries(stare.info.alergeni).map(([k, t]) => h('label', { class: 'g-bifa' }, h('input', { type: 'checkbox', checked: ales.has(k), onchange: (e) => (e.target.checked ? ales.add(k) : ales.delete(k)) }), ` ${t}`))),
      h('label', { class: 'g-form' }, 'Ce trebuie să știe cine are grijă de copil', notaIn),
      err,
      btn('💾 Salvează', async () => {
        try {
          await api.put(`${B}/${stare.org.id}/grupe/${g.id}/copii/${c.id}`, { alergii: { alergeni: [...ales], nota: notaIn.value } });
          dl.close();
          reincarca();
        } catch (ex) { err.replaceChildren(eroare(ex.message)); }
      }));
  }
  function linkParinte(c) {
    const url = `${location.origin}${c.link}`;
    const dl = dialog(`🔗 Pagina părinților lui ${c.prenume}`,
      h('p', {}, 'Pe pagina aceasta familia vede anunțurile, meniul și prezența copilului și vă trimite cereri (absență, învoire, cine îl ia azi). Nu are nevoie de cont.'),
      h('input', { value: url, readOnly: true, onclick: (e) => e.target.select(), 'aria-label': 'Linkul pentru părinte' }),
      h('div', { class: 'g-rand' },
        btn('📋 Copiază', async () => { try { await navigator.clipboard.writeText(url); mesaj(mLoc, '✓ Copiat.'); } catch { mesaj(mLoc, 'Selectați linkul și copiați-l.', false); } }, 'alb'),
        admin ? btn('♻️ Link nou', async () => {
          if (!confirm('Linkul vechi nu va mai merge. Faceți unul nou?')) return;
          await api.post(`${B}/${stare.org.id}/grupe/${g.id}/copii/${c.id}/link-nou`);
          dl.close();
          reincarca();
        }, 'alb') : null),
      h('p', { class: 'g-mic' }, 'Linkul e personal: dați-l doar familiei copilului. Dacă a ajuns la cine nu trebuie, faceți un link nou.'));
    const mLoc = h('div');
    dl.insertBefore(mLoc, dl.lastChild);
  }
  function editeaza(c) {
    const err = h('div');
    const f = h('form', { class: 'g-form' },
      h('label', {}, 'Prenumele', h('input', { name: 'prenume', value: c.prenume, required: true, maxLength: 40 })),
      h('label', {}, 'Numele', h('input', { name: 'nume', value: c.nume || '', maxLength: 40 })),
      ...(MODULE.clasa
        ? [h('label', {}, 'Clasa', h('select', { name: 'clasa' }, h('option', { value: '' }, '—'), ...(stare.info.clase || []).map((x, i) => h('option', { value: i, selected: c.clasa === i }, x)))),
          h('label', {}, 'Școala', h('input', { name: 'scoala', value: c.scoala || '', maxLength: 80, placeholder: 'De exemplu: Școala Gimnazială nr. 5' }))]
        : [h('label', {}, 'Vârsta (ani)', h('input', { name: 'varsta', type: 'number', min: 2, max: 7, value: c.varsta ?? '' }))]),
      (stare.info.toate_grupele || []).length > 1 ? h('label', {}, 'Grupa', h('select', { name: 'grupa_id' }, ...stare.info.toate_grupele.map((x) => h('option', { value: x.id, selected: x.id === g.id }, x.nume)))) : null,
      err);
    const dl = dialog(`✏️ ${numeCopil(c)}`, f,
      btn('💾 Salvează', async () => {
        const b = Object.fromEntries(new FormData(f));
        try {
          await api.put(`${B}/${stare.org.id}/grupe/${g.id}/copii/${c.id}`, { ...b, grupa_id: Number(b.grupa_id || g.id) });
          dl.close();
          await incarcaInfo();
          reincarca();
        } catch (ex) { err.replaceChildren(eroare(ex.message)); }
      }),
      btn(t('🗑️ A plecat din grădiniță'), async () => {
        if (!confirm(`Scoateți-l pe ${numeCopil(c)}? Se șterg prezența, cererile și alergiile lui, iar linkul părintelui nu mai merge.`)) return;
        await api.del(`${B}/${stare.org.id}/grupe/${g.id}/copii/${c.id}`);
        dl.close();
        await incarcaInfo();
        reincarca();
      }, 'alb'));
  }
  // adăugarea
  const adauga = h('form', { class: 'g-form g-rand-form' },
    h('label', {}, 'Prenumele', h('input', { name: 'prenume', required: true, maxLength: 40 })),
    h('label', {}, 'Numele', h('input', { name: 'nume', maxLength: 40 })),
    ...(MODULE.clasa
      ? [h('label', {}, 'Clasa', h('select', { name: 'clasa' }, h('option', { value: '' }, '—'), ...(stare.info.clase || []).map((x, i) => h('option', { value: i, selected: false }, x)))),
        h('label', {}, 'Școala', h('input', { name: 'scoala', maxLength: 80 }))]
      : [h('label', {}, 'Vârsta', h('input', { name: 'varsta', type: 'number', min: 2, max: 7, inputMode: 'numeric' }))]),
    h('button', { class: 'g-btn', type: 'submit' }, '+ Adaugă'));
  adauga.onsubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post(`${B}/${stare.org.id}/grupe/${g.id}/copii`, Object.fromEntries(new FormData(adauga)));
      await incarcaInfo();
      reincarca();
    } catch (ex) { mesaj(mesajLoc, ex.message, false); }
  };
  const text = h('textarea', { rows: 6, placeholder: MODULE.clasa ? 'Nume\tPrenume\tClasa\tȘcoala\nPopescu\tAna\ta II-a\tȘcoala nr. 5\nIonescu\tMatei\tCP\tȘcoala nr. 5' : 'Nume\tPrenume\tVârsta\nPopescu\tAna\t4\nIonescu\tMatei\t5' });
  const previz = h('div');
  const importa = h('div', { class: 'g-form' },
    h('p', { class: 'g-mic' }, MODULE.clasa
      ? 'Copiați din Excel coloanele cu numele, prenumele, clasa și școala (cu rândul de titlu) și lipiți-le aici. CNP-ul, data nașterii și adresa nu se păstrează.'
      : 'Copiați din Excel coloanele cu numele, prenumele și vârsta (sau data nașterii) și lipiți-le aici. CNP-ul, data nașterii și adresa nu se păstrează: o dată a nașterii devine vârstă.'),
    text,
    btn('👀 Vezi ce se adaugă', async () => {
      try {
        const r = await api.post(`${B}/${stare.org.id}/grupe/${g.id}/import`, { text: text.value });
        previz.replaceChildren(...[
          r.cnp ? nota(`Am găsit ${r.cnp} CNP-uri: nu le păstrăm.`) : null,
          ...r.erori.map((x) => h('p', { class: 'g-mic g-rosu' }, x)),
          r.copii.length ? h('p', {}, `Se adaugă ${r.copii.length} copii: `, r.copii.map((c) => `${numeCopil(c)}${MODULE.clasa ? (c.clasa != null ? ` (${stare.info.clase[c.clasa]})` : '') : c.varsta ? ` (${c.varsta})` : ''}`).join(', ')) : h('p', {}, 'Nu am găsit niciun copil în text.'),
          r.copii.length ? btn(`✓ Adaugă ${r.copii.length} copii`, async () => {
            try {
              await api.post(`${B}/${stare.org.id}/grupe/${g.id}/import`, { text: text.value, confirm: true });
              await incarcaInfo();
              reincarca();
            } catch (ex) { previz.append(eroare(ex.message)); }
          }) : null].filter(Boolean));
      } catch (ex) { previz.replaceChildren(eroare(ex.message)); }
    }, 'alb'),
    previz);
  pune(loc, 
    card(`👧 Copiii (${d.copii.length})`, d.copii.length ? tabel : h('p', {}, admin ? 'Adăugați copiii mai jos, cu mâna sau din Excel.' : t('Secretariatul sau directorul adaugă copiii grupei.')), mesajLoc,
      admin && d.copii.length ? btn('🎟️ Biletele pentru părinți (de tipărit)', () => bilete(g), 'alb') : null),
    admin ? card('+ Copil nou', adauga) : null,
    admin ? card('📥 Din Excel', importa) : null,
    !d.alergii ? nota(t('Alergiile copiilor le văd doar directorul și educatoarele grupei.')) : null,
  );
}

async function bilete(g) {
  const r = await api.get(`${B}/${stare.org.id}/grupe/${g.id}/bilete`);
  const tip = h('div', { class: 'g-bilete' }, ...r.bilete.map((b) => {
    const qr = h('div', { class: 'g-qr' });
    qr.innerHTML = b.qr; // SVG făcut de server (qrcode), fără text de la utilizator
    return h('div', { class: 'g-bilet' },
      h('b', {}, t(`🧸 ${r.gradinita}`)),
      h('span', {}, r.grupa),
      h('p', {}, 'Pagina pentru familia lui ', h('b', {}, b.copil), t(': anunțurile, meniul și cererile către educatoare (absență, învoire, cine îl ia azi).')),
      qr,
      h('span', { class: 'g-link-bilet' }, b.link),
      h('span', { class: 'g-mic' }, 'Scanați codul cu camera telefonului. Linkul e doar pentru familia copilului.'));
  }));
  app.replaceChildren(h('div', { class: 'g-tipar' },
    h('div', { class: 'g-rand nu-tipari' }, btn('← Înapoi', () => grupaPagina(g.id, 'copii'), 'alb'), btn('🖨️ Tipărește', () => print())),
    tip));
}

async function filaAnunturi(loc, g) {
  const r = await api.get(`${B}/${stare.org.id}/grupe/${g.id}/anunturi`);
  const mLoc = h('div');
  const f = formAnunt(async (b) => {
    await api.post(`${B}/${stare.org.id}/anunturi`, { ...b, grupa_id: g.id });
    mesaj(mLoc, '✓ Anunțul a ajuns la familiile grupei.');
    setTimeout(() => grupaPagina(g.id, 'anunturi'), 900);
  });
  pune(loc, 
    ['director', 'profesor', 'secretariat'].includes(stare.info.gradinita.role) ? card('📣 Anunț nou pentru părinții grupei', f, mLoc) : null,
    card('Anunțurile trimise', r.anunturi.length ? h('div', { class: 'g-lista' }, ...r.anunturi.map((a) => h('article', { class: 'g-anunt' },
      h('div', { class: 'g-rand' }, h('b', {}, (a.important ? '⭐ ' : '') + a.titlu), h('span', { class: 'g-spatiu' }), h('span', { class: 'g-mic' }, t(`${a.autor}${a.toata ? ' · toată grădinița' : ''} · ${scurt(a.created_at.slice(0, 10))}`))),
      h('p', { class: 'g-text' }, a.text),
      h('p', { class: 'g-mic' }, `👁 Citit de ${a.citite} din ${a.total} familii`),
      a.important && a.necitit.length ? h('details', {}, h('summary', {}, `Cine nu l-a citit (${a.necitit.length})`), h('p', { class: 'g-mic' }, a.necitit.join(', '))) : null,
      !a.toata || stare.info.gradinita.role === 'director' ? h('button', { class: 'g-link-btn', type: 'button', onclick: async () => { if (confirm('Ștergeți anunțul?')) { await api.del(`${B}/${stare.org.id}/anunturi/${a.id}`); grupaPagina(g.id, 'anunturi'); } } }, 'Șterge') : null,
))) : h('p', { class: 'g-muted' }, 'Niciun anunț încă.')),
  );
}

async function filaCereri(loc, g) {
  const r = await api.get(`${B}/${stare.org.id}/grupe/${g.id}/cereri`);
  const perioada = (c) => (c.de ? (c.de === c.pana ? data(c.de) : t(`${scurt(c.de)} – ${scurt(c.pana)} (${c.zile} ${c.zile === 1 ? 'zi' : 'zile'} de grădiniță)`)) : '');
  pune(loc, card('✉️ Cererile familiilor',
    h('p', { class: 'g-mic' }, 'Familiile le trimit de pe pagina lor. Absențele anunțate apar la prezență; când rezolvați o absență, zilele ei încă nenotate se trec absent.'),
    r.cereri.length ? h('div', { class: 'g-lista' }, ...r.cereri.map((c) => {
      const raspuns = h('textarea', { rows: 2, maxLength: 1000, placeholder: 'Răspunsul pentru familie (opțional)' }, c.raspuns || '');
      const m = h('div');
      const salveaza = async (st) => {
        try {
          await api.put(`${B}/${stare.org.id}/grupe/${g.id}/cereri/${c.id}`, { stare: st, raspuns: raspuns.value });
          await incarcaInfo();
          grupaPagina(g.id, 'cereri');
        } catch (ex) { mesaj(m, ex.message, false); }
      };
      return h('article', { class: `g-cerere ${c.stare}` },
        h('div', { class: 'g-rand' }, h('b', {}, `${c.ic} ${c.tip_text}: ${c.copil}`), h('span', { class: 'g-spatiu' }), h('span', { class: `g-eticheta ${c.stare === 'noua' ? 'rosu' : c.stare === 'rezolvata' ? 'verde' : ''}` }, c.stare_text)),
        c.de ? h('p', {}, perioada(c)) : null,
        MODULE.aviz && c.aviz ? h('p', { class: 'g-eticheta rosu' }, '🩺 Peste 3 zile: la revenire, cereți avizul epidemiologic de la medicul de familie.') : null,
        h('p', { class: 'g-text' }, c.text),
        h('p', { class: 'g-mic' }, `${c.semnatura ? c.semnatura + ' · ' : ''}${scurt(c.created_at.slice(0, 10))} ${c.created_at.slice(11, 16)}`),
        raspuns,
        h('div', { class: 'g-rand' },
          c.stare === 'noua' ? btn('👁 Am văzut', () => salveaza('vazuta'), 'alb mic') : null,
          btn('✓ Rezolvată', () => salveaza('rezolvata'), 'mic'),
          btn('Nu se poate', () => salveaza('respinsa'), 'alb mic')),
        m);
    })) : h('p', { class: 'g-muted' }, 'Nicio cerere încă.')));
}

async function filaLuna(loc, g, _d, luna = stare.info.zi.slice(0, 7)) {
  const r = await api.get(`${B}/${stare.org.id}/grupe/${g.id}/prezenta-luna?luna=${luna}`);
  const [an, l] = luna.split('-').map(Number);
  const alta = (n) => { const d = new Date(Date.UTC(an, l - 1 + n, 15)); return d.toISOString().slice(0, 7); };
  const total = r.copii.reduce((s, c) => s + c.prezente, 0);
  const csv = () => {
    const randuri = [['Copilul', ...r.zile.map(scurt), 'Prezențe', 'Absențe'], ...r.copii.map((c) => [numeCopil(c), ...c.zile, c.prezente, c.absente])];
    const text = '\ufeff' + randuri.map((x) => x.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\r\n');
    const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' })), download: `prezenta-${g.nume}-${luna}.csv`.replace(/[^\w.-]+/g, '-') });
    document.body.append(a);
    a.click();
    a.remove();
  };
  pune(loc, card(null,
    h('div', { class: 'g-rand' }, btn('◀', () => filaLuna(loc, g, _d, alta(-1)), 'alb mic'), h('b', {}, `${LUNI[l - 1]} ${an}`), luna < stare.info.zi.slice(0, 7) ? btn('▶', () => filaLuna(loc, g, _d, alta(1)), 'alb mic') : null, h('span', { class: 'g-spatiu' }),
      btn('🖨️ Tipărește', () => print(), 'alb mic'), btn('⬇️ Pentru Excel', csv, 'alb mic')),
    h('p', { class: 'g-mic' }, t(`Tabel de lucru: ${r.notate.length} din ${r.zile.length} zile de grădiniță notate · ${total} prezențe în total (pentru calculul hranei). Nu este un document oficial; registrul grădiniței rămâne cel folosit de dumneavoastră.`)),
    h('div', { class: 'g-scroll' }, h('table', { class: 'g-tabel g-luna' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Copilul'), ...r.zile.map((z) => h('th', {}, String(Number(z.slice(8))))), h('th', {}, 'P'), h('th', {}, 'A'))),
      h('tbody', {}, ...r.copii.map((c) => h('tr', {}, h('td', {}, numeCopil(c)), ...c.zile.map((x) => h('td', { class: x === 'A' ? 'g-rosu' : '' }, x)), h('td', {}, h('b', {}, String(c.prezente))), h('td', {}, String(c.absente)))))))));
}

// ---------------------------------------------------------------- 🌙 raportul de seară
const STARE_RAPORT = { gol: ['', 'Necompletat'], netrimis: ['galben', 'Gata de trimis'], schimbat: ['galben', 'Schimbat după trimitere'], trimis: ['verde', '✓ Trimis'] };
async function filaSeara(loc, g, _d, zi = stare.info.zi) {
  const r = await api.get(`${B}/${stare.org.id}/grupe/${g.id}/seara?zi=${zi}`);
  const BS = `${B}/${stare.org.id}/grupe/${g.id}/seara`; // rutele raportului de seară ale grupei
  const o = r.optiuni;
  const reia = () => filaSeara(loc, g, _d, r.zi);
  const sus = h('div');
  const poate = r.poate_scrie;

  const fZi = h('form', { class: 'g-form' },
    h('label', {}, AS ? 'Activitatea zilei, după teme' : 'Tema zilei', h('input', { name: 'tema', maxLength: 120, value: r.zi_grupei.tema, placeholder: AS ? 'De exemplu: atelier de robotică' : 'De exemplu: Animalele iarna', disabled: !poate })),
    h('label', {}, AS ? 'Ce am mai făcut azi' : 'Ce am făcut azi la grupă', h('textarea', { name: 'activitati', rows: 2, maxLength: 1000, placeholder: AS ? 'De exemplu: am jucat șah în perechi, am citit o poveste, am ieșit în curte.' : 'De exemplu: am citit povestea „Mănușa”, am desenat urme în zăpadă, am cântat „Iarna pe uliță”.', disabled: !poate }, r.zi_grupei.activitati)),
    poate ? h('button', { class: 'g-btn alb', type: 'submit' }, '💾 Salvează ziua grupei') : null);
  fZi.onsubmit = async (e) => {
    e.preventDefault();
    try { await api.put(`${BS}/zi`, { zi: r.zi, ...Object.fromEntries(new FormData(fZi)) }); mesaj(sus, '✓ Ziua grupei e salvată. Intră în propunerile tuturor copiilor.'); } catch (ex) { mesaj(sus, ex.message, false); }
  };

  const alegeri = (titlu, optiuni, ales, cheie) => h('fieldset', { class: 'g-alegeri' }, h('legend', {}, titlu),
    ...Object.entries(optiuni).map(([k, v]) => h('button', { type: 'button', class: `g-chip ${ales === k ? 'activ' : ''}`, 'aria-pressed': ales === k ? 'true' : 'false', disabled: !poate, onclick: (e) => cheie(k, e.currentTarget) }, typeof v === 'string' ? v : `${v.ic} ${v.nume}`)));

  const copil = (c) => {
    const rap = c.raport || { bife: [], intrebari: [], text: '', joc: '', nota: '' };
    const v = { stare: rap.stare, masa: rap.masa, somn: rap.somn, bife: new Set(rap.bife), nota: rap.nota, text: rap.text, intrebari: [...rap.intrebari, '', ''].slice(0, 2), joc: rap.joc, ai: false };
    const err = h('div');
    const [cls, txt] = STARE_RAPORT[c.stare_raport];
    const eticheta = h('span', { class: `g-eticheta ${cls}` }, txt);
    const comuta = (camp) => (k, el) => { v[camp] = v[camp] === k ? null : k; el.parentElement.querySelectorAll('.g-chip').forEach((b) => { const a = b === el && v[camp] === k; b.classList.toggle('activ', a); b.setAttribute('aria-pressed', a ? 'true' : 'false'); }); };
    const tText = h('textarea', { rows: 4, maxLength: 1500, 'aria-label': `Raportul pentru familia lui ${c.prenume}`, placeholder: 'Câteva rânduri pentru părinți. Apăsați „✨ Scrie propunerea” sau scrieți dumneavoastră.', disabled: !poate, oninput: (e) => { v.text = e.target.value; } }, v.text);
    const tI = [0, 1].map((i) => h('input', { maxLength: 200, value: v.intrebari[i], 'aria-label': `Întrebarea ${i + 1} pentru drum`, disabled: !poate, oninput: (e) => { v.intrebari[i] = e.target.value; } }));
    const tJoc = h('textarea', { rows: 2, maxLength: 600, 'aria-label': AS ? 'Seara, 10 minute acasă' : 'Jocul de 5 minute pentru acasă', disabled: !poate, oninput: (e) => { v.joc = e.target.value; } }, v.joc);
    const date = () => ({ zi: r.zi, stare: v.stare || '', masa: v.masa || '', somn: v.somn || '', bife: [...v.bife], nota: v.nota, text: v.text, intrebari: v.intrebari, joc: v.joc, ai: v.ai });
    const salveaza = async (trimite) => {
      try {
        const x = await api.put(`${BS}/copii/${c.id}`, { ...date(), trimite });
        c.raport = x.raport;
        c.stare_raport = x.stare_raport;
        const [k, t] = STARE_RAPORT[x.stare_raport];
        eticheta.className = `g-eticheta ${k}`;
        eticheta.textContent = t;
        mesaj(err, trimite ? '✓ Trimis. Familia îl vede pe pagina ei.' : '✓ Salvat.');
      } catch (ex) { mesaj(err, ex.message, false); }
    };
    const propune = async (e) => {
      const b = e.currentTarget;
      b.disabled = true;
      const t0 = b.textContent;
      b.textContent = '✨ Se scrie…';
      try {
        const x = await api.post(`${BS}/copii/${c.id}/propune`, date());
        v.text = x.text; tText.value = x.text;
        x.intrebari.forEach((q, i) => { if (i < 2) { v.intrebari[i] = q; tI[i].value = q; } });
        v.joc = x.joc; tJoc.value = x.joc;
        v.ai = x.sursa === 'ai';
        mesaj(err, 'Citiți propunerea, schimbați ce nu se potrivește, apoi salvați sau trimiteți.');
      } catch (ex) { mesaj(err, ex.message, false); } finally { b.disabled = false; b.textContent = t0; }
    };
    return h('details', { class: 'g-seara-copil' },
      h('summary', {}, h('b', {}, numeCopil(c)), c.prezent === false ? h('span', { class: 'g-mic' }, ' · absent azi') : null, h('span', { class: 'g-spatiu' }), eticheta),
      h('div', { class: 'g-form' },
        c.teme ? h('p', { class: 'g-mic' }, h('b', {}, '📚 Temele: '), c.teme.length ? c.teme.map((x) => (x.materie === 'toate' ? 'nu a avut teme' : `${x.materie_text} (${x.stare_text.replace(/^\S+ /, '').toLowerCase()}${x.ajutor ? `, ${x.ajutor_text.toLowerCase()}` : ''})`)).join(' · ') : 'nenotate încă (fila „📚 Temele”); intră singure în propunere.') : null,
        alegeri('Cum a fost', o.stari, v.stare, comuta('stare')),
        alegeri('Masa de prânz', o.masa, v.masa, comuta('masa')),
        r.are_somn ? alegeri('Somnul', o.somn, v.somn, comuta('somn')) : null,
        h('fieldset', { class: 'g-alegeri' }, h('legend', {}, 'Azi'), ...Object.entries(o.bife).map(([k, b]) => h('button', { type: 'button', class: `g-chip ${v.bife.has(k) ? 'activ' : ''}`, 'aria-pressed': v.bife.has(k) ? 'true' : 'false', disabled: !poate, onclick: (e) => { v.bife.has(k) ? v.bife.delete(k) : v.bife.add(k); e.currentTarget.classList.toggle('activ', v.bife.has(k)); e.currentTarget.setAttribute('aria-pressed', v.bife.has(k) ? 'true' : 'false'); } }, `${b.ic} ${b.nume}`))),
        h('label', {}, 'Notița dumneavoastră (opțional)', h('input', { maxLength: 600, value: v.nota, placeholder: AS ? 'De exemplu: a rezolvat fără ajutor problema cea mai grea' : 'De exemplu: a construit cel mai înalt turn din cuburi', disabled: !poate, oninput: (e) => { v.nota = e.target.value; } })),
        poate ? h('div', { class: 'g-rand' }, btn(r.ai ? '✨ Scrie propunerea' : '✨ Fă o propunere', propune, 'alb')) : null,
        h('label', {}, 'Pentru părinți (3–5 rânduri)', tText),
        h('label', {}, '❓ Două întrebări pentru drumul spre casă', tI[0], tI[1]),
        h('label', {}, AS ? '🏡 Seara, 10 minute acasă' : '🎲 Un joc de 5 minute pentru acasă', tJoc),
        err,
        poate ? h('div', { class: 'g-rand' }, btn('💾 Salvează', () => salveaza(false), 'alb'), btn('📤 Trimite familiei', () => salveaza(true))) : null));
  };
  const prezenti = r.copii.filter((c) => c.prezent !== false);
  const absenti = r.copii.filter((c) => c.prezent === false);
  pune(loc,
    card(null,
      h('div', { class: 'g-rand' }, btn('◀', () => filaSeara(loc, g, _d, ziPlus(r.zi, -1)), 'alb mic'), h('b', {}, data(r.zi)), r.zi < r.azi ? btn('▶', () => filaSeara(loc, g, _d, ziPlus(r.zi, 1)), 'alb mic') : null),
      h('p', { class: 'g-mic' }, AS ? (r.ai
        ? 'Scrieți activitatea zilei, bifați la fiecare copil cum a fost (temele notate la „📚 Temele” intră singure), apoi „✨ Scrie propunerea”: AI-ul propune câteva rânduri, două întrebări pentru drum și ceva de 10 minute pentru acasă. Numele copiilor nu pleacă la AI. Citiți și schimbați înainte să trimiteți: nimic nu pleacă singur.'
        : 'Scrieți activitatea zilei, bifați la fiecare copil cum a fost (temele notate la „📚 Temele” intră singure), apoi „✨ Fă o propunere”: aplicația pune temele și bifele în câteva rânduri. Citiți și schimbați înainte să trimiteți: nimic nu pleacă singur.') : r.ai
        ? 'Scrieți tema și ce ați făcut azi, bifați la fiecare copil cum a fost, apoi „✨ Scrie propunerea”: AI-ul propune câteva rânduri, două întrebări pentru drum și un joc de acasă. Numele copiilor nu pleacă la AI. Citiți și schimbați înainte să trimiteți: nimic nu pleacă singur.'
        : 'Scrieți tema și ce ați făcut azi, bifați la fiecare copil cum a fost, apoi „✨ Fă o propunere”: aplicația pune bifele în câteva rânduri. Citiți și schimbați înainte să trimiteți: nimic nu pleacă singur.'),
      fZi, sus),
    card(`👧 Copiii (${prezenti.length})`, h('div', { class: 'g-lista' }, ...prezenti.map(copil)),
      absenti.length ? h('details', {}, h('summary', { class: 'g-mic' }, `Absenți azi (${absenti.length})`), h('div', { class: 'g-lista' }, ...absenti.map(copil))) : null,
      poate ? h('div', { class: 'g-rand' }, btn('📤 Trimite toate rapoartele gata', async () => {
        try { const x = await api.post(`${BS}/trimite`, { zi: r.zi }); mesaj(sus, x.trimise ? `✓ Am trimis ${x.trimise} ${x.trimise === 1 ? 'raport' : 'rapoarte'}.` : 'Nu e niciun raport gata de trimis.', !!x.trimise); await reia(); } catch (ex) { mesaj(sus, ex.message, false); }
      })) : null));
}

async function lunaContabilitate(id) {
  const g = (stare.info.toate_grupele || []).find((x) => x.id === id);
  if (!g) return acasa();
  const loc = h('div', { class: 'g-continut' });
  pagina(h('div', { class: 'g-titlu' }, link('← Prima pagină', B, 'g-inapoi'), h('h1', {}, `📅 ${g.nume}`)), loc);
  await filaLuna(loc, g);
}

// ---------------------------------------------------------------- 🍲 porțiile pentru mâine
async function portiiPagina(zi) {
  const r = await api.get(`${B}/${stare.org.id}/hrana/portii${zi ? `?zi=${zi}` : ''}`);
  pagina(
    h('div', { class: 'g-titlu' }, link('← Prima pagină', B, 'g-inapoi'), h('h1', {}, '🍲 Porțiile pentru mâine')),
    card(null,
      h('div', { class: 'g-rand nu-tipari' }, btn('◀', () => portiiPagina(ziPlus(r.zi, -1)), 'alb mic'), h('b', {}, data(r.zi)), btn('▶', () => portiiPagina(ziPlus(r.zi, 1)), 'alb mic'), h('span', { class: 'g-spatiu' }), btn('🖨️ Tipărește', () => print(), 'alb mic')),
      r.libera ? h('p', { class: 'g-alerta' }, t(`📅 Zi liberă la grădiniță: ${r.libera}. Nu se gătește.`)) : null,
      h('p', { class: 'g-portii-total' }, h('b', {}, String(r.libera ? 0 : r.total)), ` porții din ${r.inscrisi} copii înscriși`),
      h('p', { class: 'g-mic' }, 'Înscrișii fiecărei grupe, minus absențele anunțate până acum de familii (cereri de absență sau de învoire). O absență anunțată mai târziu nu apare aici; verificați din nou dimineața.'),
      h('div', { class: 'g-scroll' }, h('table', { class: 'g-tabel' },
        h('thead', {}, h('tr', {}, h('th', {}, 'Grupa'), h('th', {}, 'Programul'), h('th', {}, 'Înscriși'), h('th', {}, 'Anunțați absenți'), h('th', {}, 'Porții'))),
        h('tbody', {}, ...r.grupe.map((x) => h('tr', {}, h('td', { class: 'g-cap' }, x.nume), h('td', { 'data-e': 'Programul' }, x.program_text), h('td', { 'data-e': 'Înscriși' }, String(x.inscrisi)),
          h('td', { 'data-e': 'Anunțați absenți' }, String(x.absenti), x.lipsesc?.length ? h('div', { class: 'g-mic' }, x.lipsesc.join(', ')) : null), h('td', { 'data-e': 'Porții' }, h('b', {}, String(x.portii))))))))),
    card('🍽️ Meniul zilei',
      r.meniu.length
        ? h('ul', { class: 'g-lista' }, ...r.meniu.map((m) => h('li', {}, h('b', {}, `${m.masa}: `), m.fel, m.alergeni.length ? h('span', { class: 'g-mic' }, ` · ⚠️ ${m.alergeni.join(', ')}`) : null)))
        : h('p', { class: 'g-mic' }, 'Meniul zilei nu e trecut. Îl puneți la „🍽️ Meniul săptămânii”.'),
      r.alergii.length
        ? h('div', {}, h('h3', {}, '⚠️ Porții separate (alergii)'),
          h('ul', { class: 'g-lista' }, ...r.alergii.map((a) => h('li', {}, h('b', {}, `${a.masa}, fără ${a.alergen.toLowerCase()}: ${a.numar} ${a.numar === 1 ? 'porție' : 'porții'}`), a.copii ? h('span', { class: 'g-mic' }, ` (${a.copii.join(', ')})`) : null))),
          r.cu_nume ? null : h('p', { class: 'g-mic' }, t('Numele copiilor cu alergii le vede directorul.')))
        : r.meniu.length ? h('p', { class: 'g-mic' }, '✓ Niciun copil care vine nu are alergie la meniul zilei (după alergiile trecute în portal).') : null));
}

// ---------------------------------------------------------------- 💰 hrana pe lună (contribuția părinților)
async function hranaPagina(luna = stare.info.zi.slice(0, 7)) {
  const r = await api.get(`${B}/${stare.org.id}/hrana/luna/${luna}`);
  const poate = r.poate_modifica;
  const s = r.setari;
  const loc = h('div');
  const reincarca = () => hranaPagina(luna);
  const incearca = async (fn, ok) => { try { await fn(); if (ok) mesaj(loc, ok); await reincarca(); } catch (e) { mesaj(loc, e.message, false); } };

  // regulile (tarifele pe zi, reportul, ora-limită)
  const leiIn = (k) => h('input', { name: k, inputmode: 'decimal', value: s[k] ? (s[k] / 100).toFixed(2).replace('.', ',') : '', placeholder: '0,00', disabled: !poate });
  const P = !!r.privat; // 🏡 grădinița privată: și taxa lunară, pe program
  const fReg = h('form', { class: 'g-form' },
    h('div', { class: 'g-rand-form' },
      h('label', {}, 'Program normal (lei/zi)', leiIn('tarif_normal')),
      h('label', {}, 'Program prelungit (lei/zi)', leiIn('tarif_prelungit')),
      h('label', {}, 'Program săptămânal (lei/zi)', leiIn('tarif_saptamanal'))),
    P ? h('div', { class: 'g-rand-form' },
      h('label', {}, 'Taxa lunară, program normal (lei)', leiIn('taxa_normal')),
      h('label', {}, 'Taxa lunară, program prelungit (lei)', leiIn('taxa_prelungit')),
      h('label', {}, 'Taxa lunară, program săptămânal (lei)', leiIn('taxa_saptamanal'))) : null,
    h('label', {}, 'Zilele de absență', h('select', { name: 'report', disabled: !poate },
      h('option', { value: 'anuntate', selected: s.report === 'anuntate' }, 'se reportează doar cele anunțate la timp'),
      h('option', { value: 'toate', selected: s.report === 'toate' }, 'se reportează toate'),
      h('option', { value: 'niciuna', selected: s.report === 'niciuna' }, 'nu se reportează'))),
    h('label', {}, 'Absența se anunță până la ora (în ziua respectivă)', h('input', { name: 'ora_limita', type: 'time', value: s.ora_limita, disabled: !poate })),
    h('label', {}, P ? 'O notă pentru părinți (apare pe bilete și pe pagina lor)' : 'Hotărârea consiliului de administrație (apare pe bilete și la părinți)', h('input', { name: 'nota', maxLength: 300, value: s.nota, placeholder: P ? 'De exemplu: Plata până pe 5 ale lunii, în contul din contract' : 'De exemplu: Hotărârea CA nr. 12 din 2 septembrie 2026', disabled: !poate })),
    poate ? h('button', { class: 'g-btn', type: 'submit' }, '💾 Salvează regulile') : h('p', { class: 'g-mic' }, 'Regulile le schimbă directorul sau contabilitatea.'));
  fReg.onsubmit = (e) => { e.preventDefault(); incearca(() => api.put(`${B}/${stare.org.id}/hrana/setari`, Object.fromEntries(new FormData(fReg))), '✓ Regulile sunt salvate.'); };

  // zilele libere ale lunii
  const fLib = h('form', { class: 'g-form g-rand-form' },
    h('label', {}, 'De la', h('input', { type: 'date', name: 'de', required: true, min: `${luna}-01`, max: `${luna}-31` })),
    h('label', {}, 'Până la', h('input', { type: 'date', name: 'pana', min: `${luna}-01`, max: `${luna}-31` })),
    h('label', {}, 'Motivul', h('input', { name: 'motiv', maxLength: 80, placeholder: 'Vacanță, sărbătoare legală…' })),
    h('button', { class: 'g-btn alb', type: 'submit' }, '+ Zi liberă'));
  fLib.onsubmit = (e) => { e.preventDefault(); incearca(() => api.post(`${B}/${stare.org.id}/hrana/zile-libere`, Object.fromEntries(new FormData(fLib)))); };

  // tabelul lunii
  const inchisa = !!r.inchisa;
  const coloane = ['Copilul', 'Grupa', 'Zile', 'Tarif/zi', P ? 'Masa' : 'Suma lunii', `Report din ${LUNI[Number(r.anterioara.slice(5)) - 1]}`, P ? 'Taxa' : null, P ? 'Reducere' : 'Scutire', 'De plată', inchisa ? 'Plătit' : null].filter(Boolean);
  const e = (i) => ({ 'data-e': coloane[P && i >= 6 ? i + 1 : i] }); // la privată, „Taxa” e coloana a 7-a
  const randuri = r.randuri.map((x) => h('tr', {},
    h('td', { class: 'g-cap' }, x.copil), h('td', e(1), x.grupa),
    h('td', e(2), !inchisa && poate
      ? h('input', { class: 'g-mic-in', type: 'number', min: 0, max: 23, value: x.zile, 'aria-label': `Zile, ${x.copil}`, title: 'De exemplu, pentru un copil venit la mijlocul lunii', onchange: (e) => incearca(() => api.put(`${B}/${stare.org.id}/hrana/luna/${luna}/corectie/${x.copil_id}`, { zile: e.target.value === String(r.zile) ? null : e.target.value })) })
      : String(x.zile), x.corectat ? h('span', { class: 'g-mic', title: x.corectie_nota }, ' ✏️') : null),
    h('td', e(3), lei(x.tarif)), h('td', e(4), lei(x.brut)),
    h('td', e(5), x.report_zile ? `${x.report_zile} ${x.report_zile === 1 ? 'zi' : 'zile'} · −${lei(x.report_bani)}` : '—'),
    P ? h('td', { 'data-e': 'Taxa' }, x.taxa ? lei(x.taxa) : '—') : null,
    h('td', e(6), !inchisa && poate
      ? h('input', { class: 'g-mic-in', type: 'number', min: 0, max: 100, value: x.scutire, 'aria-label': `Scutire în procente, ${x.copil}`, onchange: (e) => incearca(() => api.put(`${B}/${stare.org.id}/hrana/copii/${x.copil_id}`, { scutire: Number(e.target.value) || 0 })) })
      : x.scutire ? `${x.scutire}%` : '—'),
    h('td', e(7), h('b', {}, x.de_plata < 0 ? `0 (în avans ${lei(-x.de_plata)})` : lei(x.de_plata))),
    inchisa ? h('td', e(8), poate
      ? h('input', { type: 'checkbox', checked: x.platit, 'aria-label': `Plătit, ${x.copil}`, onchange: (e) => incearca(() => api.put(`${B}/${stare.org.id}/hrana/luna/${luna}/platit/${x.copil_id}`, { platit: e.target.checked })) })
      : x.platit ? '✓' : '—') : null));
  const csv = () => {
    const rows = [['Copilul', 'Grupa', 'Zile', 'Tarif/zi', P ? 'Masa' : 'Suma lunii', 'Zile reportate', 'Report (lei)', ...(P ? ['Taxa (lei)'] : []), P ? 'Reducere %' : 'Scutire %', 'De plată', 'Plătit'],
      ...r.randuri.map((x) => [x.copil, x.grupa, x.zile, (x.tarif / 100).toFixed(2), (x.brut / 100).toFixed(2), x.report_zile, (x.report_bani / 100).toFixed(2), ...(P ? [(x.taxa / 100).toFixed(2)] : []), x.scutire, (x.de_plata / 100).toFixed(2), x.platit ? 'da' : ''])];
    const text = '\ufeff' + rows.map((x) => x.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\r\n');
    const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' })), download: `hrana-${luna}.csv` });
    document.body.append(a);
    a.click();
    a.remove();
  };
  const t = r.totaluri;
  pagina(
    h('div', { class: 'g-titlu' }, link('← Prima pagină', B, 'g-inapoi'), h('h1', {}, P ? '💰 Situația lunară de plată' : '💰 Hrana pe lună')),
    card(null,
      h('div', { class: 'g-rand nu-tipari' }, btn('◀', () => hranaPagina(lunaPlus(luna, -1)), 'alb mic'), h('b', {}, numeLuna(luna)),
        luna <= r.luna_curenta ? btn('▶', () => hranaPagina(lunaPlus(luna, 1)), 'alb mic') : null, h('span', { class: 'g-spatiu' }),
        btn('🖨️ Tipărește', () => print(), 'alb mic'), btn('⬇️ Pentru Excel', csv, 'alb mic'),
        inchisa ? btn('🎟️ Biletele de plată', () => bileteHrana(r), 'alb mic') : null),
      inchisa
        ? h('p', { class: 'g-eticheta verde' }, `🔒 Luna închisă de ${r.inchisa.de || 'grădiniță'} (${r.inchisa.la.slice(0, 10).split('-').reverse().join('.')}). Părinții văd suma pe pagina lor.`)
        : h('p', { class: 'g-eticheta galben' }, '📝 Calcul de lucru: părinții nu văd nimic până nu închideți luna.'),
      r.fara_tarif ? nota(P ? 'Puneți întâi taxa lunară și tariful mesei pe zi, mai jos, la „⚙️ Regulile plății”.' : 'Puneți întâi tariful pe zi, mai jos, la „⚙️ Regulile hranei”.') : null,
      h('p', { class: 'g-mic' }, P
        ? `Se plătește în avans: taxa lunară a programului plus masa (${r.zile} zile de grădiniță în ${numeLuna(luna)} × tariful pe zi), minus zilele de absență din ${numeLuna(r.anterioara)}; reducerea (procent) se aplică la tot. ${r.regula_text}`
        : `Contribuția se plătește în avans: ${r.zile} zile de grădiniță în ${numeLuna(luna)} × tariful pe zi, minus zilele de absență din ${numeLuna(r.anterioara)}. ${r.regula_text} Programele fără tarif nu apar.`),
      h('p', {}, h('b', {}, `${t.copii} copii · de plată ${lei(t.de_plata)}`), t.report ? ` · reportat ${lei(t.report)}` : '', inchisa ? ` · ${t.platite} plătite (${lei(t.incasat)})` : ''),
      loc,
      r.randuri.length
        ? h('div', { class: 'g-scroll' }, h('table', { class: 'g-tabel' }, h('thead', {}, h('tr', {}, ...coloane.map((c) => h('th', {}, c)))), h('tbody', {}, ...randuri)))
        : null,
      h('p', { class: 'g-mic' }, 'Tabel de lucru, după regulile puse de grădiniță. Nu este chitanță și nu înlocuiește evidența contabilă. Plata se face cum ați stabilit (la casierie, prin bancă); bifa „Plătit” e doar pentru evidența dumneavoastră.'),
      poate
        ? h('div', { class: 'g-rand nu-tipari' }, inchisa
          ? btn('🔓 Redeschide luna', () => confirm('Redeschideți luna? Părinții nu mai văd suma până o închideți din nou.') && incearca(() => api.post(`${B}/${stare.org.id}/hrana/luna/${luna}/redeschide`)), 'alb')
          : r.randuri.length ? btn(`🔒 Închide luna (${numeLuna(luna)})`, () => confirm('Închideți luna? Sumele ajung pe pagina părinților, iar calculul nu se mai schimbă până la o redeschidere.') && incearca(() => api.post(`${B}/${stare.org.id}/hrana/luna/${luna}/inchide`, {}), '✓ Luna e închisă.')) : null)
        : null),
    h('details', { class: 'g-card nu-tipari', open: !s.salvate }, h('summary', {}, h('b', {}, P ? '⚙️ Regulile plății' : '⚙️ Regulile hranei')), h('p', { class: 'g-mic' }, P ? 'Le stabiliți dumneavoastră (ca în contractul cu familiile). Le treceți aici ca să facă aplicația calculul; puteți schimba oricând (lunile închise rămân cum au fost).' : 'Le stabilește consiliul de administrație. Le treceți aici ca să facă aplicația calculul; puteți schimba oricând (lunile închise rămân cum au fost).'), fReg),
    h('details', { class: 'g-card nu-tipari' }, h('summary', {}, h('b', {}, `📅 Zile libere în ${numeLuna(luna)} (${r.libere.length})`)),
      h('p', { class: 'g-mic' }, 'Vacanțele, sărbătorile legale și zilele în care grădinița e închisă nu se plătesc și nu se gătesc.'),
      r.libere.length ? h('ul', { class: 'g-lista' }, ...r.libere.map((z) => h('li', {}, `${data(z.zi)}${z.motiv ? ` · ${z.motiv}` : ''} `, btn('Scoate', () => incearca(() => api.post(`${B}/${stare.org.id}/hrana/zile-libere`, { zi: z.zi, sterge: true })), 'alb mic')))) : null,
      fLib));
}
/** Biletele lunii, de tipărit și împărțit familiilor (după închiderea lunii). */
function bileteHrana(r) {
  const s = r.setari;
  app.replaceChildren(h('div', { class: 'g-tipar' },
    h('div', { class: 'g-rand nu-tipari' }, btn('← Înapoi', () => hranaPagina(r.luna), 'alb'), btn('🖨️ Tipărește', () => print())),
    h('div', { class: 'g-bilete' }, ...r.randuri.map((x) => h('div', { class: 'g-bilet' },
      h('b', {}, `🧸 ${stare.org.name}`),
      h('span', {}, `${r.privat ? 'De plată' : 'Contribuția pentru hrană'} · ${numeLuna(r.luna)}`),
      h('p', {}, h('b', {}, x.copil), ` · ${x.grupa}`),
      h('p', { class: 'g-mic' }, `${x.zile} zile × ${lei(x.tarif)} = ${lei(x.brut)}`),
      x.report_zile ? h('p', { class: 'g-mic' }, `Minus ${x.report_zile} ${x.report_zile === 1 ? 'zi' : 'zile'} de absență din ${numeLuna(r.anterioara)}: −${lei(x.report_bani)}`) : null,
      x.taxa ? h('p', { class: 'g-mic' }, `Taxa lunară: ${lei(x.taxa)}`) : null,
      x.scutire ? h('p', { class: 'g-mic' }, `${r.privat ? 'Reducere' : 'Scutire'}: ${x.scutire}%`) : null,
      h('p', {}, 'De plată: ', h('b', {}, x.de_plata < 0 ? '0 lei' : lei(x.de_plata))),
      s.nota ? h('span', { class: 'g-mic' }, s.nota) : null)))));
}

// ---------------------------------------------------------------- meniul săptămânii
async function meniuPagina(zi) {
  const r = await api.get(`${B}/${stare.org.id}/meniu${zi ? `?zi=${zi}` : ''}`);
  const poate = stare.info.poate.meniu;
  const m = h('div');
  const celule = r.zile.map((z) => ({ zi: z.zi, mese: z.mese.map((x) => ({ ...x, alergeni: new Set(x.alergeni) })) }));
  const al = stare.info.alergeni;
  const tabel = h('div', { class: 'g-meniu' }, ...celule.map((z) => h('div', { class: 'g-meniu-zi' },
    h('h3', {}, data(z.zi)),
    ...z.mese.map((x) => h('div', { class: 'g-masa' },
      h('span', { class: 'g-mic' }, x.masa_text),
      poate ? h('textarea', { rows: 2, maxLength: 300, 'aria-label': `${x.masa_text}, ${data(z.zi)}`, oninput: (e) => { x.fel = e.target.value; } }, x.fel) : h('span', {}, x.fel || '—'),
      poate
        ? h('details', { class: 'g-alergeni' }, h('summary', {}, x.alergeni.size ? [...x.alergeni].map((a) => al[a]).join(', ') : 'Alergeni…'),
          h('div', { class: 'g-bife' }, ...Object.entries(al).map(([k, t]) => h('label', { class: 'g-bifa' }, h('input', { type: 'checkbox', checked: x.alergeni.has(k), onchange: (e) => { e.target.checked ? x.alergeni.add(k) : x.alergeni.delete(k); e.target.closest('details').querySelector('summary').textContent = x.alergeni.size ? [...x.alergeni].map((a) => al[a]).join(', ') : 'Alergeni…'; } }), ` ${t}`))))
        : x.alergeni.size ? h('span', { class: 'g-mic' }, '⚠️ ' + [...x.alergeni].map((a) => al[a]).join(', ')) : null)))));
  pagina(
    h('div', { class: 'g-titlu' }, link('← Prima pagină', B, 'g-inapoi'), h('h1', {}, '🍽️ Meniul săptămânii')),
    card(null,
      h('div', { class: 'g-rand nu-tipari' }, btn('◀ Săptămâna trecută', () => meniuPagina(ziPlus(r.luni, -7)), 'alb mic'), h('b', {}, `${scurt(r.luni)} – ${scurt(ziPlus(r.luni, 4))}`), btn('Săptămâna viitoare ▶', () => meniuPagina(ziPlus(r.luni, 7)), 'alb mic'), h('span', { class: 'g-spatiu' }),
        btn('🖨️ Tipărește', () => print(), 'alb mic'),
        poate ? btn('📋 Copiază din săptămâna trecută', async () => {
          const v = await api.get(`${B}/${stare.org.id}/meniu?zi=${ziPlus(r.luni, -7)}`);
          v.zile.forEach((z, i) => z.mese.forEach((x, j) => { if (x.fel && !celule[i].mese[j].fel) { celule[i].mese[j].fel = x.fel; celule[i].mese[j].alergeni = new Set(x.alergeni); } }));
          salveaza();
        }, 'alb mic') : null),
      h('p', { class: 'g-mic' }, t('Părinții îl văd pe pagina lor. Alergenii sunt cei 14 care se declară în meniuri; educatoarele văd la grupă copiii cu alergii la meniul zilei.')),
      tabel, m,
      poate ? btn('💾 Salvează meniul', () => salveaza()) : null));
  async function salveaza() {
    try {
      await api.put(`${B}/${stare.org.id}/meniu`, { luni: r.luni, zile: celule.map((z) => ({ zi: z.zi, mese: z.mese.map((x) => ({ masa: x.masa, fel: x.fel, alergeni: [...x.alergeni] })) })) });
      await meniuPagina(r.luni);
    } catch (ex) { mesaj(m, ex.message, false); }
  }
}

// ---------------------------------------------------------------- grupele și educatoarele (director, secretariat)
async function grupePagina() {
  const [{ educatoare }] = await Promise.all([api.get(`${B}/${stare.org.id}/educatoare`), incarcaInfo()]);
  const { niveluri, programe } = stare.info;
  const form = (g = null) => {
    const ales = new Set((g?.educatoare || []).map((e) => e.id));
    const err = h('div');
    // 👥 ajutorul grupei: îngrijitoarea, profesorul de sprijin sau alt ajutor (doar numele și rolul, fără cont)
    const randuri = h('div', { class: 'g-ajutor' });
    const rand = (a = {}) => {
      const r = h('div', { class: 'g-rand-form g-ajutor-rand' },
        h('label', {}, 'Numele', h('input', { 'data-camp': 'nume', value: a.nume || '', maxLength: 80, placeholder: 'De exemplu: Ana Pop' })),
        h('label', {}, 'Rolul', h('select', { 'data-camp': 'rol' }, ...Object.entries(ROLURI_AJUTOR).map(([k, x]) => h('option', { value: k, selected: (a.rol || 'ingrijitoare') === k }, t(x))))),
        h('button', { class: 'g-btn alb mic', type: 'button', title: 'Scoate persoana', onclick: () => r.remove() }, '✕ Scoate'));
      randuri.append(r);
    };
    (g?.ajutor || []).forEach(rand);
    const f = h('form', { class: 'g-form' },
      h('label', {}, 'Numele grupei', h('input', { name: 'nume', value: g?.nume || '', required: true, maxLength: 60, placeholder: AS ? 'De exemplu: Grupa de după-amiază CP–II' : 'De exemplu: Grupa mijlocie „Fluturașii”' })),
      !MODULE.nivel ? null : h('div', { class: 'g-rand-form' },
        h('label', {}, 'Nivelul', h('select', { name: 'nivel' }, ...Object.entries(niveluri).map(([k, t]) => h('option', { value: k, selected: (g?.nivel || 'mijlocie') === k }, t)))),
        h('label', {}, 'Programul', h('select', { name: 'program' }, ...Object.entries(programe).map(([k, t]) => h('option', { value: k, selected: (g?.program || 'normal') === k }, t))))),
      h('fieldset', { class: 'g-bife' }, h('legend', {}, t('Educatoarele grupei')),
        h('p', { class: 'g-mic' }, t('Bifați toate educatoarele care lucrează la grupă: pot fi două sau mai multe.')),
        educatoare.length ? educatoare.map((e) => h('label', { class: 'g-bifa' }, h('input', { type: 'checkbox', checked: ales.has(e.id), onchange: (ev) => (ev.target.checked ? ales.add(e.id) : ales.delete(e.id)) }), t(` ${e.name}${e.role === 'director' ? ' (director)' : ''}`))) : h('p', { class: 'g-mic' }, t('Nicio educatoare în cont încă. Directorul le invită din „👥 Personalul”.'))),
      h('fieldset', { class: 'g-bife' }, h('legend', {}, t('Ajutorul grupei')),
        h('p', { class: 'g-mic' }, t('Îngrijitoarea grupei, profesorul de sprijin sau altă persoană care ajută la grupă (nu asistenta medicală). Scrieți doar numele: nu are nevoie de cont. Părinții văd pe pagina lor toată echipa grupei.')),
        h('div', { class: 'g-ajutor-zona' }, randuri, h('button', { class: 'g-btn alb mic', type: 'button', onclick: () => rand() }, '+ Adaugă o persoană'))),
      err,
      h('div', { class: 'g-rand' },
        h('button', { class: 'g-btn', type: 'submit' }, g ? '💾 Salvează' : '+ Fă grupa'),
        g && !g.copii ? btn('🗑️ Șterge grupa', async () => { if (confirm('Ștergeți grupa?')) { await api.del(`${B}/${stare.org.id}/grupe/${g.id}`); grupePagina(); } }, 'alb') : null));
    f.onsubmit = async (e) => {
      e.preventDefault();
      const b = { ...Object.fromEntries(new FormData(f)), educatoare: [...ales],
        ajutor: [...randuri.querySelectorAll('.g-ajutor-rand')].map((r) => ({ nume: r.querySelector('[data-camp=nume]').value.trim(), rol: r.querySelector('[data-camp=rol]').value })).filter((a) => a.nume) };
      try {
        if (g) await api.put(`${B}/${stare.org.id}/grupe/${g.id}`, b);
        else await api.post(`${B}/${stare.org.id}/grupe`, b);
        grupePagina();
      } catch (ex) { err.replaceChildren(eroare(ex.message)); }
    };
    return f;
  };
  pagina(
    h('div', { class: 'g-titlu' }, link('← Prima pagină', B, 'g-inapoi'), h('h1', {}, t('🧩 Grupele și educatoarele'))),
    ...stare.info.grupe.map((g) => h('details', { class: 'g-card' }, h('summary', {}, h('b', {}, g.nume), h('span', { class: 'g-mic' }, t(` · ${g.nivel_text} · ${g.copii} copii · ${g.educatoare.map((e) => e.name).join(', ') || 'fără educatoare'}${(g.ajutor || []).length ? ` · ajutor: ${g.ajutor.map((a) => a.nume).join(', ')}` : ''}`))), form(g))),
    card('+ Grupă nouă', form()),
  );
}

// ---------------------------------------------------------------- personalul (directorul)
async function personalPagina() {
  const { personal } = await api.get(`${B}/${stare.org.id}/personal`);
  const err = h('div');
  const f = h('form', { class: 'g-form' },
    h('div', { class: 'g-rand-form' },
      h('label', {}, 'Numele', h('input', { name: 'name', required: true, maxLength: 100 })),
      h('label', {}, 'Email', h('input', { name: 'email', type: 'email', required: true })),
      h('label', {}, 'Rolul', h('select', { name: 'role' }, h('option', { value: 'profesor' }, t('Educatoare')), h('option', { value: 'secretariat' }, t('Secretariat')), h('option', { value: 'contabilitate' }, 'Contabilitate'), h('option', { value: 'director' }, t('Director'))))),
    err,
    h('button', { class: 'g-btn', type: 'submit' }, '✉️ Trimite invitația'));
  f.onsubmit = async (e) => {
    e.preventDefault();
    try {
      const r = await api.post(`${B}/${stare.org.id}/personal`, Object.fromEntries(new FormData(f)));
      await personalPagina();
      const info = document.querySelector('.g-continut-personal');
      info?.prepend(h('p', { class: 'g-ok', role: 'status' }, r.invitatie ? `✓ ${r.persoana.name} a primit pe email linkul pentru parolă.` : r.tempPassword ? `✓ Contul e gata. Parola temporară: ${r.tempPassword} (dați-o persoanei; o schimbă la prima intrare).` : `✓ ${r.persoana.name} a fost adăugat(ă).`));
    } catch (ex) { err.replaceChildren(eroare(ex.message)); }
  };
  pagina(
    h('div', { class: 'g-titlu' }, link('← Prima pagină', B, 'g-inapoi'), h('h1', {}, '👥 Personalul')),
    h('div', { class: 'g-continut g-continut-personal' },
      card('✉️ Invitați o persoană', h('p', { class: 'g-mic' }, t('Persoana primește pe email un link ca să-și aleagă parola, apoi intră în portalul grădiniței. Educatoarele le treceți apoi la grupe, din „🧩 Grupele și educatoarele”.')), f),
      card(t(`Conturile grădiniței (${personal.filter((p) => p.active).length})`), h('table', { class: 'g-tabel' },
        h('tbody', {}, ...personal.map((p) => h('tr', { class: p.active ? '' : 'g-muted' },
          h('td', {}, h('b', {}, p.name), h('div', { class: 'g-mic' }, p.email)),
          h('td', {}, p.eticheta, p.active ? (p.last_login_at ? null : h('div', { class: 'g-mic' }, 'Nu a intrat încă')) : h('div', { class: 'g-mic' }, t('Scos din grădiniță'))),
          h('td', { class: 'g-actiuni' }, p.id === stare.eu.user.id ? null : btn(p.active ? 'Scoate' : 'Readu', async () => {
            if (p.active && !confirm(t(`Scoateți-l pe ${p.name} din grădiniță? Nu mai poate intra în portal.`))) return;
            try { await api.put(`${B}/${stare.org.id}/personal/${p.id}`, { active: !p.active }); personalPagina(); } catch (ex) { alert(ex.message); }
          }, 'alb mic')))))))));
}

// ---------------------------------------------------------------- ajutorul („❔ Cum fac?”)
async function ajutorPagina() {
  const { default: articole } = await (AS ? import('../manual/art-after-school.js') : import('../manual/art-gradinita.js'));
  const rol = stare.info.gradinita.role;
  const ale = articole.filter((a) => a.roluri.includes(rol) || stare.eu.user.is_superadmin);
  const fmt = (t) => t.split(/\*\*(.+?)\*\*/g).map((x, i) => (i % 2 ? h('b', {}, x) : x));
  pagina(
    h('div', { class: 'g-titlu' }, link('← Prima pagină', B, 'g-inapoi'), h('h1', {}, '❔ Cum fac?')),
    ...ale.map((a) => h('details', { class: 'g-card g-articol', id: a.id }, h('summary', {}, h('b', {}, a.titlu)),
      a.pasi.length ? h('ol', {}, ...a.pasi.map((p) => h('li', {}, ...fmt(p)))) : null,
      a.note.length ? h('ul', { class: 'g-note' }, ...a.note.map((p) => h('li', {}, ...fmt(p)))) : null)),
  );
}

porneste();
