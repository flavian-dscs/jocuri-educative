// Matematică, clasa a IV-a: Proprietățile înmulțirii la numerele până la 1 000 000: ordinea și gruparea factorilor, perechile
// prietenoase (4 × 25, 8 × 125), desfacerea unui factor apropiat de un număr rotund, factorul comun, scrierea unui număr ca produs
// de doi sau mai mulți factori și folosirea ei în calcul. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-proprietati-inmultire', titlu: 'Proprietățile înmulțirii și produsul mai multor factori', icon: '🔄', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-proprietati-inmultire'] };
export const CAPITOLE = ['Pornim', 'Grupăm factorii', 'Desfacem un factor', 'Numărul ca produs', 'Regula'];

const svg = (corp) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 624 404" preserveAspectRatio="none">${corp}</svg>`)}`;
// perechile prietenoase, pe două rânduri: cele care dau 10 sau 100 și cele care dau 1 000
const PERECHI = [['2 × 5 = 10', '4 × 25 = 100', '2 × 50 = 100'], ['8 × 125 = 1 000', '4 × 250 = 1 000', '2 × 500 = 1 000']].flatMap((r, i) =>
  r.map((w, j) => ({ k: `pp${i}${j}`, w, box: true, bg: i ? '#fde68a' : '#bbf7d0', m: 26, x: 110 + j * 202, y: 110 + i * 110 })));
