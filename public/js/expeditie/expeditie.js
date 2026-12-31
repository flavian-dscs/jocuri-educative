// 🗺️ Expediția grupei (after-school) și a clasei (școala): pagina, harta desenată din cod (SVG), ecranul mare pentru
// proiector sau tablă și ecranul de sărbătoare de la fiecare oprire nouă (informația locului și provocarea opririi).
// Un singur modul pentru ambele portaluri, încărcat doar când se deschide expediția (portalul centrelor: fila
// „🗺️ Expediția”; școala: „🗺️ Expediția clasei”). Datele vin de la server (server/expeditie.js): pașii sunt ai grupei,
// fără nume de copii și fără clasament.
import { h } from '../ui.js';
import { unSingurClic } from '../o-data.js';
unSingurClic(); // 🛡️ „➕ Adaugă pașii” apăsat de două ori adaugă pașii o singură dată (testarea v139)

const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const ZILE = ['duminică', 'luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă'];
const ziText = (zi) => { const d = new Date(`${zi}T12:00:00Z`); return `${ZILE[d.getUTCDay()]}, ${d.getUTCDate()} ${LUNI[d.getUTCMonth()]}`; };
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pasiText = (n) => (n === 1 ? 'un pas' : `${n} pași`);
const nrOprire = (i, total) => (i === 0 ? 'Plecarea' : `Oprirea ${i} din ${total}`);

function stil() {
  if (document.querySelector('link[data-expeditie]')) return;
  document.head.append(h('link', { rel: 'stylesheet', href: '/css/expeditie.css', 'data-expeditie': '1' }));
}

/** Cuvintele produsului: grupa (after-school) sau clasa (școala). */
const cuvinte = (grupa) => (grupa
  ? { Cine: 'Grupa', cine: 'grupa', cui: 'grupei', adult: 'animatorul grupei sau administratorul' }
  : { Cine: 'Clasa', cine: 'clasa', cui: 'clasei', adult: 'învățătorul clasei sau directorul' });

// ---------------------------------------------------------------- harta (SVG)
/** Unde e rucsacul grupei: la oprire sau pe drum spre următoarea (după pașii făcuți de la ultima oprire). */
function pozitie(d) {
  const o = d.harta.opriri;
  const a = o[d.oprire];
  const b = o[d.oprire + 1];
  if (!b || !d.pe_drum) return [a.x, a.y];
  const f = Math.min(1, d.pe_drum / d.reguli.pas_oprire);
  return [a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f];
}

