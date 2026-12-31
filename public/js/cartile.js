// 🃏 Cărțile lui Kooli: Războiul cu socoteli, Macao, Șeptică și Patru culori, cu regulile explicate pas cu pas.
// Regulile, amestecul și mutările personajelor sunt în cartile-reguli.mjs (aceleași pe server, care rejoacă
// partida din mutările copilului și dă bănuții). Ce se învață: la Război copilul spune cine câștigă runda
// (compară, adună sau înmulțește), la Macao spune câte cărți ia, la Șeptică își numără punctele, la Patru culori
// spune câte cărți ia (cei mici: ce culoare și ce număr are cartea de jos) și numără la final cărțile sau punctele.
import { h } from './ui.js';
import { intreaba } from './dialog-familie.js';
import { imgEmotie, arataEmotie } from './emotii.js';
import * as C from './cartile-reguli.mjs';

let U = null; // uneltele din familie.js
const PERS = { Kooli: null, Bipo: 'bipo', Sclipi: 'sclipi' }; // Kooli: băiat sau fată, după copil
/** Înlocuiește copiii unui element, sărind peste cei lipsă (null). */
const rc = (el, ...x) => el.replaceChildren(...x.filter((y) => y != null && y !== false));
const pauza = (ms) => new Promise((r) => setTimeout(r, ms));

function incarcaCss() {
  if (document.querySelector('link[href="/css/cartile.css"]')) return;
  document.head.append(h('link', { rel: 'stylesheet', href: '/css/cartile.css' }));
}
const greseala = (c, e, inapoi) => U.pagina(U.card(U.eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: inapoi || (() => U.acasa(c)) }, '← Înapoi'))));
const bara = (titlu, inapoi, ...dreapta) => h('div', { class: 'f-bara ck-bara' },
  h('button', { class: 'f-btn alb mic', onclick: inapoi }, '←'),
  h('div', { class: 'nume' }, titlu),
  h('div', { class: 'dreapta' }, ...dreapta));
const bani = (n) => h('span', { class: 'f-pill ck-bani' }, `💰 ${n}`);

/** Personajul care vorbește, cu emoția lui animată. */
function vorbitor(nume, titlu, text) {
  const img = imgEmotie(nume, 'salut', 60, { apoi: 3000 });
  const bula = h('div', { class: 'ck-bula' }, text);
  const el = h('div', { class: 'ck-vorbitor' }, h('div', { class: 'ck-vorbitor-img' }, img), h('div', {}, h('b', {}, titlu), bula));
  el.spune = (t, stare = null) => {
    bula.textContent = t;
    bula.classList.remove('nou');
    void bula.offsetWidth;
    bula.classList.add('nou');
    if (stare) arataEmotie(img, nume, stare, { apoi: 2200 });
  };
  return el;
}

// ---------------------------------------------------------------- 🂠 cartea, desenată
const FIGURA = { J: '🎩', Q: '👸', K: '🤴' };
/** O carte: fața (rangul și culoarea în colțuri, desenul la mijloc) sau spatele. */
export function carteEl(c, { spate = false, mic = false, onclick = null, buna = false, aleasa = false, cls = '' } = {}) {
  if (spate || !c) return h('div', { class: `ck-carte spate${mic ? ' mic' : ''} ${cls}` }, h('span', {}, 'K'));
  const r = C.rang(c);
  const cul = C.CULORI[C.culoare(c)];
  const colt = () => h('span', { class: 'colt' }, h('b', {}, r), h('i', {}, cul.simbol));
  const mijloc = FIGURA[r] ? h('span', { class: 'mijloc figura' }, FIGURA[r], h('i', {}, cul.simbol)) : h('span', { class: `mijloc${r === 'A' ? ' as' : ''}` }, cul.simbol);
  return h(onclick ? 'button' : 'div', {
    class: `ck-carte${cul.rosie ? ' rosie' : ''}${mic ? ' mic' : ''}${buna ? ' buna' : ''}${aleasa ? ' aleasa' : ''} ${cls}`,
    onclick, title: C.numeCarte(c), 'aria-label': C.numeCarte(c), type: onclick ? 'button' : null,
  }, colt(), mijloc, h('span', { class: 'colt jos' }, h('b', {}, r), h('i', {}, cul.simbol)));
}
const rand = (...carti) => h('div', { class: 'ck-rand' }, ...carti);

/** O carte de la Patru culori: culoarea pe toată cartea, numărul sau semnul în pătratul alb, semnul culorii în colțuri. */
const SEMN_PATRU = { S: '⛔', R: '🔄', D: '+2', C: '🌈', P: '+4' };
export function carteCulEl(c, { spate = false, mic = false, onclick = null, buna = false, cls = '' } = {}) {
  if (spate || !c) return h('div', { class: `ck-carte spate${mic ? ' mic' : ''} ${cls}` }, h('span', {}, 'K'));
  const v = C.pVal(c);
  const k = C.pCul(c);
  const curcubeu = C.esteCurcubeu(c);
  const semn = curcubeu ? '' : C.PATRU_CULORI[k].semn;
  const txt = SEMN_PATRU[v] || v;
  const colt = (jos) => h('span', { class: `colt${jos ? ' jos' : ''}` }, h('b', {}, txt), semn ? h('i', {}, semn) : null);
  return h(onclick ? 'button' : 'div', {
    class: `ck-carte cp cp-${k}${mic ? ' mic' : ''}${buna ? ' buna' : ''}${SEMN_PATRU[v] ? ' cp-semn' : ''} ${cls}`,
    onclick, title: C.patruNume(c), 'aria-label': C.patruNume(c), type: onclick ? 'button' : null,
  }, colt(false), h('span', { class: 'cp-mij' }, h('b', {}, txt), semn ? h('i', {}, semn) : null), colt(true));
}

// ---------------------------------------------------------------- 🏠 intrarea
export async function cartileEcran(c, unelte) {
  U = unelte;
  incarcaCss();
  PERS.Kooli = U.personajKooli(c);
  let st;
  try {
    st = await U.api(`/copii/${c.id}/cartile`);
  } catch (e) {
    return greseala(c, e);
  }
  meniu(c, st);
}

const JOC_INFO = {
  razboi: 'Întoarceți câte o carte (sau două) și spui tu cine câștigă runda. Socotești repede!',
  macao: 'Pui carte peste carte: aceeași culoare sau același număr. Ai grijă la cărțile speciale și strigă „Macao!”.',
  septica: 'Tai cu 7 sau cu o carte la fel și strângi zecii și așii. Fiecare valorează un punct.',
  patru: 'Pui o carte de aceeași culoare sau cu același număr. Strigă „Ultima carte!” și scapă primul de cărți.',
};

