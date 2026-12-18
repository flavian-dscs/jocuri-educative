// Matematică, clasa a III-a: Proprietățile înmulțirii: recapitulăm ordinea factorilor, ori 1 și ori 0; grupăm factorii (trei factori) și desfacem un factor în zeci și unități (calcul rapid). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-proprietati-inmultire', titlu: 'Proprietățile înmulțirii: grupăm și desfacem', icon: '🔄', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-proprietati-inmultire'] };
export const CAPITOLE = ['Pornim', 'Grupăm', 'Desfacem', 'Încearcă tu', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${corp}</svg>`)}`;
// rama unei cutii (dreptunghi punctat)
const RAMA = svg('<rect x="3" y="3" width="94" height="94" rx="12" fill="none" stroke="#fde68a" stroke-width="3" stroke-dasharray="8 6" vector-effect="non-scaling-stroke"/>', 100, 100);
// două cutii, fiecare cu 3 rânduri a câte 4 bomboane
const CUTII = [170, 454].flatMap((cx, b) => [
  { k: `rama${b}`, img: RAMA, x: cx, y: 124, m: 210, h: 160, l: `cutia ${b + 1}` },
  ...Array.from({ length: 12 }, (_, n) => ({ k: `bo${b}_${n}`, e: '🍬', m: 32, x: cx + ((n % 4) - 1.5) * 46, y: 80 + Math.floor(n / 4) * 44 })),
]);
// 4 rânduri a câte 13 flori; `desfacut` = cele 10 coloane și cele 3 coloane se despart
const flori = (desfacut = false) => Array.from({ length: 52 }, (_, n) => {
  const r = Math.floor(n / 13), c = n % 13;
  return { k: `fl${n}`, e: c < 10 ? '🌼' : '🌷', m: 28, x: 64 + c * 38 + (desfacut ? (c < 10 ? -20 : 40) : 0), y: 60 + r * 42 };
});

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa a doua ai descoperit câteva secrete ale înmulțirii. Azi aflăm încă două, cu care calculăm în minte mult mai repede.' },
  { c: 'C', poza: 'gandeste', t: 'Pe unul îl țin minte: dacă schimb ordinea factorilor, produsul rămâne același.' },
  { c: 'B', poza: 'arata', t: 'Exact! Șapte ori nouă este tot una cu nouă ori șapte. Și încă două: un număr înmulțit cu unu rămâne la fel, iar înmulțit cu zero dă zero.', s: { creta: ['7 × 9 = 9 × 7 = 63', '15 × 1 = 15', '238 × 0 = 0'], cretaY: 110 } },
  { c: 'B', q: { text: '1 × 486 = ?', rostit: 'Unu ori patru sute optzeci și șase. Cât fac?', var: [486, 1, 487], corect: 486, bine: 'Bravo! Când un factor este unu, produsul este chiar celălalt factor: patru sute optzeci și șase.', rau: 'Patru sute optzeci și șase, luat o singură dată, rămâne patru sute optzeci și șase.' }, s: { creta: ['1 × 486 = ?'], cretaY: 150 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum primul secret nou. Pe raft sunt două cutii cu bomboane. În fiecare cutie, bomboanele stau pe trei rânduri, câte patru pe rând.', s: { obiecte: CUTII, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Putem număra în două feluri. Întâi aflăm câte rânduri sunt în total: doi ori trei egal șase rânduri. Apoi șase ori patru egal douăzeci și patru de bomboane.', s: { creta: ['(2 × 3) × 4 = 6 × 4 = 24'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Sau aflăm întâi câte bomboane are o cutie: trei ori patru egal doisprezece. Apoi doi ori doisprezece egal douăzeci și patru. Același rezultat!', s: { creta: ['(2 × 3) × 4 = 6 × 4 = 24', '2 × (3 × 4) = 2 × 12 = 24'], cretaY: 250 } },
  { c: 'C', poza: 'gandeste', t: 'Deci, când am trei factori, pot alege pe care îi înmulțesc mai întâi?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Factorii se pot grupa cum ne convine, iar produsul nu se schimbă. Căutăm perechea cea mai prietenoasă, de exemplu doi ori cinci, care fac zece.', s: { obiecte: [], creta: ['7 × 2 × 5', '= 7 × 10', '!= 70'], cretaY: 110 } },
  { c: 'B', q: { text: '5 × 6 × 2 = ?', rostit: 'Cinci ori șase ori doi. Grupează cinci cu doi. Cât fac?', var: [60, 30, 13], corect: 60, bine: 'Perfect! Cinci ori doi egal zece, iar zece ori șase egal șaizeci.', rau: 'Grupăm cinci cu doi: fac zece. Apoi zece ori șase egal șaizeci.' }, s: { creta: ['5 × 6 × 2 = ?'], cretaY: 150 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea secret nou. În grădină sunt patru rânduri cu câte treisprezece flori. Cât fac patru ori treisprezece?', s: { obiecte: flori(), creta: ['4 × 13 = ?'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Despărțim florile: zece coloane într-o parte și trei coloane în cealaltă. Patru ori zece egal patruzeci. Patru ori trei egal doisprezece.', s: { obiecte: flori(true), creta: ['4 × 13 = 4 × 10 + 4 × 3'] } },
  { c: 'B', poza: 'arata', t: 'Acum adunăm cele două părți: patruzeci plus doisprezece egal cincizeci și doi. Am desfăcut treisprezece în zece și trei, apoi am înmulțit fiecare parte cu patru.', s: { creta: ['4 × 13 = 4 × 10 + 4 × 3', '= 40 + 12', '!= 52'], cretaY: 230 } },
  { c: 'B', q: { text: '6 × 14 = 6 × 10 + 6 × 4 = ?', rostit: 'Șase ori paisprezece. Desfacem paisprezece în zece și patru: șase ori zece, plus șase ori patru. Cât fac?', var: [84, 64, 68], corect: 84, bine: 'Bravo! Șaizeci plus douăzeci și patru egal optzeci și patru.', rau: 'Șase ori zece egal șaizeci, șase ori patru egal douăzeci și patru. Împreună: optzeci și patru.' }, s: { obiecte: [], creta: ['6 × 14 = 6 × 10 + 6 × 4 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Merge și cu scăderea. Cinci ori nouăsprezece: nouăsprezece este douăzeci minus unu. Cinci ori douăzeci egal o sută, iar o sută minus cinci egal nouăzeci și cinci.', s: { creta: ['5 × 19 = 5 × 20 − 5 × 1', '= 100 − 5', '!= 95'], cretaY: 110 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. Înainte să calculezi, alege drumul cel mai ușor.', s: { creta: [] } },
  { c: 'B', q: { text: '2 × 7 × 50 = ?', rostit: 'Doi ori șapte ori cincizeci. Cât fac?', var: [700, 140, 350], corect: 700, bine: 'Excelent! Doi ori cincizeci egal o sută, iar o sută ori șapte egal șapte sute.', rau: 'Grupăm doi cu cincizeci: fac o sută. Apoi o sută ori șapte egal șapte sute.' }, s: { creta: ['2 × 7 × 50 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '3 × 21 = ?', rostit: 'Trei ori douăzeci și unu. Cât fac?', var: [63, 61, 24], corect: 63, bine: 'Corect! Trei ori douăzeci egal șaizeci, plus trei ori unu egal trei: șaizeci și trei.', rau: 'Douăzeci și unu înseamnă douăzeci și încă unu. Trei ori douăzeci egal șaizeci, trei ori unu egal trei. Împreună, șaizeci și trei.' }, s: { creta: ['3 × 21 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Grupez factorii cum îmi convine și desfac numerele mai mari în zeci și unități.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte proprietățile înmulțirii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Proprietățile înmulțirii', randuri: ['Schimbăm ordinea factorilor: produsul rămâne același.', 'Ori 1, numărul rămâne la fel. Ori 0, produsul este 0.', 'Grupăm factorii cum ne convine: 7 × 2 × 5 = 7 × 10.', 'Desfacem un factor: 4 × 13 = 4 × 10 + 4 × 3.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Grupează factorii care dau 10 sau 100. Un număr mai mare îl poți desface în zeci și unități.' });
  return [
    e('8 × 5 × 2 = ?', 'Opt ori cinci ori doi. Cât fac?', 80, [40, 15]),
    e('9 × 6 = 6 × ?', 'Nouă ori șase egal șase ori cât?', 9, [6, 54]),
    e('5 × 12 = ?', 'Cinci ori doisprezece. Cât fac?', 60, [52, 17]),
    e('7 × 11 = 7 × 10 + 7 × ?', 'Șapte ori unsprezece egal șapte ori zece, plus șapte ori cât?', 1, [10, 7]),
    e('4 × 19 = ?', 'Patru ori nouăsprezece. Cât fac?', 76, [80, 72]),
    e('0 × 375 × 8 = ?', 'Zero ori trei sute șaptezeci și cinci ori opt. Cât fac?', 0, [375, 8]),
  ];
}
