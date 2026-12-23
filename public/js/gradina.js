// 🌱 Grădina mea, cu Frunzi: straturi cu plantele lunii, udate cu răspunsuri bune.
// Regulile de creștere și plantele sunt în gradina-date.mjs (aceleași pe server, care ține grădina).
import { h } from './ui.js';
import { imgEmotie, arataEmotie } from './emotii.js';
import * as G from './gradina-date.mjs';

let U = null; // uneltele din familie.js
let ceas = null;
const rc = (el, ...x) => el.replaceChildren(...x.filter((y) => y != null && y !== false));

function incarcaCss() {
  if (document.querySelector('link[href="/css/gradina.css"]')) return;
  document.head.append(h('link', { rel: 'stylesheet', href: '/css/gradina.css' }));
}
const greseala = (c, e) => U.pagina(U.card(U.eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => U.acasa(c) }, '← Înapoi'))));
const bani = (n) => h('span', { class: 'f-pill gr-bani' }, `💰 ${n}`);
const minute = (ms) => {
  const s = Math.ceil(ms / 1000);
  return s >= 60 ? `${Math.ceil(s / 60)} min` : `${s} s`;
};
const totalMin = (p) => p.minute * G.GATA;

function vorbitor(text) {
  const img = imgEmotie('frunzi', 'salut', 60, { apoi: 3000 });
  const bula = h('div', { class: 'gr-bula' }, text);
  const el = h('div', { class: 'gr-vorbitor' }, h('div', { class: 'gr-vorbitor-img' }, img), h('div', {}, h('b', {}, 'Frunzi'), bula));
  el.spune = (t, stare = null) => {
    bula.textContent = t;
    bula.classList.remove('nou');
    void bula.offsetWidth;
    bula.classList.add('nou');
    if (stare) arataEmotie(img, 'frunzi', stare, { apoi: 2200 });
  };
  return el;
}

export async function gradinaEcran(c, unelte) {
  U = unelte;
  incarcaCss();
  let st;
  try {
    st = await U.api(`/copii/${c.id}/gradina`);
  } catch (e) {
    return greseala(c, e);
  }
  if (st.ramas === 0) return U.gataPeAzi(c);
  gradina(c, st);
}

const reincarca = async (c, mesaj) => {
  try {
    gradina(c, await U.api(`/copii/${c.id}/gradina`), mesaj);
  } catch (e) {
    greseala(c, e);
  }
};

function bara(c, st, titlu, inapoi) {
  ceas?.opreste();
  ceas = st.ramas == null ? null : U.cronometruJoc(c, st.ramas, () => (st.ramas = 0));
  return h('div', { class: 'f-bara gr-bara' },
    h('button', { class: 'f-btn alb mic', onclick: () => (ceas?.opreste(), inapoi()) }, '←'),
    h('div', { class: 'nume' }, titlu),
    h('div', { class: 'dreapta' }, ceas?.pill, bani(st.coins)));
}

