// Limba și literatura română, clasa a III-a: Relatarea unei întâmplări (oral) – cele șase întrebări (Cine? Ce?
// Unde? Când? Cum? De ce?), o relatare model (vrabia rănită din curtea școlii), cuvintele care arată ordinea,
// relatarea adevărată și la obiect, completarea unei relatări căreia îi lipsesc locul și timpul, cum vorbim
// în fața ascultătorilor. Continuă cl2-povestim-intamplari. Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-relatarea', titlu: 'Povestim o întâmplare: cine, ce, unde, când, cum, de ce', icon: '🗣️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-relatarea'] };
export const CAPITOLE = ['Pornim', 'Cele șase întrebări', 'Ascultăm o relatare', 'Încearcă tu', 'Regula'];

const intr = (k, w, x, y, bg) => ({ k, w, box: true, bg, m: 26, x, y });
const STEA = [
  { k: 'cen', e: '📣', l: 'întâmplarea', x: 312, y: 200, m: 80 },
  intr('q1', 'Cine?', 312, 55, '#fecdd3'),
  intr('q2', 'Ce?', 505, 120, '#fde68a'),
  intr('q3', 'Unde?', 505, 285, '#bbf7d0'),
  intr('q4', 'Când?', 312, 355, '#bfdbfe'),
  intr('q5', 'Cum?', 119, 285, '#e9d5ff'),
  intr('q6', 'De ce?', 119, 120, '#fed7aa'),
];
const rd = (k, w, y) => ({ k, w, box: true, m: 16, x: 312, y });
const VLAD = [
  { k: 'vt', w: 'Musafirul cu aripa rănită', box: true, bg: '#fde68a', m: 22, x: 312, y: 35 },
  rd('v1', 'Ieri dimineață, înainte de ore, eu și colegii mei', 90),
  rd('v2', 'am găsit în curtea școlii o vrabie cu aripa rănită.', 130),
  rd('v3', 'Pentru că nu putea zbura, am chemat-o pe doamna învățătoare.', 170),
  rd('v4', 'Apoi doamna a pus vrabia cu grijă într-o cutie,', 210),
  rd('v5', 'pe un prosop moale, și a dus-o la medicul veterinar.', 250),
  rd('v6', 'După o săptămână, vrabia a zburat din nou!', 290),
];
const BICI = [
  { k: 'bi', e: '🚲', x: 312, y: 70, m: 80 },
  rd('b1', 'Am căzut cu bicicleta, pentru că o piatră', 170),
  rd('b2', 'mi-a blocat roata. M-am lovit la genunchi,', 210),
  rd('b3', 'iar mama m-a pansat cu grijă.', 250),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Când povestim cuiva ce s-a întâmplat, vrem să înțeleagă totul, chiar dacă n-a fost acolo. Azi învățăm să facem o relatare completă.' },
  { c: 'C', poza: 'gandeste', t: 'Relatare? E tot un fel de povestire?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da. Relatarea povestește o întâmplare adevărată, pe scurt și în ordine. Ca să nu uităm nimic, ne ajutăm de șase întrebări: Cine? Ce? Unde? Când? Cum? De ce?', s: { obiecte: STEA } },
  { c: 'B', poza: 'arata', t: 'Cine ne spune persoanele. Ce ne spune ce s-a petrecut. Unde și Când ne spun locul și timpul. Cum ne spune felul în care s-a petrecut. Iar De ce ne arată motivul.', s: { obiecte: cu(STEA, ['q3', 'q4'], { lumina: true }) } },
  { c: 'B', q: { text: 'La ce întrebare răspunde: în curtea școlii?', rostit: null, var: ['Unde?', 'Când?', 'Cine?'], corect: 'Unde?', bine: 'Bravo! În curtea școlii arată locul.', rau: 'În curtea școlii este un loc, deci răspunde la întrebarea Unde?' }, s: { obiecte: STEA } },
  { c: 'B', q: { text: 'La ce întrebare răspunde: pentru că ploua?', rostit: null, var: ['De ce?', 'Cum?', 'Ce?'], corect: 'De ce?', bine: 'Corect! Pentru că arată motivul.', rau: 'Cuvintele pentru că arată motivul. Răspund la întrebarea De ce?' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ascultă relatarea lui Vlad. Ieri dimineață, înainte de ore, eu și colegii mei am găsit în curtea școlii o vrabie cu aripa rănită.', s: { obiecte: cu(VLAD, ['v1', 'v2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pentru că nu putea zbura, am chemat-o pe doamna învățătoare. Apoi doamna a pus vrabia cu grijă într-o cutie, pe un prosop moale, și a dus-o la medicul veterinar. După o săptămână, vrabia a zburat din nou!', s: { obiecte: cu(VLAD, ['v3', 'v4', 'v5', 'v6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Când s-a petrecut întâmplarea?', rostit: null, var: ['ieri dimineață', 'azi seară', 'în vacanță'], corect: 'ieri dimineață', bine: 'Bravo! Vlad spune chiar de la început: ieri dimineață, înainte de ore.', rau: 'Primul rând ne spune timpul: ieri dimineață, înainte de ore.' }, s: { obiecte: VLAD } },
  { c: 'B', q: { text: 'De ce au chemat-o pe doamna învățătoare?', rostit: null, var: ['vrabia nu putea zbura', 'începea ora', 'ploua tare'], corect: 'vrabia nu putea zbura', bine: 'Corect! Pentru că nu putea zbura: acesta este motivul.', rau: 'Vlad spune: pentru că nu putea zbura, am chemat-o pe doamna învățătoare.' } },
  { c: 'B', poza: 'arata', t: 'Vlad folosește și cuvinte care arată ordinea: apoi, după o săptămână. Ele ne ajută să urmărim întâmplarea pas cu pas. Iar titlul, Musafirul cu aripa rănită, ne spune despre ce e vorba.', s: { obiecte: cu(VLAD, ['v4', 'v6', 'vt'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O relatare bună e adevărată și la obiect. Nu adăugăm lucruri inventate și nici amănunte fără legătură, cum ar fi ce aveam în pachețel în ziua aceea.' },
  { cap: 3, c: 'B', q: { text: 'La ce întrebări nu răspunde această relatare?', rostit: null, var: ['unde și când', 'cine și ce', 'cum și de ce'], corect: 'unde și când', bine: 'Bravo! Știm ce s-a întâmplat și de ce, dar nu știm unde și când.', rau: 'Aflăm cine, ce, cum și de ce: o piatră a blocat roata. Nu aflăm unde și când.' }, s: { obiecte: BICI } },
  { c: 'C', poza: 'bucuros', t: 'Pot s-o completez: Sâmbătă după-amiază, pe aleea din parc, am căzut cu bicicleta, pentru că o piatră mi-a blocat roata.', s: { obiecte: [...BICI, { k: 'b0', w: 'Sâmbătă după-amiază, pe aleea din parc,', box: true, bg: '#bbf7d0', m: 16, x: 312, y: 130, lumina: true }] } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Acum relatarea răspunde la toate cele șase întrebări.' },
  { c: 'B', q: { text: 'Care cuvânt arată ordinea întâmplărilor?', rostit: null, var: ['apoi', 'frumos', 'moale'], corect: 'apoi', bine: 'Corect! Apoi ne spune ce s-a petrecut după.', rau: 'Apoi arată ordinea. Frumos și moale spun cum sunt lucrurile.' } },
  { c: 'B', poza: 'arata', t: 'Când relatezi în fața clasei, vorbește clar, nu prea repede, și privește-ți ascultătorii. La sfârșit, întreabă-i dacă au întrebări.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum facem o relatare.', s: { obiecte: [], card: { titlu: '⭐ Relatarea', randuri: ['Povestim pe scurt o întâmplare adevărată.', 'Răspundem la: Cine? Ce? Unde? Când? Cum? De ce?', 'Folosim cuvinte de ordine: întâi, apoi, la sfârșit.', 'Fără lucruri inventate sau fără legătură.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'O relatare răspunde la șase întrebări: cine, ce, unde, când, cum și de ce.' });
  return [
    e('La ce întrebare răspunde: duminică seara?', null, 'Când?', ['Unde?', 'Cum?']),
    e('La ce întrebare răspunde: bunicul și sora mea?', null, 'Cine?', ['Ce?', 'De ce?']),
    e('La ce întrebare răspunde: cu mare grijă?', null, 'Cum?', ['Unde?', 'Cine?']),
    e('Ce fel de întâmplare povestim într-o relatare?', null, 'una adevărată', ['una inventată', 'un vis']),
    e('Ce cuvinte arată ordinea?', null, 'întâi, apoi, la sfârșit', ['mare, mic, frumos', 'eu, tu, el']),
    e('Ce nu punem într-o relatare?', null, 'amănunte fără legătură', ['locul', 'motivul']),
  ];
}
