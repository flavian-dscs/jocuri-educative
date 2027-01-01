'use strict';
// 🎂 Ziua de naștere (opțională, doar ziua și luna, FĂRĂ an: nu păstrăm data nașterii) și 🌱 „a crescut copilul?”
// (Flavian, 30.12.2026: „să ai grijă și când crește vârsta, peste un an de zile”).
//
// - zi_nastere = 'LL-ZZ' (de ex. '03-14'). În ziua aceea, copilul e întâmpinat cu „La mulți ani!” (ziua_azi).
// - O dată pe an, de la 1 septembrie (începe școala), părintele e întrebat în zona părintelui, până răspunde:
//     · 6–10 ani: „A trecut Ana în clasa a III-a?” (până la clasa a IV-a);
//     · 3–6 ani: „A trecut Tudor la grupa următoare? Are acum 5 ani?” (până la 6 ani).
//   „Da” crește clasa sau vârsta cu unu; „Nu acum” nu mai întreabă în anul școlar acela (clasa sau vârsta se pot
//   schimba oricând din ✏️ Modifică). Nu schimbăm niciodată singuri (excepția hotărâtă de Flavian pe 01.01.2027: la 6 ani,
//   copilul de la cei mici trece singur la clasa pregătitoare pe 15 septembrie, server/trecere-cp.js). Doar la copiii făcuți în aplicația familiei:
//   la cei legați de școală, clasa o dă școala. (Flavian, 30.12.2026: „o dată pe an, pe 1 septembrie, că atunci
//   începe școala”; fără varianta legată de ziua de naștere.)
// - profil_la = ziua în care părintele a pus ultima dată clasa sau vârsta (fără ea, ziua în care a fost adăugat copilul):
//   un copil adăugat sau schimbat după 1 septembrie nu e întrebat în același an școlar.
const { run } = require('./db');
const { HttpError } = require('./auth');

const F = () => require('./familie');
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const ZILE_LUNA = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

const bisect = (an) => (an % 4 === 0 && an % 100 !== 0) || an % 400 === 0;
const zi = (an, ll) => (ll === '02-29' && !bisect(an) ? `${an}-02-28` : `${an}-${ll}`); // 29 februarie: în ceilalți ani, pe 28

/** 'LL-ZZ' din ce trimite formularul ('LL-ZZ', { luna, zi } sau gol = fără zi de naștere). Aruncă la o zi care nu există. */
function ziNastere(v) {
  if (v == null || v === '') return null;
  let luna; let z;
  if (typeof v === 'object') [luna, z] = [Number(v.luna), Number(v.zi)];
  else {
    const m = String(v).trim().match(/^(\d{1,2})-(\d{1,2})$/);
    if (!m) throw new HttpError(400, 'Alegeți ziua și luna nașterii (fără an).');
    [luna, z] = [Number(m[1]), Number(m[2])];
  }
  if (!Number.isInteger(luna) || luna < 1 || luna > 12 || !Number.isInteger(z) || z < 1 || z > ZILE_LUNA[luna - 1]) throw new HttpError(400, 'Ziua aleasă nu există în luna aceea.');
  return `${String(luna).padStart(2, '0')}-${String(z).padStart(2, '0')}`;
}
/** „14 martie”. */
const ziText = (ll) => (ll ? `${Number(ll.slice(3))} ${LUNI[Number(ll.slice(0, 2)) - 1]}` : null);

/** E azi ziua copilului? (azi = 'AAAA-LL-ZZ', ora României) */
const ziuaAzi = (s, azi = F().ziRo()) => !!s.zi_nastere && zi(Number(azi.slice(0, 4)), s.zi_nastere) === azi;

const anScolar = (azi) => (Number(azi.slice(5, 7)) >= 9 ? Number(azi.slice(0, 4)) : Number(azi.slice(0, 4)) - 1);
const gata = (s) => String(s.crestere_gata || '').split(',').filter(Boolean);
const dinFamilie = (s) => s.org_id === F().orgFamilii() && !s.class_id;
const mic = (s) => s.nivel === 'gradinita';

/** Întrebarea „a crescut?” de acum pentru copil, sau null. */
function intrebare(s, azi = F().ziRo()) {
  if (!dinFamilie(s)) return null;
  const Y = anScolar(azi);
  const cheie = `an:${Y}`;
  const pus = s.profil_la || F().ziRoDin(s.created_at) || '0000-00-00';
  if (pus >= `${Y}-09-01` || gata(s).includes(cheie)) return null;
  if (mic(s)) {
    const v = Number(s.varsta);
    // la 6 ani urmează clasa pregătitoare: copilul trece singur la școlari pe 15 septembrie (server/trecere-cp.js)
    return v >= 3 && v < 6 ? { cheie, fel: 'varsta', acum: v, nou: v + 1 } : null;
  }
  const g = Number(s.grade ?? 1);
  return g >= 0 && g < 4 ? { cheie, fel: 'clasa', acum: g, nou: g + 1 } : null;
}

/** Răspunsul părintelui: 'da' (clasa sau vârsta crește cu unu) sau 'nu' („Nu acum”: nu mai întrebăm în anul școlar acesta). */
function raspunde(s, raspuns, azi = F().ziRo()) {
  const q = intrebare(s, azi);
  if (!q) throw new HttpError(409, 'Nu mai e nimic de confirmat.');
  if (raspuns !== 'da' && raspuns !== 'nu') throw new HttpError(400, 'Răspundeți cu „Da” sau „Nu acum”.');
  const lista = [...gata(s), q.cheie].slice(-6).join(',');
  if (raspuns === 'nu') run('UPDATE students SET crestere_gata = ? WHERE id = ?', lista, s.id);
  else if (q.fel === 'clasa') run('UPDATE students SET grade = ?, profil_la = ?, crestere_gata = ? WHERE id = ?', q.nou, azi, lista, s.id);
  else run('UPDATE students SET varsta = ?, profil_la = ?, crestere_gata = ? WHERE id = ?', q.nou, azi, lista, s.id);
  return q;
}

module.exports = { ziNastere, ziText, ziuaAzi, intrebare, raspunde };
