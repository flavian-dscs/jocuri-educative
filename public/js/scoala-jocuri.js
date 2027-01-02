// 🎓 Școala jocurilor lui Kooli: jocurile clasice pe care le joacă toată lumea (domino, sudoku, apoi moara, damele, mancala…),
// învățate de copil cu Kooli, nu cu părintele (și 🧩 integramele, cuvinte încrucișate pe clase și materii; 🏝️ Kooliland,
// jocul de logică cu Kooli, în public/js/kooliland/). Fiecare joc are același drum: 📜 „Cum se joacă?” (lecțiile pas cu pas,
// prima dată singure) → joc cu Kooli pe 3 niveluri → joc cu familia pe același telefon → insigna jocului.
// Serverul: server/scoala-jocuri.js (rejoacă partida, dă bănuții cu plafon pe zi, ca la cărți).
import { h } from './ui.js';
import { imgEmotie } from './emotii.js';

let U = null;
function incarcaCss() {
  if (document.querySelector('link[href="/css/scoala-jocuri.css"]')) return;
  document.head.append(h('link', { rel: 'stylesheet', href: '/css/scoala-jocuri.css' }));
}

// jocurile școlii: cele gata și cele pe care Kooli le pregătește (în ordinea din docs/analiza-piata/scoala-jocurilor.md)
const JOCURI = [
  { id: 'domino', nume: 'Domino', scurt: 'Potrivești bulinele și numeri punctele', pentru: '5–10 ani', gata: true },
  { id: 'sudoku', nume: 'Sudoku', scurt: 'Numere care nu se repetă: de la 4 × 4 la 9 × 9', pentru: '5–10 ani', gata: true, faraFamilie: true },
  { id: 'integrame', nume: 'Integrame', scurt: 'Cuvinte încrucișate pe clase și materii, 50 de niveluri', pentru: '5–10 ani', gata: true, faraFamilie: true },
  { id: 'kooliland', nume: 'Kooliland', scurt: 'Găsești locul lui Kooli pe fiecare rând, coloană și zonă', pentru: '5–10 ani', gata: true, faraFamilie: true },
  { id: 'moara', nume: 'Moara', scurt: 'Faci rânduri de câte trei și scoți piesele celuilalt', pentru: '6–10 ani', gata: true },
  { id: 'mancala', nume: 'Mancala', scurt: 'Semințe numărate din groapă în groapă', pentru: '5–10 ani', gata: true },
  { id: 'patratele', nume: 'Pătrățelele', scurt: 'Închizi pătrățele cu linii', pentru: '5–10 ani', gata: true },
  { id: 'dame', nume: 'Damele', scurt: 'Sari peste piesele celuilalt și fă-ți dame', pentru: 'clasele I–IV', gata: true },
  { id: 'cinci', nume: 'Cinci la rând', scurt: 'Faci primul un rând de cinci piese', pentru: '6–10 ani', gata: true },
  { id: 'perechi', nume: 'Perechi', scurt: 'Întorci câte două cărți și ții minte desenele', pentru: '5–10 ani', gata: true },
  { id: 'table', nume: 'Table', scurt: 'Jocul bunicilor, cu zaruri' },
  { id: 'codul', nume: 'Codul culorilor', scurt: 'Ghicești culorile ascunse' },
  { id: 'rastoarna', nume: 'Răstoarnă culorile', scurt: 'Întorci piesele celuilalt' },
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
  if (id === 'kooliland') {
    const { koolilandEcran } = await import('./kooliland/acasa.mjs');
    return koolilandEcran(c, st, U);
  }
  if (id === 'integrame') {
    const { integrameEcran } = await import('./integrame.js');
    return integrameEcran(c, st, U);
  }
  // jocurile de masă în doi: drumul comun e în scoala-tabla.js
  const TABLA = {
    moara: () => import('./moara.js').then((m) => m.MOARA),
    mancala: () => import('./mancala.js').then((m) => m.MANCALA),
    patratele: () => import('./patratele.js').then((m) => m.PATRATELE),
    dame: () => import('./dame.js').then((m) => m.DAME),
    cinci: () => import('./cinci.js').then((m) => m.CINCI),
    perechi: () => import('./perechi.js').then((m) => m.PERECHI),
  };
  if (TABLA[id]) {
    const [{ tablaEcran }, G] = await Promise.all([import('./scoala-tabla.js'), TABLA[id]()]);
    return tablaEcran(c, st, U, G);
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
      j.id === 'kooliland' ? h('span', { class: 'sj-joc-ic kl-joc-ic' }, h('img', { src: U.pozaKooli(c), alt: '', width: 54, height: 54 })) : h('span', { class: 'sj-joc-ic', html: ICON[j.id] || '' }),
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
      h('p', { class: 'sj-mic' }, `Când joci cu Kooli, primești bănuți dacă numeri bine, dacă câștigi și pentru fiecare Sudoku, integramă sau insulă din Kooliland rezolvată. Azi mai poți primi bănuți la ${ramase} ${ramase === 1 ? 'partidă' : 'partide'}. Partidele cu familia sunt de plăcere.`),
      st.testare ? h('p', { class: 'sj-mic' }, '🧪 Pe perioada testării, toate jocurile sunt deschise.') : null),
  );
}

