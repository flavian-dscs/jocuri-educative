// Educație fizică, clasa a IV-a: Pregătirea organismului pentru efort (ce se întâmplă în corp, regulile încălzirii,
// încălzirea pe frig); educarea actului respirator (respirația abdominală, toracică și completă; exercițiu pe loc) și
// reglarea respirației în efort; refacerea organismului după efort (fără oprire bruscă, mers, respirații cu expirația
// lungă, scuturări, întinderi ținute liniștit; pulsul revine în câteva minute; apă, schimbarea tricoului, spălatul,
// somnul). Pornește de la lecția de clasa a III-a despre încălzire și respirație. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-pregatire-refacere-efort', titlu: 'Pregătirea pentru efort și refacerea după efort', icon: '🔋', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-pregatire-refacere-efort'] };
export const CAPITOLE = ['Pornim', 'Pregătirea pentru efort', 'Respirația', 'Refacerea după efort', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const CORP = [['o1', '❤️', 'inima: mai repede'], ['o2', '💪', 'mușchii: mai calzi'], ['o3', '🦵', 'încheieturile: mai mobile'], ['o4', '🧠', 'mintea: mai atentă']].map(([k, e, l], i) => ({ k, e, l, m: 70, cls: 'ingust', x: 85 + i * 151, y: 150 }));
const REGULI = coloanaCuv([['g1', '1. pornim ușor, creștem treptat'], ['g2', '2. de sus în jos, nu sărim nimic'], ['g3', '3. mișcări controlate, nu smucite'], ['g4', '4. la final, mișcări ca în lecție']], 70, { m: 22, bg: '#fde68a' }, 72);
const TIPURI = [
  { k: 'r1', e: '🎈', l: 'abdominală: burta', m: 70, x: 110, y: 120, cls: 'ingust' },
  { k: 'r2', e: '🫁', l: 'toracică: pieptul', m: 70, x: 312, y: 120, cls: 'ingust' },
  { k: 'r3', e: '🌬️', l: 'completă: burta și pieptul', m: 70, x: 514, y: 120, cls: 'ingust' },
];
const LUMANARE = [{ k: 'lum', e: '🕯️', m: 100, x: 312, y: 120 }, et('l1', 'inspir pe nas: burta, apoi pieptul', 312, 250, '#bbf7d0', 20), et('l2', 'expir lung pe gură, ca spre o lumânare', 312, 310, '#bfdbfe', 20)];
const EFORT = coloanaCuv([['f1', 'efort ușor: pe nas'], ['f2', 'efort mare: pe nas și pe gură'], ['f3', 'ritmul respirației, potrivit cu pașii'], ['f4', 'expirăm la partea grea']], 70, { m: 22, bg: '#bfdbfe' }, 72);
const REFACERE = coloanaCuv([['v1', 'alergare ușoară, apoi mers'], ['v2', 'respirații: expirația mai lungă'], ['v3', 'scuturări ușoare ale brațelor și picioarelor'], ['v4', 'întinderi ținute liniștit']], 70, { m: 21, bg: '#bbf7d0' }, 72);
const PULS = [{ k: 'mana', e: '✋', l: 'pulsul, la încheietură', m: 90, x: 312, y: 120 }, et('p1', 'crește la efort, revine în câteva minute', 312, 270, '#fef9c3', 20)];
const DUPA = [['d1', '💧', 'apă, câte puțin'], ['d2', '👕', 'tricou uscat'], ['d3', '🚿', 'ne spălăm'], ['d4', '😴', 'somn bun']].map(([k, e, l], i) => ({ k, e, l, m: 70, x: i % 2 ? 464 : 160, y: i < 2 ? 100 : 255 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja că încălzirea are trei părți și că în efort nu ne ținem respirația. Azi aflăm regulile pregătirii pentru efort, cum ne antrenăm respirația și cum ne refacem după efort.', s: { obiecte: [{ k: 'bat', e: '🔋', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă să te refaci după efort?' },
  { c: 'B', poza: 'arata', t: 'Înseamnă să-i dai corpului timp să se liniștească și să-și adune iar puterile. E ca o baterie: la oră o folosim, apoi o reîncărcăm.' },

  // Pregătirea pentru efort
  { cap: 1, c: 'B', poza: 'arata', t: 'În timpul încălzirii, corpul se pregătește. Inima bate mai repede și duce mai mult sânge la mușchi. Mușchii se încălzesc, încheieturile se mișcă mai ușor, iar mintea devine mai atentă.', s: { obiecte: CORP } },
  { c: 'B', poza: 'arata', t: 'Pregătirea are reguli. Pornim ușor și creștem efortul treptat. Lucrăm de sus în jos, fără să sărim vreo parte a corpului. Mișcările sunt controlate, nu smucite. La final facem mișcări asemănătoare cu cele din lecție.', s: { obiecte: REGULI } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă afară e frig?' },
  { c: 'B', poza: 'bucuros', t: 'Pe frig, încălzirea durează mai mult, iar la început purtăm un strat de haine în plus. Între încălzire și efort nu stăm mult pe loc, ca să nu ne răcim din nou.', s: { obiecte: [{ k: 'frig', e: '🧥', l: 'pe frig: mai mult și mai îmbrăcați', m: 100, x: 312, y: 160 }] } },
  { c: 'B', q: { text: 'Cum crește efortul în timpul încălzirii?', var: ['treptat, de la ușor la greu', 'dintr-odată, cu un sprint', 'nu crește deloc'], corect: 'treptat, de la ușor la greu', bine: 'Corect! Corpul se obișnuiește pas cu pas cu efortul.', rau: 'Dacă pornim dintr-odată, mușchii reci se pot întinde prea tare. Creștem efortul treptat.' }, s: { obiecte: cu(REGULI, 'g1', { lumina: true }) } },
  { c: 'B', q: { text: 'Urmează un joc de baschet. Ce facem la finalul încălzirii?', var: ['pase și driblinguri ușoare', 'întinderi lungi, culcați', 'o alergare de viteză'], corect: 'pase și driblinguri ușoare', bine: 'Bravo! Mișcările seamănă cu ale jocului, așa că brațele și ochii sunt pregătiți.', rau: 'La finalul încălzirii facem mișcări ușoare, asemănătoare cu ce urmează. Pentru baschet: pase și driblinguri ușoare.' }, s: { obiecte: cu(REGULI, 'g4', { lumina: true }) } },

  // Respirația
  { cap: 2, c: 'B', poza: 'arata', t: 'Respirația se poate antrena. Fiecare respirație are două momente: inspirația, când aerul intră, și expirația, când aerul iese. Avem trei feluri de respirație: abdominală, cu burta, toracică, cu pieptul, și completă, cu burta și pieptul împreună.', s: { obiecte: TIPURI } },
  { c: 'B', poza: 'arata', t: 'Hai să încercăm, pe loc! Pune o palmă pe burtă și una pe piept. Inspiră încet pe nas: întâi se umflă burta, apoi pieptul. Expiră lung pe gură, ca și cum ai sufla ușor spre o lumânare, fără s-o stingi.', s: { obiecte: LUMANARE } },
  { c: 'B', q: { text: 'În respirația abdominală, ce se umflă când inspirăm?', var: ['burta', 'umerii', 'obrajii'], corect: 'burta', bine: 'Corect! Aerul coboară adânc, iar burta se umflă ca un balon.', rau: 'Abdominală vine de la abdomen, adică burtă. Când inspirăm, burta se umflă.' }, s: { obiecte: TIPURI } },
  { c: 'B', poza: 'arata', t: 'În timpul efortului, potrivim respirația cu cât de greu lucrăm. La efort ușor respirăm pe nas. Când efortul crește, respirăm pe nas și pe gură. Păstrăm un ritm, potrivit cu pașii, și expirăm la partea grea a mișcării.', s: { obiecte: EFORT } },
  { c: 'B', q: { text: 'La un exercițiu, când expirăm?', var: ['la partea grea', 'la partea ușoară', 'niciodată'], corect: 'la partea grea', bine: 'Bravo! Expirăm când ne ridicăm sau împingem, iar la partea ușoară inspirăm.', rau: 'Expirăm la partea grea a exercițiului și inspirăm la partea ușoară. Nu ne ținem respirația.' }, s: { obiecte: cu(EFORT, 'f4', { lumina: true }) } },

  // Refacerea după efort
  { cap: 3, c: 'B', poza: 'arata', t: 'După efort urmează refacerea. Nu ne oprim brusc și nu ne așezăm imediat pe jos. Alergăm ușor, apoi mergem, până când respirația se liniștește.', s: { obiecte: cu(REFACERE, 'v1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi facem respirații cu expirația mai lungă decât inspirația, scuturăm ușor brațele și picioarele și ne întindem liniștit, ținând fiecare întindere cât numărăm încet până la zece.', s: { obiecte: REFACERE } },
  { c: 'C', poza: 'gandeste', t: 'Cum știu că m-am refăcut?' },
  { c: 'B', poza: 'arata', t: 'Respirația devine liniștită, iar inima bate tot mai rar. Pulsul crește la efort și revine în câteva minute. Îl simți la încheietura mâinii, cu două degete.', s: { obiecte: PULS } },
  { c: 'B', poza: 'arata', t: 'Refacerea continuă și după oră. Bem apă, câte puțin, nu foarte rece. Ne schimbăm tricoul transpirat, ne spălăm, iar seara dormim bine.', s: { obiecte: DUPA } },
  { c: 'B', q: { text: 'Ai terminat o alergare lungă. Ce faci imediat?', var: ['merg ușor și respir adânc', 'mă așez brusc pe jos', 'beau repede multă apă rece'], corect: 'merg ușor și respir adânc', bine: 'Corect! Mersul și respirația adâncă îl ajută pe corp să se liniștească încet.', rau: 'Oprirea bruscă și apa rece băută repede nu ne fac bine. Mergem ușor și respirăm adânc.' }, s: { obiecte: REFACERE } },
  { c: 'B', q: { text: 'Ce faci cu tricoul transpirat după ora de sport?', var: ['îl schimb cu unul uscat', 'îl țin pe mine toată ziua', 'îl usuc la geam, pe mine'], corect: 'îl schimb cu unul uscat', bine: 'Bravo! Un tricou uscat te ferește de răceală.', rau: 'Tricoul ud ne răcește. Îl schimbăm cu unul uscat, din trusa de sport.' }, s: { obiecte: DUPA } },
  { c: 'B', poza: 'arata', t: 'Și o regulă importantă: dacă în timpul efortului amețești sau te doare ceva, te oprești imediat și îi spui profesorului.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne pregătim și cum ne refacem.', s: { obiecte: [], card: { titlu: '⭐ Pregătirea și refacerea', randuri: ['Pregătirea: pornim ușor, de sus în jos, mișcări controlate, la final ca în lecție', 'Pe frig: încălzire mai lungă, cu un strat de haine în plus', 'Respirația: abdominală, toracică, completă; expirăm la partea grea', 'Refacerea: fără oprire bruscă; mers, respirații lungi, întinderi liniștite', 'După oră: apă câte puțin, tricou uscat, spălat, somn'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Încălzirea pornește ușor și crește treptat. Respirăm pe nas la efort ușor și expirăm la partea grea. După efort nu ne oprim brusc: mergem, respirăm lung și ne întindem liniștit. Apoi bem apă și ne schimbăm.' });
  return [
    e('În timpul încălzirii, inima bate...', null, 'mai repede', ['mai rar', 'la fel']),
    e('Exercițiile pentru corp, la încălzire, le facem...', null, 'de sus în jos', ['la întâmplare', 'doar pentru picioare']),
    e('Respirația cu pieptul se numește...', null, 'toracică', ['abdominală', 'completă']),
    e('Pe frig, încălzirea durează...', null, 'mai mult', ['mai puțin', 'deloc']),
    e('La revenire, expirația este...', null, 'mai lungă decât inspirația', ['mai scurtă', 'oprită']),
    e('Întinderile ținute liniștit le facem...', null, 'la refacere, după efort', ['la începutul încălzirii', 'în timpul jocului']),
    e('După efort, pulsul...', null, 'revine în câteva minute', ['rămâne mare toată ziua', 'se oprește']),
  ];
}
