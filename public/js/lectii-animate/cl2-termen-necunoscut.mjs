// Matematică și explorarea mediului, clasa a II-a: Aflarea termenului necunoscut. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-termen-necunoscut', titlu: 'Numărul ascuns: aflăm termenul necunoscut', icon: '🔍', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: '2-matematica-termen-necunoscut', joc: '/games/matematica-aventurilor/', programa: ['2-matematica-termen-necunoscut'] };
export const CAPITOLE = ['Pornim', 'La adunare', 'La scădere', 'Regula'];

// o cutie misterioasă care ascunde un număr
const cutie = (x = 312, y = 110, w = '?') => ({ k: 'cutie', w, box: true, bg: '#fde68a', m: 56, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi suntem detectivi: căutăm numere ascunse în cutii misterioase.' },
  { c: 'C', poza: 'gandeste', t: 'Un număr ascuns? Unde?', s: { obiecte: [cutie()], creta: ['? + 4 = 10'], cretaY: 205 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Aici: un număr plus patru egal zece. Știm totalul, zece, și o parte, patru. Ne lipsește cealaltă parte.' },
  { c: 'B', poza: 'arata', t: 'Trucul: din total scădem partea pe care o știm. Zece minus patru egal șase. Numărul ascuns este șase!', s: { obiecte: [cutie(312, 110, '6')], creta: ['? + 4 = 10', '10 − 4 = 6', '!6 + 4 = 10'] } },
  { c: 'B', poza: 'bucuros', t: 'Și verificăm: șase plus patru egal zece. Corect!' },
  { c: 'B', q: { text: '? + 7 = 15', rostit: 'Un număr plus șapte egal cincisprezece. Care este numărul ascuns?', var: [7, 8, 22], corect: 8, bine: 'Bravo! Cincisprezece minus șapte egal opt.', rau: 'Din total scădem partea știută: cincisprezece minus șapte egal opt.' }, s: { obiecte: [cutie()], creta: ['? + 7 = 15'] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și dacă numărul ascuns e la scădere?', s: { obiecte: [cutie()], creta: ['? − 5 = 12'] } },
  { c: 'B', poza: 'arata', t: 'Un număr minus cinci egal doisprezece. Dacă am luat cinci și au rămas doisprezece, la început erau doisprezece plus cinci: șaptesprezece!', s: { obiecte: [cutie(312, 110, '17')], creta: ['? − 5 = 12', '12 + 5 = 17', '!17 − 5 = 12'] } },
  { c: 'B', q: { text: '? − 20 = 30', rostit: 'Un număr minus douăzeci egal treizeci. Care este numărul ascuns?', var: [10, 50, 60], corect: 50, bine: 'Corect! Treizeci plus douăzeci egal cincizeci.', rau: 'Adunăm ce a rămas cu ce am luat: treizeci plus douăzeci egal cincizeci.' }, s: { obiecte: [cutie()], creta: ['? − 20 = 30'] } },
  { c: 'B', poza: 'arata', t: 'Ultimul caz: patruzeci minus un număr egal treizeci. Din patruzeci am luat ceva și au rămas treizeci. Am luat zece!', s: { obiecte: [cutie(312, 110, '10')], creta: ['40 − ? = 30', '40 − 30 = 10'] } },
  { c: 'B', q: { text: '25 − ? = 20', rostit: 'Douăzeci și cinci minus un număr egal douăzeci. Care este numărul ascuns?', var: [5, 45, 15], corect: 5, bine: 'Perfect! Douăzeci și cinci minus douăzeci egal cinci.', rau: 'Din douăzeci și cinci scădem ce a rămas: douăzeci și cinci minus douăzeci egal cinci.' }, s: { obiecte: [cutie()], creta: ['25 − ? = 20'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte trucurile detectivului de numere.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Numărul ascuns', randuri: ['? + 4 = 10: scădem, 10 − 4 = 6.', '? − 5 = 12: adunăm, 12 + 5 = 17.', '40 − ? = 30: scădem, 40 − 30 = 10. Apoi verificăm!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La adunare, scazi partea știută din total. La scădere, gândește-te ce era la început.' });
  return [
    e('? + 3 = 9', 'Un număr plus trei egal nouă', 6, [12, 3]),
    e('5 + ? = 14', 'Cinci plus un număr egal paisprezece', 9, [19, 8]),
    e('? − 4 = 6', 'Un număr minus patru egal șase', 10, [2, 8]),
    e('18 − ? = 10', 'Optsprezece minus un număr egal zece', 8, [28, 9]),
    e('? + 30 = 70', 'Un număr plus treizeci egal șaptezeci', 40, [100, 30]),
    e('? − 15 = 15', 'Un număr minus cincisprezece egal cincisprezece', 30, [0, 15]),
  ];
}
