// Matematică și explorarea mediului, clasa a II-a: Gândim logic cu „și”, „sau”, „nu”: numere până la 1000, propoziții adevărate și false, ghicitori de detectiv. Profesor: Cifo.
import { FINAL, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-si-sau-nu', titlu: 'Detectivii logicii: „și”, „sau”, „nu”', icon: '🕵️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-si-sau-nu'] };
export const CAPITOLE = ['Pornim', 'Și', 'Sau', 'Nu', 'Regula'];

// șase numere: pare sunt 48, 120, 236, 300; impare sunt 135, 77; mai mari decât 100 sunt 120, 135, 236, 300
const NUMERE = randCuv([['n48', '48'], ['n120', '120'], ['n135', '135'], ['n236', '236'], ['n77', '77'], ['n300', '300']], 140, { m: 30 });
const aprinde = (chei) => cu(NUMERE, chei, { lumina: true, bg: '#fde68a' });
const regula = (w) => ({ k: 'reg', w, box: true, m: 26, x: 312, y: 270, bg: '#bbf7d0' });
const propozitie = (k, w, bg, y) => ({ k, w, box: true, m: 24, x: 312, y, bg });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi suntem detectivi! Folosim cuvintele și, sau, nu ca să găsim exact ce căutăm.' },
  { c: 'C', poza: 'bucuros', t: 'Le știu de anul trecut! Pot să încerc și cu numere mari?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sigur! Căutăm numerele pare și mai mari decât o sută. Cu și, amândouă trebuie să fie adevărate deodată. Le găsim pe o sută douăzeci, două sute treizeci și șase și trei sute.', s: { obiecte: [...aprinde(['n120', 'n236', 'n300']), regula('par ȘI mai mare decât 100')] } },
  { c: 'B', q: { text: 'Câte numere de pe tablă sunt impare și mai mici decât 100?', rostit: 'Câte numere de pe tablă sunt impare și mai mici decât o sută?', var: [1, 2, 3], corect: 1, bine: 'Bravo! Doar șaptezeci și șapte este și impar, și mai mic decât o sută.', rau: 'Impare sunt o sută treizeci și cinci și șaptezeci și șapte. Dintre ele, doar șaptezeci și șapte e mai mic decât o sută. Este un singur număr.' }, s: { obiecte: [...NUMERE, regula('impar ȘI mai mic decât 100')] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cu sau, ajunge să fie adevărat un singur lucru. Numere impare sau mai mici decât o sută: o sută treizeci și cinci, șaptezeci și șapte și patruzeci și opt.', s: { obiecte: [...aprinde(['n135', 'n77', 'n48']), regula('impar SAU mai mic decât 100')] } },
  { c: 'C', poza: 'gandeste', t: 'Șaptezeci și șapte se potrivește de două ori. Îl număr de două ori?' },
  { c: 'B', poza: 'arata', t: 'Nu! Fiecare număr îl alegem o singură dată. Șaptezeci și șapte este și impar, și mai mic decât o sută, dar pe tablă este tot un singur număr.', s: { obiecte: [...cu(aprinde(['n135', 'n77', 'n48']), 'n77', { bg: '#fca5a5' }), regula('impar SAU mai mic decât 100')] } },
  { c: 'B', q: { text: 'Câte numere sunt mai mari decât 200 sau impare?', rostit: 'Câte numere de pe tablă sunt mai mari decât două sute sau impare?', var: [4, 2, 6], corect: 4, bine: 'Corect! Două sute treizeci și șase, trei sute, apoi cele impare: o sută treizeci și cinci și șaptezeci și șapte. Patru numere.', rau: 'Mai mari decât două sute sunt două sute treizeci și șase și trei sute. Impare sunt o sută treizeci și cinci și șaptezeci și șapte. În total, patru numere.' }, s: { obiecte: [...NUMERE, regula('mai mare decât 200 SAU impar')] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cuvântul nu întoarce o propoziție pe dos. Propoziția: trei sute este număr impar. Este falsă. Cu nu, devine adevărată: trei sute nu este număr impar.', s: { obiecte: [propozitie('p1', '300 este număr impar. ❌ fals', '#fecaca', 120), propozitie('p2', '300 NU este număr impar. ✅ adevărat', '#bbf7d0', 220)] } },
  { c: 'B', q: { text: 'Câte numere de pe tablă nu sunt pare?', var: [2, 4, 6], corect: 2, bine: 'Bravo! Numerele care nu sunt pare sunt impare: o sută treizeci și cinci și șaptezeci și șapte.', rau: 'Să nu fie par înseamnă să fie impar. Impare sunt doar două: o sută treizeci și cinci și șaptezeci și șapte.' }, s: { obiecte: [...NUMERE, regula('NU par')] } },
  { c: 'B', q: { text: '„250 nu este mai mic decât 205.” Este adevărat sau fals?', rostit: 'Două sute cincizeci nu este mai mic decât două sute cinci. Este adevărat sau fals?', var: ['adevărat', 'fals'], corect: 'adevărat', bine: 'Corect! Două sute cincizeci este mai mare decât două sute cinci, deci nu este mai mic.', rau: 'Două sute cincizeci are cinci zeci, iar două sute cinci nu are nicio zece. Două sute cincizeci e mai mare, deci propoziția e adevărată.' }, s: { obiecte: [propozitie('p1', '250 NU este mai mic decât 205.', '#e0f2fe', 150)] } },
  { c: 'B', q: { text: 'Ghicitoare: sunt între 50 și 60, sunt par și nu mă termin cu 2, 4 sau 8. Ce număr sunt?', rostit: 'Ghicitoare: sunt între cincizeci și șaizeci, sunt par și nu mă termin cu doi, patru sau opt. Ce număr sunt?', var: [56, 54, 57], corect: 56, bine: 'Bravo! Între cincizeci și șaizeci, numerele pare sunt cincizeci și doi, cincizeci și patru, cincizeci și șase și cincizeci și opt. Rămâne doar cincizeci și șase.', rau: 'Pare între cincizeci și șaizeci: cincizeci și doi, cincizeci și patru, cincizeci și șase, cincizeci și opt. Fără cele terminate cu doi, patru sau opt, rămâne cincizeci și șase.' }, s: { obiecte: [{ k: 'lupa', e: '🔍', x: 312, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Ana spune: „Am un frate și o soră.” Ana are doar un frate. A spus adevărul?', rostit: 'Ana spune: am un frate și o soră. Ana are doar un frate. A spus adevărul?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Cu și, amândouă trebuie să fie adevărate. Ana nu are soră, deci propoziția e falsă.', rau: 'Cu și, trebuie să fie adevărate amândouă. Ana are frate, dar nu are soră, deci nu a spus adevărul.' }, s: { obiecte: [{ k: 'a', e: '👦', x: 220, y: 150, m: 100 }, { k: 'b', e: '👧', x: 404, y: 150, m: 100, tai: true }] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Și cere amândouă, sau cere măcar una, iar nu întoarce propoziția pe dos.', s: { obiecte: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile detectivului.', s: { obiecte: [], card: { titlu: '⭐ Și, sau, nu', randuri: ['ȘI: adevărat doar dacă amândouă sunt adevărate.', 'SAU: adevărat dacă măcar una este adevărată.', 'NU: schimbă adevărat în fals și fals în adevărat.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'ȘI: amândouă deodată. SAU: măcar una. NU: întoarce propoziția pe dos.' });
  return [
    e('Care număr este par și mai mare decât 500?', 'Care număr este par și mai mare decât cinci sute?', 640, [535, 480]),
    e('Care număr este mai mic decât 10 sau mai mare decât 900?', 'Care număr este mai mic decât zece sau mai mare decât nouă sute?', 950, [500, 100]),
    e('Care număr nu este impar?', null, 74, [31, 99]),
    e('„400 nu este mai mare decât 399.” Adevărat sau fals?', 'Patru sute nu este mai mare decât trei sute nouăzeci și nouă. Adevărat sau fals?', 'fals', ['adevărat']),
    e('Ce vietate zboară și nu este pasăre?', null, 'fluturele', ['vrabia', 'pisica']),
    e('Câte numere de la 1 la 10 sunt pare sau mai mari decât 7?', 'Câte numere de la unu la zece sunt pare sau mai mari decât șapte?', 6, [8, 5]),
  ];
}
