// Opțional Minihandbal, clasa a IV-a: în apărare: poziția fundamentală și mișcarea specifică în teren (alergare cu
// fața și cu spatele, opriri, porniri, întoarceri), atacarea adversarului cu corpul, marcajul strâns; proba:
// deplasarea în poziție fundamentală de apărare în formă de triunghi. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-handbal-marcajul-strans', titlu: 'În apărare: poziția, atacarea cu corpul, marcajul strâns', icon: '🛡️', clasa: 4, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minihandbal-apararea-marcajul-strans'] };
export const CAPITOLE = ['Pornim', 'Poziția și mișcarea în apărare', 'Atacarea cu corpul', 'Marcajul strâns și proba', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['poz', '🛡️', 'poziția'], ['corp', '🧍', 'atacarea cu corpul'], ['mar', '👥', 'marcajul strâns']], 170, { m: 90 });
const POZITIE = [
  ob('ap', '🛡️', '', 140, 200, 110),
  et('a', 'picioarele depărtate, puțin mai mult decât umerii', 400, 70, '#bfdbfe', 18),
  et('b', 'genunchii îndoiți, greutatea pe pingele', 400, 135, '#bfdbfe', 18),
  et('c', 'trunchiul ușor aplecat, spatele drept', 400, 200, '#bfdbfe', 18),
  et('d', 'brațele sus, îndoite din cot', 400, 265, '#bfdbfe', 18),
  et('e', 'privirea la adversar și la minge', 400, 330, '#bfdbfe', 18),
];
const MISCARE = rand([['f', '⬆️', 'cu fața'], ['s', '⬇️', 'cu spatele'], ['o', '✋', 'opriri'], ['p', '⚡', 'porniri'], ['i', '🔄', 'întoarceri']], 170, { m: 70 });
const CORP = [
  ob('at', '🤾', 'atacantul', 180, 170, 80), ob('ap', '🛡️', 'apărătorul', 430, 170, 80),
  et('da', '✔ ies în fața lui, cu pieptul, brațele îndoite', 312, 290, '#bbf7d0', 19),
  et('nu', '✖ nu împing cu mâinile, nu țin, nu lovesc, nu vin din spate', 312, 345, '#fecaca', 18),
];
const MARCAJ = [
  { k: 'poarta', e: '🥅', x: 312, y: 360, m: 70 },
  ob('ap', '🛡️', 'eu', 312, 250, 70), ob('at', '🤾', 'adversarul meu', 312, 130, 70),
  et('n', 'la o lungime de braț, între el și poarta mea', 312, 40, '#fde68a', 19),
];
const TRIUNGHI = [
  { k: 'j1', e: '🔺', m: 46, x: 312, y: 80 }, { k: 'j2', e: '🔺', m: 46, x: 160, y: 300 }, { k: 'j3', e: '🔺', m: 46, x: 464, y: 300 },
  { k: 'l', w: '△', c: '#ffffff', m: 200, x: 312, y: 210 },
  et('n', 'în poziție fundamentală, fără să încrucișez picioarele', 312, 370, '#fde68a', 18),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un meci nu se câștigă doar cu goluri date, ci și cu goluri apărate. Azi învățăm să apărăm: poziția fundamentală, mișcarea în apărare, atacarea adversarului cu corpul și marcajul strâns.', s: { obiecte: START } },

  // Poziția fundamentală
  { cap: 1, c: 'B', poza: 'arata', t: 'Poziția fundamentală de apărare: picioarele depărtate puțin mai mult decât umerii, genunchii îndoiți, greutatea pe partea din față a tălpii. Trunchiul e ușor aplecat, dar spatele rămâne drept.', s: { obiecte: cu(POZITIE, ['a', 'b', 'c'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Brațele stau sus, îndoite din cot, ca să închidem drumul pasei și al aruncării. Privim adversarul și mingea în același timp. Din această poziție putem pleca imediat în orice direcție.', s: { obiecte: cu(POZITIE, ['d', 'e'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum stau genunchii în poziția fundamentală de apărare?', var: ['îndoiți', 'întinși, țepeni', 'lipiți unul de altul'], corect: 'îndoiți', bine: 'Corect! Genunchii îndoiți ne lasă să pornim repede.', rau: 'În poziția de apărare genunchii sunt îndoiți, ca să pornim imediat.' } },

  // Mișcarea în apărare
  { c: 'B', poza: 'arata', t: 'Apărătorul se mișcă mult: alergăm cu fața spre adversar sau cu spatele, ne oprim, pornim și ne întoarcem. Lateral mergem cu pași adăugați, fără să încrucișăm picioarele și fără să ne ridicăm din poziție.', s: { obiecte: MISCARE } },
  { c: 'B', poza: 'arata', t: 'Când adversarii pornesc pe contraatac, ne întoarcem și alergăm cu fața spre poarta noastră, cât de repede putem. Aproape de poarta noastră ne întoarcem din nou cu fața spre ei și reluăm poziția de apărare.', s: { obiecte: cu(MISCARE, ['i', 'p'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum ne deplasăm lateral în apărare?', var: ['cu pași adăugați, fără să încrucișăm', 'cu pași încrucișați', 'sărind pe un picior'], corect: 'cu pași adăugați, fără să încrucișăm', bine: 'Bravo! Așa nu ne împiedicăm și rămânem în poziție.', rau: 'Lateral mergem cu pași adăugați: picioarele nu se încrucișează.' } },

  // Atacarea cu corpul
  { cap: 2, c: 'B', poza: 'arata', t: 'Atacarea adversarului cu corpul: când atacantul vine spre poartă, apărătorul iese în fața lui și îl oprește cu pieptul, cu brațele îndoite. Ne așezăm din față, în calea lui, înainte să ajungă la noi.', s: { obiecte: cu(CORP, 'da', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ce nu e voie: să împingem cu mâinile, să ținem de braț sau de tricou, să lovim, să tragem sau să venim din spate. Acestea sunt greșeli și pot aduce eliminare. Contactul e doar din față, cu trunchiul, controlat.', s: { obiecte: cu(CORP, 'nu', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci îl opresc stând în calea lui, nu îmbrâncindu-l!' },
  { c: 'B', q: { text: 'Cum avem voie să oprim atacantul?', var: ['din față, cu trunchiul, brațele îndoite', 'împingându-l cu mâinile', 'trăgându-l de tricou din spate'], corect: 'din față, cu trunchiul, brațele îndoite', bine: 'Corect! Contactul e frontal și controlat.', rau: 'Atacantul îl oprim doar din față, cu trunchiul. Nu împingem, nu ținem, nu tragem.' } },

  // Marcajul strâns
  { cap: 3, c: 'B', poza: 'arata', t: 'Marcajul strâns: stăm foarte aproape de adversarul nostru, la o lungime de braț, mereu între el și poarta noastră. Îl urmăm oriunde merge, ca să nu poată primi mingea ușor.', s: { obiecte: MARCAJ } },
  { c: 'B', poza: 'arata', t: 'Ne uităm la el și la minge, dintr-o parte, ca să le vedem pe amândouă. Dacă el pornește, pornim și noi, cu pași de apărare. Marcajul strâns cere atenție și picioare rapide, dar fără să-l ținem cu mâinile.', s: { obiecte: cu(MARCAJ, 'n', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde stăm la marcajul strâns?', var: ['aproape de adversar, între el și poarta noastră', 'departe de el, la mijlocul terenului', 'în spatele porții'], corect: 'aproape de adversar, între el și poarta noastră', bine: 'Bravo! Așa îi închidem drumul spre poartă.', rau: 'La marcajul strâns stăm aproape, la o lungime de braț, între adversar și poarta noastră.' } },

  // Proba triunghiului
  { c: 'B', poza: 'arata', t: 'Proba: deplasarea în poziție fundamentală de apărare în formă de triunghi. Trei jaloane formează un triunghi. Ne mișcăm de la un jalon la altul înainte, lateral și înapoi, rămânând tot timpul în poziția de apărare.', s: { obiecte: TRIUNGHI } },
  { c: 'B', poza: 'arata', t: 'Ce urmărește profesorul: genunchii rămân îndoiți, nu ne ridicăm; picioarele nu se încrucișează; brațele sunt sus și privirea înainte. Viteza contează, dar mai întâi corectitudinea.', s: { obiecte: cu(TRIUNGHI, 'n', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce urmărește profesorul la proba triunghiului?', var: ['să rămânem în poziția de apărare', 'să alergăm drept, cu spatele țeapăn', 'să sărim peste jaloane'], corect: 'să rămânem în poziția de apărare', bine: 'Corect! Genunchii îndoiți, fără pași încrucișați.', rau: 'La proba triunghiului rămânem tot timpul în poziția fundamentală de apărare.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum apărăm.', s: { obiecte: [], card: { titlu: '⭐ În apărare', randuri: ['Poziția: picioare depărtate, genunchi îndoiți, brațe sus', 'Lateral cu pași adăugați, fără să încrucișez', 'Atacarea cu corpul: din față, cu pieptul, controlat', 'Nu împing, nu țin, nu lovesc, nu vin din spate', 'Marcaj strâns: la un braț, între adversar și poarta mea'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În poziția de apărare avem genunchii îndoiți și brațele sus. Lateral mergem cu pași adăugați. Atacantul îl oprim din față, cu trunchiul, fără să împingem sau să ținem. La marcajul strâns stăm aproape, între adversar și poarta noastră.' });
  return [
    e('În apărare, brațele stau...', null, 'sus, îndoite', ['la spate', 'în buzunare']),
    e('Lateral ne deplasăm cu pași...', null, 'adăugați', ['încrucișați', 'de dans']),
    e('Atacantul îl oprim din...', null, 'față', ['spate', 'tribună']),
    e('La marcajul strâns stăm între adversar și...', null, 'poarta noastră', ['banca de rezerve', 'poarta lor']),
    e('🔺 Proba de apărare se face între jaloane așezate în...', 'Cum sunt așezate jaloanele la proba de apărare?', 'triunghi', ['linie dreaptă', 'cerc mare']),
    e('Să ții adversarul de tricou este...', null, 'o greșeală', ['voie', 'o fentă']),
  ];
}
