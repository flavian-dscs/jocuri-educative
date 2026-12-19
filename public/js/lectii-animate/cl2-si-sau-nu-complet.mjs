// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Gândim logic cu „și”, „sau”, „nu”, pe larg:
// propoziția adevărată și propoziția falsă, „și” (amândouă condițiile), „sau” (măcar una, pot fi și amândouă), „nu” (pe dos),
// figuri după culoare și formă, numere până la 1000 sortate după două criterii într-un tabel, capcanele („sau” din vorbirea
// de zi cu zi, „nu mai mare decât” cuprinde și numărul însuși, propoziția cu „și” adevărată doar pe jumătate),
// un caz de detectiv cu indicii și o problemă din viața clasei. Profesor: Cifo.
import { FINAL, rand, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-si-sau-nu-complet', baza: 'cl2-si-sau-nu', titlu: 'Detectivii logicii: „și”, „sau”, „nu”', icon: '🕵️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-si-sau-nu'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const regula = (w, y = 300) => ({ k: 'reg', w, box: true, m: 26, x: 312, y, bg: '#bbf7d0' });
const propozitie = (k, w, bg, y) => ({ k, w, box: true, m: 24, x: 312, y, bg });
const aprins = { lumina: true, bg: '#fde68a' };

// cinci figuri: cerc roșu, pătrat roșu, cerc albastru, pătrat albastru, cerc galben
const FIGURI = rand([['f1', '🔴', 'cerc roșu'], ['f2', '🟥', 'pătrat roșu'], ['f3', '🔵', 'cerc albastru'], ['f4', '🟦', 'pătrat albastru'], ['f5', '🟡', 'cerc galben']], 140, { m: 76 });

// opt numere, pe două rânduri (cinci și trei): pare 40, 72, 230, 500; impare 15, 99, 105, 351
const NUMERE = [
  ...randCuv([['n15', '15'], ['n40', '40'], ['n72', '72'], ['n99', '99'], ['n105', '105']], 90),
  ...randCuv([['n230', '230'], ['n351', '351'], ['n500', '500']], 180),
];
// tabelul cu două criterii: pe rânduri par / impar, pe coloane sub 100 / 100 sau peste
const loc = { n40: [290, 160], n72: [370, 160], n230: [460, 160], n500: [540, 160], n15: [290, 260], n99: [370, 260], n105: [460, 260], n351: [540, 260] };
const TABEL = [
  { k: 'hc1', w: 'sub 100', box: true, m: 22, x: 330, y: 70, bg: '#bfdbfe' },
  { k: 'hc2', w: '100 sau peste', box: true, m: 22, x: 500, y: 70, bg: '#bfdbfe' },
  { k: 'hr1', w: 'par', box: true, m: 22, x: 130, y: 160, bg: '#bfdbfe' },
  { k: 'hr2', w: 'impar', box: true, m: 22, x: 130, y: 260, bg: '#bfdbfe' },
  ...NUMERE.map((o) => ({ ...o, m: 26, x: loc[o.k][0], y: loc[o.k][1] })),
];
// cazul detectivului: șase numere suspecte, pe două rânduri
const SUSPECTI = [
  ...randCuv([['d205', '205'], ['d240', '240'], ['d250', '250']], 90),
  ...randCuv([['d310', '310'], ['d260', '260'], ['d248', '248']], 170),
];
const taiat = { tai: true, bg: '#e5e7eb' };
const DESENE = [
  { k: 'c1', e: '🌻', l: 'Ioana: o floare', x: 90, y: 130, m: 70 },
  { k: 'c2', e: '🐕', l: 'Mihai: un câine', x: 240, y: 130, m: 70 },
  { k: 'c3', e: '🐕🌳', l: 'Sara: câine și copac', x: 400, y: 130, m: 60 },
  { k: 'c4', e: '🚗', l: 'Dan: o mașină', x: 550, y: 130, m: 70 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi suntem din nou detectivi. Învățăm pe larg cuvintele și, sau, nu, și cum verificăm dacă un indiciu e adevărat.' },
  { c: 'C', poza: 'gandeste', t: 'Ce este, de fapt, un indiciu?' },
  { c: 'B', poza: 'arata', t: 'Un indiciu este o propoziție care spune ceva. Ea poate fi adevărată sau falsă. Cinci este mai mic decât opt: adevărat. Zece este număr impar: fals.', s: { obiecte: [propozitie('p1', '5 este mai mic decât 8. ✅ adevărat', '#bbf7d0', 120), propozitie('p2', '10 este număr impar. ❌ fals', '#fecaca', 220)] } },
  { c: 'B', q: { text: '„Un triunghi are patru laturi.” Adevărat sau fals?', rostit: 'Un triunghi are patru laturi. Este adevărat sau fals?', var: ['adevărat', 'fals'], corect: 'fals', bine: 'Bravo! Triunghiul are trei laturi, deci propoziția este falsă.', rau: 'Numără laturile triunghiului: sunt trei. Propoziția spune patru, deci este falsă.' }, s: { obiecte: [{ k: 'tri', e: '🔺', x: 312, y: 150, m: 120 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată cinci figuri. Unele sunt cercuri, altele sunt pătrate. Unele sunt roșii, altele nu. Le cercetăm pe rând cu cele trei cuvinte.', s: { obiecte: FIGURI } },
  { c: 'B', poza: 'arata', t: 'Cuvântul și leagă două condiții. Căutăm o figură roșie și pătrată. Ea trebuie să le îndeplinească pe amândouă deodată. Se potrivește doar pătratul roșu.', s: { obiecte: [...cu(FIGURI, 'f2', aprins), regula('roșu ȘI pătrat')] } },
  { c: 'B', poza: 'arata', t: 'Cuvântul sau e mai darnic. Căutăm figuri roșii sau pătrate. Ajunge o singură condiție. Se potrivesc cercul roșu, pătratul roșu și pătratul albastru.', s: { obiecte: [...cu(FIGURI, ['f1', 'f2', 'f4'], aprins), regula('roșu SAU pătrat')] } },
  { c: 'C', poza: 'gandeste', t: 'Pătratul roșu este și roșu, și pătrat. El intră și la sau?' },
  { c: 'B', poza: 'bucuros', t: 'Da! La sau intră și figurile care îndeplinesc amândouă condițiile. Sau înseamnă măcar una: una dintre ele sau amândouă.' },
  { c: 'B', poza: 'arata', t: 'Cuvântul nu întoarce totul pe dos. Figurile care nu sunt roșii sunt toate celelalte: cercul albastru, pătratul albastru și cercul galben.', s: { obiecte: [...cu(FIGURI, ['f3', 'f4', 'f5'], aprins), regula('NU roșu')] } },
  { c: 'B', q: { text: 'Câte figuri nu sunt cercuri?', var: [2, 3, 1], corect: 2, bine: 'Corect! Nu sunt cercuri cele două pătrate: cel roșu și cel albastru.', rau: 'Să nu fie cerc înseamnă aici să fie pătrat. Pătrate sunt două: cel roșu și cel albastru.' }, s: { obiecte: [...FIGURI, regula('NU cerc')] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm cu numere până la o mie. Tu cauți, eu aprind. Care numere sunt pare și mai mici decât o sută?', s: { obiecte: [...NUMERE, regula('par ȘI mai mic decât 100', 290)] } },
  { c: 'C', poza: 'bucuros', t: 'Patruzeci și șaptezeci și doi! Sunt pare și sunt mai mici decât o sută.', s: { obiecte: [...cu(NUMERE, ['n40', 'n72'], aprins), regula('par ȘI mai mic decât 100', 290)] } },
  { c: 'B', q: { text: 'Câte numere sunt impare sau mai mari decât 300?', rostit: 'Câte numere de pe tablă sunt impare sau mai mari decât trei sute?', var: [5, 6, 4], corect: 5, bine: 'Bravo! Impare sunt cincisprezece, nouăzeci și nouă, o sută cinci și trei sute cincizeci și unu. Se adaugă cinci sute. Trei sute cincizeci și unu se numără o singură dată: cinci numere.', rau: 'Impare sunt patru numere. Mai mari decât trei sute sunt trei sute cincizeci și unu și cinci sute. Trei sute cincizeci și unu e deja numărat, deci se adaugă doar cinci sute: cinci numere.' }, s: { obiecte: [...NUMERE, regula('impar SAU mai mare decât 300', 290)] } },
  { c: 'B', poza: 'arata', t: 'Putem așeza numerele într-un tabel, după două criterii. Pe rânduri, par sau impar. Pe coloane, sub o sută sau de la o sută în sus. Fiecare număr are un singur loc.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'În ce căsuță punem numărul 64?', rostit: 'În ce căsuță a tabelului punem numărul șaizeci și patru?', var: ['par, sub o sută', 'impar, sub o sută', 'par, peste o sută'], corect: 'par, sub o sută', bine: 'Corect! Șaizeci și patru se termină cu patru, deci e par. Și e mai mic decât o sută. Stă lângă patruzeci și șaptezeci și doi.', rau: 'Șaizeci și patru se termină cu patru, deci e par. Și e mai mic decât o sută. Căsuța lui este: par, sub o sută.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: sau din vorbirea de zi cu zi. Mama te întreabă: vrei un măr sau o pară? Acolo alegi doar unul. La matematică, sau înseamnă măcar una, deci pot fi adevărate și amândouă.', s: { obiecte: [{ k: 'mar', e: '🍎', x: 200, y: 140, m: 100 }, { k: 'sau', w: 'SAU', m: 40, x: 312, y: 140 }, { k: 'para', e: '🍐', x: 424, y: 140, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu mai mare decât. Numărul care nu este mai mare decât cincizeci poate fi mai mic decât cincizeci. Dar poate fi și chiar cincizeci!', s: { obiecte: [], creta: ['NU mai mare decât 50:', '49 se potrivește', '50 se potrivește', '51 nu se potrivește'], cretaY: 100 } },
  { c: 'B', q: { text: '„50 nu este mai mare decât 50.” Adevărat sau fals?', rostit: 'Cincizeci nu este mai mare decât cincizeci. Este adevărat sau fals?', var: ['adevărat', 'fals'], corect: 'adevărat', bine: 'Bravo! Cincizeci este egal cu cincizeci, nu mai mare. Deci propoziția este adevărată.', rau: 'Un număr nu este mai mare decât el însuși, este egal cu el. Propoziția este adevărată.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: propoziția cu și adevărată doar pe jumătate. Balena trăiește în apă și are patru picioare. Prima parte e adevărată, a doua e falsă. Cu și, toată propoziția este falsă.', s: { obiecte: [{ k: 'bal', e: '🐋', x: 312, y: 110, m: 100 }, propozitie('p1', 'trăiește în apă ✅', '#bbf7d0', 230), propozitie('p2', 'are patru picioare ❌', '#fecaca', 300)], creta: [] } },
  { c: 'B', q: { text: '„Pinguinul este pasăre și zboară.” Adevărat sau fals?', rostit: 'Pinguinul este pasăre și zboară. Este adevărat sau fals?', var: ['adevărat', 'fals'], corect: 'fals', bine: 'Corect! Pinguinul este pasăre, dar nu zboară, ci înoată. O parte e falsă, deci cu și totul e fals.', rau: 'Pinguinul este pasăre, asta e adevărat. Dar nu zboară. Cu și, ajunge o parte falsă ca toată propoziția să fie falsă.' }, s: { obiecte: [{ k: 'bal', e: '🐧', x: 312, y: 150, m: 120 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Un caz adevărat de detectiv: ghicim numărul ascuns. Primul indiciu: este între două sute și trei sute. Trei sute zece nu se potrivește, îl tăiem.', s: { obiecte: [...cu(SUSPECTI, 'd310', taiat), regula('între 200 și 300', 280)] } },
  { c: 'B', poza: 'arata', t: 'Al doilea indiciu: se termină cu zero sau cu cinci, și nu este impar. Două sute patruzeci și opt nu se termină așa. Două sute cinci este impar. Îi tăiem pe amândoi.', s: { obiecte: [...cu(SUSPECTI, ['d310', 'd248', 'd205'], taiat), regula('se termină cu 0 SAU cu 5, NU impar', 280)] } },
  { c: 'B', q: { text: 'Ultimul indiciu: cifra zecilor nu este pară. Care este numărul?', rostit: 'Ultimul indiciu: cifra zecilor nu este un număr par. Care este numărul ascuns?', var: [250, 240, 260], corect: 250, bine: 'Bravo! Ai prins numărul ascuns. La două sute cincizeci, cifra zecilor este cinci, care e impar. La celelalte, patru și șase sunt pare.', rau: 'Uită-te la cifra din mijloc. Patru și șase sunt pare. Doar cinci este impar, deci numărul este două sute cincizeci.' }, s: { obiecte: [...cu(SUSPECTI, ['d310', 'd248', 'd205'], taiat), regula('cifra zecilor NU este pară', 280)] } },
  { c: 'B', poza: 'arata', t: 'Și acum o problemă din clasă. La concursul de desen primesc diplomă copiii care au desenat un animal sau o plantă. Uită-te la desene.', s: { obiecte: [...DESENE, regula('animal SAU plantă', 280)] } },
  { c: 'B', q: { text: 'Câți copii primesc diplomă?', var: [3, 2, 4], corect: 3, bine: 'Corect! Ioana are o plantă, Mihai un animal, iar Sara pe amândouă. Doar Dan, cu mașina, nu primește. Trei copii.', rau: 'Ioana are o plantă, Mihai un animal. Sara are și animal, și plantă, iar la sau primește și ea. Dan nu are nici animal, nici plantă. Sunt trei copii.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu cum verific orice indiciu: întâi fiecare parte, apoi cuvântul care le leagă.', s: { obiecte: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile detectivului logicii.', s: { obiecte: [], card: { titlu: '⭐ Și, sau, nu', randuri: ['O propoziție poate fi adevărată sau falsă.', 'ȘI: adevărată doar dacă ambele părți sunt adevărate.', 'SAU: adevărată dacă măcar o parte este adevărată, pot fi și amândouă.', 'NU: schimbă adevărat în fals și fals în adevărat.', 'NU mai mare decât 50: se potrivește și 50.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'ȘI: amândouă deodată. SAU: măcar una, pot fi și amândouă. NU: întoarce propoziția pe dos.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care număr este par și mai mic decât 50?', 'Care număr este par și mai mic decât cincizeci?', 36, [63, 58], 'Verifică pe rând: se termină cu cifră pară? Este mai mic decât cincizeci?'),
    b('„7 este număr par.” Adevărat sau fals?', 'Șapte este număr par. Adevărat sau fals?', 'fals', ['adevărat'], 'Șapte se termină cu cifra șapte, care este impară.'),
    b('Care figură nu este cerc?', null, 'pătratul', ['cercul roșu', 'cercul albastru']),
    // mediu
    e('Câte numere de la 1 la 10 sunt impare și mai mari decât 4?', 'Câte numere de la unu la zece sunt impare și mai mari decât patru?', 3, [5, 2], 'Scrie numerele impare până la zece, apoi păstrează-le doar pe cele mai mari decât patru.'),
    e('Care număr este mai mic decât 100 sau mai mare decât 800?', 'Care număr este mai mic decât o sută sau mai mare decât opt sute?', 850, [450, 300]),
    e('„9 este impar și 9 este mai mare decât 10.” Adevărat sau fals?', 'Nouă este impar și nouă este mai mare decât zece. Adevărat sau fals?', 'fals', ['adevărat'], 'Cu și, trebuie să fie adevărate ambele părți. Verifică-le pe rând.'),
    // de gândire
    e('Care număr nu este mai mare decât 300?', 'Care număr nu este mai mare decât trei sute?', 300, [301, 310], 'Un număr egal cu trei sute nu este mai mare decât trei sute.'),
    e('Sunt între 40 și 50, sunt impar și nu mă termin cu 1, 3, 5 sau 7. Cine sunt?', 'Sunt între patruzeci și cincizeci, sunt impar și nu mă termin cu unu, trei, cinci sau șapte. Cine sunt?', 49, [47, 48], 'Scrie numerele impare dintre patruzeci și cincizeci, apoi taie-le pe cele interzise.'),
  ];
}
