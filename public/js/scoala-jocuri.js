// 🎓 Școala jocurilor lui Kooli: jocurile clasice pe care le joacă toată lumea (domino, sudoku, apoi moara, damele, mancala…),
// învățate de copil cu Kooli, nu cu părintele (și 🧩 integramele, cuvinte încrucișate pe clase și materii). Fiecare joc are același drum: 📜 „Cum se joacă?” (lecțiile pas cu pas,
// prima dată singure) → joc cu Kooli pe 3 niveluri → joc cu familia pe același telefon → insigna jocului.
// Serverul: server/scoala-jocuri.js (rejoacă partida, dă bănuții cu plafon pe zi, ca la cărți).
import { h } from './ui.js';
import { imgEmotie } from './emotii.js';

let U = null;
function incarcaCss() {
  if (document.querySelector('link[href="/css/scoala-jocuri.css"]')) return;
  document.head.append(h('link', { rel: 'stylesheet', href: '/css/scoala-jocuri.css' }));
}

// jocurile școlii: cele gata și cele pe care Kooli le pregătește (în ordinea din docs/analiza: scoala-jocurilor)
const JOCURI = [
  { id: 'domino', nume: 'Domino', scurt: 'Potrivești bulinele și numeri punctele', pentru: '5–10 ani', gata: true },
  { id: 'sudoku', nume: 'Sudoku', scurt: 'Numere care nu se repetă: de la 4 × 4 la 9 × 9', pentru: '5–10 ani', gata: true, faraFamilie: true },
  { id: 'integrame', nume: 'Integrame', scurt: 'Cuvinte încrucișate pe clase și materii, 50 de niveluri', pentru: '5–10 ani', gata: true, faraFamilie: true },
  { id: 'moara', nume: 'Moara', scurt: 'Faci rânduri de câte trei', pentru: 'clasele I–IV' },
  { id: 'dame', nume: 'Damele', scurt: 'Sari peste piesele celuilalt', pentru: 'clasele I–IV' },
  { id: 'mancala', nume: 'Mancala', scurt: 'Semințe numărate din groapă în groapă', pentru: '5–10 ani' },
  { id: 'patratele', nume: 'Pătrățelele', scurt: 'Închizi pătrățele cu linii', pentru: '5–10 ani' },
];

/** Ecranul Școlii jocurilor. unelte: aceleași ca la cărți (pagina, api, acasa, card, eroare, confetti, cronometruJoc, gataPeAzi, personajKooli, spune). */
export async function scoalaJocuriEcran(c, unelte) {
  U = { ...unelte, inapoi: () => scoalaJocuriEcran(c, unelte) };
  incarcaCss();
  U.pagina(U.card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let st;
  try {
    st = await U.api(`/copii/${c.id}/scoala-jocuri`);
  } catch (e) {
    return U.pagina(U.card(U.eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => U.acasa(c) }, '← Înapoi'))));
  }
  hub(c, st);
}

const deschide = async (c, st, id) => {
  if (st.ramas === 0) return U.gataPeAzi(c);
  if (id === 'domino') {
    const { dominoEcran } = await import('./domino.js');
    return dominoEcran(c, st, U);
  }
  if (id === 'sudoku') {
    const { sudokuEcran } = await import('./sudoku.js');
    return sudokuEcran(c, st, U);
  }
  if (id === 'integrame') {
    const { integrameEcran } = await import('./integrame.js');
    return integrameEcran(c, st, U);
  }
};

