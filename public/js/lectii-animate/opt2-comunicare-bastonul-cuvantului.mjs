// Opțional „Comunicare relațională”, clasa a II-a: Bastonul cuvântului (regulator al dialogului la clasă și în familie)
// și regula celor 3 C (clar, concis, corect). Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-comunicare-bastonul-cuvantului', titlu: 'Bastonul cuvântului și regula celor 3 C', icon: '🪄', clasa: 2, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-comunicare-relationala-bastonul-cuvantului'] };
export const CAPITOLE = ['Pornim', 'Bastonul', 'Acasă', 'Cei 3 C', 'Regula'];

const BASTON = { k: 'baston', e: '🪄', x: 312, y: 120, m: 110 };
const CERC = rand([['a', '🧒'], ['b', '👧'], ['c', '👦'], ['d', '👩‍🏫']], 260, { m: 70 });
const TREI_C = coloanaCuv([['clar', 'C – clar: să înțeleagă toți'], ['concis', 'C – concis: scurt, la obiect'], ['corect', 'C – corect: adevărat și politicos']], 110, {}, 80);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Ți s-a întâmplat vreodată să vorbească toată lumea deodată?', s: { obiecte: rand([['g1', '🗣️'], ['g2', '🗣️'], ['g3', '🗣️']], 150, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Da! Atunci nu se mai înțelege nimic. E ca un stup de albine.' },
  { c: 'B', poza: 'arata', t: 'Azi îți arăt un instrument care aduce ordine în discuție: bastonul cuvântului. Și o regulă cu trei litere C.', s: { obiecte: [{ ...BASTON, y: 150, m: 130 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Bastonul cuvântului poate fi un băț frumos decorat, un sul de hârtie sau chiar o jucărie. Îl ține în mână cel care vorbește.', s: { obiecte: [BASTON, ...CERC] } },
  { c: 'B', poza: 'arata', t: 'Regula e simplă. Vorbește doar cel care are bastonul. Ceilalți ascultă, fără să-l întrerupă.', s: { obiecte: [{ ...BASTON, x: 125, y: 150 }, ...cu(CERC, 'a', { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Când termină, îi dă bastonul următorului. Așa, fiecare își are rândul și fiecare este ascultat.', s: { obiecte: [{ ...BASTON, x: 250, y: 150 }, ...cu(CERC, 'b', { lumina: true })] } },
  { c: 'B', q: { text: 'Cine vorbește când folosim bastonul cuvântului?', var: ['cel care ține bastonul', 'cel care strigă mai tare', 'toți deodată'], corect: 'cel care ține bastonul', bine: 'Corect! Vorbește cel care are bastonul, ceilalți ascultă.', rau: 'Vorbește doar cel care ține bastonul. Ceilalți ascultă și își așteaptă rândul.' }, s: { obiecte: [BASTON, ...CERC] } },
  { c: 'B', q: { text: 'Colegul are bastonul și povestește. Ce faci tu?', var: ['ascult și aștept', 'îi iau bastonul', 'vorbesc peste el'], corect: 'ascult și aștept', bine: 'Bravo! Asculți cu atenție și îți aștepți rândul.', rau: 'Când altcineva are bastonul, noi ascultăm. Rândul nostru vine sigur.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Bastonul cuvântului ajută și în familie. De exemplu, la cină, fiecare povestește cum i-a fost ziua.', s: { obiecte: [{ k: 'masa', e: '🍽️', x: 312, y: 130, m: 110 }, ...rand([['m1', '👩'], ['m2', '🧒'], ['m3', '👴']], 270, { m: 70 })] } },
  { c: 'C', poza: 'bucuros', t: 'Atunci și fratele meu cel mic ar avea rândul lui să vorbească!' },
  { c: 'B', poza: 'arata', t: 'Exact! Și cei mici, și cei mari sunt ascultați la fel. Asta face familia mai unită.' },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă! Fă-ți un baston al cuvântului dintr-un sul de hârtie. Decorează-l cu culori și folosește-l la masă, cu familia.', s: { obiecte: rand([['sul', '📜', 'sul de hârtie'], ['culori', '🖍️', 'culori'], ['gata', '🪄', 'bastonul']], 150, { m: 90 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când primești bastonul, ține minte regula celor trei C. Vorbește clar, concis și corect.', s: { obiecte: TREI_C } },
  { c: 'B', poza: 'arata', t: 'Clar înseamnă să vorbești rar și cu voce destul de tare, ca să te înțeleagă toți.', s: { obiecte: cu(TREI_C, 'clar', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Concis înseamnă scurt, la obiect. Spui ce ai de spus fără să lungești vorba, ca să aibă și ceilalți timp.', s: { obiecte: cu(TREI_C, 'concis', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Corect înseamnă că spui adevărul și folosești cuvinte politicoase, fără să jignești pe nimeni.', s: { obiecte: cu(TREI_C, 'corect', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă să vorbești concis?', var: ['scurt, la obiect', 'foarte mult', 'în șoaptă'], corect: 'scurt, la obiect', bine: 'Perfect! Concis înseamnă scurt și la obiect.', rau: 'Concis înseamnă scurt, la obiect, fără să lungești vorba.' }, s: { obiecte: TREI_C } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă vorbesc foarte încet, cu capul plecat?' },
  { c: 'B', q: { text: 'Vorbești încet, cu capul plecat, și nu te aude nimeni. Care C lipsește?', var: ['clar', 'concis', 'corect'], corect: 'clar', bine: 'Da! Ca să fii clar, ridici privirea și vorbești rar, cu voce destul de tare.', rau: 'Lipsește C de la clar: ceilalți trebuie să te audă și să te înțeleagă.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: un baston, un vorbitor, iar ceilalți ascultă.', s: { obiecte: [], card: { titlu: '⭐ Bastonul cuvântului', randuri: ['🪄 Vorbește cel care ține bastonul', '👂 Ceilalți ascultă, fără să întrerupă', '✅ Vorbesc clar, concis și corect'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Vorbește doar cel cu bastonul. Ceilalți ascultă. Vorbim clar, concis și corect.' });
  return [
    e('Cu bastonul cuvântului, vorbește...', 'cel care îl ține', ['cine strigă', 'toată lumea']),
    e('Ce fac ceilalți cât vorbește cel cu bastonul?', 'ascultă', ['strigă', 'pleacă']),
    e('După ce termini de vorbit, bastonul...', 'îl dai mai departe', ['îl ascunzi', 'îl păstrezi']),
    e('Bastonul cuvântului se poate folosi...', 'la clasă și acasă', ['doar la sport', 'doar pe stradă']),
    e('„Clar” înseamnă să vorbești...', 'ca să te înțeleagă toți', ['foarte repede', 'în șoaptă'], 'Clar înseamnă să vorbești...'),
    e('„Concis” înseamnă...', 'scurt, la obiect', ['cât mai lung', 'fără cuvinte'], 'Concis înseamnă...'),
    e('„Corect” înseamnă...', 'adevărat și politicos', ['cu glume urâte', 'cât mai tare'], 'Corect înseamnă...'),
    e('Regula celor 3 C: clar, concis și...', 'corect', ['cântat', 'certat'], 'Regula celor trei C: clar, concis și...'),
    e('De ce folosim bastonul cuvântului?', 'ca fiecare să fie ascultat', ['ca să ne certăm', 'ca să tăcem toți']),
  ];
}
