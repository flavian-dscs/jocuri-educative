// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Sănătatea – alimentația sănătoasă, pe larg:
// cele trei „treburi” ale hranei (energie, creștere, apărare), grupele de alimente și ce ne dă fiecare (proteine, vitamine,
// fibre), puțină grăsime, zahăr și sare, curcubeul din farfurie; exersăm: completăm o farfurie, gustarea din ghiozdan,
// cele cinci mese ale zilei; capcanele (sucul din cutie și zahărul ascuns, chipsurile nu sunt legume, data de expirare);
// aplicăm: obiceiurile de la masă, alergiile colegilor, paharele de apă ale zilei, un meniu echilibrat. Profesor: Labo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-alimentatie-sanatoasa-complet', baza: 'cl2-alimentatie-sanatoasa', titlu: 'Alimentația sănătoasă: farfuria echilibrată', icon: '🥗', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-alimentatie-sanatoasa'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });
const aprins = { lumina: true };
// obiecte de numărat, în grupe de câte 5: după al cincilea lăsăm un spațiu mai mare
const grupe = (p, e, n, y, m = 50) => {
  const pas = m + 10, gol = 30;
  const lat = n * pas - 10 + Math.floor((n - 1) / 5) * gol;
  return Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m, y, x: Math.round(312 - lat / 2 + m / 2 + i * pas + Math.floor(i / 5) * gol) }));
};

