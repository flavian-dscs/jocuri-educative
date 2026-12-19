// Matematică, clasa a IV-a: Probleme rezolvate prin metoda mersului invers: pornim de la rezultat, luăm operațiile de la ultima
// la prima și facem de fiecare dată operația inversă (plus ↔ minus, ori ↔ împărțit); drumul scris ca schemă, apoi ca exercițiu
// cu paranteze; „jumătate din rest” înapoi înseamnă înmulțire cu doi; proba mergând înainte. Probleme originale. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-mersul-invers', titlu: 'Probleme: metoda mersului invers', icon: '🔙', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-metoda-mersului-invers'] };
export const CAPITOLE = ['Pornim', 'Drumul înapoi', 'O problemă', 'Încearcă tu', 'Regula'];

// enunțul problemei, rând cu rând, pe cartonașe
const enunt = (p, randuri, y = 65, dy = 52) => randuri.map((w, i) => ({ k: `${p}${i}`, w, box: true, bg: '#fef3c7', m: 20, x: 312, y: y + i * dy }));
// drumul problemei: sus, mergând înainte (numere în cartonașe, operațiile în verde); jos, drumul înapoi (operațiile inverse, în roșu)
// jos = aceeași lungime, '' unde nu am ajuns încă; lum = pozițiile luminate de jos
const xd = (n, i) => Math.round((624 * (i + 1)) / (n + 1));
const drum = (sus, jos = [], lum = []) => {
  const n = sus.length, mic = n > 7;
  const cel = (k, w, i, y, culOp, aprins) => ({ k, w, box: i % 2 === 0, bg: w === '?' ? '#fde68a' : '#fffbea', c: i % 2 ? culOp : undefined, m: i % 2 ? (mic ? 18 : 22) : (mic ? 22 : 26), x: xd(n, i), y, lumina: aprins });
  return [
    { k: 'etS', w: 'înainte →', m: 18, c: '#93c5fd', x: 312, y: 60 },
    ...sus.map((w, i) => cel(`s${i}`, w, i, 110, '#86efac', false)),
    ...(jos.some(Boolean) ? [{ k: 'etJ', w: '← înapoi', m: 18, c: '#fca5a5', x: 312, y: 170 }] : []),
    ...jos.map((w, i) => (w ? cel(`j${i}`, w, i, 215, '#fca5a5', lum.includes(i)) : null)).filter(Boolean),
  ];
};

