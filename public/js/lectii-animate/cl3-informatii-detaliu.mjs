// Limba și literatura română, clasa a III-a: citim cu creionul în mână – ideea textului și informațiile de
// detaliu (ora, culoarea, câte, unde); pașii căutării: citim întrebarea, găsim cuvântul care ne ajută, căutăm
// rândul potrivit și subliniem; răspundem doar cu ce scrie în text („textul nu spune”). Merge mai departe de
// cl2-raspundem-in-scris. Text original: „Excursia la munte”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-informatii-detaliu', titlu: 'Citim cu creionul în mână: detaliile din text', icon: '✏️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-informatii-de-detaliu'] };
export const CAPITOLE = ['Pornim', 'Ideea și detaliile', 'Cum căutăm', 'Ce nu scrie', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Excursia la munte', x: 312, y: 38, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Sâmbătă, clasa a III-a a plecat în excursie la munte.'],
    ['r1', 'Autocarul a pornit la ora 8, din fața școlii.'],
    ['r2', 'După 3 ore, copiii au ajuns la cabana Poiana Mare.'],
    ['r3', 'Cabana avea acoperiș verde și o fântână în curte.'],
    ['r4', 'Doamna învățătoare le-a dat tuturor câte un măr roșu.'],
    ['r5', 'Seara, au privit stelele de pe cerul senin.'],
  ], 90, { m: 17 }, 46),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const intrebare = (w) => ({ k: 'iq', w, box: true, bg: '#bfdbfe', m: 22, x: 312, y: 370 });
