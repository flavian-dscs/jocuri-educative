// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a IV-a: Empatizează: localitatea mea, nevoile și problemele ei.
// Comunitatea socială (localitatea); nevoile și problemele comunității; Plimbarea empatică prin școală sau prin
// cartier, harta cu zone verzi, galbene și roșii; interviul (pregătire, întrebări deschise, ascultare, mulțumire,
// în siguranță, cu un adult). Profesor: Bufi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-design-plimbarea-empatica', titlu: 'Empatizează: localitatea mea, nevoile și problemele ei', icon: '🗺️', clasa: 4, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-design-thinking-plimbarea-empatica'] };
export const CAPITOLE = ['Pornim', 'Localitatea mea', 'Plimbarea empatică', 'Harta în trei culori', 'Interviul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const LOC = rand([['sc', '🏫', 'școala'], ['pr', '🏛️', 'primăria'], ['bi', '📚', 'biblioteca'], ['me', '🏥', 'dispensarul'], ['pa', '🌳', 'parcul']], 130, { m: 70 });
const HARTA = [
  et('verde', '🟢 terenul de sport', 170, 90, '#bbf7d0', 24),
  et('galben', '🟡 banca ruptă din curte', 454, 90, '#fde68a', 24),
  et('rosu', '🔴 gunoaie în colțul curții', 312, 200, '#fecdd3', 24),
  et('leg', '🟢 bine · 🟡 se poate mai bine · 🔴 problemă', 312, 310, '#ffffff', 20),
];
const zona = (k) => cu(HARTA, k, { lumina: true });
const INTERVIU = coloanaCuv([['i1', '1. Pregătesc întrebările'], ['i2', '2. Mă prezint și cer voie'], ['i3', '3. Ascult și notez'], ['i4', '4. Mulțumesc']], 70, { m: 26, bg: '#bfdbfe' }, 72);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi. Azi începem primul pas al metodei: Empatizează. Ne uităm cu ochi noi la locul în care trăim.', s: { obiecte: [{ k: 'lupa', e: '🔎', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ochi noi? Dar eu trec pe lângă școală în fiecare zi. Știu tot!' },
  { c: 'B', poza: 'bucuros', t: 'Tocmai când trecem zilnic pe lângă ceva, nu mai observăm detaliile. Azi te învăț să privești ca un explorator.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Localitatea ta, fie ea sat, comună sau oraș, este o comunitate. Acolo oamenii trăiesc împreună și folosesc locuri comune: școala, primăria, biblioteca, dispensarul, parcul.', s: { obiecte: LOC } },
  { c: 'B', poza: 'arata', t: 'O comunitate are nevoi: străzi sigure, aer și apă curate, locuri de joacă, cărți, ajutor pentru cei bolnavi. Când o nevoie nu e împlinită, spunem că avem o problemă a comunității.', s: { obiecte: [et('nev', '✅ nevoie: un loc de joacă sigur', 312, 110, '#bbf7d0', 26), et('prb', '⚠️ problemă: locul de joacă are leagăne stricate', 312, 230, '#fecdd3', 22)] } },
  { c: 'B', q: { text: 'Leagănele din parc sunt stricate de mult timp. Ce este aceasta?', var: ['o problemă a comunității', 'o nevoie împlinită', 'un joc nou'], corect: 'o problemă a comunității', bine: 'Corect! Copiii au nevoie de un loc de joacă sigur, iar nevoia nu e împlinită.', rau: 'Nevoia copiilor de un loc de joacă sigur nu e împlinită. Asta este o problemă a comunității.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să descoperim nevoile și problemele, facem o plimbare empatică. Mergem încet, în grup, împreună cu doamna învățătoare, prin curtea școlii sau prin cartier.', s: { obiecte: [{ k: 'grup', e: '🧑‍🏫🧒👧🧒', x: 312, y: 140, m: 70 }, et('pl', 'plimbarea empatică', 312, 280, '#fde68a', 30)] } },
  { c: 'B', poza: 'arata', t: 'Folosim toate simțurile. Ce vedem? Ce auzim? Ce miros simțim? Cum se simt oamenii pe care îi întâlnim? Notăm în caiet sau desenăm, iar doamna învățătoare poate face fotografii.', s: { obiecte: rand([['v', '👀', 'văd'], ['a', '👂', 'aud'], ['m', '👃', 'miros'], ['n', '📝', 'notez']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Pe drum respectăm regulile: stăm cu grupul, nu atingem lucruri periculoase sau murdare și nu vorbim singuri cu necunoscuți.', s: { obiecte: [et('r1', '👫 stau cu grupul', 312, 90, '#bbf7d0', 26), et('r2', '🧤 nu ating lucruri murdare', 312, 180, '#bbf7d0', 26), et('r3', '🙅 nu plec cu necunoscuți', 312, 270, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Cum facem plimbarea empatică?', var: ['fiecare pleacă singur unde vrea', 'în grup, cu un adult, observând cu atenție', 'în fugă, ca să terminăm repede'], corect: 'în grup, cu un adult, observând cu atenție', bine: 'Bravo! Mergem încet, în siguranță, și observăm cu toate simțurile.', rau: 'Plimbarea empatică se face în grup, cu un adult. Mergem încet ca să observăm bine.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'După plimbare, desenăm harta locului și colorăm zonele. Verde: ce funcționează bine și ne place. Galben: ce merge, dar se poate îmbunătăți. Roșu: o problemă care cere o schimbare.', s: { obiecte: HARTA } },
  { c: 'B', poza: 'arata', t: 'O clasă a patra a colorat cu verde terenul de sport, pe care toți îl îndrăgesc. Cu galben, banca ruptă din curte. Iar cu roșu, colțul curții în care se adună ambalaje și hârtii.', s: { obiecte: zona('rosu') } },
  { c: 'B', q: { text: 'Pe hartă, ce culoare primește o zonă cu o problemă care cere schimbare?', var: ['verde', 'roșu', 'galben'], corect: 'roșu', bine: 'Corect! Roșul arată unde e nevoie de schimbare.', rau: 'Verdele arată ce merge bine, iar galbenul ce se poate îmbunătăți. Problemele le colorăm cu roșu.' }, s: { obiecte: zona('rosu') } },
  { c: 'B', q: { text: 'Grădina de flori a școlii e îngrijită și frumoasă. Ce culoare primește?', var: ['roșu', 'galben', 'verde'], corect: 'verde', bine: 'Bravo! Ce merge bine primește verde.', rau: 'Grădina e îngrijită, deci merge bine. Ce merge bine colorăm cu verde.' }, s: { obiecte: zona('verde') } },
  { cap: 4, c: 'C', poza: 'gandeste', t: 'Am văzut gunoaiele din colț. Dar de ce se adună acolo? Doar din ce am văzut nu-mi dau seama.' },
  { c: 'B', poza: 'arata', t: 'Ai dreptate! Ce vedem nu ne spune totul. De aceea îi întrebăm pe oameni: colegi, profesori, îngrijitoarea școlii, părinți. Asta se numește interviu.', s: { obiecte: [{ k: 'mic', e: '🎤', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Un interviu bun are patru pași. Pregătim întrebările. Ne prezentăm și cerem voie. Ascultăm atent și notăm. La final, mulțumim.', s: { obiecte: INTERVIU } },
  { c: 'B', poza: 'arata', t: 'Cele mai bune întrebări sunt cele deschise, la care nu se poate răspunde doar cu da sau nu. De exemplu: Ce vă place la curtea școlii? Ce ați schimba? De ce credeți că se adună gunoaie acolo?', s: { obiecte: [et('q1', '✅ Ce ați schimba?', 170, 110, '#bbf7d0', 26), et('q2', '❌ Vă place curtea?', 454, 110, '#fecdd3', 26), et('q3', 'deschisă', 170, 200, '#ffffff', 22), et('q4', 'doar da sau nu', 454, 200, '#ffffff', 22)] } },
  { c: 'B', q: { text: 'Care este o întrebare deschisă, bună pentru interviu?', var: ['Ce ați schimba în curtea școlii?', 'Vă place curtea?', 'Aveți o bancă?'], corect: 'Ce ați schimba în curtea școlii?', bine: 'Perfect! La o întrebare deschisă, omul îți poate povesti mult.', rau: 'La celelalte întrebări se răspunde doar cu da sau nu. O întrebare deschisă începe cu ce, cum sau de ce.' } },
  { c: 'B', poza: 'arata', t: 'Activitate practică: desenează harta drumului tău spre școală. Colorează cu verde, galben și roșu locurile de pe drum. Apoi pune o întrebare deschisă unui adult din familie despre o zonă roșie.', s: { obiecte: [{ k: 'harta', e: '🗺️', x: 180, y: 150, m: 130 }, et('c1', '🟢 ce e bine', 450, 90, '#bbf7d0', 24), et('c2', '🟡 ce se poate îmbunătăți', 450, 160, '#fde68a', 22), et('c3', '🔴 ce e o problemă', 450, 230, '#fecdd3', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'O să o întreb pe mama ce ar schimba la stația de autobuz. Mereu zice că nu are unde să stea la umbră!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: întâi observăm și ascultăm, abia apoi căutăm soluții!', s: { obiecte: [], card: { titlu: '⭐ Empatizează', randuri: ['Plimbarea empatică: în grup, cu un adult, cu toate simțurile', 'Harta: verde – bine, galben – se poate mai bine, roșu – problemă', 'Interviul: pregătesc, mă prezint, ascult, mulțumesc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Observăm cu toate simțurile, colorăm harta și ascultăm oamenii.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Localitatea în care trăim este...', 'o comunitate', ['un magazin', 'o singură familie'], 'Oamenii dintr-un sat sau oraș formează o comunitate.'),
    e('Când o nevoie a comunității nu este împlinită, apare...', 'o problemă', ['o sărbătoare', 'o vacanță']),
    e('Plimbarea empatică se face...', 'în grup, cu un adult', ['singur, noaptea', 'în fugă']),
    e('Pe hartă, verdele arată...', 'ce funcționează bine', ['o problemă', 'ce e periculos'], 'Verde: bine. Galben: se poate mai bine. Roșu: problemă.'),
    e('Pe hartă, galbenul arată...', 'ce se poate îmbunătăți', ['ce e perfect', 'ce e interzis'], 'Verde: bine. Galben: se poate mai bine. Roșu: problemă.'),
    e('Pe hartă, roșul arată...', 'o problemă care cere schimbare', ['ce ne place cel mai mult', 'terenul de sport'], 'Verde: bine. Galben: se poate mai bine. Roșu: problemă.'),
    e('Care este o întrebare deschisă?', 'Ce ați schimba în parc?', ['Vă place parcul?', 'Aveți câine?'], 'La o întrebare deschisă nu se răspunde doar cu da sau nu.'),
    e('La finalul unui interviu...', 'mulțumim', ['plecăm fără un cuvânt', 'ne certăm'], 'Pregătim, ne prezentăm, ascultăm și mulțumim.'),
    e('De ce facem interviuri?', 'ca să aflăm ce gândesc și simt oamenii', ['ca să arătăm cât știm', 'ca să pierdem timpul'], 'Ce vedem nu ne spune totul. Îi ascultăm pe oameni.'),
  ];
}