// ---------------------------------------------------------------- 🏡 grădina
function gradina(c, st, mesaj = null) {
  const L = G.LUNI[st.luna];
  const A = G.ANOTIMPURI[L.anotimp];
  const lunii = G.PLANTA[L.planta];
  const areLuna = st.lunar.includes(st.luna);
  const gol = !st.straturi.length && !st.recolte;
  const frunzi = vorbitor(mesaj || (gol
    ? `Bună, ${c.first_name}! Eu sunt Frunzi. Hai să facem împreună o grădină! Alege un strat și pune o plantă. Fiecare răspuns bun e o picătură de apă pentru ea. 🌱`
    : st.straturi.some((s) => s.ce === 'culege') ? 'Ai plante gata de cules! Apasă pe ele și culege-le. 🧺'
      : st.straturi.some((s) => s.ce === 'uda') ? 'Unele plante au sete. Udă-le cu răspunsuri bune! 💧'
        : `${L.nume}: ${L.sfat}`));
  const locuri = Array.from({ length: G.STRATURI_MAX }, (_, loc) => {
    const s = st.straturi.find((x) => x.loc === loc);
    if (loc >= st.deschise) {
      const trebuie = (loc - G.STRATURI_START + 1) * G.RECOLTE_PE_STRAT;
      return h('div', { class: 'gr-strat inchis' }, h('span', { class: 'ic' }, '🔒'), h('small', {}, `după ${trebuie} recolte`));
    }
    if (!s) return h('button', { class: 'gr-strat gol', onclick: () => alegePlanta(c, st, loc) }, h('span', { class: 'ic' }, '➕'), h('small', {}, 'Pune o plantă'));
    const p = G.PLANTA[s.planta];
    const ic = s.etapa >= G.GATA ? p.ic : G.ETAPE[s.etapa].ic;
    const stare = h('small', { class: 'gr-stare' });
    const el = h('button', { class: `gr-strat e${s.etapa} ${s.ce}`, onclick: () => (s.ce === 'culege' ? culege(c, st, s) : s.ce === 'asteapta' ? frunzi.spune(`${p.nume} are tot ce-i trebuie. Crește singură, mai așteaptă puțin! ⏳`, 'curios') : intreaba(c, st, s)) },
      h('span', { class: 'ic' }, ic),
      h('b', {}, p.nume),
      s.etapa < G.GATA ? h('span', { class: 'gr-picaturi' }, ...Array.from({ length: s.apa_trebuie }, (_, i) => h('i', { class: i < s.apa ? 'plin' : '' }, '💧'))) : null,
      stare);
    // starea se actualizează singură: cât mai are de crescut
    const pana = Date.now() + s.mai_are;
    const arata = () => {
      const r = pana - Date.now();
      if (s.ce === 'culege') stare.textContent = '🧺 Gata de cules!';
      else if (s.ce === 'uda') stare.textContent = `Îi e sete · ${G.ETAPE[s.etapa].nume}`;
      else if (r > 0) stare.textContent = `${s.ce === 'ingrasa' ? '🌟 Grăbește · ' : ''}crește în ${minute(r)}`;
      else stare.textContent = 'Crește…';
      return r;
    };
    arata();
    el.arata = arata;
    el.astept = s.ce !== 'culege' && s.ce !== 'uda';
    return el;
  });
  const grila = h('div', { class: 'gr-grila' }, locuri);
  // la fiecare secundă: timpii; când o plantă a terminat de crescut, cerem grădina din nou
  const t = setInterval(() => {
    if (!grila.isConnected) return clearInterval(t);
    let gata = false;
    for (const el of locuri) if (el.arata && el.arata() <= 0 && el.astept) gata = true;
    if (gata) {
      clearInterval(t);
      reincarca(c, 'Uite! O plantă a crescut. 🌿');
    }
  }, 1000);

  U.pagina(
    bara(c, st, '🌱 Grădina mea', () => U.acasa(c)),
    h('div', { class: `gr-scena gr-${L.anotimp}` },
      h('div', { class: 'gr-luna' },
        h('span', { class: 'ic' }, L.ic),
        h('div', {}, h('b', {}, `${L.nume} · ${A.nume}`), h('small', {}, `${L.vreme}${G.ARSITA.includes(st.luna) ? ' · plantele vor o picătură în plus' : ''}`))),
      frunzi,
      grila,
      h('div', { class: 'gr-lunii' },
        h('span', { class: 'ic' }, lunii.ic),
        h('div', {}, h('b', {}, `⭐ Planta lunii: ${lunii.nume}`),
          h('small', {}, areLuna ? 'Ai cules-o luna asta! Abțibildul anotimpului se apropie. ✅' : 'Culege-o în luna asta și o pui în calendarul grădinii tale.'))),
      h('div', { class: 'f-rand-btn' },
        h('button', { class: 'f-btn albastru', onclick: () => ierbar(c, st) }, `📗 Ierbarul (${Object.keys(st.ierbar).length}/${G.PLANTE.length})`),
        h('button', { class: 'f-btn albastru', onclick: () => calendar(c, st) }, `📅 Calendarul (${st.lunar.length}/12)`)),
      U.card(
        h('p', { class: 'gr-mic' }, `🧺 Recolte: ${st.recolte} · 💧 Răspunsuri bune: ${st.picaturi} · 💰 bănuți din grădină azi: ${st.bani_azi}/${st.bani_pe_zi}`),
        h('p', { class: 'gr-mic' }, 'Cum crește o plantă: 🟤 sămânță → 🌱 răsare → 🌿 crește → 🧺 gata. La fiecare etapă are nevoie de apă (răspunsuri bune) și de puțin timp. Cu 🌟 îngrășământ (alte răspunsuri bune) crește mai repede.'),
        st.testare ? h('p', { class: 'gr-mic' }, '🧪 Pe perioada testării, jocul e deschis pentru toți.') : null)),
  );
}