function meniu(c, st, mesaj = null) {
  const joc = (id) => st.jocuri.find((j) => j.id === id);
  const kooli = vorbitor(PERS.Kooli, 'Kooli', mesaj || (st.jocuri.some((j) => j.jucate)
    ? `Hai la o partidă, ${c.first_name}! Ce jucăm azi?`
    : `Salut, ${c.first_name}! Am adus pachetul meu de cărți. Îți arăt regulile pe rând, apoi jucăm împreună. 🃏`));
  const ramase = Math.max(0, st.pe_zi - st.platite_azi);
  U.pagina(
    bara('🃏 Cărțile lui Kooli', () => U.acasa(c), bani(st.coins)),
    kooli,
    ...Object.values(C.JOCURI).map((j) => {
      const x = joc(j.id);
      return h('div', { class: `ck-joc ${j.id}` },
        h('button', { class: 'ck-joc-btn', onclick: () => (st.ramas === 0 ? U.gataPeAzi(c) : x.reguli ? alegeOptiuni(c, st, j.id) : reguliEcran(c, st, j.id, true)) },
          h('span', { class: 'ic' }, j.icon),
          h('span', { class: 'txt' }, h('b', {}, j.nume), h('small', {}, JOC_INFO[j.id]),
            h('small', { class: 'stat' }, x.jucate ? `Ai jucat ${x.jucate} ${x.jucate === 1 ? 'partidă' : 'partide'} · ai câștigat ${x.castigate}` : x.reguli ? 'Încă nu ai jucat' : '📜 Întâi îți explic regulile'))),
        h('button', { class: 'f-btn alb mic ck-reguli-btn', onclick: () => reguliEcran(c, st, j.id, false) }, '📜 Regulile'));
    }),
    U.card(
      h('h3', { class: 'ck-h' }, '💰 Bănuți din cărți'),
      h('p', { class: 'ck-mic' }, `Primești bănuți pentru răspunsurile bune (cine câștigă, câte cărți iei, câte puncte ai) și pentru victorii. Azi mai poți primi bănuți la ${ramase} ${ramase === 1 ? 'partidă' : 'partide'}.`),
      st.testare ? h('p', { class: 'ck-mic' }, '🧪 Pe perioada testării, jocul e deschis pentru toți.') : null),
  );
}

// ---------------------------------------------------------------- 📜 regulile, pas cu pas
const R_RAZBOI = [
  { t: 'La Războiul cu socoteli jucăm noi doi. Pachetul se împarte în două: o grămadă pentru tine, una pentru mine.', carti: [[null, null], [null, null]] },
  { t: 'La fiecare rundă întoarcem amândoi cartea de deasupra. Cine are cartea mai mare câștigă runda și ia ambele cărți.', carti: [['9i'], ['5t']], arata: 'Tu ai 9, eu am 5. Câștigi tu!' },
  { t: 'Valetul, Dama și Popa sunt mai mari decât 10, iar Asul e cel mai mare dintre toate.', carti: [['10r', 'J', 'Q', 'K', 'A'].map((x, i) => (i ? `${x}${'ritn'[i % 4]}` : x))], arata: '10 < Valet < Damă < Popă < As' },
  { t: 'Dacă avem cărți la fel de mari, e egalitate. Cărțile rămân pe masă, iar cine câștigă runda următoare le ia pe toate!', carti: [['7i'], ['7n']], arata: 'Egalitate: 7 și 7' },
  { t: 'În varianta cu adunare întoarcem câte două cărți și le adunăm. Asul valorează 1.', carti: [['3t', '6r'], ['4i', '4n']], arata: 'Tu: 3 + 6 = 9. Eu: 4 + 4 = 8. Câștigi tu!' },
  { t: 'În varianta cu înmulțire înmulțim cele două cărți. Socotești repede și spui cine câștigă.', carti: [['3t', '5r'], ['2i', '8n']], arata: 'Tu: 3 × 5 = 15. Eu: 2 × 8 = 16. Câștig eu!' },
  { t: 'La fiecare rundă mă întreb: cine câștigă? Tu răspunzi, apoi verificăm împreună. Când se termină cărțile, câștigă cine a strâns mai multe.', carti: [] },
];
const R_MACAO = [
  { t: 'Macao se joacă în doi, trei sau patru. Fiecare primește cinci cărți, iar o carte se pune cu fața în sus, la mijloc.', carti: [['8i']] },
  { t: 'Când vine rândul tău, pui peste ea o carte de aceeași culoare sau cu același număr.', carti: [['8i'], ['Ki', '8t']], arata: 'Peste 8 de inimă roșie merge orice inimă roșie sau orice 8.' },
  { t: 'Dacă nu ai ce pune, iei o carte din teanc și rândul trece mai departe.', carti: [[null]] },
  { t: 'Cărțile speciale: 2 îl face pe următorul să ia 2 cărți, iar 3 îl face să ia 3. Se pot aduna: dacă ai și tu un 2 sau un 3, îl pui și trimiți cărțile mai departe!', carti: [['2r', '3t']], arata: '2 + 3 = 5 cărți de luat' },
  { t: 'Cu 4 oprești cărțile de luat. Nu mai ia nimeni nimic!', carti: [['4n']] },
  { t: 'Cu 7 schimbi culoarea: îl poți pune oricând și alegi tu ce culoare urmează.', carti: [['7r']], arata: '♥ ♦ ♣ ♠ — alegi una' },
  { t: 'Cu Asul, următorul jucător stă o tură. Scapă doar dacă pune și el un As.', carti: [['At']] },
  { t: 'Când îți rămâne o singură carte, apasă „Macao!”. Dacă uiți, iei două cărți. Cine rămâne primul fără cărți câștigă!', carti: [['Qn']], arata: 'Macao! 🎉' },
];
const R_SEPTICA = [
  { t: 'Șeptica se joacă cu 32 de cărți: de la 7 la As. Jucăm noi doi și fiecare ține în mână patru cărți.', carti: [['7i', '8t', 'Jr', 'An']] },
  { t: 'Cine începe pune o carte. Celălalt pune și el o carte, oricare vrea.', carti: [['9t'], ['Kr']], arata: 'Eu pun 9, tu pui Popa: n-ai tăiat, levata e a mea.' },
  { t: 'Dacă pui o carte la fel cu prima, sau un 7, tai! Atunci levata, adică toate cărțile de pe masă, e a ta.', carti: [['9t'], ['9r', '7n']], arata: 'Peste 9 taie alt 9 sau orice 7.' },
  { t: 'Dar cel care a început poate tăia înapoi, tot cu o carte la fel ca prima sau cu un 7. Sau se oprește și te lasă să iei levata.', carti: [['9t', '9r', '7i']], arata: 'Cine a tăiat ultimul ia levata.' },
  { t: 'Punctele sunt zecii și așii: fiecare valorează un punct. În tot pachetul sunt 8 puncte.', carti: [['10i', '10r', '10t', '10n'], ['Ai', 'Ar', 'At', 'An']] },
  { t: 'După fiecare levată, fiecare ia câte o carte din teanc, până are iar patru. Cine a luat levata începe următoarea.', carti: [[null, null]] },
  { t: 'La sfârșit îți numeri punctele din levate. Câștigă cine are mai mult de patru puncte; la patru-patru e egalitate.', carti: [['10n', 'Ai', '8t']], arata: 'Aici: un 10 și un As = 2 puncte' },
];
const R_PATRU = [
  { t: 'Patru culori se joacă în doi, trei sau patru. Cărțile au patru culori: roșu, galben, verde și albastru. Fiecare culoare are și semnul ei: cerc, stea, triunghi și pătrat.', carti: [['3r', '5g', '7v', '9a']] },
  { t: 'Fiecare primește șapte cărți. Cei mici primesc cinci și joacă doar cu numerele de la 0 la 5. O carte se întoarce la mijloc.', carti: [[null, null, null], ['6v']] },
  { t: 'Când vine rândul tău, pui peste ea o carte de aceeași culoare sau cu același număr.', carti: [['6v'], ['2v', '6r']], arata: 'Peste 6 verde merge orice carte verde sau orice 6.' },
  { t: 'Dacă n-ai ce pune, iei o carte din teanc și rândul trece mai departe.', carti: [[null]] },
  { t: 'Școlarii au și cărți cu semne. „Stai o tură”: următorul jucător sare peste rând.', carti: [['Sr', 'Sa']], arata: '⛔ Stai o tură' },
  { t: '„Schimbă sensul”: jocul se întoarce în cealaltă parte. Când jucăm în doi, e ca „Stai o tură”: mai joci o dată!', carti: [['Rg', 'Rv']], arata: '🔄 Schimbă sensul' },
  { t: '„Ia două”: următorul ia două cărți și pierde rândul. Dacă are și el „Ia două” sau „Ia patru”, o pune și cărțile se adună. Tu socotești câte cărți iei!', carti: [['Dv', 'Da']], arata: '2 + 2 = 4 cărți de luat' },
  { t: 'Cărțile curcubeu se pun oricând. Cu „Schimbă culoarea” alegi tu ce culoare urmează. Cu „Ia patru” alegi culoarea, iar următorul ia patru cărți.', carti: [['Cx', 'Px']] },
  { t: 'Când îți rămâne o singură carte, apasă „Ultima carte!”. Dacă uiți, iei două cărți. Cine rămâne primul fără cărți câștigă!', carti: [['4a']], arata: 'Ultima carte! 📣' },
  { t: 'La sfârșit numărăm cărțile rămase în mână. Școlarii adună punctele: numerele valorează cât scrie pe ele, cărțile cu semne 10, cele curcubeu 20.', carti: [['3r', 'Sg', 'Cx']], arata: '3 + 10 + 20 = 33 de puncte' },
];
const REGULI = { razboi: R_RAZBOI, macao: R_MACAO, septica: R_SEPTICA, patru: R_PATRU };