/** Harta ca element SVG. `mare`: pentru ecranul mare (etichete cu numele opririlor atinse). `la(i)`: atingerea unei opriri. */
export function hartaEl(d, { mare = false, la = null, aleasa = null } = {}) {
  const H = d.harta;
  const D = H.desen;
  const o = H.opriri;
  const pct = (lista) => lista.map((x) => `${Math.round(x.x)},${Math.round(x.y)}`).join(' ');
  const [mx, my] = pozitie(d);
  const parcurs = [...o.slice(0, d.oprire + 1), ...(d.pe_drum && o[d.oprire + 1] ? [{ x: mx, y: my }] : [])];
  // pe telefon harta se micșorează de ~3 ori: opririle se desenează mai mari, ca să se vadă (A-09)
  const ingust = !mare && typeof window !== 'undefined' && window.innerWidth < 640;
  const r = mare ? 19 : ingust ? 22 : 17;
  const cerc = (x, i) => {
    if (i <= d.oprire) {
      const acum = i === d.oprire;
      return `<g class="exp-oprire atinsa${acum ? ' acum' : ''}${aleasa === i ? ' aleasa' : ''}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(`${nrOprire(i, d.total_opriri)}: ${x.nume}`)}">
        <circle cx="${x.x}" cy="${x.y}" r="${acum ? r + 5 : r}"/>
        <text x="${x.x}" y="${x.y + 1}" class="exp-emoji" font-size="${acum ? r + 4 : r}">${esc(x.emoji)}</text>
        ${mare && acum ? `<text x="${x.x}" y="${x.y + r + 22}" class="exp-nume">${esc(x.nume)}</text>` : ''}</g>`;
    }
    if (i === d.oprire + 1) return `<g class="exp-oprire urmatoarea"><circle cx="${x.x}" cy="${x.y}" r="${r}"/><text x="${x.x}" y="${x.y + 1}" class="exp-emoji" font-size="${r - 2}">${esc(x.emoji)}</text></g>`;
    return `<g class="exp-oprire viitoare"><circle cx="${x.x}" cy="${x.y}" r="7"/></g>`;
  };
  const svg = `<svg class="exp-svg" viewBox="0 0 ${H.latime} ${H.inaltime}" role="img" aria-label="${esc(`Harta: ${H.nume}`)}">
    <rect width="${H.latime}" height="${H.inaltime}" fill="${D.fundal}"/>
    ${D.apa.map((p) => `<polygon points="${p}" class="exp-apa"/>`).join('')}
    ${D.uscat.map((p) => `<polygon points="${p}" class="exp-uscat"/>`).join('')}
    ${D.munti.map((p) => `<polyline points="${p}" class="exp-munti"/>`).join('')}
    ${D.rauri.map((p) => `<polyline points="${p}" class="exp-rau"/>`).join('')}
    ${D.etichete.map((e) => `<text x="${e.x}" y="${e.y}" class="exp-eticheta">${esc(e.text)}</text>`).join('')}
    <polyline points="${pct(o)}" class="exp-drum"/>
    <polyline points="${pct(parcurs)}" class="exp-parcurs"/>
    ${o.map(cerc).join('')}
    <g transform="translate(${Math.round(mx)} ${Math.round(my - (mare ? 40 : 36))})"><g class="exp-rucsac"><text class="exp-emoji" font-size="${mare ? 34 : 30}">🎒</text></g></g>
  </svg>`;
  const loc = h('div', { class: `exp-harta${mare ? ' mare' : ''}`, html: svg });
  if (la) {
    const alege = (e) => { const g = e.target.closest('.exp-oprire.atinsa'); if (g) la(Number(g.dataset.i)); };
    // atingerea cu degetul: oprirea atinsă cea mai apropiată, până la 26 px pe ecran de punctul atins (ținta are ~52 px)
    const ceaMaiApropiata = (e) => {
      const el = loc.querySelector('svg');
      const m = el && el.getScreenCTM && el.getScreenCTM();
      if (!m) return null;
      let best = null;
      for (let i = 0; i <= d.oprire && i < o.length; i++) {
        const px = o[i].x * m.a + m.e;
        const py = o[i].y * m.d + m.f;
        const dist = Math.hypot(e.clientX - px, e.clientY - py);
        if (dist <= 26 && (!best || dist < best.dist)) best = { i, dist };
      }
      return best ? best.i : null;
    };
    loc.addEventListener('click', (e) => {
      const i = e.clientX ? ceaMaiApropiata(e) : null;
      if (i != null) la(i);
      else alege(e);
    });
    loc.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); alege(e); } });
  }
  return loc;
}

// ---------------------------------------------------------------- ecranele mari (peste pagină)
function ecran(eticheta, ...continut) {
  stil();
  const el = h('div', { class: 'exp-ecran', role: 'dialog', 'aria-modal': 'true', 'aria-label': eticheta }, ...continut);
  const taste = (e) => { if (e.key === 'Escape' && !document.fullscreenElement) inchide(); };
  function inchide() {
    document.removeEventListener('keydown', taste);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    el.remove();
    el.dispatchEvent(new Event('inchis'));
  }
  document.addEventListener('keydown', taste);
  document.body.append(el);
  return { el, inchide };
}
const totEcranul = () => h('button', { class: 'exp-btn alb', type: 'button', onclick: (e) => { const el = e.target.closest('.exp-ecran'); const r = document.fullscreenElement ? document.exitFullscreen() : el?.requestFullscreen?.(); r?.catch?.(() => {}); } }, '⛶ Tot ecranul');

