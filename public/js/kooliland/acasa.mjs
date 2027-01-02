// 🎓 Școala jocurilor lui Kooli: 🏝️ Kooliland, acasă (încărcat doar când copilul deschide jocul, din scoala-jocuri.js).
// Drumul: 📜 „Cum se joacă?” (prima dată singure) → alege insula (nivelul clasei lui și cele de dinainte, cu eticheta
// „⭐ clasa ta” / „mai ușor”) și greutatea → tabla, cu „💡 Ajutor cu Kooli” și ↶ → rezultatul.
// Fără vieți, fără ceas care grăbește, fără clasamente. Serverul (server/scoala-jocuri.js) alege tabla, rejoacă mutările
// copilului și dă bănuții (cu plafonul pe zi al Școlii jocurilor) doar dacă tabla e rezolvată cu adevărat.
import { h } from '../ui.js';
import { imgEmotie, arataEmotie } from '../emotii.js';
import * as K from './reguli.mjs';
import { VORBE } from './texte.mjs';
import { incarcaCss, tabla, partida, rc } from './tabla.mjs';
import { lectii } from './lectii.mjs';

let U = null;
let KOOLI = null;
const pauza = (ms) => new Promise((r) => setTimeout(r, ms));
const joc = (st) => st.jocuri.find((j) => j.id === 'kooliland') || { reguli: false, jucate: 0, rezolvate: [], insigna: 0, deschise: ['k4'] };
const bara = (titlu, inapoi, ...dreapta) => h('div', { class: 'f-bara sj-bara' },
  h('button', { class: 'f-btn alb mic', onclick: inapoi, 'aria-label': 'Înapoi' }, '←'),
  h('div', { class: 'nume' }, titlu),
  h('div', { class: 'dreapta' }, ...dreapta));
const bani = (n) => h('span', { class: 'f-pill sj-bani' }, `💰 ${n}`);
const greseala = (e, inapoi) => U.pagina(U.card(U.eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: inapoi || (() => U.inapoi()) }, '← Înapoi'))));

const cheie = (c, k) => `kl-${k}-${c.id}`;
const citeste = (c, k) => {
  try {
    return JSON.parse(localStorage.getItem(cheie(c, k)) || 'null');
  } catch {
    return null;
  }
};
const scrie = (c, k, v) => {
  try {
    if (v == null) localStorage.removeItem(cheie(c, k));
    else localStorage.setItem(cheie(c, k), JSON.stringify(v));
  } catch { /* fără stocare */ }
};

/** Kooli cu poza lui (niciodată emoji); spune(bula, vorbit, emoție): scrie în bulă și spune doar ce e înregistrat. */
function vorbitor() {
  const img = imgEmotie(KOOLI, 'salut', 60, { apoi: 3000 });
  const bula = h('div', { class: 'sj-bula', 'aria-live': 'polite' });
  let ultim = '';
  const zi = (t) => U.spune?.(t, { voce: 'M' })?.catch?.(() => {});
  const asculta = U.spune ? h('button', { class: 'sj-asculta', type: 'button', 'aria-label': 'Ascultă', title: 'Ascultă', onclick: () => zi(ultim) }, '🔊') : null;
  const el = h('div', { class: 'sj-vorbitor' }, h('div', { class: 'sj-vorbitor-img' }, img), h('div', { class: 'sj-vorbitor-txt' }, h('b', {}, 'Kooli'), bula), asculta);
  el.spune = (t, vorbit = t, stare = null) => {
    bula.textContent = t;
    ultim = vorbit;
    bula.classList.remove('nou');
    void bula.offsetWidth;
    bula.classList.add('nou');
    if (stare) arataEmotie(img, KOOLI, stare, { apoi: 2200 });
    zi(vorbit);
  };
  return el;
}

export const INSIGNE = [null, { ic: '🎓', nume: 'Învățăcel' }, { ic: '🥈', nume: 'Jucător' }, { ic: '🥇', nume: 'Maestru' }];
const URMATOAREA = [
  'Parcurge lecțiile și rezolvă o insulă: primești insigna 🎓 Învățăcel.',
  `Rezolvă ${K.INSIGNA.jucator} insule: primești insigna 🥈 Jucător.`,
  `Rezolvă ${K.INSIGNA.maestru} insule grele: primești insigna 🥇 Maestru.`,
  'Ai toate insignele din Kooliland! Ești un adevărat detectiv. 🥇',
];

