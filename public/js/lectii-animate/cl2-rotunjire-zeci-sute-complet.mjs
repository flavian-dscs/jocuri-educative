// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Rotunjim numerele până la 1000 la zeci și la sute, pe larg:
// ce înseamnă a rotunji, zecile și sutele vecine, cifra care decide, numerele deja rotunde, același număr rotunjit în două feluri,
// capcanele (nouă la zeci și la sute, rotunjirea în doi pași), semnul aproximativ egal, estimarea la adunare și la scădere,
// verificarea unui rezultat prin estimare. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-rotunjire-zeci-sute-complet', baza: 'cl2-rotunjire-zeci-sute', titlu: 'Rotunjim la zeci și la sute', icon: '🎯', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-rotunjire-zeci-sute'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// axa numerelor: o linie cu 11 gradații, din `pas` în `pas`, pornind de la `de`; capetele (zecile sau sutele întregi) sunt galbene.
// `nr` = numărul de rotunjit, pe un cartonaș galben deasupra axei, la locul lui; `lum` = gradațiile luminate (pașii numărați)
const AX = (i) => 42 + i * 54;
const axa = (de, pas, { nr = null, lum = [], y = 200 } = {}) => [
  { k: 'linie', w: '—'.repeat(23), m: 26, c: '#fff', x: 312, y },
  ...Array.from({ length: 11 }, (_, i) => {
    const v = de + i * pas;
    return { k: `t${i}`, w: '|', l: String(v), m: 30, c: i % 10 === 0 ? '#fde68a' : '#fff', x: AX(i), y: y + 16, lumina: lum.includes(v) };
  }),
  ...(nr != null ? [{ k: 'nr', w: String(nr), box: true, bg: '#fde68a', m: 28, x: Math.round(AX((nr - de) / pas)), y: y - 70 }, { k: 'sageata', e: '⬇️', m: 30, x: Math.round(AX((nr - de) / pas)), y: y - 30 }] : []),
];
// un număr de trei cifre pe cartonașe S Z U; cifra de pe locul `lum` (cea care decide) este luminată
const XS = 232, XZ = 312, XU = 392;
const cifre = (n, lum = null, y = 110) => [
  ...[['hs', 'S', XS], ['hz', 'Z', XZ], ['hu', 'U', XU]].map(([k, w, x]) => ({ k, w, m: 32, c: '#fde68a', x, y: y - 68 })),
  ...[['cs', Math.floor(n / 100), XS, 's'], ['cz', Math.floor(n / 10) % 10, XZ, 'z'], ['cu', n % 10, XU, 'u']].map(([k, c, x, col]) => ({ k, w: String(c), box: true, m: 50, x, y, bg: lum === col ? '#fde68a' : '#fffbea', lumina: lum === col })),
];
const STADION = [{ k: 'minge', e: '⚽', l: '487 de spectatori', m: 80, x: 312, y: 100 }];
const CARTE = [{ k: 'carte', e: '📖', l: '704 pagini', m: 70, x: 170, y: 90 }, { k: 'citit', e: '✅', l: 'citite: 296', m: 60, x: 454, y: 90 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi rotunjim numerele până la o mie, la zeci și la sute. Aflăm pe larg când rotunjim în sus, când în jos și cum ne ajută rotunjirea să estimăm.' },
  { c: 'C', poza: 'gandeste', t: 'La meciul de fotbal au venit patru sute optzeci și șapte de spectatori. La știri s-a spus: cam cinci sute. De ce nu au spus numărul exact?', s: { obiecte: STADION, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pentru că nu era nevoie de el! A rotunji înseamnă a înlocui un număr cu un număr rotund, apropiat de el. Numerele rotunde se termină cu un zero, ca patru sute nouăzeci, sau cu două zerouri, ca cinci sute.', s: { creta: ['487 → cam 500', 'rotunde: 490, 500, 300'], cretaY: 220 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Începem cu zecile. Patru sute șaptezeci și șase stă între două zeci întregi. Una este patru sute șaptezeci, cealaltă este patru sute optzeci. Le spunem zecile vecine.', s: { obiecte: axa(470, 1, { nr: 476 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pe axă se vede: patru sute șaptezeci și șase este mai aproape de patru sute optzeci. Până acolo are patru pași, iar înapoi, până la patru sute șaptezeci, are șase. Rotunjim în sus.', s: { obiecte: axa(470, 1, { nr: 476, lum: [477, 478, 479, 480] }), creta: ['476 → 480'], cretaY: 20 } },
  { c: 'B', poza: 'arata', t: 'Nu e nevoie să desenăm de fiecare dată. La zeci ne uităm la cifra unităților. Zero, unu, doi, trei sau patru: rotunjim în jos. Cinci, șase, șapte, opt sau nouă: rotunjim în sus.', s: { obiecte: cifre(476, 'u'), creta: ['0, 1, 2, 3, 4 → în jos', '5, 6, 7, 8, 9 → în sus'], cretaY: 220 } },
  { c: 'B', q: { text: 'Ce număr cu zeci întregi vine imediat după 652?', rostit: 'Ce număr rotund, cu zeci întregi, vine imediat după șase sute cincizeci și doi?', var: [660, 650, 700], corect: 660, bine: 'Bravo! Șase sute cincizeci și doi stă după șase sute cincizeci și înainte de șase sute șaizeci. Unitățile sunt doi, deci se rotunjește în jos, la șase sute cincizeci.', rau: 'Zecile întregi se termină cu zero. După șase sute cincizeci și doi, prima zece întreagă este șase sute șaizeci.' }, s: { obiecte: cifre(652), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum la sute. Sutele vecine ale lui patru sute șaptezeci și șase sunt patru sute și cinci sute. La sute ne uităm la cifra zecilor. Ea este șapte, deci rotunjim în sus, la cinci sute.', s: { obiecte: axa(400, 10, { nr: 476 }), creta: ['476 → 500'], cretaY: 20 } },
  { c: 'B', poza: 'arata', t: 'Vezi? Același număr dă rezultate diferite. Rotunjit la zeci, devine patru sute optzeci. Rotunjit la sute, devine cinci sute. De aceea spunem mereu la ce rotunjim.', s: { obiecte: cifre(476), creta: ['la zeci: 476 → 480', 'la sute: 476 → 500'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Un număr deja rotund nu se schimbă. Patru sute șaptezeci, rotunjit la zeci, rămâne patru sute șaptezeci, pentru că unitățile sunt zero.', s: { obiecte: cifre(470, 'u'), creta: ['la zeci: 470 → 470'], cretaY: 230 } },
  { c: 'B', q: { text: 'Rotunjește la zeci: 803', rostit: 'Rotunjește la zeci numărul opt sute trei.', var: [800, 810, 900], corect: 800, bine: 'Corect! Unitățile sunt trei, deci rotunjim în jos, la opt sute. Opt sute este și el o zece întreagă.', rau: 'La zeci ne uităm la unități: trei. Rotunjim în jos, la opt sute.' }, s: { obiecte: cifre(803), creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Rotunjește la zeci opt sute treizeci și cinci. Spune-mi întâi la ce cifră te uiți.', s: { obiecte: cifre(835), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Mă uit la unități: cinci. La cinci rotunjim în sus, deci opt sute patruzeci.', s: { obiecte: cifre(835, 'u'), creta: ['835 → 840'], cretaY: 230 } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Cinci stă chiar la mijloc: la cinci pași de opt sute treizeci și la cinci pași de opt sute patruzeci. Pentru mijloc, regula spune: rotunjim în sus.', s: { obiecte: axa(830, 1, { nr: 835 }), creta: ['835 → 840'], cretaY: 20 } },
  { c: 'B', q: { text: 'Rotunjește la sute: 361', rostit: 'Rotunjește la sute numărul trei sute șaizeci și unu.', var: [400, 300, 360], corect: 400, bine: 'Bravo! La sute decide cifra zecilor: șase. Rotunjim în sus, la patru sute.', rau: 'La sute ne uităm la zeci, nu la unități. Zecile sunt șase, deci rotunjim în sus: patru sute.' }, s: { obiecte: cifre(361), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Acum le fac pe amândouă! Șase sute douăzeci și nouă. La zeci, unitățile sunt nouă: șase sute treizeci. La sute, zecile sunt doi: șase sute.', s: { obiecte: cifre(629), creta: ['la zeci: 629 → 630', 'la sute: 629 → 600'], cretaY: 220 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Ai observat? Rotunjit la zeci, numărul se termină cu un zero. Rotunjit la sute, se termină cu două zerouri. Așa îți verifici repede răspunsul.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nouă la zeci. Rotunjim la zeci șase sute nouăzeci și opt. Unitățile sunt opt, deci urcăm. Dar după șase sute nouăzeci vine șapte sute! Se schimbă și sutele.', s: { obiecte: axa(690, 1, { nr: 698 }), creta: ['698 → 700'], cretaY: 20 } },
  { c: 'B', q: { text: 'Rotunjește la zeci: 396', rostit: 'Rotunjește la zeci numărul trei sute nouăzeci și șase.', var: [400, 390, 300], corect: 400, bine: 'Corect! Unitățile sunt șase, deci urcăm la zecea următoare. După trei sute nouăzeci vine patru sute.', rau: 'Unitățile sunt șase, deci rotunjim în sus. Zecea de după trei sute nouăzeci este patru sute.' }, s: { obiecte: cifre(396), creta: [] } },
  { c: 'B', poza: 'arata', t: 'La fel se întâmplă sus de tot. Nouă sute șaizeci și cinci, rotunjit la sute: zecile sunt șase, deci urcăm. După nouă sute vine o mie!', s: { obiecte: axa(900, 10, { nr: 965 }), creta: ['965 → 1000'], cretaY: 20 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: rotunjirea în doi pași. Unii rotunjesc trei sute patruzeci și opt întâi la zeci, trei sute cincizeci, apoi la sute, patru sute. Greșit! La sute ne uităm direct la zeci: patru. Rezultatul este trei sute.', s: { obiecte: cifre(348, 'z'), creta: ['greșit: 348 → 350 → 400', 'corect: 348 → 300'], cretaY: 220 } },
  { c: 'B', q: { text: 'Rotunjește la sute: 449', rostit: 'Rotunjește la sute numărul patru sute patruzeci și nouă.', var: [400, 500, 450], corect: 400, bine: 'Bravo! Cele nouă unități nu contează aici. Zecile sunt patru, deci rotunjim în jos, la patru sute.', rau: 'La sute decide doar cifra zecilor: patru. Rotunjim în jos, la patru sute. Unitățile nu contează aici.' }, s: { obiecte: cifre(449), creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Rotunjirea ne ajută să estimăm. A estima înseamnă a afla cam cât iese, fără calcul exact. Pentru cam cât folosim semnul aproximativ egal, un egal cu liniile ondulate.', s: { obiecte: STADION, creta: ['≈ înseamnă aproximativ egal', '487 ≈ 500'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Estimăm și la scădere. O carte are șapte sute patru pagini, iar Ana a citit două sute nouăzeci și șase. Cam câte pagini mai are? Rotunjim la sute: șapte sute minus trei sute fac patru sute.', s: { obiecte: CARTE, creta: ['704 → 700, 296 → 300', '!700 − 300 = 400'], cretaY: 210 } },
  { c: 'B', q: { text: 'Cam cât fac 812 − 395?', rostit: 'Rotunjim la sute și estimăm. Cam cât fac opt sute doisprezece minus trei sute nouăzeci și cinci?', var: [400, 500, 300], corect: 400, bine: 'Super! Opt sute doisprezece devine opt sute, trei sute nouăzeci și cinci devine patru sute. Opt sute minus patru sute fac patru sute.', rau: 'Rotunjim: opt sute doisprezece devine opt sute, iar trei sute nouăzeci și cinci devine patru sute. Diferența este cam patru sute.' }, s: { obiecte: [], creta: ['812 − 395 ≈ ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Estimarea ne ajută să prindem greșelile. Dan a socotit patru sute doisprezece plus două sute optzeci și cinci și i-a ieșit nouă sute nouăzeci și șapte. Estimăm: patru sute plus trei sute fac cam șapte sute.', s: { creta: ['412 + 285 = 997 ?', '400 + 300 = 700'], cretaY: 150 } },
  { c: 'B', q: { text: 'Rezultatul lui Dan, 997, este corect sau greșit?', rostit: 'Estimarea dă cam șapte sute. Rezultatul lui Dan, nouă sute nouăzeci și șapte, este corect sau greșit?', var: ['greșit', 'corect'], corect: 'greșit', bine: 'Bravo! Nouă sute nouăzeci și șapte este prea departe de șapte sute. Socotit din nou: patru sute doisprezece plus două sute optzeci și cinci fac șase sute nouăzeci și șapte.', rau: 'Estimarea spune cam șapte sute, iar nouă sute nouăzeci și șapte e mult prea departe. Rezultatul corect este șase sute nouăzeci și șapte.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Când rezultatul e departe de estimare, mai socotesc o dată.', s: { creta: ['400 + 300 = 700', '!412 + 285 = 697'], cretaY: 150 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum rotunjim și cum estimăm.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Rotunjim și estimăm', randuri: ['La zeci ne uităm la unități: 476 → 480.', 'La sute ne uităm la zeci: 476 → 500.', 'De la 0 la 4 în jos, de la 5 la 9 în sus.', 'Rotunjim direct, nu în doi pași: 348 → 300.', 'Estimăm: 704 − 296 este cam 700 − 300 = 400.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La zeci te uiți la unități, la sute te uiți la zeci. De la cinci în sus, rotunjești în sus.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Rotunjește la zeci: 572', 'Rotunjește la zeci numărul cinci sute șaptezeci și doi.', 570, [580, 600]),
    b('Rotunjește la zeci: 916', 'Rotunjește la zeci numărul nouă sute șaisprezece.', 920, [910, 900]),
    b('Rotunjește la sute: 728', 'Rotunjește la sute numărul șapte sute douăzeci și opt.', 700, [800, 730]),
    // mediu
    e('Rotunjește la sute: 851', 'Rotunjește la sute numărul opt sute cincizeci și unu.', 900, [800, 850]),
    e('Rotunjește la zeci: 297', 'Rotunjește la zeci numărul două sute nouăzeci și șapte.', 300, [290, 200], 'Unitățile sunt șapte, deci urci. Ce zece vine după două sute nouăzeci?'),
    e('Cam cât fac 398 + 203?', 'Rotunjește la sute și estimează. Cam cât fac trei sute nouăzeci și opt plus două sute trei?', 600, [500, 700], 'Rotunjește fiecare număr la sute, apoi adună sutele.'),
    // de gândire
    e('Rotunjit la zeci, un număr devine 450. Care poate fi?', 'Rotunjit la zeci, un număr devine patru sute cincizeci. Care poate fi numărul?', 446, [455, 439], 'Rotunjește fiecare variantă la zeci și vezi care dă patru sute cincizeci.'),
    e('Rotunjește la sute: 952', 'Rotunjește la sute numărul nouă sute cincizeci și doi.', 1000, [900, 950], 'Zecile sunt cinci, deci urci. Ce sută vine după nouă sute?'),
  ];
}