function reguliEcran(c, st, joc, apoiJoaca) {
  const pasi = REGULI[joc];
  const j = C.JOCURI[joc];
  let i = 0;
  const kooli = vorbitor(PERS.Kooli, 'Kooli', '');
  const masa = h('div', { class: 'ck-reguli-masa' });
  const nota = h('p', { class: 'ck-reguli-nota' });
  const puncte = h('div', { class: 'ck-puncte' });
  const inapoi = h('button', { class: 'f-btn alb', onclick: () => arata(i - 1) }, '← Înapoi');
  const inainte = h('button', { class: 'f-btn verde', onclick: () => (i < pasi.length - 1 ? arata(i + 1) : gata()) }, 'Mai departe →');
  const arata = (k) => {
    i = Math.max(0, Math.min(pasi.length - 1, k));
    const p = pasi[i];
    kooli.spune(p.t, i === pasi.length - 1 ? 'bravo' : i % 2 ? 'curios' : null);
    const el = joc === 'patru' ? carteCulEl : carteEl;
    rc(masa, ...p.carti.map((r) => rand(...r.map((x) => el(x, { spate: !x }))))); // null = cartea cu spatele
    nota.textContent = p.arata || '';
    nota.style.display = p.arata ? '' : 'none';
    rc(puncte, ...pasi.map((_, k2) => h('span', { class: k2 === i ? 'activ' : k2 < i ? 'trecut' : '' })));
    inapoi.disabled = i === 0;
    inainte.textContent = i === pasi.length - 1 ? (apoiJoaca ? '✅ Am înțeles! Hai să jucăm' : '✅ Am înțeles') : 'Mai departe →';
  };
  const gata = async () => {
    inainte.disabled = true;
    try {
      const nou = await U.api(`/copii/${c.id}/cartile/reguli`, { joc });
      Object.assign(st, nou);
    } catch { /* regulile s-au văzut oricum */ }
    if (apoiJoaca) alegeOptiuni(c, st, joc);
    else meniu(c, st, `Gata, acum știi regulile de la ${j.nume}! 🃏`);
  };
  U.pagina(bara(`📜 ${j.nume}: regulile`, () => meniu(c, st)), kooli, U.card(masa, nota, puncte, h('div', { class: 'f-rand-btn' }, inapoi, inainte)));
  arata(0);
}

// ---------------------------------------------------------------- ⚙️ înainte de partidă
const NIVELURI = [['usor', '🙂 Ușor', 'Kooli joacă simplu'], ['istet', '🧠 Isteț', 'Kooli se gândește la fiecare carte']];
function alegeOptiuni(c, st, joc) {
  const j = C.JOCURI[joc];
  const alege = (titlu, ...opt) => h('div', { class: 'ck-optiuni' }, h('h3', { class: 'ck-h' }, titlu), ...opt);
  const btn = (ic, b, s, cls, onclick) => h('button', { class: `ck-optiune ${cls || ''}`, onclick }, h('span', { class: 'ic' }, ic), h('span', {}, h('b', {}, b), h('small', {}, s)));
  let continut;
  if (joc === 'razboi') {
    continut = alege('Ce fel de Război jucăm?', ...Object.entries(C.MODURI_RAZBOI).map(([id, m]) => btn(m.icon, m.nume, `Pentru ${m.pentru}${id === st.mod_razboi ? ' · potrivit pentru tine ⭐' : ''}`, id === st.mod_razboi ? 'recomandat' : '', () => porneste(c, st, joc, { mod: id }))));
  } else if (joc === 'macao') {
    let jucatori = 2;
    const cine = h('div', { class: 'ck-cine' });
    const arataCine = () => rc(cine, ...[2, 3, 4].map((n) => h('button', { class: `ck-nr${n === jucatori ? ' ales' : ''}`, onclick: () => ((jucatori = n), arataCine()) },
      h('b', {}, String(n)), h('small', {}, ['Tu', ...C.JUCATORI.slice(0, n - 1)].join(', ')))));
    arataCine();
    continut = h('div', {}, h('h3', { class: 'ck-h' }, 'Câți jucăm?'), cine,
      alege('Cât de greu?', ...NIVELURI.map(([id, b, s]) => btn(id === 'usor' ? '🙂' : '🧠', b.slice(2).trim(), s, '', () => porneste(c, st, joc, { jucatori, nivel: id })))));
  } else if (joc === 'patru') {
    let jucatori = 2;
    let fel = st.fel_patru || 'scoala';
    const cine = h('div', { class: 'ck-cine' });
    const pachet = h('div', { class: 'ck-optiuni' });
    const arata = () => {
      rc(cine, ...[2, 3, 4].map((n) => h('button', { class: `ck-nr${n === jucatori ? ' ales' : ''}`, onclick: () => ((jucatori = n), arata()) },
        h('b', {}, String(n)), h('small', {}, ['Tu', ...C.JUCATORI.slice(0, n - 1)].join(', ')))));
      rc(pachet, ...Object.entries(C.PATRU_FELURI).map(([id, f]) => btn(f.icon, f.nume, `${id === 'mici' ? 'Numere de la 0 la 5, fără cărți cu semne' : 'Numere de la 0 la 9 și cărți cu semne'}${id === st.fel_patru ? ' · potrivit pentru tine ⭐' : ''}`,
        id === fel ? 'recomandat' : '', () => ((fel = id), arata()))));
    };
    arata();
    continut = h('div', {}, h('h3', { class: 'ck-h' }, 'Cu ce pachet jucăm?'), pachet, h('h3', { class: 'ck-h ck-h-sus' }, 'Câți jucăm?'), cine,
      alege('Cât de greu?', ...NIVELURI.map(([id, b, s]) => btn(id === 'usor' ? '🙂' : '🧠', b.slice(2).trim(), s, '', () => porneste(c, st, joc, { jucatori, nivel: id, fel })))));
  } else {
    continut = alege('Cât de greu?', ...NIVELURI.map(([id, b, s]) => btn(id === 'usor' ? '🙂' : '🧠', b.slice(2).trim(), s, '', () => porneste(c, st, joc, { nivel: id, incepe: incepeSeptica(c) }))));
  }
  U.pagina(bara(`${j.icon} ${j.nume}`, () => meniu(c, st)), U.card(continut, h('p', { class: 'ck-mic' }, h('button', { class: 'ck-link', onclick: () => reguliEcran(c, st, joc, false) }, '📜 Vreau să revăd regulile'))));
}
/** La Șeptică începe pe rând copilul, apoi Kooli (ținut pe telefon). */
function incepeSeptica(c) {
  let x = 0;
  try {
    x = Number(localStorage.getItem(`ck-septica-${c.id}`) || 0);
    localStorage.setItem(`ck-septica-${c.id}`, String(1 - x));
  } catch { /* fără stocare */ }
  return x === 1 ? 1 : 0;
}

