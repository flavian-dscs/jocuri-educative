// 🧪 Experimentele lui Labo, acasă (6–10 ani): copilul alege un experiment al clasei lui (sau din cele două de dinainte),
// îl face pe ecran cu Labo (prezice înainte de rezultat), apoi îl poate face de-adevăratelea cu un adult, după fișa
// „🏠 Facem împreună acasă”. Bănuți: la primul experiment terminat pe ecran (oricare ar fi prezicerea), de câteva ori pe zi.
// Fără zile la rând, fără cufere-surpriză, fără reclame. Primește din familie.js: pagina, card, h, api, acasa, cronometruJoc,
// gataPeAzi, confetti.
import { laborator } from './laborator.mjs';
import { experimenteNivel, cartonas, fisaAcasa, tipareste, stilExperimente, NIVELURI } from './fisa.mjs';

export async function experimenteEcran(c, ctx) {
  const { pagina, card, h, api, acasa, cronometruJoc, gataPeAzi } = ctx;
  stilExperimente();
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/experimente`);
  } catch (e) {
    return pagina(card(h('div', { class: 'f-eroare' }, e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🗺️ Acasă'))));
  }
  if (d.ramas === 0) return gataPeAzi(c);
  const ceas = cronometruJoc(c, d.ramas, () => gataPeAzi(c));
  const iesi = () => (ceas?.opreste?.(), acasa(c));
  const bara = (sub, inapoi = iesi) => h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: inapoi }, '←'),
    h('div', { class: 'nume' }, '🧪 Experimentele lui Labo', h('small', {}, sub)), h('div', { class: 'dreapta' }, ceas?.pill || null));
  let nivel = d.nivel;

  async function lista() {
    const exp = await experimenteNivel(nivel);
    const gata = new Set(d.gata);
    const facute = new Set(d.acasa);
    pagina(bara('Alege un experiment'), card(
      h('div', { class: 'f-centru' }, h('img', { src: '/img/mascote/labo-192.webp', alt: 'Labo', width: 96, height: 96 })),
      h('p', { class: 'f-mic f-centru' }, `Eu sunt Labo, cercetătorul! Facem experimentul pe ecran, apoi îl poți face și acasă, cu un adult. La primul experiment terminat: +${d.bani_exp} 💰 (de ${d.exp_platite} ori pe zi).`),
      d.niveluri.length > 1 ? h('div', { class: 'f-rand-btn' }, d.niveluri.map((n) => h('button', { class: `f-btn ${n === nivel ? '' : 'alb'}`, onclick: () => ((nivel = n), lista()) }, NIVELURI[n].scurt))) : null,
      exp.length ? h('div', { class: 'xp-lista' }, exp.map((e) => cartonas(e, () => experiment(e), { gata: gata.has(e.id), acasa: facute.has(e.id) }))) : h('p', { class: 'f-centru' }, 'Experimentele se pregătesc. Revino curând!')));
  }

  function experiment(e) {
    const loc = h('div');
    pagina(bara(e.titlu, lista), card(loc));
    laborator(loc, {
      exp: e,
      mod: 'copil',
      laGata: async ({ prezis, zona }) => {
        try {
          const x = await api(`/copii/${c.id}/experimente/gata`, { exp: e.id, prezis });
          if (!d.gata.includes(e.id)) d.gata.push(e.id);
          if (x.bani) {
            ctx.confetti?.();
            zona.prepend(h('p', { class: 'f-ok f-centru', style: { width: '100%' } }, `+${x.bani} 💰 Bravo, cercetătorule!`));
          }
        } catch (err) {
          zona.prepend(h('p', { class: 'f-eroare' }, err.message));
        }
        zona.append(
          e.doarDigital ? null : h('button', { class: 'f-btn', onclick: () => impreuna(e) }, '🏠 Facem împreună acasă'),
          h('button', { class: 'f-btn alb', onclick: lista }, '🧪 Alt experiment'));
      },
    });
  }

  /** Fișa pentru părinte: materiale, pași, siguranță, întrebări și „✓ Am făcut experimentul” (fără poze). */
  function impreuna(e) {
    const facut = d.acasa.includes(e.id);
    const stare = h('p', { class: 'f-ok f-centru' }, facut ? '✅ L-ați făcut acasă. Bravo!' : '');
    const btn = h('button', { class: 'f-btn', disabled: facut, onclick: async () => {
      btn.disabled = true;
      try {
        await api(`/copii/${c.id}/experimente/acasa`, { exp: e.id });
        if (!d.acasa.includes(e.id)) d.acasa.push(e.id);
        ctx.confetti?.();
        stare.textContent = '✅ L-ați făcut acasă. Bravo, cercetătorilor!';
      } catch (err) {
        btn.disabled = false;
        stare.textContent = err.message;
      }
    } }, '✓ Am făcut experimentul');
    pagina(bara('Facem împreună acasă', () => experiment(e)), card(
      h('p', { class: 'f-mic f-centru' }, 'Pentru părinte: tot ce vă trebuie e prin casă. Citiți împreună pașii și păstrați regulile de siguranță.'),
      fisaAcasa(e),
      h('p', { class: 'f-mic f-centru' }, 'Puteți face o poză pentru voi, pe telefon: în aplicație nu se încarcă nicio poză.'),
      stare,
      h('div', { class: 'f-rand-btn' }, btn, h('button', { class: 'f-btn alb', onclick: () => tipareste(e) }, '🖨️ Tipărește fișa'), h('button', { class: 'f-btn alb', onclick: lista }, '🧪 Alt experiment'))));
  }
  lista();
}