// ---------------------------------------------------------------- 🌰 alegem planta
function alegePlanta(c, st, loc) {
  const L = G.LUNI[st.luna];
  const lista = G.plantePentru(st.luna);
  const frunzi = vorbitor((L.anotimp === 'iarna'
    ? 'Iarna, afară e prea frig pentru plante. Le punem în ghivece, în casă, la fereastră, unde au lumină și căldură. 🏠'
    : `În ${L.nume.toLowerCase()} se pot pune plantele acestea. Pe care o alegi?`) + (st.dar_azi ? ' Prima sămânță de azi e în dar! 🎁' : ` O sămânță costă ${st.pret_samanta} ${st.pret_samanta === 1 ? 'bănuț' : 'bănuți'}.`));
  U.pagina(
    bara(c, st, '🌰 Ce plantăm?', () => gradina(c, st)),
    h('div', { class: `gr-scena gr-${L.anotimp}` },
      frunzi,
      h('div', { class: 'gr-alege' }, lista.map((p) => h('button', {
        class: `gr-planta${p.id === L.planta ? ' lunii' : ''}`,
        onclick: async (e) => {
          e.currentTarget.disabled = true;
          try {
            const r = await U.api(`/copii/${c.id}/gradina/planteaza`, { loc, planta: p.id });
            gradina(c, r, `Ai pus ${p.nume.toLowerCase()}! Acum îi e sete: apasă pe strat și răspunde ca s-o uzi. 💧`);
          } catch (err) {
            frunzi.spune(err.message, 'ganditor');
            e.currentTarget.disabled = false;
          }
        },
      },
      h('span', { class: 'ic' }, p.ic),
      h('b', {}, p.nume),
      h('small', {}, `${p.unde === 'casa' ? '🏠 în casă' : '🌳 în grădină'} · ⏱️ ~${totalMin(p)} min`),
      h('small', {}, `🌰 ${st.dar_azi ? 'în dar azi' : `💰 ${st.pret_samanta}`} · la cules 💰 ${p.bani}${p.id === L.planta ? ' · ⭐ planta lunii' : ''}`)))),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => gradina(c, st) }, '← Înapoi la grădină'))),
  );
}

