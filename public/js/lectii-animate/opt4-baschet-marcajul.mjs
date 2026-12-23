// Opțional „Educație prin minibaschet”, clasa a IV-a: acțiuni tactice individuale în apărare: marcajul între atacant și
// coș, marcajul la intercepție (între atacant și minge), marcajul agresiv al jucătorului cu minge; deposedarea: scoaterea
// mingii din dribling, intercepția, smulgerea mingii; deplasările cu pași adăugați și săriturile de pe două picioare. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-baschet-marcajul', titlu: 'Trei feluri de marcaj în apărare', icon: '🛡️', clasa: 4, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minibaschet-marcajul'] };
export const CAPITOLE = ['Pornim', 'Între atacant și coș', 'Intercepție și marcaj agresiv', 'Luăm mingea corect', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['m1', '🥅', 'între atacant și coș'], ['m2', '✋', 'între atacant și minge'], ['m3', '🛡️', 'aproape de cel cu mingea']], 170, { m: 80 });
const OM_COS = [
  { k: 'cos', e: '🥅', x: 312, y: 40, m: 50 },
  { k: 'ap', e: '🔴', l: 'eu, apărătorul', x: 312, y: 170, m: 50 },
  { k: 'at', e: '🔵', l: 'atacantul', x: 312, y: 290, m: 50 },
  { k: 'lin', w: 'coș ← eu ← atacant', c: '#ffffff', m: 20, x: 312, y: 360 },
];
const INTERCEPTIE = [
  { k: 'mg', e: '🔵', l: 'atacantul cu mingea', x: 120, y: 230, m: 50 },
  { k: 'at', e: '🔵', l: 'atacantul meu', x: 500, y: 230, m: 50 },
  { k: 'ap', e: '🔴', l: 'eu, cu brațul în drumul pasei', x: 420, y: 160, m: 50 },
  { k: 'lin', w: '- - - - - drumul pasei - - - - -', c: '#ffffff', m: 18, x: 312, y: 300 },
];
const AGRESIV = [
  et('a1', '👣 aproape de el, la un braț distanță', 312, 80, '#fecaca', 21),
  et('a2', '✋ o mână spre minge, una spre drumul pasei', 312, 150, '#fde68a', 21),
  et('a3', '↔️ pași adăugați, fără să încrucișăm picioarele', 312, 220, '#bfdbfe', 21),
  et('a4', '🚫 fără să-l împingem sau să-l ținem', 312, 290, '#bbf7d0', 21),
];
const DEPOSEDARE = rand([['scot', '👇', 'scot mingea din dribling'], ['int', '🤲', 'interceptez pasa'], ['smulg', '🔄', 'smulg mingea, cu ambele mâini']], 170, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Apărarea e la fel de importantă ca atacul. A marca un atacant înseamnă să-l păzești, ca să nu primească mingea ușor și să nu ajungă la coș. Azi învățăm trei feluri de marcaj.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'În apărare stăm în poziția fundamentală joasă: genunchii îndoiți, greutatea pe pingele, brațele active. Ne deplasăm cu pași adăugați, fără să încrucișăm picioarele.' },
  { c: 'B', q: { text: 'Cum ne deplasăm lateral în apărare?', var: ['cu pași adăugați', 'cu pași încrucișați', 'cu spatele la atacant'], corect: 'cu pași adăugați', bine: 'Corect! Picioarele nu se încrucișează și nu ne împiedicăm.', rau: 'În apărare ne deplasăm cu pași adăugați, fără să încrucișăm picioarele.' } },

  // Între atacant și coș
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul marcaj: între atacant și coș. Apărătorul stă mereu pe linia dintre atacantul lui și coșul pe care îl apără. Așa atacantul nu are drum liber spre coș.', s: { obiecte: OM_COS } },
  { c: 'B', poza: 'arata', t: 'Ne uităm și la atacant, și la minge. Când atacantul se mută, ne mutăm și noi, cu pași adăugați, rămânând între el și coș.', s: { obiecte: cu(OM_COS, 'lin', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde stă apărătorul la marcajul între atacant și coș?', var: ['între atacantul lui și coș', 'în spatele atacantului', 'lângă bancă'], corect: 'între atacantul lui și coș', bine: 'Bravo! Coș, eu, atacant: în această ordine.', rau: 'Apărătorul stă pe linia dintre atacant și coș, ca să-i închidă drumul.' } },

  // Intercepție și marcaj agresiv
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea marcaj: la intercepție. Atacantul nostru nu are mingea, dar un coleg de-al lui vrea să-i paseze. Ne așezăm între atacant și minge, cu brațul în drumul pasei, ca s-o putem prinde.', s: { obiecte: INTERCEPTIE } },
  { c: 'B', q: { text: 'La marcajul la intercepție, unde punem brațul?', var: ['în drumul pasei', 'la spate', 'pe umărul atacantului'], corect: 'în drumul pasei', bine: 'Corect! Brațul întins poate prinde pasa.', rau: 'Brațul îl punem în drumul pasei, ca să prindem mingea înainte de atacant.' } },
  { c: 'B', poza: 'arata', t: 'Al treilea marcaj: agresiv, asupra jucătorului cu minge. Stăm aproape de el, la un braț distanță, cu o mână spre minge și una spre drumul pasei. „Agresiv” înseamnă activ și curajos, nu brutal: nu-l împingem și nu-l ținem.', s: { obiecte: AGRESIV } },
  { c: 'C', poza: 'gandeste', t: 'Deci sunt aproape și activ, dar nu-l ating!' },
  { c: 'B', q: { text: 'Ce înseamnă marcaj „agresiv” la minibaschet?', var: ['aproape și activ, fără să împingem', 'împingem și ținem atacantul', 'stăm departe de el'], corect: 'aproape și activ, fără să împingem', bine: 'Exact! Presăm cu poziția și cu mâinile, nu cu lovituri.', rau: 'Agresiv înseamnă aproape și activ. Împinsul și ținutul sunt fault.' } },

  // Luăm mingea corect
  { cap: 3, c: 'B', poza: 'arata', t: 'Cum luăm mingea, corect? Scoatem mingea din dribling: o atingem de jos în sus, când urcă de pe podea, cu mâna dinspre minge. Lovim mingea, nu mâna atacantului.', s: { obiecte: cu(DEPOSEDARE, 'scot', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Interceptăm: prindem o pasă a adversarului înainte să ajungă la coechipierul lui. Smulgem mingea: când atacantul o ține nesigur, o prindem cu ambele mâini și o rotim scurt spre noi, fără să-l lovim.', s: { obiecte: cu(DEPOSEDARE, ['int', 'smulg'], { lumina: true }) } },
  { c: 'B', q: { text: 'Când scoți mingea din dribling, ce atingi?', var: ['doar mingea', 'mâna atacantului', 'brațul atacantului'], corect: 'doar mingea', bine: 'Corect! Atingerea mâinii lui ar fi fault.', rau: 'Atingem doar mingea. Lovirea mâinii sau a brațului e fault.' } },
  { c: 'B', poza: 'arata', t: 'Când atacantul aruncă, sărim de pe ambele picioare, cu brațul întins în sus spre minge, fără să-l atingem. Apoi ne întoarcem spre coș pentru recuperare.' },
  { c: 'B', q: { text: 'Atacantul aruncă la coș. Cum sari?', var: ['de pe ambele picioare, cu brațul în sus', 'peste el, împingându-l'], corect: 'de pe ambele picioare, cu brațul în sus', bine: 'Bravo! Stabil și fără contact.', rau: 'Sărim de pe ambele picioare, cu brațul în sus, fără să-l atingem pe atacant.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei marcaje și cum luăm mingea corect.', s: { obiecte: [], card: { titlu: '⭐ Marcajul în apărare', randuri: ['Între atacant și coș: coș, eu, atacant', 'La intercepție: între atacant și minge, brațul în drumul pasei', 'Agresiv: aproape și activ, fără să împingem', 'Scoatem, interceptăm sau smulgem doar mingea', 'Pași adăugați; sărim de pe ambele picioare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Marcăm între atacant și coș, între atacant și minge (la intercepție) sau aproape de jucătorul cu minge (agresiv, dar fără să împingem). Atingem doar mingea. Ne deplasăm cu pași adăugați.' });
  return [
    e('La marcajul între atacant și coș, ordinea e: coș, eu și...', null, 'atacantul', ['arbitrul', 'banca']),
    e('Prinderea unei pase a adversarului se numește...', null, 'intercepție', ['dribling', 'fault']),
    e('Marcajul agresiv înseamnă aproape și activ, fără să...', null, 'împingem', ['ne mișcăm', 'privim']),
    e('Când scoatem mingea din dribling, atingem doar...', null, 'mingea', ['mâna atacantului', 'tricoul']),
    e('🛡️ În apărare ne deplasăm lateral cu pași...', 'Cu ce pași ne deplasăm lateral în apărare?', 'adăugați', ['încrucișați', 'înapoi']),
    e('La smulgerea mingii o prindem cu...', null, 'ambele mâini', ['un deget', 'piciorul']),
  ];
}
