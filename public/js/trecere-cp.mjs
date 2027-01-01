// 🎒 De la cei mici la clasa pregătitoare (server/trecere-cp.js; Flavian, 01.01.2027: „la 6 ani copilul trece singur,
// cu tot ce are”). Cardul părintelui (în zona părintelui din aplicația familiei și în setările din /mici) și pagina
// „🧸 De la cei mici” (ce a adus copilul). Se încarcă doar când e ceva de arătat, ca pornirea /mici să rămână mică.
import { h } from './ui.js';

const ea = (c) => c.gender === 'F';
const singur = (c) => (ea(c) ? 'singură' : 'singur');
const pe = (c) => (ea(c) ? 'o' : 'îl');
const CE_ARE = 'bănuții, albumul, drumul „Gata pentru clasa pregătitoare”, poveștile ascultate și setările (minutele pe zi, ora de culcare)';

/**
 * Cardul trecerii pentru copilul `c` (c.cp vine de la /eu), sau null dacă nu e nimic de arătat.
 * ctx: { api, gata(copil, mesaj), stil: 'f' (familia) | 'm' (/mici), mereu (și fără propunere: în setările copilului), deLaMici(c) }
 */
export function cardTrecere(c, ctx) {
  const q = c.cp;
  if (!q || !c.din_familie) return null;
  const { api, gata, stil = 'f', mereu = false } = ctx;
  if (q.fel === 'mic' && !q.propune && !mereu) return null;
  if (q.fel === 'trecut' && !q.veste && !(mereu && q.poate_inapoi)) return null;
  const m = h('div', {});
  const n = c.first_name;
  const cls = stil === 'f' ? { card: 'f-card f-crestere f-trecere-cp', da: 'f-btn', alt: 'f-btn alb', rand: 'f-rand-btn', p: 'f-mic', err: 'f-eroare' }
    : { card: 'm-set m-crestere m-trecere-cp', da: 'm-btn', alt: 'm-alege', rand: 'm-alegeri', p: '', err: 'm-eroare' };
  const alege = async (e, ce, mesaj) => {
    const b = e.currentTarget;
    b.disabled = true;
    try {
      const r = await api(`/copii/${c.id}/clasa-pregatitoare`, { ce, an: q.termen ? Number(q.termen.slice(0, 4)) : undefined });
      gata(r.copil, mesaj(r.copil));
    } catch (ex) {
      m.replaceChildren(h('div', { class: cls.err }, ex.message));
      b.disabled = false;
    }
  };
  const buton = (clasa, text, ce, mesaj) => h('button', { class: clasa, type: 'button', onclick: (e) => alege(e, ce, mesaj) }, text);
  const laScolari = () => `🎉 Gata: ${n} e în clasa pregătitoare, în aplicația școlarilor, cu tot ce avea la cei mici.`;
  if (q.fel === 'mic') {
    return h('section', { class: cls.card },
      h('h2', {}, q.amanat ? `🧸 ${n} mai rămâne la cei mici` : `🎒 ${n} începe clasa pregătitoare`),
      h('p', { class: cls.p }, q.amanat
        ? `Ați ales să mai rămână un an la cei mici. Pe ${q.termen_text}, ${n} trece ${singur(c)} în aplicația școlarilor (6–10 ani), cu tot ce are.`
        : `Pe ${q.termen_text}, ${n} trece ${singur(c)} în aplicația școlarilor (6–10 ani), la clasa pregătitoare, cu tot ce are: ${CE_ARE}. Nu trebuie să ${pe(c)} adăugați din nou.`),
      m,
      h('div', { class: cls.rand },
        buton(cls.da, '🎒 Începe acum clasa pregătitoare', 'acum', laScolari),
        q.amanat
          ? buton(cls.alt, 'Anulați amânarea', 'anuleaza', (x) => (x.nivel ? `Bine: ${n} trece la clasa pregătitoare pe ${x.cp?.termen_text || q.termen_text}.` : laScolari()))
          : buton(cls.alt, '🧸 Mai rămâne la cei mici un an', 'amana', (x) => `Bine: ${n} mai rămâne la cei mici. Trece la clasa pregătitoare pe ${x.cp?.termen_text || ''}.`)));
  }
  return h('section', { class: cls.card },
    h('h2', {}, `🎒 ${n} a trecut în clasa pregătitoare`),
    h('p', { class: cls.p }, `Din ${q.trecut_text}, ${n} are aplicația școlarilor (6–10 ani). Tot ce a făcut la cei mici a venit cu ${ea(c) ? 'ea' : 'el'}: ${CE_ARE}. Albumul de la cei mici e în „📒 Albumul meu”, la „🌼 De la cei mici”.`),
    m,
    h('div', { class: cls.rand },
      q.veste ? buton(cls.da, '👍 Am înțeles', 'vazut', () => null) : null,
      ctx.deLaMici ? h('button', { class: cls.alt, type: 'button', onclick: () => ctx.deLaMici(c) }, '🧸 Ce a adus de la cei mici') : null,
      q.poate_inapoi ? buton(cls.alt, '↩️ Mai rămâne la cei mici', 'inapoi', (x) => `Bine: ${n} e din nou la cei mici. Trece la clasa pregătitoare pe ${x.cp?.termen_text || ''}.`) : null));
}

