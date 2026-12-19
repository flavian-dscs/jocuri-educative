// Comunicare în limba română, clasa a II-a (varianta Completă): cuprinsul unei cărți – definiția (lista capitolelor și
// a textelor, cu pagina de început), capitolele grupează texte asemănătoare, paginile cresc de sus în jos, pagina la
// care începe un capitol; câte pagini are un text (scădem din pagina textului următor, verificăm prin numărare);
// drumul invers: de la o pagină la textul în care suntem; capcane: numărul arată începutul, nu lungimea; ultimul
// text; titlul cărții și titlul unui text; aplicăm pe cuprinsul unui manual (unități) și ne facem un plan de citit.
// Cartea și textele sunt inventate. Continuă cl2-cuprinsul-cartii. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-cuprinsul-cartii-complet', baza: 'cl2-cuprinsul-cartii', titlu: 'Cuprinsul unei cărți', icon: '📚', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-cuprinsul-cartii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a';
// cuprinsul cărții „Cartea animalelor”: capitolele (galben) și titlurile textelor, cu pagina de început
const capitol = (k, w, y) => ({ k, w, x: 312, y, m: 20, c: GALBEN });
const titlu = (k, w, y) => ({ k, w, x: 330, y, m: 19, c: '#e2e8f0' });
const CUPRINS = [
  { k: 'cup', w: 'Cuprins', x: 312, y: 24, m: 26, c: '#fff' },
  capitol('k1', 'ANIMALE DIN PĂDURE', 58),
  titlu('t1', 'Vulpița isteață ............... 3', 90),
  titlu('t2', 'Ursul somnoros ................ 8', 122),
  titlu('t3', 'Veverița și ghinda ........... 12', 154),
  capitol('k2', 'ANIMALE DIN CURTE', 192),
  titlu('t4', 'Cocoșul cântăreț ............. 17', 224),
  titlu('t5', 'Rățușca grăbită .............. 21', 256),
  capitol('k3', 'ANIMALE DIN APĂ', 294),
  titlu('t6', 'Delfinul jucăuș .............. 26', 326),
  titlu('t7', 'Broscuța din lac .............. 30', 358),
];
const lumina = (chei) => CUPRINS.map((o) => ([].concat(chei).includes(o.k) ? { ...o, lumina: true, c: '#fff' } : o));
const CAPITOLELE = ['k1', 'k2', 'k3'];
// doar două rânduri din cuprins, ca să socotim pe tablă
const doua = (a, b) => CUPRINS.filter((o) => o.k === a || o.k === b).map(({ c, ...o }, i) => ({ ...o, box: true, bg: GALBEN, m: 22, x: 312, y: 70 + i * 70 }));
const MANUAL = [
  { k: 'cup', w: 'Cuprins', x: 312, y: 30, m: 26, c: '#fff' },
  capitol('u3', 'UNITATEA 3 · IARNA', 80),
  titlu('m1', 'Fulgii jucăuși ................ 46', 118),
  titlu('m2', 'Omul de zăpadă .............. 49', 156),
  capitol('u4', 'UNITATEA 4 · PRIMĂVARA', 200),
  titlu('m3', 'Mărțișorul ..................... 56', 238),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja că din cuprins aflăm la ce pagină începe un text. Azi devenim detectivi de cuprins și aflăm tot ce ne poate spune el despre o carte.', s: { obiecte: [{ k: 'carte', e: '📚🔍', x: 312, y: 170, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Detectivi? Și ce indicii căutăm?' },
  { c: 'B', poza: 'arata', t: 'Indiciile sunt capitolele, titlurile și numerele paginilor. Uite cuprinsul unei cărți inventate de mine: Cartea animalelor.', s: { obiecte: CUPRINS } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, definiția. Cuprinsul este lista capitolelor și a textelor dintr-o carte, cu pagina la care începe fiecare. Rândurile scrise cu litere mari sunt capitolele.', s: { obiecte: lumina(CAPITOLELE) } },
  { c: 'B', poza: 'arata', t: 'Capitolul adună textele care se aseamănă. Aici, animalele sunt grupate după locul unde trăiesc: în pădure, în curte și în apă.' },
  { c: 'B', q: { text: 'În ce capitol căutăm o poveste despre un cocoș?', rostit: null, var: ['animale din curte', 'animale din pădure', 'animale din apă'], corect: 'animale din curte', bine: 'Bravo! Cocoșul trăiește în curte. Chiar acolo găsim textul Cocoșul cântăreț.', rau: 'Cocoșul trăiește în curte, deci căutăm în capitolul animale din curte. Acolo e Cocoșul cântăreț.' }, s: { obiecte: CUPRINS } },
  { c: 'B', poza: 'arata', t: 'Privește numerele paginilor: trei, opt, doisprezece, șaptesprezece. Ele cresc mereu, de sus în jos. Textele stau în cuprins în ordinea în care apar în carte.', s: { obiecte: lumina(['t1', 't2', 't3', 't4']) } },
  { c: 'B', poza: 'arata', t: 'Un capitol începe la pagina primului său text. Capitolul animale din curte începe cu Cocoșul cântăreț, deci la pagina șaptesprezece.', s: { obiecte: lumina(['k2', 't4']) } },
  { c: 'B', q: { text: 'La ce pagină începe capitolul animale din apă?', rostit: null, var: ['26', '21', '30'], corect: '26', bine: 'Corect! Primul text din capitol, Delfinul jucăuș, începe la pagina douăzeci și șase.', rau: 'Ne uităm la primul text de sub capitol: Delfinul jucăuș, la pagina douăzeci și șase.' }, s: { obiecte: lumina('k3') } },
  { c: 'B', poza: 'arata', t: 'Cuprinsul ne ajută să aflăm și câte pagini are un text. Vulpița isteață începe la pagina trei, iar textul următor, la pagina opt. Facem o scădere: opt minus trei fac cinci pagini.', s: { obiecte: doua('t1', 't2'), creta: ['8 − 3 = 5', 'paginile 3, 4, 5, 6, 7'], cretaY: 250 } },
  { c: 'C', poza: 'gandeste', t: 'Pot să verific prin numărare? Trei, patru, cinci, șase, șapte. Da, sunt cinci pagini!' },
  { c: 'B', q: { text: 'Ursul somnoros începe la pagina 8, iar următorul text la pagina 12. Câte pagini are?', rostit: 'Ursul somnoros începe la pagina opt, iar următorul text, la pagina doisprezece. Câte pagini are?', var: ['patru', 'cinci', 'trei'], corect: 'patru', bine: 'Bravo! Doisprezece minus opt fac patru: paginile opt, nouă, zece și unsprezece.', rau: 'Scădem: doisprezece minus opt fac patru. Numărăm și verificăm: opt, nouă, zece, unsprezece.' }, s: { obiecte: doua('t2', 't3'), creta: ['12 − 8 = ?'], cretaY: 250 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm invers: avem o pagină și căutăm textul. Ai deschis cartea la pagina douăzeci și doi. Ce text citești?', s: { obiecte: CUPRINS, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Caut numărul douăzeci și doi... Dar nu apare în cuprins!' },
  { c: 'B', poza: 'arata', t: 'Nu apare, pentru că în cuprins scrie doar pagina de început. Rățușca grăbită începe la pagina douăzeci și unu, iar textul următor, la douăzeci și șase. Pagina douăzeci și doi e între ele, deci citești Rățușca grăbită.', s: { obiecte: lumina(['t5', 't6']) } },
  { c: 'B', q: { text: 'Ai deschis cartea la pagina 10. Ce text citești?', rostit: 'Ai deschis cartea la pagina zece. Ce text citești?', var: ['Ursul somnoros', 'Vulpița isteață', 'Veverița și ghinda'], corect: 'Ursul somnoros', bine: 'Corect! Ursul somnoros începe la pagina opt, iar textul următor abia la doisprezece. Zece e între ele.', rau: 'Zece este între opt și doisprezece. La pagina opt începe Ursul somnoros, deci pagina zece e tot din el.' }, s: { obiecte: CUPRINS } },
  { c: 'B', q: { text: 'Ce capitol are cele mai multe texte?', rostit: null, var: ['animale din pădure', 'animale din curte', 'animale din apă'], corect: 'animale din pădure', bine: 'Bravo! Sub animale din pădure sunt trei texte. Celelalte capitole au câte două.', rau: 'Numără titlurile de sub fiecare capitol. Animale din pădure are trei, celelalte au câte două.' }, s: { obiecte: lumina(['t1', 't2', 't3']) } },
  { c: 'C', poza: 'bucuros', t: 'Am mai socotit ceva! Vulpița isteață, Veverița și ghinda și Rățușca grăbită au câte cinci pagini.', s: { obiecte: lumina(['t1', 't3', 't5']) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: numărul din cuprins nu arată câte pagini are textul, ci unde începe. Delfinul jucăuș nu are douăzeci și șase de pagini. El începe la pagina douăzeci și șase.', s: { obiecte: lumina('t6') } },
  { c: 'B', q: { text: 'Lângă titlul Cocoșul cântăreț scrie 17. Ce înseamnă acest număr?', rostit: 'Lângă titlul Cocoșul cântăreț scrie șaptesprezece. Ce înseamnă acest număr?', var: ['pagina de început', 'numărul de pagini', 'al câtelea text e'], corect: 'pagina de început', bine: 'Corect! Cocoșul cântăreț începe la pagina șaptesprezece. Câte pagini are aflăm prin scădere.', rau: 'Numărul din cuprins arată mereu pagina la care începe textul, nu câte pagini are.' }, s: { obiecte: lumina('t4') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ultimul text. Broscuța din lac începe la pagina treizeci, dar după ea nu mai urmează niciun titlu. Din cuprins nu putem afla câte pagini are. Ne uităm în carte, unde se termină.', s: { obiecte: lumina('t7') } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: titlul cărții și titlul unui text. Cartea animalelor este titlul cărții, scris pe copertă. Vulpița isteață este titlul unui text din carte.', s: { obiecte: [{ k: 'carte', e: '📘', x: 170, y: 150, m: 120 }, { k: 'tc', w: 'Cartea animalelor', box: true, bg: GALBEN, m: 24, x: 170, y: 290, l: 'titlul cărții' }, { k: 't1', w: 'Vulpița isteață', box: true, m: 24, x: 454, y: 290, l: 'titlul unui text' }, { k: 'vul', e: '🦊', x: 454, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Care este titlul cărții noastre?', rostit: null, var: ['Cartea animalelor', 'Vulpița isteață', 'Animale din pădure'], corect: 'Cartea animalelor', bine: 'Bravo! Animale din pădure este un capitol, iar Vulpița isteață este un text.', rau: 'Titlul cărții e scris pe copertă: Cartea animalelor. Animale din pădure este un capitol.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Și manualul tău are cuprins! În manual, capitolele se numesc de obicei unități. Vrei să citești poezia Fulgii jucăuși? Cauți întâi unitatea despre iarnă, apoi titlul.', s: { obiecte: MANUAL } },
  { c: 'B', q: { text: 'La ce pagină deschizi manualul ca să citești poezia Fulgii jucăuși?', rostit: null, var: ['46', '49', '56'], corect: '46', bine: 'Corect! Fulgii jucăuși începe la pagina patruzeci și șase.', rau: 'Lângă titlul Fulgii jucăuși scrie patruzeci și șase. Acolo deschizi manualul.' }, s: { obiecte: MANUAL.map((o) => (o.k === 'm1' ? { ...o, lumina: true, c: '#fff' } : o)) } },
  { c: 'C', poza: 'bucuros', t: 'Fulgii jucăuși începe la patruzeci și șase, iar textul următor, la patruzeci și nouă. Deci poezia are trei pagini!', s: { obiecte: MANUAL.map((o) => (['m1', 'm2'].includes(o.k) ? { ...o, lumina: true, c: '#fff' } : o)), creta: ['49 − 46 = 3'], cretaY: 330 } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Acum ai un plan: știi unde începi și cât ai de citit. Cuprinsul este harta cărții: ne arată drumul spre fiecare text.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ne spune cuprinsul.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Cuprinsul cărții', randuri: ['Cuprinsul este lista capitolelor și a textelor, cu pagina de început.', 'Capitolele adună texte asemănătoare; paginile cresc de sus în jos.', 'Câte pagini are un text: scădem pagina lui din pagina textului următor.', 'Numărul din cuprins arată unde începe textul, nu câte pagini are.', 'Titlul cărții e pe copertă; în cuprins sunt titlurile textelor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Uită-te atent la capitole, titluri și numerele paginilor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Unde găsim cuprinsul unei cărți?', null, 'la început sau sfârșit', ['doar pe copertă', 'la mijlocul cărții'], 'Cuprinsul e în primele sau în ultimele pagini ale cărții.'),
    b('Cum se numesc grupele de texte din cuprins?', null, 'capitole', ['pagini', 'coperte'], 'Ele sunt scrise de obicei cu litere mari, deasupra titlurilor.'),
    b('Cum sunt numerele paginilor în cuprins, de sus în jos?', null, 'tot mai mari', ['tot mai mici', 'amestecate'], 'Textele apar în cuprins în ordinea din carte.'),
    // mediu
    e('Un text începe la pagina 14, iar următorul la pagina 19. Câte pagini are primul text?', 'Un text începe la pagina paisprezece, iar următorul la pagina nouăsprezece. Câte pagini are primul text?', 'cinci', ['patru', 'șase'], 'Scade pagina de început din pagina textului următor.'),
    e('Melcul începe la pagina 5, iar Fluturele la pagina 11. Ce text citești la pagina 8?', 'Textul Melcul începe la pagina cinci, iar textul Fluturele la pagina unsprezece. Ce text citești la pagina opt?', 'Melcul', ['Fluturele', 'niciunul'], 'Caută între ce pagini de început se află pagina ta.'),
    e('Lângă un titlu din cuprins scrie 30. Ce înseamnă?', 'Lângă un titlu din cuprins scrie treizeci. Ce înseamnă?', 'pagina de început', ['are treizeci de pagini', 'e al treizecilea text'], 'Numărul din cuprins arată unde începe textul.'),
    // de gândire
    e('Pe copertă scrie Povești de seară, iar în cuprins scrie Luna somnoroasă. Care e titlul cărții?', null, 'Povești de seară', ['Luna somnoroasă'], 'Titlul cărții e scris pe copertă.'),
    e('Ultimul text din cuprins începe la pagina 40. Câte pagini are?', 'Ultimul text din cuprins începe la pagina patruzeci. Câte pagini are?', 'nu știm din cuprins', ['o pagină', 'patruzeci'], 'După ultimul text nu mai urmează alt titlu, așa că ne uităm în carte.'),
  ];
}
