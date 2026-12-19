// Limba și literatura română, clasa a III-a (varianta Completă): ce simt când citesc – sentimentele personajelor
// aflate din indicii (vorbe, fapte, gesturi, ce spune povestitorul); numim exact sentimentul (frică, singurătate,
// încredere, recunoștință, mândrie, rușine, ușurare); linia sentimentelor (ele se schimbă pe parcursul textului);
// ce simțim noi, cititorii, în trei părți („Când am citit…, am simțit…, pentru că…”) și legătura cu viața noastră;
// „Dacă aș fi…, aș…, pentru că…”: ce vede, ce știe și ce îi e greu personajului; cititorul știe uneori mai mult decât
// personajul; capcane: ce simte personajul față de ce simt eu, sentimentul ghicit fără dovadă, „Dacă aș fi” care
// schimbă personajul; aplicăm pe un text nou și imaginăm alt final.
// Texte originale: „Prima noapte a lui Bruno” și „Serbarea”, de Bipo. Varianta De bază: cl3-daca-as-fi-personajul. Profesor: Bipo.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-daca-as-fi-personajul-complet', baza: 'cl3-daca-as-fi-personajul', titlu: 'Ce simt când citesc? Dacă aș fi personajul', icon: '🐶', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-daca-as-fi-personajul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Prima noapte a lui Bruno', x: 312, y: 32, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Sâmbătă, Tudor l-a adus acasă pe Bruno, un cățel de la adăpost.'],
    ['r1', 'Bruno s-a ascuns sub masă și tremura din toate lăbuțele.'],
    ['r2', 'Tudor s-a așezat pe covor și i-a vorbit încet, fără grabă.'],
    ['r3', '– Nu-ți fie frică, aici ești acasă! i-a șoptit el.'],
    ['r4', 'După un timp, Bruno i-a mirosit palma și a dat din coadă.'],
    ['r5', 'Noaptea, cățelul scâncea lângă ușă, singur în camera mare.'],
    ['r6', 'Tudor i-a adus geaca lui veche, iar Bruno a adormit pe ea.'],
    ['r7', 'Dimineața, Bruno l-a întâmpinat sărind și lătrând vesel.'],
  ], 78, { m: 15 }, 40),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const INDICII = coloanaCuv([
  ['i1', '🗣️ vorbele personajului'],
  ['i2', '🏃 faptele lui'],
  ['i3', '👋 gesturile și chipul lui'],
  ['i4', '📖 ce spune povestitorul'],
], 90, { m: 22, bg: '#e0f2fe' }, 72);
const CUVINTE = [
  ...randCuv([['w1', 'frică'], ['w2', 'singurătate'], ['w3', 'dor'], ['w4', 'încredere']], 130, { m: 22, bg: '#bfdbfe' }),
  ...randCuv([['w5', 'recunoștință'], ['w6', 'mândrie'], ['w7', 'rușine'], ['w8', 'ușurare']], 250, { m: 22, bg: '#bfdbfe' }),
];
const LINIA = [
  ...rand([['e1', '😨', 'sub masă'], ['e2', '🙂', 'pe covor'], ['e3', '😢', 'noaptea'], ['e4', '😌', 'pe geacă'], ['e5', '😄', 'dimineața']], 120, { m: 70 }),
  ...randCuv([['f1', 'frică'], ['f2', 'încredere'], ['f3', 'singurătate'], ['f4', 'liniște'], ['f5', 'bucurie']], 270, { m: 17, bg: '#bfdbfe' }),
];
const formula = (w1, w2) => [
  { k: 'fa', w: w1, box: true, bg: '#bbf7d0', m: 22, x: 312, y: 140 },
  { k: 'fb', w: w2, box: true, bg: '#fef3c7', m: 20, x: 312, y: 250 },
];
const SERBAREA = [
  { k: 'titlu', w: 'Serbarea', x: 312, y: 36, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['s0', 'La serbare, Ilinca a urcat pe scenă cu obrajii roșii.'],
    ['s1', 'La a doua strofă, a uitat versurile și a rămas mută.'],
    ['s2', 'Din primul rând, Mara i-a șoptit cuvintele, zâmbind.'],
    ['s3', 'Ilinca a terminat poezia, iar sala a aplaudat-o îndelung.'],
    ['s4', 'După serbare, Ilinca a îmbrățișat-o pe Mara și i-a mulțumit.'],
  ], 95, { m: 16 }, 56),
];
const luminaS = (chei) => cu(SERBAREA, chei, { lumina: true, bg: '#fde68a' });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi aflăm ce simt personajele, ce simțim noi când citim și cum e să fii în locul unui personaj.' },
  { c: 'C', poza: 'gandeste', t: 'Uneori, când citesc, râd sau mi se strânge inima. E ceva normal?' },
  { c: 'B', poza: 'arata', t: 'Da! Este chiar semnul unui cititor bun. Ascultă povestea Prima noapte a lui Bruno. Sâmbătă, Tudor l-a adus acasă pe Bruno, un cățel de la adăpost. Bruno s-a ascuns sub masă și tremura din toate lăbuțele. Tudor s-a așezat pe covor și i-a vorbit încet, fără grabă. Nu-ți fie frică, aici ești acasă! i-a șoptit el.', s: { obiecte: lumina(['r0', 'r1', 'r2', 'r3']) } },
  { c: 'B', poza: 'arata', t: 'După un timp, Bruno i-a mirosit palma și a dat din coadă. Noaptea, cățelul scâncea lângă ușă, singur în camera mare. Tudor i-a adus geaca lui veche, iar Bruno a adormit pe ea. Dimineața, Bruno l-a întâmpinat sărind și lătrând vesel.', s: { obiecte: lumina(['r4', 'r5', 'r6', 'r7']) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Personajele au sentimente, ca oamenii. Autorul rareori le spune direct. De obicei le descoperim din indicii: vorbele, faptele, gesturile personajului și ce spune povestitorul.', s: { obiecte: INDICII } },
  { c: 'B', poza: 'arata', t: 'Uite un exemplu. Bruno s-a ascuns sub masă și tremura. Nimeni nu spune că îi e frică, dar faptele și gesturile lui ne arată asta.', s: { obiecte: lumina('r1') } },
  { c: 'B', q: { text: 'Ce simte Bruno când scâncește lângă ușă, noaptea?', rostit: null, var: ['singurătate', 'bucurie', 'furie'], corect: 'singurătate', bine: 'Bravo! Indiciile sunt scâncetul și cuvintele singur în camera mare.', rau: 'Povestitorul ne spune că scâncea, singur în camera mare. Acestea sunt indicii de singurătate.' }, s: { obiecte: lumina('r5') } },
  { c: 'B', poza: 'arata', t: 'Un cititor bun numește sentimentul cât mai exact. Nu spune doar că personajul se simte bine sau rău. Iată câteva cuvinte care ne ajută.', s: { obiecte: CUVINTE } },
  { c: 'B', q: { text: 'Bruno îi miroase palma lui Tudor și dă din coadă. Ce începe să simtă?', rostit: null, var: ['încredere', 'rușine', 'plictiseală'], corect: 'încredere', bine: 'Corect! Un cățel care dă din coadă și se apropie începe să aibă încredere.', rau: 'Bruno se apropie singur și dă din coadă. Acestea sunt semne de încredere.' }, s: { obiecte: lumina('r4') } },
  { c: 'B', poza: 'arata', t: 'Ai observat? Sentimentele se schimbă pe parcursul textului. Le putem așeza pe o linie a sentimentelor: frică, încredere, singurătate, liniște și, la sfârșit, bucurie.', s: { obiecte: LINIA } },
  { c: 'B', q: { text: 'Ce ne arată vorbele lui Tudor: Nu-ți fie frică, aici ești acasă?', rostit: null, var: ['grijă', 'supărare', 'nerăbdare'], corect: 'grijă', bine: 'Bravo! Prin vorbele lui blânde, Tudor arată grijă pentru cățel.', rau: 'Tudor vorbește încet și îl liniștește pe Bruno. Vorbele lui arată grijă.' }, s: { obiecte: lumina('r3') } },
  { c: 'B', poza: 'arata', t: 'Și noi, cititorii, simțim ceva. Spunem asta în trei părți: momentul, cu Când am citit; sentimentul, cu am simțit; și motivul, cu pentru că.', s: { obiecte: formula('Când am citit…, am simțit…, pentru că…', 'momentul, sentimentul, motivul') } },
  { c: 'B', poza: 'arata', t: 'Uneori, textul ne amintește de viața noastră. Poate și tu ai fost într-un loc nou, unde nu cunoșteai pe nimeni. Legătura aceasta ne ajută să înțelegem mai bine personajul.', s: { obiecte: formula('Mi-a amintit de…', 'legătura cu viața mea') } },
  { c: 'B', poza: 'arata', t: 'Mai departe, ne punem în locul personajului. Spunem Dacă aș fi…, aș…, pentru că… și ne gândim ce vede personajul, ce știe și ce îi e greu.', s: { obiecte: formula('Dacă aș fi…, aș…, pentru că…', 'ce vede, ce știe, ce îi e greu') } },
  { c: 'B', poza: 'arata', t: 'Atenție: uneori noi știm mai mult decât personajul! Noi vedem că Tudor e bun. Bruno nu știe încă asta, de aceea îi e frică. Când ne punem în locul lui, înțelegem frica lui.', s: { obiecte: lumina(['r1', 'r2']) } },
  { c: 'B', q: { text: 'De ce îi e frică lui Bruno la început?', rostit: null, var: ['nu-l cunoaște pe Tudor', 'Tudor îl ceartă', 'îi este foame'], corect: 'nu-l cunoaște pe Tudor', bine: 'Corect! Pentru Bruno totul este nou: casa, oamenii, mirosurile. Nu știe încă dacă e în siguranță.', rau: 'Tudor nu-l ceartă, ci îi vorbește încet. Bruno se teme pentru că nu-l cunoaște încă pe Tudor.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Spune-mi ce ai simțit tu, folosind cele trei părți.', s: { obiecte: formula('Când am citit…, am simțit…, pentru că…', 'momentul, sentimentul, motivul') } },
  { c: 'C', poza: 'gandeste', t: 'Când am citit că Bruno scâncea lângă ușă, am simțit milă.', s: { obiecte: lumina('r5') } },
  { c: 'B', poza: 'arata', t: 'Ai spus momentul și sentimentul, foarte bine! Lipsește însă a treia parte: motivul. De ce ai simțit milă?' },
  { c: 'C', poza: 'bucuros', t: 'Pentru că Bruno nu avea pe nimeni lângă el, într-o casă necunoscută.' },
  { c: 'B', poza: 'bucuros', t: 'Acum e completă! Încă una: dacă ai fi Tudor, ce ai face în noaptea aceea?', s: { obiecte: lumina(['r5', 'r6']) } },
  { c: 'C', poza: 'gandeste', t: 'Dacă aș fi Tudor, aș dormi lângă Bruno pe covor, ca să nu-i mai fie frică.' },
  { c: 'B', poza: 'bucuros', t: 'Frumos gândit! Ai pornit de la ce vede Tudor, un cățel care scâncește, și de la ce poate face el. Exact așa ne punem în locul unui personaj.' },
  { c: 'B', q: { text: 'Care propoziție ne pune în locul lui Bruno?', rostit: null, var: ['Dacă aș fi Bruno, aș mirosi totul.', 'Bruno este un cățel.', 'Tudor are o geacă veche.'], corect: 'Dacă aș fi Bruno, aș mirosi totul.', bine: 'Bravo! Începe cu Dacă aș fi și ne arată ce ar face cățelul într-o casă nouă.', rau: 'Celelalte propoziții spun doar ce scrie în text. Ne punem în locul personajului cu Dacă aș fi Bruno, aș…' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum câteva capcane. Prima: încurcăm ce simte personajul cu ce simțim noi. Când Bruno tremură sub masă, el simte frică. Noi, cititorii, nu ne temem, ci simțim milă pentru el.', s: { obiecte: [{ k: 'cp1', e: '🐶', l: 'Bruno: frică', m: 90, x: 190, y: 160 }, { k: 'cp2', e: '🧒', l: 'cititorul: milă', m: 90, x: 434, y: 160 }] } },
  { c: 'B', q: { text: 'Bruno tremură sub masă. Cine simte milă?', rostit: null, var: ['cititorul', 'Bruno', 'masa'], corect: 'cititorul', bine: 'Corect! Bruno simte frică, iar noi, cititorii, simțim milă pentru el. Sunt două sentimente diferite.', rau: 'Bruno simte frică. Mila o simțim noi, cititorii, când citim despre el.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ghicim sentimentul fără dovadă. Dacă spun că Bruno era furios, trebuie să arăt unde scrie asta. Căutăm mereu un indiciu în text: o vorbă, o faptă, un gest.', s: { obiecte: [{ k: 'cp1', w: 'Bruno era furios.', box: true, bg: '#fecaca', m: 24, x: 312, y: 130, tai: true }, { k: 'cp2', w: 'Unde scrie? Căutăm indiciul!', box: true, bg: '#fde68a', m: 24, x: 312, y: 250 }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Dacă aș fi… îl schimbă complet pe personaj. Un cățel nu poate citi o carte sau merge cu bicicleta. Ne gândim ce poate face el, în lumea lui. Și nu uita: toate sentimentele sunt firești, chiar și frica sau tristețea.', s: { obiecte: [{ k: 'cp1', e: '🐶', m: 110, x: 312, y: 140 }, { k: 'cp2', w: 'Ce poate face personajul, în lumea lui?', box: true, bg: '#fde68a', m: 22, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Care idee i se potrivește lui Bruno?', rostit: null, var: ['aș sta lângă Tudor', 'aș citi o carte', 'aș merge cu bicicleta'], corect: 'aș sta lângă Tudor', bine: 'Bravo! Un cățel poate să stea lângă stăpânul lui. Ideea ta rămâne în lumea personajului.', rau: 'Un cățel nu citește și nu merge cu bicicleta. Dacă aș fi Bruno, aș sta lângă Tudor: asta poate face un cățel.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum încearcă pe un text nou, Serbarea. La serbare, Ilinca a urcat pe scenă cu obrajii roșii. La a doua strofă, a uitat versurile și a rămas mută. Din primul rând, Mara i-a șoptit cuvintele, zâmbind. Ilinca a terminat poezia, iar sala a aplaudat-o îndelung. După serbare, Ilinca a îmbrățișat-o pe Mara și i-a mulțumit.', s: { obiecte: SERBAREA } },
  { c: 'B', q: { text: 'Ce simte Ilinca atunci când uită versurile?', rostit: null, var: ['teamă', 'bucurie', 'plictiseală'], corect: 'teamă', bine: 'Corect! A rămas mută în fața sălii: un moment de teamă, pe care îl cunoaștem mulți dintre noi.', rau: 'Ilinca a rămas mută, pe scenă, în fața tuturor. Indiciul ne arată teamă.' }, s: { obiecte: luminaS('s1') } },
  { c: 'B', q: { text: 'Ce simte Ilinca față de Mara, la final?', rostit: null, var: ['recunoștință', 'invidie', 'rușine'], corect: 'recunoștință', bine: 'Bravo! Îmbrățișarea și mulțumirea arată recunoștință: Mara a ajutat-o când i-a fost greu.', rau: 'Ilinca o îmbrățișează pe Mara și îi mulțumește. Acestea sunt semne de recunoștință.' }, s: { obiecte: luminaS('s4') } },
  { c: 'C', poza: 'bucuros', t: 'Dacă aș fi Mara, aș face la fel, pentru că un prieten te ajută când îți e greu.', s: { obiecte: luminaS('s2') } },
  { c: 'B', poza: 'arata', t: 'Putem imagina și alt final. Ce-ar fi fost dacă Mara n-ar fi fost în sală? Gândindu-ne la alt final, înțelegem cât de mult a contat ajutorul ei.', s: { obiecte: [{ k: 'cp1', e: '🎭', m: 110, x: 312, y: 150 }, { k: 'cp2', w: 'Ce-ar fi fost dacă…?', box: true, bg: '#fde68a', m: 26, x: 312, y: 290 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum vorbim despre ce simțim când citim.', s: { obiecte: [], card: { titlu: '⭐ Ce simt când citesc?', randuri: ['Aflăm ce simte personajul din vorbe, fapte, gesturi și din ce spune povestitorul.', 'Numim sentimentul exact: frică, încredere, recunoștință.', 'Sentimentele se schimbă pe parcursul textului.', 'Spunem: Când am citit…, am simțit…, pentru că…', 'Dacă aș fi personajul: ce vede, ce știe, ce îi e greu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne uităm la vorbele, faptele și gesturile personajului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Radu a sărit în sus și a bătut din palme când a văzut tortul. Ce simte Radu?', null, 'bucurie', ['frică', 'rușine']),
    b('Câinele a tremurat și s-a ascuns sub pat când a tunat. Ce simte câinele?', null, 'frică', ['bucurie', 'mândrie']),
    b('Cum începem să spunem ce am simțit la citire?', 'Cum începem să spunem ce am simțit la citire?', 'Când am citit…', ['Textul are titlul…', 'Autorul este…'], 'Spunem momentul, sentimentul și motivul.'),
    // mediu
    e('Ioana a primit diploma și a zâmbit, cu fruntea sus. Ce simte Ioana?', null, 'mândrie', ['rușine', 'teamă']),
    e('Andrei a spart vaza, a lăsat ochii în pământ și s-a înroșit. Ce simte Andrei?', null, 'rușine', ['bucurie', 'mândrie']),
    e('Ce cuvinte arată motivul, când spunem ce am simțit?', null, 'pentru că', ['am simțit', 'când am citit'], 'Momentul, sentimentul, apoi motivul.'),
    // de gândire
    e('Pisica pierdută a fost găsită, iar Sara a răsuflat adânc. Ce simte Sara?', null, 'ușurare', ['furie', 'plictiseală'], 'A trecut o grijă mare.'),
    e('Care idee i se potrivește unei veverițe dintr-o poveste?', null, 'aș strânge alune', ['aș conduce mașina', 'aș scrie o scrisoare'], 'Rămânem în lumea personajului: ce poate face el?'),
  ];
}
