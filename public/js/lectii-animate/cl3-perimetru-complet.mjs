// Matematică, clasa a III-a (varianta Completă): Perimetrul poligoanelor: poligon și latură, definiția perimetrului (suma lungimilor laturilor),
// unitatea de măsură, dreptunghiul (lungime, lățime, două căi de calcul), pătratul și triunghiul echilateral (înmulțire), pentagonul,
// capcanele (laturile nescrise, unități diferite, perimetrul nu e suprafața), aplicații (gardul cu poartă) și aflarea laturii din perimetru. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-perimetru-complet', baza: 'cl3-perimetru', titlu: 'Perimetrul: drumul din jurul figurii', icon: '📏', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, programa: ['3-matematica-perimetrul'], joc: '/games/matematica-aventurilor/' };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// figuri desenate cu laturile etichetate (SVG); lungimile sunt scrise lângă fiecare latură
const svg = (corp) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140">${corp}</svg>`)}`;
const t = (x, y, s) => (s ? `<text x="${x}" y="${y}" font-size="17" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">${s}</text>` : '');
// dreptunghi: `a` = lungimea (sus și jos), `b` = lățimea (stânga și dreapta); cu `doar2`, sunt scrise doar o lungime și o lățime
const dreptunghi = (a, b, doar2 = false) => svg(`<rect x="34" y="27" width="132" height="78" fill="#22c55e" fill-opacity=".35" stroke="#fde68a" stroke-width="5"/>${t(100, 19, a)}${t(100, 127, doar2 ? '' : a)}${t(17, 71, doar2 ? '' : b)}${t(183, 71, b)}`);
const patrat = (a) => svg(`<rect x="58" y="27" width="84" height="84" fill="#f97316" fill-opacity=".35" stroke="#fde68a" stroke-width="5"/>${t(100, 19, a)}${t(100, 133, a)}${t(36, 74, a)}${t(164, 74, a)}`);
const triunghi = (a, b, c) => svg(`<polygon points="100,15 175,115 25,115" fill="#3b82f6" fill-opacity=".35" stroke="#fde68a" stroke-width="5" stroke-linejoin="round"/>${t(44, 60, a)}${t(156, 60, b)}${t(100, 136, c)}`);
const pentagon = (l) => svg(`<polygon points="100,18 170,62 145,120 55,120 30,62" fill="#a855f7" fill-opacity=".35" stroke="#fde68a" stroke-width="5" stroke-linejoin="round"/>${t(152, 32, l[0])}${t(184, 98, l[1])}${t(100, 138, l[2])}${t(16, 98, l[3])}${t(48, 32, l[4])}`);
const fig = (img, x = 312, y = 135, m = 360, k = 'fig') => ({ k, img, x, y, m });
const eticheta = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg despre perimetru: ce este, cum îl calculăm la orice figură și unde ne folosește în viață.' },
  { c: 'C', poza: 'gandeste', t: 'Perimetru… Sună ca un cuvânt greu. E ceva complicat?' },
  { c: 'B', poza: 'arata', t: 'Deloc! Imaginează-ți o furnică ce merge pe marginea unei foi, până ajunge înapoi de unde a plecat. Lungimea drumului ei este perimetrul foii.', s: { obiecte: [fig(dreptunghi('', '')), { k: 'fur', e: '🐜', m: 46, x: 155, y: 50 }] } },
  { c: 'B', poza: 'arata', t: 'Figurile închise, desenate doar din linii drepte, se numesc poligoane. Triunghiul, pătratul și dreptunghiul sunt poligoane. Fiecare segment de pe marginea lor se numește latură.', s: { obiecte: [fig(triunghi('', '', ''), 110, 140, 190, 'f1'), fig(patrat(''), 312, 140, 190, 'f2'), fig(dreptunghi('', ''), 514, 140, 190, 'f3'), eticheta('e1', 'triunghi: 3 laturi', 110, 270), eticheta('e2', 'pătrat: 4 laturi', 312, 270), eticheta('e3', 'dreptunghi: 4 laturi', 514, 270)] } },
  { c: 'B', q: { text: 'Ce este o latură a unui poligon?', rostit: null, var: ['un segment de pe margine', 'un colț', 'interiorul figurii'], corect: 'un segment de pe margine', bine: 'Corect! Laturile sunt segmentele care formează marginea figurii. Colțurile sunt locurile unde se întâlnesc două laturi.', rau: 'Latura este un segment de pe marginea figurii. Colțul este locul unde se întâlnesc două laturi, iar interiorul este suprafața dinăuntru.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată definiția. Perimetrul unui poligon este suma lungimilor tuturor laturilor lui. Îl notăm cu litera P mare.', s: { obiecte: [], creta: ['Perimetrul (P) = suma lungimilor', 'tuturor laturilor'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Primul exemplu: un triunghi cu laturile de șase, opt și zece centimetri. Adunăm toate laturile: șase plus opt plus zece egal douăzeci și patru de centimetri.', s: { obiecte: [fig(triunghi('6 cm', '8 cm', '10 cm'), 312, 120, 320)], creta: ['P = 6 cm + 8 cm + 10 cm = 24 cm'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Perimetrul este tot o lungime. De aceea are aceeași unitate de măsură ca laturile: milimetri, centimetri, decimetri sau metri. Nu uităm niciodată s-o scriem la rezultat!' },
  { c: 'B', poza: 'arata', t: 'Al doilea exemplu: dreptunghiul. Latura mai lungă se numește lungime, iar cea mai scurtă se numește lățime. Un dreptunghi are două lungimi egale și două lățimi egale.', s: { obiecte: [fig(dreptunghi('9 m', '4 m'), 312, 120, 340), eticheta('e1', 'lungimea: 9 m', 180, 300, '#fde68a'), eticheta('e2', 'lățimea: 4 m', 444, 300, '#fde68a')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Putem aduna toate cele patru laturi: nouă plus patru plus nouă plus patru egal douăzeci și șase de metri. Sau mai repede: două lungimi plus două lățimi.', s: { obiecte: [fig(dreptunghi('9 m', '4 m'), 312, 100, 280)], creta: ['P = 9 + 4 + 9 + 4 = 26 m', 'P = 2 × 9 + 2 × 4 = 18 + 8 = 26 m'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Mai e o cale. O lungime și o lățime fac împreună jumătate din drum. Le adunăm și înmulțim cu doi: nouă plus patru egal treisprezece, iar treisprezece ori doi egal douăzeci și șase.', s: { creta: ['P = 9 + 4 + 9 + 4 = 26 m', 'P = 2 × 9 + 2 × 4 = 18 + 8 = 26 m', 'P = (9 + 4) × 2 = 13 × 2 = 26 m'], cretaY: 230 } },
  { c: 'B', q: { text: 'Dreptunghi: lungimea 12 cm, lățimea 5 cm. P = ?', rostit: 'Un dreptunghi are lungimea de doisprezece centimetri și lățimea de cinci centimetri. Care este perimetrul lui?', var: ['34 cm', '17 cm', '60 cm'], corect: '34 cm', bine: 'Bravo! Doisprezece plus cinci egal șaptesprezece, iar șaptesprezece ori doi egal treizeci și patru de centimetri.', rau: 'Șaptesprezece este doar jumătate din drum: o lungime și o lățime. Îl înmulțim cu doi: treizeci și patru de centimetri.' }, s: { obiecte: [fig(dreptunghi('12 cm', '5 cm'), 312, 120, 320)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Al treilea exemplu: pătratul. Are toate cele patru laturi egale. În loc să adunăm de patru ori aceeași latură, înmulțim latura cu patru.', s: { obiecte: [fig(patrat('7 cm'), 312, 110, 300)], creta: ['P = 7 + 7 + 7 + 7 = 4 × 7 = 28 cm'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'La fel facem la triunghiul cu toate laturile egale. El se numește triunghi echilateral. Are trei laturi egale, deci perimetrul este de trei ori latura.', s: { obiecte: [fig(triunghi('5 cm', '5 cm', '5 cm'), 312, 110, 300)], creta: ['P = 5 + 5 + 5 = 3 × 5 = 15 cm'], cretaY: 290 } },
  { c: 'B', q: { text: 'Triunghi echilateral cu latura de 9 dm. P = ?', rostit: 'Un triunghi echilateral are latura de nouă decimetri. Care este perimetrul lui?', var: ['27 dm', '36 dm', '18 dm'], corect: '27 dm', bine: 'Corect! Trei laturi egale de câte nouă decimetri: trei ori nouă egal douăzeci și șapte de decimetri.', rau: 'Triunghiul are trei laturi, nu patru. Trei ori nouă egal douăzeci și șapte de decimetri.' }, s: { obiecte: [fig(triunghi('9 dm', '9 dm', '9 dm'), 312, 130, 320)], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Uite o figură cu cinci laturi, numită pentagon. Laturile au trei, patru, cinci, patru și șase centimetri. Cum afli perimetrul?', s: { obiecte: [fig(pentagon(['3 cm', '4 cm', '5 cm', '4 cm', '6 cm']), 312, 120, 330)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Adun toate cele cinci laturi! Trei plus patru, șapte. Plus cinci, doisprezece. Plus patru, șaisprezece. Plus șase, douăzeci și doi de centimetri.', s: { creta: ['P = 3 + 4 + 5 + 4 + 6 = 22 cm'], cretaY: 300 } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Regula merge la orice poligon, oricâte laturi ar avea. Un truc: bifează fiecare latură pe care ai adunat-o, ca să nu sari peste niciuna.' },
  { c: 'B', poza: 'arata', t: 'Încă una, și acum lucrezi {singur}: un pătrat cu latura de unsprezece metri.', s: { obiecte: [fig(patrat('11 m'), 312, 120, 300)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Pătratul are patru laturi egale. Patru ori unsprezece egal patruzeci și patru. Perimetrul este patruzeci și patru!', s: { creta: ['P = 4 × 11 = 44'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Calculul e bun, dar lipsește ceva. Patruzeci și patru de ce? Scriem mereu unitatea de măsură: patruzeci și patru de metri.', s: { creta: ['P = 4 × 11 = 44 m'], cretaY: 300 } },
  { c: 'B', q: { text: 'Pentagon cu laturile 2, 3, 4, 5 și 6 m. P = ?', rostit: 'Un pentagon are laturile de doi, trei, patru, cinci și șase metri. Care este perimetrul lui?', var: ['20 m', '14 m', '25 m'], corect: '20 m', bine: 'Bravo! Doi plus trei plus patru plus cinci plus șase egal douăzeci de metri.', rau: 'Adunăm toate cele cinci laturi: doi plus trei, cinci, plus patru, nouă, plus cinci, paisprezece, plus șase, douăzeci de metri.' }, s: { obiecte: [fig(pentagon(['2 m', '3 m', '4 m', '5 m', '6 m']), 312, 130, 330)], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: pe desen sunt scrise doar două laturi. La dreptunghi, celelalte două sunt egale cu ele, deci le adunăm și pe ele! Nu doar opt plus trei.', s: { obiecte: [fig(dreptunghi('8 cm', '3 cm', true), 312, 100, 280)], creta: ['greșit: 8 + 3 = 11 cm', 'corect: 8 + 3 + 8 + 3 = 22 cm'], cretaY: 260 } },
  { c: 'B', q: { text: 'Dreptunghi: scrie doar 15 m și 10 m. P = ?', rostit: 'Pe desenul unui dreptunghi scrie doar lungimea, cincisprezece metri, și lățimea, zece metri. Care este perimetrul?', var: ['50 m', '25 m', '150 m'], corect: '50 m', bine: 'Perfect! Ai adunat și laturile nescrise: cincisprezece plus zece egal douăzeci și cinci, ori doi, cincizeci de metri.', rau: 'Douăzeci și cinci este doar jumătate din drum. Dreptunghiul are două lungimi și două lățimi: douăzeci și cinci ori doi egal cincizeci de metri.' }, s: { obiecte: [fig(dreptunghi('15 m', '10 m', true), 312, 120, 320)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: laturile sunt măsurate în unități diferite. Un dreptunghi are lungimea de un metru și lățimea de patruzeci de centimetri. Întâi aducem totul la aceeași unitate: un metru are o sută de centimetri.', s: { obiecte: [], creta: ['1 m = 100 cm', '1 dm = 10 cm', 'P = 100 + 40 + 100 + 40 = 280 cm'], cretaY: 120 } },
  { c: 'B', q: { text: 'Pătrat cu latura de 1 dm. P = ? cm', rostit: 'Un pătrat are latura de un decimetru, adică zece centimetri. Care este perimetrul lui, în centimetri?', var: ['40 cm', '4 cm', '14 cm'], corect: '40 cm', bine: 'Bravo! Un decimetru are zece centimetri. Patru ori zece egal patruzeci de centimetri.', rau: 'Întâi transformăm: un decimetru are zece centimetri. Apoi patru ori zece egal patruzeci de centimetri.' }, s: { creta: ['1 dm = 10 cm', 'P = 4 × 10 cm = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: perimetrul nu este suprafața! Perimetrul este doar marginea, ca un gard sau ca rama unui tablou. Iarba din mijlocul grădinii nu intră în perimetru.', s: { obiecte: [fig(dreptunghi('', ''), 312, 120, 340), { k: 'iarba', e: '🌱', m: 50, x: 312, y: 120 }, eticheta('e1', 'perimetrul = marginea', 312, 300, '#fde68a', 26)], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o problemă adevărată. Bunicul vrea să pună gard în jurul unei grădini dreptunghiulare, lungă de douăzeci de metri și lată de zece metri. Câți metri de gard îi trebuie?', s: { obiecte: [fig(dreptunghi('20 m', '10 m'), 312, 120, 340), { k: 'bun', e: '👴', m: 60, x: 560, y: 120 }, { k: 'iarba', e: '🌱', m: 50, x: 312, y: 120 }], creta: [] } },
  { c: 'B', q: { text: '(20 + 10) × 2 = ?', rostit: 'Douăzeci plus zece, în paranteză, ori doi. Câți metri de gard îi trebuie bunicului?', var: ['60 m', '30 m', '200 m'], corect: '60 m', bine: 'Corect! Douăzeci plus zece egal treizeci, ori doi, șaizeci de metri de gard.', rau: 'Treizeci de metri înconjoară doar jumătate din grădină. Treizeci ori doi egal șaizeci de metri.' }, s: { creta: ['P = (20 + 10) × 2 = ?'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Pe o latură lungă, bunicul lasă o poartă de doi metri, fără gard. Atunci gardul are șaizeci minus doi, adică cincizeci și opt de metri.', s: { creta: ['P = 60 m', 'gardul: 60 m − 2 m = 58 m'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Putem merge și invers: din perimetru aflăm latura. O ramă pătrată are perimetrul de patruzeci și opt de centimetri. Are patru laturi egale, deci împărțim: patruzeci și opt împărțit la patru egal doisprezece centimetri.', s: { obiecte: [{ k: 'rama', e: '🖼️', m: 110, x: 312, y: 100 }], creta: ['P = 48 cm', 'latura = 48 : 4 = 12 cm'], cretaY: 240 } },
  { c: 'B', q: { text: 'Un pătrat are P = 36 m. Cât are latura?', rostit: 'Un pătrat are perimetrul de treizeci și șase de metri. Cât are o latură?', var: ['9 m', '12 m', '32 m'], corect: '9 m', bine: 'Bravo! Pătratul are patru laturi egale: treizeci și șase împărțit la patru egal nouă metri.', rau: 'Perimetrul pătratului este de patru ori latura. Deci împărțim: treizeci și șase împărțit la patru egal nouă metri.' }, s: { obiecte: [], creta: ['P = 36 m', 'latura = 36 : 4 = ?'], cretaY: 150 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce este perimetrul și cum îl calculăm.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Perimetrul', randuri: ['Perimetrul este suma lungimilor tuturor laturilor.', 'Dreptunghi: de două ori lungimea plus de două ori lățimea.', 'Pătrat: de patru ori latura. Triunghi echilateral: de trei ori latura.', 'Laturile se scriu în aceeași unitate: un metru are 100 de centimetri.', 'Scriem mereu unitatea de măsură la rezultat.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Adună toate laturile. La pătrat, înmulțește latura cu patru.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Triunghi cu laturile 3, 4 și 6 cm. P = ?', 'Un triunghi are laturile de trei, patru și șase centimetri. Care este perimetrul?', '13 cm', ['12 cm', '72 cm']),
    b('Pătrat cu latura de 8 cm. P = ?', 'Un pătrat are latura de opt centimetri. Care este perimetrul?', '32 cm', ['16 cm', '24 cm']),
    b('Perimetrul înseamnă…', 'Ce înseamnă perimetrul?', 'suma laturilor', ['o latură', 'suprafața'], 'Gândește-te la gardul din jurul grădinii.'),
    // mediu
    e('Dreptunghi: lungimea 14 m, lățimea 6 m. P = ?', 'Un dreptunghi are lungimea de paisprezece metri și lățimea de șase metri. Care este perimetrul?', '40 m', ['20 m', '84 m'], 'Adună lungimea cu lățimea, apoi înmulțește cu doi.'),
    e('Triunghi echilateral cu latura de 7 cm. P = ?', 'Un triunghi echilateral are latura de șapte centimetri. Care este perimetrul?', '21 cm', ['28 cm', '14 cm'], 'Triunghiul echilateral are trei laturi egale.'),
    e('Dreptunghi: 1 m și 30 cm. P = ? cm', 'Un dreptunghi are lungimea de un metru și lățimea de treizeci de centimetri. Care este perimetrul, în centimetri?', '260 cm', ['130 cm', '62 cm'], 'Un metru are o sută de centimetri. Transformă întâi, apoi adună toate laturile.'),
    // de gândire
    e('Un pătrat are P = 60 cm. Cât are latura?', 'Un pătrat are perimetrul de șaizeci de centimetri. Cât are o latură?', '15 cm', ['20 cm', '56 cm'], 'Perimetrul pătratului este de patru ori latura: împarte la patru.'),
    e('Grădină 12 m pe 8 m, cu o poartă de 3 m. Câți metri de gard?', 'O grădină dreptunghiulară are lungimea de doisprezece metri și lățimea de opt metri. Lăsăm o poartă de trei metri. Câți metri de gard ne trebuie?', '37 m', ['40 m', '43 m'], 'Află perimetrul, apoi scade lățimea porții.'),
  ];
}
