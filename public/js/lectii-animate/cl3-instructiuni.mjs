// Limba și literatura română, clasa a III-a: ascultăm și urmăm instrucțiuni („Cum fac…?”) – materialele,
// pașii în ordine, cuvintele de ordine (întâi, apoi, după aceea, la sfârșit) și cuvintele care ne spun ce să
// facem (taie, desenează, leagă); ascultăm până la capăt, cerem să ni se repete politicos, verificăm rezultatul;
// un joc de ascultare cu desen. Instrucțiuni originale: „Cum facem un semn de carte”. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-instructiuni', titlu: 'Ascultăm și urmăm instrucțiuni', icon: '🎀', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-instructiuni-audiate'] };
export const CAPITOLE = ['Pornim', 'Ce ne trebuie', 'Pașii, în ordine', 'Ascultăm bine', 'Regula'];

const MATERIALE = [
  { k: 'tit', w: 'Ne trebuie:', box: true, bg: '#fde68a', m: 24, x: 312, y: 45 },
  ...rand([['m1', '🟥', 'carton'], ['m2', '✂️', 'foarfecă'], ['m3', '🖍️', 'creioane'], ['m4', '🎀', 'panglică']], 175, { m: 80 }),
];
const PASII = [
  { k: 'tit', w: 'Cum facem un semn de carte', box: true, bg: '#fde68a', m: 22, x: 312, y: 40 },
  ...coloanaCuv([
    ['p1', 'Întâi, taie din carton o fâșie lungă cât palma.'],
    ['p2', 'Apoi, desenează pe ea un model frumos.'],
    ['p3', 'După aceea, fă o gaură sus, cu ajutorul unui adult.'],
    ['p4', 'La sfârșit, leagă panglica prin gaură.'],
  ], 115, { m: 18, bg: '#e0f2fe' }, 68),
];
const lumina = (chei) => cu(PASII, chei, { lumina: true, bg: '#fde68a' });
const DESEN = [
  { k: 'cerc', e: '⭕', x: 312, y: 160, m: 170 },
  { k: 'stea', e: '⭐', x: 312, y: 160, m: 60 },
  { k: 'linie', w: '————————', x: 312, y: 290, m: 30, c: '#fff' },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să ascultăm instrucțiuni și să le urmăm pas cu pas. O instrucțiune ne spune cum să facem ceva.' },
  { c: 'C', poza: 'gandeste', t: 'Ca regulile unui joc sau ca o rețetă?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Azi ascultăm instrucțiunile pentru un semn de carte. Îl pui în carte, ca să știi unde ai rămas cu cititul.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice instrucțiune bună începe cu materialele. Ne trebuie: un carton colorat, o foarfecă, creioane colorate și o panglică.', s: { obiecte: MATERIALE } },
  { c: 'B', q: { text: 'Ce nu ne trebuie pentru semnul de carte?', rostit: null, var: ['o lingură', 'foarfeca', 'panglica'], corect: 'o lingură', bine: 'Bravo! Lingura nu era în lista de materiale.', rau: 'Materialele erau: carton, foarfecă, creioane și panglică. Lingura nu ne trebuie.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ascultă pașii. Întâi, taie din carton o fâșie lungă cât palma. Apoi, desenează pe ea un model frumos. După aceea, fă o gaură sus, cu ajutorul unui adult. La sfârșit, leagă panglica prin gaură.', s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Cuvintele întâi, apoi, după aceea și la sfârșit ne arată ordinea pașilor. Iar cuvintele taie, desenează, fă și leagă ne spun ce avem de făcut.', s: { obiecte: PASII.map((o) => (o.k === 'tit' ? o : { ...o, bg: '#bbf7d0' })) } },
  { c: 'B', q: { text: 'Ce faci după ce desenezi modelul?', rostit: null, var: ['faci o gaură', 'tai cartonul', 'legi panglica'], corect: 'faci o gaură', bine: 'Corect! După aceea, facem o gaură sus.', rau: 'După desen vine pasul cu după aceea: facem o gaură sus.' }, s: { obiecte: lumina('p2') } },
  { c: 'C', poza: 'gandeste', t: 'Pot să leg panglica la început? Așa termin mai repede.' },
  { c: 'B', poza: 'arata', t: 'Nu se poate: fără gaură, panglica nu are pe unde să treacă! De aceea ordinea pașilor contează.', s: { obiecte: lumina(['p3', 'p4']) } },
  { c: 'B', q: { text: 'La ce pas ceri ajutorul unui adult?', rostit: null, var: ['la gaură', 'la desen', 'la panglică'], corect: 'la gaură', bine: 'Bravo! Gaura o facem cu ajutorul unui adult, ca să nu ne rănim.', rau: 'Instrucțiunea spune: fă o gaură sus, cu ajutorul unui adult.' }, s: { obiecte: lumina('p3') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cum ascultăm instrucțiunile? Ascultăm până la capăt și abia apoi începem. Dacă nu am înțeles un pas, întrebăm politicos: Puteți repeta, vă rog?', s: { obiecte: [{ k: 'ur', e: '👂', x: 312, y: 150, m: 120 }, { k: 'rep', w: 'Puteți repeta, vă rog?', box: true, m: 26, x: 312, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'Hai să ne jucăm! Ascultă tot, apoi desenează în gând. Desenează un cerc mare. În mijlocul cercului, desenează o stea. Sub cerc, trage o linie dreaptă.', s: { obiecte: [] } },
  { c: 'B', q: { text: 'Unde ai desenat steaua?', rostit: null, var: ['în mijlocul cercului', 'sub cerc', 'lângă cerc'], corect: 'în mijlocul cercului', bine: 'Bravo! Ai ascultat cu atenție fiecare cuvânt.', rau: 'Instrucțiunea a fost: în mijlocul cercului, desenează o stea.' } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, verificăm: seamănă desenul nostru cu instrucțiunile? Uite cum trebuia să arate.', s: { obiecte: DESEN } },
  { c: 'C', poza: 'bucuros', t: 'Al meu seamănă! Cercul, steaua în mijloc și linia dedesubt.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum urmăm o instrucțiune.', s: { obiecte: [], card: { titlu: '⭐ Instrucțiunile', randuri: ['Ascultăm până la capăt, apoi începem.', 'Pregătim materialele și facem pașii în ordine.', 'Întâi, apoi, după aceea, la sfârșit arată ordinea.', 'Nu am înțeles? Puteți repeta, vă rog?'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ascultăm până la capăt și facem pașii în ordine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce faci înainte să începi lucrul?', null, 'ascult până la capăt', ['încep imediat', 'vorbesc cu colegul']),
    e('Ce cuvânt arată ultimul pas?', null, 'la sfârșit', ['întâi', 'apoi'], 'Cuvintele întâi, apoi, după aceea, la sfârșit arată ordinea.'),
    e('Nu ai înțeles un pas. Ce spui?', null, 'Puteți repeta, vă rog?', ['Nu-mi pasă!', 'Gata, am terminat!'], 'Cerem politicos să ni se repete.'),
    e('Întâi spală-te pe mâini, apoi ia un măr. Ce faci întâi?', null, 'mă spăl pe mâini', ['iau un măr', 'mănânc mărul']),
    e('Care cuvânt ne spune ce să facem?', null, 'taie', ['carton', 'roșu'], 'Cuvintele ca taie, desenează, leagă ne spun ce să facem.'),
    e('Pune cartea pe bancă, sub caiet. Unde este cartea?', null, 'sub caiet', ['pe caiet', 'în ghiozdan'], 'Ascultă cu atenție fiecare cuvânt: sub caiet.'),
  ];
}
