// Educație nutrițională (opțional), clasa I: De unde vin fructele și legumele? Produse locale, de sezon și exotice. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-nutritie-local-sezon', titlu: 'De unde vin fructele și legumele? Produse locale, de sezon și exotice', icon: '🗺️', clasa: 1, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-nutritionala-local-de-sezon-exotic'] };
export const CAPITOLE = ['Pornim', 'Local și de sezon', 'Harta României', 'Fructe exotice', 'Regula'];

const HARTA = [
  { k: 'titlu', box: true, w: '🇷🇴 România', bg: '#fffde7', c: '#333', x: 110, y: 40, m: 26 },
  { k: 'struguri', e: '🍇', l: 'struguri: pe dealuri', x: 440, y: 90, m: 60 },
  { k: 'cartofi', e: '🥔', l: 'cartofi: Brașov, Covasna', x: 330, y: 145, m: 60 },
  { k: 'rosii', e: '🍅', l: 'roșii: Matca', x: 520, y: 200, m: 60 },
  { k: 'mere', e: '🍎', l: 'mere: Voinești', x: 290, y: 255, m: 60 },
  { k: 'pepeni', e: '🍉', l: 'pepeni: Dăbuleni', x: 170, y: 310, m: 60 },
];
const ANOTIMPURI = rand([['prim', '🌷', 'primăvara: ridichi, salată'], ['vara', '☀️', 'vara: cireșe, pepeni'], ['toamna', '🍂', 'toamna: mere, struguri'], ['iarna', '❄️', 'iarna: varză, mere păstrate']], 160, { m: 60 });
const EXOTICE = rand([['banana', '🍌', 'banană'], ['kiwi', '🥝', 'kiwi']], 150, { m: 110 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi pornim într-o călătorie: aflăm de unde vin fructele și legumele pe care le mâncăm.', s: { obiecte: rand([['camp', '🌾', 'câmp'], ['camion', '🚚', 'drum'], ['piata', '🧺', 'piață']], 160, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că vin din magazin!' },
  { c: 'B', poza: 'bucuros', t: 'La magazin le cumpărăm. Dar ele cresc pe un câmp, într-o grădină sau într-o livadă, uneori foarte departe.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un produs local crește aproape de noi, în țara noastră. Un produs de sezon se coace chiar acum, în anotimpul în care suntem.', s: { obiecte: rand([['local', '🏡', 'local: aproape'], ['sezon', '📅', 'de sezon: acum']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare anotimp are fructele și legumele lui. Primăvara avem ridichi și salată, vara cireșe și pepeni, toamna mere și struguri, iarna varză și mere păstrate.', s: { obiecte: ANOTIMPURI } },
  { c: 'B', poza: 'arata', t: 'Produsele locale și de sezon fac un drum scurt până la noi. Sunt proaspete și gustoase. Așa îi ajutăm și pe fermierii de lângă noi.', s: { obiecte: [{ k: 'fermier', e: '🧑‍🌾', x: 200, y: 160, m: 110 }, { k: 'cos', e: '🧺', x: 424, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Ce înseamnă un fruct de sezon?', var: ['se coace chiar în anotimpul acesta', 'e făcut din plastic', 'vine numai iarna'], corect: 'se coace chiar în anotimpul acesta', bine: 'Bravo! Fructele de sezon sunt coapte acum, în anotimpul nostru.', rau: 'Un fruct de sezon este unul care se coace chiar acum, în anotimpul în care suntem.' }, s: { obiecte: ANOTIMPURI } },
  { c: 'B', q: { text: 'În ce anotimp se coc cireșele?', var: ['vara', 'iarna', 'toamna târziu'], corect: 'vara', bine: 'Corect! Cireșele se coc la începutul verii.', rau: 'Cireșele se coc vara, la început de vară.' }, s: { obiecte: cu(ANOTIMPURI, 'vara', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să privim harta alimentară a României! Multe zone sunt cunoscute pentru ceva gustos.', s: { obiecte: HARTA } },
  { c: 'B', poza: 'arata', t: 'În sud, la Dăbuleni, cresc pepeni dulci. La Voinești sunt livezi mari de meri. În zona Brașovului și a Covasnei cresc mulți cartofi.', s: { obiecte: cu(HARTA, ['pepeni', 'mere', 'cartofi'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La Matca se cultivă roșii. Iar pe dealurile însorite, în podgorii, cresc struguri.', s: { obiecte: cu(HARTA, ['rosii', 'struguri'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pentru ce este cunoscut Dăbuleni?', var: ['pentru pepeni', 'pentru banane', 'pentru portocale'], corect: 'pentru pepeni', bine: 'Perfect! Pepenii de Dăbuleni sunt cunoscuți în toată țara.', rau: 'Dăbuleni, din sudul țării, e cunoscut pentru pepeni.' }, s: { obiecte: HARTA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Unele fructe cresc mai ales în țări calde, departe de noi. Ele se numesc fructe exotice. Așa sunt bananele și kiwi.', s: { obiecte: EXOTICE } },
  { c: 'B', poza: 'arata', t: 'Bananele cresc în țări calde, departe de noi. Ele vin cu vaporul, apoi cu camionul, un drum foarte lung.', s: { obiecte: [...cu(EXOTICE, 'banana', { lumina: true }), { k: 'vapor', e: '🚢', x: 200, y: 290, m: 70 }, { k: 'camion', e: '🚚', x: 424, y: 290, m: 70 }] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci nu mai am voie să mănânc banane?' },
  { c: 'B', poza: 'bucuros', t: 'Ba da, sigur că ai voie! Fructele exotice sunt bune și ele. Doar că e bine să alegem des și fructe de la noi, de sezon.', s: { obiecte: [...EXOTICE, { k: 'mar', e: '🍎', x: 312, y: 280, m: 80 }] } },
  { c: 'B', q: { text: 'Care fruct este exotic?', var: ['kiwi', 'mărul', 'pruna'], corect: 'kiwi', bine: 'Bravo! Kiwi vine de obicei din țări mai calde.', rau: 'Mărul și pruna cresc la noi. Kiwi este un fruct exotic.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: data viitoare când mergi la piață sau la magazin cu un adult, caută un fruct românesc, de sezon, și un fruct exotic.', s: { obiecte: [{ k: 'cos', e: '🧺', x: 200, y: 160, m: 110 }, { k: 'lupa', e: '🔍', x: 424, y: 160, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu o să caut mere românești și o banană!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte de unde vin fructele și legumele!', s: { obiecte: [], card: { titlu: '⭐ De unde vin?', randuri: ['🏡 Local – crește aproape, în țara noastră', '📅 De sezon – se coace acum', '🍌 Exotic – vine din țări calde', '🧺 Alegem des produse locale, de sezon'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Local înseamnă de aproape. De sezon înseamnă copt acum. Exotic înseamnă venit din țări calde.' });
  return [
    e('🍌 Banana este un fruct...', 'exotic', ['de la noi din grădină', 'de iarnă, din România']),
    e('🏡 Un produs local crește...', 'aproape de noi', ['pe Lună', 'doar în altă țară']),
    e('🍉 Dăbuleni este cunoscut pentru...', 'pepeni', ['kiwi', 'banane']),
    e('🍎 La Voinești sunt livezi de...', 'meri', ['bananieri', 'palmieri']),
    e('🥔 În zona Brașovului cresc mulți...', 'cartofi', ['ananași', 'kiwi']),
    e('🍂 Toamna se coc...', 'merele și strugurii', ['cireșele', 'căpșunile']),
    e('🚢 Fructele exotice fac un drum...', 'foarte lung', ['foarte scurt', 'de un minut']),
    e('De ce alegem des fructe de sezon?', 'sunt proaspete și gustoase', ['sunt din plastic', 'sunt mereu albastre']),
    e('🥝 Kiwi vine de obicei...', 'din țări mai calde', ['din frigider', 'de pe munte, de la noi']),
  ];
}
