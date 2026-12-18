// Comunicare în limba română, clasa a II-a: Textul narativ – personajele: personajul principal și celelalte
// personaje, cum arată (trăsături pe care le vedem) și cum este (aflăm din faptele lui); personajele pot fi
// oameni, animale, plante, obiecte. Text original: „Ariciul Țepușel”, de Bipo. Continuă lecțiile cp-personajele
// și cl1-cine-unde-cand. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-personajele', titlu: 'Textul narativ: personajele', icon: '🦔', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-textul-narativ-personaje'] };
export const CAPITOLE = ['Pornim', 'Personajul principal', 'Cum arată?', 'Cum este?', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Ariciul Țepușel', x: 312, y: 35, m: 28, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Ariciul Țepușel era mic, cu țepi cafenii.'],
    ['r1', 'Într-o zi, a văzut un iepuraș care plângea.'],
    ['r2', 'Iepurașul își pierduse morcovul.'],
    ['r3', 'Țepușel l-a căutat prin toată pădurea.'],
    ['r4', 'L-a găsit sub o frunză și i l-a adus.'],
    ['r5', 'Iepurașul i-a mulțumit frumos.'],
    ['r6', 'Bufnița privea din copac și zâmbea.'],
  ], 85, { m: 16 }, 42),
];
const PERSONAJE = rand([['ari', '🦔', 'Țepușel'], ['iep', '🐰', 'iepurașul'], ['buf', '🦉', 'bufnița']], 170, { m: 100 });
const PORTRET = [
  { k: 'ari', e: '🦔', l: 'Țepușel', x: 312, y: 110, m: 120 },
  { k: 'f1', w: 'mic', box: true, bg: '#bfdbfe', m: 28, x: 200, y: 270 },
  { k: 'f2', w: 'țepi cafenii', box: true, bg: '#bfdbfe', m: 28, x: 424, y: 270 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi că personajele sunt cei care fac ceva într-o poveste. Azi le cunoaștem mai bine: cine e cel mai important, cum arată și cum este.' },
  { c: 'B', poza: 'arata', t: 'Ascultă povestea Ariciul Țepușel. Ariciul Țepușel era mic, cu țepi cafenii. Într-o zi, a văzut un iepuraș care plângea. Iepurașul își pierduse morcovul. Țepușel l-a căutat prin toată pădurea. L-a găsit sub o frunză și i l-a adus. Iepurașul i-a mulțumit frumos. Bufnița privea din copac și zâmbea.', s: { obiecte: TEXT } },
  { c: 'C', poza: 'bucuros', t: 'Ce frumos a făcut Țepușel!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'În poveste sunt trei personaje: ariciul, iepurașul și bufnița. Dar nu sunt toate la fel de importante.', s: { obiecte: PERSONAJE } },
  { c: 'B', poza: 'arata', t: 'Povestea este mai ales despre Țepușel. El apare de la început până la sfârșit și face cele mai multe lucruri. El este personajul principal.', s: { obiecte: cu(PERSONAJE, 'ari', { lumina: true, m: 130 }) } },
  { c: 'B', q: { text: 'Care este personajul principal?', rostit: null, var: ['ariciul Țepușel', 'iepurașul', 'bufnița'], corect: 'ariciul Țepușel', bine: 'Bravo! Povestea este mai ales despre Țepușel.', rau: 'Cel despre care se vorbește cel mai mult este ariciul Țepușel. El este personajul principal.' } },
  { c: 'B', poza: 'arata', t: 'Iepurașul și bufnița apar mai puțin. Bufnița doar privește din copac. Ele ajută povestea, dar nu sunt în centrul ei.', s: { obiecte: cu(PERSONAJE, ['iep', 'buf'], { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Textul ne spune și cum arată personajul: Țepușel era mic, cu țepi cafenii. Acestea sunt lucruri pe care le vedem cu ochii.', s: { obiecte: PORTRET } },
  { c: 'B', q: { text: 'Ce ne spune textul despre cum arată ariciul?', rostit: null, var: ['e mic', 'e uriaș', 'are aripi'], corect: 'e mic', bine: 'Corect! Țepușel era mic, cu țepi cafenii.', rau: 'Citește primul rând: Ariciul Țepușel era mic, cu țepi cafenii.' }, s: { obiecte: cu(TEXT, 'r0', { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Dar cum este Țepușel? Textul nu ne spune direct. Aflăm din faptele lui: a căutat morcovul prin toată pădurea, ca să-l ajute pe iepuraș.', s: { obiecte: cu(TEXT, ['r3', 'r4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Atunci Țepușel este bun și săritor!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Faptele unui personaj ne arată cum este el: bun, harnic, curajos sau, uneori, leneș și lăudăros.', s: { obiecte: [{ k: 'ari', e: '🦔', x: 312, y: 110, m: 120 }, { k: 'f1', w: 'bun', box: true, bg: '#bbf7d0', m: 28, x: 200, y: 270 }, { k: 'f2', w: 'săritor', box: true, bg: '#bbf7d0', m: 28, x: 424, y: 270 }] } },
  { c: 'B', q: { text: 'Ce faptă ne arată că ariciul este bun?', rostit: null, var: ['l-a ajutat pe iepuraș', 'avea țepi cafenii', 'era mic'], corect: 'l-a ajutat pe iepuraș', bine: 'Perfect! Faptele ne arată cum este personajul.', rau: 'Țepii și mărimea ne spun cum arată. Faptul că l-a ajutat pe iepuraș ne arată că e bun.' } },
  { c: 'B', q: { text: 'Iepurașul i-a mulțumit frumos. Cum este iepurașul?', rostit: null, var: ['politicos', 'lăudăros', 'leneș'], corect: 'politicos', bine: 'Bravo! Cine mulțumește frumos este politicos.', rau: 'Iepurașul a mulțumit. Asta arată că este politicos.' }, s: { obiecte: cu(TEXT, 'r5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Personajele nu sunt mereu oameni sau animale. În povești, pot fi și plante, obiecte, ba chiar zâne și balauri.', s: { obiecte: rand([['o1', '🧒'], ['o2', '🐻'], ['o3', '🌻'], ['o4', '🚂'], ['o5', '🧚']], 170, { m: 80 }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum cunoaștem personajele unei povești.', s: { obiecte: [], card: { titlu: '⭐ Personajele', randuri: ['Personajul principal: povestea e mai ales despre el.', 'Cum arată? Aflăm ce vedem: mărime, culoare.', 'Cum este? Aflăm din faptele lui.'] } } },
  FINAL,
];

export function exercitii() {
  const TXT = 'Ilinca a pictat un curcubeu. Fratele ei, Matei, a vărsat din greșeală apa pe desen. Ilinca nu s-a supărat și a pictat altul.';
  const e = (q, rostit, corect, alte, ajutor = 'Faptele ne arată cum este personajul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e(`${TXT} Cine este personajul principal?`, null, 'Ilinca', ['Matei', 'curcubeul'], 'Povestea este mai ales despre cine face cele mai multe lucruri.'),
    e(`${TXT} Cum este Ilinca?`, null, 'răbdătoare', ['supărăcioasă', 'leneșă']),
    e('Ce ne arată faptele unui personaj?', null, 'cum este el', ['cum arată el', 'câți ani are']),
    e('„Vulpea avea blana roșcată și coada stufoasă.” Ce aflăm despre vulpe?', 'Vulpea avea blana roșcată și coada stufoasă. Ce aflăm despre vulpe?', 'cum arată', ['cum este', 'ce a făcut'], 'Blana și coada le vedem cu ochii.'),
    e('Ursul nu a vrut să împartă mierea cu nimeni. Cum este ursul?', null, 'lacom', ['darnic', 'harnic']),
    e('Pot fi personaje și obiectele, într-o poveste?', null, 'da', ['nu']),
  ];
}
