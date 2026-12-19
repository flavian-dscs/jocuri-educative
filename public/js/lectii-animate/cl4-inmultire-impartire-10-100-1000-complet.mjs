// Matematică, clasa a IV-a (varianta Completă): Înmulțirea și împărțirea cu 10, 100, 1 000 până la 1 000 000, pe larg: de ce apar
// și de ce dispar zerourile (ordinele), termenii (factori, produs; deîmpărțit, împărțitor, cât), cifrele care urcă și coboară în
// tabelul cu clase, când se poate împărți fără rest, înmulțirea cu zeci, sute și mii întregi, proba împărțirii prin înmulțire,
// capcanele (zerourile din mijloc, câte zerouri ștergem, zeroul din produsul cifrelor), transformări de unități (km, kg, t, lei)
// și „de 100 de ori mai puțin”. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-inmultire-impartire-10-100-1000-complet', baza: 'cl4-inmultire-impartire-10-100-1000', titlu: 'Înmulțirea și împărțirea cu 10, 100, 1 000', icon: '💯', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-inmultire-impartire-10-100-1000'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
  termen('i1', '3 452', 120, 80), termen('i2', '×', 215, 80), termen('i3', '10', 285, 80), termen('i4', '=', 350, 80), termen('i5', '34 520', 470, 80, { c: '#86efac' }),
  eticheta('li1', 'factor', 120, 132, '#bfdbfe'), eticheta('li3', 'factor', 285, 132, '#bfdbfe'), eticheta('li5', 'produs', 470, 132, '#bbf7d0'),
  termen('d1', '34 520', 120, 230), termen('d2', ':', 215, 230), termen('d3', '10', 285, 230), termen('d4', '=', 350, 230), termen('d5', '3 452', 470, 230, { c: '#86efac' }),
  eticheta('ld1', 'deîmpărțit', 120, 282, '#fde68a'), eticheta('ld3', 'împărțitor', 285, 282, '#fde68a'), eticheta('ld5', 'cât', 470, 282, '#bbf7d0'),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi înmulțim și împărțim numere până la un milion cu zece, cu o sută și cu o mie. Aflăm de ce apar și de ce dispar zerourile, apoi le folosim la kilometri, kilograme și bani.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că ori zece adaug un zero. Dar de ce merge trucul ăsta?' },
  { c: 'B', poza: 'arata', t: 'Pentru că fiecare ordin este de zece ori mai mare decât cel din dreapta lui. Zece unități fac o zece, zece zeci fac o sută, zece sute fac o mie, iar zece mii fac o zece de mii.', s: { obiecte: ANTET, creta: ['10 unități = 1 zece', '10 zeci = 1 sută', '10 sute = 1 mie', '10 mii = 1 zece de mii'], cretaY: 150 } },
  { c: 'B', q: { text: 'Câte zeci are o mie?', rostit: null, var: ['100', '10', '1 000'], corect: '100', bine: 'Corect! O mie înseamnă zece sute, iar fiecare sută are zece zeci. Zece ori zece fac o sută de zeci.', rau: 'O mie are zece sute, iar fiecare sută are zece zeci. Deci o mie are o sută de zeci.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, cuvintele exacte. La înmulțire avem factorii și produsul. La împărțire avem deîmpărțitul, împărțitorul și câtul, adică rezultatul.', s: { obiecte: TERMENI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pornim de la trei mii patru sute cincizeci și doi, scris în tabelul cu clase. Urmărește cum se mută fiecare cifră.', s: { obiecte: tabel('a', '3452'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ori zece, fiecare cifră urcă un ordin: unitățile devin zeci, zecile devin sute, sutele devin mii. Locul unităților rămâne gol, iar acolo scriem zero.', s: { obiecte: tabel('a', '3452', 1), creta: ['3 452 × 10 = 34 520'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Ori o sută, cifrele urcă două ordine și intră adânc în clasa miilor. La zeci și la unități scriem câte un zero: trei sute patruzeci și cinci de mii două sute.', s: { obiecte: tabel('a', '3452', 2), creta: ['3 452 × 100 = 345 200'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Ori o mie, cifrele urcă trei ordine. Trei mii patru sute cincizeci și doi ori o mie ar trece de un milion, așa că luăm un număr mai mic. Patru sute șapte ori o mie egal patru sute șapte mii.', s: { obiecte: tabel('b', '407', 3), creta: ['407 × 1 000 = 407 000'], cretaY: 270 } },
  { c: 'B', q: { text: '5 060 × 100 = ?', rostit: 'Cinci mii șaizeci ori o sută. Cât fac?', var: ['506 000', '50 600', '560 000'], corect: '506 000', bine: 'Bravo! Cifrele urcă două ordine, iar zeroul din mijloc vine cu ele. Cinci sute șase mii.', rau: 'Toate cifrele urcă două ordine, cu tot cu zeroul din mijloc. Adăugăm două zerouri la sfârșit: cinci sute șase mii.' }, s: { obiecte: [], creta: ['5 060 × 100 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Împărțirea este operația inversă înmulțirii. Treizeci și patru de mii cinci sute douăzeci împărțit la zece ne duce înapoi de unde am plecat.', s: { obiecte: tabel('a', '3452', 1), creta: ['34 520 : 10 = ?'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Fiecare cifră coboară un ordin, spre dreapta, iar zeroul de la unități dispare. Câtul este trei mii patru sute cincizeci și doi.', s: { obiecte: tabel('a', '3452'), creta: ['34 520 : 10 = 3 452'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Împărțit la o sută, cifrele coboară două ordine și ștergem două zerouri. Împărțit la o mie, coboară trei ordine și ștergem trei zerouri.', s: { obiecte: [], creta: ['345 200 : 100 = 3 452', '407 000 : 1 000 = 407'], cretaY: 130 } },
  { c: 'B', q: { text: '81 000 : 100 = ?', rostit: 'Optzeci și una de mii împărțit la o sută. Cât fac?', var: ['810', '81', '8 100'], corect: '810', bine: 'Corect! Ștergem două zerouri și rămâne opt sute zece.', rau: 'Împărțitorul o sută are două zerouri. Ștergem două zerouri de la sfârșit: opt sute zece.' }, s: { creta: ['81 000 : 100 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'gandeste', t: 'O condiție importantă: ca să împărțim așa, deîmpărțitul trebuie să aibă la sfârșit cel puțin atâtea zerouri câte are împărțitorul. Altfel împărțirea are rest, iar pe aceea o învățăm în altă lecție.', s: { creta: ['4 500 : 100 = 45 ✔', '4 520 : 100 ✘ (are rest)'], cretaY: 140 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Trucul merge și cu zeci, sute și mii întregi. Șase ori trei sute: șase ori trei fac optsprezece, apoi adăugăm cele două zerouri. O mie opt sute.', s: { creta: ['6 × 300 = 6 × 3 × 100', '= 18 × 100', '!= 1 800'], cretaY: 110 } },
  { c: 'C', poza: 'gandeste', t: 'Încerc eu: patruzeci ori două mii. Patru ori doi fac opt. Zerourile: unul de la patruzeci și trei de la două mii, deci patru. Optzeci de mii!', s: { creta: ['40 × 2 000 = 4 × 2 × 10 000', '!= 80 000'], cretaY: 120 } },
  { c: 'B', q: { text: '700 × 300 = ?', rostit: 'Șapte sute ori trei sute. Cât fac?', var: ['210 000', '21 000', '2 100 000'], corect: '210 000', bine: 'Bravo! Șapte ori trei fac douăzeci și unu, plus patru zerouri: două sute zece mii.', rau: 'Șapte ori trei fac douăzeci și unu. Fiecare factor are două zerouri, deci adăugăm patru: două sute zece mii.' }, s: { creta: ['700 × 300 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Cum știm că am împărțit bine? Facem proba. Proba împărțirii se face prin înmulțire: câtul înmulțit cu împărțitorul trebuie să dea deîmpărțitul.', s: { creta: ['62 000 : 100 = 620', 'Proba: 620 × 100 = 62 000 ✔'], cretaY: 130 } },
  { c: 'C', poza: 'gandeste', t: 'Încerc eu: nouăzeci de mii împărțit la o mie. Șterg trei zerouri și rămâne nouăzeci. Proba: nouăzeci ori o mie fac nouăzeci de mii.', s: { creta: ['90 000 : 1 000 = 90', 'Proba: 90 × 1 000 = 90 000 ✔'], cretaY: 130 } },
  { c: 'B', q: { text: '? × 1 000 = 350 000', rostit: 'Ce număr înmulțit cu o mie dă trei sute cincizeci de mii?', var: ['350', '35', '3 500'], corect: '350', bine: 'Corect! Mergem înapoi: trei sute cincizeci de mii împărțit la o mie egal trei sute cincizeci. Proba: trei sute cincizeci ori o mie dă trei sute cincizeci de mii.', rau: 'Numărul necunoscut îl aflăm prin împărțire: ștergem trei zerouri din trei sute cincizeci de mii și rămâne trei sute cincizeci.' }, s: { creta: ['? × 1 000 = 350 000'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: zerourile din mijlocul numărului. La treizeci de mii cinci sute împărțit la o sută, ștergem doar zerourile de la sfârșit. Zeroul dintre trei și cinci rămâne.', s: { creta: ['30 500 : 100 = 305 ✔', '30 500 : 100 = 35 ✘'], cretaY: 130 } },
  { c: 'B', q: { text: '204 000 : 1 000 = ?', rostit: 'Două sute patru mii împărțit la o mie. Cât fac?', var: ['204', '24', '2 040'], corect: '204', bine: 'Perfect! Ștergem cele trei zerouri de la sfârșit, iar zeroul din mijloc rămâne: două sute patru.', rau: 'Ștergem numai cele trei zerouri de la sfârșit. Zeroul dintre doi și patru rămâne: două sute patru.' }, s: { creta: ['204 000 : 1 000 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ștergem exact atâtea zerouri câte are împărțitorul, nu pe toate. Șaizeci de mii împărțit la zece nu dă șase, ci șase mii.', s: { creta: ['60 000 : 10 = 6 000 ✔', '60 000 : 10 = 6 ✘'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: produsul cifrelor are deja un zero. Douăzeci și cinci ori patru sute: douăzeci și cinci ori patru fac o sută, cu zerourile ei. Le păstrăm și adăugăm încă două: zece mii.', s: { creta: ['25 × 400 = 25 × 4 × 100', '= 100 × 100', '!= 10 000'], cretaY: 110 } },
  { c: 'B', q: { text: '50 × 6 000 = ?', rostit: 'Cincizeci ori șase mii. Cât fac?', var: ['300 000', '30 000', '3 000 000'], corect: '300 000', bine: 'Excelent! Cinci ori șase fac treizeci, cu zeroul lui. Apoi adăugăm încă patru zerouri: trei sute de mii.', rau: 'Cinci ori șase fac treizeci. Păstrăm zeroul din treizeci și adăugăm patru zerouri, unul de la cincizeci și trei de la șase mii: trei sute de mii.' }, s: { creta: ['50 × 6 000 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Trucul ne ajută la unitățile de măsură. Un kilometru are o mie de metri, un kilogram are o mie de grame, iar o tonă are o mie de kilograme. Un leu are o sută de bani.', s: { obiecte: [{ k: 'drum', e: '🛣️', m: 64, x: 110, y: 70 }, { k: 'cantar', e: '⚖️', m: 64, x: 250, y: 70 }, { k: 'camion', e: '🚛', m: 64, x: 390, y: 70 }, { k: 'bani', e: '🪙', m: 64, x: 520, y: 70 }], creta: ['1 km = 1 000 m', '1 kg = 1 000 g', '1 t = 1 000 kg', '1 leu = 100 de bani'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Din unitatea mare în cea mică, înmulțim. Din unitatea mică în cea mare, împărțim. Opt kilometri au opt mii de metri, iar douăzeci și cinci de mii de grame fac douăzeci și cinci de kilograme.', s: { obiecte: [], creta: ['8 km = 8 × 1 000 m = 8 000 m', '25 000 g = 25 000 : 1 000 kg = 25 kg'], cretaY: 130 } },
  { c: 'B', q: { text: '🚂 Un tren parcurge 120 km. Câți metri parcurge?', rostit: 'Un tren parcurge o sută douăzeci de kilometri. Câți metri parcurge?', var: ['120 000 m', '12 000 m', '1 200 m'], corect: '120 000 m', bine: 'Bravo! Din kilometri în metri înmulțim cu o mie: o sută douăzeci de mii de metri.', rau: 'Un kilometru are o mie de metri. O sută douăzeci ori o mie egal o sută douăzeci de mii de metri.' }, s: { obiecte: [{ k: 'tren', e: '🚂', m: 90, x: 312, y: 110 }], creta: ['120 km = ? m'], cretaY: 230 } },
  { c: 'B', q: { text: '📺 Un televizor costă 2 400 de lei, iar o carte costă de 100 de ori mai puțin. Câți lei costă cartea?', rostit: 'Un televizor costă două mii patru sute de lei, iar o carte costă de o sută de ori mai puțin. Câți lei costă cartea?', var: ['24', '240', '240 000'], corect: '24', bine: 'Corect! De o sută de ori mai puțin înseamnă că împărțim la o sută: douăzeci și patru de lei.', rau: 'De o sută de ori mai puțin înseamnă împărțit la o sută. Ștergem două zerouri: douăzeci și patru de lei.' }, s: { obiecte: [{ k: 'tv', e: '📺', m: 90, x: 220, y: 110 }, { k: 'carte', e: '📕', m: 60, x: 420, y: 120 }], creta: ['de 100 de ori mai puțin = împărțim la 100', '2 400 : 100 = ?'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Ori zece, o sută sau o mie, cifrele urcă și adaug zerouri. Împărțit la ele, cifrele coboară și șterg zerouri. Iar proba îmi arată dacă am lucrat bine.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce am descoperit despre zece, o sută și o mie.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Înmulțirea și împărțirea cu 10, 100, 1 000', randuri: ['Ori 10 adăugăm un zero, ori 100 două, ori 1 000 trei.', 'Împărțit la ele ștergem tot atâtea zerouri de la sfârșit.', 'Zerourile din mijloc rămân: 30 500 : 100 = 305.', 'Proba împărțirii: 620 × 100 = 62 000.', 'Din kilometri în metri înmulțim cu 1 000, înapoi împărțim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ori zece, o sută sau o mie adaugi unul, două sau trei zerouri. Împărțit la ele, ștergi tot atâtea zerouri de la sfârșit.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('6 080 × 10 = ?', 'Șase mii optzeci ori zece. Cât fac?', '60 800', ['68 000', '608 000'], 'Ori zece, adaugă un zero. Zeroul din mijloc rămâne la locul lui.'),
    b('13 × 1 000 = ?', 'Treisprezece ori o mie. Cât fac?', '13 000', ['1 300', '130 000'], 'Ori o mie, adaugă trei zerouri.'),
    b('74 000 : 100 = ?', 'Șaptezeci și patru de mii împărțit la o sută. Cât fac?', '740', ['74', '7 400'], 'Împărțit la o sută, șterge două zerouri.'),
    // mediu
    e('800 × 90 = ?', 'Opt sute ori nouăzeci. Cât fac?', '72 000', ['7 200', '720 000'], 'Opt ori nouă, apoi adaugă toate zerourile din ambii factori.'),
    e('500 400 : 100 = ?', 'Cinci sute de mii patru sute împărțit la o sută. Cât fac?', '5 004', ['54', '5 040'], 'Șterge doar cele două zerouri de la sfârșit. Zerourile din mijloc rămân.'),
    e('? : 1 000 = 70', 'Ce număr împărțit la o mie dă șaptezeci?', '70 000', ['7 000', '700 000'], 'Fă proba: câtul ori împărțitorul dă deîmpărțitul. Șaptezeci ori o mie.'),
    // de gândire
    e('🚲 Ana a pedalat 6 km și încă 250 m. Câți metri în total?', 'Ana a pedalat șase kilometri și încă două sute cincizeci de metri. Câți metri a pedalat în total?', '6 250 m', ['256 m', '8 500 m'], 'Transformă întâi kilometrii în metri: un kilometru are o mie de metri.'),
    e('Ce număr este de 100 de ori mai mic decât 47 000?', 'Ce număr este de o sută de ori mai mic decât patruzeci și șapte de mii?', '470', ['47', '4 700'], 'De o sută de ori mai mic înseamnă împărțit la o sută.'),
  ];
}
