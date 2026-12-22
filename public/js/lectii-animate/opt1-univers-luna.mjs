// Opțional „Start în aventura cunoașterii Universului”, clasa I: Luna și fazele ei – satelitul natural al Pământului,
// lumina primită de la Soare, fazele Lunii (desen), cum s-a format Luna, „Hai pe Lună, împreună”. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-univers-luna', titlu: 'Luna și fazele ei', icon: '🌙', clasa: 1, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-aventura-universului-luna'] };
export const CAPITOLE = ['Pornim', 'Ce este Luna', 'Fazele Lunii', 'Cum s-a format', 'Pe Lună', 'Regula'];

const ORBITA = [
  { k: 'glob', e: '🌍', x: 312, y: 170, m: 110 },
  { k: 'orbita', w: '◯', x: 312, y: 170, m: 280, c: '#e2e8f0' },
  { k: 'luna', e: '🌕', l: 'Luna', x: 470, y: 110, m: 50 },
];
const FAZE = rand([['f1', '🌑', 'lună nouă'], ['f2', '🌒'], ['f3', '🌓'], ['f4', '🌔'], ['f5', '🌕', 'lună plină']], 160, { m: 70 });
const SCADE = rand([['f5', '🌕', 'lună plină'], ['g1', '🌖'], ['g2', '🌗'], ['g3', '🌘'], ['f1', '🌑', 'lună nouă']], 160, { m: 70 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm secretele Lunii, vecina noastră din spațiu.' },
  { c: 'C', poza: 'gandeste', t: 'De ce arată Luna altfel în fiecare seară?', s: { obiecte: [{ k: 'luna', e: '🌙', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'O întrebare foarte bună! Ca să aflăm, vedem mai întâi ce este Luna.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Luna este satelitul natural al Pământului. Ea se învârte în jurul Pământului și face un drum întreg în aproape o lună.', s: { obiecte: ORBITA } },
  { c: 'B', poza: 'arata', t: 'Luna nu are lumina ei. Ea strălucește pentru că o luminează Soarele, la fel cum lanterna luminează o minge.', s: { obiecte: [{ k: 'soare', e: '☀️', l: 'Soarele', x: 100, y: 170, m: 100 }, { k: 'raze', w: '〰〰', x: 230, y: 170, m: 40, c: '#fef08a' }, { k: 'luna', e: '🌕', l: 'Luna', x: 420, y: 170, m: 110 }] } },
  { c: 'B', q: { text: 'De unde are Luna lumină?', var: ['de la Soare', 'de la becuri', 'de la Pământ'], corect: 'de la Soare', bine: 'Corect! Luna strălucește cu lumina primită de la Soare.', rau: 'Luna nu are lumina ei. O luminează Soarele.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Soarele luminează mereu o jumătate din Lună. Dar, cât timp Luna se învârte în jurul Pământului, noi vedem din partea luminată când mai mult, când mai puțin.', s: { obiecte: ORBITA } },
  { c: 'B', poza: 'arata', t: 'Când nu vedem deloc partea luminată, avem lună nouă. Apoi apare o seceră subțire, care crește de la o seară la alta.', s: { obiecte: FAZE.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'După cam două săptămâni, vedem Luna întreagă, rotundă: este lună plină.', s: { obiecte: FAZE } },
  { c: 'B', poza: 'arata', t: 'Apoi Luna scade din nou, seară de seară, până nu se mai vede deloc. Și totul o ia de la capăt.', s: { obiecte: SCADE } },
  { c: 'B', poza: 'arata', t: 'Aceste forme se numesc fazele Lunii. Ele se repetă în fiecare lună.', s: { obiecte: FAZE, creta: ['fazele Lunii'], cretaY: 20 } },
  { c: 'B', q: { text: 'Cum se numește Luna rotundă, întreagă?', var: ['lună plină', 'lună nouă', 'seceră'], corect: 'lună plină', bine: 'Bravo! Când o vedem întreagă și rotundă, este lună plină.', rau: 'La lună nouă nu o vedem deloc, iar secera e subțire. Luna întreagă este lună plină.' } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă: timp de o săptămână, privește Luna ori de câte ori o vezi pe cer și desenează forma ei într-un caiet.', s: { obiecte: [{ k: 'caiet', e: '📒', x: 200, y: 160, m: 110 }, { k: 'creion', e: '✏️', x: 330, y: 160, m: 80 }, { k: 'luna', e: '🌔', x: 460, y: 160, m: 90 }], creta: [] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și cum s-a format Luna?', s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Oamenii de știință cred că, demult, când Pământul era foarte tânăr, un corp mare din spațiu s-a ciocnit de el.', s: { obiecte: [{ k: 'glob', e: '🌍', x: 400, y: 170, m: 130 }, { k: 'corp', e: '🪨', x: 170, y: 120, m: 80 }, { k: 'sag', w: '→', x: 280, y: 140, m: 50, c: '#fef9c3' }] } },
  { c: 'B', poza: 'arata', t: 'Bucățile aruncate în spațiu s-au adunat, încet-încet, și au format Luna.', s: { obiecte: [{ k: 'glob', e: '🌍', x: 400, y: 170, m: 130 }, { k: 'corp', e: '🌕', x: 170, y: 120, m: 60 }] } },
  { c: 'B', q: { text: 'Ce este Luna pentru Pământ?', var: ['satelitul lui natural', 'o stea', 'o altă planetă'], corect: 'satelitul lui natural', bine: 'Corect! Luna este satelitul natural al Pământului și se învârte în jurul lui.', rau: 'Luna nu este o stea și nici o planetă. Este satelitul natural al Pământului.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Pe Lună nu este aer și nu bate vântul. Pe ea sunt multe gropi rotunde, numite cratere.', s: { obiecte: [{ k: 'luna', e: '🌕', l: 'cratere', x: 312, y: 160, m: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Astronauții au mers pe Lună în costume speciale. Urmele pașilor lor sunt încă acolo, pentru că nu există vânt care să le șteargă.', s: { obiecte: [{ k: 'astro', e: '🧑‍🚀', x: 200, y: 160, m: 110 }, { k: 'urme', e: '👣', x: 420, y: 200, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Pe Lună, gravitația este mai slabă decât pe Pământ, așa că totul pare mai ușor. Acolo ai putea sări mult mai sus!' },
  { c: 'B', q: { text: 'De ce au rămas urmele pașilor pe Lună?', var: ['nu bate vântul', 'le păzește cineva', 'acolo plouă des'], corect: 'nu bate vântul', bine: 'Bravo! Pe Lună nu e aer, deci nici vânt care să șteargă urmele.', rau: 'Pe Lună nu plouă și nu e nimeni acolo. Urmele rămân pentru că nu bate vântul.' } },
  { c: 'C', poza: 'bucuros', t: 'Hai pe Lună, împreună! Eu aș sări acolo ca un cangur!', s: { obiecte: [{ k: 'astro', e: '🧑‍🚀', x: 312, y: 120, m: 120 }] } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Lună!', s: { obiecte: [], card: { titlu: '⭐ Luna', randuri: ['Luna se învârte în jurul Pământului.', 'Strălucește cu lumina Soarelui.', 'Fazele: lună nouă, seceră, lună plină.', 'Pe Lună nu este aer și sunt multe cratere.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Luna se învârte în jurul Pământului și strălucește cu lumina Soarelui. Fazele ei sunt: lună nouă, seceră, lună plină.' });
  return [
    e('Luna întreagă și rotundă se numește...', 'lună plină', ['lună nouă', 'seceră']),
    e('Când nu vedem deloc Luna pe cer, este...', 'lună nouă', ['lună plină', 'zi de vară']),
    e('În jurul cui se învârte Luna?', 'în jurul Pământului', ['în jurul lui Marte', 'în jurul stelelor']),
    e('Gropile rotunde de pe Lună se numesc...', 'cratere', ['lacuri', 'nori']),
    e('Pe Lună există aer?', 'nu', ['da']),
    e('Luna strălucește cu lumina...', 'Soarelui', ['ei proprie', 'becurilor']),
    e('Cum ai sări pe Lună?', 'mult mai sus', ['mult mai jos', 'deloc']),
    e('Cine a mers pe Lună?', 'astronauții', ['pisicile', 'nimeni']),
    e('Cât durează până se repetă fazele Lunii?', 'cam o lună', ['o zi', 'zece ani']),
  ];
}
