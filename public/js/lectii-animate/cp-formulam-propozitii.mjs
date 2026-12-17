// Comunicare în limba română, clasa pregătitoare: Formulăm propoziții după imagini (Cine? + Ce face?). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-formulam-propozitii', titlu: 'Formulăm propoziții după imagini', icon: '💬', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-formulam-propozitii'] };
export const CAPITOLE = ['Pornim', 'Cine și ce face', 'Completăm', 'Mai multe', 'Regula'];

const img = (e, extra = []) => [{ k: 'i', e, x: 312, y: 120, m: 110 }, ...extra];
const prop = (w, bg = '#fef9c3') => ({ k: 'p', w, box: true, m: 34, x: 312, y: 270, bg });
const CINE = { k: 'q1', w: 'Cine?', box: true, m: 28, x: 200, y: 270, bg: '#dbeafe' };
const CEFACE = { k: 'q2', w: 'Ce face?', box: true, m: 28, x: 424, y: 270, bg: '#bbf7d0' };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi privim imagini și spunem propoziții despre ele.' },
  { c: 'C', poza: 'gandeste', t: 'Ce este o propoziție?' },
  { c: 'B', poza: 'arata', t: 'O propoziție este un gând spus cu înțeles, de exemplu: Câinele aleargă. Ea ne spune cine este și ce face.', s: { obiecte: img('🐕', [prop('Câinele aleargă.')]) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să facem o propoziție după imagine, ne întrebăm două lucruri: Cine este în imagine? Ce face?', s: { obiecte: img('🐕', [CINE, CEFACE]) } },
  { c: 'B', poza: 'arata', t: 'Uite: cine este? Pisica. Ce face? Doarme. Propoziția: Pisica doarme.', s: { obiecte: img('🐈', [prop('Pisica doarme.')]) } },
  { c: 'B', q: { text: 'Ce propoziție se potrivește?', rostit: 'Privește imaginea. Ce propoziție se potrivește?', var: ['Pasărea zboară.', 'Pasărea înoată.', 'Peștele zboară.'], corect: 'Pasărea zboară.', bine: 'Bravo! Pasărea zboară.', rau: 'În imagine e o pasăre care zboară: Pasărea zboară.' }, s: { obiecte: img('🕊️') } },
  { cap: 2, c: 'B', q: { text: 'Completează: Băiatul ___ cu mingea.', rostit: 'Completează propoziția: Băiatul ... cu mingea.', var: ['se joacă', 'doarme', 'citește'], corect: 'se joacă', bine: 'Corect! Băiatul se joacă cu mingea.', rau: 'Ce faci cu mingea? Te joci: Băiatul se joacă cu mingea.' }, s: { obiecte: img('⚽', [prop('Băiatul ___ cu mingea.')]) } },
  { c: 'B', q: { text: 'Completează: ___ citește o carte.', rostit: 'Completează propoziția: cine citește o carte?', var: ['Fetița', 'Masa', 'Mingea'], corect: 'Fetița', bine: 'Bravo! Fetița citește o carte.', rau: 'Doar un om poate citi: Fetița citește o carte.' }, s: { obiecte: img('👧📖', [prop('___ citește o carte.')]) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Putem spune mai mult despre imagine: unde, cum, cu ce. Câinele aleargă. Câinele aleargă repede în parc.', s: { obiecte: img('🐕', [{ k: 'p', w: 'Câinele aleargă.', box: true, m: 28, x: 312, y: 240, bg: '#fef9c3' }, { k: 'p2', w: 'Câinele aleargă repede în parc.', box: true, m: 28, x: 312, y: 310, bg: '#bbf7d0' }]) } },
  { c: 'C', poza: 'bucuros', t: 'Eu știu una despre soare: Soarele strălucește pe cer!', s: { obiecte: img('☀️', [prop('Soarele strălucește pe cer.')]) } },
  { c: 'B', q: { text: 'Care propoziție spune mai multe?', rostit: 'Care propoziție spune mai multe despre imagine?', var: ['Rața înoată pe lac.', 'Rața.', 'Lac.'], corect: 'Rața înoată pe lac.', bine: 'Corect! Aflăm cine, ce face și unde.', rau: 'Rața înoată pe lac ne spune cine, ce face și unde.' }, s: { obiecte: img('🦆') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: privim imaginea, ne întrebăm cine este și ce face, apoi spunem propoziția întreagă.', s: { obiecte: [], card: { titlu: '⭐ Propoziții după imagini', randuri: ['Cine este în imagine?', 'Ce face?', 'Putem adăuga: unde, cum.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Întreabă-te: cine este în imagine și ce face?' });
  return [
    e('🐟 Ce propoziție se potrivește?', 'Peștele înoată.', ['Peștele zboară.', 'Peștele latră.']),
    e('🐄 Ce propoziție se potrivește?', 'Vaca paște iarbă.', ['Vaca citește.', 'Vaca zboară.']),
    e('Completează: Bunica ___ o plăcintă.', 'face', ['zboară', 'latră']),
    e('Completează: ___ cântă în copac.', 'Pasărea', ['Peștele', 'Scaunul']),
    e('Care este o propoziție?', 'Copilul desenează.', ['copilul', 'desen']),
    e('Ce ne întrebăm întâi la o imagine?', 'Cine este?', ['Cât costă?', 'Ce oră e?']),
  ];
}
