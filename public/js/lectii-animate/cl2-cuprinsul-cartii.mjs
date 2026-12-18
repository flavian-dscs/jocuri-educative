// Comunicare în limba română, clasa a II-a: Cuprinsul unei cărți – capitolele și titlurile textelor din ele,
// pagina de început, cum căutăm un text, câte pagini are un text, autorul în cuprins, unde găsim cuprinsul.
// Continuă lecția din clasa I (cl1-cartea-paginile). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-cuprinsul-cartii', titlu: 'Cuprinsul unei cărți', icon: '📚', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-cuprinsul-cartii'] };
export const CAPITOLE = ['Pornim', 'Capitole și titluri', 'Căutăm un text', 'Ce ne mai spune', 'Regula'];

// cuprinsul unei cărți despre anotimpuri: capitolele (galben) și titlurile textelor, cu pagina de început
const capitol = (k, w, y) => ({ k, w, x: 312, y, m: 22, c: '#fde68a' });
const titlu = (k, w, y) => ({ k, w, x: 330, y, m: 20, c: '#e2e8f0' });
const CUPRINS = [
  { k: 'cup', w: 'Cuprins', x: 312, y: 30, m: 30, c: '#fff' },
  capitol('k1', 'TOAMNA', 78),
  titlu('t1', 'Frunza călătoare ............ 4', 112),
  titlu('t2', 'Ariciul harnic ................ 9', 146),
  capitol('k2', 'IARNA', 190),
  titlu('t3', 'Fulgul curios ................ 14', 224),
  titlu('t4', 'Săniuța lui Dan ............. 20', 258),
  capitol('k3', 'PRIMĂVARA', 302),
  titlu('t5', 'Ghiocelul grăbit ............ 26', 336),
];
const CAPITOLELE = ['k1', 'k2', 'k3'];
const TITLURILE = ['t1', 't2', 't3', 't4', 't5'];
const PASII = coloanaCuv([['p1', '1. Caut titlul în cuprins.'], ['p2', '2. Citesc numărul paginii.'], ['p3', '3. Deschid cartea la pagină.']], 130, { m: 26 }, 80);
// cuprinsul unei cărți cu texte de mai mulți autori
const ANTOLOGIE = [
  { k: 'cup', w: 'Cuprins', x: 312, y: 50, m: 30, c: '#fff' },
  { k: 'u1', w: 'Ploaia – Ana Pop ............. 5', box: true, m: 22, x: 312, y: 150 },
  { k: 'u2', w: 'Pisoiul – Radu Mihai ........ 11', box: true, m: 22, x: 312, y: 230 },
  { k: 'u3', w: 'Vântul – Ioana Dima ......... 16', box: true, m: 22, x: 312, y: 310 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. În clasa întâi ai aflat că din cuprins aflăm la ce pagină e un text. Azi îl cercetăm mai de aproape.', s: { obiecte: [{ k: 'carte', e: '📚', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce mai putem afla din cuprins, în afară de pagini?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată cuprinsul unei cărți despre anotimpuri. Unele rânduri sunt scrise altfel: toamna, iarna, primăvara. Acestea sunt capitolele cărții.', s: { obiecte: cu(CUPRINS, CAPITOLELE, { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Sub fiecare capitol sunt titlurile textelor din el. Lângă fiecare titlu e numărul paginii unde începe textul.', s: { obiecte: cu(CUPRINS, TITLURILE, { lumina: true, c: '#fff' }) } },
  { c: 'B', q: { text: 'În ce capitol este textul „Fulgul curios”?', rostit: 'În ce capitol este textul Fulgul curios?', var: ['iarna', 'toamna', 'primăvara'], corect: 'iarna', bine: 'Bravo! Fulgul curios este sub capitolul iarna.', rau: 'Caută titlul în cuprins și uită-te ce capitol scrie deasupra lui: iarna.' }, s: { obiecte: cu(CUPRINS, 't3', { lumina: true, c: '#fff' }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cum găsim repede un text? Mai întâi căutăm titlul în cuprins. Apoi citim numărul paginii. La sfârșit deschidem cartea la acea pagină.', s: { obiecte: PASII } },
  { c: 'B', q: { text: 'La ce pagină începe „Ariciul harnic”?', rostit: 'La ce pagină începe textul Ariciul harnic?', var: ['9', '4', '14'], corect: '9', bine: 'Corect! Ariciul harnic începe la pagina nouă.', rau: 'Lângă titlul Ariciul harnic scrie nouă.' }, s: { obiecte: cu(CUPRINS, 't2', { lumina: true, c: '#fff' }) } },
  { c: 'C', poza: 'bucuros', t: 'Iar Săniuța lui Dan începe la pagina douăzeci!' },
  { c: 'B', poza: 'arata', t: 'Cuprinsul ne arată și câte pagini are un text. Frunza călătoare începe la pagina patru. Textul următor începe la pagina nouă. Deci Frunza călătoare ține de la pagina patru până la pagina opt.', s: { obiecte: [...cu(CUPRINS.slice(0, 4), ['t1', 't2'], { lumina: true, c: '#fff' }), { k: 'pg', w: 'paginile: 4, 5, 6, 7, 8', box: true, bg: '#fde68a', m: 26, x: 312, y: 250 }] } },
  { c: 'B', q: { text: 'Câte pagini are „Frunza călătoare”?', rostit: 'Frunza călătoare ține de la pagina patru până la pagina opt. Câte pagini are?', var: ['cinci', 'patru', 'nouă'], corect: 'cinci', bine: 'Bravo! Paginile patru, cinci, șase, șapte și opt: cinci pagini.', rau: 'Numără paginile: patru, cinci, șase, șapte, opt. Sunt cinci.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Din cuprins aflăm și despre ce este cartea. Ne uităm la capitole și ghicim: aici sunt texte despre anotimpuri.', s: { obiecte: cu(CUPRINS, CAPITOLELE, { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Unele cărți au texte scrise de mai mulți autori. Atunci cuprinsul arată, lângă titlu, și numele autorului.', s: { obiecte: ANTOLOGIE } },
  { c: 'B', q: { text: 'Cine a scris textul „Pisoiul”?', rostit: 'Cine a scris textul Pisoiul?', var: ['Radu Mihai', 'Ana Pop', 'Ioana Dima'], corect: 'Radu Mihai', bine: 'Corect! Lângă titlul Pisoiul scrie Radu Mihai.', rau: 'Uită-te pe rândul cu Pisoiul: după titlu scrie numele autorului, Radu Mihai.' }, s: { obiecte: cu(ANTOLOGIE, 'u2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cuprinsul îl găsim la începutul cărții, după primele pagini, sau la sfârșitul ei. Dacă nu e la început, caută-l la sfârșit!', s: { obiecte: [{ k: 'carte', e: '📖', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Cuprinsul e ca o hartă a cărții.' },
  { c: 'B', q: { text: 'Unde căutăm cuprinsul?', rostit: null, var: ['la început sau sfârșit', 'doar la mijloc', 'pe copertă'], corect: 'la început sau sfârșit', bine: 'Bravo! Cuprinsul e la începutul sau la sfârșitul cărții.', rau: 'Cuprinsul îl găsim la începutul cărții sau la sfârșitul ei.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: cuprinsul ne arată capitolele, titlurile textelor și pagina la care începe fiecare.', s: { obiecte: [], card: { titlu: '⭐ Cuprinsul', randuri: ['Îl găsim la începutul sau la sfârșitul cărții.', 'Capitole → titluri → pagina de început.', 'Caut titlul, citesc pagina, deschid cartea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gândește-te la cuprinsul cărții despre anotimpuri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce arată numărul de lângă un titlu din cuprins?', null, 'pagina de început', ['câte rânduri are', 'anul cărții']),
    e('Ce faci după ce găsești titlul în cuprins?', null, 'citesc numărul paginii', ['închid cartea', 'citesc coperta']),
    e('Un text începe la pagina 12, iar următorul la pagina 15. Câte pagini are primul text?', 'Un text începe la pagina douăsprezece, iar următorul la pagina cincisprezece. Câte pagini are primul text?', 'trei', ['patru', 'două'], 'Numără: douăsprezece, treisprezece, paisprezece.'),
    e('În cuprins, TOAMNA și IARNA sunt scrise altfel decât titlurile. Ce sunt ele?', 'În cuprins, toamna și iarna sunt scrise altfel decât titlurile. Ce sunt ele?', 'capitole', ['autori', 'pagini']),
    e('În cuprins scrie: „Vântul – Ioana Dima ...... 16”. Cine este Ioana Dima?', 'În cuprins scrie: Vântul, Ioana Dima, pagina șaisprezece. Cine este Ioana Dima?', 'autoarea textului', ['titlul textului', 'un capitol']),
    e('Cauți un text în cuprins, dar cuprinsul nu e la începutul cărții. Unde îl cauți?', null, 'la sfârșitul cărții', ['pe copertă', 'în ilustrații']),
  ];
}
