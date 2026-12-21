// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre înmulțirea și împărțirea cu 10, 100, 1 000 – ce știm
// deja (ordinele: fiecare e de zece ori mai mare decât cel din dreapta; factori, produs; deîmpărțit, împărțitor, cât;
// 100 = 10 × 10); înmulțirea (cifrele urcă în tabelul cu clase, zerourile scrise la sfârșit, schimbarea ordinii factorilor);
// împărțirea (cifrele coboară, zerourile șterse, condiția să nu avem rest); zeci, sute și mii întregi; proba împărțirii prin
// înmulțire și a înmulțirii prin împărțire, numărul necunoscut; capcane (zerourile din mijloc, câte zerouri ștergem, zeroul
// din produsul cifrelor); unități de măsură (m, cm, mm, km, kg, g, t, l, ml, lei și bani); „de 100 de ori mai mult/mai puțin”.
// Programa: înmulțirea și împărțirea unui număr cu 10, 100, 1 000. Variantele De bază și Completă:
// cl4-inmultire-impartire-10-100-1000(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-inmultire-impartire-10-100-1000-integral', baza: 'cl4-inmultire-impartire-10-100-1000', titlu: 'Înmulțirea și împărțirea cu 10, 100, 1 000', icon: '💯', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-inmultire-impartire-10-100-1000'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Înmulțim cu 10, 100, 1 000', 'Împărțim la 10, 100, 1 000', 'Zeci, sute și mii întregi', 'Proba și numărul necunoscut', 'Capcane', 'Unități de măsură', 'Aplicăm', 'Fișa lecției'];

