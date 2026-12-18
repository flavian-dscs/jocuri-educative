// Limba și literatura română, clasa a III-a: metoda Știu / Vreau să știu / Am învățat – înainte de lectură
// scriem ce știm și ce întrebări avem, după lectură trecem răspunsurile găsite; corectăm ce credeam greșit;
// pentru întrebările fără răspuns în text căutăm în altă carte, la bibliotecă sau întrebăm un adult.
// Text informativ original: „Barza albă” (fapte reale: cioc și picioare roșii, pleacă toamna în Africa,
// cuib din crengi pe stâlpi și acoperișuri, se hrănește cu broaște, insecte, pești mici). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-stiu-vreau-am-invatat', titlu: 'Știu, vreau să știu, am învățat', icon: '📋', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-stiu-vreau-am-invatat'] };
export const CAPITOLE = ['Pornim', 'Știu', 'Vreau să știu', 'Am învățat', 'Regula'];

// tabelul cu trei coloane
const X = [108, 312, 516];
const CAP = [
  { k: 'c1', w: 'ȘTIU', box: true, bg: '#bfdbfe', m: 22, x: X[0], y: 40 },
  { k: 'c2', w: 'VREAU SĂ ȘTIU', box: true, bg: '#fde68a', m: 22, x: X[1], y: 40 },
  { k: 'c3', w: 'AM ÎNVĂȚAT', box: true, bg: '#bbf7d0', m: 22, x: X[2], y: 40 },
];
const celula = (k, w, col, rand, alt = {}) => ({ k, w, box: true, m: 15, x: X[col], y: 110 + rand * 62, ...alt });
const STIU = [celula('s1', 'Barza e o pasăre.', 0, 0), celula('s2', 'Are picioare lungi.', 0, 1), celula('s3', 'Iarna doarme?', 0, 2)];
const VREAU = [celula('v1', 'Unde pleacă iarna?', 1, 0), celula('v2', 'Din ce face cuibul?', 1, 1), celula('v3', 'Ce mănâncă?', 1, 2)];
const INVATAT = [celula('a1', 'Pleacă în Africa.', 2, 0), celula('a2', 'Din crengi.', 2, 1), celula('a3', 'Broaște, insecte.', 2, 2)];
const TEXT = [
  { k: 'titlu', w: 'Barza albă', x: 312, y: 38, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Barza albă are aripi cu pene negre la vârf.'],
    ['r1', 'Ciocul și picioarele ei lungi sunt roșii.'],
    ['r2', 'Toamna pleacă în Africa, unde este cald.'],
    ['r3', 'Primăvara se întoarce, adesea la același cuib.'],
    ['r4', 'Își face cuibul din crengi, pe stâlpi sau pe case.'],
    ['r5', 'Mănâncă broaște, insecte și pești mici.'],
  ], 90, { m: 17 }, 46),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi citim un text despre barză într-un fel nou: cu un tabel cu trei coloane. Știu, vreau să știu și am învățat.' },
  { c: 'C', poza: 'gandeste', t: 'Un tabel înainte să citim? Dar încă nu știm ce scrie în text!' },
  { c: 'B', poza: 'arata', t: 'Tocmai de aceea! Tabelul ne pregătește mintea pentru lectură. Iată cele trei coloane.', s: { obiecte: CAP } },
  { cap: 1, c: 'B', poza: 'arata', t: 'În prima coloană scriem ce știm deja despre barză, înainte să citim. Tu ce știi?', s: { obiecte: CAP } },
  { c: 'C', poza: 'bucuros', t: 'Știu că barza este o pasăre și că are picioare lungi!', s: { obiecte: [...CAP, ...STIU.slice(0, 2)] } },
  { c: 'B', poza: 'arata', t: 'Foarte bine. Un coleg nu era sigur și a scris: Iarna doarme? Punem semnul întrebării. Vom afla din text dacă e adevărat.', s: { obiecte: [...CAP, ...STIU] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În a doua coloană scriem întrebări: ce am vrea să aflăm despre barză. Unde pleacă iarna? Din ce își face cuibul? Ce mănâncă?', s: { obiecte: [...CAP, ...STIU, ...VREAU] } },
  { c: 'B', q: { text: 'Ce putem scrie în coloana Vreau să știu?', rostit: null, var: ['Cât trăiește barza?', 'Barza e o pasăre.', 'Am citit textul.'], corect: 'Cât trăiește barza?', bine: 'Bravo! În coloana a doua scriem întrebări.', rau: 'Coloana Vreau să știu are întrebări, cu semnul întrebării la sfârșit.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim textul și căutăm răspunsurile. Barza albă. Barza albă are aripi cu pene negre la vârf. Ciocul și picioarele ei lungi sunt roșii. Toamna pleacă în Africa, unde este cald. Primăvara se întoarce, adesea la același cuib. Își face cuibul din crengi, pe stâlpi sau pe case. Mănâncă broaște, insecte și pești mici.', s: { obiecte: TEXT } },
  { c: 'B', q: { text: 'Unde pleacă barza toamna?', rostit: null, var: ['în Africa', 'la munte', 'în pădure'], corect: 'în Africa', bine: 'Corect! Toamna pleacă în Africa, unde este cald.', rau: 'Al treilea rând spune: Toamna pleacă în Africa, unde este cald.' }, s: { obiecte: lumina('r2') } },
  { c: 'B', q: { text: 'Din ce își face barza cuibul?', rostit: null, var: ['din crengi', 'din pietre', 'din frunze'], corect: 'din crengi', bine: 'Bravo! Își face cuibul din crengi, pe stâlpi sau pe case.', rau: 'Caută cuvântul cuibul: Își face cuibul din crengi.' }, s: { obiecte: lumina('r4') } },
  { c: 'B', poza: 'arata', t: 'Răspunsurile găsite le trecem în a treia coloană: am învățat. Uite cum se umple tabelul!', s: { obiecte: [...CAP, ...STIU, ...VREAU, ...INVATAT] } },
  { c: 'B', q: { text: 'Colegul se întreba: Iarna doarme barza? Ce am aflat?', rostit: null, var: ['nu, pleacă în Africa', 'da, doarme', 'textul nu spune'], corect: 'nu, pleacă în Africa', bine: 'Perfect! Textul ne-a ajutat să corectăm ce credeam. Barza nu doarme iarna, ci pleacă departe.', rau: 'Textul spune că toamna barza pleacă în Africa. Deci nu doarme iarna aici.' }, s: { obiecte: [...CAP, ...cu(STIU, 's3', { lumina: true, tai: true }), ...VREAU, ...INVATAT] } },
  { c: 'C', poza: 'gandeste', t: 'Dar câți ani trăiește o barză? Am căutat și textul nu spune!' },
  { c: 'B', poza: 'bucuros', t: 'Bună observație! Când textul nu răspunde, căutăm în altă carte, într-o enciclopedie, la bibliotecă sau întrebăm un adult. Așa învățăm mereu ceva nou.', s: { obiecte: [{ k: 'b1', e: '📚', x: 200, y: 180, m: 110 }, { k: 'b2', e: '🧑‍🏫', x: 424, y: 180, m: 110 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum folosim tabelul cu trei coloane.', s: { obiecte: [], card: { titlu: '⭐ Știu, vreau să știu, am învățat', randuri: ['Înainte de lectură: scriem ce știm și ce vrem să aflăm.', 'După lectură: scriem ce am învățat și corectăm ce credeam greșit.', 'Fără răspuns în text? Căutăm în altă carte sau întrebăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Știu: ce știm dinainte. Vreau să știu: întrebările. Am învățat: ce am aflat din text.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('În ce coloană scrii ce știi dinainte?', null, 'Știu', ['Vreau să știu', 'Am învățat']),
    e('În ce coloană scrii întrebările tale?', null, 'Vreau să știu', ['Știu', 'Am învățat']),
    e('Când completăm coloana Am învățat?', null, 'după lectură', ['înainte de lectură', 'niciodată']),
    e('Ce culoare au ciocul și picioarele berzei?', null, 'roșie', ['neagră', 'galbenă'], 'Amintește-ți textul: ciocul și picioarele ei lungi sunt roșii.'),
    e('Ce mănâncă barza?', null, 'broaște și insecte', ['iarbă', 'semințe'], 'Ultimul rând: mănâncă broaște, insecte și pești mici.'),
    e('Textul nu răspunde la întrebarea ta. Ce faci?', null, 'caut în altă carte', ['inventez răspunsul', 'renunț'], 'Căutăm într-o enciclopedie, la bibliotecă sau întrebăm un adult.'),
  ];
}