/** Fișa unei opriri: imaginea, numele, informația și provocarea. */
function fisa(x, total, { mare = false } = {}) {
  return h('div', { class: `exp-fisa${mare ? ' mare' : ''}` },
    h('div', { class: 'exp-fisa-cap' }, h('span', { class: 'exp-fisa-emoji', 'aria-hidden': 'true' }, x.emoji), h('div', {}, h('small', {}, nrOprire(x.i, total)), h('b', {}, x.nume))),
    h('p', { class: 'exp-fapt' }, x.fapt),
    x.provocare ? h('div', { class: 'exp-provocare' }, h('b', {}, `🎯 Provocarea opririi · ${x.provocare.tip_text}`), h('p', {}, x.provocare.text)) : null);
}

/**
 * 🎉 Sărbătoarea: am ajuns la o oprire nouă. `lista`: opririle de arătat (de obicei cele noi), una câte una.
 * La închidere, `gata(ultima)` (pagina le notează ca văzute).
 */
export function sarbatoare(d, lista, { grupa = true, gata = null } = {}) {
  const C = cuvinte(grupa);
  let k = lista.length - 1; // cea mai nouă întâi
  const corp = h('div', { class: 'exp-sarbatoare-corp' });
  const nav = h('div', { class: 'exp-rand' });
  const { el, inchide } = ecran('Am ajuns la o oprire nouă',
    h('div', { class: 'exp-confeti', 'aria-hidden': 'true' }, ...Array.from({ length: 18 }, (_, i) => h('span', { style: { left: `${(i * 37) % 100}%`, animationDelay: `${(i % 6) * 0.35}s` } }, ['🎉', '⭐', '🎊', '✨'][i % 4]))),
    h('div', { class: 'exp-sus' }, h('span', { class: 'exp-titlu' }, `${d.harta.emoji} ${d.harta.nume}`), h('span', { class: 'exp-spatiu' }), totEcranul(), h('button', { class: 'exp-btn alb', type: 'button', onclick: () => inchide() }, '✕ Închide')),
    corp, nav);
  const arata = () => {
    const x = d.harta.opriri[lista[k]];
    corp.replaceChildren(
      h('p', { class: 'exp-ura' }, x.i === d.total_opriri ? `🏁 ${C.Cine} a ajuns la capătul expediției!` : x.i === 0 ? '🎒 Pornim la drum!' : `🎉 Bravo! ${C.Cine} a ajuns la o oprire nouă!`),
      h('div', { class: 'exp-mare-emoji', 'aria-hidden': 'true' }, x.emoji),
      fisa(x, d.total_opriri, { mare: true }));
    nav.replaceChildren(...[
      lista.length > 1 && k > 0 ? h('button', { class: 'exp-btn alb', type: 'button', onclick: () => { k -= 1; arata(); } }, '← Oprirea dinainte') : null,
      h('span', { class: 'exp-spatiu' }),
      lista.length > 1 && k < lista.length - 1 ? h('button', { class: 'exp-btn alb', type: 'button', onclick: () => { k += 1; arata(); } }, 'Oprirea următoare →') : null,
      h('button', { class: 'exp-btn', type: 'button', onclick: () => inchide() }, '✓ Am făcut provocarea')].filter(Boolean));
  };
  arata();
  if (gata) el.addEventListener('inchis', () => gata(Math.max(...lista)));
  return el;
}

/** 🖥️ Ecranul mare: harta pe tot ecranul, cu oprirea la care a ajuns grupa și cât mai e până la următoarea. */
export function ecranMare(d, { grupa = true } = {}) {
  const C = cuvinte(grupa);
  const latura = h('div', { class: 'exp-latura' });
  const harta = h('div', { class: 'exp-ecran-harta' });
  const arata = (i) => {
    harta.replaceChildren(hartaEl(d, { mare: true, la: arata, aleasa: i }));
    latura.replaceChildren(
      fisa(d.harta.opriri[i], d.total_opriri),
      d.urmatoarea ? h('div', { class: 'exp-urm' }, h('span', { 'aria-hidden': 'true' }, d.urmatoarea.emoji), h('div', {}, h('small', {}, 'Următoarea oprire'), h('b', {}, d.urmatoarea.nume), h('div', {}, `încă ${pasiText(d.urmatoarea.lipsa)}`), bara(d))) : h('p', { class: 'exp-ura' }, `🏁 ${C.Cine} a ajuns la capăt!`),
      h('button', { class: 'exp-btn', type: 'button', onclick: () => sarbatoare(d, [i], { grupa }) }, '🎉 Sărbătoarea opririi'));
  };
  const { el, inchide } = ecran(`Expediția ${C.cui}`, // el: ecranul (îl întoarcem)
    h('div', { class: 'exp-sus' }, h('span', { class: 'exp-titlu' }, `🗺️ ${d.harta.nume}: ${C.cine} a ajuns la ${d.harta.opriri[d.oprire].emoji} ${d.harta.opriri[d.oprire].nume}`), h('span', { class: 'exp-spatiu' }), totEcranul(), h('button', { class: 'exp-btn alb', type: 'button', onclick: () => inchide() }, '✕ Închide')),
    h('div', { class: 'exp-ecran-corp' }, harta, latura));
  arata(d.oprire);
  return el;
}

