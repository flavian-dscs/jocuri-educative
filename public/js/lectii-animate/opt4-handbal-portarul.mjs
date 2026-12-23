// Opțional Minihandbal, clasa a IV-a: postul de portar: poziția fundamentală și plasamentul la aruncările de la
// distanță, deplasarea în poartă, respingerea mingii cu brațul, cu piciorul, cu brațul și piciorul, cu trunchiul;
// lansarea contraatacului; prinderea și pasarea mingii; driblingul simplu și multiplu. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-handbal-portarul', titlu: 'Portarul: plasamentul, respingerea, contraatacul', icon: '🧤', clasa: 4, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minihandbal-portarul'] };
export const CAPITOLE = ['Pornim', 'Poziția și plasamentul', 'Respingerea mingii', 'Contraatacul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['poz', '🧍', 'poziția'], ['resp', '🧤', 'respingerea'], ['lans', '🚀', 'lansarea contraatacului']], 170, { m: 90 });
const POZITIE = [
  ob('port', '🧍', '', 140, 200, 110),
  et('a', 'picioarele depărtate cât umerii', 400, 80, '#bfdbfe', 19),
  et('b', 'genunchii puțin îndoiți, greutatea pe pingele', 400, 145, '#bfdbfe', 19),
  et('c', 'brațele sus, îndoite, palmele spre teren', 400, 210, '#bfdbfe', 19),
  et('d', 'privirea pe minge', 400, 275, '#bfdbfe', 19),
];
const PLASAMENT = [
  { k: 'poarta', e: '🥅', x: 312, y: 330, m: 120 },
  ob('port', '🧤', 'portarul, puțin în fața liniei', 312, 250, 60),
  ob('minge', '🤾', 'aruncătorul cu mingea', 200, 70, 60),
  { k: 'linie', w: '↘ pe linia dintre minge și mijlocul porții', c: '#ffffff', m: 18, x: 330, y: 160 },
];
const RESPINGERE = [
  et('br', '⬆ minge sus → brațul', 160, 90, '#bbf7d0', 20),
  et('pi', '⬇ minge jos → piciorul', 464, 90, '#bbf7d0', 20),
  et('bp', '↔ minge la mijloc, lateral → brațul și piciorul', 312, 170, '#bbf7d0', 19),
  et('tr', '● minge spre corp → trunchiul', 312, 250, '#bbf7d0', 20),
  et('nu', 'mă uit la minge până la capăt', 312, 330, '#fde68a', 20),
];
const LANSARE = [
  ob('port', '🧤', 'portarul', 90, 200, 70),
  { k: 'sag', w: '— — — — — — — →', c: '#ffffff', m: 24, x: 300, y: 200 },
  ob('col', '🏃', 'colegul pornit pe contraatac', 520, 160, 70),
  et('n', 'pasă rapidă, în fața colegului', 312, 320, '#fde68a', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi stăm în poartă. Portarul e ultimul apărător și primul atacant: apără aruncările, apoi pornește contraatacul echipei. Semicercul porții e locul lui.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Portarul poartă un tricou de altă culoare decât colegii, ca arbitrii să-l recunoască. În semicerc, când apără, poate atinge mingea cu orice parte a corpului, chiar și cu piciorul.' },

  // Poziția și plasamentul
  { cap: 1, c: 'B', poza: 'arata', t: 'Poziția fundamentală a portarului: picioarele depărtate cât umerii, genunchii puțin îndoiți, greutatea pe partea din față a tălpii. Brațele stau sus, îndoite, cu palmele spre teren. Privirea e mereu pe minge.', s: { obiecte: POZITIE } },
  { c: 'B', q: { text: 'Cum stau brațele portarului în poziția fundamentală?', var: ['sus, îndoite, cu palmele spre teren', 'jos, pe genunchi', 'la spate'], corect: 'sus, îndoite, cu palmele spre teren', bine: 'Corect! Așa ajung repede la mingile de sus.', rau: 'Brațele portarului stau sus, îndoite, cu palmele spre teren.' } },
  { c: 'B', poza: 'arata', t: 'Plasamentul la aruncările de la distanță: portarul iese puțin în fața liniei porții și se așază pe linia imaginară dintre minge și mijlocul porții. Așa acoperă cât mai mult din poartă.', s: { obiecte: PLASAMENT } },
  { c: 'B', poza: 'arata', t: 'Când mingea se mută, portarul se deplasează în poartă cu pași mici, adăugați, pe un arc, ca să rămână mereu pe acea linie. Nu încrucișează picioarele și nu se oprește din urmărit mingea.', s: { obiecte: cu(PLASAMENT, 'linie', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde se așază portarul la o aruncare de la distanță?', var: ['pe linia dintre minge și mijlocul porții', 'lângă o bară, oricum', 'în spatele porții'], corect: 'pe linia dintre minge și mijlocul porții', bine: 'Bravo! Așa acoperă cel mai mult din poartă.', rau: 'Portarul se așază pe linia imaginară dintre minge și mijlocul porții, puțin în fața liniei.' } },

  // Respingerea mingii
  { cap: 2, c: 'B', poza: 'arata', t: 'Respingerea mingii: mingea venită sus o respingem cu brațul. Mingea venită jos o respingem cu piciorul, întinzându-l lateral. Mingea venită la mijloc, într-o parte, o respingem cu brațul și cu piciorul de aceeași parte, deodată.', s: { obiecte: cu(RESPINGERE, ['br', 'pi', 'bp'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mingea aruncată spre corp o oprim cu trunchiul, apoi o prindem dacă putem. Ne uităm la minge până în ultima clipă, nu închidem ochii și nu ne întoarcem cu spatele.', s: { obiecte: cu(RESPINGERE, ['tr', 'nu'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci la o minge jos, în colț, întind repede piciorul spre ea!' },
  { c: 'B', q: { text: 'Mingea vine jos, spre colț. Cu ce o respinge portarul?', var: ['cu piciorul', 'cu capul', 'cu spatele'], corect: 'cu piciorul', bine: 'Corect! Piciorul ajunge cel mai repede jos.', rau: 'Mingea jos o respingem cu piciorul, întins lateral.' } },
  { c: 'B', q: { text: 'Mingea vine la mijloc, într-o parte. Cum o respingem?', var: ['cu brațul și piciorul de aceeași parte', 'doar cu capul', 'cu ambele picioare sărind înapoi'], corect: 'cu brațul și piciorul de aceeași parte', bine: 'Bravo! Brațul și piciorul acoperă împreună colțul.', rau: 'La mingea de la mijloc, într-o parte, respingem cu brațul și piciorul de aceeași parte.' } },

  // Contraatacul
  { cap: 3, c: 'B', poza: 'arata', t: 'După ce a apărat și a prins mingea, portarul lansează contraatacul. Se uită repede după colegul care a pornit spre poarta adversă și îi trimite o pasă lungă, zvârlită, puțin în fața lui.', s: { obiecte: LANSARE } },
  { c: 'B', poza: 'arata', t: 'Cu mingea în mână portarul nu iese din semicerc: o pasează. Portarul învață și ce fac jucătorii de câmp: prinderea, pasarea și driblingul, simplu, cu o bătaie, sau multiplu, cu mai multe bătăi. Le folosește când iese din semicerc și joacă în teren, după regulile jucătorilor de câmp.', s: { obiecte: cu(LANSARE, 'n', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face portarul după ce a prins mingea?', var: ['lansează repede contraatacul', 'ține mingea mult timp', 'iese cu ea din semicerc'], corect: 'lansează repede contraatacul', bine: 'Corect! O pasă rapidă poate aduce un gol.', rau: 'Portarul pasează repede la un coleg pornit pe contraatac.' } },
  { c: 'B', q: { text: 'Ce este driblingul simplu?', var: ['o singură bătaie a mingii, apoi prinderea', 'driblingul cu două mâini', 'o aruncare la poartă'], corect: 'o singură bătaie a mingii, apoi prinderea', bine: 'Bravo! Driblingul multiplu are mai multe bătăi.', rau: 'Driblingul simplu are o singură bătaie, iar cel multiplu mai multe.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce face portarul.', s: { obiecte: [], card: { titlu: '⭐ Portarul', randuri: ['Poziția: genunchi îndoiți, brațe sus, ochii pe minge', 'Plasament: pe linia dintre minge și mijlocul porții', 'Sus – brațul; jos – piciorul; lateral – brațul și piciorul', 'Spre corp – trunchiul; nu închid ochii', 'Prind mingea și lansez repede contraatacul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Portarul stă cu genunchii îndoiți și brațele sus. Se așază pe linia dintre minge și mijlocul porții. Mingea sus o respinge cu brațul, jos cu piciorul, la mijloc lateral cu brațul și piciorul, spre corp cu trunchiul. Apoi lansează contraatacul.' });
  return [
    e('Mingea venită sus o respingem cu...', null, 'brațul', ['piciorul', 'spatele']),
    e('Mingea aruncată spre corp o oprim cu...', null, 'trunchiul', ['cotul ridicat', 'capul']),
    e('Portarul se deplasează în poartă cu pași...', null, 'adăugați', ['încrucișați', 'de dans']),
    e('🧤 După ce prinde mingea, portarul...', 'Ce face portarul după ce prinde mingea?', 'lansează contraatacul', ['ține mingea mult', 'iese cu ea din semicerc']),
    e('Driblingul cu mai multe bătăi se numește...', null, 'multiplu', ['simplu', 'interzis']),
    e('La aruncările de la distanță, portarul iese puțin...', null, 'în fața liniei porții', ['în spatele porții', 'la centrul terenului']),
  ];
}
