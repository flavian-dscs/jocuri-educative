// Educație pentru sănătate (opțional), clasa I: Cum previn accidentele acasă, la școală și pe stradă. Profesor: Trusi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-prevenirea-accidentelor', titlu: 'Cum previn accidentele acasă, la școală și pe stradă', icon: '🦺', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-prevenirea-accidentelor'] };
export const CAPITOLE = ['Pornim', 'Acasă', 'La școală', 'Pe stradă', 'Regula'];

const LOCURI = rand([['casa', '🏠', 'acasă'], ['scoala', '🏫', 'la școală'], ['strada', '🚸', 'pe stradă']], 160, { m: 100 });
const CASA = rand([['priza', '🔌', 'priza'], ['aragaz', '🔥', 'aragazul'], ['fereastra', '🪟', 'fereastra'], ['cutit', '🔪', 'cuțitul']], 160, { m: 80 });
const STRADA = rand([['trotuar', '🚶', 'pe trotuar'], ['zebra', '🦓', 'pe zebră'], ['casca', '⛑️', 'cu cască'], ['reflect', '🦺', 'reflectorizant']], 160, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Cel mai mult îmi place când nu e nevoie de mine! Azi învățăm cum ne ferim de accidente.', s: { obiecte: [{ k: 'trusa', e: '🧰', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Unde se pot întâmpla accidente?' },
  { c: 'B', poza: 'arata', t: 'Acasă, la școală și pe stradă. Vestea bună este că le putem preveni, dacă suntem atenți și respectăm câteva reguli.', s: { obiecte: LOCURI } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prizele și firele electrice nu sunt jucării. Nu băgăm nimic în priză și nu atingem aparatele electrice cu mâinile ude.', s: { obiecte: cu(CASA, 'priza', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Aragazul, cuptorul și oalele fierbinți le lăsăm pe seama adulților. Nu ne jucăm în bucătărie când se gătește.', s: { obiecte: cu(CASA, 'aragaz', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Nu ne cățărăm pe ferestre, pe balcon sau pe mobilă. Cuțitele și chibriturile le folosesc doar adulții.', s: { obiecte: cu(CASA, ['fereastra', 'cutit'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce faci cu o priză?', var: ['nu bag nimic în ea', 'bag o agrafă în ea', 'o ating cu mâinile ude'], corect: 'nu bag nimic în ea', bine: 'Corect! Priza nu este jucărie.', rau: 'În priză nu băgăm nimic și nu o atingem cu mâinile ude. Curentul electric este periculos.' }, s: { obiecte: [{ k: 'priza', e: '🔌', x: 312, y: 160, m: 120 }] } },
  { c: 'B', q: { text: 'Bunica gătește la aragaz. Unde te joci?', var: ['în altă cameră', 'lângă aragaz', 'pe blatul din bucătărie'], corect: 'în altă cameră', bine: 'Bravo! Departe de foc și de oalele fierbinți.', rau: 'Lângă aragaz sunt foc și oale fierbinți. Ne jucăm în altă cameră.' }, s: { obiecte: [{ k: 'aragaz', e: '🍳', x: 312, y: 160, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La școală nu alergăm pe holuri și pe scări. Coborâm treaptă cu treaptă și ne ținem de balustradă.', s: { obiecte: [{ k: 'scari', e: '🪜', x: 200, y: 160, m: 110 }, { k: 'mers', e: '🚶', x: 424, y: 160, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Nu ne împingem și nu ne punem piedică. Nu ne legănăm pe scaun. Când ducem foarfeca, o ținem cu vârful în jos.', s: { obiecte: rand([['impins', '🙅', 'nu împingem'], ['scaun', '🪑', 'stăm drept'], ['foarfeca', '✂️', 'vârful în jos']], 160, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar pe hol e așa de bine să alergi!' },
  { c: 'B', poza: 'arata', t: 'Alergăm în curte, la ora de sport sau în parc, unde e loc. Pe hol e aglomerat, așa că acolo mergem.', s: { obiecte: [{ k: 'curte', e: '🏃', l: 'în curte', x: 200, y: 160, m: 100 }, { k: 'hol', e: '🚶', l: 'pe hol', x: 424, y: 160, m: 100 }] } },
  { c: 'B', q: { text: 'Cum coborâm scările la școală?', var: ['încet, ținându-ne de balustradă', 'alergând', 'sărind câte două trepte'], corect: 'încet, ținându-ne de balustradă', bine: 'Perfect! Așa nu ne împiedicăm.', rau: 'Pe scări mergem încet, treaptă cu treaptă, și ne ținem de balustradă.' }, s: { obiecte: [{ k: 'scari', e: '🪜', x: 312, y: 160, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe stradă mergem pe trotuar și îl ținem de mână pe adultul care ne însoțește.', s: { obiecte: cu(STRADA, 'trotuar', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Traversăm doar pe trecerea de pietoni. Ne oprim și ne uităm la stânga, la dreapta și iar la stânga. Unde este semafor, trecem doar la omulețul verde.', s: { obiecte: cu(STRADA, 'zebra', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ne jucăm în parc sau pe terenul de joacă, nu pe stradă. Pe bicicletă sau pe role purtăm cască. Seara purtăm ceva reflectorizant, care strălucește în lumina farurilor.', s: { obiecte: cu(STRADA, ['casca', 'reflect'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde ne jucăm cu mingea?', var: ['în parc sau pe terenul de joacă', 'pe stradă', 'printre mașinile parcate'], corect: 'în parc sau pe terenul de joacă', bine: 'Corect! Acolo suntem în siguranță.', rau: 'Strada este pentru mașini. Ne jucăm în parc sau pe terenul de joacă.' }, s: { obiecte: [{ k: 'minge', e: '⚽', x: 312, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Ce purtăm când mergem cu bicicleta?', var: ['cască', 'papuci de casă', 'nimic pe cap'], corect: 'cască', bine: 'Bravo! Casca ne apără capul.', rau: 'Pe bicicletă purtăm mereu cască. Ea ne apără capul.' }, s: { obiecte: [{ k: 'bicicleta', e: '🚲', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă totuși te lovești, spune imediat unui adult. Eu, trusa de prim ajutor, îl ajut să aibă grijă de tine.', s: { obiecte: [{ k: 'adult', e: '🧑', x: 200, y: 160, m: 110 }, { k: 'trusa', e: '🧰', x: 424, y: 160, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Activitate: fă cu un părinte o vânătoare de pericole prin casă. Găsiți trei locuri periculoase și stabiliți împreună câte o regulă pentru fiecare.', s: { obiecte: [{ k: 'lupa', e: '🔍', x: 312, y: 110, m: 100 }, { k: 'reguli', w: '1 ... 2 ... 3 ...', box: true, bg: '#fff3e0', c: '#333', x: 312, y: 250, m: 30 }] } },
  { c: 'C', poza: 'bucuros', t: 'Noi am găsit priza de lângă pat, aragazul și fereastra. Am făcut câte o regulă pentru fiecare!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile siguranței!', s: { obiecte: [], card: { titlu: '⭐ Prevenim accidentele', randuri: ['Acasă: departe de priză, foc și ferestre', 'La școală: pe hol mergem, nu alergăm', 'Pe stradă: trotuar, zebră, mâna adultului', 'Pe bicicletă – mereu cu cască'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Acasă: departe de priză și foc. La școală: mergem, nu alergăm. Pe stradă: trotuar, zebră, cască pe bicicletă.' });
  return [
    e('🔌 În priză...', 'nu băgăm nimic', ['băgăm un creion', 'băgăm o agrafă']),
    e('🔥 Când se gătește la aragaz, noi...', 'ne jucăm în altă cameră', ['ne jucăm lângă oale', 'ne cățărăm pe blat']),
    e('🪟 Pe fereastră...', 'nu ne cățărăm', ['ne cățărăm', 'sărim']),
    e('Pe holul școlii...', 'mergem', ['alergăm', 'ne împingem']),
    e('✂️ Când duci foarfeca, ții vârful...', 'în jos', ['spre colegi', 'în sus']),
    e('🚸 Traversăm strada...', 'pe trecerea de pietoni', ['printre mașini', 'unde vrem']),
    e('🚲 Pe bicicletă purtăm...', 'cască', ['pălărie de soare', 'nimic']),
    e('Te-ai lovit la joacă. Ce faci?', 'spun unui adult', ['mă ascund', 'nu spun nimănui']),
  ];
}