// iconițele jocurilor (desenate, fără imagini)
const ICON = {
  perechi: '<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(-10 30 50)"><rect x="10" y="20" width="40" height="56" rx="8" fill="#fffdf5" stroke="#334155" stroke-width="4"/><text x="30" y="58" font-size="26" text-anchor="middle">🍎</text></g><g transform="rotate(10 70 50)"><rect x="50" y="20" width="40" height="56" rx="8" fill="#fffdf5" stroke="#334155" stroke-width="4"/><text x="70" y="58" font-size="26" text-anchor="middle">🍎</text></g></svg>',
  cinci: '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="6" y="6" width="88" height="88" rx="12" fill="#fde7c2" stroke="#d6a35c" stroke-width="4"/><g stroke="#d6a35c" stroke-width="2"><path d="M6 23H94M6 41H94M6 59H94M6 77H94M23 6V94M41 6V94M59 6V94M77 6V94"/></g><rect x="8" y="42" width="84" height="16" rx="8" fill="#fde047"/><g stroke="#94a3b8" stroke-width="2" fill="#fffdf5"><circle cx="14" cy="50" r="7"/><circle cx="32" cy="50" r="7"/><circle cx="50" cy="50" r="7"/><circle cx="68" cy="50" r="7"/><circle cx="86" cy="50" r="7"/></g><g fill="#1e293b"><circle cx="32" cy="32" r="7"/><circle cx="68" cy="68" r="7"/><circle cx="50" cy="14" r="7"/></g></svg>',
  dame: '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="6" y="6" width="88" height="88" rx="10" fill="#fde7c2"/><g fill="#92400e"><rect x="28" y="6" width="22" height="22"/><rect x="72" y="6" width="22" height="22"/><rect x="6" y="28" width="22" height="22"/><rect x="50" y="28" width="22" height="22"/><rect x="28" y="50" width="22" height="22"/><rect x="72" y="50" width="22" height="22"/><rect x="6" y="72" width="22" height="22"/><rect x="50" y="72" width="22" height="22"/></g><circle cx="39" cy="17" r="8" fill="#334155" stroke="#0f172a" stroke-width="2"/><circle cx="61" cy="39" r="8" fill="#334155" stroke="#0f172a" stroke-width="2"/><circle cx="17" cy="83" r="8" fill="#fffdf5" stroke="#94a3b8" stroke-width="2"/><circle cx="39" cy="61" r="8" fill="#fffdf5" stroke="#94a3b8" stroke-width="2"/><text x="39" y="66" font-size="9" text-anchor="middle">👑</text></svg>',
  patratele: '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="6" y="6" width="88" height="88" rx="14" fill="#fffdf5"/><rect x="20" y="20" width="30" height="30" rx="4" fill="#bbf7d0"/><rect x="50" y="50" width="30" height="30" rx="4" fill="#ddd6fe"/><g stroke-width="6" stroke-linecap="round"><path d="M20 20H50V50H20Z" stroke="#16a34a" fill="none"/><path d="M50 50H80V80H50" stroke="#7c3aed" fill="none"/><path d="M80 20V50" stroke="#16a34a"/></g><g fill="#334155"><circle cx="20" cy="20" r="5"/><circle cx="50" cy="20" r="5"/><circle cx="80" cy="20" r="5"/><circle cx="20" cy="50" r="5"/><circle cx="50" cy="50" r="5"/><circle cx="80" cy="50" r="5"/><circle cx="20" cy="80" r="5"/><circle cx="50" cy="80" r="5"/><circle cx="80" cy="80" r="5"/></g></svg>',
  mancala: '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="6" y="18" width="88" height="64" rx="30" fill="#a16207"/><ellipse cx="50" cy="30" rx="30" ry="8" fill="#fef3c7"/><ellipse cx="50" cy="70" rx="30" ry="8" fill="#fef3c7"/><g fill="#fde68a"><circle cx="30" cy="50" r="9"/><circle cx="50" cy="50" r="9"/><circle cx="70" cy="50" r="9"/></g><g fill="#65a30d"><circle cx="27" cy="49" r="3"/><circle cx="33" cy="52" r="3"/><circle cx="50" cy="50" r="3"/><circle cx="68" cy="48" r="3"/><circle cx="73" cy="52" r="3"/><circle cx="44" cy="70" r="3"/><circle cx="52" cy="71" r="3"/><circle cx="60" cy="69" r="3"/></g></svg>',
  moara: '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="12" fill="#fde7c2"/><g fill="none" stroke="#92400e" stroke-width="4"><rect x="12" y="12" width="76" height="76"/><rect x="27" y="27" width="46" height="46"/><rect x="40" y="40" width="20" height="20"/><path d="M50 12V40M50 60V88M12 50H40M60 50H88"/></g><g stroke-width="3"><circle cx="12" cy="12" r="8" fill="#fffdf5" stroke="#334155"/><circle cx="50" cy="12" r="8" fill="#fffdf5" stroke="#334155"/><circle cx="88" cy="12" r="8" fill="#fffdf5" stroke="#334155"/><circle cx="27" cy="73" r="8" fill="#334155" stroke="#0f172a"/><circle cx="73" cy="50" r="8" fill="#334155" stroke="#0f172a"/></g></svg>',
  integrame: '<svg viewBox="0 0 100 100" aria-hidden="true"><g font-family="Arial, sans-serif" font-weight="900" font-size="19" text-anchor="middle"><g fill="#fffdf5" stroke="#334155" stroke-width="3"><rect x="8" y="12" width="21" height="21" rx="4"/><rect x="29" y="12" width="21" height="21" rx="4"/><rect x="50" y="12" width="21" height="21" rx="4"/><rect x="71" y="12" width="21" height="21" rx="4"/><rect x="50" y="33" width="21" height="21" rx="4"/><rect x="50" y="54" width="21" height="21" rx="4"/><rect x="29" y="75" width="21" height="21" rx="4" fill="#fde68a"/><rect x="50" y="75" width="21" height="21" rx="4"/><rect x="71" y="75" width="21" height="21" rx="4"/></g><text x="18.5" y="29" fill="#2563eb">C</text><text x="39.5" y="29" fill="#2563eb">A</text><text x="60.5" y="29" fill="#db2777">S</text><text x="81.5" y="29" fill="#2563eb">Ă</text><text x="60.5" y="50" fill="#db2777">O</text><text x="60.5" y="71" fill="#db2777">A</text><text x="39.5" y="92" fill="#16a34a">U</text><text x="60.5" y="92" fill="#16a34a">R</text><text x="81.5" y="92" fill="#16a34a">S</text></g></svg>',
  sudoku: '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="8" y="8" width="84" height="84" rx="10" fill="#fffdf5" stroke="#334155" stroke-width="4"/><rect x="10" y="10" width="40" height="40" rx="8" fill="#fde68a"/><g stroke="#cbd5e1" stroke-width="2"><line x1="29" y1="10" x2="29" y2="90"/><line x1="71" y1="10" x2="71" y2="90"/><line x1="10" y1="29" x2="90" y2="29"/><line x1="10" y1="71" x2="90" y2="71"/></g><g stroke="#334155" stroke-width="4"><line x1="50" y1="10" x2="50" y2="90"/><line x1="10" y1="50" x2="90" y2="50"/></g><g font-family="Arial, sans-serif" font-weight="900" font-size="17" text-anchor="middle"><text x="20" y="26" fill="#2563eb">1</text><text x="40" y="46" fill="#16a34a">2</text><text x="61" y="26" fill="#dc2626">3</text><text x="81" y="67" fill="#7c3aed">4</text><text x="20" y="88" fill="#7c3aed">4</text><text x="61" y="88" fill="#2563eb">1</text></g></svg>',
  domino: '<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(-14 50 50)"><rect x="28" y="6" width="44" height="88" rx="9" fill="#fffdf5" stroke="#334155" stroke-width="4"/><line x1="34" y1="50" x2="66" y2="50" stroke="#94a3b8" stroke-width="3"/><circle cx="40" cy="18" r="5" fill="#2563eb"/><circle cx="60" cy="38" r="5" fill="#2563eb"/><circle cx="50" cy="28" r="5" fill="#2563eb"/><circle cx="40" cy="62" r="5" fill="#dc2626"/><circle cx="60" cy="62" r="5" fill="#dc2626"/><circle cx="40" cy="82" r="5" fill="#dc2626"/><circle cx="60" cy="82" r="5" fill="#dc2626"/></g></svg>',
};