const TREBURI = rand([['t1', '⚡', 'ne dă energie'], ['t2', '📏', 'ne ajută să creștem'], ['t3', '🛡️', 'ne apără de boli']], 150, { m: 90 });
const GRUPE = [
  ...rand([['g1', '🍞', 'cereale'], ['g2', '🥦', 'legume'], ['g3', '🍎', 'fructe'], ['g4', '🥛', 'lactate'], ['g5', '🍗', 'carne, pește, ouă']], 90, { m: 60 }),
];
const CURCUBEU = rand([['u1', '🍅', 'roșu'], ['u2', '🥕', 'portocaliu'], ['u3', '🌽', 'galben'], ['u4', '🥦', 'verde'], ['u5', '🍇', 'mov']], 150, { m: 70 });
// farfuria lui Radu: jumătatea din stânga e goală
const FARFURIE = [
  et('jl', 'jumătate: ?', 190, 200, '#f8fafc', 24),
  et('sc', '🍝 paste: un sfert', 460, 140, '#fde68a'),
  et('sp', '🍗 carne: un sfert', 460, 260, '#fecdd3'),
];
const MESE = coloanaCuv([['m1', '🌅 micul dejun'], ['m2', '🍎 gustarea de dimineață'], ['m3', '☀️ prânzul'], ['m4', '🥛 gustarea de după-amiază'], ['m5', '🌙 cina']], 60, { m: 22, bg: '#fde68a' }, 68);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi învățăm pe larg despre alimentația sănătoasă: ce punem în farfurie, de câte ori mâncăm și cum avem grijă de mâncare.' },
  { c: 'C', poza: 'gandeste', t: 'Știu deja de farfuria sănătoasă. Mai e ceva de aflat?' },
  { c: 'B', poza: 'arata', t: 'Destule lucruri! Hrana are trei treburi mari. Ne dă energie, ne ajută să creștem și ne ajută corpul să se apere de boli.', s: { obiecte: TREBURI } },
  { c: 'B', q: { text: 'Ce aliment ne dă energie pentru joacă și învățat?', var: ['pâinea', 'sarea', 'apa minerală'], corect: 'pâinea', bine: 'Bravo! Pâinea face parte din cereale, iar cerealele ne dau energie.', rau: 'Energia ne-o dau mai ales cerealele: pâinea, orezul, pastele, mămăliga.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Îți amintești grupele de alimente. Azi aflăm ce are fiecare în ea. Carnea, peștele, ouăle, fasolea și lactatele au multe proteine.', s: { obiecte: cu(GRUPE, ['g4', 'g5'], aprins), creta: ['proteine = cărămizile corpului'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Proteinele sunt ca niște cărămizi. Din ele corpul își construiește mușchii și crește. De aceea un copil are nevoie de ele în fiecare zi.' },
  { c: 'B', poza: 'arata', t: 'Fructele și legumele au vitamine și fibre. Vitaminele ne ajută să fim sănătoși. Fibrele ajută burtica să lucreze bine. Fibre găsim și în pâinea integrală.', s: { obiecte: cu(GRUPE, ['g1', 'g2', 'g3'], aprins), creta: ['vitamine și fibre: fructe, legume'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Corpul are nevoie și de puțină grăsime, de exemplu din ulei, nuci sau pește. Dar prea multă grăsime, prea mult zahăr și prea multă sare îi fac rău.', s: { obiecte: [et('gr', '🫒 puțină grăsime', 160, 150, '#bbf7d0'), et('zs', '🍬 🧂 zahăr și sare: puțin', 440, 150, '#fecaca')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un truc: farfuria curcubeu. Cu cât au legumele și fructele din farfurie mai multe culori, cu atât corpul primește mai multe feluri de vitamine.', s: { obiecte: CURCUBEU } },
  { c: 'B', q: { text: 'Ce aliment are multe proteine?', var: ['oul', 'acadeaua', 'castravetele'], corect: 'oul', bine: 'Corect! Oul are multe proteine, cărămizile din care corpul își face mușchii.', rau: 'Proteine multe au ouăle, carnea, peștele, fasolea și lactatele. Oul este răspunsul.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Iată prânzul lui Radu: paste și o bucată de carne. Ce lipsește din farfuria lui?', s: { obiecte: FARFURIE } },
  { c: 'C', poza: 'gandeste', t: 'Lipsesc legumele! Jumătatea farfuriei este goală.' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Adăugăm o salată de roșii și castraveți. Acum farfuria are de toate: legume, cereale și proteine.', s: { obiecte: [et('jl', '🥗 salată: jumătate', 190, 200, '#bbf7d0', 24), ...FARFURIE.slice(1)] } },
  { c: 'B', q: { text: 'Ce pui în ghiozdan pentru pauză?', var: ['un măr și apă', 'chipsuri și suc', 'bomboane'], corect: 'un măr și apă', bine: 'Bravo! Mărul are vitamine și fibre, iar apa ne potolește setea.', rau: 'Chipsurile au multă sare, iar sucul și bomboanele mult zahăr. Pentru pauză, un măr și apă.' } },
  { c: 'B', poza: 'arata', t: 'Mâncăm de cinci ori pe zi: trei mese mari și două gustări mici. Gustările ne țin cu energie între mese.', s: { obiecte: MESE } },
  { c: 'B', q: { text: 'Ce vine între prânz și cină?', var: ['gustarea de după-amiază', 'micul dejun', 'gustarea de dimineață'], corect: 'gustarea de după-amiază', bine: 'Corect! După prânz vine gustarea de după-amiază, apoi cina.', rau: 'Ordinea este: micul dejun, gustarea de dimineață, prânzul, gustarea de după-amiază, cina.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: sucul din cutie. Pare la fel de bun ca fructul, dar de multe ori are zahăr adăugat și nu mai are fibre. Mai bine mâncăm fructul întreg și bem apă.', s: { obiecte: [{ k: 'fr', e: '🍎', l: 'fructul întreg', x: 200, y: 150, m: 100 }, { k: 'su', e: '🧃', l: 'suc din cutie', x: 424, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'O doză de suc acidulat poate avea cam șapte lingurițe de zahăr! Numără-le cu mine: cinci și încă două.', s: { obiecte: [{ k: 'su', e: '🥤', l: 'o doză de suc', x: 312, y: 80, m: 80 }, ...grupe('lz', '🥄', 7, 210)], creta: ['5 + 2 = 7 lingurițe de zahăr'], cretaY: 310 } },
  { c: 'B', q: { text: 'Ce este mai sănătos?', var: ['un măr', 'sucul din cutie'], corect: 'un măr', bine: 'Bravo! Mărul întreg are fibre și nu are zahăr adăugat.', rau: 'Fructul întreg este mai bun: are fibre și nu are zahăr adăugat.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: chipsurile și cartofii prăjiți. Sunt făcuți din cartofi, dar au multă sare și grăsime. Nu țin locul legumelor din farfurie.', s: { obiecte: [{ k: 'ch', e: '🍟', l: 'multă sare și grăsime', x: 312, y: 150, m: 110 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: data de expirare. Pe ambalaj scrie până când se poate mânca alimentul. O verificăm împreună cu un adult. Ce a expirat sau miroase urât nu se mănâncă.', s: { obiecte: [{ k: 'ia', e: '🥛', x: 200, y: 150, m: 100 }, et('dt', '📅 expiră la: 20 decembrie', 430, 150, '#fde68a', 22)] } },
  { c: 'B', q: { text: 'Iaurtul a expirat ieri. Ce facem?', var: ['nu îl mâncăm', 'îl mâncăm repede', 'îl dăm colegului'], corect: 'nu îl mâncăm', bine: 'Corect! Nu îl mâncăm și îi spunem unui adult.', rau: 'Un aliment expirat nu îl mâncăm și nu îl dăm nimănui. Îi spunem unui adult.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La masă avem trei obiceiuri bune. Ne spălăm pe mâini, spălăm fructele și legumele crude, apoi mâncăm încet și mestecăm bine.', s: { obiecte: rand([['o1', '🧼', 'mâini spălate'], ['o2', '🚰', 'fructe spălate'], ['o3', '🍽️', 'mâncăm încet']], 150, { m: 84 }) } },
  { c: 'B', poza: 'arata', t: 'Unii copii au alergie la anumite alimente, de exemplu la alune sau la lapte. Pentru ei, acele alimente sunt periculoase. De aceea nu dăm mâncare unui coleg fără să întrebăm un adult.', s: { obiecte: [{ k: 'al', e: '🥜', l: 'alune', x: 200, y: 150, m: 90 }, et('in', 'întrebăm un adult', 430, 150, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Și apa face parte din alimentația sănătoasă. Ana bea două pahare dimineața, două la prânz și două după-amiaza. Câte pahare bea în total?', s: { obiecte: grupe('ap', '💧', 6, 140, 60), creta: ['2 + 2 + 2 = ?'], cretaY: 280 } },
  { c: 'B', q: { text: '2 + 2 + 2 = ?', rostit: 'Două pahare, plus două, plus două. Câte pahare bea Ana?', var: [6, 4, 8], corect: 6, bine: 'Bravo! De trei ori câte două fac șase. Pe tablă vezi cinci picături și încă una.', rau: 'Doi plus doi fac patru, plus încă doi fac șase. Pe tablă sunt cinci picături și încă una: șase pahare.' } },
  { c: 'B', q: { text: 'Care prânz este echilibrat?', var: ['supă, pește, salată', 'pizza și suc', 'clătite cu ciocolată'], corect: 'supă, pește, salată', bine: 'Corect! Are legume, proteine din pește și nu are zahăr adăugat.', rau: 'Pizza cu suc și clătitele au mult zahăr sau grăsime. Supa cu pește și salată are de toate.' }, s: { obiecte: [], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Farfuria mea va avea multe culori, iar dulciurile le păstrez pentru zile speciale.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum mâncăm sănătos.', s: { obiecte: [], card: { titlu: '⭐ Mâncăm sănătos', randuri: ['Jumătate din farfurie: legume și fructe, în multe culori.', 'Proteinele construiesc mușchii, cerealele ne dau energie.', 'Cinci mese pe zi: trei mese mari și două gustări.', 'Bem apă în loc de suc; dulciurile, rar și puțin.', 'Verificăm data de expirare și spălăm fructele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Jumătate din farfurie: legume și fructe. Proteinele construiesc mușchii, cerealele dau energie, apa potolește setea.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Din ce grupă face parte brânza?', null, 'lactate', ['cereale', 'fructe'], 'Brânza se face din lapte.'),
    b('Care este o gustare sănătoasă?', null, 'un măr', ['o acadea', 'o pungă de chipsuri']),
    b('Ce facem cu fructele înainte să le mâncăm?', null, 'le spălăm', ['le sărăm', 'le punem la soare'], 'Pe coaja fructelor pot fi praf și microbi.'),
    // mediu
    e('Ce aliment are multe proteine?', null, 'peștele', ['zahărul', 'uleiul'], 'Proteine au carnea, peștele, ouăle, fasolea și lactatele.'),
    e('Ce scrie pe ambalaj ca să știm până când e bun alimentul?', null, 'data de expirare', ['prețul', 'numele magazinului']),
    e('Ioana bea 2 pahare de apă dimineața, 2 la prânz și 1 seara. Câte pahare bea?', 'Ioana bea două pahare de apă dimineața, două la prânz și unul seara. Câte pahare bea?', 5, [4, 6], 'Adună pe rând paharele de dimineață, de la prânz și de seară.'),
    // de gândire
    e('Radu are în farfurie orez și pui. Ce mai adaugă?', null, 'o salată', ['o prăjitură', 'încă orez'], 'Jumătate din farfurie e pentru legume și fructe.'),
    e('Un coleg are alergie la alune. Ce faci?', null, 'nu îi dau alune', ['îi dau alune', 'gustăm alune împreună'], 'Alimentul la care are alergie îi poate face rău. Întreabă un adult.'),
  ];
}
