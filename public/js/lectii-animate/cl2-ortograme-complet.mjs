// Comunicare în limba română, clasa a II-a (varianta Completă): scrierea corectă a ortogramelor sa / s-a, sau / s-au –
// sa (a lui, a ei; proba cu mea, ta), s-a (se și a, unite prin cratimă; proba cu se: s-a ascuns, se ascunde; proba
// cu s-au), sau (ori), s-au (se și au, pentru mai mulți; proba cu s-a); capcane: s-au pus la unul singur, cratima
// pusă la sau, unde stau în propoziție (sa după un nume, s-a înaintea unei acțiuni); aplicăm: corectăm o compunere.
// Texte originale. Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-ortograme-complet', baza: 'cl2-ortograme', titlu: 'Sa sau s-a? Sau sau s-au?', icon: '✍️', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-sa-s-a-sau-s-au'] };
export const CAPITOLE = ['Pornim', 'sa și s-a', 'sau și s-au', 'Capcane', 'Aplicăm', 'Regula'];

const ALBASTRU = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca';
const doua = (a, b, ca, cb) => [
  { k: 'a', w: a, box: true, bg: ca, m: 50, x: 180, y: 70 },
  { k: 'b', w: b, box: true, bg: cb, m: 50, x: 444, y: 70 },
];
const SA = doua('sa', 's-a', ALBASTRU, GALBEN);
const SAU = doua('sau', 's-au', VERDE, ROSU);
const prop = (k, w, y = 230, alt = {}) => ({ k, w, box: true, m: 26, x: 312, y, ...alt });
// cuvintele unei propoziții pe cartonașe, unele colorate
const cuvinte = (p, lista, y = 230, m = 28) => {
  const l = lista.map(([w]) => w.length * m * 0.6 + 26), tot = l.reduce((a, b) => a + b, 0) + 12 * (lista.length - 1);
  let x = 312 - tot / 2;
  return lista.map(([w, bg], i) => { const o = { k: `${p}${i}`, w, box: true, m, bg: bg || '#ffffff', x: Math.round(x + l[i] / 2), y }; x += l[i] + 12; return o; });
};
// compunerea cu greșeli și varianta corectată
const rand = (k, w, y, alt = {}) => ({ k, w, m: 19, c: '#fff', x: 312, y, ...alt });
const COMPUNERE = [
  { k: 'tt', w: 'La parc', m: 26, c: GALBEN, x: 312, y: 40 },
  rand('j0', 'Sâmbătă, Matei sa dus în parc cu sora s-a.', 110),
  rand('j1', 'Copiii s-au dat pe tobogan sau în leagăn.', 175),
  rand('j2', 'Apoi, câinii sau jucat cu o minge.', 240),
  rand('j3', 'Seara, Matei s-a întors acasă, obosit.', 305),
];
const CORECT = { c: '#86efac' };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi îi cunoaștem mai bine pe frații care se aud la fel: sa și s-a, sau și s-au. Învățăm și trucuri, ca să nu-i mai încurcăm niciodată.' },
  { c: 'C', poza: 'gandeste', t: 'Mereu mă încurc! Se aud la fel. De unde știu pe care îl scriu?', s: { obiecte: [...SA, ...doua('sau', 's-au', VERDE, ROSU).map((o) => ({ ...o, k: `${o.k}2`, y: 170 }))] } },
  { c: 'B', poza: 'arata', t: 'Ascultă: Ana s-a uitat la sora sa. Se aud la fel, dar unul se scrie legat, iar celălalt are cratimă, adică liniuța de unire. Azi aflăm de ce.', s: { obiecte: [...SA, ...cuvinte('p', [['Ana'], ['s-a', GALBEN], ['uitat'], ['la'], ['sora'], ['sa.', ALBASTRU]], 240, 26)] } },

  // sa și s-a
  { cap: 1, c: 'B', poza: 'arata', t: 'Sa, scris legat, arată al cui este ceva: a lui sau a ei. Mihai se joacă cu mingea sa. Adică cu mingea lui.', s: { obiecte: [...SA, { k: 'e1', e: '⚽', x: 312, y: 170, m: 70 }, prop('p1', 'Mihai se joacă cu mingea sa.', 280, { bg: ALBASTRU })] } },
  { c: 'B', poza: 'arata', t: 'Trucul pentru sa: îl putem înlocui cu mea sau ta. Mingea sa, mingea mea, mingea ta. Dacă se potrivește, scriem sa legat.', s: { obiecte: [...SA, { k: 'e1', w: 'mingea sa', box: true, bg: ALBASTRU, m: 28, x: 312, y: 170 }, { k: 'e2', w: 'mingea mea', box: true, bg: VERDE, m: 28, x: 180, y: 280 }, { k: 'e3', w: 'mingea ta', box: true, bg: VERDE, m: 28, x: 444, y: 280 }] } },
  { c: 'B', poza: 'arata', t: 'S-a, cu cratimă, este făcut din două cuvinte mici, se și a, lipite între ele. Cratima arată că le-am unit. Pisica s-a ascuns.', s: { obiecte: [...SA, { k: 'e1', w: 'se', box: true, bg: GALBEN, m: 34, x: 160, y: 180 }, { k: 'e2', w: '+', m: 34, c: '#fff', x: 230, y: 180 }, { k: 'e3', w: 'a', box: true, bg: GALBEN, m: 34, x: 290, y: 180 }, { k: 'e4', w: '→', m: 34, c: '#fff', x: 360, y: 180 }, { k: 'e5', w: 's-a', box: true, bg: GALBEN, m: 34, x: 440, y: 180 }, prop('p1', 'Pisica s-a ascuns.', 290, { bg: GALBEN })] } },
  { c: 'B', poza: 'arata', t: 'Primul truc pentru s-a: spunem ce se întâmplă acum. Pisica s-a ascuns. Acum: pisica se ascunde. Dacă apare cuvântul se, scriem s-a, cu cratimă.', s: { obiecte: [...SA, { k: 'e1', e: '🐈', x: 312, y: 160, m: 70 }, prop('p1', 'Pisica s-a ascuns.', 250, { bg: GALBEN }), prop('p2', 'Acum: pisica se ascunde.', 320, { bg: VERDE })] } },
  { c: 'B', poza: 'arata', t: 'Al doilea truc: ne gândim la mai mulți. Pisica s-a ascuns. Pisicile s-au ascuns. Dacă putem pune s-au, scriem s-a, cu cratimă.', s: { obiecte: [...SA, { k: 'e1', e: '🐈🐈', x: 312, y: 160, m: 60 }, prop('p1', 'Pisica s-a ascuns.', 250, { bg: GALBEN }), prop('p2', 'Pisicile s-au ascuns.', 320, { bg: VERDE })] } },
  { c: 'B', q: { text: 'Bunicul … așezat pe bancă.', rostit: 'Bunicul, ceva, așezat pe bancă. Scriem cu cratimă sau legat?', var: ['s-a', 'sa'], corect: 's-a', bine: 'Bravo! Bunicul s-a așezat, adică acum bunicul se așază. Scriem cu cratimă.', rau: 'Putem spune: bunicul se așază, sau bunicii s-au așezat. Deci scriem s-a, cu cratimă.' }, s: { obiecte: [...SA, { k: 'e1', e: '👴', x: 312, y: 160, m: 70 }, prop('p1', 'Bunicul … așezat pe bancă.', 280)] } },
  { c: 'B', q: { text: 'Ioana își caută păpușa … .', rostit: 'Ioana își caută păpușa, ceva. Scriem cu cratimă sau legat?', var: ['sa', 's-a'], corect: 'sa', bine: 'Corect! Păpușa sa înseamnă păpușa ei. Merge și păpușa mea, deci scriem legat.', rau: 'Păpușa sa înseamnă păpușa ei. Putem spune păpușa mea, deci scriem sa, legat.' }, s: { obiecte: [...SA, { k: 'e1', e: '🪆', x: 312, y: 160, m: 70 }, prop('p1', 'Ioana își caută păpușa … .', 280)] } },

  // sau și s-au
  { cap: 2, c: 'B', poza: 'arata', t: 'A doua pereche de frați. Sau, scris legat, leagă două posibilități și înseamnă ori. Vrei suc sau apă? Adică: vrei suc ori apă?', s: { obiecte: [...SAU, { k: 'e1', e: '🧃', x: 230, y: 165, m: 60 }, { k: 'e2', e: '💧', x: 394, y: 165, m: 60 }, prop('p1', 'Vrei suc sau apă?', 260, { bg: VERDE }), prop('p2', 'Vrei suc ori apă?', 330)] } },
  { c: 'B', poza: 'arata', t: 'S-au, cu cratimă, este tot din două cuvinte, se și au. Îl folosim când e vorba de mai mulți: copiii s-au jucat. Trucul este să ne gândim la unul singur: copilul s-a jucat.', s: { obiecte: [...SAU, { k: 'e1', e: '👧👦', x: 312, y: 160, m: 60 }, prop('p1', 'Copiii s-au jucat.', 250, { bg: ROSU }), prop('p2', 'Copilul s-a jucat.', 320, { bg: GALBEN })] } },
  { c: 'B', q: { text: 'Mâine plouă … ninge?', rostit: 'Mâine plouă, ceva, ninge? Scriem cu cratimă sau legat?', var: ['sau', 's-au'], corect: 'sau', bine: 'Perfect! Mâine plouă ori ninge? Înseamnă ori, deci scriem legat.', rau: 'Putem spune: plouă ori ninge? Aici înseamnă ori, deci scriem sau, legat.' }, s: { obiecte: [...SAU, { k: 'e1', e: '🌧️', x: 230, y: 165, m: 60 }, { k: 'e2', e: '🌨️', x: 394, y: 165, m: 60 }, prop('p1', 'Mâine plouă … ninge?', 280)] } },
  { c: 'B', q: { text: 'Frunzele … îngălbenit.', rostit: 'Frunzele, ceva, îngălbenit. Scriem cu cratimă sau legat?', var: ['s-au', 'sau'], corect: 's-au', bine: 'Bravo! Frunzele s-au îngălbenit. Pentru una singură: frunza s-a îngălbenit.', rau: 'Putem spune: frunza s-a îngălbenit. Deci, pentru mai multe, scriem s-au, cu cratimă.' }, s: { obiecte: [...SAU, { k: 'e1', e: '🍂', x: 312, y: 165, m: 70 }, prop('p1', 'Frunzele … îngălbenit.', 280)] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Atunci pot scrie: Băieții s-au certat sau s-au jucat?' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! În propoziția ta sunt amândoi frații. S-au certat și s-au jucat, cu cratimă, pentru că sunt mai mulți băieți. Iar sau, legat, înseamnă ori.', s: { obiecte: [...SAU, ...cuvinte('c', [['Băieții'], ['s-au', ROSU], ['certat'], ['sau', VERDE], ['s-au', ROSU], ['jucat?']], 240, 24)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: s-au la unul singur. Ana este o singură fetiță, deci Ana s-a trezit. Doar pentru mai mulți scriem s-au: Ana și Ioana s-au trezit.', s: { obiecte: [{ k: 'g1', w: 'Ana s-au trezit.', box: true, bg: ROSU, m: 26, x: 312, y: 110, tai: true }, { k: 'g2', w: 'Ana s-a trezit.', box: true, bg: VERDE, m: 26, x: 312, y: 200 }, { k: 'g3', w: 'Ana și Ioana s-au trezit.', box: true, bg: VERDE, m: 26, x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Care propoziție este scrisă corect?', rostit: null, var: ['Dan s-a lovit.', 'Dan s-au lovit.', 'Dan sa lovit.'], corect: 'Dan s-a lovit.', bine: 'Corect! Dan este unul singur, iar acum spunem: Dan se lovește. Deci s-a, cu cratimă.', rau: 'Dan este unul singur, deci nu s-au. Și putem spune: Dan se lovește. Deci scriem s-a, cu cratimă.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cratima pusă la sau. Când înseamnă ori, sau se scrie mereu legat. Mere sau pere, cu sau fără zahăr.', s: { obiecte: [{ k: 'g1', w: 'mere s-au pere', box: true, bg: ROSU, m: 28, x: 312, y: 110, tai: true }, { k: 'g2', w: 'mere sau pere', box: true, bg: VERDE, m: 28, x: 312, y: 200 }, { k: 'g3', w: 'cu sau fără zahăr', box: true, bg: VERDE, m: 28, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Încă un semn bun. Sa vine de obicei după numele unui lucru sau al unei ființe: sora sa, casa sa. S-a vine înaintea unei acțiuni: s-a dus, s-a jucat.', s: { obiecte: [{ k: 'g1', w: 'sora sa · casa sa', box: true, bg: ALBASTRU, m: 28, x: 312, y: 130 }, { k: 'g2', w: 's-a dus · s-a jucat', box: true, bg: GALBEN, m: 28, x: 312, y: 250 }] } },
  { c: 'B', q: { text: 'Câinele … culcat lângă stăpâna … . Ce scriem, în ordine?', rostit: 'Câinele, ceva, culcat lângă stăpâna, ceva. Ce scriem, în ordine?', var: ['s-a, sa', 'sa, s-a', 's-a, s-a'], corect: 's-a, sa', bine: 'Bravo! Câinele s-a culcat, adică se culcă. Lângă stăpâna sa, adică stăpâna lui.', rau: 'Întâi: câinele se culcă, deci s-a, cu cratimă. Apoi: stăpâna lui, deci sa, legat.' }, s: { obiecte: [{ k: 'g1', e: '🐕', x: 312, y: 120, m: 90 }, prop('p1', 'Câinele … culcat lângă stăpâna … .', 270)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum fii detectiv! Matei a scris o compunere, La parc. În ea sunt trei greșeli cu frații noștri. Citește cu atenție fiecare rând.', s: { obiecte: COMPUNERE } },
  { c: 'B', q: { text: 'Câte greșeli sunt în primul rând?', rostit: null, var: ['două', 'una', 'niciuna'], corect: 'două', bine: 'Exact, două! Matei sa dus trebuia scris cu cratimă, iar sora s-a trebuia scris legat.', rau: 'Sunt două greșeli. Matei se duce, deci s-a dus, cu cratimă. Și sora lui, deci sora sa, legat.' }, s: { obiecte: cu(COMPUNERE, 'j0', { lumina: true, c: GALBEN }) } },
  { c: 'B', poza: 'arata', t: 'Corectăm primul rând: Sâmbătă, Matei s-a dus în parc cu sora sa. Al doilea rând este corect: copiii s-au dat pe tobogan, sau, adică ori, în leagăn.', s: { obiecte: cu(cu(COMPUNERE, 'j0', { w: 'Sâmbătă, Matei s-a dus în parc cu sora sa.', ...CORECT }), 'j1', CORECT) } },
  { c: 'B', q: { text: 'Al treilea rând: „câinii … jucat”. Ce scriem?', rostit: 'Al treilea rând: câinii, ceva, jucat. Ce scriem?', var: ['s-au', 'sau'], corect: 's-au', bine: 'Bravo! Câinii s-au jucat. Pentru unul singur: câinele s-a jucat.', rau: 'Câinele s-a jucat, deci câinii s-au jucat, cu cratimă. Aici nu înseamnă ori.' }, s: { obiecte: cu(cu(cu(COMPUNERE, 'j0', { w: 'Sâmbătă, Matei s-a dus în parc cu sora sa.', ...CORECT }), 'j1', CORECT), 'j2', { lumina: true, c: GALBEN }) } },
  { c: 'B', poza: 'bucuros', t: 'Gata! Acum compunerea este corectă. Ultimul rând era bun de la început: Matei s-a întors, pentru că Matei se întoarce.', s: { obiecte: cu(cu(cu(cu(COMPUNERE, 'j0', { w: 'Sâmbătă, Matei s-a dus în parc cu sora sa.', ...CORECT }), 'j1', CORECT), 'j2', { w: 'Apoi, câinii s-au jucat cu o minge.', ...CORECT }), 'j3', CORECT) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte frații care se aud la fel și trucurile lor.', s: { obiecte: [], card: { titlu: '⭐ Sa, s-a, sau, s-au', randuri: ['Sa, scris legat: a lui, a ei. Sora sa, ca sora mea.', 'S-a, cu cratimă: se și a. Pisica s-a ascuns, pisica se ascunde.', 'Sau, scris legat: ori. Mere sau pere, mere ori pere.', 'S-au, cu cratimă: se și au, pentru mai mulți. Copiii s-au jucat.', 'Proba: unul singur cu s-a, mai mulți cu s-au.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Sa înseamnă a lui, a ei. Sau înseamnă ori. S-a și s-au: ceva s-a întâmplat.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Fata … pieptănat.', 'Fata, ceva, pieptănat. Cum scriem?', 's-a', ['sa'], 'Putem spune: fata se piaptănă. Deci scriem cu cratimă.'),
    b('Vrei să desenezi … să citești?', 'Vrei să desenezi, ceva, să citești? Cum scriem?', 'sau', ['s-au'], 'Aici înseamnă ori, deci scriem legat.'),
    b('Ionuț își iubește bunica … .', 'Ionuț își iubește bunica, ceva. Cum scriem?', 'sa', ['s-a'], 'Bunica lui: putem spune bunica mea, deci scriem legat.'),
    // mediu
    e('Elevii … așezat în bănci.', 'Elevii, ceva, așezat în bănci. Cum scriem?', 's-au', ['sau'], 'Elevul s-a așezat, elevii s-au așezat.'),
    e('Care propoziție este scrisă corect?', null, 'Ploaia s-a oprit.', ['Ploaia sa oprit.', 'Ploaia s-au oprit.'], 'Ploaia este una singură, iar acum spunem: ploaia se oprește.'),
    e('Mergem cu trenul … cu autobuzul?', 'Mergem cu trenul, ceva, cu autobuzul? Cum scriem?', 'sau', ['s-au'], 'Cu trenul ori cu autobuzul: scriem legat.'),
    // de gândire
    e('Ana … certat cu prietena … . Ce scriem, în ordine?', 'Ana, ceva, certat cu prietena, ceva. Ce scriem, în ordine?', 's-a, sa', ['sa, s-a', 's-a, s-a'], 'Întâi: Ana se ceartă. Apoi: prietena ei.'),
    e('Copiii … îmbrăcat … nu? Ce scriem, în ordine?', 'Copiii, ceva, îmbrăcat, ceva, nu? Ce scriem, în ordine?', 's-au, sau', ['sau, s-au', 's-au, s-au'], 'Întâi: mai mulți copii. Apoi: înseamnă ori.'),
  ];
}
