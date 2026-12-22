// Educație nutrițională (opțional), clasa I: Cerealele, legumele verzi, fructele uscate și leguminoasele. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-nutritie-cereale-legume', titlu: 'Cerealele, legumele verzi, fructele uscate și leguminoasele', icon: '🌾', clasa: 1, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-nutritionala-cereale-legume-leguminoase'] };
export const CAPITOLE = ['Pornim', 'Cerealele', 'Legumele verzi', 'Fructele uscate', 'Leguminoasele', 'Regula'];

const CEREALE = rand([['paine', '🍞', 'pâine'], ['paste', '🍝', 'paste'], ['orez', '🍚', 'orez'], ['ovaz', '🥣', 'fulgi de ovăz']], 250, { m: 70 });
const VERZI = rand([['broccoli', '🥦', 'broccoli'], ['spanac', '🌿', 'spanac'], ['salata', '🥬', 'salată verde']], 160, { m: 100 });
const USCATE = rand([['stafide', '🍇', 'stafide'], ['smochine', '🟤', 'smochine'], ['curmale', '🌴', 'curmale']], 160, { m: 90 });
const BOABE = [
  { k: 'fasole', box: true, w: '⚪ 🔴 ⚫ fasole', bg: '#fff3e0', c: '#5d4037', x: 312, y: 90, m: 28 },
  { k: 'linte', box: true, w: '🟢 🔴 🟡 linte', bg: '#fff3e0', c: '#5d4037', x: 312, y: 170, m: 28 },
  { k: 'mazare', box: true, w: '🫛 mazăre', bg: '#fff3e0', c: '#5d4037', x: 312, y: 250, m: 28 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi descoperim patru grupe de alimente: cerealele, legumele verzi, fructele uscate și leguminoasele.', s: { obiecte: rand([['g', '🌾', 'cereale'], ['b', '🥦', 'legume verzi'], ['s', '🍇', 'fructe uscate'], ['f', '🫘', 'leguminoase']], 160, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Leguminoase? Ce cuvânt lung! Ce înseamnă?' },
  { c: 'B', poza: 'bucuros', t: 'Afli imediat. Hai să le luăm pe rând!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cerealele sunt plante cu boabe, cum sunt grâul, orezul și ovăzul. Boabele de grâu se macină și se face făina.', s: { obiecte: [{ k: 'grau', e: '🌾', l: 'grâu', x: 170, y: 140, m: 100 }, { k: 'sag', e: '➡️', x: 312, y: 140, m: 60 }, { k: 'faina', box: true, w: '🤍 făină', bg: '#fff', c: '#6d4c41', x: 454, y: 140, m: 32 }] } },
  { c: 'B', poza: 'arata', t: 'Din făină se fac pâinea, biscuiții și pastele. Multe paste se fac din grâu dur. Mai mâncăm și orez și fulgi de ovăz.', s: { obiecte: [{ k: 'faina', box: true, w: '🤍 făină', bg: '#fff', c: '#6d4c41', x: 312, y: 100, m: 30 }, ...CEREALE] } },
  { c: 'B', poza: 'arata', t: 'Cerealele ne dau energie pentru joacă și pentru învățat.', s: { obiecte: cu(CEREALE, ['paine', 'ovaz'], { lumina: true }) } },
  { c: 'B', q: { text: 'Din ce se face făina?', var: ['din boabe de grâu măcinate', 'din lapte', 'din frunze de spanac'], corect: 'din boabe de grâu măcinate', bine: 'Bravo! Boabele de grâu se macină și devin făină.', rau: 'Făina se face din boabe de grâu, măcinate foarte mărunt.' }, s: { obiecte: [{ k: 'grau', e: '🌾', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, legumele verzi: broccoli, spanacul și salata verde. Ele ne dau vitamine.', s: { obiecte: VERZI } },
  { c: 'B', poza: 'arata', t: 'Salata verde o mâncăm crudă, bine spălată. Broccoli și spanacul le putem găti.', s: { obiecte: cu(VERZI, 'salata', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Broccoli arată ca un copăcel mic!' },
  { c: 'B', q: { text: 'Care dintre acestea este o legumă verde?', var: ['spanacul', 'orezul', 'stafidele'], corect: 'spanacul', bine: 'Corect! Spanacul are frunze verzi.', rau: 'Spanacul este o legumă verde. Orezul e o cereală, iar stafidele sunt fructe uscate.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Fructele uscate sunt fructe din care a ieșit apa. Stafidele sunt struguri uscați. Mai avem smochine și curmale.', s: { obiecte: USCATE } },
  { c: 'B', poza: 'arata', t: 'Fructele uscate sunt dulci și foarte gustoase. De aceea, le mâncăm câte puțin, ca gustare.', s: { obiecte: cu(USCATE, ['stafide', 'smochine', 'curmale'], { lumina: true }) } },
  { c: 'B', q: { text: 'Stafidele sunt...', var: ['struguri uscați', 'mere tăiate', 'boabe de fasole'], corect: 'struguri uscați', bine: 'Perfect! Strugurii uscați devin stafide.', rau: 'Stafidele sunt struguri din care a ieșit apa.' }, s: { obiecte: [{ k: 'strugure', e: '🍇', x: 312, y: 150, m: 130 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Leguminoasele sunt plante care își țin boabele în păstăi. Așa sunt fasolea, lintea și mazărea.', s: { obiecte: BOABE } },
  { c: 'B', poza: 'arata', t: 'Fasolea poate fi albă, roșie sau neagră. Lintea poate fi verde, roșie sau galbenă.', s: { obiecte: cu(BOABE, ['fasole', 'linte'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Boabele uscate se fierb mult, până devin moi. Leguminoasele ne dau proteine, ca să creștem.', s: { obiecte: [{ k: 'oala', e: '🍲', x: 312, y: 160, m: 130 }] } },
  { c: 'B', q: { text: 'Ce culoare NU are lintea?', var: ['albastră', 'roșie', 'verde'], corect: 'albastră', bine: 'Bravo! Lintea poate fi verde, roșie sau galbenă, dar nu albastră.', rau: 'Lintea poate fi verde, roșie sau galbenă. Linte albastră nu există.' }, s: { obiecte: BOABE } },
  { c: 'B', poza: 'arata', t: 'Activitate: cu un adult lângă tine, pune pe masă o mână de fasole uscată și sorteaz-o pe culori. Boabele nu se pun în gură sau în nas!', s: { obiecte: rand([['alb', '⚪', 'albă'], ['rosu', '🔴', 'roșie'], ['negru', '⚫', 'neagră']], 160, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Fac trei grămăjoare: albă, roșie și neagră!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte grupele învățate azi!', s: { obiecte: [], card: { titlu: '⭐ Patru grupe', randuri: ['🌾 Cereale: pâine, paste, orez, ovăz', '🥦 Legume verzi: broccoli, spanac, salată', '🍇 Fructe uscate: stafide, smochine, curmale', '🫘 Leguminoase: fasole, linte, mazăre'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Cereale: pâine, orez, ovăz. Legume verzi: broccoli, spanac. Fructe uscate: stafide, curmale. Leguminoase: fasole, linte, mazăre.' });
  return [
    e('🍞 Pâinea se face din...', 'făină', ['lapte', 'stafide']),
    e('🥣 Fulgii de ovăz sunt...', 'cereale', ['legume verzi', 'fructe uscate']),
    e('🥦 Broccoli este...', 'o legumă verde', ['un fruct uscat', 'o cereală']),
    e('🥬 Salata verde o mâncăm...', 'bine spălată', ['nespălată', 'cu pământ']),
    e('🌴 Curmalele sunt...', 'fructe uscate', ['leguminoase', 'lactate']),
    e('🫘 Fasolea este...', 'o leguminoasă', ['o legumă verde', 'un fruct uscat']),
    e('🫛 Mazărea crește în...', 'păstăi', ['ouă', 'cutii']),
    e('Lintea poate fi...', 'verde, roșie sau galbenă', ['albastră', 'mov cu buline']),
    e('🍝 Multe paste se fac din...', 'grâu dur', ['spanac', 'curmale']),
  ];
}
