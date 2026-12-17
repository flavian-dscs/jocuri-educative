// Comunicare în limba română, clasa pregătitoare: Cum stăm la scris – poziția corpului, a foii și a
// creionului; orientarea pe foaie: sus, jos, stânga, dreapta (prin joc). Profesor: Bipo.
import { FINAL, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cp-pozitia-scris', titlu: 'Cum stăm la scris: sus, jos, stânga, dreapta', icon: '✏️', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-pozitia-la-scris'] };
export const CAPITOLE = ['Pornim', 'Corpul', 'Creionul', 'Pe foaie', 'Încearcă tu', 'Regula'];

// foaia de pe tablă, cu un obiect într-un colț (sus, jos, stânga, dreapta)
const LOC = { sus: [312, 70], jos: [312, 320], stanga: [150, 195], dreapta: [474, 195], centru: [312, 195] };
const foaie = (...obiecte) => [
  { k: 'fo', e: '📄', x: 312, y: 195, m: 290 },
  ...obiecte.map(([k, e, loc]) => ({ k, e, x: LOC[loc][0], y: LOC[loc][1], m: 60 })),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Înainte să scriem, învățăm cum stăm frumos la masă, ca mâna să nu obosească.' },
  { c: 'C', poza: 'bucuros', t: 'Am creionul pregătit!', s: { obiecte: [{ k: 'cr', e: '✏️', x: 312, y: 160, m: 110 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Stăm drept pe scaun, cu spatele lângă spătar. Tălpile stau pe podea. Nu ne aplecăm prea tare peste foaie.', s: { obiecte: rand([['sc', '🪑', 'spatele drept'], ['pi', '🦶', 'tălpile jos']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Antebrațele stau pe masă. Cu o mână scriem, iar cu cealaltă ținem foaia, ca să nu fugă.', s: { obiecte: rand([['m1', '✍️', 'scriu'], ['m2', '✋', 'țin foaia']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Foaia stă în fața noastră, puțin înclinată, iar ochii stau la o distanță cam cât un cot de foaie.', s: { obiecte: [{ k: 'fo', e: '📄', x: 312, y: 170, m: 170 }, { k: 'ochi', e: '👀', x: 312, y: 50, m: 60 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Creionul îl ținem cu trei degete: degetul mare, arătătorul și degetul mijlociu. Nu îl strângem prea tare, iar degetele stau puțin mai sus de vârf.', s: { obiecte: [{ k: 'cr', e: '✏️', x: 230, y: 160, m: 110 }, ...randCuv([['d', '3 degete']], 160, { m: 32, x: 430 })] } },
  { c: 'B', q: { text: 'Cum stăm pe scaun când scriem?', rostit: 'Cum stăm pe scaun când scriem?', var: ['drept, cu tălpile pe podea', 'aplecați peste foaie', 'cu picioarele pe scaun'], corect: 'drept, cu tălpile pe podea', bine: 'Bravo! Așa mâna și spatele nu obosesc.', rau: 'Stăm drept, cu tălpile pe podea.' }, s: { obiecte: [{ k: 'sc', e: '🪑', x: 312, y: 160, m: 110 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum ne jucăm pe foaie. Partea de sus este aici, unde e steluța. Partea de jos este unde e floarea.', s: { obiecte: foaie(['st', '⭐', 'sus'], ['fl', '🌷', 'jos']) } },
  { c: 'B', poza: 'arata', t: 'În stânga foii am pus o mingiuță, iar în dreapta un fluture. Mâna dreaptă îți arată partea dreaptă.', s: { obiecte: foaie(['mi', '⚽', 'stanga'], ['fu', '🦋', 'dreapta']) } },
  { c: 'B', poza: 'arata', t: 'Când scriem, începem din stânga, sus, și mergem spre dreapta, ca pe un drum. Apoi trecem pe rândul de dedesubt.', s: { obiecte: [{ k: 'fo', e: '📄', x: 312, y: 195, m: 290 }, { k: 'sg', e: '➡️', x: 312, y: 110, m: 60 }, { k: 'sg2', e: '➡️', x: 312, y: 190, m: 60, d: 0.6 }] } },
  { cap: 4, c: 'B', q: { text: 'Unde este soarele pe foaie?', rostit: 'Unde este soarele pe foaie?', var: ['sus', 'jos', 'în stânga'], corect: 'sus', bine: 'Corect! Soarele este sus.', rau: 'Soarele e în partea de sus a foii.' }, s: { obiecte: foaie(['so', '☀️', 'sus']) } },
  { c: 'B', q: { text: 'Unde este căsuța pe foaie?', rostit: 'Unde este căsuța pe foaie?', var: ['în dreapta', 'în stânga', 'sus'], corect: 'în dreapta', bine: 'Bravo! Căsuța este în dreapta.', rau: 'Căsuța este în partea dreaptă a foii.' }, s: { obiecte: foaie(['ca', '🏠', 'dreapta']) } },
  { c: 'B', q: { text: 'De unde începem să scriem pe foaie?', rostit: 'De unde începem să scriem pe foaie?', var: ['din stânga, sus', 'din dreapta, jos', 'de la mijloc'], corect: 'din stânga, sus', bine: 'Perfect! Pornim din stânga, sus, spre dreapta.', rau: 'Începem din stânga, sus, și mergem spre dreapta.' }, s: { obiecte: foaie() } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: stăm drept, ținem foaia cu o mână și creionul cu trei degete. Pe foaie începem din stânga, sus, și mergem spre dreapta.', s: { obiecte: [], card: { titlu: '⭐ La scris', randuri: ['Spatele drept, tălpile pe podea', 'Creionul ținut cu trei degete', 'Pornesc din stânga, sus, spre dreapta'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Gândește-te cum stai la masă când scrii.' });
  return [
    e('Cu câte degete ținem creionul?', 'Cu câte degete ținem creionul?', 'trei', ['unul', 'cinci']),
    e('Unde stau tălpile când scriem?', 'Unde stau tălpile când scriem?', 'pe podea', ['pe scaun', 'pe masă']),
    e('Ce face mâna care nu scrie?', 'Ce face mâna care nu scrie?', 'ține foaia', ['se joacă', 'stă sub masă']),
    e('Partea foii unde punem titlul este…', 'Partea foii de unde începem, cu titlul, este…', 'sus', ['jos', 'pe spate']),
    e('Spre ce parte scriem pe rând?', 'Spre ce parte mergem când scriem pe un rând?', 'spre dreapta', ['spre stânga', 'în sus']),
    e('Cum stă spatele când scriem?', 'Cum stă spatele când scriem?', 'drept', ['aplecat tare', 'întors']),
  ];
}