const DETALII = [
  { k: 'idee', w: 'Ideea: clasa a mers în excursie la munte.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 70 },
  { k: 'd1', w: 'ora 8', box: true, bg: '#fde68a', m: 24, x: 130, y: 190 },
  { k: 'd2', w: '3 ore', box: true, bg: '#fde68a', m: 24, x: 312, y: 190 },
  { k: 'd3', w: 'acoperiș verde', box: true, bg: '#fde68a', m: 24, x: 494, y: 190 },
  { k: 'd4', w: 'o fântână', box: true, bg: '#fde68a', m: 24, x: 200, y: 290 },
  { k: 'd5', w: 'un măr roșu', box: true, bg: '#fde68a', m: 24, x: 424, y: 290 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi citim cu creionul în mână. Învățăm să găsim repede, într-un text, informațiile mici și precise.' },
  { c: 'C', poza: 'gandeste', t: 'Cu creionul în mână? Desenăm în carte?' },
  { c: 'B', poza: 'arata', t: 'Nu desenăm, ci subliniem ușor, pe o fișă sau în caiet. Ascultă textul Excursia la munte. Sâmbătă, clasa a treia a plecat în excursie la munte. Autocarul a pornit la ora opt, din fața școlii. După trei ore, copiii au ajuns la cabana Poiana Mare. Cabana avea acoperiș verde și o fântână în curte. Doamna învățătoare le-a dat tuturor câte un măr roșu. Seara, au privit stelele de pe cerul senin.', s: { obiecte: TEXT } },
  { c: 'C', poza: 'bucuros', t: 'Ce mi-ar plăcea să privesc și eu stelele de la munte!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice text are o idee, adică ce e cel mai important: clasa a mers în excursie la munte. Dar textul are și multe detalii: ora, câte ore, culori, lucruri mici. Detaliile sunt informațiile precise.', s: { obiecte: DETALII } },
  { c: 'B', q: { text: 'Care este o informație de detaliu?', rostit: null, var: ['acoperișul verde', 'o excursie la munte'], corect: 'acoperișul verde', bine: 'Bravo! Culoarea acoperișului este un detaliu mic și precis.', rau: 'Excursia la munte este ideea textului. Acoperișul verde este un detaliu.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cum găsim un detaliu? Întâi citim întrebarea și căutăm cuvântul care ne ajută. La ce oră a pornit autocarul? Cuvântul care ne ajută este ora.', s: { obiecte: [...TEXT, intrebare('La ce oră a pornit autocarul?')] } },
  { c: 'B', poza: 'arata', t: 'Apoi căutăm în text rândul cu acest cuvânt. Nu citim tot de la capăt! Îl găsim, îl citim încă o dată și subliniem: la ora opt.', s: { obiecte: [...lumina('r1'), intrebare('La ce oră a pornit autocarul?')] } },
  { c: 'C', poza: 'gandeste', t: 'Deci caut cuvântul din întrebare, ca un detectiv, și mă opresc la rândul potrivit!' },
  { c: 'B', q: { text: 'Cât a durat drumul până la cabană?', rostit: null, var: ['trei ore', 'opt ore', 'o zi'], corect: 'trei ore', bine: 'Corect! Al treilea rând spune: după trei ore, copiii au ajuns la cabană.', rau: 'Caută rândul cu cuvântul cabana: după trei ore, copiii au ajuns acolo.' }, s: { obiecte: [...TEXT, intrebare('Cât a durat drumul?')] } },
  { c: 'B', q: { text: 'Ce era în curtea cabanei?', rostit: null, var: ['o fântână', 'un leagăn', 'un câine'], corect: 'o fântână', bine: 'Bravo! Cuvântul curte te-a dus la rândul potrivit.', rau: 'Rândul cu cuvântul curte spune: o fântână în curte.' }, s: { obiecte: [...lumina('r3'), intrebare('Ce era în curtea cabanei?')] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Atenție! Răspundem doar cu ce scrie în text. Dacă te întreb ce culoare avea autocarul, caută bine: textul nu spune. Nu ghicim și nu inventăm.', s: { obiecte: [...TEXT, intrebare('Ce culoare avea autocarul?')] } },
  { c: 'B', q: { text: 'Câți copii au mers în excursie?', rostit: null, var: ['textul nu spune', 'douăzeci', 'zece'], corect: 'textul nu spune', bine: 'Perfect! Textul spune clasa a treia, dar nu spune câți copii erau.', rau: 'Caută un număr de copii în text: nu există. Răspunsul corect este: textul nu spune.' }, s: { obiecte: [...TEXT, intrebare('Câți copii au mers?')] } },
  { c: 'B', poza: 'arata', t: 'Uneori detaliul e spus cu alte cuvinte. Întrebarea este: ce a primit fiecare copil? În text scrie: le-a dat tuturor câte un măr roșu. Tuturor înseamnă fiecăruia.', s: { obiecte: [...lumina('r4'), intrebare('Ce a primit fiecare copil?')] } },
  { c: 'B', q: { text: 'Când au privit copiii stelele?', rostit: null, var: ['seara', 'dimineața', 'la prânz'], corect: 'seara', bine: 'Bravo! Ultimul rând începe cu: Seara, au privit stelele.', rau: 'Caută cuvântul stelele: Seara, au privit stelele de pe cerul senin.' }, s: { obiecte: [...TEXT, intrebare('Când au privit stelele?')] } },
  { c: 'C', poza: 'bucuros', t: 'De acum citesc întrebarea, caut cuvântul, găsesc rândul și subliniez. Și nu inventez!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum găsim detaliile dintr-un text.', s: { obiecte: [], card: { titlu: '⭐ Detaliile din text', randuri: ['Citim întrebarea și găsim cuvântul care ne ajută.', 'Căutăm rândul potrivit, îl recitim și subliniem.', 'Răspundem doar cu ce scrie în text.'] } } },
  FINAL,
];

export function exercitii() {
  const TXT = 'Lia are o pisică albă, pe nume Fulg. Fulg doarme pe o pernă albastră, lângă sobă. Dimineața, bea lapte dintr-un castron galben.';
  const e = (q, rostit, corect, alte, ajutor = 'Caută în text cuvântul din întrebare și citește rândul încă o dată.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e(`${TXT} Ce culoare are pisica?`, null, 'albă', ['neagră', 'gri']),
    e(`${TXT} Unde doarme Fulg?`, null, 'lângă sobă', ['în grădină', 'pe dulap']),
    e(`${TXT} Ce culoare are castronul?`, null, 'galben', ['albastru', 'alb']),
    e(`${TXT} Câți ani are Fulg?`, null, 'textul nu spune', ['doi ani', 'un an'], 'Răspundem doar cu ce scrie în text. Aici nu scrie vârsta.'),
    e('Ce faci prima dată când cauți un detaliu?', null, 'citesc întrebarea', ['citesc tot textul', 'ghicesc']),
    e('Care este o informație de detaliu?', null, 'ora opt', ['o excursie', 'o poveste'], 'Detaliile sunt informații mici și precise: o oră, o culoare, un număr.'),
  ];
}
