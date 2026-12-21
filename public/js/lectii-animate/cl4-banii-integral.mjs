// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre bani – ce știm deja (prețul, plata, restul, 1 leu =
// 100 de bani); leul (unitatea monetară a României) și banul, monedele (1, 5, 10, 50 de bani) și bancnotele în uz (1, 5, 10,
// 20, 50, 100, 200, 500 de lei); prețul scris cu virgulă (12,50 lei; 7,05 lei); euro și eurocentul (monede, bancnote, €);
// schimburi echivalente în aceeași monedă (și plata cu cât mai puține bancnote); transformări lei → bani și bani → lei;
// compararea unor sume formate din monede și bancnote diferite și a unor prețuri; la cumpărături: totalul (banii care trec de
// 100), restul prin numărare în sus și proba, bugetul, economisirea; capcane (7,5 lei = 7,50 lei, dar 7,05 lei; banii peste
// 100; lei și euro nu se amestecă). Programa: leul și banul, euro și eurocentul (monede și bancnote în uz); schimburi monetare
// echivalente în aceeași unitate monetară; compararea unor sume de bani compuse din monede și bancnote diferite. Variantele
// De bază și Completă: cl4-banii(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-banii-integral', baza: 'cl4-banii', titlu: 'Banii: monede și bancnote, schimburi și cumpărături', icon: '💰', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-banii'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Leul și banul', 'Euro și eurocentul', 'Schimburi echivalente', 'Din lei în bani și invers', 'Comparăm sume', 'La cumpărături', 'Capcane', 'Fișa lecției'];

