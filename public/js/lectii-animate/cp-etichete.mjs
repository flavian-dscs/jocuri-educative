// Comunicare în limba română, clasa pregătitoare: Citim cuvinte pe etichete (citire globală, cu imagini) și
// recunoaștem numele scris cu litere de tipar. Cuvinte de 1–2 silabe, potrivite cu imaginile. Profesor: Bipo.
import { FINAL, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cp-etichete', titlu: 'Citim etichete și numele nostru', icon: '🏷️', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-etichete'] };
export const CAPITOLE = ['Pornim', 'Etichetele', 'Încearcă tu', 'Numele meu', 'Regula'];

// un obiect cu eticheta lui dedesubt
const cuEticheta = (lista, y = 140) => rand(lista.map(([k, e]) => [k, e, null]), y, { m: 96 }).flatMap((o, i) => [o, { k: `${o.k}w`, w: lista[i][2], box: true, m: 30, x: o.x, y: y + 110 }]);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știai că poți citi unele cuvinte chiar înainte să cunoști toate literele?' },
  { c: 'C', poza: 'gandeste', t: 'Chiar pot? Cum?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite, aici sunt lucruri cu etichete. Pe eticheta de sub minge scrie MINGE. Pe eticheta de sub lapte scrie LAPTE.', s: { obiecte: cuEticheta([['m', '⚽', 'MINGE'], ['l', '🥛', 'LAPTE']]) } },
  { c: 'B', poza: 'arata', t: 'Privește bine cum arată cuvântul, ca pe o poză: MINGE începe cu M, LAPTE începe cu L. Așa îl recunoști data viitoare.', s: { obiecte: [...randCuv([['w1', 'MINGE'], ['w2', 'LAPTE']], 150, { m: 44 })] } },
  { c: 'B', poza: 'arata', t: 'În clasă, punem etichete pe lucruri: UȘĂ, SCAUN, CARTE. Le vedem în fiecare zi și le citim tot mai ușor.', s: { obiecte: cuEticheta([['u', '🚪', 'UȘĂ'], ['ma', '🪑', 'SCAUN'], ['c', '📕', 'CARTE']]) } },
  { cap: 2, c: 'B', q: { text: 'Ce scrie pe eticheta de sub 🍎?', rostit: 'Uite un măr. Ce scrie pe eticheta lui?', var: ['MĂR', 'NAS', 'OU'], corect: 'MĂR', bine: 'Bravo! Pe etichetă scrie MĂR.', rau: 'Sub măr scrie MĂR: începe cu M, ca mărul.' }, s: { obiecte: [{ k: 'mr', e: '🍎', x: 312, y: 150, m: 120 }, { k: 'mrw', w: '?', box: true, m: 32, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Pe etichetă scrie SOARE. Ce imagine se potrivește?', rostit: 'Pe etichetă scrie soare. Ce imagine se potrivește?', var: ['☀️', '🌙', '🌧️'], corect: '☀️', bine: 'Corect! SOARE se potrivește cu soarele.', rau: 'SOARE se potrivește cu ☀️.' }, s: { obiecte: randCuv([['sw', 'SOARE']], 150, { m: 48 }) } },
  { c: 'B', q: { text: 'Pe etichetă scrie OU. Ce imagine se potrivește?', rostit: 'Pe etichetă scrie ou, un cuvânt cu o singură silabă. Ce imagine se potrivește?', var: ['🥚', '🍐', '🐟'], corect: '🥚', bine: 'Bravo! OU se potrivește cu oul.', rau: 'OU se potrivește cu 🥚.' }, s: { obiecte: randCuv([['ow', 'OU']], 150, { m: 52 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cel mai important cuvânt pe care îl citești este numele tău! Fiecare copil are numele scris pe dulăpior sau pe caiet, cu litere de tipar.', s: { obiecte: [{ k: 'du', e: '🗄️', x: 312, y: 140, m: 110 }, { k: 'nw', w: 'ANA', box: true, m: 40, x: 312, y: 270 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu îmi recunosc numele oriunde! Știu cu ce literă începe.' },
  { c: 'B', poza: 'arata', t: 'Așa e! Uită-te la prima literă și la cât de lung este numele. ANA are trei litere, IOANA are cinci.', s: { obiecte: randCuv([['a', 'ANA'], ['i', 'IOANA'], ['r', 'RADU']], 160, { m: 36 }) } },
  { c: 'B', q: { text: 'Pe care cartonaș scrie RADU?', rostit: 'Pe care cartonaș scrie Radu? Radu începe cu R.', var: ['RADU', 'DAN', 'MARA'], corect: 'RADU', bine: 'Corect! RADU începe cu R.', rau: 'RADU începe cu litera R.' }, s: { obiecte: [{ k: 'b', e: '👦', l: 'Radu', x: 312, y: 160, m: 110 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: privim eticheta ca pe o poză, ne uităm la prima literă și la imaginea de lângă ea. Așa citim cuvinte și numele nostru.', s: { obiecte: [], card: { titlu: '⭐ Etichetele', randuri: ['Privesc cuvântul ca pe o poză.', 'Mă uit la prima literă.', 'Îmi recunosc numele scris.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Uită-te la prima literă a cuvântului.' });
  return [
    e('🐱 Ce etichetă pui sub pisică?', 'Ce etichetă pui sub pisică?', 'PISICĂ', ['CASĂ', 'MINGE']),
    e('Pe etichetă scrie CASĂ. Ce imagine se potrivește?', 'Pe etichetă scrie casă. Ce imagine se potrivește?', '🏠', ['🚗', '🌳']),
    e('Pe etichetă scrie NAS. Ce imagine se potrivește?', 'Pe etichetă scrie nas. Ce imagine se potrivește?', '👃', ['👂', '👁️']),
    e('🌳 Ce etichetă pui sub pom?', 'Ce etichetă pui sub pom?', 'POM', ['OU', 'LUP']),
    e('Pe care cartonaș scrie MARA?', 'Pe care cartonaș scrie Mara? Începe cu M.', 'MARA', ['ANA', 'SARA']),
    e('Pe etichetă scrie LUNĂ. Ce imagine se potrivește?', 'Pe etichetă scrie lună. Ce imagine se potrivește?', '🌙', ['☀️', '⭐']),
  ];
}