// ---------------------------------------------------------------- 💧 udăm cu întrebări
async function intreaba(c, st, s) {
  const p = G.PLANTA[s.planta];
  let q;
  try {
    q = await U.api(`/copii/${c.id}/gradina/intrebare`, { loc: s.loc });
  } catch (e) {
    return reincarca(c, e.message);
  }
  const L = G.LUNI[st.luna];
  let nod;
  const urm = h('div');
  const variante = q.intrebare.choices.map((t, k) => h('button', { class: 'f-varianta', onclick: async () => {
    variante.forEach((b) => (b.disabled = true));
    let r;
    try {
      r = await U.api(`/copii/${c.id}/gradina/raspuns`, { set: q.set, ales: k });
    } catch (e) {
      urm.append(U.eroare(e.message));
      return;
    }
    variante[r.raspuns]?.classList.add('bine');
    if (!r.corect) variante[k].classList.add('rau');
    const s2 = r.straturi.find((x) => x.loc === s.loc);
    const text = !r.corect ? 'Nu e chiar asta. Uite răspunsul bun, în verde. Apa s-a scurs, dar mai încercăm!'
      : r.crescut ? `Corect! ${p.nume} a crescut! ${s2 ? G.ETAPE[s2.etapa].ic : ''}`
        : q.fel === 'uda' ? (s2?.ce === 'uda' ? 'Corect! O picătură! Mai vrea puțină apă. 💧' : `Corect! ${p.nume} are toată apa. Acum crește singură. 🌿`)
          : 'Corect! Îngrășământul o face să crească mai repede. 🌟';
    rc(urm,
      h('p', { class: `gr-raspuns ${r.corect ? 'bine' : 'rau'}` }, text),
      h('div', { class: 'f-rand-btn' },
        s2 && (s2.ce === 'uda' || s2.ce === 'ingrasa') && r.intrebari_azi < r.intrebari_pe_zi
          ? h('button', { class: 'btn-mare', onclick: () => intreaba(c, r, s2) }, s2.ce === 'uda' ? '💧 Încă o picătură' : '🌟 Grăbește creșterea')
          : s2?.ce === 'culege' ? h('button', { class: 'btn-mare', onclick: () => culege(c, r, s2) }, '🧺 Culege!') : null,
        h('button', { class: 'f-btn alb', onclick: () => gradina(c, r) }, '← La grădină')));
    if (r.crescut) U.confetti?.();
    st = r;
  } }, t));
  const x = q.intrebare;
  nod = U.card(
    h('div', { class: 'gr-intrebare-cap' },
      h('span', { class: 'ic' }, s.etapa >= G.GATA ? p.ic : G.ETAPE[s.etapa].ic),
      h('div', {}, h('b', {}, q.fel === 'uda' ? `💧 Udă: ${p.nume}` : `🌟 Grăbește: ${p.nume}`),
        h('small', {}, q.fel === 'uda' ? 'Răspunde corect și planta primește o picătură de apă.' : 'Răspunde corect și planta crește mai repede.'))),
    U.kooliCiteste(c, x, () => nod), U.etichetaLectie(x),
    x.visual ? h('div', { class: 'f-vizual' }, x.visual) : null,
    h('h2', { class: 'f-intrebare' }, x.prompt), U.butonSunet(x),
    h('div', { class: 'f-variante' }, variante),
    urm);
  U.pagina(bara(c, st, '🌱 Grădina mea', () => gradina(c, st)), h('div', { class: `gr-scena gr-${L.anotimp}` }, nod));
}

// ---------------------------------------------------------------- 🧺 culesul
function culege(c, st, s) {
  const p = G.PLANTA[s.planta];
  const L = G.LUNI[st.luna];
  const frunzi = vorbitor(`${p.nume} e gata! Înainte s-o culegi, spune-mi: ce parte a plantei folosim? Dacă știi, primești un bănuț în plus. 🔎`);
  const butoane = Object.entries(G.PARTI).map(([id, x]) => h('button', { class: 'gr-parte', onclick: async () => {
    butoane.forEach((b) => (b.disabled = true));
    let r;
    try {
      r = await U.api(`/copii/${c.id}/gradina/culege`, { loc: s.loc, parte: id });
    } catch (e) {
      frunzi.spune(e.message, 'ganditor');
      return;
    }
    recolta(c, r, p, id);
  } }, h('span', { class: 'ic' }, x.ic), x.nume));
  U.pagina(
    bara(c, st, '🧺 Culegem', () => gradina(c, st)),
    h('div', { class: `gr-scena gr-${L.anotimp}` },
      frunzi,
      U.card(h('div', { class: 'gr-recolta-ic' }, p.ic), h('h2', { class: 'f-intrebare' }, `Ce parte a plantei folosim la ${p.nume.toLowerCase()}?`), h('div', { class: 'gr-parti' }, butoane))),
  );
}