async function porneste(c, st, joc, opt) {
  if (st.ramas === 0) return U.gataPeAzi(c);
  let p;
  try {
    p = await U.api(`/copii/${c.id}/cartile/start`, { joc, ...opt });
  } catch (e) {
    return meniu(c, st, e.message);
  }
  ({ razboi: joacaRazboi, macao: joacaMacao, septica: joacaSeptica, patru: joacaPatru })[joc](c, st, p);
}

/** Trimite partida la server și arată rezultatul. */
async function termina(c, st, p, mutari, extra = {}) {
  p.ceas?.opreste();
  let r;
  try {
    r = await U.api(`/copii/${c.id}/cartile/gata`, { id: p.id, mutari, ...extra });
  } catch (e) {
    return greseala(c, e, () => meniu(c, st));
  }
  const { rezultat, ...nou } = r;
  Object.assign(st, nou);
  if (extra.renunt) return meniu(c, st, 'Am strâns cărțile. Jucăm altă dată! 🃏');
  rezultatEcran(c, st, p, rezultat);
}

function rezultatEcran(c, st, p, r) {
  const j = C.JOCURI[p.joc];
  const castigator = Number.isInteger(r.castigator) && r.castigator > 0 ? C.JUCATORI[r.castigator - 1] || 'Kooli' : 'Kooli';
  const titlu = { castig: '🏆 Ai câștigat!', pierdere: `🙂 De data asta a câștigat ${castigator}`, egal: '🤝 Egalitate!' }[r.rezultat] || 'Gata!';
  const detalii = [];
  if (p.joc === 'razboi') detalii.push(`Cărți strânse: tu ${r.carti[0]}, Kooli ${r.carti[1]}.`, `Ai spus corect cine câștigă în ${r.corecte} din ${r.intrebari} runde.`);
  if (p.joc === 'macao' && r.intrebari) detalii.push(`Ai socotit corect cărțile de luat de ${r.corecte} din ${r.intrebari} ori.`);
  if (p.joc === 'patru' && r.numarare) {
    const n = r.numarare;
    const cate = (x, multe) => `${x}${x >= 20 && (x % 100 === 0 || x % 100 >= 20) ? ' de' : ''} ${multe}`;
    detalii.push(r.corecte === r.intrebari ? 'Ai răspuns bine la toate întrebările! ✅' : `Ai răspuns bine la ${r.corecte} din ${r.intrebari} întrebări.`,
      `${n.cui ? 'În mâna lui Kooli' : 'În mâna ta'} ${n.valoare === 1 ? 'a rămas' : 'au rămas'} ${n.valoare === 1 ? (n.fel === 'carti' ? 'o carte' : 'un punct') : cate(n.valoare, n.fel === 'carti' ? 'cărți' : 'puncte')}.`);
  }
  if (p.joc === 'septica') detalii.push(`Puncte: tu ${r.puncte[0]}, Kooli ${r.puncte[1]}.`, r.corecte ? 'Ți-ai numărat corect punctele! ✅' : `Ai avut de fapt ${r.puncte[0]} ${r.puncte[0] === 1 ? 'punct' : 'puncte'}.`);
  const kooli = vorbitor(PERS.Kooli, 'Kooli', r.rezultat === 'castig' ? 'Bravo! M-ai bătut cinstit. Mai jucăm una?' : r.rezultat === 'egal' ? 'La egalitate! Suntem la fel de buni. Mai jucăm una?' : 'Am avut noroc de data asta. Data viitoare poate câștigi tu!');
  U.pagina(
    bara(`${j.icon} ${j.nume}`, () => meniu(c, st), bani(st.coins)),
    kooli,
    U.card(h('h2', { class: 'ck-final' }, titlu), ...detalii.map((d) => h('p', { class: 'ck-detaliu' }, d)),
      r.bani ? h('p', { class: 'ck-castig' }, `+${r.bani} 💰 bănuți`) : st.platite_azi >= st.pe_zi ? h('p', { class: 'ck-mic' }, 'Bănuții din cărți s-au terminat pe azi. Poți juca în continuare, de plăcere!') : null,
      h('div', { class: 'f-rand-btn' },
        h('button', { class: 'f-btn verde', onclick: () => (st.ramas === 0 ? U.gataPeAzi(c) : alegeOptiuni(c, st, p.joc)) }, '🔁 Încă o partidă'),
        h('button', { class: 'f-btn alb', onclick: () => meniu(c, st) }, '🃏 Alt joc'))),
  );
  if (r.rezultat === 'castig') U.confetti?.();
  setTimeout(() => kooli.spune(kooli.querySelector('.ck-bula').textContent, r.rezultat === 'castig' ? 'bravo' : 'fericit'), 300);
}

/** Ieșirea din partidă: întâi întrebăm. */
function iesire(c, st, p, mutari) {
  return async () => {
    if (await intreaba('Ieși din partidă? Partida nu se termină și nu primești bănuți.', { da: 'Da, ies', nu: 'Rămân' })) termina(c, st, p, mutari(), { renunt: true });
  };
}

// ---------------------------------------------------------------- ⚔️ Războiul cu socoteli
function joacaRazboi(c, st, p) {
  const s = C.razboiNou(p.seed, p.opt.mod);
  const mod = p.opt.mod;
  const raspunsuri = [];
  const ceas = (p.ceas = U.cronometruJoc(c, st.ramas, () => (st.ramas = 0)));
  const kooli = vorbitor(PERS.Kooli, 'Kooli', '');
  const scor = h('div', { class: 'ck-scor' });
  const zonaK = h('div', { class: 'ck-zona kooli' });
  const zonaEu = h('div', { class: 'ck-zona eu' });
  const intrebare = h('div', { class: 'ck-intrebare' });
  const semn = mod === 'inmul' ? '×' : '+';
  const socoteala = (carti, val) => (carti.length > 1 ? `${carti.map((x) => C.valoareRazboi(x, mod)).join(` ${semn} `)} = ${val}` : String(val));
  const arataScor = () => rc(scor, 
    h('span', {}, `🧒 Tu: ${s.gramezi[0].length} cărți strânse · ${s.maini[0].length} în grămadă`),
    h('span', {}, `${s.masa[0].length ? `🃏 Pe masă: ${s.masa[0].length + s.masa[1].length} · ` : ''}Kooli: ${s.gramezi[1].length}`));
  const pas = () => {
    arataScor();
    const carti = C.razboiUrmatoarele(s);
    if (!carti) return termina(c, st, p, raspunsuri);
    rc(zonaK, h('small', {}, 'Kooli'), rand(...carti[1].map((x) => carteEl(x, { cls: 'intra' }))));
    rc(zonaEu, h('small', {}, 'Tu'), rand(...carti[0].map((x) => carteEl(x, { cls: 'intra' }))));
    kooli.spune(mod === 'mare' ? 'Cine are cartea mai mare?' : mod === 'adun' ? 'Adună cărțile fiecăruia. Cine câștigă runda?' : 'Înmulțește cărțile fiecăruia. Cine câștigă runda?', 'curios');
    const alege = (x) => {
      raspunsuri.push(x);
      C.razboiRunda(s, x);
      const u = s.ultima;
      const cuCine = u.cine === 'eu' ? 'Câștigi tu runda!' : u.cine === 'kooli' ? 'Câștig eu runda.' : 'Egalitate! Cărțile rămân pe masă.';
      const sc = mod === 'mare' ? '' : `Tu: ${socoteala(u.carti[0], u.scor[0])}. Eu: ${socoteala(u.carti[1], u.scor[1])}. `;
      kooli.spune(u.bine ? `Corect! ${sc}${cuCine}` : `Hmm, nu chiar. ${sc}${cuCine}`, u.bine ? 'bravo' : 'ganditor');
      rc(intrebare, 
        h('p', { class: `ck-verdict ${u.bine ? 'bine' : 'rau'}` }, `${u.bine ? '✅' : '💡'} ${mod === 'mare' ? `${C.numeCarte(u.carti[0][0])} față de ${C.numeCarte(u.carti[1][0])}` : `${socoteala(u.carti[0], u.scor[0])} față de ${socoteala(u.carti[1], u.scor[1])}`}`),
        h('button', { class: 'f-btn verde', onclick: pas }, s.gata ? 'Vezi rezultatul 🏁' : 'Runda următoare →'));
      arataScor();
    };
    rc(intrebare, h('p', { class: 'ck-q' }, 'Cine câștigă runda?'),
      h('div', { class: 'ck-variante' },
        h('button', { class: 'f-btn', onclick: () => alege('eu') }, '🧒 Eu'),
        h('button', { class: 'f-btn', onclick: () => alege('egal') }, '🤝 Egal'),
        h('button', { class: 'f-btn', onclick: () => alege('kooli') }, imgEmotie(PERS.Kooli, 'fericit', 26), ' Kooli')));
  };
  U.pagina(bara(`⚔️ ${C.MODURI_RAZBOI[mod].nume}`, iesire(c, st, p, () => raspunsuri), ceas.pill), kooli, h('div', { class: 'ck-masa' }, zonaK, h('div', { class: 'ck-mijloc' }, scor), zonaEu), intrebare);
  pas();
}