/** Deschide Kooliland. st = starea Școlii jocurilor (de la server). */
export function koolilandEcran(c, st, unelte) {
  U = unelte;
  KOOLI = U.personajKooli(c);
  incarcaCss();
  if (!joc(st).reguli) return lectiiEcran(c, st, true);
  meniu(c, st);
  U.intro?.();
}

function meniu(c, st, mesaj = null) {
  const x = joc(st);
  const kooli = vorbitor();
  const deschise = x.deschise?.length ? x.deschise : ['k4'];
  const propriu = st.niveluri?.kooliland || deschise[deschise.length - 1];
  let nivel = citeste(c, 'nivel');
  if (!deschise.includes(nivel)) nivel = deschise.includes(propriu) ? propriu : deschise[deschise.length - 1];
  const inceput = citeste(c, 'partida');
  const ramase = Math.max(0, st.pe_zi - st.platite_azi);
  const rezolvate = (n, g) => (x.rezolvate || []).filter((r) => r.nivel === n && (!g || r.greutate === g)).length;
  const zonaNiveluri = h('div', {});
  const zonaGreutati = h('div', {});
  const arataNiveluri = () => {
    rc(zonaNiveluri,
      h('div', { class: 'kl-niveluri', role: 'group', 'aria-label': 'Insula' }, ...deschise.map((id) => {
        const N = K.NIVELURI[id];
        const et = K.eticheta(id, propriu);
        return h('button', { type: 'button', class: id === propriu ? 'propriu' : '', 'aria-pressed': String(id === nivel), onclick: () => {
          nivel = id;
          scrie(c, 'nivel', id);
          arataNiveluri();
        } }, h('b', {}, `${N.icon} ${N.marime}`), h('small', {}, N.nume), et ? h('small', { class: 'et' }, et) : null, rezolvate(id) ? h('small', {}, `✅ ${rezolvate(id)}`) : null);
      })),
      h('p', { class: 'sj-mic' }, `Insulele pentru ${K.NIVELURI[nivel].pentru}${K.eticheta(nivel, propriu) ? ` · ${K.eticheta(nivel, propriu)}` : ''}`),
    );
    zonaGreutati.replaceChildren(h('div', { class: 'kl-greutati' }, ...K.ORDINE_GREUTATI.map((g) => {
      const G = K.GREUTATI[g];
      return h('button', { class: `kl-greutate ${g}`, type: 'button', onclick: () => porneste(c, st, { nivel, greutate: g }) },
        h('span', { class: 'ic' }, G.icon), h('span', {}, h('b', {}, `${K.NIVELURI[nivel].marime} ${G.nume}`), h('small', {}, rezolvate(nivel, g) ? `✅ ${rezolvate(nivel, g)} ${rezolvate(nivel, g) === 1 ? 'rezolvată' : 'rezolvate'}` : G.spune)));
    })));
  };
  arataNiveluri();
  const auto = h('label', { class: 'kl-comut' }, h('input', { type: 'checkbox', checked: !!citeste(c, 'autox'), onchange: (e) => scrie(c, 'autox', e.target.checked || null) }), '✕ automat în jurul lui Kooli (când pui un Kooli, căsuțele din jur primesc ✕)');
  const ins = INSIGNE[x.insigna];
  U.pagina(
    bara('🏝️ Kooliland', () => U.inapoi(), bani(st.coins)),
    kooli,
    h('div', { class: 'sj-pasi' },
      inceput ? h('button', { class: 'sj-pas kooli', type: 'button', onclick: () => (st.ramas === 0 ? U.gataPeAzi(c) : joaca(c, st, inceput.p, inceput.mutari)) },
        h('span', { class: 'ic' }, '▶️'), h('span', { class: 'txt' }, h('b', {}, 'Continuă insula începută'), h('small', {}, `${K.NIVELURI[inceput.p.opt.nivel].marime} · ${K.GREUTATI[inceput.p.opt.greutate].nume}`))) : null,
      h('button', { class: `sj-pas${x.reguli ? ' facut' : ''}`, type: 'button', onclick: () => lectiiEcran(c, st, false) }, h('span', { class: 'ic' }, '📜'), h('span', { class: 'txt' }, h('b', {}, 'Cum se joacă?'), h('small', {}, 'Kooli îți arată regulile, pe rând')))),
    U.card(h('h3', { class: 'sj-h' }, 'Alege insula'), zonaNiveluri, zonaGreutati, h('div', { class: 'kl-setari' }, auto)),
    U.card(
      h('h3', { class: 'sj-h' }, ins ? `${ins.ic} Insigna ta: ${ins.nume} în Kooliland` : '🎖️ Insigna din Kooliland'),
      h('div', { class: 'sj-insigne' }, ...INSIGNE.slice(1).map((i, k) => h('span', { class: `sj-insigna${x.insigna > k ? ' are' : ''}` }, h('b', {}, i.ic), h('small', {}, i.nume)))),
      h('p', { class: 'sj-mic' }, URMATOAREA[x.insigna || 0]),
      h('p', { class: 'sj-mic' }, `💰 Primești bănuți pentru fiecare insulă rezolvată (mai mulți la insulele mari și la cele grele) și încă unul dacă niciun Kooli n-a încălcat o regulă. Azi mai poți primi bănuți la ${ramase} ${ramase === 1 ? 'joc' : 'jocuri'} din Școala jocurilor.`)),
  );
  kooli.spune(mesaj || (inceput ? VORBE.continua : x.jucate ? VORBE.meniu : VORBE.meniuPrima), undefined, 'salut');
}