// numărul gândit: × 4, + 150, : 2 → 375 (numărul este 150)
const GAND = ['?', '× 4', '?', '+ 150', '?', ': 2', '375'];
// Maria: − 85 (cartea), : 2 (jumătate din rest pe un joc), + 40 (de la bunica) → 120 (a primit 245 de lei)
const MARIA = ['?', '− 85', '?', ': 2', '?', '+ 40', '120'];
// biblioteca: + 250, : 3 → 400 (avea 950 de cărți)
const CARTI = ['?', '+ 250', '?', ': 3', '400'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi rezolvăm probleme în care știm doar sfârșitul poveștii. Folosim metoda mersului invers: pornim de la rezultat și mergem înapoi, pas cu pas.' },
  { c: 'C', poza: 'gandeste', t: 'Înapoi? Ca atunci când derulez un film?' },
  { c: 'B', poza: 'arata', t: 'Exact ca un film derulat! Ce s-a întâmplat ultimul se desface primul. Iar fiecare operație o desfacem cu operația ei inversă: adunarea cu scăderea, înmulțirea cu împărțirea.', s: { obiecte: [], creta: ['+ 150  se desface cu  − 150', '× 4  se desface cu  : 4', '!ultima operație se desface prima'], cretaY: 110 } },
  { c: 'B', q: { text: 'Care este operația inversă lui „împărțim la 2”?', rostit: 'Care este operația inversă împărțirii la doi?', var: ['înmulțim cu doi', 'împărțim la doi', 'scădem doi'], corect: 'înmulțim cu doi', bine: 'Corect! Dacă un număr a fost împărțit la doi, îl înmulțim cu doi și ajungem înapoi la el.', rau: 'Împărțirea se desface prin înmulțire. Ce am împărțit la doi, înmulțim cu doi.' } },

  // Drumul înapoi
  { cap: 1, c: 'B', poza: 'arata', t: 'M-am gândit la un număr. L-am înmulțit cu patru, am adunat o sută cincizeci, iar rezultatul l-am împărțit la doi. Am obținut trei sute șaptezeci și cinci. La ce număr m-am gândit?', s: { obiecte: drum(GAND), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mergem înapoi, de la sfârșit. Ultima operație a fost împărțirea la doi, deci o desfacem prima, prin înmulțire: trei sute șaptezeci și cinci ori doi fac șapte sute cincizeci.', s: { obiecte: drum(GAND, ['', '', '', '', '750', '× 2', '375'], [4]) } },
  { c: 'B', q: { text: '750 − 150 = ?', rostit: 'Înainte am adunat o sută cincizeci. Ca să desfacem, scădem: șapte sute cincizeci minus o sută cincizeci. Cât fac?', var: [600, 900, 500], corect: 600, bine: 'Bravo! Șapte sute cincizeci minus o sută cincizeci fac șase sute.', rau: 'Adunarea se desface prin scădere: șapte sute cincizeci minus o sută cincizeci fac șase sute.' }, s: { obiecte: drum(GAND, ['', '', '600', '− 150', '750', '× 2', '375'], [2]) } },
  { c: 'B', q: { text: '600 : 4 = ?', rostit: 'Primul pas a fost înmulțirea cu patru. O desfacem prin împărțire: șase sute împărțit la patru. La ce număr m-am gândit?', var: [150, 2400, 160], corect: 150, bine: 'Corect! Șase sute împărțit la patru fac o sută cincizeci. Acesta este numărul gândit.', rau: 'Înmulțirea se desface prin împărțire: șase sute împărțit la patru fac o sută cincizeci.' }, s: { obiecte: drum(GAND, ['150', ': 4', '600', '− 150', '750', '× 2', '375'], [0]) } },
  { c: 'B', poza: 'arata', t: 'Acum facem proba, mergând înainte cu numărul găsit. O sută cincizeci ori patru fac șase sute. Plus o sută cincizeci fac șapte sute cincizeci. Împărțit la doi fac trei sute șaptezeci și cinci. Corect!', s: { obiecte: drum(['150', '× 4', '600', '+ 150', '750', ': 2', '375']), creta: ['Proba: 150 × 4 = 600, 600 + 150 = 750, 750 : 2 = 375 ✓'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Tot drumul înapoi îl putem scrie într-un singur exercițiu, cu paranteze. Ce este în paranteză calculăm întâi.', s: { obiecte: [], creta: ['(375 × 2 − 150) : 4', '= (750 − 150) : 4', '= 600 : 4', '!= 150'], cretaY: 100 } },

  // O problemă
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum o problemă. Maria a primit bani de ziua ei. A cumpărat o carte de optzeci și cinci de lei, apoi a dat jumătate din banii rămași pe un joc. Bunica i-a mai dat patruzeci de lei, iar acum Maria are o sută douăzeci de lei. Câți lei a primit de ziua ei?', s: { obiecte: enunt('m', ['🎁 Maria a primit bani de ziua ei.', '📕 A cumpărat o carte de 85 de lei.', '🎲 A dat jumătate din banii rămași pe un joc.', '👵 Bunica i-a dat 40 de lei. Acum are 120 de lei.', 'Câți lei a primit de ziua ei?']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Scriem povestea ca un drum. A cheltuit optzeci și cinci de lei: minus optzeci și cinci. A dat jumătate pe joc, deci i-a rămas jumătate: împărțit la doi. A primit patruzeci: plus patruzeci. La capăt, o sută douăzeci.', s: { obiecte: drum(MARIA) } },
  { c: 'B', q: { text: 'Primul pas înapoi: 120 − 40 = ?', rostit: 'Pornim de la o sută douăzeci. Ultimul pas a fost plus patruzeci, deci scădem. Cât rămâne?', var: [80, 160, 60], corect: 80, bine: 'Bravo! O sută douăzeci minus patruzeci fac optzeci. Atât avea Maria înainte să primească bani de la bunica.', rau: 'Bunica i-a dat patruzeci de lei, deci îi scoatem: o sută douăzeci minus patruzeci fac optzeci.' }, s: { obiecte: drum(MARIA, ['', '', '', '', '80', '− 40', '120'], [4]) } },
  { c: 'B', q: { text: 'Ce facem cu 80?', rostit: 'Optzeci de lei erau jumătatea care i-a rămas după joc. Ce facem cu optzeci?', var: ['înmulțim cu doi', 'împărțim la doi', 'adunăm doi'], corect: 'înmulțim cu doi', bine: 'Bravo! Dacă optzeci este jumătatea, întregul este de două ori mai mare: o sută șaizeci de lei.', rau: 'Optzeci este jumătatea rămasă. Întregul este de două ori mai mare: optzeci ori doi fac o sută șaizeci.' } },
  { c: 'B', poza: 'arata', t: 'Ultimul pas înapoi: înainte de carte, Maria avea o sută șaizeci plus optzeci și cinci, adică două sute patruzeci și cinci de lei. Atât a primit de ziua ei.', s: { obiecte: drum(MARIA, ['245', '+ 85', '160', '× 2', '80', '− 40', '120'], [0]), creta: ['(120 − 40) × 2 + 85 = 245'], cretaY: 290 } },
  { c: 'C', poza: 'bucuros', t: 'Fac proba! Două sute patruzeci și cinci minus optzeci și cinci fac o sută șaizeci. Jumătate rămâne optzeci. Plus patruzeci fac o sută douăzeci!', s: { obiecte: drum(['245', '− 85', '160', ': 2', '80', '+ 40', '120']), creta: ['Proba: 245 − 85 = 160, 160 : 2 = 80, 80 + 40 = 120 ✓', '!R: Maria a primit 245 de lei.'], cretaY: 230 } },

  // Încearcă tu
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. O bibliotecă a primit două sute cincizeci de cărți noi. Apoi toate cărțile au fost așezate în mod egal în trei săli. Acum în fiecare sală sunt patru sute de cărți. Câte cărți avea biblioteca înainte?', s: { obiecte: drum(CARTI), creta: ['📚 + 250 de cărți noi, apoi împărțite în 3 săli'], cretaY: 290 } },
  { c: 'B', q: { text: 'Care este primul pas înapoi?', var: ['400 × 3', '400 : 3', '400 − 250'], corect: '400 × 3', bine: 'Bravo! Ultima operație a fost împărțirea la trei, deci înmulțim: patru sute ori trei fac o mie două sute de cărți.', rau: 'Începem cu ultima operație, împărțirea la trei, și o desfacem prin înmulțire: patru sute ori trei fac o mie două sute.' }, s: { obiecte: drum(CARTI, ['', '', '?', '× 3', '400'], [2]) } },
  { c: 'B', q: { text: 'Câte cărți avea biblioteca înainte?', rostit: 'În toate sălile sunt o mie două sute de cărți. Câte cărți avea biblioteca înainte să primească cărțile noi?', var: [950, 1450, 1200], corect: 950, bine: 'Perfect! O mie două sute minus două sute cincizeci fac nouă sute cincizeci. Proba: nouă sute cincizeci plus două sute cincizeci fac o mie două sute, iar împărțit la trei fac patru sute.', rau: 'Cele două sute cincizeci de cărți noi le scoatem: o mie două sute minus două sute cincizeci fac nouă sute cincizeci.' }, s: { obiecte: drum(CARTI, ['?', '− 250', '1 200', '× 3', '400'], [0]) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Pornesc de la rezultat, iau operațiile de la ultima la prima și fac de fiecare dată operația inversă. La sfârșit fac proba, mergând înainte.', s: { obiecte: drum(CARTI, ['950', '− 250', '1 200', '× 3', '400'], [0]), creta: ['!400 × 3 − 250 = 950'] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte metoda mersului invers.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Metoda mersului invers', randuri: ['Pornim de la rezultat, de la sfârșitul problemei.', 'Luăm operațiile în ordine inversă, de la ultima la prima.', 'Facem operația inversă: adunarea devine scădere, înmulțirea devine împărțire.', 'Jumătatea rămasă o înmulțim cu doi.', 'Proba: mergem înainte cu numărul găsit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pornește de la rezultat. Ia operațiile de la ultima la prima și fă operația inversă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Un număr × 3, apoi − 45, dă 255. Care este numărul?', 'M-am gândit la un număr, l-am înmulțit cu trei, apoi am scăzut patruzeci și cinci și am obținut două sute cincizeci și cinci. Care este numărul?', 100, [70, 900], 'Înapoi: întâi aduni patruzeci și cinci, apoi împarți la trei.'),
    e('🚆 La o stație au coborât jumătate din călători, apoi au urcat 36. Acum sunt 150. Câți erau la început?', 'Într-un tren, la o stație au coborât jumătate din călători, apoi au urcat treizeci și șase. Acum sunt o sută cincizeci de călători. Câți erau la început?', 228, [114, 372], 'Scoate întâi pe cei treizeci și șase care au urcat. Ce rămâne este jumătatea: înmulțește cu doi.'),
    e('Un număr : 5, apoi + 70, dă 150. Care este numărul?', 'M-am gândit la un număr, l-am împărțit la cinci, apoi am adunat șaptezeci și am obținut o sută cincizeci. Care este numărul?', 400, [16, 1100], 'Înapoi: întâi scazi șaptezeci, apoi înmulțești cu cinci.'),
    e('La mersul invers, începem cu…', 'La metoda mersului invers, cu ce operație începem?', 'ultima operație', ['prima operație', 'cea mai ușoară operație']),
    e('💰 Ion a cheltuit 35 de lei, apoi a primit 50 de lei. Acum are 90 de lei. Câți lei avea la început?', 'Ion a cheltuit treizeci și cinci de lei, apoi a primit cincizeci de lei. Acum are nouăzeci de lei. Câți lei avea la început?', 75, [105, 5], 'Înapoi: din nouăzeci scazi cei cincizeci primiți, apoi aduni cei treizeci și cinci cheltuiți.'),
    e('Operația inversă lui „înmulțim cu 4” este…', 'Care este operația inversă înmulțirii cu patru?', 'împărțim la patru', ['adunăm patru', 'scădem patru']),
  ];
}