// ---------------------------------------------------------------- 🎴 Macao
function joacaMacao(c, st, p) {
  const s = C.macaoNou(p.seed, p.opt.jucatori, p.opt.nivel);
  const nume = ['Tu', ...C.JUCATORI.slice(0, s.n - 1)];
  const mutari = [];
  let macao = false;
  let ocupat = false;
  const ceas = (p.ceas = U.cronometruJoc(c, st.ramas, () => (st.ramas = 0)));
  const kooli = vorbitor(PERS.Kooli, 'Kooli', 'Începi tu! Pune o carte de aceeași culoare sau cu același număr.');
  const adversari = h('div', { class: 'ck-adversari' });
  const centru = h('div', { class: 'ck-centru' });
  const mana = h('div', { class: 'ck-mana' });
  const actiuni = h('div', { class: 'ck-actiuni' });
  const modal = h('div', { class: 'ck-modal', style: { display: 'none' } });

  const deschide = (...x) => ((modal.style.display = ''), rc(modal, h('div', { class: 'ck-modal-card' }, ...x)));
  const inchide = () => (modal.style.display = 'none');
  const descrie = (u) => {
    const cine = nume[u.i];
    if (u.t === 'pune') {
      let t = `${cine} ${u.i ? 'a pus' : 'ai pus'} ${C.numeCarte(u.c)}`;
      const r = C.rang(u.c);
      if (r === '7') t += ` și ${u.i ? 'a ales' : 'ai ales'} ${C.CULORI[u.cul].nume} ${C.CULORI[u.cul].simbol}`;
      if (r === '2' || r === '3') t += `: ${s.penal} ${s.penal === 1 ? 'carte' : 'cărți'} de luat`;
      if (u.oprit) t += ` și ${u.i ? 'a oprit' : 'ai oprit'} cărțile de luat`;
      if (r === 'A' && !s.gata) t += `: ${s.rand ? `${nume[s.rand]} stă` : 'stai'} o tură`;
      t += '.';
      if (u.macao) t += ' „Macao!” 📣';
      if (u.uitat) t += u.i ? ` ${cine} a uitat să spună „Macao!” și ia două cărți.` : ' Ai uitat să spui „Macao!”, așa că iei două cărți.';
      return t;
    }
    if (u.t === 'ia') return `${cine} ${u.i ? 'a luat' : 'ai luat'} ${u.k} ${u.k === 1 ? 'carte' : 'cărți'}.`;
    if (u.t === 'stau') return `${cine} ${u.i ? 'stă' : 'stai'} o tură.`;
    return `${cine} ${u.i ? 'a tras' : 'ai tras'} o carte.`;
  };
  const sfat = () => {
    if (s.penal > 0) return `Ai de luat ${s.penal} cărți. Poți pune un 2 sau un 3 ca să le dai mai departe, sau un 4 ca să le oprești.`;
    if (s.stai > 0) return 'Ai de stat o tură. Scapi doar dacă pui un As.';
    const sus = C.macaoSus(s);
    const bune = s.maini[0].filter((x) => C.macaoMerge(s, x));
    if (!bune.length) return 'N-ai ce pune. Ia o carte din teanc.';
    return `Pune o carte de ${C.CULORI[C.macaoCuloare(s)].nume} ${C.CULORI[C.macaoCuloare(s)].simbol}${s.cul ? '' : ` sau un ${C.NUME_RANG[C.rang(sus)] || C.rang(sus)}`}, ori un 7.`;
  };
  const deseneaza = () => {
    rc(adversari, ...nume.slice(1).map((n, k) => h('div', { class: `ck-adversar${s.rand === k + 1 ? ' rand' : ''}` },
      imgEmotie(PERS[n], 'salut', 44), h('b', {}, n), h('div', { class: 'ck-evantai' }, ...s.maini[k + 1].slice(0, 8).map(() => carteEl(null, { mic: true }))), h('small', {}, `${s.maini[k + 1].length} ${s.maini[k + 1].length === 1 ? 'carte' : 'cărți'}`))));
    const cul = C.CULORI[C.macaoCuloare(s)];
    rc(centru, 
      h('div', { class: 'ck-teanc' }, carteEl(null), h('small', {}, `teanc: ${s.talon.length}`)),
      h('div', { class: 'ck-jos' }, carteEl(C.macaoSus(s)), s.cul ? h('span', { class: `ck-culoare${cul.rosie ? ' rosie' : ''}` }, `Culoarea: ${cul.simbol}`) : null),
      s.penal ? h('div', { class: 'ck-alerta' }, `🃏 +${s.penal}`) : s.stai ? h('div', { class: 'ck-alerta' }, '⏸️ stai') : null);
    const randul = s.rand === 0 && !s.gata && !ocupat;
    rc(mana, ...s.maini[0].map((x) => carteEl(x, { buna: randul && C.macaoMerge(s, x), onclick: randul && C.macaoMerge(s, x) ? () => pune(x) : null })));
    mana.classList.toggle('randul', randul);
    rc(actiuni, ...(randul ? [
      s.penal > 0 ? h('button', { class: 'f-btn', onclick: ia }, `Iau cărțile`)
        : s.stai > 0 ? h('button', { class: 'f-btn', onclick: () => muta({ t: 'stau' }) }, '⏸️ Stau o tură')
          : h('button', { class: 'f-btn alb', onclick: () => muta({ t: 'trage' }) }, '🂠 Iau o carte'),
      s.maini[0].length === 2 && s.penal === 0 && s.stai === 0 ? h('button', { class: `f-btn ck-macao${macao ? ' apasat' : ''}`, onclick: () => ((macao = !macao), deseneaza()) }, macao ? '📣 Macao! ✅' : '📣 Macao!') : null,
    ] : [h('small', { class: 'ck-asteapta' }, s.gata || s.rand === 0 ? '' : `Acum joacă ${nume[s.rand]}…`)]));
  };
  const pune = (x) => {
    if (C.rang(x) === '7') {
      return deschide(h('h3', {}, 'Ce culoare alegi?'), h('div', { class: 'ck-culori' }, ...C.ORDINE_CULORI.map((k) => h('button', { class: `ck-cul${C.CULORI[k].rosie ? ' rosie' : ''}`, onclick: () => (inchide(), muta({ t: 'pune', c: x, cul: k, macao })) }, h('b', {}, C.CULORI[k].simbol), h('small', {}, C.CULORI[k].nume)))),
        h('button', { class: 'f-btn alb mic', onclick: inchide }, 'Renunț'));
    }
    muta({ t: 'pune', c: x, macao });
  };
  const ia = () => {
    const k = s.penal;
    const v = [...new Set([k, k + 1, Math.max(1, k - 1), k + 2])].slice(0, 3).sort((a, b) => a - b);
    const cine = [...s.jos].reverse();
    let n = 0;
    const puse = [];
    for (const x of cine) {
      if (n >= k) break;
      const r = C.rang(x);
      if (r !== '2' && r !== '3') break;
      puse.unshift(x);
      n += Number(r);
    }
    deschide(h('h3', {}, 'Câte cărți iei?'), rand(...puse.map((x) => carteEl(x, { mic: true }))), h('p', { class: 'ck-mic' }, 'Adună cărțile de 2 și de 3 puse una peste alta.'),
      h('div', { class: 'ck-variante' }, ...v.map((x) => h('button', { class: 'f-btn', onclick: () => {
        inchide();
        kooli.spune(x === k ? `Corect! ${puse.map(C.rang).join(' + ')} = ${k}. Iei ${k} cărți.` : `Hmm, ${puse.map(C.rang).join(' + ')} = ${k}. Iei ${k} cărți.`, x === k ? 'bravo' : 'ganditor');
        muta({ t: 'ia', r: x }, true);
      } }, String(x)))));
  };
  const muta = async (m, tacut = false) => {
    if (ocupat) return;
    ocupat = true;
    C.macaoMuta(s, m);
    mutari.push(m);
    macao = false;
    if (!tacut || s.ultima.uitat) kooli.spune(descrie(s.ultima), s.ultima.uitat ? 'ganditor' : null);
    deseneaza();
    await pauza(tacut ? 1500 : 700);
    while (!s.gata && s.rand !== 0) {
      deseneaza();
      await pauza(900);
      C.macaoMuta(s, C.macaoAI(s));
      kooli.spune(descrie(s.ultima));
      deseneaza();
      await pauza(700);
    }
    ocupat = false;
    if (s.gata) {
      kooli.spune(s.castigator === 0 ? 'Ai scăpat de toate cărțile! 🎉' : `${nume[s.castigator]} a scăpat primul de cărți.`, s.castigator === 0 ? 'bravo' : null);
      deseneaza();
      await pauza(1400);
      return termina(c, st, p, mutari);
    }
    deseneaza();
    if (!tacut) setTimeout(() => !ocupat && s.rand === 0 && kooli.spune(`${descrie(s.ultima)} ${sfat()}`), 400);
  };
  U.pagina(bara('🎴 Macao', iesire(c, st, p, () => mutari), ceas.pill), kooli, h('div', { class: 'ck-masa macao' }, adversari, centru, mana, actiuni), modal);
  deseneaza();
}

