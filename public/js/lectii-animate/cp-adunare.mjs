// Matematică și explorarea mediului, clasa pregătitoare: Punem împreună (adunarea până la 10). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-adunare', titlu: 'Punem împreună: adunarea până la 10', icon: '➕', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-adunarea-0-10'] };
export const CAPITOLE = ['Pornim', 'Adunăm', 'Cu zero', 'Regula'];

// un grup de n obiecte, începând de la x; pas mic dacă sunt multe
const grup = (p, e, n, x, y = 120, pas = 74) => Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, x: x + i * pas, y, m: 62 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm să punem lucrurile împreună. Asta se numește adunare.' },
  { c: 'C', poza: 'gandeste', t: 'Ca atunci când primesc încă o bomboană?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Ana are două baloane.', s: { obiecte: grup('b', '🎈', 2, 160) } },
  { c: 'B', poza: 'arata', t: 'Mai primește un balon. Le punem împreună și le numărăm: unu, doi, trei. Acum are trei baloane!', s: { obiecte: [...grup('b', '🎈', 2, 160), { k: 'nou', e: '🎈', x: 400, y: 120, m: 62, lumina: true }], creta: ['2 + 1 = 3'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Scriem așa: doi plus unu egal trei. Semnul plus ne spune că punem împreună.', s: { obiecte: [...grup('b', '🎈', 2, 160), { k: 'nou', e: '🎈', x: 400, y: 120, m: 62 }], creta: ['!2 + 1 = 3'] } },
  { c: 'B', q: { text: '3 + 2 = ?', rostit: 'Trei rățuște înoată. Mai vin două. Câte rățuște sunt acum?', var: [4, 5, 6], corect: 5, bine: 'Bravo! Trei plus doi egal cinci.', rau: 'Le numărăm pe toate: unu, doi, trei, patru, cinci. Sunt cinci.' }, s: { obiecte: [...grup('r', '🦆', 3, 120), ...grup('v', '🦆', 2, 400)], creta: ['3 + 2 = ?'] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și dacă nu mai vine nimic?', s: { obiecte: grup('f', '🍪', 4, 200), creta: ['4 + 0 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Atunci rămân tot atâtea. Patru plus zero egal patru.', s: { creta: ['!4 + 0 = 4'] } },
  { c: 'B', q: { text: '5 + 5 = ?', rostit: 'O mână are cinci degete. Încă o mână, încă cinci degete. Câte degete sunt în total?', var: [9, 10, 11], corect: 10, bine: 'Super! Cinci plus cinci egal zece.', rau: 'Cinci degete și încă cinci fac zece.' }, s: { obiecte: [{ k: 'm1', e: '✋', x: 230, y: 130, m: 110 }, { k: 'm2', e: '🤚', x: 400, y: 130, m: 110 }], creta: ['5 + 5 = ?'] } },
  { c: 'B', q: { text: '6 + 2 = ?', rostit: 'Șase steluțe, și încă două. Câte steluțe sunt?', var: [7, 8, 9], corect: 8, bine: 'Perfect! Șase plus doi egal opt.', rau: 'Pornim de la șase și mai numărăm două: șapte, opt.' }, s: { obiecte: [...grup('s', '⭐', 6, 60, 120, 60), ...grup('t', '⭐', 2, 470, 120, 60)], creta: ['6 + 2 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Am un truc: pornesc de la numărul mare și număr mai departe!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Foarte bine! Ține minte: când adunăm, punem grupurile împreună și le numărăm pe toate.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Adunarea', randuri: ['Punem grupurile împreună.', 'Le numărăm pe toate.', 'Semnul + înseamnă „și încă”.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: ajutor || 'Pune grupurile împreună și numără-le pe toate.' });
  return [
    e('🍎 🍎 + 🍎', 'Două mere și încă un măr. Câte mere sunt?', 3, [2, 4]),
    e('🐞 🐞 🐞 + 🐞 🐞', 'Trei buburuze și încă două. Câte sunt?', 5, [4, 6]),
    e('4 + 1 = ?', 'Patru plus unu', 5, [4, 6], 'Pornește de la patru și mai numără unu: cinci.'),
    e('2 + 2 = ?', 'Doi plus doi', 4, [3, 5]),
    e('3 + 0 = ?', 'Trei plus zero', 3, [0, 4], 'Cu zero nu se schimbă nimic: rămân trei.'),
    e('5 + 3 = ?', 'Cinci plus trei', 8, [7, 9], 'Pornește de la cinci: șase, șapte, opt.'),
    e('7 + 3 = ?', 'Șapte plus trei', 10, [9, 11], 'Pornește de la șapte: opt, nouă, zece.'),
  ];
}
