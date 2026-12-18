// Dezvoltare personală, clasa a II-a: Eu și ceilalți – asemănări, deosebiri, fiecare om este unic;
// nu râdem de nimeni (înfățișare, accent, familie, dizabilitate) și știm ce facem când cineva e batjocorit. Profesor: Inimi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-dp-fiecare-e-unic', titlu: 'Eu și ceilalți: fiecare e unic', icon: '🌈', clasa: 2, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-dezvoltare-fiecare-e-unic'] };
export const CAPITOLE = ['Pornim', 'Asemănări', 'Deosebiri', 'Nu râdem de nimeni', 'Regula'];

const COPII = [{ k: 'ana', e: '👧', l: 'Ana', x: 110, y: 120, m: 100 }, { k: 'tudor', e: '👦', l: 'Tudor', x: 514, y: 120, m: 100 }];
const LA_FEL = coloanaCuv([['f1', '8 ani'], ['f2', 'clasa a II-a'], ['f3', 'iubesc pisicile 🐱']], 100, { m: 24, bg: '#bbf7d0' }, 70);
const ALTFEL = [
  { k: 'd1', w: 'păr creț, ochelari', box: true, m: 20, bg: '#fde68a', x: 110, y: 260 },
  { k: 'd2', w: 'iubește fotbalul', box: true, m: 20, bg: '#fde68a', x: 110, y: 320 },
  { k: 'd3', w: 'mai înalt', box: true, m: 20, bg: '#fde68a', x: 514, y: 260 },
  { k: 'd4', w: 'vorbește și maghiara', box: true, m: 20, bg: '#fde68a', x: 514, y: 320 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi ne uităm la noi și la colegii noștri: prin ce ne asemănăm și prin ce ne deosebim.', s: { obiecte: [{ k: 'cerc', e: '🧑‍🤝‍🧑', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu și colegul meu de bancă suntem foarte diferiți. Oare mai avem ceva la fel?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sigur aveți! Ascultă despre doi copii, Ana și Tudor. Amândoi au opt ani, sunt în clasa a doua și iubesc pisicile.', s: { obiecte: [...COPII, ...LA_FEL, { k: 'tit', w: 'LA FEL', m: 26, c: '#15803d', x: 312, y: 40 }] } },
  { c: 'B', poza: 'arata', t: 'Lucrurile pe care le avem la fel se numesc asemănări. Ele ne apropie: avem despre ce vorbi și ne putem juca împreună.' },
  { c: 'B', q: { text: 'Ce este o asemănare?', var: ['ce avem la fel', 'ce ne desparte', 'o ceartă'], corect: 'ce avem la fel', bine: 'Corect! Asemănările sunt lucrurile pe care le avem la fel.', rau: 'O asemănare este ceva ce avem la fel, de exemplu aceeași vârstă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum deosebirile. Ana are părul creț, poartă ochelari și iubește fotbalul. Tudor e mai înalt și vorbește acasă și limba maghiară, cu bunica lui.', s: { obiecte: [...COPII, ...ALTFEL, { k: 'tit', w: 'ALTFEL', m: 26, c: '#b45309', x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Ne deosebim prin înfățișare, prin ce ne place, prin familie sau prin limba vorbită acasă. Deosebirile nu sunt bune sau rele. Sunt doar diferite.' },
  { c: 'B', q: { text: 'Ana iubește fotbalul, iar Tudor iubește dansul. Ce este asta?', var: ['o deosebire', 'o asemănare', 'o greșeală'], corect: 'o deosebire', bine: 'Bravo! Le plac lucruri diferite, deci e o deosebire.', rau: 'Când le plac lucruri diferite, avem o deosebire. Și nu e nimic rău în asta.' } },
  { c: 'B', poza: 'arata', t: 'Știai că până și gemenii care seamănă leit au amprente diferite? Nu există pe lume încă un om exact ca tine. Ești unic.', s: { obiecte: [{ k: 'amp', e: '☝️', l: 'amprenta mea', x: 312, y: 150, m: 130 }, { k: 'unic', w: 'Nimeni nu e exact ca mine.', box: true, m: 26, bg: '#fbcfe8', x: 312, y: 320, lumina: true }] } },
  { c: 'C', poza: 'bucuros', t: 'Deci nimeni nu e la fel ca mine. Și nici eu nu sunt la fel ca altcineva!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Tocmai pentru că suntem diferiți, nu râdem de nimeni: nici de cum arată, nici de cum vorbește, nici de familia lui, nici pentru că folosește un scaun cu rotile.', s: { obiecte: rand([['ochel', '👓', 'ochelari'], ['accent', '🗣️', 'alt accent'], ['fam', '🏠', 'altă familie'], ['scaun', '🧑‍🦽', 'scaun cu rotile']], 160, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Și familiile sunt diferite. Unii copii locuiesc cu amândoi părinții, alții cu un părinte, cu bunicii sau într-o familie care i-a adoptat. Toate sunt familii.', s: { obiecte: rand([['f1', '👨‍👩‍👧'], ['f2', '👩‍👦'], ['f3', '👴👵🧒'], ['f4', '👨‍👧']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'Un coleg nou vorbește cu alt accent. Ce faci?', var: ['îl primesc prietenos', 'râd de el', 'îl imit'], corect: 'îl primesc prietenos', bine: 'Foarte frumos! Așa se simte binevenit în clasă.', rau: 'Nu râdem și nu imităm pe nimeni. Îl primim prietenos și îl ajutăm să se simtă bine.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă văd că cineva râde de un coleg?' },
  { c: 'B', poza: 'arata', t: 'Nu râzi și tu. Spui calm: Nu e frumos, oprește-te! Stai lângă colegul supărat. Iar dacă nu se oprește, spui unui adult.', s: { obiecte: coloanaCuv([['p1', '1. nu râd și eu'], ['p2', '2. spun: Oprește-te!'], ['p3', '3. stau lângă coleg'], ['p4', '4. spun unui adult']], 110, {}, 66) } },
  { c: 'B', q: { text: 'Cineva râde de ochelarii Anei. Ce faci?', var: ['spun: Oprește-te!', 'râd și eu', 'nu zic nimic'], corect: 'spun: Oprește-te!', bine: 'Bravo! Ai curajul să-ți aperi colega.', rau: 'Spunem calm: Oprește-te! Și stăm lângă Ana. Dacă nu se oprește, chemăm un adult.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: suntem asemănători și diferiți în același timp, iar fiecare dintre noi este unic.', s: { obiecte: [], card: { titlu: '⭐ Fiecare e unic', randuri: ['Asemănările ne apropie.', 'Deosebirile ne fac interesanți.', 'Nu râdem de nimeni, ne respectăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Asemănările sunt ce avem la fel, deosebirile sunt ce avem diferit. Fiecare om e unic și merită respect.' });
  return [
    e('Ana și Tudor au amândoi opt ani. Aceasta este...', null, 'o asemănare', ['o deosebire', 'o ceartă']),
    e('Un copil are părul creț, altul drept. Aceasta este...', null, 'o deosebire', ['o asemănare', 'o greșeală']),
    e('☝️ Ce are fiecare om diferit, chiar și gemenii?', 'Ce are fiecare om diferit, chiar și gemenii?', 'amprentele', ['numărul de degete', 'clasa']),
    e('Un coleg folosește un scaun cu rotile. Ce facem?', null, 'îl chemăm la joc', ['râdem de el', 'îl ocolim']),
    e('Familiile pot fi...', null, 'diferite și toate bune', ['doar la fel', 'doar cu doi părinți']),
    e('Cineva râde de accentul unui coleg. Eu...', null, 'spun: Oprește-te!', ['râd și eu', 'îl imit']),
  ];
}