// ---------------------------------------------------------------- 7️⃣ Șeptică
function joacaSeptica(c, st, p) {
  const s = C.septicaNou(p.seed, p.opt.nivel, p.opt.incepe);
  const mutari = [];
  let ocupat = false;
  const ceas = (p.ceas = U.cronometruJoc(c, st.ramas, () => (st.ramas = 0)));
  const kooli = vorbitor(PERS.Kooli, 'Kooli', s.rand === 0 ? 'Începi tu! Pune o carte.' : 'Încep eu.');
  const sus = h('div', { class: 'ck-adversar rand-sus' });
  const masa = h('div', { class: 'ck-masa-sep' });
  const info = h('div', { class: 'ck-scor' });
  const mana = h('div', { class: 'ck-mana' });
  const actiuni = h('div', { class: 'ck-actiuni' });
  const modal = h('div', { class: 'ck-modal', style: { display: 'none' } });
  const deseneaza = () => {
    rc(sus, imgEmotie(PERS.Kooli, 'salut', 44), h('b', {}, 'Kooli'), h('div', { class: 'ck-evantai' }, ...s.maini[1].map(() => carteEl(null, { mic: true }))), h('small', {}, `levate: ${s.levate[1].length / 2 | 0}`));
    rc(masa, ...(s.masa.length ? s.masa.map((x) => h('div', { class: `ck-pe-masa ${x.p ? 'k' : 'eu'}` }, carteEl(x.c), h('small', {}, x.p ? 'Kooli' : 'tu')))
      : s.levata ? s.levata.carti.map((x) => carteEl(x, { mic: true, cls: 'pleaca' })) : [h('small', { class: 'ck-gol' }, 'masa e goală')]));
    rc(info, h('span', {}, `🂠 teanc: ${s.talon.length}`), h('span', {}, `🧒 levatele tale: ${s.levate[0].length} cărți`));
    const randul = s.rand === 0 && !s.gata && !ocupat;
    const poate = randul ? C.septicaPoate(s) : { carti: [] };
    rc(mana, ...s.maini[0].map((x) => carteEl(x, { buna: poate.carti.includes(x), onclick: poate.carti.includes(x) ? () => muta({ t: 'pune', c: x }) : null })));
    mana.classList.toggle('randul', randul);
    rc(actiuni, ...(randul && poate.opresc ? [h('button', { class: 'f-btn alb', onclick: () => muta({ t: 'opresc' }) }, '✋ Mă opresc')] : [h('small', { class: 'ck-asteapta' }, !randul && !s.gata ? 'Acum joacă Kooli…' : '')]));
  };
  const sfat = () => {
    if (s.faza === 'start') return 'E rândul tău să începi: pune o carte.';
    const pr = s.prim === '7' ? '7' : C.NUME_RANG[s.prim] || s.prim;
    if (s.faza === 'continua') return `Kooli a tăiat! Poți tăia înapoi cu ${s.prim === '7' ? 'un 7' : `un ${pr} sau un 7`}, ori te oprești și levata e a lui.`;
    const pct = s.masa.reduce((a, x) => a + C.punctSeptica(x.c), 0);
    return `Taie cu ${s.prim === '7' ? 'un 7' : `un ${pr} sau un 7`}${pct ? ` (pe masă ${pct === 1 ? 'e un punct' : `sunt ${pct} puncte`}!)` : ''}, sau pune altă carte și levata rămâne a lui Kooli.`;
  };
  const dupa = (u) => {
    if (s.levata) {
      const l = s.levata;
      return `${l.cine ? 'Kooli ia' : 'Iei tu'} levata${l.puncte ? ` cu ${l.puncte} ${l.puncte === 1 ? 'punct' : 'puncte'}` : ''}.`;
    }
    if (u.t === 'opresc') return '';
    return `${u.i ? 'Kooli a pus' : 'Ai pus'} ${C.numeCarte(u.c)}${u.taie ? ' și a tăiat!' : '.'}`;
  };
  const muta = async (m) => {
    if (ocupat) return;
    ocupat = true;
    if (m) {
      C.septicaMuta(s, m);
      mutari.push(m);
      kooli.spune(dupa(s.ultima), s.levata?.cine === 0 && s.levata.puncte ? 'bravo' : null);
      deseneaza();
      await pauza(s.levata ? 1500 : 700);
    }
    while (!s.gata && s.rand !== 0) {
      deseneaza();
      await pauza(800);
      C.septicaMuta(s, C.septicaAI(s));
      kooli.spune(dupa(s.ultima));
      deseneaza();
      await pauza(s.levata ? 1500 : 700);
    }
    ocupat = false;
    deseneaza();
    if (s.gata) return numara();
    kooli.spune(sfat(), s.faza === 'continua' ? 'curios' : null);
  };
  // la final: copilul își numără punctele din levate
  const numara = () => {
    const ale = s.levate[0];
    const v = [...new Set([s.puncte[0], s.puncte[0] + 1, Math.max(0, s.puncte[0] - 1), s.puncte[0] + 2])].slice(0, 3).sort((a, b) => a - b);
    modal.style.display = '';
    rc(modal, h('div', { class: 'ck-modal-card' }, h('h3', {}, 'Câte puncte ai?'), h('p', { class: 'ck-mic' }, 'Numără zecii și așii din levatele tale. Fiecare valorează un punct.'),
      h('div', { class: 'ck-levate' }, ...ale.map((x) => carteEl(x, { mic: true, cls: C.punctSeptica(x) ? 'punct' : '' }))),
      h('div', { class: 'ck-variante' }, ...v.map((x) => h('button', { class: 'f-btn', onclick: () => ((modal.style.display = 'none'), termina(c, st, p, mutari, { puncte: x })) }, String(x))))));
  };
  U.pagina(bara('7️⃣ Șeptică', iesire(c, st, p, () => mutari), ceas.pill), kooli, h('div', { class: 'ck-masa septica' }, sus, masa, info, mana, actiuni), modal);
  deseneaza();
  if (s.rand !== 0) muta(null);
}

