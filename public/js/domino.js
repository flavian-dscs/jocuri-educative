// 🎓 Școala jocurilor lui Kooli: 🁫 Domino. Kooli îl învață pe copil să joace (lecțiile „Cum se joacă?”, pas cu pas,
// cu mici sarcini, ca la Școala de șah), apoi joacă împreună pe 3 niveluri, sau copilul joacă cu familia pe același
// telefon. Regulile, amestecul și mutările personajelor sunt în domino-reguli.mjs (aceleași pe server, care rejoacă
// partida din mutările copilului și dă bănuții). Piesele sunt desenate în SVG (fără imagini).
import { h } from './ui.js';
import { intreaba } from './dialog-familie.js';
import { imgEmotie, arataEmotie } from './emotii.js';
import * as D from './domino-reguli.mjs';

let U = null; // uneltele din familie.js (+ inapoi: întoarcerea în Școala jocurilor)
const PERS = { Kooli: null, Bipo: 'bipo', Sclipi: 'sclipi' }; // Kooli: băiat sau fată, după copil
const rc = (el, ...x) => el.replaceChildren(...x.filter((y) => y != null && y !== false));
const pauza = (ms) => new Promise((r) => setTimeout(r, ms));
const greseala = (c, e, inapoi) => U.pagina(U.card(U.eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: inapoi || (() => U.inapoi()) }, '← Înapoi'))));
const bara = (titlu, inapoi, ...dreapta) => h('div', { class: 'f-bara sj-bara' },
  h('button', { class: 'f-btn alb mic', onclick: inapoi, 'aria-label': 'Înapoi' }, '←'),
  h('div', { class: 'nume' }, titlu),
  h('div', { class: 'dreapta' }, ...dreapta));
const bani = (n) => h('span', { class: 'f-pill sj-bani' }, `💰 ${n}`);
const buline = (n) => (n === 1 ? 'o bulină' : `${n} buline`);
const deLa = (n) => (n % 100 >= 20 || (n >= 100 && n % 100 === 0) ? 'de ' : ''); // „20 de puncte”, „7 puncte”
const puncteTxt = (n) => (n === 1 ? 'un punct' : `${n} ${deLa(n)}puncte`);

/** Personajul care vorbește, cu emoția lui animată și (dacă se poate) 🔊 ca să-l asculte. */
function vorbitor(nume, titlu, text) {
  const img = imgEmotie(nume, 'salut', 60, { apoi: 3000 });
  const bula = h('div', { class: 'sj-bula' }, text);
  const asculta = U.spune ? h('button', { class: 'sj-asculta', type: 'button', 'aria-label': 'Ascultă', title: 'Ascultă', onclick: () => U.spune(bula.textContent) }, '🔊') : null;
  const el = h('div', { class: 'sj-vorbitor' }, h('div', { class: 'sj-vorbitor-img' }, img), h('div', { class: 'sj-vorbitor-txt' }, h('b', {}, titlu), bula), asculta);
  el.spune = (t, stare = null) => {
    bula.textContent = t;
    bula.classList.remove('nou');
    void bula.offsetWidth;
    bula.classList.add('nou');
    if (stare) arataEmotie(img, nume, stare, { apoi: 2200 });
  };
  return el;
}

// ---------------------------------------------------------------- 🁫 piesa, desenată în SVG
const PUNCTE = { 0: [], 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [0, 1], [0, 2], [2, 0], [2, 1], [2, 2]] };
const CULOARE = { 1: '#2563eb', 2: '#16a34a', 3: '#dc2626', 4: '#7c3aed', 5: '#ea580c', 6: '#0e7490' };
/** Markup-ul SVG al unei piese. vertical: dubla stă în picioare; colorat: fiecare număr are culoarea lui (la grădiniță);
 *  lumina: jumătățile luminate (0 = prima, 1 = a doua); spate: piesa întoarsă. */
