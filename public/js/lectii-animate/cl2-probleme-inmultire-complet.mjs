// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Probleme cu înmulțiri și împărțiri (0–100), pe larg:
// grupurile egale și cuvântul „câte”, factorii și produsul, cele două feluri de împărțire (în părți egale și în grupe),
// deîmpărțitul, împărțitorul și câtul, „de atâtea ori mai mult / mai puțin” față de „cu atât mai mult”, dublul, jumătatea, sfertul,
// capcanele (ordinea la împărțire, ce cere întrebarea, rezultatul neverificat), proba înmulțirii și a împărțirii,
// probleme din viață (calendarul, cumpărături). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-probleme-inmultire-complet', baza: 'cl2-probleme-inmultire', titlu: 'Probleme cu înmulțiri și împărțiri', icon: '🧺', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-probleme-inmultire-impartire'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const VERDE = '#bbf7d0', GALBEN = '#fde68a', ALBASTRU = '#bfdbfe';
// `g` rânduri cu câte `n` obiecte; după al cincilea obiect dintr-un rând lăsăm un spațiu, ca să numărăm ușor câte cinci
const randuri = (p, g, n, e, { x0, y0 = 60, dy = 46, m = 32, dx = 38 } = {}) => {
  const gol = Math.round(dx / 2);
  const lat = (n - 1) * dx + gol * Math.floor((n - 1) / 5);
  const st = x0 ?? Math.round(312 - lat / 2);
  return Array.from({ length: g }, (_, r) => Array.from({ length: n }, (_, i) => ({
    k: `${p}${r}_${i}`, e, m, x: st + i * dx + gol * Math.floor(i / 5), y: y0 + r * dy,
  }))).flat();
};
// termenii împărțirii: 20 : 4 = 5
const TERMENI = [
  { k: 'd1', w: '20', m: 56, x: 140, y: 110 }, { k: 'imp', w: ':', m: 56, x: 225, y: 110 }, { k: 'd2', w: '4', m: 56, x: 310, y: 110 },
  { k: 'eg', w: '=', m: 56, x: 395, y: 110 }, { k: 'cat', w: '5', m: 56, x: 480, y: 110, c: '#86efac' },
  { k: 'ld1', w: 'deîmpărțit', box: true, bg: ALBASTRU, m: 20, x: 140, y: 200 },
  { k: 'ld2', w: 'împărțitor', box: true, bg: ALBASTRU, m: 20, x: 310, y: 200 },
  { k: 'lcat', w: 'cât', box: true, bg: VERDE, m: 20, x: 480, y: 200 },
];
// calendarul: fiecare rând este o săptămână; cele cinci zile de școală, un spațiu, apoi sâmbăta și duminica
const ZILE = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const saptamani = (n) => Array.from({ length: n }, (_, r) => ZILE.map((z, i) => ({
  k: `z${r}_${i}`, w: z, box: true, m: 20, bg: i < 5 ? ALBASTRU : GALBEN, x: 160 + i * 50 + (i >= 5 ? 24 : 0), y: 50 + r * 46,
}))).flat();

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi rezolvăm pe larg probleme cu înmulțiri și împărțiri. Le întâlnim peste tot: la magazin, în grădină, la joacă.' },
  { c: 'C', poza: 'gandeste', t: 'Cum îmi dau seama că trebuie să înmulțesc sau să împart, nu să adun?' },
  { c: 'B', poza: 'arata', t: 'Căutăm grupuri egale. Aici sunt trei farfurii cu câte patru mere. Putem aduna de trei ori patru, dar e mai repede să înmulțim: trei ori patru egal doisprezece.', s: { obiecte: randuri('m', 3, 4, '🍎', { y0: 60, dy: 56, m: 40, dx: 52 }), creta: ['4 + 4 + 4 = 12', '!3 × 4 = 12'], cretaY: 210 } },
  { c: 'B', poza: 'arata', t: 'Ține minte cuvintele înmulțirii. Numerele pe care le înmulțim se numesc factori. Rezultatul se numește produs.', s: { obiecte: [], creta: ['3 × 4 = 12', 'factori: 3 și 4', 'produs: 12'], cretaY: 120 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe o tavă sunt patru rânduri de fursecuri, câte șase pe fiecare rând. Câte fursecuri sunt pe tavă? Vezi: pe fiecare rând sunt cinci și încă unu.', s: { obiecte: randuri('f', 4, 6, '🍪'), creta: ['4 × 6 = ?'], cretaY: 260 } },
  { c: 'B', q: { text: '4 × 6 = ?', rostit: 'Patru rânduri, pe fiecare câte șase fursecuri. Patru ori șase. Cât fac?', var: [24, 10, 46], corect: 24, bine: 'Bravo! Patru grupuri egale de câte șase: patru ori șase egal douăzeci și patru de fursecuri.', rau: 'Numărăm din șase în șase, de patru ori: șase, doisprezece, optsprezece, douăzeci și patru. Patru ori șase egal douăzeci și patru.' } },
  { c: 'B', poza: 'arata', t: 'Cuvântul câte ne dă un semn: câte șase pe rând, câte cinci în pungă. La cumpărături spunem a câte: trei caiete a câte opt lei costă trei ori opt, adică douăzeci și patru de lei.', s: { obiecte: [], creta: ['câte 6 pe fiecare rând: înmulțim', '3 caiete a câte 8 lei:', '3 × 8 = 24 de lei'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Împărțim când avem un total și facem părți egale. Bunica are douăzeci de nuci și le împarte frățește la patru nepoți. Câte nuci primește fiecare nepot?', s: { obiecte: [...randuri('n', 1, 20, '🌰', { y0: 70, m: 28, dx: 26 }), ...[0, 1, 2, 3].map((i) => ({ k: `nep${i}`, e: '🧒', l: '? nuci', m: 56, x: 132 + i * 120, y: 170 }))], creta: ['20 : 4 = ?'], cretaY: 270 } },
  { c: 'B', q: { text: '20 : 4 = ?', rostit: 'Douăzeci de nuci împărțite frățește la patru nepoți. Câte nuci primește fiecare?', var: [5, 16, 24], corect: 5, bine: 'Corect! Fiecare nepot primește cinci nuci, pentru că patru ori cinci egal douăzeci.', rau: 'Căutăm numărul care înmulțit cu patru dă douăzeci: patru ori cinci egal douăzeci. Fiecare primește cinci nuci.' } },
  { c: 'B', poza: 'arata', t: 'Și numerele împărțirii au nume. Douăzeci este deîmpărțitul, adică ce împărțim. Patru este împărțitorul. Rezultatul, cinci, se numește cât.', s: { obiecte: TERMENI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mai există un fel de împărțire. Știm câte intră într-un grup și aflăm câte grupuri facem. Avem optsprezece ouă și le punem câte șase într-o cutie. Câte cutii umplem?', s: { obiecte: randuri('o', 1, 18, '🥚', { y0: 90, m: 30, dx: 28 }), creta: ['18 : 6 = ?'], cretaY: 200 } },
  { c: 'B', q: { text: '18 : 6 = ?', rostit: 'Optsprezece ouă, câte șase într-o cutie. Câte cutii umplem?', var: [3, 12, 24], corect: 3, bine: 'Bravo! Facem grupe de câte șase: șase, doisprezece, optsprezece. Umplem trei cutii.', rau: 'Luăm câte șase ouă până se termină: șase, doisprezece, optsprezece. Sunt trei grupe, deci trei cutii.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Ioana are cinci timbre. Radu are de trei ori mai multe timbre decât Ioana. Câte timbre are Radu?', s: { obiecte: [{ k: 'io', w: 'Ioana', box: true, bg: GALBEN, m: 22, x: 100, y: 60 }, ...randuri('i', 1, 5, '📮', { x0: 230, y0: 60 }), { k: 'ra', w: 'Radu', box: true, bg: ALBASTRU, m: 22, x: 100, y: 170 }, ...randuri('r', 3, 5, '📮', { x0: 230, y0: 130, dy: 40 })], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'De trei ori mai multe… Atunci adun trei! Cinci plus trei egal opt.' },
  { c: 'B', poza: 'arata', t: 'Aici e o capcană! Cu trei mai multe înseamnă plus trei. De trei ori mai multe înseamnă trei grupuri la fel de mari ca al Ioanei. Cinci ori trei egal cincisprezece timbre.', s: { creta: ['cu 3 mai multe: 5 + 3 = 8', '!de 3 ori mai multe: 5 × 3 = 15'], cretaY: 255 } },
  { c: 'B', q: { text: 'Pe o creangă stau 24 de vrăbii, pe alta de 4 ori mai puține. Câte stau pe a doua?', rostit: 'Pe o creangă stau douăzeci și patru de vrăbii, iar pe alta de patru ori mai puține. Câte vrăbii stau pe a doua creangă?', var: [6, 20, 28], corect: 6, bine: 'Bravo! De patru ori mai puține înseamnă că împărțim la patru. Douăzeci și patru împărțit la patru egal șase.', rau: 'De patru ori mai puține nu înseamnă minus patru. Împărțim: douăzeci și patru împărțit la patru egal șase vrăbii.' }, s: { obiecte: [{ k: 'cr1', e: '🐦', l: 'prima creangă: 24', m: 70, x: 190, y: 100 }, { k: 'cr2', e: '🐦', l: 'a doua: de 4 ori mai puține', m: 56, x: 434, y: 110 }], creta: ['24 : 4 = ?'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Trei cuvinte scurte. Dublul unui număr înseamnă de două ori mai mult. Jumătatea înseamnă de două ori mai puțin. Sfertul înseamnă de patru ori mai puțin.', s: { obiecte: [], creta: ['dublul lui 8: 8 × 2 = 16', 'jumătatea lui 8: 8 : 2 = 4', 'sfertul lui 8: 8 : 4 = 2'], cretaY: 120 } },
  { c: 'B', q: { text: 'Dan are 7 lei. Sora lui are dublul. Câți lei are sora?', rostit: 'Dan are șapte lei. Sora lui are dublul. Câți lei are sora lui Dan?', var: [14, 9, 5], corect: 14, bine: 'Corect! Dublul lui șapte înseamnă de două ori șapte: șapte ori doi egal paisprezece lei.', rau: 'Dublul înseamnă de două ori mai mult, nu cu doi mai mult. Șapte ori doi egal paisprezece lei.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: la împărțire, numărul mare stă în față. Treizeci de copii fac echipe de câte cinci. Scriem treizeci împărțit la cinci, nu invers. Se formează șase echipe.', s: { obiecte: randuri('c', 3, 10, '🧒', { y0: 50, dy: 48, m: 30, dx: 36 }), creta: ['!30 : 5 = 6 echipe'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: citim bine întrebarea. Dacă știm câte creioane sunt într-o cutie și aflăm câte sunt în mai multe cutii, înmulțim. Dacă știm totul și aflăm câte cutii umplem, împărțim.', s: { obiecte: [], creta: ['5 cutii a câte 6 creioane:', '5 × 6 = 30 de creioane', '30 de creioane, câte 6 în cutie:', '30 : 6 = 5 cutii'], cretaY: 90 } },
  { c: 'B', q: { text: 'Ce operație facem?', rostit: 'Avem patruzeci de flori și facem buchete de câte cinci. Ce operație facem ca să aflăm câte buchete ies?', var: ['împărțirea', 'înmulțirea', 'adunarea'], corect: 'împărțirea', bine: 'Corect! Știm totul și facem grupe egale: patruzeci împărțit la cinci egal opt buchete.', rau: 'Știm câte flori sunt în total și facem grupe de câte cinci, deci împărțim: patruzeci împărțit la cinci egal opt buchete.' }, s: { creta: ['40 de flori, câte 5 în buchet', 'Câte buchete?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un rezultat greșit care pare bun. De aceea facem proba. Proba împărțirii se face prin înmulțire: câtul ori împărțitorul dă deîmpărțitul. Proba înmulțirii se face prin împărțire.', s: { creta: ['40 : 5 = 8', 'Proba: 8 × 5 = 40', '6 × 7 = 42', 'Proba: 42 : 7 = 6'], cretaY: 90 } },
  { c: 'B', q: { text: 'Matei a scris 56 : 8 = 6. Este corect?', rostit: 'Matei a scris: cincizeci și șase împărțit la opt egal șase. Fă proba. Este corect?', var: ['nu', 'da'], corect: 'nu', bine: 'Bravo! Proba: șase ori opt egal patruzeci și opt, nu cincizeci și șase. Corect este șapte, pentru că șapte ori opt egal cincizeci și șase.', rau: 'Facem proba: șase ori opt egal patruzeci și opt, nu cincizeci și șase. Deci e greșit. Corect: cincizeci și șase împărțit la opt egal șapte.' }, s: { creta: ['56 : 8 = 6 ?', 'Proba: 6 × 8 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă din calendar. O săptămână are șapte zile. Ana stă la bunici trei săptămâni. Câte zile stă Ana la bunici?', s: { obiecte: saptamani(3), creta: ['3 × 7 = ?'], cretaY: 220 } },
  { c: 'B', q: { text: '3 × 7 = ?', rostit: 'Trei săptămâni, fiecare cu câte șapte zile. Câte zile stă Ana la bunici?', var: [21, 10, 37], corect: 21, bine: 'Bravo! Trei ori șapte egal douăzeci și una de zile. Pe fiecare rând vezi cinci zile de școală și două libere.', rau: 'Trei grupuri de câte șapte zile: șapte, paisprezece, douăzeci și unu. Ana stă douăzeci și una de zile.' } },
  { c: 'B', poza: 'arata', t: 'Acum la librărie. Un pix costă cinci lei. Ai patruzeci și cinci de lei. Câte pixuri poți cumpăra cu toți banii?', s: { obiecte: [{ k: 'bani', e: '👛', l: '45 de lei', m: 70, x: 190, y: 100 }, { k: 'pix', e: '🖊️', l: 'un pix: 5 lei', m: 70, x: 434, y: 100 }], creta: ['45 : 5 = ?'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'Fac grupe de câte cinci lei, deci împart. Patruzeci și cinci împărțit la cinci egal nouă. Pot cumpăra nouă pixuri! Proba: nouă ori cinci egal patruzeci și cinci.', s: { creta: ['45 : 5 = 9', 'Proba: 9 × 5 = 45', '!R: 9 pixuri'], cretaY: 190 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Grupuri egale: înmulțesc. Părți egale sau grupe: împart. Și la sfârșit fac proba.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte când înmulțim și când împărțim.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Înmulțim sau împărțim?', randuri: ['Grupuri egale, vrem totul: înmulțim.', 'Facem părți egale sau grupe: împărțim.', 'De 3 ori mai mult: înmulțim. De 3 ori mai puțin: împărțim.', 'Dublul: de două ori mai mult. Jumătatea: de două ori mai puțin.', 'Proba: 20 : 4 = 5, pentru că 5 × 4 = 20.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Grupuri egale sau de câteva ori mai mult: înmulțim. Părți egale, grupe sau de câteva ori mai puțin: împărțim.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🚲 Fiecare bicicletă are 2 roți. Câte roți au 9 biciclete?', 'Fiecare bicicletă are două roți. Câte roți au nouă biciclete?', 18, [11, 7]),
    b('36 de bomboane se împart frățește la 4 copii. Câte primește fiecare?', 'Treizeci și șase de bomboane se împart frățește la patru copii. Câte bomboane primește fiecare copil?', 9, [32, 40]),
    b('Cum se numește rezultatul împărțirii?', null, 'câtul', ['produsul', 'suma'], 'La împărțire avem deîmpărțitul, împărțitorul și câtul. Câtul este rezultatul.'),
    // mediu
    e('Un caiet costă 6 lei. Cât costă 8 caiete?', 'Un caiet costă șase lei. Cât costă opt caiete?', 48, [14, 42]),
    e('🥚 Ai 42 de ouă și le pui câte 6 într-o cutie. Câte cutii umpli?', 'Ai patruzeci și două de ouă și le pui câte șase într-o cutie. Câte cutii umpli?', 7, [36, 48]),
    e('Tata are 40 de ani. Fiul are de 5 ori mai puțini ani. Câți ani are fiul?', 'Tata are patruzeci de ani. Fiul are de cinci ori mai puțini ani. Câți ani are fiul?', 8, [35, 45], 'De cinci ori mai puțin înseamnă că împărțim la cinci, nu că scădem cinci.'),
    // de gândire
    e('Un număr împărțit la 7 dă 8. Care este numărul?', 'Un număr împărțit la șapte dă opt. Care este numărul?', 56, [15, 1], 'Fă proba împărțirii: câtul ori împărțitorul dă deîmpărțitul.'),
    e('Care este proba pentru 35 : 7 = 5?', 'Care este proba pentru împărțirea: treizeci și cinci împărțit la șapte egal cinci?', '5 × 7 = 35', ['7 + 5 = 12', '35 − 7 = 28'], 'Proba împărțirii se face prin înmulțire: câtul ori împărțitorul.'),
  ];
}
