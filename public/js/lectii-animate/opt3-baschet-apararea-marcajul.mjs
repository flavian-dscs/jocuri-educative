// Opțional „Educație prin minibaschet”, clasa a III-a: jocul în apărare: poziția fundamentală (înaltă, medie, joasă);
// deplasarea cu pași adăugați spre dreapta și spre stânga, înainte și înapoi; alergarea laterală și schimbarea
// direcției; săriturile pe un picior; marcajul între atacant și coș; deposedarea fără contact: scoaterea mingii din
// dribling, intercepția, smulgerea mingii (atingem doar mingea; nu lovim, nu împingem). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-baschet-apararea-marcajul', titlu: 'În apărare: poziția, pașii și marcajul', icon: '🛡️', clasa: 3, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minibaschet-apararea-marcajul'] };
export const CAPITOLE = ['Poziția de apărare', 'Pașii adăugați', 'Marcajul', 'Luăm mingea corect', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const POZITIA = coloanaCuv([['p1', 'genunchii îndoiți: poziție medie sau joasă'], ['p2', 'picioarele mai depărtate decât umerii'], ['p3', 'spatele drept, ușor aplecat'], ['p4', 'brațele active: o mână sus, una jos']], 90, { m: 21, bg: '#e0f2fe' }, 72);
const ADAUGATI = [
  { k: 'om', e: '🧍', m: 90, x: 312, y: 170 },
  { k: 'st', w: '⬅️', m: 50, x: 180, y: 170 }, { k: 'dr', w: '➡️', m: 50, x: 444, y: 170 },
  et('a1', 'piciorul din partea mersului pleacă primul', 312, 290, '#dbeafe', 20),
  et('a2', 'celălalt se apropie; picioarele nu se încrucișează', 312, 345, '#eff6ff', 19),
];
const DIRECTII = rand([['dr', '➡️', 'spre dreapta'], ['st', '⬅️', 'spre stânga'], ['in', '⬆️', 'înainte'], ['na', '⬇️', 'înapoi']], 170, { m: 70 });
const MARCAJ = [
  { k: 'cos', e: '🗑️', l: 'coșul nostru', m: 70, x: 540, y: 200 },
  { k: 'ap', e: '🛡️', l: 'eu, apărătorul', m: 70, x: 380, y: 200 },
  { k: 'at', e: '🏃', l: 'atacantul', m: 70, x: 200, y: 200 },
  et('m', 'atacant → eu → coș', 312, 330, '#fef3c7', 24),
  et('b', 'la o lungime de braț de atacant', 312, 70, '#e0f2fe', 20),
];
const DEPOSEDARE = coloanaCuv([['d1', 'scot mingea din dribling: ating doar mingea'], ['d2', 'intercepția: prind pasa adversarului'], ['d3', 'smulg mingea: trag de minge, nu de mâini']], 100, { m: 21, bg: '#dcfce7' }, 90);
const NU = [
  et('n1', 'nu lovesc mâinile adversarului', 312, 110, '#fee2e2', 22),
  et('n2', 'nu împing, nu țin de tricou', 312, 190, '#fee2e2', 22),
  et('n3', 'lovit, împins, ținut: greșeală', 312, 270, '#fecaca', 22),
];

export const PASI = [
  // Poziția de apărare
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Când cealaltă echipă are mingea, noi suntem în apărare. Azi învățăm poziția de apărare, pașii adăugați, marcajul și cum luăm mingea corect.' },
  { c: 'B', poza: 'arata', t: 'În apărare stăm în poziția fundamentală, de obicei medie sau joasă: genunchii îndoiți, picioarele puțin mai depărtate decât umerii, spatele drept, ușor aplecat.', s: { obiecte: cu(POZITIA, ['p1', 'p2', 'p3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Brațele sunt active: o mână sus, ca să încurce aruncarea și pasele, și una jos, spre minge. Privim atacantul, nu doar mingea.', s: { obiecte: cu(POZITIA, 'p4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce poziție folosim de obicei în apărare?', var: ['medie sau joasă, cu genunchii îndoiți', 'înaltă, cu picioarele întinse', 'șezând, pe podea'], corect: 'medie sau joasă, cu genunchii îndoiți', bine: 'Corect! Așa ne putem mișca repede în orice parte.', rau: 'În apărare stăm în poziție medie sau joasă, cu genunchii îndoiți.' } },

  // Pașii adăugați
  { cap: 1, c: 'B', poza: 'arata', t: 'În apărare ne deplasăm cu pași adăugați. Spre dreapta: piciorul drept pleacă primul, iar stângul se apropie de el. Picioarele nu se încrucișează și nu se lipesc.', s: { obiecte: ADAUGATI } },
  { c: 'B', poza: 'arata', t: 'Pașii adăugați îi facem spre dreapta și spre stânga, dar și înainte și înapoi. Rămânem jos, cu genunchii îndoiți, și nu sărim în sus în timpul pașilor.', s: { obiecte: DIRECTII } },
  { c: 'C', poza: 'gandeste', t: 'Dacă încrucișez picioarele, mă pot împiedica și atacantul trece pe lângă mine!' },
  { c: 'B', q: { text: 'La pașii adăugați spre stânga, ce picior pleacă primul?', var: ['stângul', 'dreptul'], corect: 'stângul', bine: 'Corect! Piciorul din partea mersului pleacă primul.', rau: 'Spre stânga, piciorul stâng pleacă primul, iar dreptul se apropie.' } },
  { c: 'B', q: { text: 'La pașii adăugați, picioarele...', var: ['nu se încrucișează', 'se încrucișează la fiecare pas', 'stau lipite tot timpul'], corect: 'nu se încrucișează', bine: 'Bravo! Așa rămânem în echilibru.', rau: 'La pașii adăugați, picioarele nu se încrucișează.' } },
  { c: 'B', poza: 'arata', t: 'Când atacantul aleargă repede, alergăm și noi lateral sau ne întoarcem și schimbăm direcția. Uneori sărim pe un picior, ca să ajungem la o pasă.' },

  // Marcajul
  { cap: 2, c: 'B', poza: 'arata', t: 'Marcajul înseamnă să păzim un atacant. Regula de aur: stăm între atacant și coșul nostru, la o lungime de braț de el. Așa îi închidem drumul spre coș.', s: { obiecte: MARCAJ } },
  { c: 'B', q: { text: 'Unde stă apărătorul la marcaj?', var: ['între atacant și coș', 'în spatele atacantului', 'lângă banca rezervelor'], corect: 'între atacant și coș', bine: 'Corect! Atacant, apărător, coș: în această ordine.', rau: 'La marcaj stăm între atacant și coșul nostru.' } },
  { c: 'B', poza: 'arata', t: 'Ne mișcăm odată cu atacantul: dacă el merge spre dreapta, mergem și noi, cu pași adăugați. Nu-l atingem, nu-l împingem, doar îi stăm în cale.' },

  // Luăm mingea corect
  { cap: 3, c: 'B', poza: 'arata', t: 'Avem trei feluri de a lua mingea. Scoaterea mingii din dribling: atingem mingea când sare de pe podea. Intercepția: prindem pasa adversarului. Smulgerea mingii: tragem de minge, nu de mâinile adversarului.', s: { obiecte: DEPOSEDARE } },
  { c: 'B', poza: 'arata', t: 'Atingem doar mingea. Nu lovim mâinile adversarului, nu împingem și nu-l ținem de tricou. Lovitul, împinsul sau ținutul adversarului sunt greșeli, iar arbitrul fluieră.', s: { obiecte: NU } },
  { c: 'B', q: { text: 'Ce este intercepția?', var: ['prind pasa adversarului', 'împing atacantul', 'trag adversarul de tricou'], corect: 'prind pasa adversarului', bine: 'Corect! Mingea ajunge la noi în loc să ajungă la coechipierul lui.', rau: 'Intercepția înseamnă să prinzi pasa adversarului.' } },
  { c: 'B', q: { text: 'Când scoți mingea din dribling, ce atingi?', var: ['doar mingea', 'mâna adversarului', 'brațul și umărul lui'], corect: 'doar mingea', bine: 'Bravo! Atingem doar mingea, fără contact.', rau: 'Atingem doar mingea. Lovitul sau împinsul adversarului e greșeală.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne apărăm.', s: { obiecte: [], card: { titlu: '⭐ În apărare', randuri: ['Poziție medie sau joasă, brațele active', 'Pași adăugați: picioarele nu se încrucișează', 'Marcajul: între atacant și coș', 'Scot mingea, interceptez, smulg mingea', 'Ating doar mingea, nu adversarul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În apărare: poziție joasă, pași adăugați fără să încrucișăm picioarele, stăm între atacant și coș și atingem doar mingea.' });
  return [
    e('La marcaj, apărătorul stă între atacant și...', null, 'coșul propriei echipe', ['banca rezervelor', 'linia de fund adversă']),
    e('Pașii adăugați îi facem...', null, 'în toate cele patru direcții', ['doar înainte', 'doar sărind']),
    e('A prinde pasa adversarului se numește...', null, 'intercepție', ['dribling', 'repunere']),
    e('În apărare, privim...', null, 'atacantul și mingea', ['tribuna', 'doar podeaua']),
    e('Când smulgem mingea, tragem de...', null, 'minge', ['mâinile adversarului', 'tricoul lui']),
    e('Să împingi adversarul înseamnă...', null, 'o greșeală', ['un punct pentru tine', 'o apărare bună']),
  ];
}
