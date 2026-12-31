// 🎲 Jocul grupei: întrebări pe zi, pe aceleași subiecte ca „Ideea zilei”, pentru videoproiector, tabla interactivă sau
// televizorul din sală (Flavian, 28.12: „să le dăm și jocuri … educatorul să joace cu copiii … exact cum am făcut la școală”).
// Educatoarea citește întrebarea; copiii răspund atingând imaginile mari de jos, cu degetul mare (👍/👎) sau ridicând mâna,
// iar educatoarea apasă „✓ Au răspuns bine”. Toată grupa strânge stele împreună sau joacă în două echipe, pe rând.
// Versiunea 2: pe lângă cele 8 întrebări, în fiecare zi „Ordonează povestea”, „Sortează” și „Continuă modelul”,
// iar pe săptămână o rundă separată de „🃏 Memorie” (perechi; echipele întorc cărțile pe rând) și „📖 Povestea săptămânii”
// (educatoarea citește povestea, grupa îi ordonează cartonașele; povestea de 3 ani la grupa mică, cea de 4 ani la celelalte;
// cu mai multe povești pe vârstă, povestea zilei se schimbă de la o zi la alta, celelalte rămân de ales).
// Versiunea 3: în fiecare zi încă două jocuri, după grupă: 🔍 Ce lipsește?, 🍎 Câte puneți?, ⚖️ Unde sunt mai multe?,
// 🌀 Labirintul, 🔊 Al cui e sunetul?, 🤔 Ce facem când…? (joc-grupa-v3.mjs, pe ecran joc-grupa-v3-ecran.js); la început,
// educatoarea poate alege și o rundă dintr-un singur fel.
// Nu se salvează nimic despre copii; conținutul: public/js/mici/continut/jocuri-grupa-*.mjs (și jocuri-grupa-noi-*.mjs).
import { h } from '../ui.js';
import { ETICHETE, FELURI_MEMORIE, pregateste, pregatesteMemorie, pregatesteNou, rundaOrdoneaza5 } from './joc-grupa-reguli.mjs';
import { ETICHETE_V3, fondSaptamana, rundaV3 } from './joc-grupa-v3.mjs';
import { arataV3, opresteV3 } from './joc-grupa-v3-ecran.js';
import { pentruGrupa } from '/js/mici/continut/povesti-toate.mjs';

export { pregateste, pregatesteMemorie };

const NIVELURI = { mica: 'Grupa mică', mijlocie: 'Grupa mijlocie', mare: 'Grupa mare' };
const ZILE_SAPT = ['Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri'];
const ECHIPE = [{ emoji: '🐻', nume: 'Ursuleții' }, { emoji: '🐰', nume: 'Iepurașii' }];

/**
 * Atingere sau tragere cu degetul / mouse-ul: o atingere simplă cheamă `atinge`; dacă elementul e tras și lăsat
 * peste o țintă (`[data-tinta]`), cheamă `lasa(tinta)`. Tastatura (Enter, Space) merge ca o atingere.
 */
function tragere(el, atinge, lasa) {
  let start = null;
  let fantoma = null;
  let suprima = false;
  const opreste = () => { fantoma?.remove(); fantoma = null; el.classList.remove('ridicat'); start = null; };
  el.classList.add('jg-trage');
  el.addEventListener('pointerdown', (e) => {
    if (e.button > 0) return;
    suprima = false; start = { x: e.clientX, y: e.clientY, id: e.pointerId };
    // captura de la început: și o tragere repede, care iese din element la prima mișcare, rămâne a lui
    try { el.setPointerCapture(e.pointerId); } catch { /* fără captură: tragerea merge cât rămâne pe element */ }
  });
  el.addEventListener('pointermove', (e) => {
    if (!start || e.pointerId !== start.id || el.disabled) return;
    if (!fantoma) {
      if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 14) return;
      const r = el.getBoundingClientRect();
      fantoma = el.cloneNode(true);
      fantoma.classList.add('jg-fantoma');
      Object.assign(fantoma.style, { width: `${r.width}px`, height: `${r.height}px` });
      start.dx = start.x - r.left; start.dy = start.y - r.top;
      el.closest('.ac-ecran').append(fantoma);
      el.classList.add('ridicat');
    }
    fantoma.style.transform = `translate(${e.clientX - start.dx}px, ${e.clientY - start.dy}px)`;
  });
  el.addEventListener('pointerup', (e) => {
    if (!start) return;
    if (fantoma) {
      opreste();
      suprima = true;
      const tinta = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-tinta]');
      if (tinta) lasa(tinta);
    }
    start = null;
  });
  el.addEventListener('pointercancel', opreste);
  el.addEventListener('click', () => { if (suprima) { suprima = false; return; } atinge(); });
}

