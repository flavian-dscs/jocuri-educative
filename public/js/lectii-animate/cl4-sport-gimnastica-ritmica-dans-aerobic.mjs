// Educație fizică, clasa a IV-a: gimnastică ritmică (variații de pași specifici, balansări de brațe, passé, întoarcerea
// cu pași succesivi, săritura dreaptă, legate într-o structură de opt timpi), pași de dans clasic (valsul, pe trei timpi)
// și modern (pe patru și opt timpi), expresivitatea corporală, aerobic în ansamblu (structuri de opt timpi, lucrul
// sincron și în canon, formațiile) și revenirea. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-gimnastica-ritmica-dans-aerobic', titlu: 'Gimnastică ritmică, pași de dans și aerobic în ansamblu', icon: '💃', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-educatie-fizica-gimnastica-ritmica-dans-aerobic'] };
export const CAPITOLE = ['Pornim', 'Pași și elemente de ritmică', 'Pași de dans', 'Aerobic în ansamblu', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const SIGUR = rand([['inc', '🤸', 'încălzire'], ['loc', '🟩', 'loc liber'], ['pan', '👟', 'nu alunecăm'], ['apa', '💧', 'apă']], 150, { m: 76 });
const PASI_R = coloanaCuv([['p1', 'pasul pe vârfuri'], ['p2', 'pasul gimnastic: vârful întins, apoi talpa'], ['p3', 'pasul săltat'], ['p4', 'galopul lateral']], 70, { m: 21, bg: '#fce7f3' }, 64);
const BRATE = rand([['b1', '↕️', 'înainte-înapoi'], ['b2', '↔️', 'lateral'], ['b3', '🔄', 'în cerc'], ['b4', '♾️', 'în opt']], 150, { m: 70 });
const LEGARE = [
  et('l1', 'passé: 2 timpi', 312, 80, '#fce7f3', 22),
  et('l2', 'întoarcere cu pași succesivi: 4 timpi', 312, 150, '#fce7f3', 22),
  et('l3', 'săritura dreaptă: ? timpi', 312, 220, '#fce7f3', 22),
  et('l4', 'împreună: 8 timpi', 312, 300, '#fde68a', 24),
];
const DANS = [
  { k: 'cl', e: '🩰', m: 80, l: 'dans clasic: valsul', x: 170, y: 110 },
  { k: 'mo', e: '🕺', m: 80, l: 'dans modern', x: 454, y: 110 },
  et('cl2', '3 timpi: UNU-doi-trei', 170, 230, '#e0f2fe', 20),
  et('mo2', '4 sau 8 timpi, cu stil', 454, 230, '#e0f2fe', 20),
];
const STRUCT = coloanaCuv([['s1', '4 timpi: mers pe loc'], ['s2', '4 timpi: pasul V'], ['s3', '= o structură de 8 timpi']], 110, { m: 22, bg: '#dcfce7' }, 70);
const ANSAMBLU = [
  et('a1', 'SINCRON: toți deodată', 170, 70, '#bbf7d0', 20),
  et('a2', 'ÎN CANON: grupă după grupă', 454, 70, '#fde68a', 20),
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ k: `c${i}`, e: '🧍', m: 50, x: 120 + (i % 3) * 190 + (i > 2 ? 95 : 0), y: i > 2 ? 280 : 180 })),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ai învățat passé, întoarcerea cu pași succesivi, săritura dreaptă și pașii de bază ai aerobicii. Azi îi legăm pe muzică, învățăm pași de dans clasic și modern și lucrăm în ansamblu, toată clasa.', s: { obiecte: [{ k: 'd', e: '💃', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Întâi, siguranța. Ne încălzim, alegem un loc liber și lucrăm în pantofi de sport, nu în șosete pe parchet. Bem apă, iar dacă amețim sau ne doare ceva, ne oprim și spunem unui adult.', s: { obiecte: SIGUR } },

  { cap: 1, c: 'B', poza: 'arata', t: 'Gimnastica ritmică are pași specifici. Pasul pe vârfuri, pasul gimnastic, la care vârful întins atinge primul podeaua și apoi toată talpa, pasul săltat și galopul lateral, în care un picior îl ajunge din urmă pe celălalt, din săritură.', s: { obiecte: PASI_R } },
  { c: 'B', q: { text: 'La pasul gimnastic, ce atinge primul podeaua?', var: ['vârful întins', 'călcâiul', 'genunchiul'], corect: 'vârful întins', bine: 'Corect! Vârful întins atinge primul podeaua, apoi coboară toată talpa.', rau: 'La pasul gimnastic, vârful întins atinge primul podeaua. Pe călcâi pășim la mersul obișnuit.' }, s: { obiecte: cu(PASI_R, 'p2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Brațele se balansează moale, din umăr: înainte și înapoi, lateral, în cerc sau în formă de opt, ca și cum ai desena cifra opt în aer.', s: { obiecte: BRATE } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra legăm elementele pe muzică, fără pauză. De exemplu: doi timpi pentru passé, patru timpi pentru întoarcerea cu pași succesivi, apoi săritura dreaptă.', s: { obiecte: LEGARE } },
  { c: 'B', q: { text: 'Passé ține 2 timpi, întoarcerea 4. Câți timpi rămân pentru săritură, ca să avem 8?', rostit: 'Passé ține doi timpi, întoarcerea patru. Câți timpi rămân pentru săritură, ca să avem opt?', var: [2, 4, 6], corect: 2, bine: 'Bravo! Doi plus patru plus doi fac opt timpi.', rau: 'Doi plus patru fac șase. Până la opt mai sunt doi timpi pentru săritură.' } },
  { c: 'C', poza: 'gandeste', t: 'Eu amețesc la întoarcere. Ce fac?' },
  { c: 'B', poza: 'arata', t: 'Fixezi cu privirea un punct din față. Capul rămâne spre el cât mai mult, apoi se întoarce repede înapoi la el. Și aterizezi moale după săritură, cu genunchii ușor îndoiți.' },

  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, dansul. Valsul este un dans clasic, pe muzică în trei timpi: unu, doi, trei. Pe unu facem un pas mai apăsat, cu genunchiul ușor îndoit, iar pe doi și pe trei, doi pași mici pe vârfuri. Spatele drept, umerii jos.', s: { obiecte: DANS.filter((o) => o.k.startsWith('cl')) } },
  { c: 'B', poza: 'arata', t: 'Dansul modern merge pe muzică ritmată, numărată în patru sau în opt. Facem pasul lateral cu atingere, pași înainte și înapoi, mișcări de umeri și brațe libere. Fiecare își poate pune stilul, dar rămâne pe ritm.', s: { obiecte: DANS } },
  { c: 'B', q: { text: 'În câți timpi numărăm muzica de vals?', var: ['trei', 'doi', 'opt'], corect: 'trei', bine: 'Corect! Unu, doi, trei, iar pe unu pasul e mai apăsat.', rau: 'Valsul se numără în trei timpi: unu, doi, trei.' }, s: { obiecte: cu(DANS, 'cl2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mișcarea spune și o poveste: aceasta este expresivitatea corporală. Pe muzică veselă facem mișcări ample și privim spre cei care ne văd. Pe muzică lentă, mișcările devin moi și largi.', s: { obiecte: rand([['v', '😊', 'veselă: ample'], ['l', '🌊', 'lentă: moi și largi']], 160, { m: 100 }) } },
  { c: 'B', q: { text: 'Muzica e lentă și liniștită. Cum ne mișcăm?', var: ['moale și larg', 'repede și sacadat', 'deloc'], corect: 'moale și larg', bine: 'Bravo! Corpul spune aceeași poveste ca muzica.', rau: 'Pe muzica lentă ne mișcăm moale și larg. Mișcările rapide se potrivesc cu muzica energică.' } },

  { cap: 3, c: 'B', poza: 'arata', t: 'La aerobic legăm pașii de bază și pe cei de legătură în structuri de opt timpi. De exemplu: patru timpi mers pe loc, apoi patru timpi pasul V. Întâi învățăm picioarele, apoi adăugăm brațele.', s: { obiecte: STRUCT } },
  { c: 'B', q: { text: 'Faci 4 timpi pasul lateral. Câți timpi mai ai până la o structură de 8?', rostit: 'Faci patru timpi pasul lateral. Câți timpi mai ai până la o structură de opt?', var: [4, 2, 8], corect: 4, bine: 'Corect! Patru plus patru fac opt.', rau: 'O structură are opt timpi. Opt minus patru fac patru.' } },
  { c: 'B', poza: 'arata', t: 'În ansamblu, toată clasa lucrează împreună. Sincron înseamnă toți deodată. În canon, grupele pornesc una după alta, ca un val. Ne așezăm pe rânduri decalate, ca toți să vadă și să aibă loc.', s: { obiecte: ANSAMBLU } },
  { c: 'B', q: { text: 'Grupa a doua pornește aceeași mișcare după grupa întâi. Cum lucrează clasa?', var: ['în canon', 'sincron', 'la întâmplare'], corect: 'în canon', bine: 'Bravo! Grupă după grupă, ca un val.', rau: 'Când grupele pornesc una după alta, lucrăm în canon. Sincron înseamnă toți deodată.' }, s: { obiecte: cu(ANSAMBLU, 'a2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Arată ca valul din tribune, la meciuri!' },
  { c: 'B', poza: 'arata', t: 'La final urmează revenirea, pe muzică lentă: mers pe loc, respirații adânci și întinderi ușoare. Acasă exersezi pașii în loc liber, iar săriturile doar pe podea, nu pe pat.', s: { obiecte: [{ k: 'rev', e: '🧘', x: 312, y: 160, m: 110, l: 'revenirea' }] } },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: legăm elementele pe muzică, numărăm timpii și lucrăm împreună.', s: { obiecte: [], card: { titlu: '⭐ Ritmică, dans și aerobic', randuri: ['Pași de ritmică: pe vârfuri, gimnastic, săltat, galop', 'Balansări: înainte-înapoi, lateral, în cerc, în opt', 'Valsul: 3 timpi; dansul modern: 4 sau 8 timpi', 'Aerobic: structuri de 8 timpi, întâi picioarele', 'Ansamblu: sincron sau în canon'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La pasul gimnastic, vârful întins atinge primul podeaua. Valsul se numără în trei timpi. La aerobic legăm pașii în structuri de opt timpi. Sincron înseamnă toți deodată, în canon grupă după grupă.' });
  return [
    e('La pasul gimnastic, primul atinge podeaua...', null, 'vârful întins', ['călcâiul', 'genunchiul']),
    e('Valsul se numără în...', null, 'trei timpi', ['doi timpi', 'cinci timpi']),
    e('Toată clasa face aceeași mișcare deodată. Lucrează...', null, 'sincron', ['în canon', 'pe rând']),
    e('La aerobic, ce învățăm întâi?', null, 'pașii picioarelor', ['brațele', 'poza finală']),
    e('4 timpi mers + 4 timpi pasul V = ? timpi', 'Patru timpi mers și patru timpi pasul V. Câți timpi au împreună?', 8, [6, 12]),
    e('Ca să nu amețim la întoarcere, privirea...', null, 'revine la un punct fix', ['privește podeaua', 'se închide']),
    e('Pe muzică veselă, mișcările sunt...', null, 'ample', ['moi și lente', 'foarte mici']),
  ];
}
