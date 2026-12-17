// Comunicare în limba română, clasa I: Așezarea textului în pagina caietului – data (sus, în dreapta),
// titlul (la mijlocul rândului), alineatul (primul rând începe mai în dreapta), marginea. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-pagina-caietului', titlu: 'Pagina caietului: data, titlul, alineatul', icon: '📓', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-pagina-caietului'] };
export const CAPITOLE = ['Pornim', 'Data', 'Titlul', 'Alineatul', 'Regula'];

// pagina de caiet, desenată pe tablă: marginea roșie, data, titlul și textul cu alineat
const MARGINE = { k: 'marg', w: 'margine', box: true, bg: '#fecaca', m: 14, x: 45, y: 255 };
const PAGINA = {
  data: { k: 'data', w: '17 decembrie 2026', box: true, m: 22, x: 480, y: 45 },
  titlu: { k: 'titlu', w: 'Iarna', box: true, bg: '#fde68a', m: 30, x: 330, y: 130 },
  r1: { k: 'r1', w: 'Iarna a sosit în sat.', box: true, m: 24, x: 300, y: 220 },
  r2: { k: 'r2', w: 'Copiii fac un om de zăpadă.', box: true, m: 24, x: 285, y: 290 },
  sag: { k: 'sag', e: '➡️', x: 110, y: 220, m: 36 },
};
const pagina = (chei, lumina = []) => [MARGINE, ...chei.map((k) => ({ ...PAGINA[k], lumina: lumina.includes(k) }))];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Acum că știi să scrii, învățăm cum așezăm frumos scrisul pe pagina caietului.' },
  { c: 'C', poza: 'gandeste', t: 'Nu încep să scriu oriunde pe foaie?' },
  { c: 'B', poza: 'bucuros', t: 'Nu chiar oriunde! Pagina are locurile ei, ca o casă cu camere. Așa o citește ușor oricine.', s: { obiecte: [{ k: 'caiet', e: '📓', x: 312, y: 170, m: 140 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul lucru pe care îl scriem este data. O scriem sus, în partea dreaptă: ziua, luna și anul.', s: { obiecte: pagina(['data'], ['data']) } },
  { c: 'B', poza: 'arata', t: 'Data ne ajută să știm mai târziu în ce zi am lucrat. Luna o scriem cu literă mică.' },
  { c: 'B', q: { text: 'Unde scriem data?', rostit: null, var: ['sus, în dreapta', 'jos, în stânga', 'la mijlocul paginii'], corect: 'sus, în dreapta', bine: 'Bravo! Data stă sus, în partea dreaptă.', rau: 'Data o scriem sus, în partea dreaptă a paginii.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Apoi scriem titlul, la mijlocul rândului. Titlul ne spune despre ce este textul și începe cu literă mare.', s: { obiecte: pagina(['data', 'titlu'], ['titlu']) } },
  { c: 'C', poza: 'bucuros', t: 'Ca titlul de pe coperta unei cărți!' },
  { c: 'B', q: { text: 'Unde scriem titlul?', rostit: null, var: ['la mijlocul rândului', 'pe margine', 'la sfârșitul paginii'], corect: 'la mijlocul rândului', bine: 'Corect! Titlul stă la mijlocul rândului.', rau: 'Titlul îl scriem la mijlocul rândului, sub dată.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum începe textul. Primul rând nu pornește chiar de la margine. Lăsăm un spațiu mic, cam cât două degete. Acesta este alineatul.', s: { obiecte: pagina(['data', 'titlu', 'r1', 'sag'], ['r1']) } },
  { c: 'B', poza: 'arata', t: 'Rândurile următoare pornesc de lângă margine. Pe margine nu scriem nimic.', s: { obiecte: pagina(['data', 'titlu', 'r1', 'r2', 'sag'], ['r2']) } },
  { c: 'B', q: { text: 'Ce este alineatul?', rostit: null, var: ['spațiul de la început', 'o literă mare', 'un desen'], corect: 'spațiul de la început', bine: 'Perfect! Alineatul e spațiul lăsat la începutul primului rând.', rau: 'Alineatul este spațiul mic lăsat la începutul primului rând al textului.' } },
  { c: 'B', q: { text: 'Ce scriem primul pe pagină?', rostit: null, var: ['data', 'titlul', 'textul'], corect: 'data', bine: 'Bravo! Întâi data, apoi titlul, apoi textul.', rau: 'Ordinea este: data, titlul, apoi textul cu alineat.' }, s: { obiecte: pagina(['data', 'titlu', 'r1', 'r2', 'sag']) } },
  { c: 'B', poza: 'arata', t: 'Deschide caietul și încearcă: scrie data de azi, un titlu scurt și o propoziție cu alineat.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte locurile de pe pagina caietului.', s: { obiecte: [], card: { titlu: '⭐ Pagina caietului', randuri: ['1. Data: sus, în dreapta.', '2. Titlul: la mijlocul rândului.', '3. Textul: primul rând cu alineat.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pe pagină: data sus în dreapta, titlul la mijloc, apoi textul cu alineat.' });
  return [
    e('Unde scriem data?', null, 'sus, în dreapta', ['jos, în dreapta', 'pe margine']),
    e('Ce scriem după dată?', null, 'titlul', ['semnătura', 'nimic']),
    e('Unde așezăm titlul?', null, 'la mijlocul rândului', ['pe margine', 'în colț, jos']),
    e('Cum începe primul rând al textului?', null, 'cu alineat', ['pe margine', 'cu un desen']),
    e('Ce scriem pe margine?', null, 'nimic', ['titlul', 'data']),
    e('Cum scriem numele lunii în dată?', null, 'cu literă mică', ['cu literă mare', 'cu cifre romane']),
  ];
}
