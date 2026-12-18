// Arte vizuale și abilități practice, clasa I: colaje plane și în relief: decupare pe linii curbe
// și din foaie îndoită (simetrie), rularea fâșiilor pe creion, împletirea în cosiță. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-arte-colaj-relief', titlu: 'Colaje plane și în relief', icon: '🌀', clasa: 1, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['1-arte-colaj-plan-relief'] };
export const CAPITOLE = ['Pornim', 'Decupăm', 'Plan sau relief', 'Rulăm și împletim', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi facem colaje care stau culcate pe foaie și colaje care ies din foaie!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Lucrăm cu foarfeca cu vârf rotunjit. Când o dăm unui coleg, o ținem închisă și îi întindem mânerul, nu vârful.', s: { obiecte: [{ k: 'foarfeca', e: '✂️', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cum îi dăm foarfeca unui coleg?', var: ['cu mânerul spre el', 'cu vârful spre el', 'o aruncăm'], corect: 'cu mânerul spre el', bine: 'Corect! Închisă și cu mânerul spre coleg.', rau: 'Foarfeca o dăm închisă, cu mânerul spre coleg.' } },
  { c: 'B', poza: 'arata', t: 'Un truc nou: îndoim foaia în două și desenăm o jumătate de inimă lângă îndoitură. Decupăm, deschidem și inima e întreagă!', s: { obiecte: [{ k: 'foaie', e: '📄', x: 180, y: 150, m: 100 }, { k: 'sageata', w: '➜', x: 312, y: 150, m: 50 }, { k: 'inima', e: '❤️', x: 444, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Am decupat o jumătate de inimă din foaia îndoită. Ce găsim când o deschidem?', var: ['o inimă întreagă', 'două inimi rupte', 'un pătrat'], corect: 'o inimă întreagă', bine: 'Bravo! Cele două jumătăți sunt la fel, ca în oglindă.', rau: 'Foaia îndoită ne dă două jumătăți la fel: o inimă întreagă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Colajul plan: toate bucățile sunt lipite cu totul pe foaie. Dacă trecem palma peste el, e neted.', s: { obiecte: [{ k: 'plan', e: '🏞️', l: 'colaj plan', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Colajul în relief: unele bucăți ies din foaie. Le simțim cu degetele și fac umbre mici.', s: { obiecte: [{ k: 'plan', e: '🏞️', l: 'plan', x: 180, y: 150, m: 100 }, { k: 'relief', e: '🌸', l: 'în relief', x: 444, y: 150, m: 100 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cum face hârtia să iasă din foaie?' },
  { c: 'B', poza: 'bucuros', t: 'Hârtia poate fi rulată, îndoită ca un acordeon sau mototolită. Apoi o lipim doar de un capăt sau doar la mijloc.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Rularea: înfășurăm o fâșie îngustă de hârtie pe un creion, apoi scoatem creionul. Rămâne un sul mic. Din suluri facem flori sau lâna creață a unei oițe.', s: { obiecte: rand([['creion', '✏️'], ['sul', '🌀'], ['oita', '🐑']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Pe ce rulăm fâșia de hârtie?', var: ['pe un creion', 'pe o foarfecă', 'pe lipici'], corect: 'pe un creion', bine: 'Corect! Creionul ține fâșia rotundă.', rau: 'Fâșia o înfășurăm pe un creion.' } },
  { c: 'B', poza: 'arata', t: 'Împletirea: luăm trei fâșii lipite sus. Punem pe rând fâșia din dreapta peste cea din mijloc, apoi pe cea din stânga peste mijloc. Iese o cosiță!', s: { obiecte: coloanaCuv([['i1', '1. Lipesc 3 fâșii sus'], ['i2', '2. Dreapta peste mijloc'], ['i3', '3. Stânga peste mijloc'], ['i4', '4. Repet până jos']], 90) } },
  { c: 'C', poza: 'bucuros', t: 'Am pus cosițe de hârtie la păpușa din colaj!' },
  { c: 'B', q: { text: 'Câte fâșii folosim pentru o cosiță?', var: ['trei', 'una', 'zece'], corect: 'trei', bine: 'Bravo! Trei fâșii, împletite pe rând.', rau: 'Cosița se împletește din trei fâșii.' } },
  { c: 'B', q: { text: 'O floare din fâșii rulate, care iese din foaie, face colajul...', var: ['în relief', 'plan'], corect: 'în relief', bine: 'Corect! Floarea iese din foaie, deci colajul e în relief.', rau: 'Bucățile care ies din foaie fac un colaj în relief.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: colajul plan e neted, iar cel în relief iese din foaie. Decupăm cu grijă, rulăm și împletim.', s: { obiecte: [], card: { titlu: '⭐ Colaje plane și în relief', randuri: ['Plan: lipit cu totul, neted', 'Relief: bucățile ies din foaie', 'Decupez · rulez · împletesc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Colajul plan e neted. Colajul în relief are bucăți care ies din foaie: fâșii rulate, acordeon, cosițe.' });
  return [
    e('Un colaj lipit cu totul pe foaie, neted, este...', null, 'plan', ['în relief', 'spațial']),
    e('🐑 Lâna creață a oiței o facem din fâșii...', 'Din ce fel de fâșii facem lâna creață a oiței?', 'rulate', ['rupte', 'udate']),
    e('Cosița de hârtie o facem prin...', null, 'împletire', ['pulverizare', 'modelaj']),
    e('✂️ Foarfeca o dăm colegului cu...', 'Cum îi dăm foarfeca unui coleg?', 'mânerul spre el', ['vârful spre el', 'ea deschisă']),
    e('❤️ Ca să decupăm o inimă întreagă, întâi...', 'Ca să decupăm o inimă întreagă, ce facem întâi?', 'îndoim foaia', ['udăm foaia', 'rupem foaia']),
    e('Dacă bucățile ies din foaie, colajul este...', null, 'în relief', ['plan', 'gol']),
  ];
}