const bara = (d) => h('div', { class: 'exp-bara', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(d.reguli.pas_oprire), 'aria-valuenow': String(d.pe_drum) },
  h('i', { style: { width: `${Math.max(3, Math.round((100 * d.pe_drum) / d.reguli.pas_oprire))}%` } }));

// ---------------------------------------------------------------- pagina
/**
 * Pagina expediției, în `loc`. opt: { api, url (fără /api), grupa (true: after-school), cls: { card, btn, alb, nota, eroare }, titlu }.
 * `cls` sunt clasele portalului gazdă (cardurile și butoanele lui).
 */
export async function paginaExpeditie(loc, opt) {
  stil();
  const { api, url, grupa = true } = opt;
  const cls = { card: 'exp-card', btn: 'exp-btn', alb: 'exp-btn alb', nota: 'exp-nota', eroare: 'exp-eroare', ...(opt.cls || {}) };
  const C = cuvinte(grupa);
  const card = (titlu, ...c) => h('section', { class: `${cls.card} exp-sectiune` }, titlu ? h('h2', {}, titlu) : null, ...c.filter(Boolean));
  const btn = (text, onclick, alb = false) => h('button', { class: alb ? cls.alb : cls.btn, type: 'button', onclick }, text);
  const mesaj = h('div', { 'aria-live': 'polite' });
  const spune = (text, ok = true) => mesaj.replaceChildren(h('p', { class: ok ? cls.nota : cls.eroare, role: ok ? 'status' : 'alert' }, text));
  let d;
  try { d = await api.get(url); } catch (e) { loc.replaceChildren(h('p', { class: cls.eroare, role: 'alert' }, e.message)); return; }
  const reia = async (x) => { d = x || await api.get(url); deseneaza(); };
  const trimite = async (fn, ok) => { try { const x = await fn(); await reia(x); if (ok) spune(ok); } catch (e) { spune(e.message, false); } };
  const vazut = (i) => api.post(`${url}/vazut`, { oprire: i }).then(() => { d.noi = []; d.vazuta = Math.max(d.vazuta || 0, i); }).catch(() => {});

  function alegere() {
    return card(`🗺️ Expediția ${C.cui}`,
      h('p', {}, `O călătorie pe hartă, pe tot anul, pe care o face toată ${C.cine} împreună. ${C.Cine} primește pași din ce face deja în aplicație și din activitățile făcute împreună, fără ecran. La fiecare ${d.reguli.pas_oprire} pași ajunge la o oprire nouă: un loc adevărat, cu o informație scurtă și o provocare pentru toți.`),
      h('p', { class: cls.nota }, `Nu există clasament: pașii sunt ai întregii ${grupa ? 'grupe' : 'clase'}, nu ai unui copil, și nu se compară cu alte ${grupa ? 'grupe' : 'clase'}.`),
      h('div', { class: 'exp-harti' }, ...d.harti.map((x) => h('div', { class: 'exp-harta-alegere' },
        h('span', { class: 'exp-fisa-emoji', 'aria-hidden': 'true' }, x.emoji),
        h('b', {}, x.nume), h('p', {}, x.descriere), h('small', {}, `${x.opriri} opriri`),
        d.poate.schimba ? btn('🗺️ Pornim pe harta aceasta', () => trimite(() => api.put(url, { harta: x.id }), `Am pornit: ${x.nume}.`)) : null))),
      d.poate.schimba ? null : h('p', { class: cls.nota }, `Harta o alege ${C.adult}.`));
  }

  function formPasi() {
    if (!d.poate.pasi) return null;
    if (!d.azi.mai_poate) return h('p', { class: cls.nota }, `Azi s-au adăugat deja ${d.reguli.max_manual} pași de mână. Mâine puteți adăuga din nou.`);
    let n = 1;
    const chips = h('div', { class: 'exp-rand', role: 'group', 'aria-label': 'Câți pași' });
    const deseneazaChips = () => chips.replaceChildren(...[[1, '+1 pas'], [2, '+2 pași']].filter(([k]) => k <= d.azi.mai_poate).map(([k, text]) => h('button', { type: 'button', class: `exp-chip${k === n ? ' activ' : ''}`, 'aria-pressed': k === n ? 'true' : 'false', onclick: () => { n = k; deseneazaChips(); } }, text)));
    deseneazaChips();
    const motiv = h('input', { type: 'text', maxLength: 120, required: true, 'aria-label': 'Ce a făcut grupa', placeholder: 'De exemplu: am făcut provocarea opririi, am cântat împreună' });
    const f = h('form', { class: 'exp-form' }, chips, motiv, h('button', { class: cls.btn, type: 'submit' }, '➕ Adaugă pașii'));
    f.onsubmit = (e) => { e.preventDefault(); trimite(() => api.post(`${url}/pasi`, { pasi: n, motiv: motiv.value }), `✓ Am adăugat ${pasiText(n)}.`); };
    return h('div', {}, h('p', { class: 'exp-mic' }, `Pentru o activitate făcută împreună, fără ecran (provocarea opririi, un cântec, o ieșire): cel mult ${d.reguli.max_manual} pași pe zi. Scrieți ce a făcut ${C.cine}, fără numele copiilor.`), f);
  }

  function jurnal() {
    if (!d.zile.length) return h('p', { class: 'exp-mic' }, `Încă nu sunt pași anul acesta. Apar după prima zi în care ${C.cine} lucrează în aplicație.`);
    const sursa = (k) => d.reguli.surse.find((s) => s.id === k);
    const zi = (z) => h('li', {},
      h('div', { class: 'exp-jurnal-cap' }, h('b', {}, ziText(z.zi)), h('span', { class: 'exp-spatiu' }), h('span', { class: 'exp-pasi' }, `+${pasiText(z.pasi)}`)),
      z.surse.length ? h('div', { class: 'exp-mic' }, z.surse.map((k) => `${sursa(k)?.ic || ''} ${sursa(k)?.text || k}`).join(' · ')) : null,
      ...z.manual.map((m) => h('div', { class: 'exp-mic exp-manual' }, `✋ +${pasiText(m.pasi)}: ${m.motiv}`, m.de ? ` (${m.de})` : '',
        d.poate.pasi && (m.al_meu || d.poate.sterge_orice) ? h('button', { class: 'exp-sterge', type: 'button', 'aria-label': 'Scoate pașii', title: 'Scoate pașii', onclick: () => { if (confirm('Scoateți pașii aceștia?')) trimite(() => api.del(`${url}/pasi/${m.id}`), 'Am scos pașii.'); } }, '🗑️') : null)));
    const primele = d.zile.slice(0, 6);
    const restul = d.zile.slice(6);
    return h('div', {}, h('ul', { class: 'exp-jurnal' }, ...primele.map(zi)),
      restul.length ? h('details', { class: 'exp-setari' }, h('summary', {}, `Zilele dinainte (${restul.length})`), h('ul', { class: 'exp-jurnal' }, ...restul.map(zi))) : null);
  }

  function setari() {
    if (!d.poate.schimba) return null;
    const alta = d.harti.filter((x) => x.id !== d.harta.id);
    return h('details', { class: 'exp-setari' }, h('summary', {}, '⚙️ Harta expediției'),
      h('p', { class: 'exp-mic' }, `Pașii se numără de la ${ziText(d.start)}. La 1 septembrie expediția pornește singură de la capăt.`),
      ...alta.map((x) => btn(`${x.emoji} Treceți pe „${x.nume}” (pașii rămân)`, () => { if (confirm(`Treceți pe harta „${x.nume}”? Pașii adunați rămân.`)) trimite(() => api.put(url, { harta: x.id }), `Acum: ${x.nume}.`); }, true)),
      btn('🔄 Pornim de la capăt', () => { if (confirm(`Expediția pornește din nou de la prima oprire, de azi. Pașii de până acum nu se mai numără. Continuați?`)) trimite(() => api.put(url, { harta: d.harta.id, de_la_capat: true }), 'Expediția a pornit de la capăt.'); }, true));
  }

  function deseneaza() {
    if (!d.aleasa) { loc.replaceChildren(mesaj, alegere()); return; }
    const acum = d.harta.opriri[d.oprire];
    const detaliu = h('div');
    const laOprire = (i) => { detaliu.replaceChildren(fisa(d.harta.opriri[i], d.total_opriri), btn('🎉 Arată sărbătoarea pe ecranul mare', () => sarbatoare(d, [i], { grupa }), true)); };
    loc.replaceChildren(
      mesaj,
      card(null,
        h('div', { class: 'exp-cap' },
          h('span', { class: 'exp-cap-emoji', 'aria-hidden': 'true' }, acum.emoji),
          h('div', {},
            h('small', {}, `🗺️ ${d.harta.nume} · ${nrOprire(d.oprire, d.total_opriri)}`),
            h('h2', {}, `${C.Cine} a ajuns la ${acum.nume}`),
            d.urmatoarea ? h('div', {}, h('span', {}, `Până la ${d.urmatoarea.emoji} ${d.urmatoarea.nume}: încă ${pasiText(d.urmatoarea.lipsa)}`), bara(d)) : h('b', {}, `🏁 ${C.Cine} a ajuns la capătul expediției!`))),
        h('div', { class: 'exp-rand' },
          btn('🖥️ Arată pe ecranul mare', () => ecranMare(d, { grupa })),
          btn('🎉 Oprirea la care am ajuns', () => sarbatoare(d, [d.oprire], { grupa }), true)),
        hartaEl(d, { la: laOprire }),
        h('p', { class: 'exp-mic' }, 'Atingeți o oprire de pe drum ca să vedeți ce ați aflat acolo. Opririle următoare sunt o surpriză.'),
        detaliu),
      card('✋ Azi',
        h('p', {}, d.azi.auto || d.azi.manual ? `Azi, ${C.cine} a primit ${pasiText(d.azi.auto + d.azi.manual)}.` : `Azi, ${C.cine} nu are încă pași.`,
          d.azi.surse.length ? ` Din aplicație: ${d.azi.surse.map((k) => d.reguli.surse.find((s) => s.id === k)?.ic).join(' ')}` : ''),
        formPasi()),
      card('🧭 De unde vin pașii',
        h('ul', { class: 'exp-surse' }, ...d.reguli.surse.map((s) => h('li', {}, `${s.ic} ${s.text}: un pas`)), h('li', {}, `✋ O activitate fără ecran, adăugată de ${grupa ? 'animator' : 'învățător'}: 1 sau 2 pași`)),
        h('p', { class: 'exp-mic' }, `Fiecare sursă dă cel mult un pas pe zi; din aplicație, cel mult ${d.reguli.max_auto} pași pe zi, iar de mână cel mult ${d.reguli.max_manual}. La fiecare ${d.reguli.pas_oprire} pași, o oprire nouă. Nu contează un singur copil: contează ${C.cine} toată.`)),
      card('📒 Jurnalul pașilor', jurnal(), setari()),
    );
    if (d.noi.length) sarbatoare(d, d.noi, { grupa, gata: vazut });
  }
  deseneaza();
}

/** După o rundă din „După teme” (after-school): dacă grupa a ajuns la o oprire nouă, sărbătoarea. */
export async function dupaRunda(api, url) {
  const d = await api.get(url);
  if (d.aleasa && d.noi.length) sarbatoare(d, d.noi, { grupa: true, gata: (i) => api.post(`${url}/vazut`, { oprire: i }).catch(() => {}) });
}
