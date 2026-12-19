// Matematică, clasa a IV-a (varianta Completă): Ordinea efectuării operațiilor cu paranteze rotunde și pătrate, pe larg:
// operațiile de ordinul întâi și de ordinul al doilea, de ce avem nevoie de paranteze pătrate, din interior spre exterior,
// mai multe paranteze rotunde într-o paranteză pătrată, ordinea din interiorul parantezelor, rescrierea întregului exercițiu
// la fiecare etapă, verificarea prin probă, capcanele (ștergem rotunda necalculată, ștergem pătrata prea devreme, uităm
// ordinea din paranteză, parantezele care nu schimbă nimic), rolul parantezelor asupra rezultatului final, o problemă
// scrisă ca un singur exercițiu. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-ordinea-operatiilor-complet', baza: 'cl4-ordinea-operatiilor', titlu: 'Ordinea operațiilor: paranteze rotunde și pătrate', icon: '🪆', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-ordinea-operatiilor-paranteze'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ORDINE = [
  { k: 'o1', w: 'ordinul întâi', l: 'adunarea +   scăderea −', box: true, bg: '#bbf7d0', m: 28, x: 170, y: 130 },
  { k: 'o2', w: 'ordinul al doilea', l: 'înmulțirea ×   împărțirea :', box: true, bg: '#bfdbfe', m: 28, x: 454, y: 130 },
];
// scara cu patru trepte; `lum` = treapta la care suntem
const TREPTE = [['1. ( ) rotunde', '#fde68a'], ['2. [ ] pătrate', '#fbcfe8'], ['3. ordinul al doilea: × și :', '#bfdbfe'], ['4. ordinul întâi: + și −', '#bbf7d0']];
const scara = (lum = 0) => [
  ...TREPTE.map(([w, bg], i) => ({ k: `tr${i + 1}`, w, box: true, bg, m: 22, x: 150 + i * 100, y: 330 - i * 78, lumina: lum === i + 1 })),
  { k: 'stea', e: '🏁', m: 50, x: 580, y: 40 },
];
// enunțul problemei, rând cu rând
const enunt = (p, randuri, y = 45, dy = 48) => randuri.map((w, i) => ({ k: `${p}${i}`, w, box: true, bg: '#fef3c7', m: 20, x: 312, y: y + i * dy }));
const CAIETE = enunt('c', ['📦 O librărie primește 8 cutii cu câte 45 de caiete.', 'Vinde 3 cutii întregi și încă 15 caiete.', 'Restul îl așază în mod egal pe 5 rafturi.', 'Câte caiete pune pe un raft?']);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg ordinea efectuării operațiilor cu paranteze rotunde și pătrate. Vedem cum lucrăm din interior spre exterior, ce rol are fiecare paranteză și cum scriem o problemă într-un singur exercițiu.' },
  { c: 'C', poza: 'gandeste', t: 'Parantezele rotunde le știu din clasa a treia. De ce mai avem nevoie și de altele?' },
  { c: 'B', poza: 'arata', t: 'Răspund imediat, dar întâi să ne amintim. Adunarea și scăderea sunt operații de ordinul întâi. Înmulțirea și împărțirea sunt operații de ordinul al doilea și se fac înaintea celor de ordinul întâi.', s: { obiecte: ORDINE, creta: [] } },
  { c: 'B', q: { text: '120 − 8 × 12 : 4 = ?', rostit: 'O sută douăzeci minus opt ori doisprezece împărțit la patru. Cât fac?', var: [96, 336, 24], corect: 96, bine: 'Bravo! Ordinul al doilea, de la stânga la dreapta: opt ori doisprezece egal nouăzeci și șase, împărțit la patru egal douăzeci și patru. Apoi o sută douăzeci minus douăzeci și patru egal nouăzeci și șase.', rau: 'Întâi ordinul al doilea, de la stânga la dreapta: opt ori doisprezece egal nouăzeci și șase, împărțit la patru egal douăzeci și patru. La final, o sută douăzeci minus douăzeci și patru egal nouăzeci și șase.' }, s: { obiecte: [], creta: ['120 − 8 × 12 : 4 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Acum răspunsul. Uite un exercițiu cu o paranteză înăuntrul altei paranteze. Scris numai cu paranteze rotunde, ochiul se încurcă: care se deschide și care se închide? De aceea, paranteza de afară o scriem cu paranteze pătrate.', s: { creta: ['((8 + 4) × 3 − 6) : 5', '[(8 + 4) × 3 − 6] : 5'], cretaY: 120 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Parantezele rotunde stau înăuntru, iar parantezele pătrate le cuprind. Ordinea are patru trepte: rotundele, pătratele, apoi ordinul al doilea și la final ordinul întâi.', s: { obiecte: scara(), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Lucrăm pas cu pas. Întâi paranteza rotundă: opt plus patru egal doisprezece. Rescriem tot exercițiul și păstrăm paranteza pătrată, pentru că în ea mai sunt operații.', s: { obiecte: [], creta: ['[(8 + 4) × 3 − 6] : 5', '= [12 × 3 − 6] : 5'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Acum paranteza pătrată, cu ordinea ei: doisprezece ori trei egal treizeci și șase, apoi treizeci și șase minus șase egal treizeci. Abia acum dispare paranteza pătrată. La final, treizeci împărțit la cinci egal șase.', s: { creta: ['[(8 + 4) × 3 − 6] : 5', '= [12 × 3 − 6] : 5', '= [36 − 6] : 5', '= 30 : 5', '!= 6'] } },
  { c: 'B', q: { text: '7 × [50 − (6 + 4) × 3] = ?', rostit: 'Șapte ori paranteza pătrată. În ea: cincizeci minus, în rotundă, șase plus patru, apoi ori trei. Cât fac?', var: [140, 840, 20], corect: 140, bine: 'Excelent! Rotunda: zece. În pătrată, întâi zece ori trei egal treizeci, apoi cincizeci minus treizeci egal douăzeci. La final, șapte ori douăzeci egal o sută patruzeci.', rau: 'Rotunda dă zece. În pătrată, înmulțirea vine înaintea scăderii: zece ori trei egal treizeci, cincizeci minus treizeci egal douăzeci. Apoi șapte ori douăzeci egal o sută patruzeci.' }, s: { creta: ['7 × [50 − (6 + 4) × 3] = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Într-o paranteză pătrată pot sta mai multe paranteze rotunde. Le calculăm pe toate, de la stânga la dreapta: patruzeci minus șaisprezece egal douăzeci și patru, iar trei plus cinci egal opt.', s: { creta: ['[(40 − 16) : 6 + (3 + 5) × 2] × 10', '= [24 : 6 + 8 × 2] × 10'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'În paranteza pătrată: douăzeci și patru împărțit la șase egal patru, opt ori doi egal șaisprezece, iar patru plus șaisprezece egal douăzeci. Douăzeci ori zece egal două sute.', s: { creta: ['[(40 − 16) : 6 + (3 + 5) × 2] × 10', '= [24 : 6 + 8 × 2] × 10', '= [4 + 16] × 10', '= 20 × 10', '!= 200'] } },
  { c: 'B', q: { text: '[(15 + 9) : (11 − 5)] × 25 = ?', rostit: 'În paranteza pătrată sunt două paranteze rotunde: cincisprezece plus nouă, împărțit la unsprezece minus cinci. Apoi totul ori douăzeci și cinci. Cât fac?', var: [100, 4, 150], corect: 100, bine: 'Bravo! Rotundele: douăzeci și patru și șase. În pătrată: douăzeci și patru împărțit la șase egal patru. Patru ori douăzeci și cinci egal o sută.', rau: 'Calculăm ambele rotunde: douăzeci și patru și șase. Douăzeci și patru împărțit la șase egal patru. Nu te opri aici: patru ori douăzeci și cinci egal o sută.' }, s: { creta: ['[(15 + 9) : (11 − 5)] × 25 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'gandeste', t: 'Un lucru despre scriere: parantezele pătrate le folosim doar când cuprind paranteze rotunde. Dacă exercițiul are o singură paranteză, aceea este rotundă.' },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum conduci tu, iar eu doar te ajut. Avem nouă sute minus paranteza pătrată împărțită la patru. În paranteza pătrată: douăzeci și cinci ori, în rotundă, treizeci și doi minus optsprezece, plus cincizeci. Cu ce începi?', s: { creta: ['900 − [25 × (32 − 18) + 50] : 4'], cretaY: 70 } },
  { c: 'C', poza: 'gandeste', t: 'Cu paranteza rotundă: treizeci și doi minus optsprezece egal paisprezece. Rescriu tot exercițiul.', s: { creta: ['900 − [25 × (32 − 18) + 50] : 4', '= 900 − [25 × 14 + 50] : 4'] } },
  { c: 'B', q: { text: '25 × 14 = ?', rostit: 'În paranteza pătrată, întâi înmulțirea. Douăzeci și cinci ori paisprezece. Cât fac?', var: [350, 300, 340], corect: 350, bine: 'Corect! Douăzeci și cinci ori zece egal două sute cincizeci, douăzeci și cinci ori patru egal o sută, împreună trei sute cincizeci.', rau: 'Desfacem paisprezece în zece și patru. Douăzeci și cinci ori zece egal două sute cincizeci, douăzeci și cinci ori patru egal o sută. Împreună: trei sute cincizeci.' } },
  { c: 'C', poza: 'bucuros', t: 'Trei sute cincizeci plus cincizeci egal patru sute. Patru sute împărțit la patru egal o sută. Nouă sute minus o sută egal opt sute!', s: { creta: ['900 − [25 × (32 − 18) + 50] : 4', '= 900 − [350 + 50] : 4', '= 900 − 400 : 4', '= 900 − 100', '!= 800'] } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Cum verificăm? Facem proba fiecărei operații. La împărțire, o sută ori patru trebuie să dea patru sute. La scădere, opt sute plus o sută trebuie să dea nouă sute.', s: { creta: ['proba: 100 × 4 = 400 ✓', 'proba: 800 + 100 = 900 ✓', 'proba: 350 : 25 = 14 ✓'], cretaY: 110 } },
  { c: 'B', q: { text: '[(48 : 6 + 2) × 5 − 30] : 4 = ?', rostit: 'Încă unul. În paranteza rotundă: patruzeci și opt împărțit la șase, plus doi. Apoi ori cinci, minus treizeci, iar paranteza pătrată împărțită la patru. Cât fac?', var: [5, 20, 0], corect: 5, bine: 'Bravo! În rotundă, împărțirea e prima: opt plus doi egal zece. În pătrată: zece ori cinci egal cincizeci, minus treizeci, douăzeci. Douăzeci împărțit la patru egal cinci.', rau: 'În rotundă, întâi patruzeci și opt împărțit la șase egal opt, apoi plus doi, zece. În pătrată: zece ori cinci minus treizeci egal douăzeci. Douăzeci împărțit la patru egal cinci.' }, s: { creta: ['[(48 : 6 + 2) × 5 − 30] : 4 = ?'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ștergem paranteza rotundă fără s-o calculăm. La doi ori, în pătrată, treizeci minus, în rotundă, patru plus șase, cine șterge rotunda face treizeci minus patru plus șase. Corect este treizeci minus zece.', s: { creta: ['2 × [30 − (4 + 6)]', 'greșit: 2 × [30 − 4 + 6] = 2 × 32 = 64 ✗', 'corect: 2 × [30 − 10] = 2 × 20 = 40 ✓'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ștergem prea devreme paranteza pătrată. Cât timp în ea mai sunt operații, o păstrăm. Altfel, ce trebuia scăzut tot o dată se scade doar pe bucăți.', s: { creta: ['80 − [20 + 3 × (9 − 4)]', '= 80 − [20 + 3 × 5]', 'greșit: = 80 − 20 + 15 = 75 ✗', 'corect: = 80 − [20 + 15] = 80 − 35 = 45 ✓'], cretaY: 70 } },
  { c: 'B', q: { text: '96 : [4 × (5 − 3)] = ?', rostit: 'Nouăzeci și șase împărțit la paranteza pătrată. În ea: patru ori, în rotundă, cinci minus trei. Cât fac?', var: [12, 48, 6], corect: 12, bine: 'Bravo! Paranteza pătrată ține împreună patru ori doi, adică opt. Nouăzeci și șase împărțit la opt egal doisprezece.', rau: 'Paranteza pătrată arată că împărțim la tot ce e în ea: patru ori doi egal opt. Nouăzeci și șase împărțit la opt egal doisprezece. Patruzeci și opt iese doar dacă ștergi paranteza.' }, s: { creta: ['96 : [4 × (5 − 3)] = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: în paranteză uităm de ordinul operațiilor. Și înăuntru, înmulțirea și împărțirea vin înaintea adunării și scăderii.', s: { creta: ['[10 + 6 × (7 − 2)] : 4', '= [10 + 6 × 5] : 4', 'greșit: [16 × 5] : 4 = 80 : 4 = 20 ✗', 'corect: [10 + 30] : 4 = 40 : 4 = 10 ✓'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: credem că parantezele schimbă mereu rezultatul. La cinci plus, în paranteză, trei ori patru, înmulțirea se făcea oricum prima. Parantezele contează doar când schimbă ordinea obișnuită.', s: { creta: ['5 + (3 × 4) = 5 + 3 × 4 = 17', '(5 + 3) × 4 = 32'], cretaY: 130 } },
  { c: 'B', q: { text: 'Schimbă paranteza rezultatul? 7 + (8 × 5)', rostit: 'Șapte plus, în paranteză, opt ori cinci. Schimbă paranteza rezultatul?', var: ['nu, rămâne patruzeci și șapte', 'da, devine șaptezeci și cinci'], corect: 'nu, rămâne patruzeci și șapte', bine: 'Corect! Înmulțirea se face oricum prima: opt ori cinci egal patruzeci, plus șapte, patruzeci și șapte. Paranteza de aici nu schimbă nimic.', rau: 'Șaptezeci și cinci ar ieși cu paranteza la șapte plus opt. Aici paranteza cuprinde înmulțirea, care se face oricum prima, deci rezultatul rămâne patruzeci și șapte.' }, s: { creta: ['7 + (8 × 5) = ?', '7 + 8 × 5 = ?'], cretaY: 130 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o problemă. O librărie primește opt cutii cu câte patruzeci și cinci de caiete. Vinde trei cutii întregi și încă cincisprezece caiete. Restul îl așază în mod egal pe cinci rafturi. Câte caiete pune pe un raft?', s: { obiecte: CAIETE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Scriem tot drumul într-un singur exercițiu. Caietele vândute, trei ori patruzeci și cinci plus cincisprezece, stau în paranteza rotundă. Ce rămâne stă în paranteza pătrată, pentru că abia apoi împărțim la cinci.', s: { creta: ['[8 × 45 − (3 × 45 + 15)] : 5'], cretaY: 260 } },
  { c: 'B', q: { text: '[8 × 45 − (3 × 45 + 15)] : 5 = ?', rostit: 'Calculează exercițiul problemei. Câte caiete sunt pe un raft?', var: [42, 48, 210], corect: 42, bine: 'Corect! Rotunda: o sută treizeci și cinci plus cincisprezece egal o sută cincizeci. Pătrata: trei sute șaizeci minus o sută cincizeci egal două sute zece. Două sute zece împărțit la cinci egal patruzeci și doi de caiete.', rau: 'Rotunda dă o sută cincizeci de caiete vândute. Pătrata: trei sute șaizeci minus o sută cincizeci egal două sute zece. Împărțim la cinci rafturi: patruzeci și doi.' } },
  { c: 'B', q: { text: 'Care scriere dă 96?', rostit: 'Aceleași numere, aceleași semne, paranteze puse diferit. Care scriere dă nouăzeci și șase?', var: ['scrierea A', 'scrierea B', 'scrierea C'], corect: 'scrierea C', bine: 'Bravo! Rotunda: doisprezece minus patru egal opt. Pătrata: patruzeci minus opt egal treizeci și doi. Treizeci și doi ori trei egal nouăzeci și șase.', rau: 'Calculează fiecare scriere. Doar la C scădem întâi opt din patruzeci și abia apoi înmulțim cu trei: treizeci și doi ori trei egal nouăzeci și șase.' }, s: { obiecte: [], creta: ['A: (40 − 12 − 4) × 3', 'B: 40 − (12 − 4) × 3', 'C: [40 − (12 − 4)] × 3'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Trei scrieri, trei rezultate: șaptezeci și doi, șaisprezece și nouăzeci și șase. Parantezele rotunde și pătrate hotărăsc ordinea, deci hotărăsc și rezultatul final.', s: { creta: ['A: (40 − 12 − 4) × 3 = 72', 'B: 40 − (12 − 4) × 3 = 16', 'C: [40 − (12 − 4)] × 3 = 96'] } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu: rotundele întâi, apoi pătratele, apoi restul. La fiecare pas rescriu tot exercițiul și la final fac proba.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce am învățat despre ordinea operațiilor.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ordinea operațiilor cu paranteze', randuri: ['Ordinul întâi: adunarea și scăderea. Ordinul al doilea: înmulțirea și împărțirea.', 'Întâi parantezele rotunde, apoi parantezele pătrate, apoi restul.', 'În orice paranteză: întâi ordinul al doilea, apoi ordinul întâi.', 'Operațiile de același ordin, de la stânga la dreapta.', 'La fiecare etapă rescriem tot exercițiul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întâi parantezele rotunde, apoi cele pătrate, apoi ordinul al doilea, la final ordinul întâi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('4 × [15 − (3 + 7)] = ?', 'Patru ori paranteza pătrată. În ea: cincisprezece minus, în rotundă, trei plus șapte. Cât fac?', 20, [50, 64]),
    b('[(20 + 16) : 4 + 1] × 3 = ?', 'În paranteza pătrată: douăzeci plus șaisprezece, în rotundă, împărțit la patru, plus unu. Apoi totul ori trei. Cât fac?', 30, [12, 27]),
    b('Ce calculăm primul în 50 − [6 × (9 − 4)]?', 'Ce calculăm primul în exercițiul cincizeci minus, în paranteza pătrată, șase ori, în rotundă, nouă minus patru?', '9 − 4', ['6 × 9', '50 − 6'], 'Lucrăm din interior spre exterior: parantezele rotunde sunt primele.'),
    // mediu
    e('200 − [12 × (25 − 17) + 4] = ?', 'Două sute minus paranteza pătrată. În ea: doisprezece ori, în rotundă, douăzeci și cinci minus șaptesprezece, plus patru. Cât fac?', 100, [108, 96], 'Păstrează paranteza pătrată până termini tot ce e în ea.'),
    e('[(72 : 8 + 6) × 4 − 20] : 8 = ?', 'În rotundă: șaptezeci și doi împărțit la opt, plus șase. Apoi ori patru, minus douăzeci. Paranteza pătrată se împarte la opt. Cât fac?', 5, [10, 40], 'Și în paranteza rotundă, împărțirea vine înaintea adunării.'),
    e('[(35 − 15) : 4 + (9 − 2) × 5] × 10 = ?', 'În paranteza pătrată: treizeci și cinci minus cincisprezece, împărțit la patru, plus nouă minus doi, ori cinci. Apoi totul ori zece. Cât fac?', 400, [600, 40], 'Calculează ambele paranteze rotunde, apoi în pătrată întâi împărțirea și înmulțirea.'),
    // de gândire
    e('🎭 Un teatru are 18 rânduri cu câte 25 de locuri. 9 rânduri sunt pline, iar în rest s-au ocupat 60 de locuri. Locurile libere se împart egal la 3 școli. Câte locuri primește o școală?', 'Un teatru are optsprezece rânduri cu câte douăzeci și cinci de locuri. Nouă rânduri sunt pline, iar în rest s-au ocupat șaizeci de locuri. Locurile libere se împart în mod egal la trei școli. Câte locuri primește o școală?', 55, [95, 165], 'Locurile ocupate stau în paranteza rotundă, cele libere în paranteza pătrată, apoi împarți la trei.'),
    e('[(? + 4) × 5 − 10] : 10 = 4. Ce număr lipsește?', 'În paranteza pătrată: un număr necunoscut plus patru, în rotundă, ori cinci, minus zece. Totul împărțit la zece dă patru. Ce număr lipsește?', 6, [10, 2], 'Mergi înapoi: ce număr împărțit la zece dă patru? Ce număr minus zece dă acel rezultat? Și tot așa.'),
  ];
}