export function piesaSvg(a, b, { vertical = false, colorat = false, lumina = [], spate = false } = {}) {
  const [W, H] = vertical ? [100, 200] : [200, 100];
  if (spate) return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><rect x="3" y="3" width="${W - 6}" height="${H - 6}" rx="14" fill="#7c3aed" stroke="#4c1d95" stroke-width="5"/><rect x="16" y="16" width="${W - 32}" height="${H - 32}" rx="8" fill="none" stroke="#c4b5fd" stroke-width="4" stroke-dasharray="10 8"/></svg>`;
  const jum = (n, ox, oy, k) => {
    const fond = lumina.includes(k) ? `<rect x="${ox + 8}" y="${oy + 8}" width="84" height="84" rx="12" fill="#fde68a"/>` : '';
    const cul = colorat ? CULOARE[n] : '#1f2937';
    return fond + PUNCTE[n].map(([x, y]) => (vertical ? [x, y] : [y, x])).map(([x, y]) => `<circle cx="${ox + 25 + x * 25}" cy="${oy + 25 + y * 25}" r="9.5" fill="${cul}"/>`).join('');
  };
  const linie = vertical ? `<line x1="14" y1="100" x2="86" y2="100" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>` : `<line x1="100" y1="14" x2="100" y2="86" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><rect x="3" y="3" width="${W - 6}" height="${H - 6}" rx="14" fill="#fffdf5" stroke="#334155" stroke-width="5"/>${linie}${jum(a, 0, 0, 0)}${jum(b, vertical ? 0 : 100, vertical ? 100 : 0, 1)}</svg>`;
}
/** O piesă ca element: în mână (în picioare), pe masă (culcată; dublele în picioare) sau întoarsă. */
function piesaEl(p, { masa = false, mic = false, spate = false, buna = false, aleasa = false, lumina = [], colorat = false, onclick = null, cls = '', ab = null } = {}) {
  const [a, b] = ab || (p ? D.valori(p) : [0, 0]);
  const vertical = !masa || a === b;
  const clase = `dm-piesa${vertical ? ' v' : ' o'}${masa ? ' masa' : ''}${mic ? ' mic' : ''}${spate ? ' spate' : ''}${buna ? ' buna' : ''}${aleasa ? ' aleasa' : ''} ${cls}`;
  const props = { class: clase, html: piesaSvg(a, b, { vertical, colorat, lumina, spate }) };
  if (onclick) return h('button', { ...props, type: 'button', onclick, 'aria-label': spate ? 'piesă întoarsă' : `piesa ${D.numePiesa(p || `${Math.min(a, b)}-${Math.max(a, b)}`)}` });
  return h('span', props);
}
const rand = (...x) => h('div', { class: 'dm-rand' }, ...x);

// ---------------------------------------------------------------- 🏠 ecranul dominoului
/** Deschide dominoul. st = starea Școlii jocurilor (de la server). */
export function dominoEcran(c, st, unelte) {
  U = unelte;
  PERS.Kooli = U.personajKooli(c);
  const x = st.jocuri.find((j) => j.id === 'domino');
  if (!x.reguli) return lectii(c, st, true);
  meniu(c, st);
}

export const INSIGNE = [null, { ic: '🎓', nume: 'Învățăcel' }, { ic: '🥈', nume: 'Jucător' }, { ic: '🥇', nume: 'Maestru' }];
const URMATOAREA = ['Parcurge lecțiile și joacă o partidă: primești insigna 🎓 Învățăcel.', 'Câștigă o partidă „Ca la școală”: primești insigna 🥈 Jucător.', 'Câștigă o partidă cu „Kooli isteț”: primești insigna 🥇 Maestru.', 'Ai toate insignele de domino! Ești un adevărat maestru. 🥇'];

function meniu(c, st, mesaj = null) {
  const x = st.jocuri.find((j) => j.id === 'domino');
  const kooli = vorbitor(PERS.Kooli, 'Kooli', mesaj || (x.jucate || x.familie ? `Hai la o partidă de domino, ${c.first_name}! Cu cine jucăm?` : `Acum știi regulile, ${c.first_name}! Jucăm o partidă împreună?`));
  const ins = INSIGNE[x.insigna];
  const pas = (ic, b, s, cls, onclick) => h('button', { class: `sj-pas ${cls}`, type: 'button', onclick }, h('span', { class: 'ic' }, ic), h('span', { class: 'txt' }, h('b', {}, b), h('small', {}, s)));
  const ramase = Math.max(0, st.pe_zi - st.platite_azi);
  U.pagina(
    bara('🁫 Domino', () => U.inapoi(), bani(st.coins)),
    kooli,
    h('div', { class: 'sj-pasi' },
      pas('📜', 'Cum se joacă?', 'Kooli îți arată regulile, pas cu pas', x.reguli ? 'facut' : '', () => lectii(c, st, false)),
      pas(imgEmotie(PERS.Kooli, 'fericit', 40), 'Joc cu Kooli', x.jucate ? `Ai jucat ${x.jucate} ${x.jucate === 1 ? 'partidă' : 'partide'} · ai câștigat ${x.castigate}` : '3 niveluri: grădiniță, școală, isteț', 'kooli', () => (st.ramas === 0 ? U.gataPeAzi(c) : optiuni(c, st, 'kooli'))),
      pas('👨‍👩‍👧', 'Joc cu familia', x.familie ? `Ați jucat ${x.familie} ${x.familie === 1 ? 'partidă' : 'partide'} în familie` : 'Pe același telefon, pe rând', 'familie', () => (st.ramas === 0 ? U.gataPeAzi(c) : optiuni(c, st, 'familie')))),
    U.card(
      h('h3', { class: 'sj-h' }, ins ? `${ins.ic} Insigna ta: ${ins.nume} la domino` : '🎖️ Insigna de domino'),
      h('div', { class: 'sj-insigne' }, ...INSIGNE.slice(1).map((i, k) => h('span', { class: `sj-insigna${x.insigna > k ? ' are' : ''}` }, h('b', {}, i.ic), h('small', {}, i.nume)))),
      h('p', { class: 'sj-mic' }, URMATOAREA[x.insigna]),
      h('p', { class: 'sj-mic' }, `💰 Cu Kooli primești bănuți când câștigi și când numeri bine bulinele. Azi mai poți primi bănuți la ${ramase} ${ramase === 1 ? 'partidă' : 'partide'}.`)),
  );
}

// ---------------------------------------------------------------- 📜 „Cum se joacă?”: lecțiile, pas cu pas
// Un pas: t (ce spune Kooli), piese (rânduri de piese de arătat; null = întoarsă), linie (un șir pe masă: [[a,b]…]),
// nota (sub masă), sarcina: { q, variante: [piesă sau număr], bun, lumina? } (copilul răspunde ca să treacă mai departe)
const LECTII = [
  { t: 'Aceasta e o piesă de domino. Are două jumătăți. Pe fiecare jumătate sunt buline: de la 0 (jumătatea goală) până la 6.', piese: [['2-5', '0-3', '1-6']], nota: 'două jumătăți, fiecare cu bulinele ei' },
  { t: 'Piesele care au la fel de multe buline pe ambele jumătăți se numesc duble.', piese: [['0-0', '3-3', '6-6']], sarcina: { q: 'Atinge dubla!', variante: ['2-4', '4-4', '1-5'], bun: '4-4' } },
  { t: 'Setul întreg are 28 de piese: toate perechile, de la 0–0 până la 6–6. La nivelul „Ca la grădiniță” jucăm cu piesele până la 4–4: sunt 15.', set: true },
  { t: 'Întoarcem piesele cu fața în jos și le amestecăm. În doi, fiecare ia 7 piese (în trei sau patru, câte 5). Restul rămân deoparte: aceea e grămada.', piese: [[null, null, null, null, null, null, null]], nota: 'grămada: piesele întoarse' },
  { t: 'Începe cine are dubla cea mai mare. O pune la mijloc, pe masă.', linie: [[6, 6]], nota: 'dubla de 6 începe' },
  { t: 'Pe rând, pui o piesă lângă un capăt al șirului. Jumătatea care se lipește trebuie să aibă tot atâtea buline cât capătul.', linie: [[3, 6], [6, 6], [6, 2]], nota: 'capetele șirului: 3 și 2', sarcina: { q: 'Capetele sunt 3 și 2. Care piesă se potrivește?', variante: ['4-5', '2-4', '1-6'], bun: '2-4' } },
  { t: 'Ca să știi dacă se potrivește, numără bulinele! Hai să numărăm împreună.', sarcina: { q: 'Câte buline are jumătatea luminată?', piesa: '1-5', lumina: [1], variante: [4, 5, 6], bun: 5 } },
  { t: 'Dacă n-ai nicio piesă care se potrivește, iei din grămadă câte o piesă, până găsești una bună. Dacă grămada s-a terminat, spui „Trec” și joacă următorul.', piese: [[null, null, null]], nota: '„Iau din grămadă” sau „Trec”' },
  { t: 'Câștigă cine rămâne primul fără piese! Dacă nimeni nu mai poate pune, jocul e blocat: atunci câștigă cine are cele mai puține buline în mână.', nota: 'primul fără piese câștigă 🏆' },
  { t: 'La școală numărăm și punctele: câștigătorul primește toate bulinele rămase în mâinile celorlalți.', piese: [['2-3', '4-5']], sarcina: { q: 'Kooli a rămas cu aceste piese. Câte puncte primești?', variante: [12, 14, 15], bun: 14 } },
  { t: 'Bravo! Acum știi să joci domino. La joc, piesele bune se luminează ca să te ajut. Hai să jucăm!', linie: [[1, 4], [4, 4], [4, 0]], nota: '🎓' },
];

function lectii(c, st, apoiJoaca) {
  let i = 0;
  const kooli = vorbitor(PERS.Kooli, 'Kooli', '');
  const masa = h('div', { class: 'dm-lectie-masa' });
  const nota = h('p', { class: 'dm-lectie-nota' });
  const sarcina = h('div', { class: 'dm-sarcina' });
  const puncte = h('div', { class: 'sj-puncte' });
  const inapoi = h('button', { class: 'f-btn alb', onclick: () => arata(i - 1) }, '← Înapoi');
  const inainte = h('button', { class: 'f-btn verde', onclick: () => (i < LECTII.length - 1 ? arata(i + 1) : gata()) }, 'Mai departe →');
  const arata = (k) => {
    i = Math.max(0, Math.min(LECTII.length - 1, k));
    const p = LECTII[i];
    kooli.spune(p.t, i === LECTII.length - 1 ? 'bravo' : i % 2 ? 'curios' : null);
    const randuri = [];
    if (p.piese) randuri.push(...p.piese.map((r) => rand(...r.map((x) => piesaEl(x, { spate: !x, colorat: true })))));
    if (p.set) randuri.push(h('div', { class: 'dm-set' }, ...D.set(6).map((x) => piesaEl(x, { mic: true, colorat: true, cls: D.valori(x)[1] > 4 ? 'peste4' : '' }))));
    if (p.linie) randuri.push(h('div', { class: 'dm-linie' }, ...p.linie.map(([a, b], k2) => piesaEl(null, { ab: [a, b], masa: true, colorat: true, lumina: p.linie.length > 1 ? (k2 === 0 ? [0] : k2 === p.linie.length - 1 ? [1] : []) : [] }))));
    rc(masa, ...randuri);
    masa.style.display = randuri.length ? '' : 'none';
    nota.textContent = p.nota || '';
    nota.style.display = p.nota ? '' : 'none';
    rc(puncte, ...LECTII.map((_, k2) => h('span', { class: k2 === i ? 'activ' : k2 < i ? 'trecut' : '' })));
    inapoi.disabled = i === 0;
    inainte.textContent = i === LECTII.length - 1 ? (apoiJoaca ? '✅ Am înțeles! Hai să jucăm' : '✅ Am înțeles') : 'Mai departe →';
    // sarcina pasului: treci mai departe doar după răspunsul bun (fără grabă și fără pedeapsă)
    inainte.disabled = !!p.sarcina;
    if (!p.sarcina) return rc(sarcina);
    const s = p.sarcina;
    const raspuns = (v, btn) => {
      if (v === s.bun) {
        btn.classList.add('bine');
        sarcina.querySelectorAll('button').forEach((b) => (b.disabled = true));
        kooli.spune(typeof s.bun === 'number' ? `Corect: ${s.bun}! Bravo!` : 'Corect! Asta e. Bravo!', 'bravo');
        inainte.disabled = false;
      } else {
        btn.classList.add('rau');
        btn.disabled = true;
        kooli.spune(typeof s.bun === 'number' ? 'Hmm, mai numără o dată, cu degetul, bulină cu bulină.' : 'Nu chiar. Uită-te la buline și mai încearcă!', 'ganditor');
      }
    };
    rc(sarcina, h('p', { class: 'dm-q' }, s.q),
      s.piesa ? rand(piesaEl(s.piesa, { colorat: true, lumina: s.lumina, cls: 'mare' })) : null,
      h('div', { class: 'dm-variante' }, ...s.variante.map((v) => {
        const b = typeof v === 'number' ? h('button', { class: 'f-btn dm-nr', type: 'button' }, String(v)) : piesaEl(v, { colorat: true, onclick: () => {} });
        b.onclick = () => raspuns(v, b);
        return b;
      })));
  };
  const gata = async () => {
    inainte.disabled = true;
    try {
      Object.assign(st, await U.api(`/copii/${c.id}/scoala-jocuri/reguli`, { joc: 'domino' }));
    } catch { /* lecțiile s-au văzut oricum */ }
    if (apoiJoaca) optiuni(c, st, 'kooli');
    else meniu(c, st, 'Gata, acum știi regulile dominoului! 🁫');
  };
  const cartea = U.card(masa, nota, sarcina, puncte, h('div', { class: 'f-rand-btn' }, inapoi, inainte));
  cartea.classList.add('dm-lectie');
  U.pagina(bara('📜 Domino: cum se joacă?', () => (st.jocuri.find((j) => j.id === 'domino').reguli ? meniu(c, st) : U.inapoi())), kooli, cartea);
  arata(0);
}

// ---------------------------------------------------------------- ⚙️ înainte de partidă
const PARTENERI = ['Mama', 'Tata', 'Fratele', 'Sora', 'Bunica', 'Bunicul', 'Un prieten'];
function optiuni(c, st, cu) {
  let jucatori = 2;
  let partener = (() => {
    try {
      return localStorage.getItem(`dm-partener-${c.id}`) || 'Mama';
    } catch {
      return 'Mama';
    }
  })();
  const cine = h('div', {});
  const arataCine = () => {
    if (cu === 'familie') {
      return rc(cine, h('h3', { class: 'sj-h' }, 'Cu cine joci?'), h('div', { class: 'dm-parteneri' }, ...PARTENERI.map((n) => h('button', { class: `sj-nr${n === partener ? ' ales' : ''}`, type: 'button', onclick: () => ((partener = n), arataCine()) }, n))));
    }
    rc(cine, h('h3', { class: 'sj-h' }, 'Câți jucăm?'), h('div', { class: 'sj-cine' }, ...[2, 3, 4].map((n) => h('button', { class: `sj-nr${n === jucatori ? ' ales' : ''}`, type: 'button', onclick: () => ((jucatori = n), arataCine()) },
      h('b', {}, String(n)), h('small', {}, ['Tu', ...D.JUCATORI.slice(0, n - 1)].join(', '))))), h('p', { class: 'sj-mic' }, 'La „Ca la grădiniță” jucăm în doi: tu și Kooli.'));
  };
  arataCine();
  const nivel = (id) => {
    const N = D.NIVELURI[id];
    const rec = id === st.nivel;
    return h('button', { class: `sj-optiune${rec ? ' recomandat' : ''}`, type: 'button', onclick: () => {
      try {
        if (cu === 'familie') localStorage.setItem(`dm-partener-${c.id}`, partener);
      } catch { /* fără stocare */ }
      porneste(c, st, { nivel: id, jucatori: cu === 'familie' || id === 'gradinita' ? 2 : jucatori, cu }, partener);
    } },
    h('span', { class: 'ic' }, N.icon),
    h('span', {}, h('b', {}, N.nume), h('small', {}, `${N.max < 6 ? 'Piesele până la 4–4, cu bulinele colorate' : 'Toate cele 28 de piese'}${N.ajutor ? ', piesele bune se luminează' : ', fără ajutor'} · pentru ${N.pentru}${rec ? ' · potrivit pentru tine ⭐' : ''}`)));
  };
  U.pagina(bara(cu === 'familie' ? '👨‍👩‍👧 Domino cu familia' : '🁫 Domino cu Kooli', () => meniu(c, st)),
    U.card(cine, h('h3', { class: 'sj-h' }, 'Alege nivelul'), h('div', { class: 'sj-optiuni' }, ...Object.keys(D.NIVELURI).map(nivel)),
      cu === 'familie' ? h('p', { class: 'sj-mic' }, 'Jucați pe același telefon. Când vine rândul celuilalt, îi dai telefonul, iar piesele tale se ascund.') : null,
      h('p', { class: 'sj-mic' }, h('button', { class: 'sj-link', type: 'button', onclick: () => lectii(c, st, false) }, '📜 Vreau să revăd regulile'))));
}

async function porneste(c, st, opt, partener) {
  if (st.ramas === 0) return U.gataPeAzi(c);
  let p;
  try {
    p = await U.api(`/copii/${c.id}/scoala-jocuri/start`, { joc: 'domino', ...opt });
  } catch (e) {
    return meniu(c, st, e.message);
  }
  joaca(c, st, p, partener);
}

/** Trimite partida la server și arată rezultatul. */
async function termina(c, st, p, mutari, extra = {}) {
  p.ceas?.opreste();
  const inainte = st.jocuri.find((j) => j.id === 'domino').insigna;
  let r;
  try {
    r = await U.api(`/copii/${c.id}/scoala-jocuri/gata`, { id: p.id, mutari, ...extra });
  } catch (e) {
    return greseala(c, e, () => meniu(c, st));
  }
  const { rezultat, ...nou } = r;
  Object.assign(st, nou);
  if (extra.renunt) return meniu(c, st, 'Am strâns piesele. Jucăm altă dată! 🁫');
  rezultatEcran(c, st, p, rezultat, extra, inainte);
}

// ---------------------------------------------------------------- 🁫 partida
function joaca(c, st, p, partener) {
  const s = D.dominoNou(p.seed, p.opt);
  const N = D.NIVELURI[s.nivel];
  const familie = s.cu === 'familie';
  const nume = familie ? [c.first_name, partener] : ['Tu', ...D.JUCATORI.slice(0, s.n - 1)];
  const mutari = [];
  let ocupat = false;
  let aleasa = null; // piesa aleasă, când se potrivește la ambele capete
  let ascuns = familie; // cu familia: piesele se arată doar după „Arată-mi piesele”
  const ceas = (p.ceas = U.cronometruJoc(c, st.ramas, () => (st.ramas = 0)));
  const kooli = vorbitor(PERS.Kooli, familie ? 'Kooli, arbitrul' : 'Kooli', '');
  const adversari = h('div', { class: 'dm-adversari' });
  const info = h('div', { class: 'dm-info' });
  const linie = h('div', { class: 'dm-linie joc' });
  const mana = h('div', { class: 'dm-mana' });
  const actiuni = h('div', { class: 'dm-actiuni' });
  const modal = h('div', { class: 'dm-modal', style: { display: 'none' } });
  const deschide = (...x) => ((modal.style.display = ''), rc(modal, h('div', { class: 'dm-modal-card' }, ...x)));
  const inchide = () => (modal.style.display = 'none');
  const om = (i) => familie || i === 0; // jucătorul e un om (copilul sau, cu familia, oricare)
  const cineE = (i) => (familie ? nume[i] : i === 0 ? 'Tu' : nume[i]);

  const descrie = (u) => {
    const eu = !familie && u.i === 0;
    const cine = cineE(u.i);
    if (u.t === 'pune') return `${cine} ${eu ? 'ai pus' : 'a pus'} piesa ${D.numePiesa(u.p)}${u.capat != null ? ` lângă capătul cu ${buline(u.capat)}` : ' la mijloc'}.`;
    if (u.t === 'trage') return `${cine} ${eu ? 'ai luat' : 'a luat'} o piesă din grămadă.`;
    return `${cine} ${eu ? 'n-ai ce pune și treci' : 'n-are ce pune și trece'}.`;
  };
  const sfat = () => {
    const eu = familie ? `${nume[s.rand]}, e rândul tău` : 'E rândul tău';
    if (!s.capete) return `${eu}! Ai dubla cea mai mare: pune piesa ${D.numePiesa(s.prima)} la mijloc.`;
    const [L, R] = s.capete;
    if (D.poatePune(s)) return `${eu}! Capetele sunt ${L} și ${R}. Caută o piesă cu ${L === R ? buline(L) : `${buline(L)} sau cu ${buline(R)}`}.`;
    return D.faraPiesa(s) === 'trage' ? `${eu}. N-ai nicio piesă cu ${L === R ? buline(L) : `${L} sau ${R}`}: ia din grămadă.` : `${eu}. N-ai ce pune și grămada s-a terminat: treci.`;
  };

  const deseneaza = () => {
    const randul = !s.gata && !ocupat && om(s.rand);
    const eu = familie ? s.rand : 0;
    // ceilalți jucători (cu familia: celălalt), cu piesele întoarse
    rc(adversari, ...nume.map((n, k) => (k === eu && (randul || !familie) ? null : h('div', { class: `dm-adversar${s.rand === k && !s.gata ? ' rand' : ''}` },
      familie ? h('span', { class: 'dm-om' }, k === 0 ? '🧒' : '🧑') : imgEmotie(PERS[n], 'salut', 40), h('b', {}, n),
      h('div', { class: 'dm-evantai' }, ...s.maini[k].slice(0, 9).map(() => piesaEl(null, { spate: true, mic: true }))),
      h('small', {}, `${s.maini[k].length} ${s.maini[k].length === 1 ? 'piesă' : 'piese'}`)))));
    rc(info, h('span', { class: 'dm-gramada' }, piesaEl(null, { spate: true, mic: true }), ` grămada: ${s.gramada.length}`),
      s.capete ? h('span', {}, `capetele: ${s.capete[0]} și ${s.capete[1]}`) : h('span', {}, 'masa e goală'));
    // șirul de pe masă, cu capetele luminate; locurile unde se poate pune piesa aleasă
    const loc = (la) => (aleasa && D.unde(s, aleasa).includes(la) ? h('button', { class: 'dm-loc', type: 'button', 'aria-label': la === 'st' ? 'Pune la stânga' : 'Pune la dreapta', onclick: () => pune(aleasa, la) }, la === 'st' ? '⬅️ aici' : 'aici ➡️') : null);
    const n = s.linie.length;
    rc(linie, loc('st'), ...s.linie.map((x, k) => piesaEl(null, { ab: [x.a, x.b], masa: true, colorat: N.max < 6, lumina: [...(k === 0 ? [0] : []), ...(k === n - 1 ? [1] : [])], cls: k === n - 1 && s.ultima?.t === 'pune' && s.ultima.la === 'dr' ? 'nou' : k === 0 && s.ultima?.t === 'pune' && s.ultima.la === 'st' ? 'nou' : '' })), loc('dr'),
      n ? null : h('small', { class: 'dm-gol' }, 'Aici se pun piesele'));
    // mâna jucătorului de la rând
    if (familie && (ascuns || !randul)) {
      rc(mana, s.gata ? null : h('div', { class: 'dm-perdea' }, h('b', {}, `🙈 E rândul lui ${nume[s.rand]}`), h('small', {}, `Dă-i telefonul lui ${nume[s.rand]}. Ceilalți nu se uită!`),
        randul ? h('button', { class: 'f-btn verde', type: 'button', onclick: () => ((ascuns = false), deseneaza(), kooli.spune(sfat())) }, `👀 Sunt ${nume[s.rand]}: arată-mi piesele`) : null));
      rc(actiuni);
      mana.classList.remove('randul');
      return;
    }
    const bune = randul ? new Set(D.legale(s).map((o) => o.p)) : new Set();
    rc(mana, ...s.maini[eu].map((x) => piesaEl(x, { colorat: N.max < 6, buna: N.ajutor && bune.has(x), aleasa: x === aleasa, onclick: randul ? () => atinge(x) : null })));
    mana.classList.toggle('randul', randul);
    rc(actiuni, ...(randul ? [
      !D.poatePune(s) && D.faraPiesa(s) === 'trage' ? h('button', { class: 'f-btn', type: 'button', onclick: () => muta({ t: 'trage' }) }, '🂠 Iau din grămadă') : null,
      !D.poatePune(s) && D.faraPiesa(s) === 'trec' ? h('button', { class: 'f-btn', type: 'button', onclick: () => muta({ t: 'trec' }) }, '✋ Trec') : null,
      aleasa ? h('button', { class: 'f-btn alb mic', type: 'button', onclick: () => ((aleasa = null), deseneaza()) }, 'Altă piesă') : null,
    ] : [h('small', { class: 'dm-asteapta' }, s.gata ? '' : `Acum joacă ${nume[s.rand]}…`)]));
  };

  const atinge = (x) => {
    const u = D.unde(s, x);
    if (!u.length) {
      aleasa = null;
      deseneaza();
      if (!s.capete) return kooli.spune(`Prima piesă e dubla cea mai mare: ${D.numePiesa(s.prima)}.`, 'ganditor');
      const [a, b] = D.valori(x);
      return kooli.spune(`Piesa ${a}–${b} nu se potrivește: capetele sunt ${s.capete[0]} și ${s.capete[1]}. Caută o jumătate cu ${s.capete[0] === s.capete[1] ? buline(s.capete[0]) : `${s.capete[0]} sau ${s.capete[1]}`}.`, 'ganditor');
    }
    if (u.length === 1) return pune(x, u[0]);
    aleasa = x;
    deseneaza();
    kooli.spune('Piesa ta se potrivește la ambele capete. Unde o pui? Atinge „⬅️ aici” sau „aici ➡️”.', 'curios');
  };
  // la grădiniță (cu Kooli): înainte să pună piesa, copilul numără bulinele jumătății care se lipește
  const pune = (x, la) => {
    aleasa = null;
    const capat = D.capatul(s, la);
    if (!(N.numara && !familie && capat != null)) return muta({ t: 'pune', p: x, la });
    const [a, b] = D.valori(x);
    const v = [...new Set([capat, capat + 1, capat > 0 ? capat - 1 : capat + 2])].sort((m, n) => m - n);
    deschide(h('h3', {}, 'Numără bulinele!'), h('p', { class: 'sj-mic' }, 'Câte buline are jumătatea luminată, cea care se lipește de șir?'),
      rand(piesaEl(x, { colorat: true, lumina: [a === capat ? 0 : 1], cls: 'mare' })),
      h('div', { class: 'dm-variante' }, ...v.map((r) => h('button', { class: 'f-btn dm-nr', type: 'button', onclick: () => {
        inchide();
        kooli.spune(r === capat ? `Corect, ${buline(capat)}! La fel ca la capăt, deci se potrivește.` : `Hmm, sunt ${buline(capat)}, la fel ca la capăt. Data viitoare numără bulină cu bulină!`, r === capat ? 'bravo' : 'ganditor');
        muta({ t: 'pune', p: x, la, r }, true);
      } }, String(r)))),
      h('button', { class: 'f-btn alb mic', type: 'button', onclick: () => (inchide(), deseneaza()) }, 'Altă piesă'));
  };

  const muta = async (m, tacut = false) => {
    if (ocupat) return;
    ocupat = true;
    const cine = s.rand;
    D.muta(s, m);
    mutari.push(m);
    if (!tacut) kooli.spune(descrie(s.ultima), m.t === 'pune' && !familie ? 'fericit' : null);
    if (familie && !s.gata && s.rand !== cine) ascuns = true; // urmează celălalt: piesele se ascund
    deseneaza();
    await pauza(m.t === 'trage' ? 350 : tacut ? 1300 : 650);
    while (!s.gata && !om(s.rand)) {
      deseneaza();
      await pauza(850);
      D.muta(s, D.ai(s));
      kooli.spune(descrie(s.ultima));
      deseneaza();
      await pauza(s.ultima.t === 'trage' ? 450 : 750);
    }
    ocupat = false;
    deseneaza();
    if (s.gata) return final();
    if (!(familie && ascuns)) setTimeout(() => !ocupat && om(s.rand) && !s.gata && kooli.spune(sfat()), m.t === 'trage' ? 100 : 500);
  };

  const final = async () => {
    const castig = s.castigator;
    const cineC = castig == null ? null : cineE(castig);
    kooli.spune(s.blocat ? `Nimeni nu mai poate pune: jocul e blocat! ${castig == null ? 'Aveți la fel de puține buline: egalitate.' : `${cineC} ${!familie && castig === 0 ? 'ai' : 'are'} cele mai puține buline și ${!familie && castig === 0 ? 'câștigi' : 'câștigă'}.`}`
      : `${cineC} ${!familie && castig === 0 ? 'ai scăpat' : 'a scăpat'} de toate piesele! 🎉`, castig === 0 ? 'bravo' : null);
    ascuns = false;
    deseneaza();
    await pauza(1500);
    // la școală (cu Kooli): copilul adună bulinele rămase la ceilalți
    if (N.aduna && !familie && castig != null) return aduna();
    termina(c, st, p, mutari, familie ? { nume } : {});
  };
  const aduna = () => {
    const P = s.puncte;
    const v = [...new Set([P, P + 1, P > 0 ? P - 1 : P + 2, P + 2])].slice(0, 3).sort((a, b) => a - b);
    const altii = s.maini.map((m, k) => ({ m, k })).filter((x) => x.k !== s.castigator && x.m.length);
    deschide(h('h3', {}, `Câte puncte ${s.castigator === 0 ? 'primești' : `primește ${nume[s.castigator]}`}?`),
      h('p', { class: 'sj-mic' }, 'Câștigătorul primește toate bulinele rămase la ceilalți. Adună-le!'),
      ...altii.map((x) => h('div', { class: 'dm-ramase' }, h('small', {}, x.k === 0 ? 'piesele tale' : `piesele lui ${nume[x.k]}`), rand(...x.m.map((y) => piesaEl(y, { mic: true }))))),
      h('div', { class: 'dm-variante' }, ...v.map((x) => h('button', { class: 'f-btn dm-nr', type: 'button', onclick: () => (inchide(), termina(c, st, p, mutari, { puncte: x })) }, String(x)))));
  };

  U.pagina(bara(familie ? '👨‍👩‍👧 Domino' : `🁫 Domino · ${N.icon} ${N.nume}`, async () => {
    if (await intreaba('Ieși din partidă? Partida nu se termină și nu primești bănuți.', { da: 'Da, ies', nu: 'Rămân' })) termina(c, st, p, mutari, { renunt: true });
  }, ceas.pill), kooli, h('div', { class: `dm-masa${N.max < 6 ? ' mica' : ''}` }, adversari, info, linie, mana, actiuni), modal);
  deseneaza();
  if (familie) kooli.spune(`${nume[s.rand]} are dubla cea mai mare și începe. Dă-i telefonul!`);
  else if (s.rand === 0) kooli.spune(sfat());
  else {
    kooli.spune(`${nume[s.rand]} are dubla cea mai mare și începe.`);
    ocupat = true;
    (async () => {
      await pauza(1200);
      // primul personaj pune; apoi joacă ceilalți până vine rândul copilului
      while (!s.gata && !om(s.rand)) {
        D.muta(s, D.ai(s));
        kooli.spune(descrie(s.ultima));
        deseneaza();
        await pauza(800);
      }
      ocupat = false;
      deseneaza();
      if (s.gata) return final();
      kooli.spune(sfat());
    })();
  }
}

function rezultatEcran(c, st, p, r, extra, insignaInainte) {
  const familie = p.opt.cu === 'familie';
  const x = st.jocuri.find((j) => j.id === 'domino');
  const nume = extra.nume || [];
  const titlu = familie ? (r.castigator == null ? '🤝 Egalitate!' : `🏆 A câștigat ${nume[r.castigator] || ''}!`)
    : { castig: '🏆 Ai câștigat!', pierdere: `🙂 De data asta a câștigat ${['Tu', ...D.JUCATORI][r.castigator] || 'Kooli'}`, egal: '🤝 Egalitate!' }[r.rezultat] || 'Gata!';
  const detalii = [];
  if (r.blocat) detalii.push('Jocul s-a blocat: a câștigat cine a avut cele mai puține buline în mână.');
  if (r.castigator != null) detalii.push(`${familie ? nume[r.castigator] : r.castigator === 0 ? 'Tu' : ['Tu', ...D.JUCATORI][r.castigator]} ${!familie && r.castigator === 0 ? 'primești' : 'primește'} ${puncteTxt(r.puncte)}: bulinele rămase la ceilalți.`);
  const N = D.NIVELURI[p.opt.nivel];
  if (!familie && N.numara && r.intrebari) detalii.push(`Ai numărat corect bulinele de ${r.corecte} din ${r.intrebari} ori.`);
  if (!familie && N.aduna && extra.puncte != null) detalii.push(Number(extra.puncte) === r.puncte ? `Ai adunat corect: ${puncteTxt(r.puncte)}! ✅` : `Ai spus ${extra.puncte}, dar erau ${puncteTxt(r.puncte)}. Data viitoare adună piesă cu piesă.`);
  const kooli = vorbitor(PERS.Kooli, 'Kooli', familie ? 'Ce partidă frumoasă în familie! Mai jucați una?' : r.rezultat === 'castig' ? 'Bravo! M-ai bătut cinstit. Mai jucăm una?' : r.rezultat === 'egal' ? 'Egalitate! Suntem la fel de buni. Mai jucăm una?' : 'Am avut noroc de data asta. Data viitoare poate câștigi tu!');
  const insNoua = x.insigna > insignaInainte ? INSIGNE[x.insigna] : null;
  U.pagina(
    bara('🁫 Domino', () => meniu(c, st), bani(st.coins)),
    kooli,
    U.card(h('h2', { class: 'sj-final' }, titlu), ...detalii.map((d) => h('p', { class: 'sj-detaliu' }, d)),
      insNoua ? h('p', { class: 'sj-insigna-noua' }, `🎖️ Insignă nouă: ${insNoua.ic} ${insNoua.nume} la domino!`) : null,
      r.bani ? h('p', { class: 'sj-castig' }, `+${r.bani} 💰 bănuți`) : !familie && st.platite_azi >= st.pe_zi ? h('p', { class: 'sj-mic' }, 'Bănuții din Școala jocurilor s-au terminat pe azi. Poți juca în continuare, de plăcere!') : null,
      h('div', { class: 'f-rand-btn' },
        h('button', { class: 'f-btn verde', type: 'button', onclick: () => (st.ramas === 0 ? U.gataPeAzi(c) : optiuni(c, st, p.opt.cu)) }, '🔁 Încă o partidă'),
        h('button', { class: 'f-btn alb', type: 'button', onclick: () => meniu(c, st) }, '🁫 Înapoi la domino'))),
  );
  if (r.rezultat === 'castig' || insNoua) U.confetti?.();
  setTimeout(() => kooli.spune(kooli.querySelector('.sj-bula').textContent, r.rezultat === 'castig' ? 'bravo' : 'fericit'), 300);
}
