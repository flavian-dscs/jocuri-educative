// 🏕️ Cercetaș acasă (6–10 ani): copilul alege o temă a nivelului lui (sau a nivelului de dinainte), vede fișele cu desene,
// clipul și răspunde la mini-test; la cel puțin 60% răspunsuri bune primește insigna temei (abțibild în album și, la prima
// insignă a temei, bănuți, de câteva ori pe zi; notarea o face serverul). Jos: „Cercetașul de weekend”, pentru familie.
// Fără cronometru de joc, fără clasament. Primește din familie.js: pagina, card, h, api, acasa, cronometruJoc, gataPeAzi, confetti.
import * as U from './ui.mjs';
import { SPUNE } from './texte.mjs';

export async function cercetasEcran(c, ctx) {
  const { pagina, card, h, api, acasa, cronometruJoc, gataPeAzi } = ctx;
  U.stil();
  U.pozaInBula('/img/mascote/kooli-192.webp');
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/cercetas`);
  } catch (e) {
    return pagina(card(h('div', { class: 'f-eroare' }, e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🗺️ Acasă'))));
  }
  if (d.ramas === 0) return gataPeAzi(c);
  const ceas = cronometruJoc(c, d.ramas, () => (U.taci(), gataPeAzi(c)));
  const iesi = () => (ceas?.opreste?.(), U.taci(), acasa(c));
  const bara = (sub, inapoi = iesi) => h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: () => (U.taci(), inapoi()) }, '←'),
    h('div', { class: 'nume' }, '🏕️ Cercetaș', h('small', {}, sub)), h('div', { class: 'dreapta' }, ceas?.pill || null));
  let nivel = d.niveluri.includes(d.nivel) ? d.nivel : d.niveluri[d.niveluri.length - 1];
  const are = (cheie) => d.insigne.includes(`${nivel}:${cheie}`);

  async function lista() {
    const D = await U.nivelDate(nivel);
    const loc = h('div');
    pagina(bara('Alege o temă'), card(loc));
    const kb = U.bula(SPUNE.salut);
    loc.append(h('div', { class: 'cs' },
      kb.nod,
      h('p', { class: 'f-mic f-centru' }, `Fișe cu desene, un clip și câteva întrebări. Pentru fiecare temă știută primești o insignă de cercetaș${d.bani_tema ? ` și, prima dată, +${d.bani_tema} 💰 (de ${d.plafon_zi} ori pe zi)` : ''}.`),
      U.niveluriBtn(d.niveluri, nivel, (n) => ((nivel = n), U.taci(), lista()), { propriu: d.nivel }),
      U.listaTeme(D.TEME, { are, alege: (t) => parcurs(t) }),
      U.weekendCard(D.WEEKEND, { nivel })));
  }

  function parcurs(t) {
    const loc = h('div');
    pagina(bara(t.titlu, lista), card(loc));
    U.fise(loc, t, { laGata: () => U.clip(loc, t.clip, { laGata: () => U.quiz(loc, t, { laGata: (r) => trimite(loc, t, r) }) }) });
  }

  async function trimite(loc, t, raspunsuri) {
    let x;
    try {
      x = await api(`/copii/${c.id}/cercetas/gata`, { nivel, tema: U.idTema(t), raspunsuri });
    } catch (e) {
      return loc.replaceChildren(h('div', { class: 'f-eroare' }, e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => trimite(loc, t, raspunsuri) }, '↻ Încearcă din nou')));
    }
    if (x.insigna) {
      const cheie = `${nivel}:${U.idTema(t)}`;
      if (!d.insigne.includes(cheie)) d.insigne.push(cheie);
      ctx.confetti?.();
    }
    U.rezultat(loc, t, x, { bani: x.bani, alta: lista, reia: () => parcurs(t) });
  }

  await lista();
}