function lectiiEcran(c, st, apoiJoaca) {
  const kooli = vorbitor();
  const gata = async () => {
    try {
      Object.assign(st, await U.api(`/copii/${c.id}/scoala-jocuri/reguli`, { joc: 'kooliland' }));
    } catch { /* lecțiile s-au văzut oricum */ }
    if (apoiJoaca) {
      // prima insulă: cea a clasei lui, ușoară
      porneste(c, st, { nivel: st.niveluri?.kooliland || 'k4', greutate: 'usor' });
    } else meniu(c, st, VORBE.lectiiGata);
  };
  const L = lectii({ kooli: U.pozaKooli(c), spune: (t, v, e) => kooli.spune(t, v, e), laGata: gata, apoiJoaca: apoiJoaca ? '✅ Am înțeles! Hai să jucăm' : '✅ Am înțeles', confetti: U.confetti });
  const cartea = U.card(L);
  U.pagina(bara('📜 Kooliland: cum se joacă?', () => (joc(st).reguli ? meniu(c, st) : U.inapoi())), kooli, cartea);
}

async function porneste(c, st, opt) {
  if (st.ramas === 0) return U.gataPeAzi(c);
  let p;
  try {
    p = await U.api(`/copii/${c.id}/scoala-jocuri/start`, { joc: 'kooliland', ...opt });
  } catch (e) {
    return meniu(c, st, e.message);
  }
  joaca(c, st, p, []);
}