// tabelul cu clase: SM ZM UM | S Z U; ordinul 0 = unitățile (dreapta), ordinul 5 = sutele de mii (stânga)
const XO = [522, 452, 382, 242, 172, 102];
const ANTET = [
  { k: 'clM', w: 'clasa miilor', box: true, bg: '#bfdbfe', m: 20, x: 172, y: 50 },
  { k: 'clU', w: 'clasa unităților', box: true, bg: '#bbf7d0', m: 20, x: 452, y: 50 },
  ...['U', 'Z', 'S', 'UM', 'ZM', 'SM'].map((w, o) => ({ k: `h${o}`, w, m: 24, c: '#fde68a', x: XO[o], y: 105 })),
];
// p = prefixul cheilor; cifrele numărului (fiecare cu cheia ei, ca să se mute animat); z = câte zerouri noi stau la sfârșit (galbene)
const tabel = (p, cifre, z = 0) => [
  ...ANTET,
  ...cifre.split('').map((w, i) => ({ k: `${p}${i}`, w, box: true, m: 44, x: XO[cifre.length - 1 - i + z], y: 170 })),
  ...Array.from({ length: z }, (_, j) => ({ k: `${p}z${j}`, w: '0', box: true, m: 44, x: XO[j], y: 170, bg: '#fde68a', lumina: true })),
];
// numele termenilor, sub o înmulțire și sub o împărțire
const termen = (k, w, x, y, alt = {}) => ({ k, w, m: 38, x, y, ...alt });
const eticheta = (k, w, x, y, bg) => ({ k, w, box: true, bg, m: 18, x, y });
const TERMENI = [
  termen('i1', '2 307', 120, 80), termen('i2', '×', 215, 80), termen('i3', '10', 285, 80), termen('i4', '=', 350, 80), termen('i5', '23 070', 470, 80, { c: '#86efac' }),
  eticheta('li1', 'factor', 120, 132, '#bfdbfe'), eticheta('li3', 'factor', 285, 132, '#bfdbfe'), eticheta('li5', 'produs', 470, 132, '#bbf7d0'),
  termen('d1', '23 070', 120, 230), termen('d2', ':', 215, 230), termen('d3', '10', 285, 230), termen('d4', '=', 350, 230), termen('d5', '2 307', 470, 230, { c: '#86efac' }),
  eticheta('ld1', 'deîmpărțit', 120, 282, '#fde68a'), eticheta('ld3', 'împărțitor', 285, 282, '#fde68a'), eticheta('ld5', 'cât', 470, 282, '#bbf7d0'),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre înmulțirea și împărțirea cu zece, cu o sută și cu o mie. Aflăm de ce apar și de ce dispar zerourile, apoi le folosim la unități de măsură și la bani.', s: { obiecte: [{ k: 'sut', e: '💯', m: 110, x: 312, y: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Știu că ori zece adaug un zero. Dar de ce merge trucul ăsta?' },
  { c: 'B', poza: 'arata', t: 'Pentru că fiecare ordin este de zece ori mai mare decât cel din dreapta lui. Hai să ne amintim ce știm deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Zece unități fac o zece, zece zeci fac o sută, zece sute fac o mie. Tot așa, zece mii fac o zece de mii, iar zece zeci de mii fac o sută de mii.', s: { obiecte: ANTET, creta: ['10 U = 1 Z     10 Z = 1 S', '10 S = 1 UM     10 UM = 1 ZM', '10 ZM = 1 SM'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'O sută înseamnă zece ori zece, iar o mie înseamnă zece ori zece ori zece. Deci a înmulți cu o sută înseamnă a înmulți cu zece de două ori.', s: { obiecte: [], creta: ['100 = 10 × 10', '1 000 = 10 × 10 × 10'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Ne amintim și numele numerelor. La înmulțire avem factorii și produsul. La împărțire avem deîmpărțitul, împărțitorul și câtul, adică rezultatul.', s: { obiecte: TERMENI, creta: [] } },
  { c: 'B', q: { text: 'Câte sute are zece mii?', var: ['100', '10', '1 000'], corect: '100', bine: 'Corect! O mie are zece sute, deci zece mii au de zece ori mai multe: o sută de sute.', rau: 'O mie are zece sute. Zece mii au de zece ori mai multe: o sută de sute.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Cum se numește rezultatul împărțirii?', var: ['cât', 'produs', 'împărțitor'], corect: 'cât', bine: 'Bravo! Rezultatul împărțirii este câtul. Rezultatul înmulțirii este produsul.', rau: 'Rezultatul împărțirii se numește cât. Produsul este rezultatul înmulțirii.' } },

  // Înmulțim cu 10, 100, 1 000
  { cap: 2, c: 'B', poza: 'arata', t: 'Scriem două mii trei sute șapte în tabelul cu clase. Urmărește cum se mută fiecare cifră.', s: { obiecte: tabel('a', '2307'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ori zece, fiecare cifră urcă un ordin: unitățile devin zeci, zecile devin sute, sutele devin mii. Locul unităților rămâne gol, iar acolo scriem zero.', s: { obiecte: tabel('a', '2307', 1), creta: ['2 307 × 10 = 23 070'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Ori o sută, cifrele urcă două ordine. La zeci și la unități scriem câte un zero: două sute treizeci de mii șapte sute.', s: { obiecte: tabel('a', '2307', 2), creta: ['2 307 × 100 = 230 700'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Ori o mie, cifrele urcă trei ordine și trec toate în clasa miilor. Luăm un număr mai mic, ca să nu trecem de un milion: patru sute șaizeci și opt ori o mie egal patru sute șaizeci și opt de mii.', s: { obiecte: tabel('b', '468', 3), creta: ['468 × 1 000 = 468 000'], cretaY: 270 } },
  { c: 'C', poza: 'gandeste', t: 'Deci ori zece adaug un zero, ori o sută două zerouri, ori o mie trei zerouri?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Câte zerouri are zece, o sută sau o mie, atâtea zerouri scriem la sfârșitul numărului. Și pentru că putem schimba ordinea factorilor, zece ori un număr dă același produs.', s: { obiecte: [], creta: ['× 10 → un zero', '× 100 → două zerouri', '× 1 000 → trei zerouri', '10 × 795 = 795 × 10 = 7 950'], cretaY: 80 } },
  { c: 'B', q: { text: '7 080 × 100 = ?', rostit: 'Șapte mii optzeci ori o sută. Cât fac?', var: ['708 000', '70 800', '780 000'], corect: '708 000', bine: 'Bravo! Cifrele urcă două ordine, iar zerourile din număr vin cu ele. Adăugăm două zerouri: șapte sute opt mii.', rau: 'Toate cifrele urcă două ordine, cu tot cu zerourile lor. Adăugăm două zerouri la sfârșit: șapte sute opt mii.' }, s: { creta: ['7 080 × 100 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '1 000 × 352 = ?', rostit: 'O mie ori trei sute cincizeci și doi. Cât fac?', var: ['352 000', '35 200', '3 520 000'], corect: '352 000', bine: 'Corect! Ordinea factorilor nu contează: trei sute cincizeci și doi cu trei zerouri, adică trei sute cincizeci și două de mii.', rau: 'O mie ori trei sute cincizeci și doi este la fel cu trei sute cincizeci și doi ori o mie. Adăugăm trei zerouri: trei sute cincizeci și două de mii.' }, s: { creta: ['1 000 × 352 = ?'], cretaY: 150 } },

  // Împărțim la 10, 100, 1 000
  { cap: 3, c: 'B', poza: 'arata', t: 'Împărțirea este operația inversă înmulțirii. Douăzeci și trei de mii șaptezeci împărțit la zece ne duce înapoi de unde am plecat.', s: { obiecte: tabel('a', '2307', 1), creta: ['23 070 : 10 = ?'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Fiecare cifră coboară un ordin, spre dreapta, iar zeroul de la unități dispare. Câtul este două mii trei sute șapte.', s: { obiecte: tabel('a', '2307'), creta: ['23 070 : 10 = 2 307'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Împărțit la o sută, cifrele coboară două ordine și ștergem două zerouri de la sfârșit. Împărțit la o mie, coboară trei ordine și ștergem trei zerouri.', s: { obiecte: [], creta: ['230 700 : 100 = 2 307', '468 000 : 1 000 = 468'], cretaY: 130 } },
  { c: 'B', poza: 'gandeste', t: 'O condiție importantă: deîmpărțitul trebuie să aibă la sfârșit cel puțin atâtea zerouri câte are împărțitorul. Altfel împărțirea are rest, iar pe aceea o învățăm în altă lecție.', s: { creta: ['7 300 : 100 = 73 ✔', '7 350 : 100 ✘ are rest'], cretaY: 130 } },
  { c: 'B', q: { text: '96 000 : 100 = ?', rostit: 'Nouăzeci și șase de mii împărțit la o sută. Cât fac?', var: ['960', '96', '9 600'], corect: '960', bine: 'Corect! Împărțitorul are două zerouri, deci ștergem două zerouri: nouă sute șaizeci.', rau: 'O sută are două zerouri. Ștergem două zerouri de la sfârșit și rămâne nouă sute șaizeci.' }, s: { creta: ['96 000 : 100 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care împărțire se face fără rest?', var: ['54 000 : 1 000', '54 300 : 1 000', '5 430 : 100'], corect: '54 000 : 1 000', bine: 'Bravo! Cincizeci și patru de mii are trei zerouri la sfârșit, câte are și o mie. Câtul este cincizeci și patru.', rau: 'Ne uităm la zerourile de la sfârșit. Doar cincizeci și patru de mii are cel puțin trei zerouri, câte are o mie.' }, s: { creta: [] } },

  // Zeci, sute și mii întregi
  { cap: 4, c: 'B', poza: 'arata', t: 'Trucul merge și cu zeci, sute și mii întregi. Șase ori trei sute: șase ori trei fac optsprezece, apoi adăugăm cele două zerouri. O mie opt sute.', s: { creta: ['6 × 300 = 6 × 3 × 100', '= 18 × 100', '!= 1 800'], cretaY: 110 } },
  { c: 'C', poza: 'gandeste', t: 'Încerc eu: treizeci ori trei mii. Trei ori trei fac nouă. Zerourile: unul de la treizeci și trei de la trei mii, deci patru. Nouăzeci de mii!', s: { creta: ['30 × 3 000 = 3 × 3 × 10 000', '!= 90 000'], cretaY: 120 } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Înmulțim numerele fără zerourile de la sfârșit, apoi scriem la sfârșitul produsului toate zerourile din ambii factori.' },
  { c: 'B', q: { text: '700 × 400 = ?', rostit: 'Șapte sute ori patru sute. Cât fac?', var: ['280 000', '28 000', '2 800 000'], corect: '280 000', bine: 'Bravo! Șapte ori patru fac douăzeci și opt, plus patru zerouri: două sute optzeci de mii.', rau: 'Șapte ori patru fac douăzeci și opt. Fiecare factor are două zerouri, deci adăugăm patru: două sute optzeci de mii.' }, s: { creta: ['700 × 400 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '8 × 90 000 = ?', rostit: 'Opt ori nouăzeci de mii. Cât fac?', var: ['720 000', '72 000', '7 200 000'], corect: '720 000', bine: 'Corect! Opt ori nouă fac șaptezeci și doi, plus patru zerouri: șapte sute douăzeci de mii.', rau: 'Opt ori nouă fac șaptezeci și doi. Nouăzeci de mii are patru zerouri, deci le adăugăm: șapte sute douăzeci de mii.' }, s: { creta: ['8 × 90 000 = ?'], cretaY: 150 } },

  // Proba și numărul necunoscut
  { cap: 5, c: 'B', poza: 'arata', t: 'Cum știm că am împărțit bine? Facem proba. Proba împărțirii se face prin înmulțire: câtul înmulțit cu împărțitorul trebuie să dea deîmpărțitul.', s: { creta: ['85 000 : 100 = 850', 'proba: 850 × 100 = 85 000 ✔'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Și invers, proba înmulțirii o putem face prin împărțire: produsul împărțit la un factor trebuie să dea celălalt factor.', s: { creta: ['63 × 1 000 = 63 000', 'proba: 63 000 : 1 000 = 63 ✔'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Cu aceleași reguli aflăm un număr necunoscut. Un număr ori o sută dă patruzeci și cinci de mii: îl aflăm împărțind la o sută. Un număr împărțit la zece dă trei mii două sute: îl aflăm înmulțind cu zece.', s: { creta: ['? × 100 = 45 000', '? = 45 000 : 100 = 450', '? : 10 = 3 200', '? = 3 200 × 10 = 32 000'], cretaY: 70 } },
  { c: 'B', q: { text: '? × 1 000 = 607 000', rostit: 'Ce număr înmulțit cu o mie dă șase sute șapte mii?', var: ['607', '67', '6 070'], corect: '607', bine: 'Corect! Împărțim la o mie: ștergem trei zerouri de la sfârșit și rămâne șase sute șapte.', rau: 'Factorul necunoscut îl aflăm prin împărțire. Șase sute șapte mii împărțit la o mie: ștergem trei zerouri, rămâne șase sute șapte.' }, s: { creta: ['? × 1 000 = 607 000'], cretaY: 150 } },
  { c: 'B', q: { text: '? : 100 = 908', rostit: 'Ce număr împărțit la o sută dă nouă sute opt?', var: ['90 800', '9 080', '908 000'], corect: '90 800', bine: 'Bravo! Deîmpărțitul se află prin înmulțire: nouă sute opt ori o sută egal nouăzeci de mii opt sute.', rau: 'Deîmpărțitul este câtul ori împărțitorul: nouă sute opt ori o sută. Adăugăm două zerouri: nouăzeci de mii opt sute.' }, s: { creta: ['? : 100 = 908'], cretaY: 150 } },

  // Capcane
  { cap: 6, c: 'B', poza: 'gandeste', t: 'Prima capcană: zerourile din mijlocul numărului. La șaizeci de mii nouă sute împărțit la o sută, ștergem doar zerourile de la sfârșit. Zeroul dintre șase și nouă rămâne.', s: { creta: ['60 900 : 100 = 609 ✔', '60 900 : 100 = 69 ✘'], cretaY: 130 } },
  { c: 'B', q: { text: '305 000 : 1 000 = ?', rostit: 'Trei sute cinci mii împărțit la o mie. Cât fac?', var: ['305', '35', '3 050'], corect: '305', bine: 'Perfect! Ștergem cele trei zerouri de la sfârșit, iar zeroul din mijloc rămâne: trei sute cinci.', rau: 'Ștergem numai cele trei zerouri de la sfârșit. Zeroul dintre trei și cinci rămâne: trei sute cinci.' }, s: { creta: ['305 000 : 1 000 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: ștergem exact atâtea zerouri câte are împărțitorul, nu pe toate. Optzeci de mii împărțit la zece nu dă opt, ci opt mii.', s: { creta: ['80 000 : 10 = 8 000 ✔', '80 000 : 10 = 8 ✘'], cretaY: 130 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: produsul cifrelor are deja un zero. Cincizeci ori patru sute: cinci ori patru fac douăzeci, cu zeroul lui. Îl păstrăm și adăugăm încă trei zerouri: douăzeci de mii.', s: { creta: ['50 × 400 = 5 × 4 × 1 000', '= 20 × 1 000', '!= 20 000'], cretaY: 110 } },
  { c: 'B', q: { text: '25 × 4 000 = ?', rostit: 'Douăzeci și cinci ori patru mii. Cât fac?', var: ['100 000', '10 000', '1 000 000'], corect: '100 000', bine: 'Excelent! Douăzeci și cinci ori patru fac o sută, cu cele două zerouri ale ei. Adăugăm încă trei: o sută de mii.', rau: 'Douăzeci și cinci ori patru fac o sută. Păstrăm zerourile din o sută și adăugăm cele trei zerouri din patru mii: o sută de mii.' }, s: { creta: ['25 × 4 000 = ?'], cretaY: 150 } },

  // Unități de măsură
  { cap: 7, c: 'B', poza: 'arata', t: 'Zece, o sută și o mie apar des la unitățile de măsură. Un metru are zece decimetri, o sută de centimetri și o mie de milimetri. Un kilometru are o mie de metri.', s: { obiecte: [{ k: 'rigla', e: '📏', m: 64, x: 160, y: 70 }, { k: 'drum', e: '🛣️', m: 64, x: 464, y: 70 }], creta: ['1 m = 10 dm = 100 cm = 1 000 mm', '1 km = 1 000 m'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Un kilogram are o mie de grame, iar o tonă are o mie de kilograme. Un litru are o mie de mililitri. Iar un leu are o sută de bani.', s: { obiecte: [{ k: 'cantar', e: '⚖️', m: 56, x: 110, y: 70 }, { k: 'camion', e: '🚛', m: 56, x: 250, y: 70 }, { k: 'sticla', e: '🥛', m: 56, x: 390, y: 70 }, { k: 'bani', e: '🪙', m: 56, x: 520, y: 70 }], creta: ['1 kg = 1 000 g', '1 t = 1 000 kg', '1 l = 1 000 ml', '1 leu = 100 de bani'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Din unitatea mare în cea mică, înmulțim, pentru că obținem mai multe bucăți mici. Din unitatea mică în cea mare, împărțim. Șapte kilometri au șapte mii de metri. Treizeci și patru de mii de grame fac treizeci și patru de kilograme.', s: { obiecte: [], creta: ['mare → mică: înmulțim', 'mică → mare: împărțim', '7 km = 7 × 1 000 m = 7 000 m', '34 000 g = 34 000 : 1 000 kg = 34 kg'], cretaY: 80 } },
  { c: 'B', q: { text: '🚂 Un tren parcurge 240 km. Câți metri parcurge?', rostit: 'Un tren parcurge două sute patruzeci de kilometri. Câți metri parcurge?', var: ['240 000 m', '24 000 m', '2 400 m'], corect: '240 000 m', bine: 'Bravo! Din kilometri în metri înmulțim cu o mie: două sute patruzeci de mii de metri.', rau: 'Un kilometru are o mie de metri. Două sute patruzeci ori o mie egal două sute patruzeci de mii de metri.' }, s: { obiecte: [{ k: 'tren', e: '🚂', m: 90, x: 312, y: 110 }], creta: ['240 km = ? m'], cretaY: 230 } },
  { c: 'B', q: { text: 'Câți lei fac 3 500 de bani?', rostit: 'Câți lei fac trei mii cinci sute de bani?', var: ['35', '350', '3 500'], corect: '35', bine: 'Corect! Din bani în lei împărțim la o sută: treizeci și cinci de lei.', rau: 'Un leu are o sută de bani. Din unitatea mică în cea mare împărțim: trei mii cinci sute împărțit la o sută fac treizeci și cinci.' }, s: { obiecte: [{ k: 'bani', e: '🪙', m: 90, x: 312, y: 110 }], creta: ['3 500 de bani = ? lei'], cretaY: 230 } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'În probleme apar și expresiile de zece ori mai mult sau de o sută de ori mai puțin. De câteva ori mai mult înseamnă înmulțire, iar de câteva ori mai puțin înseamnă împărțire.', s: { obiecte: [], creta: ['de 10 ori mai mult → × 10', 'de 100 de ori mai puțin → : 100'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'O problemă. O familie a cules din grădină patru sute de kilograme de mere. O livadă mare a dat de o sută de ori mai multe mere. Câte kilograme a dat livada? Și câte tone înseamnă asta?', s: { obiecte: [{ k: 'mar', e: '🍎', l: 'grădina: 400 kg', m: 80, x: 190, y: 110, cls: 'ingust' }, { k: 'livada', e: '🌳', l: 'livada: de 100 de ori mai mult', m: 80, x: 434, y: 110, cls: 'ingust' }], creta: [] } },
  { c: 'B', q: { text: 'Câte kilograme de mere a dat livada?', var: ['40 000', '4 000', '500'], corect: '40 000', bine: 'Bravo! De o sută de ori mai mult înseamnă ori o sută: patru sute ori o sută egal patruzeci de mii de kilograme.', rau: 'De o sută de ori mai mult înseamnă înmulțit cu o sută, nu adunat. Patru sute ori o sută egal patruzeci de mii.' }, s: { creta: ['400 × 100 = ?'], cretaY: 250 } },
  { c: 'B', q: { text: 'Câte tone înseamnă 40 000 kg?', rostit: 'Câte tone înseamnă patruzeci de mii de kilograme?', var: ['40', '400', '4'], corect: '40', bine: 'Corect! O tonă are o mie de kilograme, deci împărțim la o mie: patruzeci de tone.', rau: 'Din kilograme în tone împărțim la o mie. Patruzeci de mii împărțit la o mie fac patruzeci de tone.' }, s: { creta: ['400 × 100 = 40 000 kg', '40 000 kg = ? t'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Ori zece, o sută sau o mie, cifrele urcă și adaug zerouri. Împărțit la ele, cifrele coboară și șterg zerouri de la sfârșit. Iar proba îmi arată dacă am lucrat bine.', s: { obiecte: [], creta: ['!40 000 kg = 40 t'], cretaY: 150 } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Ori 10 adăugăm un zero, ori 100 două, ori 1 000 trei: cifrele urcă.', 'Împărțit la 10, 100, 1 000 ștergem tot atâtea zerouri de la sfârșit.', 'Zerourile din mijloc rămân: 60 900 împărțit la 100 fac 609.', 'Cu zeci, sute, mii întregi: înmulțim cifrele, apoi scriem toate zerourile.', 'Proba împărțirii: câtul ori împărțitorul dă deîmpărțitul.', 'Din unitatea mare în cea mică înmulțim; din cea mică în cea mare împărțim.', '1 km = 1 000 m; 1 kg = 1 000 g; 1 t = 1 000 kg; 1 leu = 100 de bani.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Deîmpărțit: numărul pe care îl împărțim.', 'Împărțitor: numărul la care împărțim.', 'Cât: rezultatul împărțirii.', 'Ordin: locul unei cifre (unități, zeci, sute, mii…).', 'Unitate de măsură: metrul, kilogramul, litrul, leul.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Fiecare ordin este de 10 ori mai mare decât cel din dreapta lui: 10 unități = 1 zece, 10 zeci = 1 sută, 10 sute = 1 mie.',
    'Ori 10, 100, 1 000: cifrele urcă 1, 2, 3 ordine; scriem la sfârșit 1, 2, 3 zerouri. 2 307 × 100 = 230 700.',
    'Împărțit la 10, 100, 1 000: ștergem de la sfârșit 1, 2, 3 zerouri (doar dacă le are). 468 000 : 1 000 = 468.',
    'Zerourile din mijlocul numărului rămân: 60 900 : 100 = 609.',
    'Cu zeci, sute, mii întregi: 30 × 3 000 → 3 × 3 = 9, apoi scriem 4 zerouri: 90 000.',
    'Proba împărțirii se face prin înmulțire: 850 × 100 = 85 000.',
    'Unități: 1 m = 100 cm = 1 000 mm; 1 km = 1 000 m; 1 kg = 1 000 g; 1 t = 1 000 kg; 1 l = 1 000 ml; 1 leu = 100 de bani.',
    'Din unitatea mare în cea mică înmulțim; din cea mică în cea mare împărțim.',
  ],
  cuvinte: [
    { cuvant: 'deîmpărțit', sens: 'numărul care se împarte' },
    { cuvant: 'împărțitor', sens: 'numărul la care se împarte' },
    { cuvant: 'cât', sens: 'rezultatul împărțirii' },
    { cuvant: 'produs', sens: 'rezultatul înmulțirii' },
    { cuvant: 'ordin', sens: 'locul unei cifre în număr: unități, zeci, sute, mii…' },
  ],
  intrebari: [
    { q: 'Calculează: 4 090 × 100 și 70 200 : 100.', r: '409 000 și 702' },
    { q: 'Câți metri au 15 km?', r: '15 000 m (15 × 1 000)' },
    { q: 'Ce număr înmulțit cu 1 000 dă 830 000?', r: '830 (830 000 : 1 000)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ori zece, o sută sau o mie adaugi unul, două sau trei zerouri. Împărțit la ele, ștergi tot atâtea zerouri de la sfârșit.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('6 080 × 10 = ?', 'Șase mii optzeci ori zece. Cât fac?', '60 800', ['68 000', '608 000'], 'Ori zece, adaugă un zero. Zeroul din mijloc rămâne la locul lui.'),
    e('13 × 1 000 = ?', 'Treisprezece ori o mie. Cât fac?', '13 000', ['1 300', '130 000'], 'Ori o mie, adaugă trei zerouri.'),
    e('74 000 : 100 = ?', 'Șaptezeci și patru de mii împărțit la o sută. Cât fac?', '740', ['74', '7 400'], 'Împărțit la o sută, șterge două zerouri.'),
    e('Câte zeci are o sută?', null, '10', ['100', '1'], 'Zece zeci fac o sută.'),
    e('5 600 : 10 = ?', 'Cinci mii șase sute împărțit la zece. Cât fac?', '560', ['56', '56 000'], 'Împărțit la zece, șterge un singur zero.'),
    // mediu
    e('800 × 90 = ?', 'Opt sute ori nouăzeci. Cât fac?', '72 000', ['7 200', '720 000'], 'Opt ori nouă, apoi adaugă toate zerourile din ambii factori.'),
    e('500 400 : 100 = ?', 'Cinci sute de mii patru sute împărțit la o sută. Cât fac?', '5 004', ['54', '5 040'], 'Șterge doar cele două zerouri de la sfârșit. Zerourile din mijloc rămân.'),
    e('? : 1 000 = 70', 'Ce număr împărțit la o mie dă șaptezeci?', '70 000', ['7 000', '700 000'], 'Fă proba: câtul ori împărțitorul dă deîmpărțitul. Șaptezeci ori o mie.'),
    e('9 kg = ? g', 'Câte grame au nouă kilograme?', '9 000 g', ['900 g', '90 g'], 'Un kilogram are o mie de grame: înmulțește cu o mie.'),
    e('6 000 ml = ? l', 'Câți litri înseamnă șase mii de mililitri?', '6 l', ['60 l', '600 l'], 'Din mililitri în litri împarți la o mie.'),
    // de gândire
    e('50 × 2 000 = ?', 'Cincizeci ori două mii. Cât fac?', '100 000', ['10 000', '1 000 000'], 'Cinci ori doi fac zece, cu zeroul lui. Apoi mai adaugi patru zerouri.'),
    e('🚲 Ana a pedalat 6 km și încă 250 m. Câți metri în total?', 'Ana a pedalat șase kilometri și încă două sute cincizeci de metri. Câți metri a pedalat în total?', '6 250 m', ['256 m', '8 500 m'], 'Transformă întâi kilometrii în metri: un kilometru are o mie de metri.'),
    e('Ce număr este de 100 de ori mai mic decât 47 000?', 'Ce număr este de o sută de ori mai mic decât patruzeci și șapte de mii?', '470', ['47', '4 700'], 'De o sută de ori mai mic înseamnă împărțit la o sută.'),
    e('🍫 O ciocolată costă 850 de bani. Cât costă 100 de ciocolate, în lei?', 'O ciocolată costă opt sute cincizeci de bani. Cât costă o sută de ciocolate, în lei?', '850 de lei', ['85 de lei', '8 500 de lei'], 'O sută de ciocolate costă optzeci și cinci de mii de bani. Un leu are o sută de bani.'),
  ];
}
