// Educație fizică, clasa a IV-a (varianta Completă / Integrală): toată lecția despre pregătirea organismului pentru
// efort și refacerea după efort, spusă concis. Ce știm deja (cele trei părți ale încălzirii, încălzirea generală și
// specifică, nu ne ținem respirația). De ce ne pregătim (inima, mușchii, încheieturile, atenția; ferirea de accidentări).
// Regulile încălzirii (treptat, de sus în jos, controlat, la final ca în lecție; exerciții pe segmente; mișcări continue;
// durata, frigul). Actul respirator (inspirația, expirația, respirația pe nas; respirația abdominală, toracică, completă;
// exerciții). Reglarea respirației în efort (nas / nas și gură, ritmul cu pașii, expirăm la partea grea, încetinim).
// Refacerea după efort (etape, de ce nu ne oprim brusc, scuturări, întinderi ținute, pulsul care revine, apa, tricoul
// uscat, spălatul, hrana, somnul). Capcane. Aplicăm: planul pentru o alergare de rezistență. Variantele:
// cl4-sport-pregatire-refacere-efort (De bază) și -complet (Aprofundată). Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-pregatire-refacere-efort-integral', baza: 'cl4-sport-pregatire-refacere-efort', titlu: 'Pregătirea pentru efort și refacerea după efort', icon: '🔋', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-pregatire-refacere-efort'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'De ce ne pregătim', 'Regulile încălzirii', 'Actul respirator', 'Respirația în efort', 'Refacerea după efort', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const CICLU = [et('z1', 'pregătirea', 95, 170, '#fde68a', 22), { k: 'z2', w: '➜', m: 30, x: 205, y: 170 }, et('z3', 'efortul', 312, 170, '#fecdd3', 22), { k: 'z4', w: '➜', m: 30, x: 419, y: 170 }, et('z5', 'refacerea', 529, 170, '#bbf7d0', 22)];
const TREI = [
  et('t0', 'încălzirea generală · încălzirea specifică', 312, 40, '#ffffff', 19),
  ...coloanaCuv([['i1', '1. mers și alergare ușoară'], ['i2', '2. exerciții de sus în jos'], ['i3', '3. exerciții ca cele care urmează']], 120, { m: 24, bg: '#fde68a' }, 80),
];
const CORP = [['o1', '❤️', 'inima: mai repede'], ['o2', '💪', 'mușchii: mai calzi'], ['o3', '🦵', 'încheieturile: mai mobile'], ['o4', '🧠', 'mintea: mai atentă']].map(([k, e, l], i) => ({ k, e, l, m: 70, cls: 'ingust', x: 85 + i * 151, y: 150 }));
const REGULI = coloanaCuv([['g1', '1. pornim ușor, creștem treptat'], ['g2', '2. de sus în jos, nu sărim nimic'], ['g3', '3. mișcări controlate, nu smucite'], ['g4', '4. la final, mișcări ca în lecție']], 70, { m: 22, bg: '#fde68a' }, 72);
const SEGM = coloanaCuv([['s1', 'capul: înclinări lente'], ['s2', 'umerii și brațele: rotări, balansări'], ['s3', 'trunchiul: aplecări și răsuciri'], ['s4', 'picioarele: fandări, genuflexiuni, glezne']], 70, { m: 21, bg: '#bfdbfe' }, 72);
const MISCARI = [et('m1', 'încălzirea: mișcări continue', 312, 60, '#fde68a', 21), et('m2', 'rotări, balansări, pași', 312, 118, '#f8fafc', 18), et('m3', 'refacerea: întinderi ținute liniștit', 312, 195, '#bbf7d0', 21), et('m4', 'fără smucituri', 312, 253, '#f8fafc', 18), et('m5', 'pe frig: încălzire mai lungă, cu haine în plus', 312, 330, '#bfdbfe', 18)];
const ACT = [{ k: 'nas', e: '👃', l: 'aerul se încălzește și se curăță', m: 80, x: 170, y: 120, cls: 'ingust' }, { k: 'pl', e: '🫁', l: 'inspirația și expirația', m: 80, x: 454, y: 120, cls: 'ingust' }, et('a1', 'actul respirator: inspirația + expirația', 312, 290, '#fef9c3', 20)];
const TIPURI = [
  { k: 'r1', e: '🎈', l: 'abdominală: burta', m: 70, x: 110, y: 120, cls: 'ingust' },
  { k: 'r2', e: '🫁', l: 'toracică: pieptul', m: 70, x: 312, y: 120, cls: 'ingust' },
  { k: 'r3', e: '🌬️', l: 'completă: burta și pieptul', m: 70, x: 514, y: 120, cls: 'ingust' },
];
const LUMANARE = [{ k: 'lum', e: '🕯️', m: 100, x: 312, y: 120 }, et('l1', 'inspir pe nas: burta, apoi pieptul', 312, 250, '#bbf7d0', 20), et('l2', 'expir lung pe gură, ca spre o lumânare', 312, 310, '#bfdbfe', 20)];
const EFORT = coloanaCuv([['f1', 'efort ușor: pe nas'], ['f2', 'efort mare: pe nas și pe gură'], ['f3', 'ritmul respirației, potrivit cu pașii'], ['f4', 'expirăm la partea grea']], 70, { m: 22, bg: '#bfdbfe' }, 72);
const REFACERE = coloanaCuv([['v1', 'alergare ușoară, apoi mers'], ['v2', 'respirații: expirația mai lungă'], ['v3', 'scuturări ușoare ale brațelor și picioarelor'], ['v4', 'întinderi ținute liniștit']], 70, { m: 21, bg: '#bbf7d0' }, 72);
const PULS = [{ k: 'mana', e: '✋', l: 'pulsul, la încheietură', m: 90, x: 312, y: 110 }, et('p1', 'în repaus · după efort · după refacere', 312, 250, '#fef9c3', 20), et('p2', 'crește la efort, revine în câteva minute', 312, 310, '#bbf7d0', 20)];
const DUPA = [['d1', '💧', 'apă, câte puțin'], ['d2', '👕', 'tricou uscat'], ['d3', '🚿', 'ne spălăm'], ['d4', '🍎', 'hrană sănătoasă'], ['d5', '😴', 'somn bun']].map(([k, e, l], i) => ({ k, e, l, m: 64, x: i < 3 ? 110 + i * 202 : 211 + (i - 3) * 202, y: i < 3 ? 95 : 250 }));
const CAPCANE = coloanaCuv([['c1', '❌ sărim peste încălzire'], ['c2', '❌ întinderi forțate, la rece'], ['c3', '❌ ne ținem respirația'], ['c4', '❌ ne oprim brusc după efort'], ['c5', '❌ multă apă rece, dintr-odată'], ['c6', '❌ rămânem transpirați, în frig']], 45, { m: 20, bg: '#fee2e2' }, 58);
const PLAN = (n) => [et('pl', 'Alergarea de rezistență', 312, 40, '#ffffff', 22), ...coloanaCuv([['a1', 'încălzire: mers, alergare ușoară, exerciții'], ['a2', 'efortul: alergare în ritm potrivit'], ['a3', 'refacere: mers, respirații, întinderi']].slice(0, n), 120, { m: 20, bg: '#fde68a' }, 80)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi parcurgem toată lecția despre cum ne pregătim pentru efort, cum respirăm corect și cum ne refacem după efort.', s: { obiecte: [{ k: 'bat', e: '🔋', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Adică ce facem înainte și după joc?' },
  { c: 'B', poza: 'arata', t: 'Exact! Orice activitate sportivă are trei momente: pregătirea, efortul și refacerea. Fiecare are regulile lui, iar respirația ne ajută în toate trei.', s: { obiecte: CICLU } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Să ne amintim. Încălzirea are trei părți: mers și alergare ușoară, exerciții de sus în jos și exerciții ca cele care urmează. Primele două formează încălzirea generală, iar a treia este încălzirea specifică.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Știm și regula de aur a respirației: în efort nu ne ținem respirația. La alergarea ușoară inspirăm pe nas.' },
  { c: 'B', q: { text: 'Urmează aruncarea mingii de oină. Ce facem la încălzirea specifică?', var: ['aruncări scurte, ușoare', 'un sprint lung', 'multe genuflexiuni'], corect: 'aruncări scurte, ușoare', bine: 'Corect! Încălzirea specifică seamănă cu mișcarea care urmează.', rau: 'Încălzirea specifică seamănă cu ce urmează. Pentru aruncare facem aruncări scurte și ușoare.' }, s: { obiecte: cu(TREI, 'i3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce nu facem niciodată în efort?', var: ['nu ne ținem respirația', 'nu respirăm pe nas', 'nu expirăm'], corect: 'nu ne ținem respirația', bine: 'Bravo! Respirația ținută ne înroșește și ne poate amețea.', rau: 'Respirăm pe nas și expirăm normal. Ce nu facem niciodată este să ne ținem respirația.' } },

  // De ce ne pregătim
  { cap: 2, c: 'B', poza: 'arata', t: 'Pregătirea organismului pentru efort înseamnă încălzirea. Inima bate mai repede și duce mai mult sânge la mușchi. Mușchii se încălzesc și se întind mai ușor, iar încheieturile se mișcă mai lin.', s: { obiecte: CORP } },
  { c: 'B', poza: 'arata', t: 'Se pregătește și mintea: devenim mai atenți și reacționăm mai repede. De aceea, după o încălzire bună, ne accidentăm mult mai rar.', s: { obiecte: cu(CORP, 'o4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Cum îmi dau seama că m-am încălzit destul?' },
  { c: 'B', poza: 'bucuros', t: 'Îți e cald, respiri puțin mai repede și simți inima bătând mai tare. Dar nu ești obosit: încălzirea te pregătește, nu te obosește.' },
  { c: 'B', q: { text: 'Ce se întâmplă cu inima în timpul încălzirii?', var: ['bate mai repede', 'bate mai rar', 'se odihnește'], corect: 'bate mai repede', bine: 'Corect! Inima duce mai mult sânge la mușchi, care se pregătesc de efort.', rau: 'La încălzire inima lucrează mai mult: bate mai repede și duce mai mult sânge la mușchi.' }, s: { obiecte: cu(CORP, 'o1', { lumina: true }) } },
  { c: 'B', q: { text: 'După încălzire, Mihai abia mai respiră de oboseală. Ce a greșit?', var: ['a făcut-o prea grea', 'a făcut-o prea ușoară', 'nu a greșit nimic'], corect: 'a făcut-o prea grea', bine: 'Bravo! Încălzirea ne pregătește, nu ne obosește. După ea ne e cald, dar avem putere.', rau: 'Dacă după încălzire ești foarte obosit, ai exagerat. Încălzirea trebuie să te pregătească, nu să te obosească.' } },

  // Regulile încălzirii
  { cap: 3, c: 'B', poza: 'arata', t: 'Încălzirea are patru reguli. Pornim ușor și creștem efortul treptat. Lucrăm de sus în jos, fără să sărim vreo parte a corpului. Mișcările sunt controlate. La final facem mișcări ca cele din lecție.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Pentru fiecare parte a corpului alegem exerciții potrivite: pentru cap, înclinări lente; pentru umeri și brațe, rotări și balansări; pentru trunchi, aplecări și răsuciri; pentru picioare, fandări, genuflexiuni și rotări din glezne.', s: { obiecte: SEGM } },
  { c: 'B', poza: 'arata', t: 'La încălzire ne mișcăm continuu. Întinderile lungi, ținute nemișcat, le păstrăm pentru refacere. De obicei, încălzirea durează cam zece minute. Pe frig durează mai mult și purtăm la început un strat de haine în plus.', s: { obiecte: MISCARI } },
  { c: 'B', poza: 'arata', t: 'Între încălzire și efort nu stăm mult pe loc, mai ales pe frig. Altfel corpul se răcește și încălzirea se pierde.' },
  { c: 'B', q: { text: 'Ce exercițiu e potrivit pentru gât, la încălzire?', var: ['înclinări lente ale capului', 'rotiri rapide ale capului', 'smucituri'], corect: 'înclinări lente ale capului', bine: 'Corect! Gâtul e delicat, așa că îl pregătim cu mișcări lente.', rau: 'Mișcările rapide și smucite pot răni gâtul. Facem înclinări lente.' }, s: { obiecte: cu(SEGM, 's1', { lumina: true }) } },
  { c: 'B', q: { text: 'Afară e frig și urmează o alergare. Cum facem încălzirea?', var: ['mai lungă, cu haine în plus', 'mai scurtă, în tricou', 'fără încălzire'], corect: 'mai lungă, cu haine în plus', bine: 'Bravo! Pe frig mușchii se încălzesc mai greu, așa că avem nevoie de mai mult timp.', rau: 'Pe frig mușchii se încălzesc mai greu. Încălzirea durează mai mult, iar la început purtăm haine în plus.' }, s: { obiecte: MISCARI } },

  // Actul respirator
  { cap: 4, c: 'B', poza: 'arata', t: 'Actul respirator are două momente: inspirația, când aerul intră în plămâni, și expirația, când aerul iese. Inspirăm pe nas: acolo aerul se încălzește și se curăță de praf.', s: { obiecte: ACT } },
  { c: 'B', poza: 'arata', t: 'Avem trei feluri de respirație. Abdominală, când lucrează mai ales burta. Toracică, când lucrează mai ales pieptul. Și completă, când lucrează amândouă, întâi burta, apoi pieptul.', s: { obiecte: TIPURI } },
  { c: 'B', poza: 'arata', t: 'Respirația se poate antrena, chiar acum, pe loc. Pune o palmă pe burtă. Inspiră încet pe nas: burta se umflă ca un balon. Expiră încet pe gură: burta coboară. Umerii rămân jos, relaxați.', s: { obiecte: cu(TIPURI, 'r1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum respirația completă: o palmă pe burtă, una pe piept. Inspiră pe nas, întâi cu burta, apoi cu pieptul. Expiră lung pe gură, ca și cum ai sufla ușor spre o lumânare, fără s-o stingi.', s: { obiecte: LUMANARE, creta: ['inspir: 1, 2, 3, 4', 'expir: 1, 2, 3, 4, 5, 6'], cretaY: 20 } },
  { c: 'B', q: { text: 'Care sunt cele două momente ale actului respirator?', var: ['inspirația și expirația', 'încălzirea și refacerea', 'pulsul și ritmul'], corect: 'inspirația și expirația', bine: 'Corect! Aerul intră la inspirație și iese la expirație.', rau: 'Actul respirator înseamnă inspirația, când aerul intră, și expirația, când aerul iese.' }, s: { obiecte: ACT, creta: [] } },
  { c: 'B', q: { text: 'În respirația toracică, ce lucrează mai ales?', var: ['pieptul', 'burta', 'picioarele'], corect: 'pieptul', bine: 'Bravo! Toracică vine de la torace, adică piept.', rau: 'Burta lucrează la respirația abdominală. La cea toracică lucrează mai ales pieptul.' }, s: { obiecte: TIPURI } },

  // Respirația în efort
  { cap: 5, c: 'B', poza: 'arata', t: 'În efort reglăm respirația după cât de greu e efortul. La efort ușor respirăm pe nas. Când efortul crește, respirăm pe nas și pe gură.', s: { obiecte: cu(EFORT, ['f1', 'f2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La alergare păstrăm un ritm, potrivit cu pașii. De exemplu, la alergarea ușoară, inspirăm pe trei pași și expirăm pe trei pași. La exerciții expirăm la partea grea și inspirăm la partea ușoară.', s: { obiecte: cu(EFORT, ['f3', 'f4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă alerg și simt că rămân fără aer?' },
  { c: 'B', poza: 'bucuros', t: 'Încetinești, fără să te oprești brusc, și expiri lung de câteva ori. Când poți spune din nou o propoziție scurtă, ritmul e iar potrivit.' },
  { c: 'B', q: { text: 'La genuflexiune, când expirăm?', var: ['când ne ridicăm', 'când coborâm', 'niciodată'], corect: 'când ne ridicăm', bine: 'Corect! Ridicarea e partea grea, așa că atunci expirăm.', rau: 'Partea grea a genuflexiunii e ridicarea. Atunci expirăm, iar la coborâre inspirăm.' }, s: { obiecte: EFORT } },
  { c: 'B', q: { text: 'Alergi și nu mai poți spune nicio propoziție. Ce faci?', var: ['încetinesc și expir lung', 'grăbesc pasul', 'mă opresc brusc'], corect: 'încetinesc și expir lung', bine: 'Bravo! Încetinești până poți vorbi din nou. Așa alergi mai mult și mai sigur.', rau: 'Dacă nu mai poți vorbi, ritmul e prea mare. Nu te oprești brusc, ci încetinești și expiri lung.' } },

  // Refacerea după efort
  { cap: 6, c: 'B', poza: 'arata', t: 'Refacerea organismului după efort înseamnă să-i dăm corpului timp să se liniștească. Întâi alergăm ușor, apoi mergem, până când respirația se liniștește.', s: { obiecte: cu(REFACERE, 'v1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'De ce nu ne oprim brusc? După efort, inima încă lucrează tare. Dacă ne oprim dintr-odată sau ne așezăm imediat jos, putem ameți. Mersul o ajută să încetinească treptat.' },
  { c: 'B', poza: 'arata', t: 'Apoi facem respirații cu expirația mai lungă decât inspirația și scuturăm ușor brațele și picioarele, ca mușchii să se relaxeze. La sfârșit ne întindem liniștit, ținând fiecare întindere cât numărăm încet până la zece.', s: { obiecte: REFACERE } },
  { c: 'B', poza: 'arata', t: 'Pulsul ne arată cum lucrează inima. Îl simțim la încheietura mâinii, cu două degete. El crește la efort și revine în câteva minute, la refacere. Fiecare are pulsul lui, așa că nu ne întrecem cu colegii.', s: { obiecte: PULS } },
  { c: 'B', poza: 'arata', t: 'Refacerea continuă și după oră. Bem apă, câte puțin, nu foarte rece. Ne schimbăm tricoul transpirat și ne spălăm. Mâncăm sănătos, iar seara dormim bine: în somn corpul se reface cel mai bine.', s: { obiecte: DUPA } },
  { c: 'B', q: { text: 'Care e prima etapă a refacerii, chiar după efort?', var: ['alergare ușoară, apoi mers', 'întinderile', 'dușul'], corect: 'alergare ușoară, apoi mers', bine: 'Corect! Întâi încetinim treptat, apoi respirăm și ne întindem.', rau: 'Refacerea începe cu încetinirea: alergare ușoară, apoi mers. Întinderile și dușul vin după.' }, s: { obiecte: REFACERE } },
  { c: 'B', q: { text: 'Ce se întâmplă cu pulsul la refacere?', var: ['revine treptat, în câteva minute', 'crește tot mai mult', 'se oprește'], corect: 'revine treptat, în câteva minute', bine: 'Bravo! Inima bate tot mai rar, până revine aproape cum era.', rau: 'La efort pulsul crește. La refacere scade treptat și revine în câteva minute.' }, s: { obiecte: PULS } },
  { c: 'B', q: { text: 'Ce faci cu tricoul transpirat după ora de sport?', var: ['îl schimb cu unul uscat', 'îl țin pe mine toată ziua', 'îl usuc pe mine, la geam'], corect: 'îl schimb cu unul uscat', bine: 'Corect! Un tricou uscat te ferește de răceală.', rau: 'Tricoul ud ne răcește. Îl schimbăm cu unul uscat, din trusa de sport.' }, s: { obiecte: DUPA } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum capcanele. Unii sar peste încălzire, ca să ajungă mai repede la joc. Alții fac întinderi forțate, cu mușchii reci. Iar alții își țin respirația la efort.', s: { obiecte: cu(CAPCANE, ['c1', 'c2', 'c3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După efort, unii se opresc brusc și se așază pe jos. Alții beau multă apă rece, dintr-odată, sau rămân transpirați, în frig. Toate acestea strică refacerea.', s: { obiecte: cu(CAPCANE, ['c4', 'c5', 'c6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ți-e foarte sete după alergare. Cum bei apa?', var: ['câte puțin, nu foarte rece', 'multă, dintr-odată, cu gheață', 'deloc, până seara'], corect: 'câte puțin, nu foarte rece', bine: 'Bravo! Înghițiturile mici și apa nu foarte rece sunt cele mai bune după efort.', rau: 'După efort bem apă, dar câte puțin și nu foarte rece. Multă apă rece dintr-odată nu ne face bine.' } },
  { c: 'B', poza: 'arata', t: 'Și regula de siguranță: dacă în timpul efortului amețești, te doare ceva sau nu-ți mai tragi sufletul, te oprești imediat și îi spui profesorului.' },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm! La ora de azi urmează o alergare de rezistență. Gândește-te la tot planul: pregătirea, efortul și refacerea.', s: { obiecte: PLAN(0) } },
  { c: 'C', poza: 'bucuros', t: 'Întâi mers și alergare ușoară, apoi exerciții de la cap la picioare. Alerg într-un ritm în care pot vorbi. La final merg, respir lung și mă întind.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai pus în ordine toate cele trei părți. Iar la final: apă, câte puțin, și un tricou uscat.', s: { obiecte: PLAN(3) } },
  { c: 'B', q: { text: 'Când facem întinderile ținute liniștit?', var: ['la refacere', 'la începutul încălzirii', 'în timpul alergării'], corect: 'la refacere', bine: 'Corect! Atunci mușchii sunt calzi, iar întinderile liniștite îi ajută să se odihnească.', rau: 'La început ne mișcăm continuu. Întinderile ținute liniștit le facem la refacere.' }, s: { obiecte: PLAN(3) } },
  { c: 'B', poza: 'arata', t: 'Și acasă: după o zi la săniuș sau o tură cu bicicleta, fă câțiva pași liniștiți, câteva respirații lungi, schimbă hainele ude și bea apă.', s: { obiecte: [{ k: 'bic', e: '🚲', l: 'și după joaca de afară', m: 100, x: 312, y: 160 }] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată, ca să ții minte tot.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Încălzirea pregătește inima, mușchii, încheieturile și atenția.', 'Regulile: pornim ușor, de sus în jos, controlat, la final ca în lecție.', 'Pe frig: încălzire mai lungă, cu haine în plus; nu stăm mult pe loc.', 'Actul respirator: inspirația și expirația. Respirația: abdominală, toracică, completă.', 'În efort: pe nas sau pe nas și gură, în ritmul pașilor; expirăm la partea grea.', 'Refacerea: fără oprire bruscă; mers, expirații lungi, scuturări, întinderi liniștite.', 'După oră: apă câte puțin, tricou uscat, spălat, hrană sănătoasă, somn.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele de ținut minte.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['efort: lucrul greu al mușchilor', 'refacere: revenirea corpului după efort', 'actul respirator: inspirația și expirația', 'respirația abdominală: cu burta', 'respirația toracică: cu pieptul', 'pulsul: bătăile inimii, simțite la încheietură'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Încălzirea (pregătirea organismului pentru efort) pregătește inima, mușchii, încheieturile și atenția; ne ferește de accidentări.',
    'Regulile încălzirii: pornim ușor și creștem treptat; de sus în jos; mișcări controlate; la final, mișcări ca în lecție.',
    'Pe frig, încălzirea durează mai mult și purtăm la început un strat de haine în plus.',
    'Actul respirator are două momente: inspirația și expirația. Inspirăm pe nas.',
    'Felurile respirației: abdominală (burta), toracică (pieptul), completă (burta și pieptul).',
    'În efort: pe nas la efort ușor, pe nas și gură la efort mare; ritmul potrivit cu pașii; expirăm la partea grea; nu ne ținem respirația.',
    'Refacerea: nu ne oprim brusc; alergare ușoară, mers, expirații lungi, scuturări, întinderi ținute liniștit. Pulsul revine în câteva minute.',
    'După oră: apă câte puțin, tricou uscat, spălat, hrană sănătoasă și somn.',
  ],
  cuvinte: [
    { cuvant: 'efort', sens: 'lucrul greu al mușchilor, în timpul mișcării' },
    { cuvant: 'refacere', sens: 'revenirea corpului după efort' },
    { cuvant: 'actul respirator', sens: 'inspirația și expirația, împreună' },
    { cuvant: 'respirația abdominală', sens: 'respirația în care lucrează mai ales burta' },
    { cuvant: 'respirația toracică', sens: 'respirația în care lucrează mai ales pieptul' },
    { cuvant: 'puls', sens: 'bătăile inimii, simțite la încheietura mâinii' },
  ],
  intrebari: [
    { q: 'Care sunt regulile încălzirii?', r: 'Pornim ușor și creștem treptat, lucrăm de sus în jos, facem mișcări controlate, iar la final mișcări ca în lecție.' },
    { q: 'Care sunt cele trei feluri de respirație?', r: 'Abdominală (cu burta), toracică (cu pieptul) și completă (cu burta și pieptul).' },
    { q: 'De ce nu ne oprim brusc după efort?', r: 'Inima încă lucrează tare și putem ameți; mergem și respirăm lung până ne liniștim.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Încălzirea pornește ușor și crește treptat. Respirăm pe nas la efort ușor și expirăm la partea grea. După efort nu ne oprim brusc: mergem, respirăm lung și ne întindem liniștit. Apoi bem apă și ne schimbăm.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cu ce începe încălzirea?', null, 'mers și alergare ușoară', ['un sprint', 'sărituri mari']),
    b('În timpul încălzirii, mușchii devin...', null, 'mai calzi', ['mai reci', 'mai slabi']),
    b('Inspirăm de preferință pe...', null, 'nas', ['gură', 'urechi'], 'Pe nas, aerul se încălzește și se curăță înainte să ajungă în plămâni.'),
    b('Respirația cu burta se numește...', null, 'abdominală', ['toracică', 'completă']),
    // mediu
    e('Exercițiile pentru segmente, la încălzire, merg...', null, 'de sus în jos', ['de jos în sus', 'la întâmplare']),
    e('Actul respirator are două momente:', null, 'inspirația și expirația', ['încălzirea și refacerea', 'pulsul și ritmul']),
    e('Când efortul crește, respirăm...', null, 'pe nas și pe gură', ['doar pe nas, foarte încet', 'deloc']),
    e('La refacere, expirația este...', null, 'mai lungă decât inspirația', ['mai scurtă', 'oprită']),
    e('Pulsul îl simțim la încheietură cu...', null, 'două degete', ['degetul mare', 'cotul'], 'Folosim arătătorul și degetul mijlociu, puse ușor pe încheietură.'),
    // de gândire
    e('De ce nu ne oprim brusc după efort?', null, 'putem ameți', ['ne plictisim', 'pierdem jocul'], 'După efort inima încă lucrează tare. Oprirea bruscă ne poate amețea, așa că mergem.'),
    e('La flotări pe genunchi, când expirăm?', null, 'când împingem în sus', ['când coborâm', 'niciodată'], 'Partea grea a flotării e împingerea în sus. Atunci expirăm.'),
    e('Urmează un joc de minifotbal. Ce facem la finalul încălzirii?', null, 'pase ușoare cu piciorul', ['întinderi lungi, culcați', 'aruncări la coș'], 'Încălzirea specifică seamănă cu jocul care urmează: pentru fotbal, pase ușoare cu piciorul.'),
    e('Ai alergat în frig și ești transpirat. Ce faci după oră?', null, 'mă schimb și mă îmbrac', ['rămân așa, afară', 'beau apă cu gheață'], 'Hainele ude ne răcesc. Ne schimbăm, ne îmbrăcăm și bem apă, câte puțin.'),
  ];
}