async function joaca(c, st, p, deLa = []) {
  let t;
  let cate;
  try {
    ({ t, cate } = await tabla(p.opt.nivel, p.opt.greutate, p.seed));
    if (!t) throw new Error('Tabla nu mai există. Alege altă insulă.');
  } catch (e) {
    scrie(c, 'partida', null);
    return greseala(e, () => meniu(c, st));
  }
  const N = K.NIVELURI[p.opt.nivel];
  const kooli = vorbitor();
  const ceas = (p.ceas = U.cronometruJoc(c, st.ramas, () => (st.ramas = 0)));
  let gata = false;
  let mutariAcum = [];
  const pastreaza = (m) => {
    mutariAcum = m;
    scrie(c, 'partida', { p: { id: p.id, seed: p.seed, opt: p.opt }, mutari: m });
  };
  const joc2 = partida({
    t, op: p.opt, deLa, kooli: U.pozaKooli(c),
    spune: (b, v, e) => kooli.spune(b, v, e),
    laMutare: pastreaza,
    autoX: () => !!citeste(c, 'autox'),
    setAutoX: (da) => scrie(c, 'autox', da || null),
    laGata: async (_s, mutari) => {
      gata = true;
      kooli.spune(VORBE.rezolvat, VORBE.rezolvat, 'bravo');
      U.confetti?.();
      await pauza(1800);
      termina(c, st, p, mutari);
    },
  });
  mutariAcum = joc2.mutari;
  U.pagina(bara(`🏝️ ${N.marime} · ${K.GREUTATI[p.opt.greutate].nume}`, () => {
    if (gata) return;
    ceas.opreste?.();
    if (mutariAcum.length) pastreaza(mutariAcum);
    meniu(c, st, mutariAcum.length ? VORBE.pastrez : null);
  }, ceas.pill), kooli, h('p', { class: 'sj-mic kl-care' }, `${N.icon} ${N.nume} · tabla ${p.seed + 1} din ${cate}`), joc2.nod);
  if (!joc2.st.gata) kooli.spune(deLa.length ? VORBE.continua : VORBE.start, undefined, 'salut');
}

/** Trimite mutările la server (care verifică rezolvarea) și arată rezultatul. */
async function termina(c, st, p, mutari) {
  p.ceas?.opreste?.();
  const x = joc(st);
  const inainte = { insigna: x.insigna || 0 };
  let r;
  try {
    r = await U.api(`/copii/${c.id}/scoala-jocuri/gata`, { id: p.id, mutari });
  } catch (e) {
    return greseala(e, () => meniu(c, st));
  }
  scrie(c, 'partida', null);
  const { rezultat, ...nou } = r;
  Object.assign(st, nou);
  rezultatEcran(c, st, p, rezultat, inainte);
}

function rezultatEcran(c, st, p, r, inainte) {
  const x = joc(st);
  const N = K.NIVELURI[p.opt.nivel];
  const greseli = Math.max(0, r.intrebari - r.corecte);
  const insNoua = (x.insigna || 0) > inainte.insigna ? INSIGNE[x.insigna] : null;
  const kooli = vorbitor();
  U.pagina(
    bara('🏝️ Kooliland', () => meniu(c, st), bani(st.coins)),
    kooli,
    U.card(h('h2', { class: 'sj-final' }, `🏆 Ai rezolvat ${N.nume}!`),
      h('p', { class: 'sj-detaliu' }, `${N.marime} · ${K.GREUTATI[p.opt.greutate].nume}: toți cei ${N.n} Kooli și-au găsit locul.`),
      h('p', { class: 'sj-detaliu' }, greseli ? `Ai corectat singur ${greseli === 1 ? 'un Kooli pus greșit' : `${greseli} Kooli puși greșit`}: așa se învață! 💪` : 'Niciun Kooli n-a încălcat vreo regulă! ✅'),
      insNoua ? h('p', { class: 'sj-insigna-noua' }, `🎖️ Insignă nouă: ${insNoua.ic} ${insNoua.nume} în Kooliland!`) : null,
      r.bani ? h('p', { class: 'sj-castig' }, `+${r.bani} 💰 bănuți`) : st.platite_azi >= st.pe_zi ? h('p', { class: 'sj-mic' }, 'Bănuții din Școala jocurilor s-au terminat pe azi. Poți juca în continuare, de plăcere!') : null,
      h('div', { class: 'f-rand-btn' },
        h('button', { class: 'f-btn verde', type: 'button', onclick: () => porneste(c, st, { nivel: p.opt.nivel, greutate: p.opt.greutate }) }, '🔁 Încă o insulă'),
        h('button', { class: 'f-btn alb', type: 'button', onclick: () => meniu(c, st) }, '🏝️ Înapoi la Kooliland'))),
  );
  if (insNoua) U.confetti?.();
  setTimeout(() => kooli.spune(VORBE.rezultat, VORBE.rezultat, 'bravo'), 300);
}
