// Ora de fotbal (opțional), clasa pregătitoare: Lovirea mingii cu piciorul: piciorul de sprijin lângă minge, privirea
// pe minge, piciorul care lovește vine din spate, mingea lovită la mijloc ca să meargă pe jos; pasa la coleg, cu ambele
// picioare; doar portarul prinde mingea cu mâinile. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt0-fotbal-lovirea-mingii', titlu: 'Lovirea mingii cu piciorul', icon: '🦶', clasa: 0, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['0-ora-de-fotbal-lovirea-mingii'] };
export const CAPITOLE = ['Pornim', 'Pas cu pas', 'Pasa la coleg', 'Siguranța', 'Regula'];

const PASII = coloanaCuv([['1', '1. privesc mingea'], ['2', '2. piciorul de sprijin lângă minge'], ['3', '3. piciorul vine din spate'], ['4', '4. lovesc mingea la mijloc']], 90, {}, 70);
const PASA = [
  { k: 'eu', e: '🧒', l: 'eu', m: 70, x: 110, y: 180 },
  { k: 'minge', e: '⚽', m: 40, x: 200, y: 210 },
  { k: 'drum', w: '→ → → pe jos', c: '#ffffff', m: 22, x: 330, y: 210 },
  { k: 'coleg', e: '👧', l: 'colegul', m: 70, x: 510, y: 180 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm cum lovim mingea cu piciorul.', s: { obiecte: rand([['picior', '🦶'], ['minge', '⚽']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'La fotbal lovim mingea cu piciorul. Doar portarul poate prinde mingea cu mâinile.' },
  { c: 'B', q: { text: 'Cu ce lovim mingea la fotbal?', var: ['cu piciorul', 'cu mâna', 'cu cotul'], corect: 'cu piciorul', bine: 'Corect! La fotbal mingea se lovește cu piciorul.', rau: 'La fotbal lovim mingea cu piciorul, nu cu mâna.' } },

  // Pas cu pas
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi privim mingea. Ochii stau pe minge când o lovim.', s: { obiecte: cu(PASII, '1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Punem un picior lângă minge. El e piciorul de sprijin. Ne ține în echilibru.', s: { obiecte: cu(PASII, '2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Vârful piciorului de sprijin arată unde vrem să meargă mingea.' },
  { c: 'B', q: { text: 'Unde punem piciorul de sprijin?', var: ['lângă minge', 'pe minge', 'foarte departe'], corect: 'lângă minge', bine: 'Bravo! Lângă minge, ca să stăm în echilibru.', rau: 'Piciorul de sprijin stă lângă minge.' }, s: { obiecte: cu(PASII, '2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Celălalt picior vine din spate, ca un pendul. Și lovește mingea la mijloc.', s: { obiecte: cu(PASII, ['3', '4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă lovim mingea la mijloc, ea merge pe jos. Brațele ne ajută să stăm drept.' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă lovesc mingea pe jos, pe lângă?' },
  { c: 'B', poza: 'bucuros', t: 'Nu-i nimic! Încerci din nou. Cu fiecare încercare iese mai bine.' },
  { c: 'B', q: { text: 'Unde lovim mingea ca să meargă pe jos?', var: ['la mijloc', 'deasupra', 'nu o lovim'], corect: 'la mijloc', bine: 'Corect! Lovită la mijloc, mingea merge pe jos.', rau: 'Lovim mingea la mijloc, ca să meargă pe jos.' }, s: { obiecte: cu(PASII, '4', { lumina: true }) } },

  // Pasa la coleg
  { cap: 2, c: 'B', poza: 'arata', t: 'Pasa înseamnă să trimitem mingea unui coleg. O lovim spre el, pe jos.', s: { obiecte: PASA } },
  { c: 'B', poza: 'arata', t: 'La pasă nu lovim prea tare. Colegul trebuie s-o poată opri.', s: { obiecte: cu(PASA, 'drum', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ne uităm la coleg înainte de pasă. El trebuie să ne vadă.', s: { obiecte: cu(PASA, 'coleg', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Exersăm cu ambele picioare: și cu dreptul, și cu stângul.' },
  { c: 'B', q: { text: 'Cât de tare lovim mingea la pasă?', var: ['atât cât s-o poată opri colegul', 'cât putem de tare', 'deloc'], corect: 'atât cât s-o poată opri colegul', bine: 'Bravo! O pasă bună ajunge ușor la coleg.', rau: 'La pasă lovim atât cât să o poată opri colegul.' }, s: { obiecte: PASA } },

  // Siguranța
  { cap: 3, c: 'B', poza: 'arata', t: 'Lovim mingea doar când profesorul spune. Nu lovim spre cineva care nu privește.' },
  { c: 'B', poza: 'arata', t: 'Lovim doar mingea, niciodată un coleg. Dacă ne-am lovit, anunțăm profesorul.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum lovim mingea!', s: { obiecte: [], card: { titlu: '⭐ Lovirea mingii', randuri: ['Privesc mingea', 'Piciorul de sprijin lângă minge', 'Lovesc mingea la mijloc', 'La pasă, nu prea tare', 'Exersez cu ambele picioare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Privim mingea, punem piciorul de sprijin lângă ea și o lovim la mijloc. La pasă nu lovim prea tare.' });
  return [
    e('👀 Când lovim mingea, privim...', 'mingea', ['cerul', 'pantofii colegului']),
    e('Piciorul de sprijin stă...', 'lângă minge', ['pe minge', 'în aer']),
    e('⚽ Lovită la mijloc, mingea merge...', 'pe jos', ['în nori', 'înapoi']),
    e('Pasa este mingea trimisă unui...', 'coleg', ['copac', 'câine']),
    e('Exersăm cu piciorul drept și cu cel...', 'stâng', ['din spate', 'de lemn']),
    e('✋ Mingea o poate prinde cu mâinile doar...', 'portarul', ['oricine', 'colegul de bancă']),
  ];
}
