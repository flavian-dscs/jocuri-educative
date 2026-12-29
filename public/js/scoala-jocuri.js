// 🎓 Școala jocurilor lui Kooli: jocurile clasice pe care le joacă toată lumea (domino, apoi moara, damele, mancala…),
// învățate de copil cu Kooli, nu cu părintele. Fiecare joc are același drum: 📜 „Cum se joacă?” (lecțiile pas cu pas,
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
};

function hub(c, st) {
  const kooliImg = imgEmotie(U.personajKooli(c), 'salut', 60, { apoi: 3000 });
  const jucat = st.jocuri.some((j) => j.jucate || j.familie);
  const kooli = h('div', { class: 'sj-vorbitor' }, h('div', { class: 'sj-vorbitor-img' }, kooliImg),
    h('div', { class: 'sj-vorbitor-txt' }, h('b', {}, 'Kooli'), h('div', { class: 'sj-bula' }, jucat
      ? `Bine ai revenit, ${c.first_name}! Ce joc exersăm azi?`
      : `Salut, ${c.first_name}! Aici te învăț jocurile pe care le joacă toată lumea. Îți arăt cum se joacă, apoi jucăm împreună, iar la final îi poți învăța și pe cei de acasă!`)));
  const stare = (x) => {
    if (!x) return null;
    // Kooli apare cu poza lui (niciodată ca emoji)
    const pozaK = () => h('img', { class: 'sj-drum-kooli', src: U.pozaKooli(c), alt: '', width: 16, height: 16 });
    const pasi = [['📜', 'Cum se joacă?', x.reguli], [pozaK, 'Cu Kooli', x.jucate > 0], ['👨‍👩‍👧', 'Cu familia', x.familie > 0], ['🎖️', 'Insigna', x.insigna > 0]];
    return h('span', { class: 'sj-drum' }, ...pasi.map(([ic, t, ok]) => h('span', { class: ok ? 'ok' : '' }, ok ? '✅' : typeof ic === 'function' ? ic() : ic, ` ${t}`)));
  };
  const lista = h('div', { class: 'sj-jocuri' }, ...JOCURI.filter((j) => j.gata).map((j) => {
    const x = st.jocuri.find((y) => y.id === j.id);
    const ins = ['', '🎓', '🥈', '🥇'][x?.insigna || 0];
    return h('button', { class: `sj-joc ${j.id}`, type: 'button', onclick: () => deschide(c, st, j.id) },
      h('span', { class: 'sj-joc-ic', html: ICON[j.id] || '' }),
      h('span', { class: 'txt' }, h('b', {}, j.nume, ins ? ` ${ins}` : ''), h('small', {}, `${j.scurt} · ${j.pentru}`), stare(x)));
  }));
  const curand = JOCURI.filter((j) => !j.gata);
  const ramase = Math.max(0, st.pe_zi - st.platite_azi);
  U.pagina(
    h('div', { class: 'f-bara sj-bara' }, h('button', { class: 'f-btn alb mic', onclick: () => U.acasa(c), 'aria-label': 'Înapoi' }, '←'), h('div', { class: 'nume' }, '🎓 Școala jocurilor'), h('div', { class: 'dreapta' }, h('span', { class: 'f-pill sj-bani' }, `💰 ${st.coins}`))),
    kooli,
    lista,
    curand.length ? U.card(h('h3', { class: 'sj-h' }, '🛠️ Kooli pregătește și alte jocuri'), h('div', { class: 'sj-curand' }, ...curand.map((j) => h('span', {}, h('b', {}, j.nume), h('small', {}, j.scurt))))) : null,
    U.card(h('h3', { class: 'sj-h' }, '💰 Bănuți din Școala jocurilor'),
      h('p', { class: 'sj-mic' }, `Când joci cu Kooli, primești bănuți dacă numeri bine și dacă câștigi. Azi mai poți primi bănuți la ${ramase} ${ramase === 1 ? 'partidă' : 'partide'}. Partidele cu familia sunt de plăcere.`),
      st.testare ? h('p', { class: 'sj-mic' }, '🧪 Pe perioada testării, toate jocurile sunt deschise.') : null),
  );
}

// iconițele jocurilor (desenate, fără imagini)
const ICON = {
  domino: '<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(-14 50 50)"><rect x="28" y="6" width="44" height="88" rx="9" fill="#fffdf5" stroke="#334155" stroke-width="4"/><line x1="34" y1="50" x2="66" y2="50" stroke="#94a3b8" stroke-width="3"/><circle cx="40" cy="18" r="5" fill="#2563eb"/><circle cx="60" cy="38" r="5" fill="#2563eb"/><circle cx="50" cy="28" r="5" fill="#2563eb"/><circle cx="40" cy="62" r="5" fill="#dc2626"/><circle cx="60" cy="62" r="5" fill="#dc2626"/><circle cx="40" cy="82" r="5" fill="#dc2626"/><circle cx="60" cy="82" r="5" fill="#dc2626"/></g></svg>',
};
