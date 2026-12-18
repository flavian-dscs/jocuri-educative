// Comunicare în limba română, clasa I: Scrisoarea (data, formula de adresare, cuprinsul, încheierea,
// semnătura) și jurnalul (data și ce am trăit, scris doar pentru noi). Profesor: Bipo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-scrisoarea-jurnalul', titlu: 'Scrisoarea și jurnalul', icon: '✉️', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-scrisoarea-jurnalul'] };
export const CAPITOLE = ['Pornim', 'Scrisoarea', 'Jurnalul', 'Încearcă tu', 'Regula'];

// o foaie pe tablă: rândurile ei, fiecare cu locul lui (x) – data în dreapta, semnătura în dreapta
const foaie = (randuri, lumina = [], bg = '#fef9c3') =>
  randuri.map(([w, x], i) => ({ k: `f${i}`, w, box: true, m: 22, bg, x, y: 45 + i * 63, lumina: [].concat(lumina).includes(i) }));
const SCRISOARE = [
  ['15 ianuarie 2027', 470],
  ['Dragă bunico,', 200],
  ['Îți scriu din tabăra de schi.', 330],
  ['Am învățat să mă dau pe pârtie!', 320],
  ['Te îmbrățișez și te aștept să ne vedem!', 312],
  ['Nepotul tău, Victor', 470],
];
const JURNAL = [
  ['Luni, 22 decembrie 2026', 312],
  ['Azi am împodobit bradul cu tata.', 312],
  ['Am pus în vârf o stea aurie.', 312],
  ['A fost o seară minunată!', 312],
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cunoaștem două feluri de a scrie despre ce trăim: scrisoarea și jurnalul.', s: { obiecte: rand([['scr', '✉️', 'scrisoarea'], ['jur', '📔', 'jurnalul']], 170, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Scrisoarea e un bilet mai lung?' },
  { c: 'B', poza: 'bucuros', t: 'Cam așa! Scrisoarea e mai lungă și o trimitem cuiva aflat departe. Îi povestim ce mai facem și întrebăm ce mai face.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite scrisoarea lui Victor pentru bunica lui. Sus, în dreapta, scriem data.', s: { obiecte: foaie(SCRISOARE, 0) } },
  { c: 'B', poza: 'arata', t: 'Apoi formula de adresare: Dragă bunico. După ea punem virgulă.', s: { obiecte: foaie(SCRISOARE, 1) } },
  { c: 'B', poza: 'arata', t: 'Urmează cuprinsul, cu alineat. Aici povestim ce am făcut, ce am simțit și putem întreba ceva.', s: { obiecte: foaie(SCRISOARE, [2, 3]) } },
  { c: 'B', poza: 'arata', t: 'La sfârșit vine încheierea, cu o urare sau o îmbrățișare. Și, jos în dreapta, semnătura: Nepotul tău, Victor.', s: { obiecte: foaie(SCRISOARE, [4, 5]) } },
  { c: 'B', q: { text: 'Cum se numesc cuvintele „Dragă bunico,”?', rostit: 'Cum se numesc cuvintele de la începutul scrisorii: dragă bunico?', var: ['formula de adresare', 'semnătura', 'încheierea'], corect: 'formula de adresare', bine: 'Bravo! Prin formula de adresare arătăm cui îi scriem.', rau: 'Dragă bunico este formula de adresare: arată cui îi scriem.' } },
  { c: 'B', q: { text: 'Ce scriem sus, în dreapta?', rostit: null, var: ['data', 'semnătura', 'urarea'], corect: 'data', bine: 'Corect! Data stă sus, în dreapta.', rau: 'Sus, în dreapta, scriem data.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Jurnalul este un caiet doar al nostru. În el scriem, zi de zi, ce am trăit și ce am simțit.', s: { obiecte: [{ k: 'jur', e: '📔', x: 312, y: 160, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Fiecare pagină de jurnal începe cu data. Apoi scriem câteva propoziții despre ziua noastră. Jurnalul nu are nevoie de formulă de adresare și nici de semnătură.', s: { obiecte: foaie(JURNAL, 0, '#e0f2fe') } },
  { c: 'C', poza: 'bucuros', t: 'Și nu-l citește nimeni fără voia mea?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Jurnalul e secretul tău. Îl citește altcineva doar dacă vrei tu.' },
  { c: 'B', q: { text: 'Cu ce începe o pagină de jurnal?', rostit: null, var: ['cu data', 'cu semnătura', 'cu un titlu de carte'], corect: 'cu data', bine: 'Perfect! Data ne arată în ce zi am trăit întâmplarea.', rau: 'Fiecare pagină de jurnal începe cu data.' } },
  { cap: 3, c: 'B', q: { text: 'Vreau să-i povestesc verișoarei mele din alt oraș despre vacanță. Ce scriu?', rostit: null, var: ['o scrisoare', 'un jurnal', 'o invitație'], corect: 'o scrisoare', bine: 'Bravo! Scrisoarea o trimitem cuiva aflat departe.', rau: 'Pentru cineva aflat departe scriem o scrisoare.' }, s: { obiecte: [{ k: 'scr', e: '✉️', x: 312, y: 160, m: 130 }] } },
  { c: 'B', q: { text: 'Ce parte lipsește? Dragă Mihai, Mi-e dor de tine! Te îmbrățișez! Elena', rostit: 'Ce parte lipsește din scrisoare: Dragă Mihai, mi-e dor de tine, te îmbrățișez, Elena.', var: ['data', 'semnătura', 'formula de adresare'], corect: 'data', bine: 'Corect! Lipsește data de sus, din dreapta.', rau: 'Avem formula de adresare, cuprinsul, încheierea și semnătura. Lipsește data.' }, s: { obiecte: foaie([['…?', 470], ['Dragă Mihai,', 200], ['Mi-e dor de tine!', 312], ['Te îmbrățișez!', 312], ['Elena', 470]], 0) } },
  { c: 'B', poza: 'arata', t: 'În seara asta, scrie în caiet data și două propoziții despre ziua ta. Ai început un jurnal!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte părțile scrisorii și ale jurnalului.', s: { obiecte: [], card: { titlu: '⭐ Scrisoarea și jurnalul', randuri: ['Scrisoarea: data, Dragă…, cuprinsul,', 'încheierea și semnătura.', 'Jurnalul: data și ce am trăit, doar pentru noi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Scrisoarea: data, adresarea, cuprinsul, încheierea, semnătura. Jurnalul: data și ce am trăit.' });
  return [
    e('Cui trimitem o scrisoare?', null, 'cuiva aflat departe', ['nimănui', 'nouă înșine']),
    e('Cum începe o scrisoare către mama?', null, 'Dragă mamă,', ['Cu drag, Ana', 'La mulți ani!']),
    e('Unde punem semnătura scrisorii?', null, 'jos, în dreapta', ['sus, în stânga', 'în titlu']),
    e('Ce scriem în jurnal?', null, 'ce am trăit', ['rețete', 'numere de telefon']),
    e('Pentru cine scriem jurnalul?', null, 'pentru noi', ['pentru poștaș', 'pentru vecini']),
    e('Ce au și scrisoarea, și jurnalul?', null, 'data', ['semnătura', 'formula de adresare']),
  ];
}