// ---------------------------------------------------------------- 🌈 Patru culori
function joacaPatru(c, st, p) {
  const s = C.patruNou(p.seed, p.opt.jucatori, p.opt.nivel, p.opt.fel);
  const nume = ['Tu', ...C.JUCATORI.slice(0, s.n - 1)];
  const mici = s.fel === 'mici';
  const mutari = [];
  let strig = false;
  let raspuns = null; // răspunsul la întrebarea celor mici, din tura asta
  let ocupat = false;
  const ceas = (p.ceas = U.cronometruJoc(c, st.ramas, () => (st.ramas = 0)));
  const kooli = vorbitor(PERS.Kooli, 'Kooli', 'Începi tu! Pune o carte de aceeași culoare sau cu același număr.');
  const adversari = h('div', { class: 'ck-adversari' });
  const centru = h('div', { class: 'ck-centru' });
  const mana = h('div', { class: 'ck-mana' });
  const actiuni = h('div', { class: 'ck-actiuni' });
  const modal = h('div', { class: 'ck-modal', style: { display: 'none' } });
  const fete = []; // pozele personajelor, ca să le arătăm emoția

  const deschide = (...x) => ((modal.style.display = ''), rc(modal, h('div', { class: 'ck-modal-card' }, ...x)));
  const inchide = () => (modal.style.display = 'none');
  const cul = (k) => C.PATRU_CULORI[k];
  const emotie = (i, stare) => i > 0 && fete[i - 1] && arataEmotie(fete[i - 1], PERS[nume[i]], stare, { apoi: 2000 });
  const descrie = (u) => {
    const cine = nume[u.i];
    if (u.t === 'pune') {
      let t = `${cine} ${u.i ? 'a pus' : 'ai pus'} ${C.patruNume(u.c)}`;
      const v = C.pVal(u.c);
      if (u.cul) t += ` și ${u.i ? 'a ales' : 'ai ales'} ${cul(u.cul).nume} ${cul(u.cul).semn}`;
      if (v === 'D' || v === 'P') t += `: ${s.penal} ${s.penal === 1 ? 'carte' : 'cărți'} de luat`;
      if (u.sens && s.n > 2) t += ': jocul merge în sensul celălalt';
      if (u.sare != null && !s.gata) t += u.sare === u.i ? `: ${u.i ? `${cine} mai joacă o dată` : 'mai joci o dată'}` : `: ${u.sare ? `${nume[u.sare]} stă` : 'tu stai'} o tură`;
      t += '.';
      if (u.strig) t += ' „Ultima carte!” 📣';
      if (u.uitat) t += u.i ? ` ${cine} a uitat să spună „Ultima carte!” și ia două cărți.` : ' Ai uitat să spui „Ultima carte!”, așa că iei două cărți.';
      return t;
    }
    if (u.t === 'ia') return `${cine} ${u.i ? 'a luat' : 'ai luat'} ${u.k} ${u.k === 1 ? 'carte' : 'cărți'} și ${u.i ? 'stă' : 'stai'} o tură.`;
    return `${cine} ${u.i ? 'a tras' : 'ai tras'} o carte.`;
  };
  const sfat = () => {
    if (s.penal > 0) return `Ai de luat ${s.penal} cărți. Dacă ai „Ia două” sau „Ia patru”, o pui și cărțile merg mai departe.`;
    const bune = s.maini[0].filter((x) => C.patruMerge(s, x));
    if (!bune.length) return 'N-ai ce pune. Ia o carte din teanc.';
    const k = C.patruCuloare(s);
    const v = C.pVal(C.patruSus(s));
    return `Pune o carte ${cul(k).nume} ${cul(k).semn}${s.cul || !/^\d$/.test(v) ? '' : ` sau un ${v}`}${mici ? '' : ', ori o carte curcubeu'}.`;
  };
  const deseneaza = () => {
    fete.length = 0;
    rc(adversari, ...nume.slice(1).map((n, k) => {
      const img = imgEmotie(PERS[n], 'salut', 44);
      fete.push(img);
      return h('div', { class: `ck-adversar${s.rand === k + 1 ? ' rand' : ''}` },
        img, h('b', {}, n), h('div', { class: 'ck-evantai' }, ...s.maini[k + 1].slice(0, 8).map(() => carteCulEl(null, { mic: true }))), h('small', {}, `${s.maini[k + 1].length} ${s.maini[k + 1].length === 1 ? 'carte' : 'cărți'}`));
    }));
    const k = C.patruCuloare(s);
    rc(centru,
      h('div', { class: 'ck-teanc' }, carteCulEl(null), h('small', {}, `teanc: ${s.talon.length}`)),
      h('div', { class: 'ck-jos' }, carteCulEl(C.patruSus(s), { cls: 'intra' }), s.cul ? h('span', { class: `ck-culoare cp-${k}` }, `Culoarea: ${cul(k).nume} ${cul(k).semn}`) : null),
      s.n > 2 ? h('div', { class: 'cp-sens', title: 'Sensul jocului' }, s.dir > 0 ? '🔃' : '🔄') : null,
      s.penal ? h('div', { class: 'ck-alerta' }, `🃏 +${s.penal}`) : null);
    const randul = s.rand === 0 && !s.gata && !ocupat && !(C.patruIntrebare(s) && raspuns == null);
    rc(mana, ...s.maini[0].map((x) => carteCulEl(x, { buna: randul && C.patruMerge(s, x), onclick: randul && C.patruMerge(s, x) ? () => pune(x) : null })));
    mana.classList.toggle('randul', randul);
    rc(actiuni, ...(randul ? [
      s.penal > 0 ? h('button', { class: 'f-btn', onclick: ia }, 'Iau cărțile')
        : h('button', { class: 'f-btn alb', onclick: () => muta({ t: 'trage' }) }, '🂠 Iau o carte'),
      s.maini[0].length === 2 && s.penal === 0 ? h('button', { class: `f-btn ck-macao${strig ? ' apasat' : ''}`, onclick: () => ((strig = !strig), deseneaza()) }, strig ? '📣 Ultima carte! ✅' : '📣 Ultima carte!') : null,
    ] : [h('small', { class: 'ck-asteapta' }, s.gata || s.rand === 0 ? '' : `Acum joacă ${nume[s.rand]}…`)]));
    if (s.rand === 0 && !s.gata && !ocupat && C.patruIntrebare(s) && raspuns == null) {
      rc(actiuni, h('button', { class: 'f-btn', onclick: () => intreaba() }, '❓ Răspunde-i lui Kooli'));
    }
  };
  // la cei mici: înainte de mutare, Kooli întreabă ce culoare / ce număr are cartea de jos
  const intreaba = () => {
    const q = C.patruIntrebare(s);
    if (!q || raspuns != null) return;
    const sus = C.patruSus(s);
    const bun = (x) => {
      raspuns = x;
      inchide();
      deseneaza();
      const ok = String(x) === q.corect;
      kooli.spune(ok ? `Corect! ${q.fel === 'culoare' ? `E ${cul(q.corect).nume} ${cul(q.corect).semn}` : `E ${q.corect}`}. Acum pune o carte.` : `Hmm, uite: ${q.fel === 'culoare' ? `e ${cul(q.corect).nume} ${cul(q.corect).semn}` : `e ${q.corect}`}. Acum pune o carte.`, ok ? 'bravo' : 'ganditor');
    };
    if (q.fel === 'culoare') {
      return deschide(h('h3', {}, 'Ce culoare are cartea de jos?'), carteCulEl(sus),
        h('div', { class: 'ck-culori' }, ...C.PATRU_ORDINE.map((x) => h('button', { class: `ck-cul cp-alege cp-${x}`, onclick: () => bun(x) }, h('b', {}, cul(x).semn), h('small', {}, cul(x).nume)))));
    }
    const n = Number(q.corect);
    const v = [...new Set([n, n === 5 ? 3 : n + 1, n === 0 ? 2 : n - 1])].sort((a, b) => a - b);
    return deschide(h('h3', {}, 'Ce număr e pe cartea de jos?'), carteCulEl(sus),
      h('div', { class: 'ck-variante' }, ...v.map((x) => h('button', { class: 'f-btn', onclick: () => bun(String(x)) }, String(x)))));
  };
  const pune = (x) => {
    if (C.esteCurcubeu(x)) {
      return deschide(h('h3', {}, 'Ce culoare alegi?'), h('div', { class: 'ck-culori' }, ...C.PATRU_ORDINE.map((k) => h('button', { class: `ck-cul cp-alege cp-${k}`, onclick: () => (inchide(), muta({ t: 'pune', c: x, cul: k, strig })) }, h('b', {}, cul(k).semn), h('small', {}, cul(k).nume)))),
        h('button', { class: 'f-btn alb mic', onclick: inchide }, 'Renunț'));
    }
    muta({ t: 'pune', c: x, strig });
  };
  const ia = () => {
    const k = s.penal;
    const v = [...new Set([k, k + 2, Math.max(1, k - 2), k + 1])].slice(0, 3).sort((a, b) => a - b);
    const puse = [];
    let n = 0;
    for (const x of [...s.jos].reverse()) {
      if (n >= k) break;
      const r = C.pVal(x);
      if (r !== 'D' && r !== 'P') break;
      puse.unshift(x);
      n += r === 'D' ? 2 : 4;
    }
    const socot = puse.map((x) => (C.pVal(x) === 'D' ? 2 : 4)).join(' + ');
    deschide(h('h3', {}, 'Câte cărți iei?'), rand(...puse.map((x) => carteCulEl(x, { mic: true }))), h('p', { class: 'ck-mic' }, '„Ia două” înseamnă 2 cărți, „Ia patru” înseamnă 4. Adună-le!'),
      h('div', { class: 'ck-variante' }, ...v.map((x) => h('button', { class: 'f-btn', onclick: () => {
        inchide();
        kooli.spune(x === k ? `Corect! ${puse.length > 1 ? `${socot} = ${k}. ` : ''}Iei ${k} cărți.` : `Hmm, ${puse.length > 1 ? `${socot} = ${k}` : `sunt ${k}`}. Iei ${k} cărți.`, x === k ? 'bravo' : 'ganditor');
        muta({ t: 'ia', r: x }, true);
      } }, String(x)))));
  };
  const muta = async (m, tacut = false) => {
    if (ocupat) return;
    ocupat = true;
    const mut = C.patruIntrebare(s) ? { ...m, q: raspuns } : m;
    C.patruMuta(s, mut);
    mutari.push(mut);
    strig = false;
    raspuns = null;
    if (!tacut || s.ultima.uitat) kooli.spune(descrie(s.ultima), s.ultima.uitat ? 'ganditor' : s.ultima.strig ? 'bravo' : null);
    deseneaza();
    await pauza(tacut ? 1500 : 700);
    while (!s.gata && s.rand !== 0) {
      deseneaza();
      await pauza(900);
      const i = s.rand;
      C.patruMuta(s, C.patruAI(s));
      kooli.spune(descrie(s.ultima), s.ultima.t === 'pune' && C.PATRU_SEMNE[C.pVal(s.ultima.c)] && i === 1 ? 'curios' : null);
      deseneaza();
      if (s.ultima.t === 'pune' && s.ultima.strig) emotie(i, 'fericit');
      if (s.ultima.t === 'ia') emotie(i, 'ganditor');
      await pauza(700);
    }
    ocupat = false;
    if (s.gata) {
      kooli.spune(s.castigator === 0 ? 'Ai scăpat de toate cărțile! 🎉' : `${nume[s.castigator]} a scăpat primul de cărți.`, s.castigator === 0 ? 'bravo' : null);
      deseneaza();
      if (s.castigator > 0) emotie(s.castigator, 'bravo');
      await pauza(1400);
      return numara();
    }
    deseneaza();
    if (!tacut) setTimeout(() => !ocupat && s.rand === 0 && kooli.spune(`${descrie(s.ultima)} ${sfat()}`), 400);
    setTimeout(() => !ocupat && s.rand === 0 && intreaba(), tacut ? 200 : 900);
  };
  // la final: copilul numără cărțile (cei mici) sau adună punctele (școlarii) rămase în mână
  const numara = () => {
    const n = C.patruNumarare(s);
    const v = [...new Set([n.valoare, n.valoare + (mici ? 1 : 10), Math.max(0, n.valoare - (mici ? 1 : 5)), n.valoare + 2])].slice(0, 3).sort((a, b) => a - b);
    const a = n.cui ? 'în mâna lui Kooli' : 'în mâna ta';
    deschide(h('h3', {}, mici ? `Câte cărți au rămas ${a}?` : `Câte puncte au rămas ${a}?`),
      h('p', { class: 'ck-mic' }, mici ? 'Numără-le cu degetul, una câte una.' : 'Numerele valorează cât scrie pe ele, cărțile cu semne 10, cele curcubeu 20. Adună-le!'),
      h('div', { class: 'ck-levate' }, ...n.carti.map((x) => h('div', { class: 'cp-cu-puncte' }, carteCulEl(x, { mic: true }), mici ? null : h('small', {}, String(C.patruPuncte(x)))))),
      h('div', { class: 'ck-variante' }, ...v.map((x) => h('button', { class: 'f-btn', onclick: () => (inchide(), termina(c, st, p, mutari, { puncte: x })) }, String(x)))));
  };
  U.pagina(bara('🌈 Patru culori', iesire(c, st, p, () => mutari), ceas.pill), kooli, h('div', { class: 'ck-masa patru' }, adversari, centru, mana, actiuni), modal);
  deseneaza();
  setTimeout(intreaba, 600);
}