/** 🧸 „De la cei mici”: ce a adus copilul (albumul, „Gata pentru CP”, poveștile, construcțiile). ctx: { api, pagina, inapoi } */
export async function deLaMiciEcran(c, { api, pagina, inapoi }) {
  const bara = h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: inapoi }, '←'), h('div', { class: 'nume' }, `🧸 ${c.first_name}, de la cei mici`, h('small', {}, 'Ce a adus în aplicația școlarilor')));
  pagina(bara, h('section', { class: 'f-card' }, h('p', { class: 'f-mic se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/de-la-mici`);
  } catch (e) {
    return pagina(bara, h('section', { class: 'f-card' }, h('div', { class: 'f-eroare' }, e.message)));
  }
  const card = (...k) => h('section', { class: 'f-card' }, ...k);
  const g = d.gata_cp;
  pagina(bara,
    card(h('h2', {}, `🌼 Albumul cu descoperiri (${d.album.length})`),
      d.album.length ? h('div', { class: 'f-abtibilduri' }, d.album.map((x) => h('div', { class: 'f-abtibild', title: `${x.data}: ${x.cum}` }, h('span', {}, x.emoji), h('small', {}, x.nume))))
        : h('p', { class: 'f-mic' }, 'Albumul de la cei mici a rămas gol.'),
      h('p', { class: 'f-mic' }, `${c.first_name} îl vede și în „📒 Albumul meu”, la „🌼 De la cei mici”.`)),
    card(h('h2', {}, '🎒 Gata pentru clasa pregătitoare'),
      g.pornit ? h('p', {}, `${g.facute.length} din ${g.total} activități făcute împreună.`) : h('p', { class: 'f-mic' }, 'Drumul nu a fost pornit.'),
      g.facute.length ? h('ul', {}, g.facute.map((x) => h('li', {}, `${x.emoji} ${x.titlu}`))) : null,
      g.lista.length ? [h('h3', {}, '📋 Ce știa deja'), h('ul', {}, g.lista.map((x) => h('li', {}, `${x.stare}: ${x.text}`)))] : null),
    card(h('h2', {}, '📚 Poveștile ascultate'),
      d.povesti.length ? h('ul', {}, d.povesti.map((x) => h('li', {}, x.titlu, x.ori > 1 ? h('small', { class: 'f-mic' }, ` · de ${x.ori} ori`) : null))) : h('p', { class: 'f-mic' }, 'Nicio poveste notată.'),
      h('p', { class: 'f-mic' }, `🌙 Povești de noapte: ${d.povesti_noapte} · 🧱 Construcții păstrate: ${d.constructii}`)));
}