// o monedă, desenată ca un cartonaș auriu; o bancnotă, ca un cartonaș colorat
const moneda = (k, w, x, y, m = 20, bg = '#fcd34d') => ({ k, w, box: true, bg, c: '#78350f', m, x, y });
const CULORI = { 1: '#bbf7d0', 5: '#ddd6fe', 10: '#fecdd3', 20: '#fef08a', 50: '#fde68a', 100: '#bfdbfe', 200: '#fed7aa', 500: '#e2e8f0' };
const bancnota = (k, v, x, y, m = 22) => ({ k, w: `${v} ${v === 1 ? 'LEU' : 'LEI'}`, box: true, bg: CULORI[v], m, x, y });
const euro = (k, v, x, y, m = 20) => ({ k, w: `${v} EURO`, box: true, bg: '#e0f2fe', m, x, y });
const et = (k, w, x, y, bg = '#fffbea', m = 24) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, x, y, m = 80) => ({ k, e, m, x, y });
const MONEDE = [['m1', '1 ban'], ['m5', '5 bani'], ['m10', '10 bani'], ['m50', '50 de bani']].map(([k, w], i) => moneda(k, w, 105 + i * 138, 70));
const BANCNOTE = [1, 5, 10, 20, 50, 100, 200, 500].map((v, i) => bancnota(`b${v}`, v, 90 + (i % 4) * 148, i < 4 ? 170 : 260));
const EURO_MONEDE = [['e1', '1 c'], ['e2', '2 c'], ['e5', '5 c'], ['e10', '10 c'], ['e20', '20 c'], ['e50', '50 c'], ['e100', '1 €'], ['e200', '2 €']].map(([k, w], i) => moneda(k, w, 60 + i * 72, 60, 18, i < 3 ? '#fdba74' : i < 6 ? '#fde68a' : '#e2e8f0'));
const EURO_BANCNOTE = [5, 10, 20, 50, 100, 200].map((v, i) => euro(`eu${v}`, v, 130 + (i % 3) * 182, i < 3 ? 160 : 240));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre bani: leul și banul, euro și eurocentul, schimburile, transformările, compararea sumelor și cumpărăturile.', s: { obiecte: [ob('bani', '💰', 230, 160, 100), ob('bon', '🧾', 400, 165, 90)] } },
  { c: 'C', poza: 'gandeste', t: 'Bunica mi-a dat o pungă cu monede și câteva bancnote. Vreau o trotinetă, dar nu știu dacă îmi ajung banii!', s: { obiecte: [ob('punga', '👛', 230, 160, 100), ob('trot', '🛴', 400, 160, 100)] } },
  { c: 'B', poza: 'bucuros', t: 'Până la sfârșitul lecției vei ști să numeri orice sumă, să compari și să verifici restul ca un casier adevărat.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Prețul ne spune cât costă un lucru. Plătim cu monede și bancnote. Dacă dăm mai mult decât prețul, primim înapoi restul. Știi deja că un leu are o sută de bani.', s: { obiecte: [et('p', 'prețul: cât costă', 312, 80, '#fde68a'), et('r', 'restul: ce primim înapoi', 312, 150, '#bbf7d0'), et('l', '1 leu = 100 de bani', 312, 220, '#bfdbfe', 28)] } },
  { c: 'B', q: { text: 'Câți bani are un leu?', var: [100, 10, 50], corect: 100, bine: 'Corect! Un leu are o sută de bani.', rau: 'Banul este a suta parte dintr-un leu: un leu are o sută de bani.' } },
  { c: 'B', q: { text: 'Câte bancnote de 5 lei valorează cât una de 10 lei?', rostit: 'Câte bancnote de cinci lei valorează cât o bancnotă de zece lei?', var: [2, 5, 10], corect: 2, bine: 'Bravo! Cinci plus cinci fac zece.', rau: 'Două bancnote de cinci lei fac zece lei.' }, s: { obiecte: [bancnota('b10', 10, 200, 150, 30), et('eg', '= ? × 5 LEI', 430, 150, '#fde68a', 30)] } },

  // Leul și banul
  { cap: 2, c: 'B', poza: 'arata', t: 'Leul este unitatea monetară a României, iar banul este a suta parte dintr-un leu. Monedele sunt de un ban, cinci bani, zece bani și cincizeci de bani.', s: { obiecte: [...MONEDE, et('l', 'leul: unitatea monetară a României', 312, 180, '#fde68a', 22)] } },
  { c: 'B', poza: 'arata', t: 'Bancnotele în uz sunt de un leu, cinci, zece, douăzeci, cincizeci, o sută, două sute și cinci sute de lei. Fiecare are culoarea și mărimea ei.', s: { obiecte: [...MONEDE, ...BANCNOTE] } },
  { c: 'B', poza: 'arata', t: 'Prețurile se scriu cu virgulă. În fața virgulei stau leii, iar după virgulă, mereu două cifre, stau banii. Doisprezece virgulă cincizeci de lei înseamnă doisprezece lei și cincizeci de bani. Șapte virgulă zero cinci lei înseamnă șapte lei și cinci bani.', s: { obiecte: [], creta: ['12,50 lei = 12 lei și 50 de bani', '7,05 lei = 7 lei și 5 bani', 'lei , bani'], cretaY: 120 } },
  { c: 'B', q: { text: 'Cum citim prețul 8,25 lei?', rostit: 'Cum citim prețul opt virgulă douăzeci și cinci de lei?', var: ['8 lei și 25 de bani', '825 de lei', '8 lei și 2 bani'], corect: '8 lei și 25 de bani', bine: 'Corect! Opt lei în fața virgulei, douăzeci și cinci de bani după ea.', rau: 'În fața virgulei sunt leii, opt. După virgulă sunt banii: douăzeci și cinci.' }, s: { creta: ['8,25 lei'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care dintre aceste monede NU există în România?', var: ['20 de bani', '50 de bani', '10 bani'], corect: '20 de bani', bine: 'Bravo! Monedele sunt de un ban, cinci, zece și cincizeci de bani. Douăzeci de bani nu există ca monedă.', rau: 'Monedele românești sunt de un ban, cinci, zece și cincizeci de bani. Nu avem monedă de douăzeci de bani.' }, s: { obiecte: MONEDE, creta: [] } },

  // Euro și eurocentul
  { cap: 3, c: 'B', poza: 'arata', t: 'Euro este moneda folosită în multe țări din Uniunea Europeană. Simbolul lui seamănă cu litera E tăiată de două linii. Un euro are o sută de eurocenți.', s: { obiecte: [et('eu', '€ = euro', 200, 150, '#e0f2fe', 36), et('eg', '1 € = 100 de eurocenți', 440, 150, '#fde68a', 24)] } },
  { c: 'B', poza: 'arata', t: 'Monedele sunt de unu, doi, cinci, zece, douăzeci și cincizeci de eurocenți, apoi de un euro și de doi euro. Bancnotele obișnuite sunt de cinci, zece, douăzeci, cincizeci, o sută și două sute de euro.', s: { obiecte: [...EURO_MONEDE, ...EURO_BANCNOTE] } },
  { c: 'C', poza: 'gandeste', t: 'Pot plăti cu euro la magazinul de lângă școală?' },
  { c: 'B', poza: 'arata', t: 'În România plătim în lei. Euro îl folosim, de exemplu, când călătorim în țările care au această monedă. Leul și euro sunt unități monetare diferite.', s: { obiecte: [bancnota('b50', 50, 200, 150, 30), et('dif', '≠', 312, 150, '#fecaca', 34), euro('eu50', 50, 430, 150, 30)] } },
  { c: 'B', q: { text: 'Câți eurocenți are un euro?', var: [100, 10, 1000], corect: 100, bine: 'Corect! La fel ca leul cu banii: un euro are o sută de eurocenți.', rau: 'Un euro are o sută de eurocenți, la fel cum un leu are o sută de bani.' } },
  { c: 'B', q: { text: 'Câte monede de 50 de eurocenți fac 2 euro?', rostit: 'Câte monede de cincizeci de eurocenți fac doi euro?', var: [4, 2, 100], corect: 4, bine: 'Bravo! Două monede de cincizeci de eurocenți fac un euro, deci patru fac doi euro.', rau: 'Un euro înseamnă două monede de cincizeci de eurocenți. Pentru doi euro ne trebuie patru.' }, s: { obiecte: [moneda('e200', '2 €', 200, 150, 30, '#e2e8f0'), et('eg', '= ? × 50 c', 420, 150, '#fde68a', 30)] } },

  // Schimburi echivalente
  { cap: 4, c: 'B', poza: 'arata', t: 'Un schimb echivalent înseamnă că dăm o sumă și primim aceeași sumă, alcătuită altfel. O bancnotă de o sută de lei se poate schimba în două de cincizeci, în cinci de douăzeci sau în zece de zece lei.', s: { obiecte: [bancnota('b100', 100, 312, 50, 30), bancnota('x1', 50, 200, 130), bancnota('x2', 50, 424, 130), ...[0, 1, 2, 3, 4].map((i) => bancnota(`y${i}`, 20, 72 + i * 120, 210, 20))], creta: ['100 = 2 × 50 = 5 × 20 = 10 × 10'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'La fel cu monedele: un leu înseamnă două monede de cincizeci de bani, zece monede de zece bani sau douăzeci de monede de cinci bani. Schimburile le facem doar în aceeași monedă: lei pe lei, euro pe euro.', s: { obiecte: [bancnota('b1', 1, 312, 60, 28), moneda('a', '50 de bani', 200, 140), moneda('b', '50 de bani', 424, 140)], creta: ['1 leu = 2 × 50 de bani', '= 10 × 10 bani = 20 × 5 bani'], cretaY: 210 } },
  { c: 'B', poza: 'arata', t: 'Ca să plătim cu cât mai puține bancnote, începem cu cea mai mare care încape. Trei sute șaizeci și cinci de lei: două sute, o sută, cincizeci, zece și cinci. Cinci bancnote.', s: { obiecte: [bancnota('x1', 200, 76, 70, 20), bancnota('x2', 100, 194, 70, 20), bancnota('x3', 50, 312, 70, 20), bancnota('x4', 10, 430, 70, 20), bancnota('x5', 5, 548, 70, 20)], creta: ['365 = 200 + 100 + 50 + 10 + 5', '5 bancnote'], cretaY: 150 } },
  { c: 'B', q: { text: 'Câte bancnote de 20 de lei valorează cât una de 100 de lei?', rostit: 'Câte bancnote de douăzeci de lei valorează cât o bancnotă de o sută de lei?', var: [5, 10, 2], corect: 5, bine: 'Corect! Cinci ori douăzeci fac o sută.', rau: 'Numărăm din douăzeci în douăzeci: douăzeci, patruzeci, șaizeci, optzeci, o sută. Sunt cinci.' }, s: { obiecte: [bancnota('b100', 100, 312, 150, 34)], creta: [] } },
  { c: 'B', q: { text: 'De câte bancnote ai nevoie, cel mai puțin, ca să plătești 265 de lei?', rostit: 'De câte bancnote ai nevoie, cel mai puțin, ca să plătești două sute șaizeci și cinci de lei?', var: [4, 5, 3], corect: 4, bine: 'Bravo! Două sute, cincizeci, zece și cinci: patru bancnote.', rau: 'Începem cu două sute. Rămân șaizeci și cinci: cincizeci, zece și cinci. În total, patru bancnote.' }, s: { obiecte: [], creta: ['265 = 200 + ...'], cretaY: 150 } },

  // Din lei în bani și invers
  { cap: 5, c: 'B', poza: 'arata', t: 'Ca să transformăm lei în bani, înmulțim leii cu o sută și adunăm banii. Doisprezece lei și șapte bani înseamnă o mie două sute șapte bani.', s: { obiecte: [], creta: ['12 lei și 7 bani = 12 × 100 + 7', '= 1 207 bani'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Invers, despărțim ultimele două cifre: ele sunt banii, iar ce rămâne în față sunt leii. Două mii trei sute șaizeci și cinci de bani înseamnă douăzeci și trei de lei și șaizeci și cinci de bani.', s: { creta: ['2 365 de bani', '= 23 de lei și 65 de bani', '= 23,65 lei'], cretaY: 120 } },
  { c: 'B', q: { text: '4 lei și 30 de bani = ? bani', rostit: 'Câți bani sunt în patru lei și treizeci de bani?', var: [430, 43, 4030], corect: 430, bine: 'Corect! Patru sute de bani plus treizeci fac patru sute treizeci.', rau: 'Patru lei au patru sute de bani. Adunăm treizeci: patru sute treizeci de bani.' }, s: { creta: ['4 lei și 30 de bani = ? bani'], cretaY: 150 } },
  { c: 'B', q: { text: 'O sumă are 1 540 de bani. Câți lei întregi are?', rostit: 'O sumă are o mie cinci sute patruzeci de bani. Câți lei întregi are?', var: [15, 154, 1], corect: 15, bine: 'Bravo! Ultimele două cifre, patruzeci, sunt banii. Rămân cincisprezece lei.', rau: 'Despărțim ultimele două cifre: patruzeci de bani. În față rămâne cincisprezece: cincisprezece lei.' }, s: { creta: ['1 540 de bani = ? lei și 40 de bani'], cretaY: 150 } },

  // Comparăm sume
  { cap: 6, c: 'B', poza: 'arata', t: 'Ca să comparăm sume formate din monede și bancnote diferite, calculăm fiecare sumă. Matei are o bancnotă de cincizeci de lei, trei de zece lei și șapte monede de cincizeci de bani. Sara are șapte bancnote de zece lei, douăsprezece monede de cincizeci de bani și douăzeci și cinci de monede de zece bani.', s: { obiecte: [et('mt', '👦 Matei: 50 lei · 3 × 10 lei · 7 × 50 bani', 312, 60, '#fde68a', 20), et('sr', '👧 Sara: 7 × 10 lei · 12 × 50 bani · 25 × 10 bani', 312, 120, '#bfdbfe', 20)], creta: ['Matei: 50 + 30 + 3,50 = 83,50 lei', 'Sara: 70 + 6 + 2,50 = 78,50 lei'], cretaY: 180 } },
  { c: 'B', q: { text: 'Cu câți lei are Matei mai mult decât Sara?', var: [5, 15, 3], corect: 5, bine: 'Bravo! Banii sunt la fel, cincizeci, iar optzeci și trei minus șaptezeci și opt fac cinci lei.', rau: 'Matei are optzeci și trei de lei și cincizeci de bani, Sara șaptezeci și opt de lei și cincizeci de bani. Scădem doar leii: cinci.' } },
  { c: 'B', poza: 'arata', t: 'Două prețuri le comparăm întâi după lei. Dacă leii sunt la fel, comparăm banii. Nouă lei și nouăzeci de bani înseamnă mai puțin decât zece lei și cinci bani, pentru că nouă lei sunt mai puțin decât zece.', s: { obiecte: [], creta: ['9,90 lei < 10,05 lei', '6,45 lei < 6,50 lei'], cretaY: 140 } },
  { c: 'B', q: { text: '3 lei și 50 de bani ? 345 de bani', rostit: 'Ce semn punem între trei lei și cincizeci de bani și trei sute patruzeci și cinci de bani?', var: ['>', '<', '='], corect: '>', bine: 'Corect! Trei lei și cincizeci de bani înseamnă trei sute cincizeci de bani, mai mult decât trei sute patruzeci și cinci.', rau: 'Transformăm în bani: trei sute cincizeci. Este mai mult decât trei sute patruzeci și cinci.' }, s: { creta: ['3 lei 50 de bani ? 345 de bani'], cretaY: 150 } },

  // La cumpărături
  { cap: 7, c: 'B', poza: 'arata', t: 'Totalul: adunăm lei cu lei și bani cu bani. Un caiet costă patru lei și cincizeci de bani, iar un pix trei lei și optzeci de bani. Cincizeci plus optzeci fac o sută treizeci de bani, adică un leu și treizeci de bani. Totalul: opt lei și treizeci de bani.', s: { obiecte: [ob('caiet', '📓', 200, 70, 60), ob('pix', '🖊️', 424, 70, 60)], creta: ['4,50 + 3,80', 'bani: 50 + 80 = 130 = 1 leu 30 de bani', 'lei: 4 + 3 + 1 = 8', '!total: 8,30 lei'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Restul îl aflăm numărând în sus, ca un casier. Bonul arată patruzeci și șase de lei și treizeci și cinci de bani, iar noi dăm o sută de lei. Plus șaizeci și cinci de bani fac patruzeci și șapte, plus trei lei fac cincizeci, plus cincizeci fac o sută. Restul: cincizeci și trei de lei și șaizeci și cinci de bani.', s: { obiecte: [ob('bon', '🧾', 120, 70, 70), et('pc', 'total: 46,35 lei', 330, 70, '#fde68a', 26), bancnota('b100', 100, 530, 70, 24)], creta: ['46,35 + 0,65 = 47', '47 + 3 = 50', '50 + 50 = 100', 'rest: 53,65 lei'], cretaY: 130 } },
  { c: 'C', poza: 'gandeste', t: 'Fac proba: prețul plus restul trebuie să dea banii dați. Patruzeci și șase de lei și treizeci și cinci de bani plus cincizeci și trei de lei și șaizeci și cinci de bani fac exact o sută!', s: { creta: ['proba: 46,35 + 53,65 = 100 lei'], cretaY: 160 } },
  { c: 'B', q: { text: 'Un suc costă 6,40 lei. Plătești cu 10 lei. Ce rest primești?', rostit: 'Un suc costă șase lei și patruzeci de bani. Plătești cu zece lei. Ce rest primești?', var: ['3,60 lei', '4,60 lei', '3,40 lei'], corect: '3,60 lei', bine: 'Bravo! Șaizeci de bani până la șapte lei, apoi trei lei până la zece: trei lei și șaizeci de bani.', rau: 'Numărăm în sus: de la șase lei și patruzeci de bani, șaizeci de bani fac șapte lei, apoi încă trei lei fac zece.' }, s: { obiecte: [ob('suc', '🧃', 312, 70, 70)], creta: ['6,40 + ? = 10'], cretaY: 160 } },
  { c: 'B', poza: 'arata', t: 'Bugetul este suma pe care o putem cheltui. Clasa are două sute de lei pentru o petrecere. Două pizza a câte cincizeci și cinci de lei costă o sută zece lei, patru sucuri a câte șapte lei și cincizeci de bani costă treizeci de lei, iar baloanele optsprezece lei și cincizeci de bani.', s: { obiecte: [et('buget', 'buget: 200 lei', 312, 40, '#bbf7d0', 26), et('l1', '🍕 2 × 55 lei', 120, 105, '#fffbea', 22), et('l2', '🧃 4 × 7,50 lei', 312, 105, '#fffbea', 22), et('l3', '🎈 18,50 lei', 504, 105, '#fffbea', 22)], creta: ['110 + 30 + 18,50 = 158,50 lei'], cretaY: 180 } },
  { c: 'B', q: { text: 'Câți lei rămân din bugetul de 200 de lei?', rostit: 'Câți lei rămân din bugetul de două sute de lei, dacă s-au cheltuit o sută cincizeci și opt de lei și cincizeci de bani?', var: ['41,50', '42,50', '51,50'], corect: '41,50', bine: 'Corect! Cincizeci de bani până la o sută cincizeci și nouă, apoi patruzeci și unu de lei până la două sute.', rau: 'Numărăm în sus: plus cincizeci de bani ajungem la o sută cincizeci și nouă, plus patruzeci și unu de lei la două sute.' }, s: { creta: ['total: 158,50 lei', 'rămân: 200 − 158,50 = ?'], cretaY: 180 } },
  { c: 'B', poza: 'arata', t: 'Economisim după un plan. Luca vrea o bicicletă de șase sute cincizeci de lei. Are o sută șaptezeci de lei și primește încă o sută de la bunici. Îi lipsesc trei sute optzeci de lei. În fiecare săptămână pune deoparte treizeci de lei.', s: { obiecte: [ob('bici', '🚲', 150, 80, 80), et('pb', '650 lei', 150, 160, '#fde68a', 26), ob('pusc', '🐷', 460, 80, 80), et('pp', '170 + 100 lei', 460, 160, '#bbf7d0', 24)], creta: ['lipsesc: 650 − 170 − 100 = 380 lei', '380 : 30 = 12 rest 20'], cretaY: 230 } },
  { c: 'B', q: { text: 'După câte săptămâni poate cumpăra Luca bicicleta?', var: [13, 12, 38], corect: 13, bine: 'Bravo! În douăsprezece săptămâni strânge trei sute șaizeci de lei, nu ajung. A treisprezecea săptămână aduce suma întreagă.', rau: 'Douăsprezece ori treizeci fac trei sute șaizeci, mai puțin decât trei sute optzeci. Îi mai trebuie o săptămână: treisprezece.' } },

  // Capcane
  { cap: 8, c: 'B', poza: 'gandeste', t: 'Prima capcană: virgula. Șapte virgulă cinci lei înseamnă șapte lei și cincizeci de bani, la fel ca șapte virgulă cincizeci. Dar șapte virgulă zero cinci înseamnă doar șapte lei și cinci bani!', s: { obiecte: [], creta: ['7,5 lei = 7,50 lei = 7 lei și 50 de bani', '7,05 lei = 7 lei și 5 bani'], cretaY: 130 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: banii care trec de o sută. Șaptezeci și cinci de bani plus patruzeci de bani fac o sută cincisprezece bani, adică un leu și cincisprezece bani. Leul acesta trebuie mutat la lei.', s: { creta: ['75 de bani + 40 de bani = 115 bani', '115 bani = 1 leu și 15 bani'], cretaY: 130 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: lei și euro. Cincizeci de lei și cincizeci de euro nu sunt aceeași sumă. Nu adunăm și nu schimbăm lei cu euro ca și cum ar fi aceeași monedă.', s: { obiecte: [bancnota('b50', 50, 200, 140, 30), et('dif', '≠', 312, 140, '#fecaca', 34), euro('eu50', 50, 430, 140, 30)], creta: [] } },
  { c: 'B', q: { text: 'Care preț, în lei, este cel mai mic?', var: ['4,08', '4,8', '4,75'], corect: '4,08', bine: 'Corect! Patru virgulă zero opt înseamnă patru lei și opt bani. Celelalte au optzeci și șaptezeci și cinci de bani.', rau: 'Patru virgulă opt înseamnă patru lei și optzeci de bani. Patru virgulă zero opt este doar patru lei și opt bani: cel mai mic.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: '60 de bani + 70 de bani = ?', rostit: 'Cât fac șaizeci de bani plus șaptezeci de bani?', var: ['1 leu și 30 de bani', '130 de lei', '13 bani'], corect: '1 leu și 30 de bani', bine: 'Bravo! O sută treizeci de bani înseamnă un leu și treizeci de bani.', rau: 'Șaizeci plus șaptezeci fac o sută treizeci de bani. O sută de bani fac un leu: un leu și treizeci de bani.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Leul este unitatea monetară a României. Un leu are 100 de bani.', 'Monede: 1, 5, 10, 50 de bani. Bancnote: de la 1 la 500 de lei.', 'Un euro are 100 de eurocenți. Lei pe lei, euro pe euro.', 'Prețul: leii înaintea virgulei, banii după ea (7,05 lei).', 'Din lei în bani: înmulțim leii cu 100 și adunăm banii.', 'Comparăm sumele după ce le aducem la aceeași unitate.', 'Proba restului: prețul plus restul fac banii dați.'] } } },
  { c: 'B', poza: 'arata', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Unitate monetară: banii unei țări, ca leul sau euro.', 'Schimb echivalent: aceeași sumă, alcătuită altfel.', 'Rest: banii primiți înapoi la plată.', 'Buget: suma pe care o putem cheltui.', 'A economisi: a pune bani deoparte.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Leul este unitatea monetară a României; banul este a suta parte dintr-un leu: 1 leu = 100 de bani.',
    'Monedele: 1, 5, 10, 50 de bani. Bancnotele: 1, 5, 10, 20, 50, 100, 200, 500 de lei.',
    'Euro: 1 euro = 100 de eurocenți. Schimburile se fac doar în aceeași monedă: lei pe lei, euro pe euro.',
    'Prețul cu virgulă: 12,50 lei = 12 lei și 50 de bani; 7,05 lei = 7 lei și 5 bani.',
    'Lei → bani: înmulțim leii cu 100 și adunăm banii (12 lei 7 bani = 1 207 bani). Bani → lei: ultimele două cifre sunt banii.',
    'Comparăm sume formate din monede și bancnote diferite după ce calculăm fiecare sumă în aceeași unitate.',
    'Totalul: lei cu lei, bani cu bani; 100 de bani fac un leu. Restul: numărăm în sus; proba: preț + rest = banii dați.',
  ],
  cuvinte: [
    { cuvant: 'unitate monetară', sens: 'banii unei țări (leul, euro)' },
    { cuvant: 'schimb echivalent', sens: 'aceeași sumă, alcătuită din alte monede sau bancnote' },
    { cuvant: 'rest', sens: 'banii primiți înapoi când dăm mai mult decât prețul' },
    { cuvant: 'buget', sens: 'suma pe care o putem cheltui' },
    { cuvant: 'a economisi', sens: 'a pune bani deoparte' },
  ],
  intrebari: [
    { q: 'Câți bani sunt în 9 lei și 5 bani?', r: '905 bani' },
    { q: 'Câte bancnote de 50 de lei fac 300 de lei?', r: '6 bancnote' },
    { q: 'Cumperi o carte de 23,40 lei și plătești cu 50 de lei. Ce rest primești?', r: '26,60 lei' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Un leu are o sută de bani. Socotește lei cu lei și bani cu bani.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Care este unitatea monetară a României?', undefined, 'leul', ['euro', 'banul'], 'Pe bancnotele noastre scrie LEI.'),
    e('Câte monede de 10 bani fac un leu?', 'Câte monede de zece bani fac un leu?', 10, [100, 5], 'Un leu are o sută de bani.'),
    e('Câte bancnote de 50 de lei fac 500 de lei?', 'Câte bancnote de cincizeci de lei fac cinci sute de lei?', 10, [5, 50], 'Două bancnote de cincizeci fac o sută.'),
    e('Câți eurocenți au 3 euro?', 'Câți eurocenți au trei euro?', 300, [30, 3000], 'Un euro are o sută de eurocenți.'),
    // mediu
    e('Câți bani sunt în 6 lei și 30 de bani?', 'Câți bani sunt în șase lei și treizeci de bani?', 630, [63, 6030], 'Înmulțește leii cu o sută și adună banii.'),
    e('O sumă are 1 905 bani. Câți lei întregi are?', 'O sumă are o mie nouă sute cinci bani. Câți lei întregi are?', 19, [190, 1], 'Ultimele două cifre sunt banii.'),
    e('Cum se scrie „5 lei și 8 bani”?', 'Cum se scrie cu virgulă prețul de cinci lei și opt bani?', '5,08 lei', ['5,8 lei', '58 lei'], 'După virgulă stau mereu două cifre pentru bani.'),
    e('Care sumă este mai mare: 2 bancnote de 10 lei sau 5 bancnote de 5 lei?', 'Care sumă este mai mare: două bancnote de zece lei sau cinci bancnote de cinci lei?', '5 bancnote de 5 lei', ['2 bancnote de 10 lei', 'sunt egale'], 'Calculează fiecare sumă.'),
    e('O carte costă 23,40 lei. Plătești cu 50 de lei. Ce rest primești?', 'O carte costă douăzeci și trei de lei și patruzeci de bani. Plătești cu cincizeci de lei. Ce rest primești?', '26,60 lei', ['27,60 lei', '26,40 lei'], 'Numără în sus: întâi până la douăzeci și patru de lei.'),
    e('De câte bancnote ai nevoie, cel mai puțin, pentru 380 de lei?', 'De câte bancnote ai nevoie, cel mai puțin, ca să plătești trei sute optzeci de lei?', 5, [4, 6], 'Începe cu cea mai mare bancnotă care încape: două sute.'),
    // de gândire
    e('Ilinca: 2 × 100 lei și 5 × 10 bani. Tudor: 4 × 50 lei și 3 × 50 de bani. Cine are mai mulți bani?', 'Ilinca are două bancnote de o sută de lei și cinci monede de zece bani. Tudor are patru bancnote de cincizeci de lei și trei monede de cincizeci de bani. Cine are mai mulți bani?', 'Tudor', ['Ilinca', 'au la fel'], 'Leii sunt la fel la amândoi. Compară banii.'),
    e('3 caiete a câte 4,50 lei și o riglă de 2,70 lei. Plătești cu 20 de lei. Ce rest primești?', 'Cumperi trei caiete a câte patru lei și cincizeci de bani și o riglă de doi lei și șaptezeci de bani. Plătești cu douăzeci de lei. Ce rest primești, în lei?', '3,80', ['4,80', '3,20'], 'Află totalul, apoi numără în sus până la douăzeci.'),
    e('Buget de 100 de lei. Cumperi o carte de 45,90 lei și un joc de 38,50 lei. Câți lei rămân?', 'Ai un buget de o sută de lei. Cumperi o carte de patruzeci și cinci de lei și nouăzeci de bani și un joc de treizeci și opt de lei și cincizeci de bani. Câți lei îți rămân?', '15,60', ['16,60', '15,40'], 'Nouăzeci de bani plus cincizeci de bani trec de o sută.'),
    e('Ai 60 de lei și pui deoparte câte 40 de lei pe săptămână. După câte săptămâni ai 350 de lei?', 'Ai șaizeci de lei și pui deoparte câte patruzeci de lei pe săptămână. După câte săptămâni ai cel puțin trei sute cincizeci de lei?', 8, [7, 9], 'Află cât lipsește. Dacă împărțirea are rest, mai trebuie o săptămână.'),
  ];
}