/**
 * Deschide jocul peste pagină. `nivel`: mica / mijlocie / mare (grupa din care pornește), dacă îl știm.
 * `poveste`: id-ul unei povești a săptămânii, ca jocul să pornească direct cu cartonașele ei (din programul săptămânii).
 * `continut`: un joc gata pregătit în locul săptămânii (zilele de sărbătoare: public/js/sezon/gradinita.mjs, jocul()).
 */
export async function jocGrupa({ saptamana, zi = 1, nivel = '', poveste = '', inchide, continut = null }) {
  const { titlu, emoji, zile, noi, povesti = [], numeZile } = continut || await (await import('/js/mici/continut/jocuri-grupa-toate.mjs')).jocul(saptamana);
  const ZILE = numeZile || ZILE_SAPT;
  if (!zile) throw new Error('Nu avem încă jocul grupei pentru această săptămână.');
  // 🎨 pe proiector, desene în locul emoji-urilor (public/js/ilustratii/pictograma.mjs); fără ele rămân emoji-urile
  const P = await import('/js/ilustratii/pictograma.mjs').catch((e) => (console.warn('pictograme', e), null));
  const ico = (e, cls = 'ac-emoji', eticheta = '') => {
    const svg = e && P?.pictograma(e, { eticheta });
    return svg ? h('span', { class: `${cls} jg-picto`, html: svg }) : h('span', { class: cls }, e);
  };
  const desene = (sir, cls) => (P ? (String(sir).match(P.EMOJI) || []).map((e) => ico(e, cls)) : [sir]);
  /** În textele de pe ecran („Bravo! 🍎 mărul”), numele ajunge: desenul e deja pe buton. */
  const cu = (x) => (P && P.areDesen(x.emoji) ? x.nume : `${x.emoji} ${x.nume}`);
  let ziua = Math.min(Math.max(1, Number(zi) || 1), zile.length);
  const st = {
    mod: localStorage.getItem('je:joc-grupa-mod') || 'grupa',
    nivel: NIVELURI[nivel] ? nivel : 'mijlocie',
    lungime: localStorage.getItem('je:joc-grupa-lungime') === 'scurt' ? 'scurt' : 'lung',
    memorie: localStorage.getItem('je:joc-grupa-memorie') || 'la-fel',
  };
  let lista = [];
  let i = 0;
  let stele = [0, 0];
  let acum = 0; // echipa care răspunde acum
  let castigat = false; // steaua întrebării curente s-a dat deja
  let runda = 'zi'; // „zi” (întrebările zilei), „memorie” sau „poveste” (cartonașele poveștii săptămânii)
  let povesteAleasa = null;
  let felV3 = ''; // runda dintr-un singur fel de joc v3 („v3”), dacă educatoarea a ales una
  const v3 = { fond: fondSaptamana(noi), saptamana };
  let inJoc = false;
  let ceas = null; // întoarcerea cărților de memorie

  const scena = h('div', { class: 'ac-scena jg-scena', 'aria-live': 'polite' });
  new MutationObserver(() => requestAnimationFrame(() => P?.potriveste(scena))).observe(scena, { childList: true, subtree: true });
  const scor = h('div', { class: 'jg-scor' });
  const progres = h('div', { class: 'ac-progres' });
  const alegZi = h('select', { class: 'ac-zi', 'aria-label': 'Ziua', onchange: (e) => { ziua = Number(e.target.value); start(); } },
    ...zile.map((_, k) => h('option', { value: k + 1, selected: k + 1 === ziua }, ZILE[k] || `Ziua ${k + 1}`)));
  const ecran = h('div', { class: 'ac-ecran jg-ecran', role: 'dialog', 'aria-modal': 'true', 'aria-label': `Jocul grupei: ${titlu}` },
    h('div', { class: 'ac-sus' },
      h('span', { class: 'ac-titlu' }, `🎲 Jocul grupei · ${emoji} ${titlu}`), alegZi, scor, h('span', { class: 'ac-spatiu' }),
      h('button', { class: 'ac-mic', type: 'button', onclick: () => { const r = document.fullscreenElement ? document.exitFullscreen() : ecran.requestFullscreen?.(); r?.catch?.(() => {}); }, 'aria-label': 'Tot ecranul', title: 'Tot ecranul' }, '⛶', h('span', { class: 'ac-txt' }, ' Tot ecranul')),
      h('button', { class: 'ac-mic', type: 'button', 'aria-label': 'Închide jocul', title: 'Închide', onclick: () => gata() }, '✕', h('span', { class: 'ac-txt' }, ' Închide'))),
    scena,
    h('div', { class: 'ac-jos' }, progres));
  const taste = (e) => {
    if (e.key === 'Escape' && !document.fullscreenElement) gata();
    else if (runda !== 'memorie' && inJoc && castigat && (e.key === 'ArrowRight' || e.key === 'Enter')) { e.preventDefault(); urmatoarea(); }
  };
  function gata() {
    clearTimeout(ceas);
    opresteV3();
    document.removeEventListener('keydown', taste);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    ecran.remove();
    document.body.classList.remove('ac-deschis');
    inchide?.();
  }
  const echipa = () => (st.mod === 'echipe' ? acum : 0);
  function arataScor() {
    scor.replaceChildren(...(st.mod === 'echipe'
      ? ECHIPE.map((e, k) => h('span', { class: `jg-echipa${inJoc && echipa() === k ? ' acum' : ''}` }, `${e.emoji} ${e.nume}: ⭐ ${stele[k]}`))
      : [h('span', { class: 'jg-echipa acum' }, `👫 Toată grupa: ⭐ ${stele[0]}`)]));
  }
  function stea() {
    if (castigat) return;
    castigat = true;
    stele[echipa()] += 1;
    arataScor();
  }
  function urmatoarea() { i += 1; castigat = false; arata(); }
  const randul = (text = 'Răspund') => (st.mod === 'echipe' ? h('p', { class: `jg-rand echipa-${echipa()}` }, `${text} ${ECHIPE[echipa()].emoji} ${ECHIPE[echipa()].nume}`) : null);

  // ▶ alegerea: cine joacă, ce grupă și cât de lung e jocul
  function alegeri() {
    clearTimeout(ceas);
    runda = 'zi'; inJoc = false;
    const rand = (titluR, camp, opt) => h('fieldset', { class: 'jg-alegeri' }, h('legend', {}, titluR),
      ...Object.entries(opt).map(([k, v]) => h('button', { type: 'button', class: `jg-chip${st[camp] === k ? ' activ' : ''}`, 'aria-pressed': st[camp] === k ? 'true' : 'false', onclick: () => { st[camp] = k; alegeri(); } }, v)));
    const toate = pregateste(zile[ziua - 1], st.nivel, noi?.zile?.[ziua - 1], 'lung', ziua, v3).length;
    progres.replaceChildren();
    scor.replaceChildren();
    scena.classList.remove('joc');
    const porneste = (ce) => { localStorage.setItem('je:joc-grupa-mod', st.mod); localStorage.setItem('je:joc-grupa-lungime', st.lungime); ce(); };
    scena.replaceChildren(h('div', { class: 'ac-cadru' },
      ico('🎲', 'ac-emoji-mare jg-emoji-start'),
      h('p', { class: 'ac-mare' }, `${ZILE[ziua - 1] || `Ziua ${ziua}`}: jucăm împreună!`),
      h('p', { class: 'ac-mic-text' }, 'Citiți întrebarea cu voce tare. Copiii răspund atingând imaginea, arătând 👍 sau 👎 ori ridicând mâna; dacă au răspuns bine din bancă, apăsați „✓ Au răspuns bine”.'),
      rand('Cine joacă', 'mod', { grupa: '👫 Toată grupa', echipe: `${ECHIPE[0].emoji} ${ECHIPE[0].nume} și ${ECHIPE[1].emoji} ${ECHIPE[1].nume}` }),
      rand('Grupa', 'nivel', NIVELURI),
      noi?.zile ? rand('Cât jucăm', 'lungime', { scurt: 'Scurt (8)', lung: `Lung (toate: ${toate})` }) : null,
      h('fieldset', { class: 'jg-alegeri' }, h('legend', {}, 'Sau doar un fel de joc'),
        ...Object.entries(ETICHETE_V3).map(([k, v]) => h('button', { type: 'button', class: 'jg-chip', onclick: () => porneste(() => startV3(k)) }, v))),
      h('div', { class: 'jg-educatoare' },
        h('button', { class: 'jg-start', type: 'button', onclick: () => porneste(() => start(true)) }, '▶ Începem'),
        noi?.memorie ? h('button', { class: 'jg-start jg-alt', type: 'button', onclick: () => porneste(() => memorie()) }, '🃏 Memorie') : null,
        st.nivel === 'mare' ? h('button', { class: 'jg-start jg-alt', type: 'button', onclick: () => porneste(ordoneaza5) }, '🧩 Ordonează cu 5') : null,
        povesti.length ? h('button', { class: 'jg-start jg-alt', type: 'button', onclick: () => porneste(() => alegePovestea()) }, '📖 Povestea săptămânii') : null)));
  }

  // 📖 Povestea săptămânii: sus, povestea zilei pentru grupa aleasă (pe rând, după zi: pentruGrupa din povesti-toate.mjs),
  // apoi celelalte, pe vârste, doar cu titlul (textul se deschide la nevoie): și cu 5 povești pe vârstă rămâne ușor de citit
  function alegePovestea() {
    clearTimeout(ceas);
    runda = 'poveste'; inJoc = false;
    progres.replaceChildren(); scor.replaceChildren();
    scena.classList.remove('joc');
    const potrivita = pentruGrupa(povesti, st.nivel, ziua) || povesti[0];
    const v = potrivita.varsta;
    // grupa mare (5–6 ani): luni povestea de 5 ani, marți cea de 6 ani, apoi cele de 4 ani (VARSTE_GRUPEI)
    const cheie = (x) => (x >= 5 ? 5 : x);
    const pentru = (x) => (x === 3 ? 'grupa mică (3 ani)' : x === 4 ? 'grupa mijlocie (4 ani)' : 'grupa mare (5–6 ani)');
    const text = (p, eticheta) => h('details', { class: 'jg-text-poveste' }, h('summary', {}, eticheta), ...p.text.map((t) => h('p', {}, t)));
    const alta = (p) => h('div', { class: 'jg-poveste-mica' }, text(p, `${p.emoji} ${p.titlu}`),
      h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => povestea(p) }, '🧩 Ordonăm'));
    const grup = (eticheta, l) => (l.length ? h('div', { class: 'jg-povesti-alte' }, h('p', { class: 'jg-eticheta' }, eticheta), ...l.map(alta)) : null);
    const aceeasi = povesti.filter((p) => p !== potrivita && cheie(p.varsta) === cheie(v));
    const celelalte = [3, 4, 5].filter((k) => k !== cheie(v)).map((k) => [k, povesti.filter((p) => cheie(p.varsta) === k)]);
    scena.replaceChildren(h('div', { class: 'ac-cadru jg-povesti' },
      h('p', { class: 'jg-eticheta' }, `📖 Povestea săptămânii · ${emoji} ${titlu}`),
      h('p', { class: 'ac-mic-text' }, 'Citiți povestea cu voce tare (textul e mai jos sau în programul săptămânii), apoi copiii pun cartonașele în ordine.'),
      h('div', { class: 'jg-poveste activ' },
        h('p', { class: 'jg-eticheta' }, `⭐ Povestea zilei: ${ZILE[ziua - 1] || `ziua ${ziua}`}`),
        h('p', { class: 'ac-mare' }, `${potrivita.emoji} ${potrivita.titlu}`),
        h('p', { class: 'ac-mic-text' }, `Pentru ${pentru(v)} · ${potrivita.cartonase.length} cartonașe`),
        text(potrivita, '📄 Textul poveștii, de citit cu voce tare'),
        h('button', { class: 'jg-start', type: 'button', onclick: () => povestea(potrivita) }, '🧩 Ordonăm cartonașele')),
      grup(`Alte povești pentru ${pentru(v)}: ${aceeasi.length}`, aceeasi),
      ...celelalte.map(([k, l]) => grup(`Pentru ${pentru(k)}: ${l.length}`, l)),
      h('div', { class: 'jg-educatoare' }, h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => start(false) }, '← Înapoi'))));
    scena.scrollTop = 0; // lista e lungă: începe de sus, cu povestea zilei
  }
  function povestea(p) {
    clearTimeout(ceas);
    runda = 'poveste'; povesteAleasa = p;
    lista = [pregatesteNou('ordoneaza', { intrebare: `„${p.titlu}”: ce s-a întâmplat întâi?`, pasi: p.cartonase }, st.nivel)];
    i = 0; stele = [0, 0]; castigat = false; acum = 0; inJoc = true;
    arata();
  }
  // 🧩 „Ordonează cu 5” (grupa mare, spre sfârșitul anului): trei întâmplări cu câte 5 cartonașe (SARCINI r. 299)
  function ordoneaza5() {
    clearTimeout(ceas);
    runda = 'cinci';
    lista = rundaOrdoneaza5(3);
    i = 0; stele = [0, 0]; castigat = false; acum = 0; inJoc = true;
    arata();
  }
  // o rundă dintr-un singur fel de joc v3 (4 bucăți; 3 la labirint și la „Ce facem când…?”)
  function startV3(fel) {
    clearTimeout(ceas);
    runda = 'v3'; felV3 = fel;
    lista = rundaV3(fel, st.nivel, { ...v3, zi: ziua });
    i = 0; stele = [0, 0]; castigat = false; acum = 0; inJoc = true;
    arata();
  }
  function start(direct = false) {
    clearTimeout(ceas);
    runda = 'zi';
    lista = pregateste(zile[ziua - 1], st.nivel, noi?.zile?.[ziua - 1], st.lungime, ziua, v3);
    i = 0; stele = [0, 0]; castigat = false; acum = 0;
    if (direct) { inJoc = true; arata(); } else alegeri();
  }

  function arata() {
    opresteV3();
    progres.replaceChildren(...lista.map((_, k) => h('span', { class: `ac-punct${k === i ? ' acum' : k < i ? ' gata' : ''}` })));
    acum = i % 2;
    if (i >= lista.length) { inJoc = false; arataScor(); return final(); }
    arataScor();
    const q = lista[i];
    if (q.fel === 'misca') {
      scena.classList.remove('joc');
      castigat = false;
      scena.replaceChildren(h('div', { class: 'ac-cadru' },
        h('p', { class: 'jg-eticheta' }, '🤸 Pauză de mișcare: toată grupa!'),
        ico(q.emoji || '🤸', 'ac-emoji-mare'),
        h('p', { class: 'ac-mare' }, q.text),
        h('button', { class: 'jg-start', type: 'button', onclick: () => { if (!castigat) { castigat = true; stele = stele.map((n) => n + 1); arataScor(); } urmatoarea(); } }, '✅ Am făcut! O stea pentru toți')));
      return;
    }
    scena.classList.add('joc');
    const urm = h('button', { class: 'jg-urm', type: 'button', hidden: true, onclick: urmatoarea }, i === lista.length - 1 ? 'Gata! 🎉' : 'Următoarea →');
    const raspuns = h('p', { class: 'ac-raspuns', role: 'status' });
    const spune = (text, bun = false) => { raspuns.textContent = text; raspuns.className = `ac-raspuns${bun ? ' bine' : ''}`; };
    const reusit = (text) => { spune(text, true); stea(); urm.hidden = false; urm.focus(); };
    const arataUrm = () => { castigat = true; urm.hidden = false; };
    // partea de sus: ce fel de joc, cine răspunde, întrebarea, ce mai e de văzut și butoanele educatoarei
    const eticheta = ETICHETE[q.fel] || q.eticheta;
    const susCu = (intrebare, butoane, ...extra) => h('div', { class: 'ac-intrebare' },
      eticheta ? h('p', { class: 'jg-eticheta' }, eticheta) : null,
      randul(),
      h('p', { class: 'ac-mare' }, intrebare),
      ...extra,
      h('div', { class: 'jg-educatoare' }, ...butoane, urm));
    const sus = (butoane, ...extra) => susCu(q.intrebare, butoane, ...extra);
    const ctx = { sus, spune, reusit, arataUrm, raspuns };
    if (q.v3) return arataV3(q, { ...ctx, scena, susCu, castigat: () => castigat });
    if (q.fel === 'ordoneaza') return ordoneaza(q, ctx);
    if (q.fel === 'sorteaza') return sorteaza(q, ctx);

    const gol = q.fel === 'model' ? h('span', { class: 'jg-gol' }, '❓') : null;
    const umple = () => { if (gol) { gol.replaceChildren(ico(q.variante[q.corect].emoji, 'jg-sir-el')); gol.classList.add('plin'); } };
    const bine = (el) => {
      el?.classList.add('bine');
      umple();
      reusit(`Bravo! ${cu(q.variante[q.corect])}`);
    };
    const butoane = q.variante.map((v, k) => h('button', { class: `ac-varianta${q.fel === 'numara' ? ' jg-cifra' : ''}`, type: 'button', onclick: (e) => {
      if (k === q.corect) bine(e.currentTarget);
      else if (!castigat) {
        e.currentTarget.classList.add('nu');
        spune(q.indiciu ? `Mai încercăm! ${q.indiciu}` : 'Mai încercăm!');
      }
    } }, ico(v.emoji, 'ac-emoji', v.nume), h('span', {}, v.nume)));
    scena.replaceChildren(
      sus([
        h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => bine(butoane[q.corect]) }, '✓ Au răspuns bine'),
        h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => { butoane[q.corect].classList.add('arata'); umple(); spune(`Răspunsul: ${cu(q.variante[q.corect])}`); arataUrm(); } }, '👁 Arată răspunsul'),
      ],
      q.fel === 'numara' ? h('p', { class: 'jg-numara', 'aria-label': `${q.raspuns} imagini` }, desene(q.arata, 'jg-numara-el')) : null,
      q.fel === 'model' ? h('p', { class: 'jg-sir', 'aria-label': 'Șirul de imagini; ultima lipsește' }, ...q.sir.map((e) => ico(e, 'jg-sir-el')), gol) : null),
      raspuns,
      h('div', { class: 'ac-variante' }, ...butoane));
  }

  // 🧩 Ordonează povestea: copiii ating cartonașele în ordinea în care se întâmplă (sau le trag în căsuțe)
  function ordoneaza(q, { sus, spune, reusit, arataUrm, raspuns }) {
    const n = q.pasi.length;
    let pus = 0;
    const locuri = q.pasi.map((_, k) => h('div', { class: 'jg-loc', 'data-tinta': 'loc' }, h('span', { class: 'jg-loc-nr' }, String(k + 1))));
    const carti = [];
    const puneLa = (k) => {
      const p = q.pasi[k];
      locuri[k].classList.add('plin');
      locuri[k].replaceChildren(h('span', { class: 'jg-loc-nr' }, String(k + 1)), ico(p.emoji, 'jg-loc-emoji'), h('span', { class: 'jg-loc-text' }, p.nume));
      carti[k].classList.add('pus');
      carti[k].disabled = true;
    };
    const BRAVO = 'Bravo! Asta e ordinea. Spunem povestea împreună, de la 1!';
    const tot = (cuStea) => {
      if (castigat) return;
      for (let k = pus; k < n; k += 1) puneLa(k);
      pus = n;
      if (cuStea) reusit(BRAVO);
      else { spune('Asta e ordinea. Spunem povestea împreună, de la 1!'); arataUrm(); }
    };
    const incearca = (k, el) => {
      if (pus >= n || castigat) return;
      if (k === pus) {
        puneLa(k); pus += 1;
        if (pus === n) reusit(BRAVO);
        else spune(`Da! ${pus}. ${q.pasi[k].nume} Ce urmează?`, true);
      } else {
        el.classList.remove('nu'); void el.offsetWidth; el.classList.add('nu');
        spune(pus ? `Mai încercăm! Ce se întâmplă după „${q.pasi[pus - 1].nume.replace(/[.!?]$/, '')}”?` : 'Mai încercăm! Ce se întâmplă mai întâi?');
      }
    };
    for (const k of q.ordine) {
      const p = q.pasi[k];
      const b = h('button', { class: 'ac-varianta jg-carte', type: 'button' }, ico(p.emoji, 'ac-emoji', p.nume), h('span', { class: 'jg-carte-text' }, p.nume));
      tragere(b, () => incearca(k, b), () => incearca(k, b));
      carti[k] = b;
    }
    scena.replaceChildren(
      sus([
        h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => tot(true) }, '✓ Au răspuns bine'),
        h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => tot(false) }, '👁 Arată răspunsul'),
      ], h('p', { class: 'ac-mic-text' }, 'Atingeți cartonașele în ordine (sau trageți-le în căsuțe): ce se întâmplă mai întâi?')),
      h('div', { class: `jg-locuri cate-${n}` }, ...locuri),
      raspuns,
      h('div', { class: 'ac-variante jg-carti' }, ...q.ordine.map((k) => carti[k])));
  }

  // 🧺 Sortează: atingeți o imagine, apoi coșul ei (sau trageți imaginea în coș)
  function sorteaza(q, { sus, spune, reusit, arataUrm, raspuns }) {
    let aleasa = null;
    let ramase = q.obiecte.length;
    const butoane = [];
    const continut = q.cosuri.map(() => h('span', { class: 'jg-cos-obiecte' }));
    const pune = (o, k) => {
      continut[o.cos].append(h('span', { class: 'jg-cos-obiect', title: o.nume }, ico(o.emoji, 'jg-cos-el', o.nume)));
      butoane[k].classList.remove('ales');
      butoane[k].classList.add('pus');
      butoane[k].disabled = true;
      ramase -= 1;
    };
    const BRAVO = 'Bravo! Fiecare imagine e la locul ei.';
    const alege = (k) => {
      if (castigat) return;
      aleasa = aleasa === k ? null : k;
      butoane.forEach((b, j) => { b.classList.toggle('ales', j === aleasa); b.setAttribute('aria-pressed', j === aleasa ? 'true' : 'false'); });
      spune(aleasa === null ? '' : `${cu(q.obiecte[k])}: în care coș?`);
    };
    const incearca = (k, c) => {
      if (castigat || k === null || butoane[k].disabled) return;
      const o = q.obiecte[k];
      aleasa = null;
      butoane[k].classList.remove('ales');
      butoane[k].setAttribute('aria-pressed', 'false');
      if (o.cos === c) {
        pune(o, k);
        if (!ramase) reusit(BRAVO);
        else spune(`Da! ${cu(o)}: ${q.cosuri[c].nume}.`, true);
      } else {
        const b = butoane[k];
        b.classList.remove('nu'); void b.offsetWidth; b.classList.add('nu');
        spune(`Mai încercăm! ${cu(o)} nu e „${q.cosuri[c].nume}”.`);
      }
    };
    const cosuri = q.cosuri.map((c, k) => h('button', { class: 'jg-cos', type: 'button', 'data-tinta': String(k), 'aria-label': `Coșul: ${c.nume}`, onclick: () => (aleasa === null ? spune('Atingeți întâi o imagine de jos, apoi coșul ei.') : incearca(aleasa, k)) },
      h('span', { class: 'jg-cos-cap' }, ico(c.emoji, 'jg-cos-emoji', c.nume), h('span', {}, c.nume)), continut[k]));
    q.obiecte.forEach((o, k) => {
      const b = h('button', { class: 'ac-varianta jg-obiect', type: 'button', 'aria-pressed': 'false' }, ico(o.emoji, 'ac-emoji', o.nume), h('span', {}, o.nume));
      tragere(b, () => alege(k), (tinta) => incearca(k, Number(tinta.dataset.tinta)));
      butoane.push(b);
    });
    const tot = (cuStea) => {
      if (castigat) return;
      q.obiecte.forEach((o, k) => { if (!butoane[k].disabled) pune(o, k); });
      if (cuStea) reusit(BRAVO);
      else { spune('Așa se sortează. Spunem împreună ce e în fiecare coș!'); arataUrm(); }
    };
    scena.replaceChildren(
      sus([
        h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => tot(true) }, '✓ Au răspuns bine'),
        h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => tot(false) }, '👁 Arată răspunsul'),
      ], h('p', { class: 'ac-mic-text' }, 'Atingeți o imagine, apoi coșul ei (sau trageți imaginea în coș).')),
      h('div', { class: `jg-cosuri cate-${q.cosuri.length}` }, ...cosuri),
      raspuns,
      h('div', { class: `ac-variante jg-obiecte cate-${q.obiecte.length}` }, ...butoane));
  }

  // 🃏 Memorie: cărțile stau cu fața în jos; grupa (sau echipele, pe rând) întoarce câte două și caută perechile
  // (felul perechilor: „la fel”, „imagine + umbră” sau „mamă + pui”, SARCINI r. 299; se ține minte pe dispozitiv)
  function memorie(fel = st.memorie) {
    clearTimeout(ceas);
    runda = 'memorie'; inJoc = true;
    st.memorie = FELURI_MEMORIE[fel] ? fel : 'la-fel';
    localStorage.setItem('je:joc-grupa-memorie', st.memorie);
    const { perechi, carti, fete } = pregatesteMemorie(noi.memorie, st.nivel, st.memorie);
    const ceArata = (k) => { // ce e pe fața cărții k: imaginea, umbra ei sau puiul
      const p = perechi[carti[k]];
      if (st.memorie === 'pui' && fete[k]) return { ...p.pui, cls: p.pui.emoji === p.emoji ? 'jg-pui' : '' };
      if (st.memorie === 'umbra' && fete[k]) return { ...p, cls: 'jg-umbra', ascuns: true };
      return { ...p, cls: '' };
    };
    stele = [0, 0]; acum = 0; castigat = false;
    let deschise = [];
    let gasite = 0;
    let blocat = false;
    const raspuns = h('p', { class: 'ac-raspuns', role: 'status' });
    const rand = h('div', { class: 'jg-rand-loc' });
    const puncte = () => progres.replaceChildren(...perechi.map((_, k) => h('span', { class: `ac-punct${k < gasite ? ' gata' : ''}` })));
    const randNou = () => { rand.replaceChildren(...[randul('Întorc')].filter(Boolean)); arataScor(); };
    const fata = (b, sus) => {
      const p = ceArata(Number(b.dataset.i));
      const gasita = b.classList.contains('gasita');
      b.classList.toggle('intoarsa', sus);
      b.className = b.className.replace(/ ?jg-(pui|umbra)\b/g, '') + (sus && p.cls ? ` ${p.cls}` : '');
      const nume = p.ascuns && !gasita ? 'umbra' : p.nume;
      b.replaceChildren(...(sus ? [ico(p.emoji, 'ac-emoji', nume), h('span', {}, nume)] : [h('span', { class: 'jg-mem-spate', 'aria-hidden': 'true' }, '❓')]));
      b.setAttribute('aria-label', sus ? nume : `Cartea ${Number(b.dataset.i) + 1}, cu fața în jos`);
    };
    const intoarceInapoi = () => {
      clearTimeout(ceas);
      for (const b of deschise) fata(b, false);
      deschise = []; blocat = false;
      raspuns.textContent = '';
      if (st.mod === 'echipe') acum = 1 - acum;
      randNou();
    };
    const atinge = (b) => {
      if (blocat) { intoarceInapoi(); return; } // o atingere grăbește întoarcerea
      if (b.classList.contains('intoarsa')) return;
      fata(b, true);
      deschise.push(b);
      if (deschise.length < 2) { raspuns.textContent = 'Unde e perechea?'; raspuns.className = 'ac-raspuns'; return; }
      const [a, c] = deschise;
      const p = perechi[Number(a.dataset.p)];
      if (a.dataset.p === c.dataset.p) {
        a.classList.add('gasita'); c.classList.add('gasita');
        fata(a, true); fata(c, true); // umbra își arată numele
        a.disabled = true; c.disabled = true;
        gasite += 1; stele[echipa()] += 1; deschise = [];
        puncte();
        raspuns.textContent = st.memorie === 'pui' ? `Pereche! ${cu(p)} și ${p.pui.nume}` : `Pereche! ${cu(p)}`; raspuns.className = 'ac-raspuns bine';
        if (gasite === perechi.length) { arataScor(); ceas = setTimeout(() => { inJoc = false; arataScor(); final(); }, 1400); return; }
        if (st.mod === 'echipe') acum = 1 - acum;
        randNou();
      } else {
        blocat = true;
        raspuns.textContent = 'Nu sunt la fel. Țineți minte unde sunt!'; raspuns.className = 'ac-raspuns';
        ceas = setTimeout(intoarceInapoi, 1800);
      }
    };
    const grila = h('div', { class: `jg-memorie carti-${carti.length}` }, ...carti.map((p, k) => {
      const b = h('button', { class: 'jg-mem', type: 'button', 'data-p': String(p), 'data-i': String(k), onclick: () => atinge(b) });
      fata(b, false);
      return b;
    }));
    scena.classList.add('joc');
    scena.replaceChildren(
      h('div', { class: 'ac-intrebare' },
        h('p', { class: 'jg-eticheta' }, `🃏 Memorie · ${emoji} ${titlu}`),
        rand,
        h('p', { class: 'ac-mare jg-mem-titlu' }, { 'la-fel': 'Întoarceți două cărți. Sunt la fel?', umbra: 'Întoarceți două cărți. E imaginea și umbra ei?', pui: 'Întoarceți două cărți. Sunt mama și puiul ei?' }[st.memorie]),
        h('div', { class: 'jg-alegeri jg-mem-fel', role: 'group', 'aria-label': 'Cum sunt perechile' }, ...Object.entries(FELURI_MEMORIE).map(([k, v]) =>
          h('button', { type: 'button', class: `jg-chip${st.memorie === k ? ' activ' : ''}`, 'aria-pressed': st.memorie === k ? 'true' : 'false', onclick: () => memorie(k) }, v))),
        h('div', { class: 'jg-educatoare' },
          h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => memorie() }, '🔁 De la capăt'),
          h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => start(false) }, '🎲 Jocul zilei'))),
      raspuns,
      grila);
    puncte();
    randNou();
  }

  function final() {
    clearTimeout(ceas);
    scena.classList.remove('joc');
    const text = st.mod === 'echipe'
      ? `${ECHIPE[0].emoji} ${ECHIPE[0].nume}: ${stele[0]} ⭐ · ${ECHIPE[1].emoji} ${ECHIPE[1].nume}: ${stele[1]} ⭐`
      : `Grupa a strâns ${stele[0]} ${stele[0] === 1 ? 'stea' : 'stele'} ⭐`;
    const mem = runda === 'memorie';
    const pov = runda === 'poveste';
    const unFel = runda === 'v3' || runda === 'cinci'; // runda dintr-un singur fel de joc v3 (sau „Ordonează cu 5”)
    scena.replaceChildren(h('div', { class: 'ac-cadru' },
      ico(mem ? '🃏' : '🎉', 'ac-emoji-mare'),
      h('p', { class: 'ac-mare' }, `${mem ? 'Toate perechile! ' : ''}${st.mod === 'echipe' ? 'Bravo, amândouă echipele!' : 'Bravo, grupa!'}`),
      h('p', { class: 'ac-cuvant' }, text),
      h('p', { class: 'ac-mic-text' }, 'Aplaudăm toți împreună! 👏'),
      h('div', { class: 'jg-educatoare' },
        h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => (mem ? memorie() : pov ? povestea(povesteAleasa) : runda === 'cinci' ? ordoneaza5() : unFel ? startV3(felV3) : start(true)) }, '🔁 Încă o dată'),
        pov && povesti.length > 1 ? h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: alegePovestea }, '📖 Altă poveste') : null,
        pov || unFel ? h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => start(false) }, '🎲 Jocul zilei') : null,
        !mem && !pov && !unFel && noi?.memorie ? h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => memorie() }, '🃏 Memorie') : null,
        !mem && !pov && povesti.length ? h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: alegePovestea }, '📖 Povestea zilei') : null,
        mem ? h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => start(false) }, '🎲 Jocul zilei') : null,
        !mem && !pov && !unFel && ziua < zile.length ? h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => { ziua += 1; alegZi.value = String(ziua); start(true); } }, `${ZILE[ziua] || 'Ziua următoare'} →`) : null,
        h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => gata() }, '✕ Închide'))));
  }

  document.addEventListener('keydown', taste);
  document.body.classList.add('ac-deschis');
  document.body.append(ecran);
  const deschisa = poveste && povesti.find((p) => p.id === poveste);
  if (deschisa) povestea(deschisa);
  else start();
}
