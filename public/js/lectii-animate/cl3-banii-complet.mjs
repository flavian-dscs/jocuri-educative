// Matematică, clasa a III-a (varianta Completă): Banii – leul și banul (1 leu = 100 de bani), monedele (1, 5, 10, 50 de
// bani) și toate bancnotele românești (de la 1 leu la 500 de lei), valoarea unei monede, prețuri în lei și bani,
// schimburi echivalente, euro și eurocentul (monede și bancnote), adunarea prețurilor (lei cu lei, bani cu bani, 100 de
// bani fac un leu), restul prin numărare în sus și prin scădere, capcanele (5 bani față de 50 de bani, compararea
// sumelor, lei cu euro, mai multe monede nu înseamnă mai mulți bani), aplicații (pușculița, economisirea pe săptămâni). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-banii-complet', baza: 'cl3-banii', titlu: 'Leul și banul, euro și eurocentul', icon: '💰', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-banii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// o monedă, desenată ca un cartonaș rotund; o bancnotă, ca un cartonaș colorat
const moneda = (k, w, x, y, bg = '#fcd34d', m = 24) => ({ k, w, box: true, bg, c: '#78350f', m, x, y });
const CULORI = { 1: '#bbf7d0', 5: '#ddd6fe', 10: '#fecdd3', 50: '#fde68a', 100: '#bfdbfe', 200: '#fed7aa', 500: '#e2e8f0' };
const bancnota = (k, v, x, y, m = 22) => ({ k, w: `${v} ${v === 1 ? 'LEU' : 'LEI'}`, box: true, bg: CULORI[v], m, x, y });
const euro = (k, v, x, y, m = 22) => ({ k, w: `${v} EURO`, box: true, bg: '#e0f2fe', m, x, y });
const et = (k, w, x, y, bg = '#bfdbfe', m = 24) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 130, m = 80) => ({ k, e, ...(l ? { l } : {}), m, x, y });
const MONEDE_RO = [['m1', '1 ban'], ['m5', '5 bani'], ['m10', '10 bani'], ['m50', '50 de bani']].map(([k, w], i) => moneda(k, w, 120 + i * 128, 160));
const BANCNOTE_RO = [1, 5, 10, 50, 100, 200, 500].map((v, i) => bancnota(`b${v}`, v, 90 + (i % 4) * 148, i < 4 ? 120 : 230));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi devenim cumpărători pricepuți. Cunoaștem toate monedele și bancnotele, adunăm prețuri, facem schimburi și calculăm restul.' },
  { c: 'C', poza: 'gandeste', t: 'Eu am o pușculiță. Dar nu știu niciodată exact cât am strâns în ea!', s: { obiecte: [ob('pusc', '🐷', '', 312, 160, 120)] } },
  { c: 'B', poza: 'bucuros', t: 'După lecția de azi o să știi! Banii românești se numesc lei. Leul are o parte mai mică, numită ban. Un leu are o sută de bani.', s: { obiecte: [bancnota('n1', 1, 200, 160, 34), et('eg', '= 100 de bani', 430, 160, '#fde68a', 30)] } },
  { c: 'B', q: { text: 'Câți bani sunt în 2 lei?', rostit: 'Câți bani sunt în doi lei?', var: [200, 20, 102], corect: 200, bine: 'Corect! Fiecare leu are o sută de bani, deci doi lei au două sute de bani.', rau: 'Un leu are o sută de bani. Doi lei au o sută plus o sută, adică două sute de bani.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Monedele românești sunt de un ban, de cinci bani, de zece bani și de cincizeci de bani. Numărul scris pe monedă este valoarea ei, adică cât valorează.', s: { obiecte: MONEDE_RO, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Bancnotele românești sunt de un leu, cinci lei, zece lei, cincizeci de lei, o sută, două sute și cinci sute de lei. Fiecare are altă culoare, ca să le deosebim ușor.', s: { obiecte: BANCNOTE_RO } },
  { c: 'B', poza: 'arata', t: 'Un preț poate avea și lei, și bani. O carte costă douăzeci și trei de lei și cincizeci de bani. Când citim prețul, spunem întâi leii, apoi banii.', s: { obiecte: [ob('carte', '📕', '', 200, 160, 110), et('pret', '23 lei și 50 de bani', 440, 160, '#fde68a', 26)] } },
  { c: 'B', poza: 'arata', t: 'Aceeași sumă se poate plăti în mai multe feluri. Asta se numește schimb echivalent. O bancnotă de zece lei valorează cât două bancnote de cinci lei, sau cât zece bancnote de un leu.', s: { obiecte: [bancnota('b10', 10, 130, 110, 26), et('eg1', '=', 230, 110, '#fde68a'), bancnota('x1', 5, 330, 110), bancnota('x2', 5, 450, 110), et('eg2', '= 10 × 1 LEU', 312, 230, '#bbf7d0', 28)] } },
  { c: 'B', q: { text: 'Câte bancnote de 10 lei valorează cât una de 50 de lei?', rostit: 'Câte bancnote de zece lei valorează cât o bancnotă de cincizeci de lei?', var: [5, 10, 50], corect: 5, bine: 'Bravo! Cinci ori zece fac cincizeci. Cinci bancnote de zece lei fac un schimb echivalent.', rau: 'Numărăm din zece în zece până la cincizeci: zece, douăzeci, treizeci, patruzeci, cincizeci. Sunt cinci bancnote.' }, s: { obiecte: [bancnota('b50', 50, 312, 160, 30)], creta: ['50 lei = ? × 10 lei'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'În multe țări din Europa se plătește cu euro. Euro se împarte în o sută de eurocenți. Monedele euro sunt de unu, doi, cinci, zece, douăzeci și cincizeci de eurocenți, apoi de un euro și de doi euro. Pe tablă, eurocenții sunt scriși cu litera C.', s: { obiecte: [['e1', '1 c'], ['e2', '2 c'], ['e5', '5 c'], ['e10', '10 c'], ['e20', '20 c'], ['e50', '50 c'], ['e100', '1 €'], ['e200', '2 €']].map(([k, w], i) => moneda(k, w, 80 + (i % 4) * 155, i < 4 ? 110 : 200, i < 3 ? '#fdba74' : i < 6 ? '#fde68a' : '#e2e8f0')), creta: ['1 euro = 100 de eurocenți'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Bancnotele euro sunt de cinci, zece, douăzeci, cincizeci, o sută și două sute de euro. Toate țările care plătesc cu euro folosesc aceleași bancnote.', s: { obiecte: [5, 10, 20, 50, 100, 200].map((v, i) => euro(`eu${v}`, v, 130 + (i % 3) * 182, i < 3 ? 130 : 230)), creta: [] } },
  { c: 'B', q: { text: 'Câte monede de 20 de eurocenți fac un euro?', rostit: 'Câte monede de douăzeci de eurocenți fac un euro?', var: [5, 20, 10], corect: 5, bine: 'Corect! Cinci ori douăzeci fac o sută de eurocenți, adică un euro.', rau: 'Un euro are o sută de eurocenți. Din douăzeci în douăzeci: douăzeci, patruzeci, șaizeci, optzeci, o sută. Cinci monede.' }, s: { obiecte: [moneda('e100', '1 €', 312, 160, '#e2e8f0', 34)], creta: ['1 € = ? × 20 c'], cretaY: 270 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum la cumpărături! Un caiet costă patru lei și cincizeci de bani. Un pix costă trei lei și treizeci de bani. Cât costă amândouă?', s: { obiecte: [ob('caiet', '📒', '4 lei 50 bani', 200, 120, 90), ob('pix', '🖊️', '3 lei 30 bani', 424, 120, 90)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Adunăm separat: lei cu lei și bani cu bani. Patru lei plus trei lei fac șapte lei. Cincizeci de bani plus treizeci de bani fac optzeci de bani. Totul costă șapte lei și optzeci de bani.', s: { creta: ['4 lei + 3 lei = 7 lei', '50 bani + 30 bani = 80 bani', 'Total: 7 lei 80 bani'], cretaY: 230 } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc una? O gumă costă doi lei și șaizeci de bani, iar o riglă, un leu și șaizeci de bani. Lei: trei. Bani: o sută douăzeci.', s: { obiecte: [ob('caiet', '🧽', '2 lei 60 bani', 200, 120, 90), ob('pix', '📏', '1 leu 60 bani', 424, 120, 90)], creta: ['2 lei + 1 leu = 3 lei', '60 bani + 60 bani = 120 bani'], cretaY: 240 } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Dar o sută douăzeci de bani înseamnă un leu și douăzeci de bani. Mutăm leul la lei. Totul costă patru lei și douăzeci de bani.', s: { creta: ['120 bani = 1 leu 20 bani', 'Total: 3 lei + 1 leu 20 bani', '= 4 lei 20 bani'], cretaY: 230 } },
  { c: 'B', q: { text: '5 lei 70 bani + 2 lei 50 bani = ?', rostit: 'Cinci lei și șaptezeci de bani, plus doi lei și cincizeci de bani. Cât fac?', var: ['8 lei 20 bani', '7 lei 20 bani', '8 lei 70 bani'], corect: '8 lei 20 bani', bine: 'Bravo! Șaptezeci plus cincizeci fac o sută douăzeci de bani, adică un leu și douăzeci de bani. Cu cei șapte lei, avem opt lei și douăzeci de bani.', rau: 'Lei: cinci plus doi fac șapte. Bani: șaptezeci plus cincizeci fac o sută douăzeci, adică un leu și douăzeci de bani. Împreună: opt lei și douăzeci de bani.' }, s: { obiecte: [], creta: ['5 lei 70 bani + 2 lei 50 bani = ?'], cretaY: 160 } },
  { c: 'B', poza: 'arata', t: 'Restul este diferența dintre banii dați și preț. Un joc de cărți costă șase lei și patruzeci de bani, iar tu plătești cu zece lei. Vânzătorul numără în sus: plus șaizeci de bani fac șapte lei, plus trei lei fac zece lei.', s: { obiecte: [ob('joc', '🃏', '6 lei 40 bani', 160, 120, 90), bancnota('b10', 10, 450, 120, 30)], creta: ['6 lei 40 bani + 60 bani = 7 lei', '7 lei + 3 lei = 10 lei'], cretaY: 250 } },
  { c: 'B', q: { text: 'Plătești 10 lei pentru 6 lei 40 bani. Ce rest primești?', rostit: 'Plătești cu zece lei ceva ce costă șase lei și patruzeci de bani. Ce rest primești?', var: ['3 lei 60 bani', '4 lei 60 bani', '3 lei 40 bani'], corect: '3 lei 60 bani', bine: 'Corect! Șaizeci de bani plus trei lei: restul este trei lei și șaizeci de bani.', rau: 'Adunăm ce a numărat vânzătorul: întâi șaizeci de bani, apoi trei lei. Restul este trei lei și șaizeci de bani.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cinci bani nu e totuna cu cincizeci de bani! Un leu și cinci bani este mult mai puțin decât un leu și cincizeci de bani. Citește cu grijă fiecare preț.', s: { obiecte: [et('p1', '1 leu și 5 bani', 180, 140, '#fecaca', 26), et('p2', '1 leu și 50 de bani', 450, 140, '#bbf7d0', 26)], creta: ['5 bani este mai puțin decât 50 de bani'], cretaY: 260 } },
  { c: 'B', q: { text: 'Care sumă este mai mare?', var: ['2 lei 5 bani', '1 leu 95 bani'], corect: '2 lei 5 bani', bine: 'Corect! Comparăm întâi leii: doi lei e mai mult decât un leu. Abia când leii sunt la fel ne uităm la bani.', rau: 'Comparăm întâi leii. Doi lei înseamnă două sute de bani, iar un leu și nouăzeci și cinci de bani înseamnă o sută nouăzeci și cinci. Doi lei și cinci bani e mai mult.' }, s: { obiecte: [et('p1', '2 lei 5 bani', 180, 160, '#bfdbfe', 28), et('p2', '1 leu 95 bani', 450, 160, '#bfdbfe', 28)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: lei cu euro. Un euro valorează mai mult decât un leu, așa că nu adunăm lei cu euro. Cinci lei plus doi euro nu fac șapte de nimic!', s: { obiecte: [bancnota('b5', 5, 180, 140, 26), et('pl', '+', 312, 140, '#fde68a'), moneda('e200', '2 €', 440, 140, '#e2e8f0', 30)], creta: ['5 lei + 2 euro ≠ 7'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: mai multe monede nu înseamnă mai mulți bani. Trei monede de un ban fac doar trei bani. O singură monedă de cincizeci de bani valorează mult mai mult.', s: { obiecte: [moneda('a1', '1 ban', 90, 150), moneda('a2', '1 ban', 190, 150), moneda('a3', '1 ban', 290, 150), moneda('m50', '50 de bani', 480, 150, '#fcd34d', 28)], creta: ['1 + 1 + 1 = 3 bani', '50 de bani'], cretaY: 260 } },
  { c: 'B', q: { text: 'Plătești 80 de bani cu cât mai puține monede. Câte îți trebuie?', rostit: 'Vrei să plătești optzeci de bani cu cât mai puține monede românești. De câte monede ai nevoie?', var: [4, 8, 3], corect: 4, bine: 'Bravo! O monedă de cincizeci de bani și trei monede de zece bani fac optzeci de bani: patru monede.', rau: 'Începem cu moneda cea mai mare: cincizeci de bani. Mai lipsesc treizeci, adică trei monede de zece bani. În total, patru monede.' }, s: { obiecte: [], creta: ['80 bani = 50 bani + ...'], cretaY: 160 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Hai să deschidem pușculița Anei. Înăuntru sunt două bancnote de zece lei, o bancnotă de cinci lei și patru monede de cincizeci de bani.', s: { obiecte: [bancnota('x1', 10, 110, 110), bancnota('x2', 10, 250, 110), bancnota('x3', 5, 390, 110), ...[0, 1, 2, 3].map((i) => moneda(`c${i}`, '50 de bani', 110 + i * 140, 220, '#fcd34d', 20))], creta: [] } },
  { c: 'B', q: { text: 'Câți lei are Ana în pușculiță?', var: ['27 lei', '25 lei', '29 lei'], corect: '27 lei', bine: 'Corect! Bancnotele fac douăzeci și cinci de lei. Patru monede de cincizeci de bani fac doi lei. Împreună, douăzeci și șapte de lei.', rau: 'Zece plus zece plus cinci fac douăzeci și cinci de lei. Două monede de cincizeci de bani fac un leu, deci patru fac doi lei. Total: douăzeci și șapte de lei.' }, s: { creta: ['10 + 10 + 5 = 25 lei', '4 × 50 bani = 200 bani = 2 lei'], cretaY: 310 } },
  { c: 'B', poza: 'arata', t: 'Ana vrea un joc care costă șaizeci de lei. Are douăzeci și șapte de lei. Câți lei îi mai lipsesc?', s: { obiecte: [ob('joc', '🧩', '60 lei', 200, 150, 100), ob('pusc', '🐷', '27 lei', 424, 150, 100)], creta: ['60 lei − 27 lei = ?'], cretaY: 280 } },
  { c: 'C', poza: 'gandeste', t: 'Șaizeci minus douăzeci și șapte fac treizeci și trei. Îi mai lipsesc treizeci și trei de lei.', s: { creta: ['60 lei − 27 lei = 33 lei'], cretaY: 280 } },
  { c: 'B', q: { text: 'Ana pune câte 11 lei pe săptămână. În câte săptămâni strânge 33 de lei?', rostit: 'Ana pune în pușculiță câte unsprezece lei pe săptămână. În câte săptămâni strânge treizeci și trei de lei?', var: [3, 4, 11], corect: 3, bine: 'Exact! Trei ori unsprezece fac treizeci și trei. În trei săptămâni, Ana își cumpără jocul!', rau: 'Adunăm câte unsprezece: unsprezece, douăzeci și doi, treizeci și trei. Au trecut trei săptămâni.' }, s: { creta: ['? × 11 lei = 33 lei'], cretaY: 280 } },
  { c: 'B', poza: 'bucuros', t: 'Așa face un cumpărător priceput. Își face un plan, adună prețurile, verifică restul și economisește pentru ce își dorește.', s: { obiecte: [ob('pusc', '🐷', '', 312, 160, 120)], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum socotim cu banii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Banii', randuri: ['Un leu = 100 de bani. Un euro = 100 de eurocenți.', 'Monede românești: 1, 5, 10 și 50 de bani.', 'Adunăm lei cu lei și bani cu bani; 100 de bani fac un leu.', 'Restul: scădem prețul din banii dați.', 'Nu adunăm lei cu euro.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Socotește lei cu lei și bani cu bani. O sută de bani fac un leu.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte monede de 50 de bani fac 2 lei?', 'Câte monede de cincizeci de bani fac doi lei?', 4, [2, 10], 'Două monede de cincizeci de bani fac un leu.'),
    b('Care dintre acestea NU este o monedă românească?', 'Care dintre acestea nu este o monedă românească?', '20 de bani', ['10 bani', '50 de bani'], 'Monedele românești sunt de unu, cinci, zece și cincizeci de bani.'),
    b('Câte bancnote de 5 lei fac 20 de lei?', 'Câte bancnote de cinci lei fac douăzeci de lei?', 4, [5, 15], 'Numără din cinci în cinci până la douăzeci.'),
    // mediu
    e('3 lei 40 bani + 2 lei 30 bani = ?', 'Trei lei și patruzeci de bani, plus doi lei și treizeci de bani. Cât fac?', '5 lei 70 bani', ['5 lei 10 bani', '6 lei 70 bani']),
    e('Plătești cu 10 lei ceva ce costă 7 lei 20 bani. Ce rest primești?', 'Plătești cu zece lei ceva ce costă șapte lei și douăzeci de bani. Ce rest primești?', '2 lei 80 bani', ['3 lei 80 bani', '3 lei 20 bani'], 'Numără în sus de la preț: întâi până la leul întreg, apoi până la zece lei.'),
    e('4 sucuri a câte 3 lei 50 bani. Cât costă toate?', 'Patru sucuri costă fiecare câte trei lei și cincizeci de bani. Cât costă toate?', '14 lei', ['12 lei 50 bani', '13 lei'], 'Înmulțește separat leii și banii, apoi transformă o sută de bani în lei.'),
    // de gândire
    e('Ai 20 de lei. Cumperi o carte de 12 lei 50 bani și un semn de carte de 4 lei. Cât îți rămâne?', 'Ai douăzeci de lei. Cumperi o carte de doisprezece lei și cincizeci de bani și un semn de carte de patru lei. Câți bani îți rămân?', '3 lei 50 bani', ['4 lei 50 bani', '7 lei 50 bani'], 'Află întâi cât costă amândouă, apoi scade din douăzeci de lei.'),
    e('O înghețată costă 2 euro 40 eurocenți. Plătești cu 5 euro. Ce rest primești?', 'O înghețată costă doi euro și patruzeci de eurocenți. Plătești cu cinci euro. Ce rest primești?', '2 euro 60 eurocenți', ['3 euro 60 eurocenți', '2 euro 40 eurocenți'], 'Un euro are o sută de eurocenți. Numără în sus de la preț.'),
  ];
}