// arborele factorilor: 24 = 4 × 6 = 2 × 2 × 2 × 3 (frunzele, pe verde)
const NOD = { a: ['24', 312, 60], b: ['4', 222, 150], c: ['6', 402, 150], d: ['2', 177, 240], e: ['2', 267, 240], f: ['2', 357, 240], g: ['3', 447, 240] };
const RAMURI = [['a', 'b'], ['a', 'c'], ['b', 'd'], ['b', 'e'], ['c', 'f'], ['c', 'g']];
const ARBORE = [
  { k: 'ramuri', img: svg(RAMURI.map(([p, f]) => `<line x1="${NOD[p][1]}" y1="${NOD[p][2]}" x2="${NOD[f][1]}" y2="${NOD[f][2]}" stroke="#fde68a" stroke-width="4"/>`).join('')), m: 624, h: 404, x: 312, y: 202 },
  ...Object.entries(NOD).map(([k, [w, x, y]]) => ({ k: `n${k}`, w, box: true, bg: 'defg'.includes(k) ? '#bbf7d0' : '#fffbea', m: 30, x, y })),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa a treia ai cunoscut proprietățile înmulțirii. Azi le folosim la numere mult mai mari și învățăm să scriem un număr ca produs de mai mulți factori.' },
  { c: 'C', poza: 'gandeste', t: 'Țin minte că pot schimba ordinea factorilor și că îi pot grupa cum vreau.' },
  { c: 'B', poza: 'arata', t: 'Exact! Ordinea și gruparea factorilor nu schimbă produsul. Și încă două: ori unu, numărul rămâne același, iar dacă un factor este zero, produsul este zero. Toate merg la fel și la numerele până la un milion.', s: { obiecte: [], creta: ['250 × 4 = 4 × 250 = 1 000', '(25 × 4) × 9 = 25 × (4 × 9) = 900', '3 517 × 1 = 3 517', '0 × 48 260 = 0'], cretaY: 70 } },
  { c: 'B', q: { text: '74 815 × 0 × 9 = ?', rostit: 'Șaptezeci și patru de mii opt sute cincisprezece, ori zero, ori nouă. Cât fac?', var: [0, '74 815', '673 335'], corect: 0, bine: 'Bravo! Printre factori este un zero, deci produsul este zero, oricât de mari ar fi ceilalți factori.', rau: 'Un factor este zero. Orice produs care are un factor zero este zero, așa că nu mai calculăm nimic.' }, s: { creta: ['74 815 × 0 × 9 = ?'], cretaY: 150 } },

  // Grupăm factorii
  { cap: 1, c: 'B', poza: 'arata', t: 'Când avem mai mulți factori, căutăm perechi care dau zece, o sută sau o mie. Le numim perechi prietenoase. Uită-te bine la ele și ține-le minte!', s: { obiecte: PERECHI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Primul exemplu: douăzeci și cinci ori treizeci și șapte ori patru. Schimbăm ordinea și grupăm douăzeci și cinci cu patru: fac o sută. O sută ori treizeci și șapte egal trei mii șapte sute.', s: { obiecte: [], creta: ['25 × 37 × 4', '= 25 × 4 × 37', '= 100 × 37', '!= 3 700'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Al doilea exemplu: opt ori nouă ori o sută douăzeci și cinci. Perechea prietenoasă este opt cu o sută douăzeci și cinci: fac o mie. O mie ori nouă egal nouă mii.', s: { creta: ['8 × 9 × 125', '= 8 × 125 × 9', '= 1 000 × 9', '!= 9 000'], cretaY: 70 } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu calculez neapărat de la stânga la dreapta. Întâi caut perechile prietenoase!' },
  { c: 'B', q: { text: '5 × 46 × 20 = ?', rostit: 'Cinci ori patruzeci și șase ori douăzeci. Caută perechea prietenoasă. Cât fac?', var: ['4 600', 920, '46 000'], corect: '4 600', bine: 'Perfect! Cinci ori douăzeci fac o sută, iar o sută ori patruzeci și șase fac patru mii șase sute.', rau: 'Grupăm cinci cu douăzeci: fac o sută. Apoi o sută ori patruzeci și șase egal patru mii șase sute.' }, s: { creta: ['5 × 46 × 20 = ?'], cretaY: 150 } },

  // Desfacem un factor
  { cap: 2, c: 'B', poza: 'arata', t: 'Când un factor este aproape de un număr rotund, îl desfacem. Șase ori o mie patru: o mie patru înseamnă o mie plus patru. Înmulțim fiecare parte cu șase și adunăm.', s: { creta: ['6 × 1 004 = 6 × 1 000 + 6 × 4', '= 6 000 + 24', '!= 6 024'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Merge și cu scăderea. Nouăzeci și nouă este o sută minus unu. Opt ori o sută fac opt sute, iar din ele scădem opt ori unu: rămân șapte sute nouăzeci și doi.', s: { creta: ['99 × 8 = 100 × 8 − 1 × 8', '= 800 − 8', '!= 792'], cretaY: 100 } },
  { c: 'B', q: { text: '7 × 2 003 = ?', rostit: 'Șapte ori două mii trei. Desfacem: șapte ori două mii, plus șapte ori trei. Cât fac?', var: ['14 021', '14 003', '1 421'], corect: '14 021', bine: 'Bravo! Paisprezece mii plus douăzeci și unu egal paisprezece mii douăzeci și unu.', rau: 'Șapte ori două mii fac paisprezece mii, iar șapte ori trei fac douăzeci și unu. Împreună: paisprezece mii douăzeci și unu.' }, s: { creta: ['7 × 2 003 = 7 × 2 000 + 7 × 3 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Merge și invers. În treizeci și șapte ori douăzeci și cinci plus șaizeci și trei ori douăzeci și cinci, douăzeci și cinci apare de două ori: este factorul comun. Adunăm întâi treizeci și șapte cu șaizeci și trei, care fac o sută.', s: { creta: ['37 × 25 + 63 × 25', '= (37 + 63) × 25', '= 100 × 25', '!= 2 500'], cretaY: 70 } },
  { c: 'B', q: { text: '48 × 7 + 52 × 7 = ?', rostit: 'Patruzeci și opt ori șapte, plus cincizeci și doi ori șapte. Folosește factorul comun. Cât fac?', var: [700, 336, '7 000'], corect: 700, bine: 'Excelent! Patruzeci și opt plus cincizeci și doi fac o sută, iar o sută ori șapte fac șapte sute.', rau: 'Factorul comun este șapte. Adunăm întâi patruzeci și opt cu cincizeci și doi: o sută. Apoi o sută ori șapte egal șapte sute.' }, s: { creta: ['48 × 7 + 52 × 7 = ?'], cretaY: 150 } },

  // Numărul ca produs
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum drumul invers: un număr îl putem scrie ca produs de doi factori, adesea în mai multe feluri. Douăzeci și patru este doi ori doisprezece, trei ori opt sau patru ori șase.', s: { creta: ['24 = 1 × 24', '24 = 2 × 12', '24 = 3 × 8', '24 = 4 × 6'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Putem merge mai departe. Patru este doi ori doi, iar șase este doi ori trei. Deci douăzeci și patru este doi ori doi ori doi ori trei: un produs de patru factori.', s: { obiecte: ARBORE, creta: ['24 = 4 × 6 = 2 × 2 × 2 × 3'], cretaY: 300 } },
  { c: 'B', q: { text: 'Care produs NU este egal cu 36?', rostit: 'Care dintre aceste produse nu este egal cu treizeci și șase?', var: ['4 × 8', '4 × 9', '2 × 3 × 6'], corect: '4 × 8', bine: 'Corect! Patru ori opt fac treizeci și doi. Patru ori nouă și doi ori trei ori șase fac amândouă treizeci și șase.', rau: 'Calculăm fiecare produs: patru ori nouă fac treizeci și șase, doi ori trei ori șase fac tot treizeci și șase, dar patru ori opt fac treizeci și doi.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'La ce ne folosește? Uneori scriem un factor ca produs, ca să apară o pereche prietenoasă. La douăzeci și cinci ori douăzeci și patru, scriem douăzeci și patru ca patru ori șase. Douăzeci și cinci ori patru fac o sută, iar o sută ori șase fac șase sute.', s: { creta: ['25 × 24 = 25 × 4 × 6', '= 100 × 6', '!= 600'], cretaY: 100 } },
  { c: 'B', q: { text: '125 × 16 = ?', rostit: 'O sută douăzeci și cinci ori șaisprezece. Scrie șaisprezece ca opt ori doi. Cât fac?', var: ['2 000', '1 600', '20 000'], corect: '2 000', bine: 'Bravo! O sută douăzeci și cinci ori opt fac o mie, iar o mie ori doi fac două mii.', rau: 'Șaisprezece este opt ori doi. O sută douăzeci și cinci ori opt fac o mie, apoi o mie ori doi egal două mii.' }, s: { creta: ['125 × 16 = 125 × 8 × 2 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Caut perechile prietenoase, desfac un factor apropiat de un număr rotund și pot scrie un număr ca produs de mai mulți factori.', s: { creta: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte proprietățile înmulțirii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Proprietățile înmulțirii', randuri: ['Ordinea și gruparea factorilor nu schimbă produsul.', 'Perechi prietenoase: 4 × 25 = 100, 8 × 125 = 1 000.', 'Desfacem un factor: 6 × 1 004 = 6 000 + 24.', 'Factorul comun: 37 × 25 + 63 × 25 = 100 × 25.', 'Un număr ca produs: 24 = 4 × 6 = 2 × 2 × 2 × 3.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută perechile care dau 10, 100 sau 1 000. Un factor apropiat de un număr rotund îl poți desface.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('4 × 17 × 25 = ?', 'Patru ori șaptesprezece ori douăzeci și cinci. Cât fac?', '1 700', [170, '17 000'], 'Grupează patru cu douăzeci și cinci: fac o sută.'),
    e('8 × 43 × 125 = ?', 'Opt ori patruzeci și trei ori o sută douăzeci și cinci. Cât fac?', '43 000', ['4 300', '430 000'], 'Grupează opt cu o sută douăzeci și cinci: fac o mie.'),
    e('9 × 1 005 = ?', 'Nouă ori o mie cinci. Cât fac?', '9 045', ['9 005', '9 450'], 'Desfă o mie cinci în o mie plus cinci și înmulțește fiecare parte cu nouă.'),
    e('99 × 6 = ?', 'Nouăzeci și nouă ori șase. Cât fac?', 594, [600, 606], 'Nouăzeci și nouă este o sută minus unu: șase sute minus șase.'),
    e('56 × 9 + 44 × 9 = ?', 'Cincizeci și șase ori nouă, plus patruzeci și patru ori nouă. Cât fac?', 900, [504, '9 000'], 'Factorul comun este nouă. Adună întâi cincizeci și șase cu patruzeci și patru.'),
    e('Care produs este egal cu 60?', 'Care produs este egal cu șaizeci?', '3 × 4 × 5', ['2 × 3 × 5', '4 × 5 × 5'], 'Calculează fiecare produs, de la stânga la dreapta.'),
  ];
}
