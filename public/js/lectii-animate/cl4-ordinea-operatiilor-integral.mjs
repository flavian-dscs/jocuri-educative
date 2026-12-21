// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre ordinea efectuării operațiilor și folosirea parantezelor
// rotunde și pătrate – ce știm deja (operațiile de ordinul întâi și de ordinul al doilea, rescrierea exercițiului pe etape);
// operațiile de același ordin, de la stânga la dreapta; operațiile de ordine diferite (întâi ordinul al doilea); parantezele
// rotunde (una sau mai multe, ordinea din interior); parantezele pătrate (din interior spre exterior, scara cu patru trepte, mai
// multe rotunde într-o pătrată); rolul parantezelor asupra rezultatului final (aceleași numere, rezultate diferite; unde punem
// parantezele; parantezele care nu schimbă nimic); capcane; o problemă scrisă ca un singur exercițiu, proba, scrierea unui
// enunț ca exercițiu, numărul necunoscut. Programa: ordinea efectuării operațiilor și folosirea parantezelor rotunde și pătrate;
// rolul parantezelor asupra rezultatului final. Variantele De bază și Completă: cl4-ordinea-operatiilor(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-ordinea-operatiilor-integral', baza: 'cl4-ordinea-operatiilor', titlu: 'Ordinea operațiilor: paranteze rotunde și pătrate', icon: '🪆', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-ordinea-operatiilor-paranteze'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Operații de același ordin', 'Operații de ordine diferite', 'Parantezele rotunde', 'Parantezele pătrate', 'Rolul parantezelor', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ORDINE = [
  { k: 'o1', w: 'ordinul întâi', l: 'adunarea +   scăderea −', box: true, bg: '#bbf7d0', m: 28, x: 170, y: 130 },
  { k: 'o2', w: 'ordinul al doilea', l: 'înmulțirea ×   împărțirea :', box: true, bg: '#bfdbfe', m: 28, x: 454, y: 130 },
];
// scara cu patru trepte
const TREPTE = [['1. ( ) rotunde', '#fde68a'], ['2. [ ] pătrate', '#fbcfe8'], ['3. ordinul al doilea: × și :', '#bfdbfe'], ['4. ordinul întâi: + și −', '#bbf7d0']];
const SCARA = [
  ...TREPTE.map(([w, bg], i) => ({ k: `tr${i + 1}`, w, box: true, bg, m: 22, x: 150 + i * 100, y: 330 - i * 78 })),
  { k: 'stea', e: '🏁', m: 50, x: 580, y: 40 },
];
// enunțul problemei, rând cu rând
const enunt = (p, randuri, y = 45, dy = 48) => randuri.map((w, i) => ({ k: `${p}${i}`, w, box: true, bg: '#fef3c7', m: 20, x: 312, y: y + i * dy }));
const PRAJITURI = enunt('p', ['🧁 O cofetărie a copt 9 tăvi cu câte 24 de prăjituri.', 'A vândut 4 tăvi întregi și încă 12 prăjituri.', 'Restul le pune în mod egal în 6 cutii.', 'Câte prăjituri sunt într-o cutie?']);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre ordinea efectuării operațiilor: ce facem întâi, ce facem la urmă și cum ne ajută parantezele rotunde și pătrate.', s: { obiecte: [{ k: 'ic', e: '🪆', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Contează în ce ordine calculez? Nu iese mereu la fel?' },
  { c: 'B', poza: 'bucuros', t: 'Nu întotdeauna! La doi plus trei ori patru, unii spun douăzeci, alții paisprezece. Doar unii au dreptate. Până la sfârșitul lecției vei ști care și de ce.', s: { obiecte: [], creta: ['2 + 3 × 4 = ?'], cretaY: 150 } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Adunarea și scăderea sunt operații de ordinul întâi. Înmulțirea și împărțirea sunt operații de ordinul al doilea.', s: { obiecte: ORDINE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și o regulă de scriere: rezolvăm pe etape. La fiecare etapă rescriem tot exercițiul, iar operația făcută o înlocuim cu rezultatul ei.', s: { obiecte: [], creta: ['12 + 8 − 5', '= 20 − 5', '!= 15'], cretaY: 100 } },
  { c: 'B', q: { text: 'Care operație este de ordinul al doilea?', var: ['împărțirea', 'adunarea', 'scăderea'], corect: 'împărțirea', bine: 'Corect! Înmulțirea și împărțirea sunt operații de ordinul al doilea.', rau: 'Adunarea și scăderea sunt de ordinul întâi. De ordinul al doilea sunt înmulțirea și împărțirea.' }, s: { obiecte: ORDINE, creta: [] } },

  // Operații de același ordin
  { cap: 2, c: 'B', poza: 'arata', t: 'Când exercițiul are doar adunări și scăderi, calculăm de la stânga la dreapta. Cincizeci minus douăzeci plus cinci: întâi cincizeci minus douăzeci, adică treizeci, apoi plus cinci: treizeci și cinci.', s: { obiecte: [], creta: ['50 − 20 + 5', '= 30 + 5', '!= 35'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'La fel când are doar înmulțiri și împărțiri. Patruzeci și opt împărțit la șase ori doi: întâi împărțirea, opt, apoi opt ori doi: șaisprezece.', s: { creta: ['48 : 6 × 2', '= 8 × 2', '!= 16'], cretaY: 100 } },
  { c: 'B', q: { text: '100 − 40 − 20 = ?', rostit: 'O sută minus patruzeci minus douăzeci. Cât fac?', var: [40, 80, 60], corect: 40, bine: 'Bravo! De la stânga la dreapta: o sută minus patruzeci egal șaizeci, minus douăzeci egal patruzeci.', rau: 'Calculăm de la stânga la dreapta: o sută minus patruzeci egal șaizeci, apoi șaizeci minus douăzeci egal patruzeci. Optzeci iese dacă începi din dreapta.' }, s: { creta: ['100 − 40 − 20 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '72 : 8 × 3 = ?', rostit: 'Șaptezeci și doi împărțit la opt, ori trei. Cât fac?', var: [27, 3, 24], corect: 27, bine: 'Corect! Întâi împărțirea, de la stânga: nouă. Apoi nouă ori trei egal douăzeci și șapte.', rau: 'Înmulțirea și împărțirea au același ordin, deci mergem de la stânga la dreapta: șaptezeci și doi împărțit la opt egal nouă, nouă ori trei egal douăzeci și șapte.' }, s: { creta: ['72 : 8 × 3 = ?'], cretaY: 150 } },

  // Operații de ordine diferite
  { cap: 3, c: 'B', poza: 'arata', t: 'Când apar operații de ordine diferite, întâi facem operațiile de ordinul al doilea, apoi pe cele de ordinul întâi. Doi plus trei ori patru: trei ori patru fac doisprezece, plus doi: paisprezece.', s: { creta: ['2 + 3 × 4', '= 2 + 12', '!= 14'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Un exercițiu mai lung. Treizeci minus doisprezece împărțit la trei plus doi ori cinci. Întâi împărțirea și înmulțirea, de la stânga la dreapta: patru și zece. Apoi treizeci minus patru plus zece: treizeci și șase.', s: { creta: ['30 − 12 : 3 + 2 × 5', '= 30 − 4 + 10', '= 26 + 10', '!= 36'], cretaY: 70 } },
  { c: 'C', poza: 'gandeste', t: 'Deci înmulțirea și împărțirea trec în față, chiar dacă stau la sfârșitul exercițiului?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Oriunde ar sta, operațiile de ordinul al doilea se fac primele.', s: { creta: ['9 + 81 : 9', '= 9 + 9', '!= 18'], cretaY: 100 } },
  { c: 'B', q: { text: '45 − 5 × 8 = ?', rostit: 'Patruzeci și cinci minus cinci ori opt. Cât fac?', var: [5, 320, 40], corect: 5, bine: 'Bravo! Întâi înmulțirea: cinci ori opt egal patruzeci. Patruzeci și cinci minus patruzeci egal cinci.', rau: 'Înmulțirea este de ordinul al doilea, deci o facem prima: patruzeci. Apoi patruzeci și cinci minus patruzeci egal cinci.' }, s: { creta: ['45 − 5 × 8 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '6 × 7 − 24 : 4 = ?', rostit: 'Șase ori șapte minus douăzeci și patru împărțit la patru. Cât fac?', var: [36, 48, 6], corect: 36, bine: 'Corect! Șase ori șapte egal patruzeci și doi, douăzeci și patru împărțit la patru egal șase. Patruzeci și doi minus șase egal treizeci și șase.', rau: 'Întâi ambele operații de ordinul al doilea: patruzeci și doi și șase. La final scăderea: patruzeci și doi minus șase egal treizeci și șase.' }, s: { creta: ['6 × 7 − 24 : 4 = ?'], cretaY: 150 } },

  // Parantezele rotunde
  { cap: 4, c: 'B', poza: 'arata', t: 'Dacă vrem să facem întâi o adunare sau o scădere, o punem între paranteze rotunde. Ce este în paranteze se calculează primul. Cu paranteză, doi plus trei ori patru devine cinci ori patru, adică douăzeci.', s: { creta: ['2 + 3 × 4 = 2 + 12 = 14', '(2 + 3) × 4 = 5 × 4 = 20'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Înăuntrul parantezei păstrăm ordinea obișnuită: întâi ordinul al doilea, apoi ordinul întâi.', s: { creta: ['(20 − 3 × 4) : 2', '= (20 − 12) : 2', '= 8 : 2', '!= 4'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Un exercițiu poate avea mai multe paranteze rotunde. Le calculăm pe fiecare, de la stânga la dreapta, apoi continuăm.', s: { creta: ['(15 + 9) : (11 − 5)', '= 24 : 6', '!= 4'], cretaY: 100 } },
  { c: 'B', q: { text: '80 − (7 + 3) × 6 = ?', rostit: 'Optzeci minus, în paranteză, șapte plus trei, ori șase. Cât fac?', var: [20, 420, 74], corect: 20, bine: 'Bravo! Paranteza: zece. Apoi înmulțirea: zece ori șase egal șaizeci. La final, optzeci minus șaizeci egal douăzeci.', rau: 'Întâi paranteza: șapte plus trei egal zece. Apoi înmulțirea, zece ori șase egal șaizeci, și abia la urmă scăderea: optzeci minus șaizeci egal douăzeci.' }, s: { creta: ['80 − (7 + 3) × 6 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '(36 − 6) : (2 + 3) = ?', rostit: 'În paranteză, treizeci și șase minus șase, împărțit la, în paranteză, doi plus trei. Cât fac?', var: [6, 35, 30], corect: 6, bine: 'Corect! Prima paranteză: treizeci. A doua: cinci. Treizeci împărțit la cinci egal șase.', rau: 'Calculăm ambele paranteze: treizeci și cinci. Apoi treizeci împărțit la cinci egal șase.' }, s: { creta: ['(36 − 6) : (2 + 3) = ?'], cretaY: 150 } },

  // Parantezele pătrate
  { cap: 5, c: 'B', poza: 'arata', t: 'Uneori o paranteză stă în interiorul alteia. Ca să nu le încurcăm, pe cea de afară o scriem cu paranteze pătrate. Parantezele rotunde stau înăuntru, ca o cutie mică într-o cutie mare.', s: { creta: ['((8 + 4) × 3 − 6) : 5', '[(8 + 4) × 3 − 6] : 5'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Lucrăm din interior spre exterior, pe o scară cu patru trepte: parantezele rotunde, parantezele pătrate, apoi ordinul al doilea, la final ordinul întâi.', s: { obiecte: SCARA, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Trei ori paranteza pătrată. În ea: patruzeci minus, în rotundă, șase plus patru, ori doi. Prima treaptă, rotunda: zece. Rescriem tot și păstrăm paranteza pătrată, pentru că în ea mai sunt operații.', s: { obiecte: [], creta: ['3 × [40 − (6 + 4) × 2]', '= 3 × [40 − 10 × 2]'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'A doua treaptă, paranteza pătrată, cu ordinea ei: întâi zece ori doi egal douăzeci, apoi patruzeci minus douăzeci egal douăzeci. Abia acum dispare paranteza pătrată. La final, trei ori douăzeci egal șaizeci.', s: { creta: ['3 × [40 − (6 + 4) × 2]', '= 3 × [40 − 10 × 2]', '= 3 × [40 − 20]', '= 3 × 20', '!= 60'] } },
  { c: 'B', q: { text: '[(9 + 6) : 3 + 5] × 4 = ?', rostit: 'În paranteza pătrată: nouă plus șase, în rotundă, împărțit la trei, plus cinci. Apoi totul ori patru. Cât fac?', var: [40, 28, 13], corect: 40, bine: 'Bravo! Rotunda: cincisprezece. În pătrată: cincisprezece împărțit la trei egal cinci, plus cinci egal zece. Zece ori patru egal patruzeci.', rau: 'Rotunda dă cincisprezece. În pătrată, întâi împărțirea, cinci, apoi plus cinci: zece. La final, zece ori patru egal patruzeci.' }, s: { creta: ['[(9 + 6) : 3 + 5] × 4 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Într-o paranteză pătrată pot sta mai multe paranteze rotunde. Le calculăm pe toate, apoi lucrăm în paranteza pătrată, cu ordinea obișnuită.', s: { creta: ['[(50 − 14) : 4 + (2 + 5) × 3] × 2', '= [36 : 4 + 7 × 3] × 2', '= [9 + 21] × 2', '= 30 × 2', '!= 60'], cretaY: 50 } },
  { c: 'B', poza: 'gandeste', t: 'Atenție la scriere: parantezele pătrate le folosim doar când cuprind paranteze rotunde. Dacă exercițiul are o singură paranteză, ea este rotundă.' },
  { c: 'B', q: { text: '100 − [5 × (12 − 4) + 20] = ?', rostit: 'O sută minus paranteza pătrată. În ea: cinci ori, în rotundă, doisprezece minus patru, plus douăzeci. Cât fac?', var: [40, 60, 112], corect: 40, bine: 'Corect! Rotunda: opt. Pătrata: cinci ori opt egal patruzeci, plus douăzeci, șaizeci. O sută minus șaizeci egal patruzeci.', rau: 'Rotunda dă opt. În pătrată: cinci ori opt plus douăzeci egal șaizeci. Nu te opri aici: o sută minus șaizeci egal patruzeci.' }, s: { creta: ['100 − [5 × (12 − 4) + 20] = ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'Ce calculăm primul în 7 × [50 − 4 × (3 + 5)]?', rostit: 'Ce calculăm primul în exercițiul: șapte ori paranteza pătrată, în care avem cincizeci minus patru ori, în rotundă, trei plus cinci?', var: ['3 + 5', '7 × 50', '4 × 3'], corect: '3 + 5', bine: 'Bravo! Paranteza rotundă este prima treaptă.', rau: 'Lucrăm din interior spre exterior: primele sunt parantezele rotunde, deci trei plus cinci.' }, s: { creta: ['7 × [50 − 4 × (3 + 5)]'], cretaY: 150 } },

  // Rolul parantezelor
  { cap: 6, c: 'B', poza: 'arata', t: 'Parantezele hotărăsc ordinea, deci pot schimba rezultatul. Privește: aceleași numere, aceleași semne, patru scrieri. Rezultatele sunt treizeci și opt, o sută doi, zece și nouăzeci.', s: { creta: ['40 − 8 + 2 × 3 = 38', '(40 − 8 + 2) × 3 = 102', '40 − (8 + 2) × 3 = 10', '[40 − (8 + 2)] × 3 = 90'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Dar parantezele contează doar când schimbă ordinea obișnuită. La cinci plus, în paranteză, trei ori patru, înmulțirea se făcea oricum prima. Paranteza aceasta nu schimbă nimic.', s: { creta: ['5 + (3 × 4) = 5 + 3 × 4 = 17', '(5 + 3) × 4 = 32'], cretaY: 120 } },
  { c: 'B', q: { text: 'Unde punem paranteza ca 6 + 4 × 10 să dea 100?', rostit: 'Unde punem paranteza ca șase plus patru ori zece să dea o sută?', var: ['(6 + 4) × 10', '6 + (4 × 10)', 'nicăieri'], corect: '(6 + 4) × 10', bine: 'Corect! Paranteza face ca adunarea să fie prima: zece ori zece egal o sută.', rau: 'Fără paranteză, sau cu paranteză la înmulțire, iese patruzeci și șase. Ca să dea o sută, adunarea trebuie făcută prima: în paranteză șase plus patru.' }, s: { creta: ['6 + 4 × 10 = 100 ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'Schimbă paranteza rezultatul? 18 − (2 × 5)', rostit: 'Optsprezece minus, în paranteză, doi ori cinci. Schimbă paranteza rezultatul?', var: ['nu', 'da'], corect: 'nu', bine: 'Bravo! Înmulțirea se făcea oricum prima. Cu sau fără paranteză, rezultatul este opt.', rau: 'Paranteza cuprinde înmulțirea, care se face oricum prima. Optsprezece minus zece egal opt, cu sau fără paranteză.' }, s: { creta: ['18 − (2 × 5) = ?', '18 − 2 × 5 = ?'], cretaY: 130 } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: la operații de același ordin, nu începem din dreapta. Douăzeci și patru împărțit la patru ori doi fac doisprezece, nu trei.', s: { creta: ['24 : 4 × 2 = 24 : 8 = 3 ✘', '24 : 4 × 2 = 6 × 2 = 12 ✔'], cretaY: 120 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: ștergem paranteza rotundă fără s-o calculăm. La doi ori, în pătrată, treizeci minus, în rotundă, patru plus șase, rotunda trebuie calculată întâi: zece.', s: { creta: ['2 × [30 − (4 + 6)]', 'greșit: 2 × [30 − 4 + 6] = 64 ✘', 'corect: 2 × [30 − 10] = 40 ✔'], cretaY: 100 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: ștergem prea devreme paranteza pătrată. Cât timp în ea mai sunt operații, o păstrăm. Altfel, ce trebuia scăzut tot o dată se scade doar pe bucăți.', s: { creta: ['80 − [20 + 3 × (9 − 4)]', '= 80 − [20 + 15]', 'greșit: = 80 − 20 + 15 = 75 ✘', 'corect: = 80 − 35 = 45 ✔'], cretaY: 70 } },
  { c: 'B', q: { text: '120 : [2 × (7 − 4)] = ?', rostit: 'O sută douăzeci împărțit la paranteza pătrată. În ea: doi ori, în rotundă, șapte minus patru. Cât fac?', var: [20, 180, 10], corect: 20, bine: 'Bravo! Paranteza pătrată ține împreună doi ori trei, adică șase. O sută douăzeci împărțit la șase egal douăzeci.', rau: 'Împărțim la tot ce e în paranteza pătrată: doi ori trei egal șase. O sută douăzeci împărțit la șase egal douăzeci. O sută optzeci iese doar dacă ștergi paranteza.' }, s: { creta: ['120 : [2 × (7 − 4)] = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '[12 + 4 × (9 − 6)] : 6 = ?', rostit: 'În paranteza pătrată: doisprezece plus patru ori, în rotundă, nouă minus șase. Totul împărțit la șase. Cât fac?', var: [4, 8, 6], corect: 4, bine: 'Corect! Rotunda: trei. În pătrată, întâi înmulțirea: doisprezece, apoi doisprezece plus doisprezece egal douăzeci și patru. Împărțit la șase: patru.', rau: 'Și în paranteză, înmulțirea vine înaintea adunării: patru ori trei egal doisprezece, plus doisprezece egal douăzeci și patru. Douăzeci și patru împărțit la șase egal patru.' }, s: { creta: ['[12 + 4 × (9 − 6)] : 6 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'O problemă. O cofetărie a copt nouă tăvi cu câte douăzeci și patru de prăjituri. A vândut patru tăvi întregi și încă douăsprezece prăjituri. Restul le pune în mod egal în șase cutii. Câte prăjituri sunt într-o cutie?', s: { obiecte: PRAJITURI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Scriem tot drumul într-un singur exercițiu. Prăjiturile vândute stau în paranteza rotundă. Ce rămâne stă în paranteza pătrată, pentru că abia la sfârșit împărțim la șase cutii.', s: { creta: ['[9 × 24 − (4 × 24 + 12)] : 6'], cretaY: 260 } },
  { c: 'B', q: { text: '[9 × 24 − (4 × 24 + 12)] : 6 = ?', rostit: 'Calculează exercițiul problemei. Câte prăjituri sunt într-o cutie?', var: [18, 108, 36], corect: 18, bine: 'Bravo! Rotunda: nouăzeci și șase plus doisprezece egal o sută opt. Pătrata: două sute șaisprezece minus o sută opt egal o sută opt. Împărțit la șase: optsprezece prăjituri.', rau: 'Rotunda dă o sută opt prăjituri vândute. Pătrata: două sute șaisprezece minus o sută opt egal o sută opt. Nu te opri: o sută opt împărțit la șase egal optsprezece.' } },
  { c: 'B', poza: 'arata', t: 'Verificăm cu proba fiecărei operații, de la sfârșit spre început. Optsprezece ori șase dă o sută opt, iar o sută opt plus o sută opt dă două sute șaisprezece, adică toate prăjiturile.', s: { obiecte: [], creta: ['proba: 18 × 6 = 108 ✔', '108 + 108 = 216 = 9 × 24 ✔'], cretaY: 120 } },
  { c: 'B', q: { text: 'Cum scriem: „Din 100 scade produsul numerelor 6 și 7”?', rostit: 'Cum scriem ca exercițiu: din o sută scade produsul numerelor șase și șapte?', var: ['100 − 6 × 7', '(100 − 6) × 7', '100 − 6 + 7'], corect: '100 − 6 × 7', bine: 'Corect! Produsul se face oricum primul, așa că nu ne trebuie paranteze. Rezultatul este cincizeci și opt.', rau: 'Produsul lui șase și șapte este șase ori șapte, iar el se scade din o sută. Înmulțirea se face oricum prima: o sută minus șase ori șapte.' }, s: { creta: [] } },
  { c: 'B', q: { text: 'Ce număr lipsește? 5 × (? + 4) = 45', rostit: 'Cinci ori, în paranteză, un număr necunoscut plus patru, egal patruzeci și cinci. Ce număr lipsește?', var: [5, 9, 41], corect: 5, bine: 'Bravo! Paranteza trebuie să fie nouă, pentru că cinci ori nouă fac patruzeci și cinci. Iar cinci plus patru fac nouă.', rau: 'Întâi aflăm paranteza: patruzeci și cinci împărțit la cinci egal nouă. Apoi numărul care adunat cu patru dă nouă: cinci.' }, s: { creta: ['5 × (? + 4) = 45'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu! La același ordin, de la stânga la dreapta. Întâi ordinul al doilea, apoi ordinul întâi. Iar parantezele: rotundele întâi, apoi pătratele. Și pentru doi plus trei ori patru, răspunsul corect este paisprezece!', s: { obiecte: [], creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Ordinul întâi: adunarea și scăderea. Ordinul al doilea: înmulțirea și împărțirea.', 'Operațiile de același ordin: de la stânga la dreapta.', 'Întâi ordinul al doilea, apoi ordinul întâi.', 'Întâi parantezele rotunde, apoi cele pătrate, apoi restul.', 'În orice paranteză păstrăm ordinea obișnuită.', 'La fiecare etapă rescriem tot exercițiul.', 'Parantezele schimbă ordinea, deci pot schimba rezultatul.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Operații de ordinul întâi: adunarea și scăderea. Operații de ordinul al doilea: înmulțirea și împărțirea.',
    'Operațiile de același ordin se fac de la stânga la dreapta: 48 : 6 × 2 = 16.',
    'Când avem operații de ordine diferite, întâi le facem pe cele de ordinul al doilea: 2 + 3 × 4 = 14.',
    'Întâi parantezele rotunde, apoi parantezele pătrate, apoi ordinul al doilea, la final ordinul întâi.',
    'În orice paranteză păstrăm ordinea obișnuită; o paranteză dispare abia după ce am terminat tot ce e în ea.',
    'La fiecare etapă rescriem tot exercițiul.',
    'Parantezele schimbă ordinea, deci pot schimba rezultatul: 40 − (8 + 2) × 3 = 10, dar [40 − (8 + 2)] × 3 = 90.',
    'O problemă se poate scrie ca un singur exercițiu cu paranteze.',
  ],
  cuvinte: [
    { cuvant: 'operații de ordinul întâi', sens: 'adunarea și scăderea' },
    { cuvant: 'operații de ordinul al doilea', sens: 'înmulțirea și împărțirea' },
    { cuvant: 'paranteze pătrate', sens: 'parantezele [ ] care cuprind paranteze rotunde' },
  ],
  intrebari: [
    { q: 'Calculează: 60 − 4 × 9 : 3.', r: '48 (4 × 9 = 36, 36 : 3 = 12, 60 − 12 = 48)' },
    { q: 'Calculează: 2 × [50 − (6 + 4) × 3].', r: '40' },
    { q: 'Pune paranteze ca 3 + 5 × 4 să dea 32.', r: '(3 + 5) × 4' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întâi parantezele rotunde, apoi cele pătrate, apoi ordinul al doilea, la final ordinul întâi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('35 − 15 + 10 = ?', 'Treizeci și cinci minus cincisprezece plus zece. Cât fac?', 30, [10, 20], 'Adunarea și scăderea au același ordin: de la stânga la dreapta.'),
    e('60 : 6 × 2 = ?', 'Șaizeci împărțit la șase, ori doi. Cât fac?', 20, [5, 12], 'Înmulțirea și împărțirea au același ordin: de la stânga la dreapta.'),
    e('8 + 2 × 5 = ?', 'Opt plus doi ori cinci. Cât fac?', 18, [50, 20], 'Înmulțirea se face înaintea adunării.'),
    e('(8 + 2) × 5 = ?', 'În paranteză, opt plus doi, ori cinci. Cât fac?', 50, [18, 15], 'Ce e în paranteză se face primul.'),
    e('Ce calculăm primul în 50 − [6 × (9 − 4)]?', 'Ce calculăm primul în exercițiul cincizeci minus, în paranteza pătrată, șase ori, în rotundă, nouă minus patru?', '9 − 4', ['6 × 9', '50 − 6'], 'Lucrăm din interior spre exterior: parantezele rotunde sunt primele.'),
    // mediu
    e('3 × [20 − (4 + 6)] = ?', 'Trei ori paranteza pătrată. În ea: douăzeci minus, în rotundă, patru plus șase. Cât fac?', 30, [66, 80]),
    e('100 − 36 : 4 × 2 = ?', 'O sută minus treizeci și șase împărțit la patru, ori doi. Cât fac?', 82, [32, 91], 'Întâi împărțirea și înmulțirea, de la stânga la dreapta, apoi scăderea.'),
    e('200 − [12 × (25 − 17) + 4] = ?', 'Două sute minus paranteza pătrată. În ea: doisprezece ori, în rotundă, douăzeci și cinci minus șaptesprezece, plus patru. Cât fac?', 100, [108, 96], 'Păstrează paranteza pătrată până termini tot ce e în ea.'),
    e('[(56 : 7 + 2) × 5 − 30] : 4 = ?', 'În rotundă: cincizeci și șase împărțit la șapte, plus doi. Apoi ori cinci, minus treizeci. Paranteza pătrată se împarte la patru. Cât fac?', 5, [20, 10], 'Și în paranteza rotundă, împărțirea vine înaintea adunării.'),
    e('[(48 − 18) : 5 + (7 − 3) × 6] × 10 = ?', 'În paranteza pătrată: patruzeci și opt minus optsprezece, împărțit la cinci, plus șapte minus trei, ori șase. Apoi totul ori zece. Cât fac?', 300, [30, '3 000'], 'Calculează ambele paranteze rotunde, apoi în pătrată întâi împărțirea și înmulțirea.'),
    // de gândire
    e('Care scriere dă 60?', 'Aceleași numere, paranteze puse diferit. Care scriere dă șaizeci?', '[30 − (12 − 2)] × 3', ['30 − (12 − 2) × 3', '(30 − 12 − 2) × 3'], 'Calculează fiecare scriere, din interior spre exterior.'),
    e('Unde pui parantezele ca 2 × 3 + 4 × 5 să dea 70?', 'Unde pui parantezele ca doi ori trei plus patru ori cinci să dea șaptezeci?', '2 × (3 + 4) × 5', ['(2 × 3 + 4) × 5', '2 × 3 + (4 × 5)'], 'Șaptezeci este zece ori șapte, iar șapte este trei plus patru.'),
    e('✏️ 5 cutii a câte 24 de creioane. Se dau 3 cutii și încă 8 creioane. Restul se împart egal la 4 copii. Câte primește un copil?', 'O școală are cinci cutii cu câte douăzeci și patru de creioane. Dă trei cutii și încă opt creioane. Restul se împart în mod egal la patru copii. Câte creioane primește un copil?', 10, [40, 22], 'Scrie: [5 × 24 − (3 × 24 + 8)] : 4.'),
    e('(? − 3) × 4 + 2 = 30. Ce număr lipsește?', 'În paranteză, un număr necunoscut minus trei, ori patru, plus doi, egal treizeci. Ce număr lipsește?', 10, [7, 4], 'Mergi înapoi: ce număr plus doi dă treizeci? Apoi ce număr ori patru dă acel rezultat?'),
  ];
}
