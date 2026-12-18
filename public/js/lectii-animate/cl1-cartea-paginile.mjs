// Comunicare în limba română, clasa I: Cartea – numerotarea paginilor (în ordine, pagina din stânga și din dreapta,
// cuprinsul ne spune la ce pagină găsim un text) și orientarea în pagină (sus, jos, stânga, dreapta, rândul;
// citim de la stânga la dreapta și de sus în jos). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl1-cartea-paginile', titlu: 'Cartea: paginile și cum ne orientăm în pagină', icon: '📖', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-cartea-paginile'] };
export const CAPITOLE = ['Pornim', 'Numerele paginilor', 'Cuprinsul', 'Pe pagină', 'Regula'];

// o pagină desenată: rânduri de text, o ilustrație (opțional) și numărul paginii jos
const pagina = (p, x, nr, il = null, ilPoz = 'sus', randuri = 4) => [
  ...(il ? [{ k: `${p}il`, e: il, x, y: ilPoz === 'sus' ? 80 : 280, m: 60 }] : []),
  ...Array.from({ length: randuri }, (_, i) => ({ k: `${p}r${i}`, w: '▬▬▬▬▬▬▬', x, y: (il && ilPoz === 'sus' ? 140 : 70) + i * 36, m: 18, c: '#e2e8f0' })),
  { k: `${p}nr`, w: String(nr), box: true, m: 22, x, y: 360 },
];
const CUPRINS = coloanaCuv([['c1', 'Ursulețul Mog ........ 5'], ['c2', 'Steaua căzătoare ..... 12'], ['c3', 'Iarna în pădure ...... 20']], 140, { m: 24 }, 70);
const deschisa = (st, dr, ilSt = null, ilDr = null) => [...pagina('s', 170, st, ilSt), { k: 'cotor', w: '│', x: 312, y: 200, m: 200, c: '#94a3b8' }, ...pagina('d', 454, dr, ilDr)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja că o carte are coperte și pagini. Azi învățăm să găsim repede o pagină și să ne descurcăm pe ea.' },
  { c: 'C', poza: 'gandeste', t: 'Cum găsesc repede o pagină într-o carte groasă?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cu ajutorul numerelor! Fiecare pagină are un număr, de obicei jos. Numerele merg în ordine: unu, doi, trei, și tot așa.', s: { obiecte: deschisa(12, 13, '🐻', '🍯') } },
  { c: 'B', poza: 'arata', t: 'Când deschidem cartea, vedem două pagini. Pagina din stânga are numărul mai mic, iar cea din dreapta, numărul următor. Aici vedem paginile douăsprezece și treisprezece.', s: { obiecte: cu(deschisa(12, 13, '🐻', '🍯'), ['snr', 'dnr'], { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', q: { text: 'Ce pagină urmează după pagina 13?', rostit: 'Ce pagină urmează după pagina treisprezece?', var: ['14', '12', '31'], corect: '14', bine: 'Bravo! După treisprezece vine paisprezece.', rau: 'Numerele merg în ordine: treisprezece, paisprezece.' } },
  { c: 'C', poza: 'bucuros', t: 'Dacă sunt la pagina zece și caut pagina douăzeci, dau foile înainte!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Dacă numărul căutat e mai mare, mergi înainte. Dacă e mai mic, te întorci.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Dar de unde știm la ce pagină e o poveste? Ne ajută cuprinsul. E o listă, la începutul sau la sfârșitul cărții, cu titlurile și paginile lor.', s: { obiecte: [{ k: 'cup', w: 'Cuprins', x: 312, y: 60, m: 34, c: '#fde68a' }, ...CUPRINS] } },
  { c: 'B', q: { text: 'La ce pagină găsim „Iarna în pădure”?', rostit: 'Uită-te în cuprins. La ce pagină găsim textul Iarna în pădure?', var: ['20', '12', '5'], corect: '20', bine: 'Corect! Deschidem cartea la pagina douăzeci.', rau: 'În cuprins, lângă Iarna în pădure, scrie douăzeci.' }, s: { obiecte: [{ k: 'cup', w: 'Cuprins', x: 312, y: 60, m: 34, c: '#fde68a' }, ...cu(CUPRINS, 'c3', { lumina: true, bg: '#fde68a' })] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum ne uităm pe o pagină. Are o parte de sus, una de jos, o parte stângă și una dreaptă. Textul e scris pe rânduri.', s: { obiecte: [...pagina('p', 312, 7, '🦊', 'sus', 4), { k: 'sus', w: 'sus', x: 312, y: 30, m: 20, c: '#fde68a' }, { k: 'jos', w: 'jos', x: 312, y: 395, m: 20, c: '#fde68a' }, { k: 'st', w: 'stânga', x: 130, y: 200, m: 20, c: '#fde68a' }, { k: 'dr', w: 'dreapta', x: 494, y: 200, m: 20, c: '#fde68a' }] } },
  { c: 'B', poza: 'arata', t: 'Citim mereu de la stânga la dreapta, rând cu rând, de sus în jos. Începem cu primul rând, cel de sus, și terminăm cu ultimul rând, cel de jos.', s: { obiecte: [...cu(pagina('p', 312, 7, '🦊', 'sus', 4), ['pr0'], { lumina: true, c: '#fde68a' }), { k: 'sag', w: '➜', x: 450, y: 140, m: 30, c: '#fde68a' }] } },
  { c: 'B', q: { text: 'De unde începem să citim o pagină?', rostit: null, var: ['sus, în stânga', 'jos, în dreapta', 'de la mijloc'], corect: 'sus, în stânga', bine: 'Bravo! Începem cu primul rând, din stânga sus.', rau: 'Citim de sus în jos și de la stânga la dreapta, deci începem sus, în stânga.' } },
  { c: 'B', q: { text: 'Unde este ilustrația pe această pagină?', rostit: null, var: ['jos', 'sus', 'în stânga'], corect: 'jos', bine: 'Corect! Ilustrația stă jos, sub text.', rau: 'Uită-te bine: textul e sus, iar ilustrația e jos.' }, s: { obiecte: pagina('p', 312, 8, '🐢', 'jos', 4) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: paginile au numere în ordine, cuprinsul ne spune unde găsim un text, iar pe pagină citim de sus în jos și de la stânga la dreapta.', s: { obiecte: [], card: { titlu: '⭐ Paginile cărții', randuri: ['Numerele paginilor merg în ordine: 12, 13, 14…', 'Cuprinsul: titlul și pagina fiecărui text', 'Citim de sus în jos, de la stânga la dreapta.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gândește-te la o carte deschisă în fața ta.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce pagină vine înainte de pagina 10?', 'Ce pagină vine înainte de pagina zece?', '9', ['11', '1']),
    e('Cartea e deschisă. În stânga e pagina 24. Ce pagină e în dreapta?', 'Cartea e deschisă. În stânga e pagina douăzeci și patru. Ce pagină e în dreapta?', '25', ['23', '42']),
    e('Unde găsim titlurile și paginile lor?', null, 'în cuprins', ['pe copertă', 'în ilustrație']),
    e('Ești la pagina 30 și cauți pagina 8. Ce faci?', 'Ești la pagina treizeci și cauți pagina opt. Ce faci?', 'dau foile înapoi', ['dau foile înainte', 'închid cartea']),
    e('Cu ce rând terminăm de citit o pagină?', null, 'cu ultimul, de jos', ['cu primul, de sus', 'cu cel din mijloc']),
    e('Din ce parte începem să citim un rând?', null, 'din stânga', ['din dreapta', 'din mijloc']),
  ];
}
