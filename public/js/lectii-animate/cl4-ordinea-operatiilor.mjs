// Matematică, clasa a IV-a: Ordinea efectuării operațiilor cu paranteze rotunde și pătrate: parantezele pătrate le cuprind
// pe cele rotunde, lucrăm din interior spre exterior (rotunde, pătrate, apoi restul), în paranteză păstrăm ordinea obișnuită;
// rolul parantezelor asupra rezultatului final; o problemă scrisă ca un singur exercițiu. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-ordinea-operatiilor', titlu: 'Ordinea operațiilor: paranteze rotunde și pătrate', icon: '🪆', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-ordinea-operatiilor-paranteze'] };
export const CAPITOLE = ['Pornim', 'Parantezele pătrate', 'Pe etape', 'Rolul parantezelor', 'Regula'];

// scara cu patru trepte; `lum` = treapta la care suntem
const TREPTE = [['1. paranteze rotunde ( )', '#fde68a'], ['2. paranteze pătrate [ ]', '#fbcfe8'], ['3. ori și împărțit', '#bfdbfe'], ['4. plus și minus', '#bbf7d0']];
const scara = (lum = 0) => [
  ...TREPTE.map(([w, bg], i) => ({ k: `tr${i + 1}`, w, box: true, bg, m: 22, x: 170 + i * 100, y: 330 - i * 78, lumina: lum === i + 1 })),
  { k: 'stea', e: '🏁', m: 50, x: 575, y: 40 },
];
// cele două feluri de paranteze, pe cartonașe
const PARANTEZE = [
  { k: 'pr', w: '( )', l: 'paranteze rotunde', box: true, bg: '#fde68a', m: 54, x: 190, y: 100 },
  { k: 'pp', w: '[ ]', l: 'paranteze pătrate', box: true, bg: '#fbcfe8', m: 54, x: 434, y: 100 },
];
// enunțul problemei, rând cu rând
const enunt = (p, randuri, y = 50, dy = 50) => randuri.map((w, i) => ({ k: `${p}${i}`, w, box: true, bg: '#fef3c7', m: 20, x: 312, y: y + i * dy }));
const LIBRARIA = enunt('l', ['📦 O librărie primește 6 cutii cu câte 50 de caiete.', 'Vinde 2 cutii întregi și încă 20 de caiete.', 'Restul îl pune în mod egal pe 4 rafturi.', 'Câte caiete pune pe un raft?']);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa a treia ai lucrat cu parantezele rotunde. Azi cunoaștem un nou fel de paranteze, parantezele pătrate, și vedem cum lucrăm cu amândouă în același exercițiu.' },
  { c: 'C', poza: 'gandeste', t: 'Știu ordinea: întâi parantezele, apoi înmulțirea și împărțirea, la final adunarea și scăderea.' },
  { c: 'B', q: { text: '60 − (4 + 2) × 5 = ?', rostit: 'Hai să verificăm. Șaizeci minus, în paranteză, patru plus doi, apoi ori cinci. Cât fac?', var: [30, 270, 66], corect: 30, bine: 'Bravo! Paranteza: patru plus doi egal șase. Apoi înmulțirea: șase ori cinci egal treizeci. La final, șaizeci minus treizeci egal treizeci.', rau: 'Întâi paranteza: patru plus doi egal șase. Apoi șase ori cinci egal treizeci. La final, șaizeci minus treizeci egal treizeci.' }, s: { obiecte: [], creta: ['60 − (4 + 2) × 5 = ?'], cretaY: 150 } },

  // Parantezele pătrate
  { cap: 1, c: 'B', poza: 'arata', t: 'Uneori avem nevoie de o paranteză înăuntrul altei paranteze. Ca să nu le încurcăm, folosim două feluri. Parantezele rotunde stau înăuntru, iar parantezele pătrate le cuprind pe dinafară.', s: { obiecte: PARANTEZE, creta: ['[ … ( … ) … ]'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Gândește-te la o cutie mică pusă într-o cutie mare. Lucrăm din interior spre exterior: întâi ce este în parantezele rotunde, apoi ce este în parantezele pătrate, apoi restul exercițiului.', s: { obiecte: [], creta: ['întâi: ( ) rotunde', 'apoi: [ ] pătrate', 'la final: restul'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Primul exemplu: doi ori paranteza pătrată. În ea avem douăzeci minus, în paranteză rotundă, trei plus cinci. Începem cu rotunda: trei plus cinci egal opt. Rescriem tot exercițiul, cu paranteza pătrată.', s: { creta: ['2 × [20 − (3 + 5)]', '= 2 × [20 − 8]'], cretaY: 90 } },
  { c: 'B', poza: 'bucuros', t: 'Acum paranteza pătrată: douăzeci minus opt egal doisprezece. La final, doi ori doisprezece egal douăzeci și patru.', s: { creta: ['2 × [20 − (3 + 5)]', '= 2 × [20 − 8]', '= 2 × 12', '!= 24'] } },
  { c: 'B', q: { text: '[(12 + 8) : 4 + 3] × 5 = ?', rostit: 'În paranteza pătrată avem: doisprezece plus opt, în paranteză rotundă, împărțit la patru, plus trei. Apoi paranteza pătrată ori cinci. Cât fac?', var: [40, 25, 20], corect: 40, bine: 'Excelent! Rotunda: doisprezece plus opt egal douăzeci. În pătrată, douăzeci împărțit la patru egal cinci, iar cinci plus trei egal opt. La final, opt ori cinci egal patruzeci.', rau: 'Întâi rotunda: douăzeci. În pătrată, împărțirea vine înaintea adunării: douăzeci împărțit la patru egal cinci, plus trei, opt. La final, opt ori cinci egal patruzeci.' }, s: { creta: ['[(12 + 8) : 4 + 3] × 5 = ?'], cretaY: 150 } },

  // Pe etape
  { cap: 2, c: 'B', poza: 'arata', t: 'Când exercițiul e lung, urcăm o scară cu patru trepte. Prima: parantezele rotunde. A doua: parantezele pătrate. A treia: înmulțirile și împărțirile. A patra: adunările și scăderile.', s: { obiecte: scara(), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atenție: și înăuntrul unei paranteze păstrăm ordinea obișnuită. Întâi înmulțirea și împărțirea, apoi adunarea și scăderea. Iar operațiile de același fel le facem de la stânga la dreapta.', s: { obiecte: scara(3) } },
  { c: 'B', q: { text: '5 × [18 − 6 × 2]. Ce calculăm acum în paranteza pătrată?', rostit: 'Avem cinci ori, în paranteza pătrată, optsprezece minus șase ori doi. Ce calculăm acum în paranteza pătrată?', var: ['6 × 2', '18 − 6'], corect: '6 × 2', bine: 'Corect! Și în paranteză, înmulțirea vine prima: șase ori doi egal doisprezece. Apoi optsprezece minus doisprezece egal șase, iar cinci ori șase egal treizeci.', rau: 'În paranteză păstrăm ordinea: înmulțirea înaintea scăderii. Șase ori doi egal doisprezece, optsprezece minus doisprezece egal șase, iar cinci ori șase egal treizeci.' }, s: { obiecte: [], creta: ['5 × [18 − (2 + 4) × 2]', '= 5 × [18 − 6 × 2]'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Al doilea exemplu, mai lung: o sută minus paranteza pătrată împărțită la șapte. În paranteza pătrată: trei ori, în rotundă, paisprezece minus șase, plus patru. Prima treaptă, rotunda: paisprezece minus șase egal opt.', s: { creta: ['100 − [3 × (14 − 6) + 4] : 7', '= 100 − [3 × 8 + 4] : 7'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'A doua treaptă, paranteza pătrată. Înăuntru, întâi înmulțirea: trei ori opt egal douăzeci și patru. Apoi douăzeci și patru plus patru egal douăzeci și opt.', s: { creta: ['100 − [3 × (14 − 6) + 4] : 7', '= 100 − [3 × 8 + 4] : 7', '= 100 − [24 + 4] : 7', '= 100 − 28 : 7'] } },
  { c: 'B', q: { text: '100 − 28 : 7 = ?', rostit: 'A rămas o sută minus douăzeci și opt împărțit la șapte. Cât fac?', var: [96, 72, 4], corect: 96, bine: 'Bravo! A treia treaptă: douăzeci și opt împărțit la șapte egal patru. A patra treaptă: o sută minus patru egal nouăzeci și șase.', rau: 'Împărțirea vine înaintea scăderii: douăzeci și opt împărțit la șapte egal patru. Apoi o sută minus patru egal nouăzeci și șase.' } },
  { c: 'C', poza: 'bucuros', t: 'Am urcat toată scara! O sută minus patru egal nouăzeci și șase.', s: { creta: ['100 − [3 × (14 − 6) + 4] : 7', '= 100 − [3 × 8 + 4] : 7', '= 100 − 28 : 7', '= 100 − 4', '!= 96'] } },

  // Rolul parantezelor
  { cap: 3, c: 'B', poza: 'arata', t: 'Parantezele schimbă rezultatul. Uite aceleași numere și aceleași semne, scrise de trei ori: fără paranteze, cu o paranteză rotundă, apoi cu rotundă și pătrată.', s: { creta: ['50 − 20 − 10 : 2 = 25', '50 − (20 − 10) : 2 = 45', '[50 − (20 − 10)] : 2 = 20'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Douăzeci și cinci, patruzeci și cinci, douăzeci: trei rezultate diferite! Parantezele rotunde spun ce calculăm primul, iar cele pătrate grupează și mai mult. Așa alegem exact ordinea de care avem nevoie.' },
  { c: 'B', q: { text: 'Ce trebuie să facem ca 6 + 4 × 10 să dea 100?', rostit: 'Șase plus patru ori zece dă patruzeci și șase. Ce trebuie să facem ca să dea o sută?', var: ['paranteză la șase plus patru', 'paranteză la patru ori zece', 'nimic'], corect: 'paranteză la șase plus patru', bine: 'Corect! Șase plus patru, în paranteză, egal zece, iar zece ori zece egal o sută.', rau: 'Cu paranteza la patru ori zece nu se schimbă nimic, înmulțirea era oricum prima. Punem paranteza la șase plus patru: zece ori zece egal o sută.' }, s: { creta: ['6 + 4 × 10 = 46', '? = 100'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Parantezele ne ajută să scriem o problemă într-un singur exercițiu. Ascultă: o librărie primește șase cutii cu câte cincizeci de caiete. Vinde două cutii întregi și încă douăzeci de caiete. Restul îl pune în mod egal pe patru rafturi.', s: { obiecte: LIBRARIA, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Caietele vândute, doi ori cincizeci plus douăzeci, stau în paranteza rotundă. Ce rămâne stă în paranteza pătrată, pentru că abia la sfârșit împărțim la patru rafturi.', s: { obiecte: [], creta: ['[6 × 50 − (2 × 50 + 20)] : 4'], cretaY: 130 } },
  { c: 'B', q: { text: '[6 × 50 − (2 × 50 + 20)] : 4 = ?', rostit: 'Calculează. Câte caiete pune librăria pe un raft?', var: [45, 55, 180], corect: 45, bine: 'Bravo! Rotunda: o sută plus douăzeci egal o sută douăzeci. Pătrata: trei sute minus o sută douăzeci egal o sută optzeci. O sută optzeci împărțit la patru egal patruzeci și cinci de caiete.', rau: 'Rotunda dă o sută douăzeci de caiete vândute. Pătrata: trei sute minus o sută douăzeci egal o sută optzeci. La final, o sută optzeci împărțit la patru egal patruzeci și cinci.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi parantezele rotunde, apoi cele pătrate, apoi restul, în ordinea obișnuită.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ordinea operațiilor cu paranteze.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Paranteze rotunde și pătrate', randuri: ['Întâi calculăm în parantezele rotunde.', 'Apoi calculăm în parantezele pătrate.', 'În paranteze și în afara lor: întâi înmulțirea și împărțirea, apoi adunarea și scăderea.', 'Operațiile de același fel, de la stânga la dreapta.', 'Parantezele pot schimba rezultatul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întâi parantezele rotunde, apoi cele pătrate, apoi înmulțirile și împărțirile, la final adunările și scăderile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('3 × [10 − (2 + 4)] = ?', 'Trei ori paranteza pătrată. În ea: zece minus, în rotundă, doi plus patru. Cât fac?', 12, [24, 4]),
    e('[(9 + 6) : 5 + 7] × 2 = ?', 'În paranteza pătrată: nouă plus șase, în rotundă, împărțit la cinci, plus șapte. Apoi totul ori doi. Cât fac?', 20, [17, 30]),
    e('100 − [4 × (12 − 7) + 30] = ?', 'O sută minus paranteza pătrată. În ea: patru ori, în rotundă, doisprezece minus șapte, plus treizeci. Cât fac?', 50, [110, 70]),
    e('60 : [2 × (8 − 5)] = ?', 'Șaizeci împărțit la paranteza pătrată. În ea: doi ori, în rotundă, opt minus cinci. Cât fac?', 10, [90, 20]),
    e('Ce calculăm primul în 7 × [20 − (5 + 9)]?', 'Ce calculăm primul în exercițiul șapte ori, în paranteza pătrată, douăzeci minus, în rotundă, cinci plus nouă?', '5 + 9', ['7 × 20', '20 − 5'], 'Lucrăm din interior spre exterior: parantezele rotunde sunt primele.'),
    e('🥚 Bunica are 4 coșuri cu câte 15 ouă. Folosește 4 ouă la clătite și 6 la cozonac. Restul le pune în cofraje de câte 10. Câte cofraje umple?', 'Bunica are patru coșuri cu câte cincisprezece ouă. Folosește patru ouă la clătite și șase la cozonac. Restul le pune în cofraje de câte zece. Câte cofraje umple?', 5, [6, 4], 'Exercițiul este: în paranteza pătrată, patru ori cincisprezece minus, în rotundă, patru plus șase; apoi împărțit la zece.'),
  ];
}
