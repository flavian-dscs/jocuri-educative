// 🏕️ Cercetaș pentru cei mici (căsuța 🏕️ din /mici, 3–6 ani): teme mari, cu desene; fișele (le citește părintele sau
// Kooli, când propozițiile sunt înregistrate), clipul cu varianta scurtă a textelor și întrebări cu răspunsuri desenate.
// La final: insigna temei (abțibild în album, fără bănuți: cei mici nu primesc bănuți) și o intrare în jurnalul zilei.
// Se încarcă doar când copilul deschide căsuța (pachetul de pornire al /mici rămâne mic).
import * as U from './ui.mjs';
import { nivelDupaVarsta } from './cercetas.mjs';
import { SPUNE } from './texte.mjs';

/** o: din aplicația celor mici (copil, varsta, api, bucurie, facut, urechea, ton, laFinal, maiPoate) */
export async function cercetasMici(loc, o) {
  U.stil();
  U.pozaInBula(null); // Kooli e deja în bara de sus a /mici
  const ton = o.ton || (() => {});
  let d = { niveluri: ['g3', 'g4', 'g5'], insigne: [] };
  try { d = await o.api(`/copii/${o.copil}/cercetas`); } catch { /* fără internet: temele merg, insigna nu se salvează */ }
  if (!loc.isConnected) return;
  let nivel = d.niveluri.includes(d.nivel) ? d.nivel : nivelDupaVarsta(o.varsta || 5);
  const are = (cheie) => (d.insigne || []).includes(`${nivel}:${cheie}`);

  async function lista() {
    U.taci();
    const D = await U.nivelDate(nivel);
    if (!loc.isConnected) return;
    o.urechea?.(() => U.spune(SPUNE.alege));
    loc.replaceChildren(el('div', { class: 'cs' },
      U.bula(SPUNE.salut).nod,
      el('p', { class: 'm-text-parinte' }, 'Pentru părinte: Kooli îi arată copilului cum să fie în siguranță afară. Citiți-i sfaturile de sub desene; la întrebări, copilul atinge desenul potrivit. Afară, totul se face împreună cu un adult.'),
      U.niveluriBtn(d.niveluri, nivel, (n) => ((nivel = n), ton('atinge'), lista()), { propriu: d.nivel || nivelDupaVarsta(o.varsta || 5), cui: 'vârsta ta' }),
      U.listaTeme(D.TEME, { are, alege: (t) => (ton('atinge'), o.maiPoate && !o.maiPoate() ? o.laFinal?.() : parcurs(t)) }),
      U.weekendCard(D.WEEKEND, { nivel })));
  }

  function parcurs(t) {
    o.urechea?.(() => U.spune(t.fise[0].text));
    U.fise(loc, t, { mic: true, laGata: () => (ton('atinge'), U.clip(loc, t.clip, { mic: true, laGata: () => (ton('atinge'), U.quiz(loc, t, { mic: true, laGata: (r) => gata(t, r) })) })) });
  }

  async function gata(t, raspunsuri) {
    let x = null;
    try {
      x = await o.api(`/copii/${o.copil}/cercetas/gata`, { nivel, tema: U.idTema(t), raspunsuri });
    } catch {
      // fără internet: notăm aici, ca să-i arătăm copilului insigna (nu se salvează)
      const { noteaza } = await import('./cercetas.mjs');
      x = noteaza(t, raspunsuri);
    }
    if (!loc.isConnected) return;
    if (x?.insigna) {
      ton('bine');
      o.bucurie?.(true);
      const cheie = `${nivel}:${U.idTema(t)}`;
      if (!d.insigne?.includes(cheie)) (d.insigne ||= []).push(cheie);
      o.facut?.('joaca', `cercetas-${cheie}`, `🏕️ ${t.titlu}`); // 🌼 intră în jurnalul zilei (ca o joacă)
    }
    U.rezultat(loc, t, x, { alta: () => (ton('atinge'), lista()), reia: () => (ton('atinge'), parcurs(t)) });
  }

  await lista();
}

const el = (...a) => U.el(...a);
