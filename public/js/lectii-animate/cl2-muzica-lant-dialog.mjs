// Muzică și mișcare, clasa a II-a: Moduri de a cânta pe rând: în lanț, în dialog, pe grupe alternative; strofa cântată de solist, refrenul de cor. Profesor: Noti.
import { FINAL, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-lant-dialog', titlu: 'Lanțul, dialogul și grupele', icon: '🔗', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-solist-cor-lant-dialog'] };
export const CAPITOLE = ['Pornim', 'Lanțul', 'Dialogul', 'Grupe alternative', 'Regula'];

const vers = (k, cine, w, y, bg) => [{ k: `${k}c`, e: cine, x: 90, y, m: 44 }, { k, w, box: true, bg, m: 24, x: 360, y }];
const LANT = [
  ...vers('l1', '👧', 'Pleacă trenul din gară,', 90, '#bfdbfe'),
  ...vers('l2', '👦', 'Trece pe lângă moară,', 165, '#fde68a'),
  ...vers('l3', '🧒', 'Urcă dealul tot mai greu,', 240, '#bbf7d0'),
  ...vers('l4', '👧', 'Și ajunge la bunicul meu!', 315, '#fecdd3'),
];
const DIALOG = [
  ...vers('d1', '🏠', '— Cine bate la portiță?', 90, '#bfdbfe'),
  ...vers('d2', '🦊', '— Eu, cu coada, o vulpiță!', 165, '#fde68a'),
  ...vers('d3', '🏠', '— Ce dorești, vulpiță mică?', 240, '#bfdbfe'),
  ...vers('d4', '🦊', '— Vreau să cânt cu-o păsărică!', 315, '#fde68a'),
];
const ALT = randCuv([['a1', 'A'], ['a2', 'B'], ['a3', 'A'], ['a4', 'B']], 150, { m: 40 }).map((o, i) => ({ ...o, bg: i % 2 ? '#fde68a' : '#bfdbfe' }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja ce este solistul, ce este corul și cum cântă două grupe pe rând. Azi învățăm trei jocuri noi: lanțul, dialogul și grupele alternative.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'La cântatul în lanț, fiecare copil cântă câte un vers, iar următorul îl preia imediat. Versurile se prind unul de altul, ca inelele unui lanț.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Uite lanțul nostru, cu versuri inventate pentru azi. Patru copii, patru versuri. Între ele nu lăsăm niciun gol, ca trenul să nu se oprească.' },
  { c: 'C', poza: 'gandeste', t: 'Atunci trebuie să știu exact când vine rândul meu!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Asculți versul colegului dinaintea ta, iei aer pe ultimul lui cuvânt și intri la timp.' },
  { c: 'B', q: { text: 'La cântatul în lanț, fiecare copil cântă...', var: ['câte un vers', 'tot cântecul', 'nimic'], corect: 'câte un vers', bine: 'Corect! Versurile trec din om în om, fără gol.', rau: 'În lanț, fiecare copil cântă câte un vers, apoi preia următorul.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Dialogul cântat e ca o mică poveste în care două personaje vorbesc cântând. Un copil sau o grupă este gazda, altul este vulpița.', s: { obiecte: DIALOG } },
  { c: 'B', poza: 'arata', t: 'Fiecare personaj cântă cu vocea lui: gazda întreabă mirată, vulpița răspunde șireată. Cine nu cântă ascultă și așteaptă replica.' },
  { c: 'C', poza: 'bucuros', t: 'E ca la teatru, dar cu muzică!' },
  { c: 'B', q: { text: 'Ce este dialogul cântat?', var: ['personaje care cântă pe rând', 'un copil care tace', 'toți strigă deodată'], corect: 'personaje care cântă pe rând', bine: 'Bravo! Ca o discuție, doar că se cântă.', rau: 'În dialogul cântat, personajele își cântă replicile pe rând.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La grupele alternative, două grupe cântă pe rând, iar ordinea se repetă: grupa A, grupa B, iar grupa A, iar grupa B.', s: { obiecte: ALT } },
  { c: 'B', q: { text: 'A, B, A... Cine cântă acum?', rostit: 'Grupa A, grupa B, grupa A. Cine cântă acum?', var: ['grupa B', 'grupa A'], corect: 'grupa B', bine: 'Corect! Grupele se schimbă mereu una după alta.', rau: 'După grupa A urmează grupa B: ele alternează.' } },
  { c: 'B', poza: 'arata', t: 'Mai putem alterna și altfel: solistul cântă strofa, iar corul cântă refrenul. Strofele se schimbă, dar refrenul se repetă mereu la fel, de aceea îl știe toată lumea.', s: { obiecte: [{ k: 'a1', e: '🧑‍🎤', x: 170, y: 140, m: 100, l: 'strofa' }, { k: 'a2', e: '👧👦🧒', x: 454, y: 140, m: 60, l: 'refrenul' }, { k: 'a3', w: 'solist → cor → solist → cor', box: true, m: 26, x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'Cine cântă, de obicei, refrenul?', var: ['corul', 'doar solistul', 'nimeni'], corect: 'corul', bine: 'Bravo! Refrenul se repetă, așa că îl cântă toți.', rau: 'Refrenul îl cântă corul, iar strofa o cântă solistul.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: în lanț, fiecare cântă un vers fără gol; în dialog, personajele își răspund; la grupe alternative, grupele cântă pe rând.', s: { obiecte: [], card: { titlu: '⭐ Cântăm pe rând', randuri: ['Lanț: fiecare cântă un vers, fără gol', 'Dialog: personajele își răspund cântând', 'Grupe alternative: A, B, A, B', 'Solistul cântă strofa, corul refrenul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În lanț fiecare cântă câte un vers, în dialog personajele își răspund, iar la grupe alternative grupele cântă pe rând: A, B, A, B.' });
  return [
    e('Fiecare copil cântă un vers, apoi preia următorul. Cântăm...', null, 'în lanț', ['în dialog', 'individual']),
    e('Două personaje își răspund cântând. Este...', null, 'un dialog', ['un lanț', 'o pauză']),
    e('🔗 În lanț, între versuri lăsăm...', 'În lanț, cât lăsăm între versuri?', 'niciun gol', ['o pauză lungă', 'un minut']),
    e('Grupele cântă așa: A, B, A, B. Ce urmează?', 'Grupele cântă așa: grupa A, grupa B, grupa A, grupa B. Ce urmează?', 'grupa A', ['grupa B']),
    e('Strofa o cântă solistul, iar refrenul...', null, 'corul', ['nimeni', 'dirijorul']),
    e('Când îmi vine rândul în lanț, iau aer...', null, 'pe versul colegului', ['după ce intru', 'niciodată']),
  ];
}
