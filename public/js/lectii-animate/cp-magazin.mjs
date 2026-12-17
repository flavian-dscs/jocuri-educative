// Matematică și explorarea mediului, clasa pregătitoare: La magazin; schimburi echivalente valoric în concentrul 0–31. Profesor: Cifo.
import { FINAL, nota } from './comun.mjs';

export const LECTIE = { id: 'cp-magazin', titlu: 'La magazin: plătim și primim rest', icon: '🛒', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-la-magazin-0-31'] };
export const CAPITOLE = ['Pornim', 'Prețul', 'Plătim', 'Restul', 'Regula'];

const marfa = (k, e, pret, x, y = 110) => [{ k, e, x, y, m: 80 }, { k: k + 'p', w: `${pret} ${pret === 1 ? 'leu' : 'lei'}`, box: true, m: 22, x, y: y + 80, bg: '#fef9c3' }];
const RAFT = [...marfa('m', '⚽', 8, 140), ...marfa('c', '📕', 10, 312), ...marfa('a', '🍎', 1, 484)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi ne jucăm de-a magazinul! Cumpărăm lucruri și plătim cu lei.' },
  { c: 'C', poza: 'bucuros', t: 'Eu vreau să fiu vânzătorul!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Fiecare lucru are un preț. Mingea costă opt lei, cartea costă zece lei, iar mărul costă un leu.', s: { obiecte: RAFT } },
  { c: 'B', q: { text: 'Ce este cel mai scump?', var: ['cartea', 'mingea', 'mărul'], corect: 'cartea', bine: 'Bravo! Cartea costă zece lei, cel mai mult.', rau: 'Zece lei este prețul cel mai mare: cartea este cea mai scumpă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Vreau mingea de opt lei. Plătesc cu o bancnotă de cinci lei și trei bancnote de un leu: cinci și cu trei fac opt.', s: { obiecte: [...marfa('m', '⚽', 8, 312, 80), nota('n5', 5, 120, 270, 24), nota('u0', 1, 260, 270, 24), nota('u1', 1, 380, 270, 24), nota('u2', 1, 500, 270, 24)] } },
  { c: 'B', q: { text: 'Cu ce bancnote plătim 6 lei?', rostit: 'Cu ce bancnote plătim șase lei?', var: ['5 lei + 1 leu', '5 lei + 5 lei', '10 lei + 1 leu'], corect: '5 lei + 1 leu', bine: 'Corect! Cinci lei și un leu fac șase lei.', rau: 'Cinci și cu unu fac șase: cinci lei și un leu.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Dacă dăm mai mulți bani decât costă, primim rest. Un suc costă șapte lei. Dăm zece lei. Vânzătorul ne dă rest trei lei, pentru că zece minus șapte fac trei.', s: { obiecte: [...marfa('s', '🧃', 7, 200, 100), nota('n10', 10, 440, 120, 28)], creta: ['10 - 7 = 3 lei rest'], cretaY: 280 } },
  { c: 'B', q: { text: 'O jucărie costă 9 lei. Dăm 10 lei. Cât rest primim?', rostit: 'O jucărie costă nouă lei. Dăm zece lei. Cât rest primim?', var: [1, 2, 9], corect: 1, bine: 'Bravo! Zece minus nouă fac un leu rest.', rau: 'De la nouă până la zece mai este un leu: restul este un leu.' }, s: { obiecte: [...marfa('j', '🧸', 9, 312, 110)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am cumpărat un măr de un leu și o carte de zece lei. Am plătit unsprezece lei!' },
  { c: 'B', q: { text: 'Ai 20 de lei. Îți ajung pentru o carte de 10 lei și o minge de 8 lei?', rostit: 'Ai douăzeci de lei. Îți ajung pentru o carte de zece lei și o minge de opt lei?', var: ['da, îmi ajung', 'nu, nu-mi ajung'], corect: 'da, îmi ajung', bine: 'Corect! Zece plus opt fac optsprezece, mai puțin decât douăzeci.', rau: 'Zece plus opt fac optsprezece lei, iar optsprezece e mai puțin decât douăzeci: îți ajung.' }, s: { obiecte: [...marfa('c', '📕', 10, 200, 110), ...marfa('m', '⚽', 8, 424, 110)] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare lucru are un preț. Dacă dăm mai mult, primim rest.', s: { obiecte: [], card: { titlu: '⭐ La magazin', randuri: ['Fiecare lucru are un preț.', 'Plătim cu 1 leu, 5 lei, 10 lei.', 'Dăm mai mult → primim rest.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Adunăm prețurile. Restul: din ce am dat scădem prețul.' });
  return [
    e('🍎 1 leu și 🍌 2 lei. Cât plătim?', 'Un măr costă un leu, o banană costă doi lei. Cât plătim pe amândouă?', 3, [2, 4]),
    e('Ai 10 lei. Cumperi o minge de 6 lei. Câți lei îți rămân?', 'Ai zece lei. Cumperi o minge de șase lei. Câți lei îți rămân?', 4, [6, 16]),
    e('Ce bancnote fac 15 lei?', 'Ce bancnote fac cincisprezece lei?', '10 lei + 5 lei', ['5 lei + 1 leu', '10 lei + 1 leu']),
    e('Ce este mai ieftin: 🧃 3 lei sau 🍫 5 lei?', 'Un suc costă trei lei, o ciocolată costă cinci lei. Ce este mai ieftin?', 'sucul', ['ciocolata']),
    e('Ai 20 de lei și cumperi două cărți de câte 10 lei. Câți lei rămân?', 'Ai douăzeci de lei și cumperi două cărți de câte zece lei. Câți lei îți rămân?', 0, [10, 20]),
    e('Cum plătim 12 lei?', 'Cum plătim doisprezece lei?', '10 lei + 1 leu + 1 leu', ['5 lei + 5 lei', '10 lei + 5 lei']),
  ];
}