function hub(c, st) {
  const kooliImg = imgEmotie(U.personajKooli(c), 'salut', 60, { apoi: 3000 });
  const jucat = st.jocuri.some((j) => j.jucate || j.familie);
  const kooli = h('div', { class: 'sj-vorbitor' }, h('div', { class: 'sj-vorbitor-img' }, kooliImg),
    h('div', { class: 'sj-vorbitor-txt' }, h('b', {}, 'Kooli'), h('div', { class: 'sj-bula' }, jucat
      ? `Bine ai revenit, ${c.first_name}! Ce joc exersăm azi?`
      : `Salut, ${c.first_name}! Aici te învăț jocurile pe care le joacă toată lumea. Îți arăt cum se joacă, apoi jucăm împreună, iar la final îi poți învăța și pe cei de acasă!`)));
  const stare = (x, j) => {
    if (!x) return null;
    // Kooli apare cu poza lui (niciodată ca emoji)
    const pozaK = () => h('img', { class: 'sj-drum-kooli', src: U.pozaKooli(c), alt: '', width: 16, height: 16 });
    const pasi = [['📜', 'Cum se joacă?', x.reguli], [pozaK, 'Cu Kooli', x.jucate > 0], j.faraFamilie ? null : ['👨‍👩‍👧', 'Cu familia', x.familie > 0], ['🎖️', 'Insigna', x.insigna > 0]].filter(Boolean);
    return h('span', { class: 'sj-drum' }, ...pasi.map(([ic, t, ok]) => h('span', { class: ok ? 'ok' : '' }, ok ? '✅' : typeof ic === 'function' ? ic() : ic, ` ${t}`)));
  };
  const lista = h('div', { class: 'sj-jocuri' }, ...JOCURI.filter((j) => j.gata).map((j) => {
    const x = st.jocuri.find((y) => y.id === j.id);
    const ins = ['', '🎓', '🥈', '🥇'][x?.insigna || 0];
    return h('button', { class: `sj-joc ${j.id}`, type: 'button', onclick: () => deschide(c, st, j.id) },
      h('span', { class: 'sj-joc-ic', html: ICON[j.id] || '' }),
      h('span', { class: 'txt' }, h('b', {}, j.nume, ins ? ` ${ins}` : ''), h('small', {}, `${j.scurt} · ${j.pentru}`), stare(x, j)));
  }));
  const curand = JOCURI.filter((j) => !j.gata);
  const ramase = Math.max(0, st.pe_zi - st.platite_azi);
  U.pagina(
    h('div', { class: 'f-bara sj-bara' }, h('button', { class: 'f-btn alb mic', onclick: () => U.acasa(c), 'aria-label': 'Înapoi' }, '←'), h('div', { class: 'nume' }, '🎓 Școala jocurilor'), h('div', { class: 'dreapta' }, h('span', { class: 'f-pill sj-bani' }, `💰 ${st.coins}`))),
    kooli,
    lista,
    curand.length ? U.card(h('h3', { class: 'sj-h' }, '🛠️ Kooli pregătește și alte jocuri'), h('div', { class: 'sj-curand' }, ...curand.map((j) => h('span', {}, h('b', {}, j.nume), h('small', {}, j.scurt))))) : null,
    U.card(h('h3', { class: 'sj-h' }, '💰 Bănuți din Școala jocurilor'),
      h('p', { class: 'sj-mic' }, `Când joci cu Kooli, primești bănuți dacă numeri bine, dacă câștigi și pentru fiecare Sudoku sau integramă rezolvată. Azi mai poți primi bănuți la ${ramase} ${ramase === 1 ? 'partidă' : 'partide'}. Partidele cu familia sunt de plăcere.`),
      st.testare ? h('p', { class: 'sj-mic' }, '🧪 Pe perioada testării, toate jocurile sunt deschise.') : null),
  );
}

// iconițele jocurilor (desenate, fără imagini)
const ICON = {
  integrame: '<svg viewBox="0 0 100 100" aria-hidden="true"><g font-family="Arial, sans-serif" font-weight="900" font-size="19" text-anchor="middle"><g fill="#fffdf5" stroke="#334155" stroke-width="3"><rect x="8" y="12" width="21" height="21" rx="4"/><rect x="29" y="12" width="21" height="21" rx="4"/><rect x="50" y="12" width="21" height="21" rx="4"/><rect x="71" y="12" width="21" height="21" rx="4"/><rect x="50" y="33" width="21" height="21" rx="4"/><rect x="50" y="54" width="21" height="21" rx="4"/><rect x="29" y="75" width="21" height="21" rx="4" fill="#fde68a"/><rect x="50" y="75" width="21" height="21" rx="4"/><rect x="71" y="75" width="21" height="21" rx="4"/></g><text x="18.5" y="29" fill="#2563eb">C</text><text x="39.5" y="29" fill="#2563eb">A</text><text x="60.5" y="29" fill="#db2777">S</text><text x="81.5" y="29" fill="#2563eb">Ă</text><text x="60.5" y="50" fill="#db2777">O</text><text x="60.5" y="71" fill="#db2777">A</text><text x="39.5" y="92" fill="#16a34a">U</text><text x="60.5" y="92" fill="#16a34a">R</text><text x="81.5" y="92" fill="#16a34a">S</text></g></svg>',
  sudoku: '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="8" y="8" width="84" height="84" rx="10" fill="#fffdf5" stroke="#334155" stroke-width="4"/><rect x="10" y="10" width="40" height="40" rx="8" fill="#fde68a"/><g stroke="#cbd5e1" stroke-width="2"><line x1="29" y1="10" x2="29" y2="90"/><line x1="71" y1="10" x2="71" y2="90"/><line x1="10" y1="29" x2="90" y2="29"/><line x1="10" y1="71" x2="90" y2="71"/></g><g stroke="#334155" stroke-width="4"><line x1="50" y1="10" x2="50" y2="90"/><line x1="10" y1="50" x2="90" y2="50"/></g><g font-family="Arial, sans-serif" font-weight="900" font-size="17" text-anchor="middle"><text x="20" y="26" fill="#2563eb">1</text><text x="40" y="46" fill="#16a34a">2</text><text x="61" y="26" fill="#dc2626">3</text><text x="81" y="67" fill="#7c3aed">4</text><text x="20" y="88" fill="#7c3aed">4</text><text x="61" y="88" fill="#2563eb">1</text></g></svg>',
  domino: '<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(-14 50 50)"><rect x="28" y="6" width="44" height="88" rx="9" fill="#fffdf5" stroke="#334155" stroke-width="4"/><line x1="34" y1="50" x2="66" y2="50" stroke="#94a3b8" stroke-width="3"/><circle cx="40" cy="18" r="5" fill="#2563eb"/><circle cx="60" cy="38" r="5" fill="#2563eb"/><circle cx="50" cy="28" r="5" fill="#2563eb"/><circle cx="40" cy="62" r="5" fill="#dc2626"/><circle cx="60" cy="62" r="5" fill="#dc2626"/><circle cx="40" cy="82" r="5" fill="#dc2626"/><circle cx="60" cy="82" r="5" fill="#dc2626"/></g></svg>',
};
