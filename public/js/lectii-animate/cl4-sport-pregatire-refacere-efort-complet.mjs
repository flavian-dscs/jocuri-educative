// Educație fizică, clasa a IV-a (varianta Aprofundată): pregătirea organismului pentru efort (ce se întâmplă cu inima,
// mușchii, încheieturile și atenția; regulile încălzirii; mișcări continue la încălzire, întinderile ținute pentru
// refacere; durata și încălzirea pe frig); educarea actului respirator (inspirația și expirația, respirația pe nas,
// respirația abdominală, toracică și completă, exercițiul cu expirația prelungită) și reglarea respirației în efort
// (pe nas sau pe nas și gură, ritmul cu pașii, expirăm la partea grea, încetinim când rămânem fără aer); refacerea
// după efort (etapele, de ce nu ne oprim brusc, pulsul care revine, apa, tricoul uscat, spălatul, somnul și hrana);
// exersăm respirația completă; capcane; aplicăm: planul pentru o alergare de rezistență și refacerea după joaca de
// afară. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-pregatire-refacere-efort-complet', baza: 'cl4-sport-pregatire-refacere-efort', titlu: 'Pregătirea pentru efort și refacerea după efort', icon: '🔋', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-pregatire-refacere-efort'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const TREI = coloanaCuv([['i1', '1. mers și alergare ușoară'], ['i2', '2. exerciții de sus în jos'], ['i3', '3. exerciții ca cele care urmează']], 110, { m: 24, bg: '#fde68a' }, 80);
const CORP = [['o1', '❤️', 'inima: mai repede'], ['o2', '💪', 'mușchii: mai calzi'], ['o3', '🦵', 'încheieturile: mai mobile'], ['o4', '🧠', 'mintea: mai atentă']].map(([k, e, l], i) => ({ k, e, l, m: 70, cls: 'ingust', x: 85 + i * 151, y: 150 }));
const REGULI = coloanaCuv([['g1', '1. pornim ușor, creștem treptat'], ['g2', '2. de sus în jos, nu sărim nimic'], ['g3', '3. mișcări controlate, nu smucite'], ['g4', '4. la final, mișcări ca în lecție']], 70, { m: 22, bg: '#fde68a' }, 72);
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
const CAPCANE = coloanaCuv([['c1', '❌ sărim peste încălzire'], ['c2', '❌ întinderi forțate, la rece'], ['c3', '❌ ne oprim brusc după efort'], ['c4', '❌ multă apă rece, dintr-odată'], ['c5', '❌ rămânem transpirați, în frig']], 60, { m: 21, bg: '#fee2e2' }, 64);
const PLAN = (n) => [et('pl', 'Alergarea de rezistență', 312, 40, '#ffffff', 22), ...coloanaCuv([['a1', 'încălzire: mers, alergare ușoară, exerciții'], ['a2', 'efortul: alergare în ritm potrivit'], ['a3', 'refacere: mers, respirații, întinderi']].slice(0, n), 120, { m: 20, bg: '#fde68a' }, 80)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja că încălzirea are trei părți și cum respirăm în efort. Azi aflăm regulile pregătirii pentru efort, cum ne antrenăm respirația și cum ne refacem după efort.', s: { obiecte: [{ k: 'bat', e: '🔋', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Mie îmi place doar partea cu jocul. De ce atâta pregătire și refacere?' },
  { c: 'B', poza: 'arata', t: 'Un sportiv bun are grijă de corpul lui înainte, în timpul și după efort. Așa joacă mai bine, obosește mai greu și se accidentează mai rar.' },
  { c: 'B', q: { text: 'Mai ții minte? Cu ce începe încălzirea?', var: ['mers și alergare ușoară', 'un sprint', 'întinderi lungi pe saltea'], corect: 'mers și alergare ușoară', bine: 'Corect! Apoi urmează exercițiile de sus în jos și, la final, exercițiile ca cele din lecție.', rau: 'Încălzirea începe ușor, cu mers și alergare ușoară. Apoi exerciții de sus în jos, apoi exerciții ca în lecție.' }, s: { obiecte: TREI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce se întâmplă în corp la încălzire? Inima bate mai repede și duce mai mult sânge la mușchi. Mușchii se încălzesc și se întind mai ușor, iar încheieturile se mișcă mai lin.', s: { obiecte: CORP } },
  { c: 'B', poza: 'arata', t: 'Se pregătește și mintea: devenim mai atenți și reacționăm mai repede. Toate acestea ne feresc de accidentări.', s: { obiecte: cu(CORP, 'o4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pregătirea are patru reguli. Pornim ușor și creștem efortul treptat. Lucrăm de sus în jos, fără să sărim vreo parte a corpului. Mișcările sunt controlate. La final facem mișcări ca cele din lecție.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'La încălzire ne mișcăm continuu: rotări, balansări, pași. Întinderile lungi, ținute nemișcat, le păstrăm pentru refacere. De obicei încălzirea durează cam zece minute, iar pe frig mai mult, cu un strat de haine în plus.', s: { obiecte: MISCARI } },
  { c: 'B', q: { text: 'Ce mișcare e potrivită pentru umeri, la încălzire?', var: ['rotări ușoare de umeri', 'o întindere ținută mult, nemișcat', 'o săritură mare'], corect: 'rotări ușoare de umeri', bine: 'Bravo! La încălzire ne mișcăm continuu și ușor. Întinderile lungi vin la refacere.', rau: 'La încălzire facem mișcări continue, ca rotările. Întinderile ținute nemișcat le facem la refacere.' }, s: { obiecte: MISCARI } },
  { c: 'B', poza: 'arata', t: 'Acum respirația. Actul respirator are două momente: inspirația, când aerul intră în plămâni, și expirația, când aerul iese. Inspirăm pe nas: acolo aerul se încălzește și se curăță de praf.', s: { obiecte: ACT } },
  { c: 'B', poza: 'arata', t: 'Avem trei feluri de respirație. Abdominală, când lucrează mai ales burta. Toracică, când lucrează mai ales pieptul. Și completă, când lucrează amândouă, întâi burta, apoi pieptul.', s: { obiecte: TIPURI } },
  { c: 'B', poza: 'arata', t: 'Un exercițiu bun, pe loc: o palmă pe burtă, una pe piept. Inspiră încet pe nas, întâi cu burta, apoi cu pieptul. Expiră lung pe gură, ca și cum ai sufla ușor spre o lumânare, fără s-o stingi.', s: { obiecte: LUMANARE } },
  { c: 'B', q: { text: 'În respirația completă, ce lucrează?', var: ['burta și pieptul', 'doar burta', 'doar umerii'], corect: 'burta și pieptul', bine: 'Corect! Întâi se umflă burta, apoi pieptul.', rau: 'Doar burta lucrează la respirația abdominală. La cea completă lucrează burta și pieptul.' }, s: { obiecte: TIPURI } },
  { c: 'B', poza: 'arata', t: 'În efort reglăm respirația. La efort ușor respirăm pe nas. Când efortul crește, respirăm pe nas și pe gură. La alergare păstrăm un ritm, potrivit cu pașii. Iar la exerciții expirăm la partea grea.', s: { obiecte: EFORT } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă alerg și simt că rămân fără aer?' },
  { c: 'B', poza: 'bucuros', t: 'Încetinești, fără să te oprești brusc, și expiri lung de câteva ori. Când poți spune din nou o propoziție scurtă, ritmul e iar potrivit.' },
  { c: 'B', q: { text: 'La genuflexiune, când expirăm?', var: ['când ne ridicăm', 'când coborâm', 'niciodată'], corect: 'când ne ridicăm', bine: 'Bravo! Ridicarea e partea grea, așa că atunci expirăm.', rau: 'Partea grea a genuflexiunii e ridicarea. Atunci expirăm, iar la coborâre inspirăm.' }, s: { obiecte: cu(EFORT, 'f4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După efort urmează refacerea. Alergăm ușor, apoi mergem. Facem respirații cu expirația mai lungă decât inspirația. Scuturăm ușor brațele și picioarele, apoi ne întindem liniștit.', s: { obiecte: REFACERE } },
  { c: 'B', poza: 'arata', t: 'De ce nu ne oprim brusc? După efort, inima încă lucrează tare. Dacă ne oprim dintr-odată, putem ameți. Mersul o ajută să încetinească treptat.', s: { obiecte: cu(REFACERE, 'v1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pulsul ne arată cum lucrează inima. Îl simțim la încheietura mâinii, cu două degete. Comparăm cum e în repaus, după efort și după refacere: crește la efort și revine în câteva minute. Fiecare are pulsul lui, așa că nu ne întrecem cu colegii.', s: { obiecte: PULS } },
  { c: 'B', q: { text: 'Ce se întâmplă cu pulsul după efort, la refacere?', var: ['revine treptat, în câteva minute', 'crește tot mai mult', 'se oprește'], corect: 'revine treptat, în câteva minute', bine: 'Corect! La refacere inima bate tot mai rar, până revine aproape cum era.', rau: 'La efort pulsul crește. La refacere scade treptat și revine în câteva minute.' }, s: { obiecte: PULS } },
  { c: 'B', poza: 'arata', t: 'Refacerea continuă și după oră. Bem apă, câte puțin, nu foarte rece. Ne schimbăm tricoul transpirat și ne spălăm. Mâncăm sănătos, iar seara dormim bine: în somn corpul se reface cel mai bine.', s: { obiecte: DUPA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să facem împreună trei respirații complete, pe loc. Inspirăm pe nas cât număr până la patru. Expirăm pe gură, mai încet, cât număr până la șase.', s: { obiecte: LUMANARE, creta: ['inspir: 1, 2, 3, 4', 'expir: 1, 2, 3, 4, 5, 6'], cretaY: 20 } },
  { c: 'C', poza: 'gandeste', t: 'Am inspirat pe gură și mi s-au ridicat umerii până la urechi.' },
  { c: 'B', poza: 'arata', t: 'Se întâmplă des! Inspiră pe nas și lasă umerii jos, relaxați. Simte cum palma de pe burtă urcă întâi, apoi cea de pe piept. Mai încearcă o dată, încet.', s: { obiecte: TIPURI, creta: [] } },
  { c: 'B', q: { text: 'Care e prima etapă a refacerii, chiar după efort?', var: ['alergare ușoară, apoi mers', 'întinderile', 'dușul'], corect: 'alergare ușoară, apoi mers', bine: 'Bravo! Întâi încetinim treptat, apoi respirăm și ne întindem.', rau: 'Refacerea începe cu încetinirea: alergare ușoară, apoi mers. Întinderile și dușul vin după.' }, s: { obiecte: REFACERE } },
  { c: 'B', q: { text: 'Ai terminat refacerea, dar încă respiri foarte repede. Ce faci?', var: ['mai merg și respir lung', 'încep un sprint', 'mă întind pe betonul rece'], corect: 'mai merg și respir lung', bine: 'Corect! Corpul are nevoie de încă puțin timp. Mergi și expiră lung.', rau: 'Dacă respiri încă repede, refacerea nu s-a terminat. Mai mergi puțin și respiră lung.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Unii sar peste încălzire, ca să ajungă mai repede la joc. Alții fac întinderi forțate, cu mușchii reci, și se smucesc. Așa se pot accidenta.', s: { obiecte: cu(CAPCANE, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După efort, unii se opresc brusc și se așază pe jos. Alții beau multă apă rece, dintr-odată, sau rămân transpirați, în frig. Toate acestea strică refacerea.', s: { obiecte: cu(CAPCANE, ['c3', 'c4', 'c5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ți-e foarte sete după alergare. Cum bei apa?', var: ['câte puțin, nu foarte rece', 'multă, dintr-odată, cu gheață', 'deloc, până seara'], corect: 'câte puțin, nu foarte rece', bine: 'Bravo! Înghițiturile mici și apa nu foarte rece sunt cele mai bune după efort.', rau: 'După efort bem apă, dar câte puțin și nu foarte rece. Multă apă rece dintr-odată nu ne face bine.' } },
  { c: 'B', q: { text: 'La ora de sport amețești în timpul alergării. Ce faci?', var: ['mă opresc și îi spun profesorului', 'alerg mai departe', 'nu spun nimănui'], corect: 'mă opresc și îi spun profesorului', bine: 'Corect! Amețeala e un semnal. Te oprești, te așezi și anunți un adult.', rau: 'Amețeala e un semnal să ne oprim. Te oprești și îi spui imediat profesorului.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! La ora de azi urmează o alergare de rezistență. Gândește-te la tot planul: pregătirea, efortul și refacerea.', s: { obiecte: PLAN(0) } },
  { c: 'C', poza: 'bucuros', t: 'Întâi mers și alergare ușoară, apoi exerciții de la cap la picioare. Alerg într-un ritm în care pot vorbi. La final merg, respir lung și mă întind.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai pus în ordine toate cele trei părți. Iar la final, nu uita: apă, câte puțin, și un tricou uscat.', s: { obiecte: PLAN(3) } },
  { c: 'B', q: { text: 'Când facem întinderile ținute liniștit?', var: ['la refacere', 'la începutul încălzirii', 'în timpul alergării'], corect: 'la refacere', bine: 'Corect! Atunci mușchii sunt calzi, iar întinderile liniștite îi ajută să se odihnească.', rau: 'La început ne mișcăm continuu. Întinderile ținute liniștit le facem la refacere.' }, s: { obiecte: PLAN(3) } },
  { c: 'B', poza: 'arata', t: 'Și acasă: după o zi la săniuș sau o tură cu bicicleta, fă câțiva pași liniștiți, câteva respirații lungi, schimbă hainele ude și bea apă. Corpul îți va mulțumi.', s: { obiecte: [{ k: 'bic', e: '🚲', l: 'și după joaca de afară', m: 100, x: 312, y: 160 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ne pregătim, cum respirăm și cum ne refacem.', s: { obiecte: [], card: { titlu: '⭐ Pregătirea și refacerea', randuri: ['Pregătirea: pornim ușor, de sus în jos, mișcări controlate, la final ca în lecție', 'La încălzire ne mișcăm continuu; pe frig, încălzirea e mai lungă', 'Actul respirator: inspirația și expirația; abdominală, toracică, completă', 'În efort: pe nas sau pe nas și gură; expirăm la partea grea', 'Refacerea: fără oprire bruscă; mers, expirații lungi, întinderi liniștite', 'După oră: apă câte puțin, tricou uscat, spălat, hrană, somn'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Încălzirea pornește ușor și crește treptat. Respirăm pe nas la efort ușor și expirăm la partea grea. După efort nu ne oprim brusc: mergem, respirăm lung și ne întindem liniștit. Apoi bem apă și ne schimbăm.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('În timpul încălzirii, mușchii devin...', null, 'mai calzi', ['mai reci', 'mai slabi']),
    b('Inspirăm de preferință pe...', null, 'nas', ['gură', 'urechi'], 'Pe nas, aerul se încălzește și se curăță înainte să ajungă în plămâni.'),
    b('Respirația cu burta se numește...', null, 'abdominală', ['toracică', 'completă']),
    // mediu
    e('Actul respirator are două momente:', null, 'inspirația și expirația', ['încălzirea și refacerea', 'pulsul și ritmul']),
    e('Când efortul crește, respirăm...', null, 'pe nas și pe gură', ['doar pe nas, foarte încet', 'deloc']),
    e('De ce nu ne oprim brusc după efort?', null, 'putem ameți', ['ne plictisim', 'pierdem jocul'], 'După efort inima încă lucrează tare. Oprirea bruscă ne poate amețea, așa că mergem.'),
    e('În somn, corpul...', null, 'se reface', ['obosește mai tare', 'se încălzește pentru efort']),
    // de gândire
    e('Afară e frig și urmează alergare. Ce faci?', null, 'încălzire mai lungă, cu haine în plus', ['fără încălzire', 'încălzire în tricou']),
    e('La flotări pe genunchi, când expirăm?', null, 'când împingem în sus', ['când coborâm', 'niciodată'], 'Partea grea a flotării e împingerea în sus. Atunci expirăm.'),
  ];
}
