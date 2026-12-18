// Matematică și explorarea mediului, clasa a II-a: Bancnotele de 200 și 500 de lei; schimburi, sume și rest până la 1000 de lei. Profesor: Cifo.
import { FINAL, nota } from './comun.mjs';

export const LECTIE = { id: 'cl2-lei-200-500', titlu: 'Bancnotele de 200 și 500 de lei', icon: '💵', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-lei-200-500'] };
export const CAPITOLE = ['Pornim', 'Bancnotele mari', 'Schimbăm', 'Cumpărăm', 'Regula'];

// bancnotele: 1, 5, 10 lei cu helperul comun; pe celelalte le colorăm aici
const CULORI_MARI = { 50: '#fde68a', 100: '#bfdbfe', 200: '#fed7aa', 500: '#e9d5ff' };
const bancnota = (k, v, x, y, m = 26) => (v <= 10 ? nota(k, v, x, y, m) : { k, w: `${v} LEI`, box: true, bg: CULORI_MARI[v], m, x, y });
const egal = (x, y) => ({ k: 'eg', w: '=', m: 44, x, y, c: '#fff' });
const TOATE = [[1, 110], [5, 250], [10, 390], [50, 530]].map(([v, x]) => bancnota(`n${v}`, v, x, 90, 24))
  .concat([[100, 160], [200, 340], [500, 500]].map(([v, x]) => bancnota(`n${v}`, v, x, 200, v >= 200 ? 32 : 26)));
const marfa = (k, e, pret, x, y = 110) => [{ k, e, x, y, m: 90 }, { k: k + 'p', w: `${pret} lei`, box: true, m: 22, x, y: y + 85, bg: '#fef9c3' }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi cunoaștem cele mai mari bancnote românești: cea de două sute de lei și cea de cinci sute de lei.' },
  { c: 'C', poza: 'gandeste', t: 'Eu știu bancnotele până la o sută de lei. Mai sunt și altele?', s: { obiecte: TOATE.slice(0, 5) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Pe bancnota de două sute de lei este poetul Lucian Blaga. Pe bancnota de cinci sute de lei este poetul Mihai Eminescu.', s: { obiecte: [bancnota('n200', 200, 180, 150, 40), bancnota('n500', 500, 444, 150, 40)] } },
  { c: 'B', poza: 'arata', t: 'Acum avem toate bancnotele: de un leu, de cinci, de zece, de cincizeci, de o sută, de două sute și de cinci sute de lei.', s: { obiecte: TOATE } },
  { c: 'B', q: { text: 'Câți lei valorează cea mai mare bancnotă românească?', var: [500, 200, 1000], corect: 500, bine: 'Bravo! Cea mai mare bancnotă este cea de cinci sute de lei.', rau: 'Nu există bancnotă de o mie de lei. Cea mai mare este cea de cinci sute de lei.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'O bancnotă de două sute de lei se schimbă pe două bancnote de o sută de lei, pentru că o sută plus o sută fac două sute.', s: { obiecte: [bancnota('a', 200, 130, 150, 32), egal(260, 150), bancnota('b', 100, 380, 150, 28), bancnota('c', 100, 520, 150, 28)], creta: ['200 = 100 + 100'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'O bancnotă de cinci sute de lei se poate schimba pe două bancnote de două sute și una de o sută. Două sute plus două sute plus o sută fac cinci sute.', s: { obiecte: [bancnota('a', 500, 110, 150, 30), egal(210, 150), bancnota('b', 200, 310, 150, 24), bancnota('c', 200, 430, 150, 24), bancnota('d', 100, 545, 150, 24)], creta: ['500 = 200 + 200 + 100'] } },
  { c: 'B', q: { text: 'Câte bancnote de 100 de lei primim pe o bancnotă de 500 de lei?', rostit: 'Câte bancnote de o sută de lei primim pe o bancnotă de cinci sute de lei?', var: [5, 2, 50], corect: 5, bine: 'Corect! O sută, două sute, trei sute, patru sute, cinci sute: cinci bancnote.', rau: 'Numărăm din sută în sută până la cinci sute: o sută, două sute, trei sute, patru sute, cinci sute. Sunt cinci bancnote.' }, s: { obiecte: [bancnota('a', 500, 312, 150, 40)], creta: [] } },
  { c: 'B', q: { text: 'Câte bancnote de 500 de lei fac 1000 de lei?', rostit: 'Câte bancnote de cinci sute de lei fac o mie de lei?', var: [2, 5, 10], corect: 2, bine: 'Bravo! Cinci sute plus cinci sute fac o mie.', rau: 'Cinci sute plus cinci sute fac o mie. Sunt două bancnote.' }, s: { obiecte: [bancnota('a', 500, 200, 150, 36), bancnota('b', 500, 424, 150, 36)], creta: ['500 + 500 = ?'], cretaY: 270 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Numărăm banii pornind de la bancnota cea mai mare: cinci sute, apoi șapte sute, apoi opt sute, apoi opt sute cincizeci de lei.', s: { obiecte: [bancnota('a', 500, 100, 140, 26), bancnota('b', 200, 245, 140, 26), bancnota('c', 100, 385, 140, 26), bancnota('d', 50, 520, 140, 26)], creta: ['500 + 200 + 100 + 50 = 850 de lei'], cretaY: 260 } },
  { c: 'B', q: { text: 'Câți lei sunt?', rostit: 'O bancnotă de două sute de lei, una de o sută și una de cincizeci. Câți lei sunt?', var: [350, 250, 300], corect: 350, bine: 'Corect! Două sute, trei sute, trei sute cincizeci de lei.', rau: 'Pornim de la două sute, adăugăm o sută: trei sute. Apoi încă cincizeci: trei sute cincizeci.' }, s: { obiecte: [bancnota('a', 200, 150, 140, 30), bancnota('b', 100, 330, 140, 30), bancnota('c', 50, 500, 140, 30)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mergem la magazin. O bicicletă costă șase sute de lei. Dăm o bancnotă de cinci sute și una de două sute, adică șapte sute de lei. Șapte sute minus șase sute fac o sută: primim o sută de lei rest.', s: { obiecte: marfa('bi', '🚲', 600, 312), creta: ['500 + 200 = 700', '700 - 600 = 100 de lei rest'], cretaY: 290 } },
  { c: 'B', q: { text: 'O trotinetă costă 450 de lei. Dai o bancnotă de 500 de lei. Cât rest primești?', rostit: 'O trotinetă costă patru sute cincizeci de lei. Dai o bancnotă de cinci sute de lei. Câți lei primești rest?', var: [50, 150, 100], corect: 50, bine: 'Bravo! De la patru sute cincizeci până la cinci sute mai sunt cincizeci de lei.', rau: 'Cinci sute minus patru sute cincizeci fac cincizeci. Primești cincizeci de lei rest.' }, s: { obiecte: [...marfa('tr', '🛴', 450, 200), bancnota('a', 500, 450, 150, 32)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Dacă am o mie de lei, îmi ajung pentru bicicletă și pentru trotinetă?' },
  { c: 'B', q: { text: 'Bicicleta costă 600 de lei, trotineta 450 de lei. Îți ajung 1000 de lei?', rostit: 'Bicicleta costă șase sute de lei, trotineta patru sute cincizeci de lei. Îți ajung o mie de lei?', var: ['nu, nu-mi ajung', 'da, îmi ajung'], corect: 'nu, nu-mi ajung', bine: 'Corect! Șase sute plus patru sute cincizeci fac o mie cincizeci de lei, mai mult decât o mie.', rau: 'Împreună costă o mie cincizeci de lei. O mie de lei nu ajung.' }, s: { obiecte: [...marfa('bi', '🚲', 600, 200), ...marfa('tr', '🛴', 450, 424)], creta: ['600 + 450 = ?'], cretaY: 300 } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum lucrăm cu bancnotele mari.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Bancnotele de 200 și 500 de lei', randuri: ['Bancnote mari: 100 de lei, 200 de lei, 500 de lei.', '200 de lei = 2 bancnote de 100 de lei.', '1000 de lei = 2 bancnote de 500 de lei.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Numărăm banii de la bancnota cea mai mare. Restul: banii dați minus prețul.' });
  return [
    e('Câte bancnote de 100 de lei fac 200 de lei?', 'Câte bancnote de o sută de lei fac două sute de lei?', 2, [20, 100]),
    e('500 lei + 200 lei + 200 lei = ? lei', 'Cinci sute de lei plus două sute de lei plus două sute de lei. Câți lei fac?', 900, [700, 800]),
    e('Pe bancnota de câți lei este poetul Mihai Eminescu?', null, 500, [200, 100]),
    e('Ai 1000 de lei. Cumperi o tabletă de 700 de lei. Câți lei îți rămân?', 'Ai o mie de lei. Cumperi o tabletă de șapte sute de lei. Câți lei îți rămân?', 300, [1700, 400]),
    e('Câte bancnote de 200 de lei fac 1000 de lei?', 'Câte bancnote de două sute de lei fac o mie de lei?', 5, [2, 10]),
    e('O minge costă 150 de lei. Plătești cu 200 de lei. Cât rest primești?', 'O minge costă o sută cincizeci de lei. Plătești cu două sute de lei. Câți lei primești rest?', 50, [150, 350]),
  ];
}
