// Matematică și explorarea mediului, clasa pregătitoare: Banii; leul; bancnotele de 1 leu, 5 lei și 10 lei. Profesor: Cifo.
import { FINAL, nota } from './comun.mjs';

export const LECTIE = { id: 'cp-bani', titlu: 'Banii noștri: bancnotele de 1, 5 și 10 lei', icon: '💵', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-bancnotele-1-5-10-lei'] };
export const CAPITOLE = ['Pornim', 'Bancnotele', 'Schimbăm', 'Numărăm banii', 'Regula'];


export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi cunoaștem banii noștri. Banii României se numesc lei.' },
  { c: 'C', poza: 'bucuros', t: 'Eu am o pușculiță cu bani!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite trei bancnote: un leu, cinci lei și zece lei. Fiecare are altă culoare și alt număr scris pe ea.', s: { obiecte: [nota('n1', 1, 140, 150, 34), nota('n5', 5, 312, 150, 34), nota('n10', 10, 484, 150, 34)] } },
  { c: 'B', poza: 'arata', t: 'Bancnota de un leu este verde. Bancnota de cinci lei este mov. Bancnota de zece lei este roșie. Numărul ne spune cât valorează.', s: { obiecte: [nota('n1', 1, 140, 150, 34), nota('n5', 5, 312, 150, 34), { ...nota('n10', 10, 484, 150, 34), lumina: true }] } },
  { c: 'B', q: { text: 'Care bancnotă valorează cel mai mult?', var: ['10 lei', '5 lei', '1 leu'], corect: '10 lei', bine: 'Bravo! Zece lei valorează cel mai mult.', rau: 'Zece este cel mai mare număr: bancnota de zece lei valorează cel mai mult.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cinci bancnote de un leu fac cât o bancnotă de cinci lei. Le putem schimba între ele.', s: { obiecte: [...[0, 1, 2, 3, 4].map((i) => nota(`u${i}`, 1, 112 + i * 100, 100, 22)), { k: 'eg', w: '=', m: 44, x: 312, y: 180, c: '#fff' }, nota('n5', 5, 312, 260, 34)] } },
  { c: 'B', q: { text: 'Câte bancnote de 1 leu fac cât o bancnotă de 5 lei?', rostit: 'Câte bancnote de un leu fac cât o bancnotă de cinci lei?', var: [5, 1, 10], corect: 5, bine: 'Corect! Cinci bancnote de un leu fac cinci lei.', rau: 'Unu, doi, trei, patru, cinci: cinci bancnote de un leu.' } },
  { c: 'B', poza: 'arata', t: 'Două bancnote de cinci lei fac cât o bancnotă de zece lei, pentru că cinci plus cinci fac zece.', s: { obiecte: [nota('a5', 5, 200, 110, 30), nota('b5', 5, 424, 110, 30), { k: 'eg', w: '=', m: 44, x: 312, y: 190, c: '#fff' }, nota('n10', 10, 312, 270, 34)] } },
  { c: 'B', q: { text: 'Ce primim în schimbul a două bancnote de 5 lei?', rostit: 'Ce primim în schimbul a două bancnote de cinci lei?', var: ['o bancnotă de 10 lei', 'o bancnotă de 1 leu', 'o bancnotă de 5 lei'], corect: 'o bancnotă de 10 lei', bine: 'Bravo! Cinci plus cinci fac zece lei.', rau: 'Cinci lei și încă cinci lei fac zece lei.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ana are o bancnotă de zece lei și una de cinci lei. Câți lei are? Zece plus cinci fac cincisprezece lei.', s: { obiecte: [nota('n10', 10, 200, 120, 32), nota('n5', 5, 424, 120, 32)], creta: ['10 + 5 = 15 lei'], cretaY: 260 } },
  { c: 'B', q: { text: 'Câți lei sunt?', rostit: 'O bancnotă de cinci lei și două de un leu. Câți lei sunt?', var: [7, 3, 11], corect: 7, bine: 'Corect! Cinci, șase, șapte: șapte lei.', rau: 'Pornim de la cinci și adăugăm câte un leu: șase, șapte.' }, s: { obiecte: [nota('n5', 5, 160, 150, 30), nota('u0', 1, 340, 150, 30), nota('u1', 1, 480, 150, 30)], creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: banii noștri se numesc lei. Avem bancnote de un leu, cinci lei și zece lei.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Banii noștri', randuri: ['Bancnote: 1 leu, 5 lei, 10 lei', '1 + 1 + 1 + 1 + 1 = 5 lei', '5 lei + 5 lei = 10 lei'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Adună valorile scrise pe bancnote.' });
  return [
    e('Cum se numesc banii României?', null, 'lei', ['euro', 'dolari']),
    e('5 lei + 5 lei = ? lei', 'Cinci lei plus cinci lei. Câți lei fac?', 10, [5, 15]),
    e('10 lei + 1 leu = ? lei', 'Zece lei plus un leu. Câți lei fac?', 11, [10, 15]),
    e('Care bancnotă valorează cel mai puțin?', null, '1 leu', ['5 lei', '10 lei']),
    e('Câte bancnote de 5 lei fac 10 lei?', 'Câte bancnote de cinci lei fac zece lei?', 2, [5, 1]),
    e('5 lei + 1 leu + 1 leu = ? lei', 'Cinci lei, plus un leu, plus încă un leu. Câți lei fac?', 7, [6, 3]),
  ];
}