function recolta(c, r, p, ales) {
  const x = r.recolta;
  const L = G.LUNI[r.luna];
  const parte = G.PARTI[x.parte];
  const frunzi = vorbitor(x.parte_buna ? `Exact! La ${p.nume.toLowerCase()} folosim ${parte.nume.toLowerCase()}. Bravo! 🎉` : `Nu chiar: ai spus ${G.PARTI[ales].nume.toLowerCase()}, dar la ${p.nume.toLowerCase()} folosim ${parte.nume.toLowerCase()}. Acum știi!`);
  setTimeout(() => frunzi.spune(frunzi.querySelector('.gr-bula').textContent, x.parte_buna ? 'bravo' : 'ganditor'), 50);
  if (x.parte_buna || x.luna_noua || x.strat_nou) U.confetti?.();
  U.pagina(
    bara(c, r, '🧺 Recolta', () => gradina(c, r)),
    h('div', { class: `gr-scena gr-${L.anotimp}` },
      frunzi,
      U.card(
        h('div', { class: 'gr-recolta-ic' }, p.ic),
        h('h2', { class: 'f-centru' }, `Ai cules: ${p.nume}!`),
        h('p', { class: 'gr-stiai' }, h('b', {}, '💡 Știai că? '), p.stiai),
        h('ul', { class: 'gr-premii' },
          h('li', {}, x.bani ? `💰 +${x.bani} ${x.bani === 1 ? 'bănuț' : 'bănuți'}` : '💰 Azi ai strâns toți bănuții din grădină. Mâine mai primești!'),
          x.nou ? h('li', {}, '📗 Plantă nouă în ierbarul tău!') : null,
          x.luna_noua ? h('li', {}, `⭐ Planta lunii ${L.nume.toLowerCase()} e în calendarul tău!`) : null,
          x.strat_nou ? h('li', {}, '🟫 S-a deschis un strat nou în grădină!') : null),
        h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => gradina(c, r) }, '🌱 Înapoi la grădină')))),
  );
}

// ---------------------------------------------------------------- 📗 ierbarul și 📅 calendarul
function ierbar(c, st) {
  const L = G.LUNI[st.luna];
  const info = h('div');
  U.pagina(
    bara(c, st, '📗 Ierbarul meu', () => gradina(c, st)),
    h('div', { class: `gr-scena gr-${L.anotimp}` },
      vorbitor(`Aici păstrăm plantele pe care le-ai cules. Ai ${Object.keys(st.ierbar).length} din ${G.PLANTE.length}. Apasă pe o plantă ca să afli mai multe.`),
      info,
      h('div', { class: 'gr-ierbar' }, G.PLANTE.map((p) => {
        const n = st.ierbar[p.id] || 0;
        return h('button', { class: `gr-fila${n ? '' : ' lipsa'}`, onclick: () => rc(info, U.card(
          h('div', { class: 'gr-intrebare-cap' }, h('span', { class: 'ic' }, n ? p.ic : '❔'), h('div', {}, h('b', {}, p.nume), h('small', {}, `Se pune în: ${p.luni.map((l) => G.LUNI[l].nume.toLowerCase()).join(', ')} · ${p.unde === 'casa' ? 'în casă' : 'în grădină'}`))),
          n ? h('p', { class: 'gr-stiai' }, h('b', {}, `💡 ${G.PARTI[p.parte].ic} Folosim: ${G.PARTI[p.parte].nume.toLowerCase()}. `), p.stiai) : h('p', { class: 'gr-mic' }, 'Încă n-ai cules-o. Pune-o în luna potrivită!'))) },
        h('span', { class: 'ic' }, n ? p.ic : '❔'), h('small', {}, p.nume), n ? h('i', {}, `×${n}`) : null);
      })),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => gradina(c, st) }, '← Înapoi la grădină'))),
  );
}

function calendar(c, st) {
  const L = G.LUNI[st.luna];
  U.pagina(
    bara(c, st, '📅 Calendarul grădinii', () => gradina(c, st)),
    h('div', { class: `gr-scena gr-${L.anotimp}` },
      vorbitor('Fiecare lună are planta ei. Culege planta lunii chiar în luna ei și strânge toate cele 12! Uite și ce se pune în fiecare lună.'),
      h('div', { class: 'gr-calendar' }, Object.entries(G.LUNI).map(([k, x]) => {
        const luna = Number(k);
        const p = G.PLANTA[x.planta];
        const are = st.lunar.includes(luna);
        return h('div', { class: `gr-luna-fila ${x.anotimp}${luna === st.luna ? ' acum' : ''}${are ? ' are' : ''}` },
          h('b', {}, `${x.ic} ${x.nume}`),
          h('span', { class: 'gr-lunii-mic' }, `${are ? '✅' : '⭐'} ${p.ic} ${p.nume}`),
          h('small', {}, G.plantePentru(luna).map((y) => y.ic).join(' ')));
      })),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => gradina(c, st) }, '← Înapoi la grădină'))),
  );
}
