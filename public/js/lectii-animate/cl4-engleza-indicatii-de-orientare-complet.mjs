// Limba modernă 1 (engleză), clasa a IV-a, varianta Completă: indicații de orientare și harta comorii – left, right; Go straight
// on. Turn left. Turn right. Go back. Stop!; Take five steps. Take one step.; First…, then…; săgețile pe hartă; Where is the
// treasure? It’s under the tree / behind the rock / next to the well.; Excuse me, how do I get to the library? Go straight on
// and turn right. It’s on the left.; capcanele: stânga și dreapta celui din fața ta, one step dar five steps, Turn left (încotro
// mergi) și on the left (unde se află); aplicăm: vânătoarea de comori și indicații pe harta unui oraș. Profesor: Feni.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-indicatii-de-orientare-complet', baza: 'cl4-engleza-indicatii-de-orientare', titlu: 'Turn left! Indicații și harta comorii', icon: '🗺️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-indicatii-de-orientare'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['First go straight on. Take six steps. Then turn left. Take two steps. The treasure is under the bed!', 'First go straight on. Then turn right. The museum is on the left', 'Go straight on. Turn left. Turn right. Go back. Stop!', 'Go straight on and turn right. It’s on the left', 'Excuse me, how do I get to the library?', 'First go straight on, then turn right', 'Go straight on. Take four step. Stop!', 'First go straight on, then turn left', 'Turn right. The shop is on the left', 'Go straight on. It’s on the left', 'Take one step. Take five steps', 'Turn right. It’s on the right', 'Turn right. Take four steps', 'Go back. It’s on the right', 'The school is on the right', 'Turn left. Take four steps', 'Turn right. Take two steps', 'How do I get to the park?', 'The museum is on the left', 'The school is on the left', 'Turn left. Take two steps', 'Turn right. Take two step', 'Go back. Take four steps', 'The shop is on the right', 'The school is turn left', 'The shop is on the left', 'The shop is turn right', 'Where is the treasure?', 'It’s next to the well', 'It’s behind the rock', 'It’s under the tree', 'next to the well', 'behind the rock', 'Take five steps', 'Take four steps', 'Go straight on', 'under the tree', 'First…, then…', 'on the bridge', 'on the right', 'on the left', 'Turn left!', 'Turn right', 'ten steps', 'Turn left', 'two steps', 'Very good', 'Well done', 'one step', 'Take one', 'Go back', 'behind', 'get to', 'First', 'Hello', 'right', 'steps', 'Stop!', 'under', 'back', 'left', 'step', 'then', 'Yes'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const et = (k, w, x, y, bg = '#fffbea', m = 24, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
// harta comorii, pe pătrățele: x = 112 + 80 · coloana, y = 320 − 60 · rândul
const X = (c) => 112 + 80 * c, Y = (r) => 320 - 60 * r;
const HARTA = [
  et('titlu', 'TREASURE MAP', 312, 28, '#fde68a', 20),
  ob('start', '🚩', 'start', X(0), Y(0), 40), ob('copac', '🌳', 'tree', X(0), Y(4) - 5, 50), ob('piatra', '🪨', 'rock', X(4), Y(4) - 5, 50),
  ob('fantana', '⛲', 'well', X(4), Y(1), 50), ob('pod', '🌉', 'bridge', X(2), Y(2), 50), ob('casa', '🏚️', 'old house', X(5), Y(0), 46),
];
// drumul: patru pași înainte (până la copac), apoi patru pași la dreapta; comoara e în spatele pietrei
const SAGETI = [
  ...[0, 1, 2, 3].map((r) => ob(`u${r}`, '⬆️', '', X(0), Y(r) - 30, 24)),
  ...[0, 1, 2, 3].map((c) => ob(`r${c}`, '➡️', '', X(c) + 40, Y(4), 24)),
];
const COMOARA = ob('comoara', '💰', '', X(4) + 14, Y(4) - 26, 26, { lumina: true });
// harta orașului: mergi înainte pe strada din mijloc, apoi strada o ia la dreapta
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const STRAZI = svg('<rect x="292" y="120" width="40" height="240" fill="#9ca3af"/><rect x="292" y="120" width="332" height="40" fill="#9ca3af"/>', 624, 360);
const ORAS = [
  { k: 'strazi', img: STRAZI, x: 312, y: 180, m: 624, h: 360 }, ob('eu', '🧒', 'you', 312, 320, 34),
  ob('library', '📚', 'library', 240, 150, 44), ob('park', '🌳', 'park', 240, 270, 44), ob('school', '🏫', 'school', 390, 270, 44),
  ob('museum', '🏛️', 'museum', 470, 80, 44), ob('cinema', '🎬', 'cinema', 560, 220, 44),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare de orientare. Învățăm să dăm și să urmăm indicații, desenăm săgeți pe harta comorii și ajutăm un turist să ajungă la muzeu.', s: { obiecte: [ob('harta', '🗺️', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu mă rătăcesc mereu în parcul mare! Bine că avem hărți.' },
  { c: 'B', poza: 'arata', t: 'Cu indicațiile de azi n-o să te mai rătăcești. Hai să începem cu cele două direcții.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'left înseamnă stânga, iar right înseamnă dreapta. Un truc: ridică mâinile cu palmele spre tablă, cu arătătorul în sus și degetul mare întins în lateral. Mâna stângă formează litera L, de la left!', s: { obiecte: [ob('st', '⬅️', 'left', 200, 140, 100), ob('dr', '➡️', 'right', 424, 140, 100)] } },
  { c: 'B', poza: 'arata', t: 'Indicațiile: Go straight on. Mergi înainte. Turn left. Ia-o la stânga. Turn right. Ia-o la dreapta. Go back. Mergi înapoi. Stop! Oprește-te!', s: { obiecte: [ob('a', '⬆️', 'Go straight on.', 70, 140, 54), ob('b', '⬅️', 'Turn left.', 190, 140, 54), ob('c', '➡️', 'Turn right.', 310, 140, 54), ob('d', '⬇️', 'Go back.', 430, 140, 54), ob('e', '🛑', 'Stop!', 550, 140, 54)] } },
  { c: 'B', q: { text: '⬇️ Go back înseamnă...', rostit: 'Ce înseamnă Go back?', var: ['Mergi înapoi.', 'Mergi înainte.', 'Oprește-te.'], corect: 'Mergi înapoi.', bine: 'Very good! back înseamnă înapoi.', rau: 'Go back înseamnă Mergi înapoi. Înainte este Go straight on.' }, s: { obiecte: [ob('d', '⬇️', '', 312, 150, 120)] } },
  { c: 'B', poza: 'arata', t: 'Pașii: Take five steps. Fă cinci pași. Indicațiile le legăm în ordine cu First și then: First go straight on, then turn left. Întâi mergi înainte, apoi ia-o la stânga.', s: { obiecte: [ob('pasi', '👣', '', 312, 90, 80)], creta: ['Take five steps.', 'First go straight on,', 'then turn left.'], cretaY: 170 } },
  { c: 'B', poza: 'arata', t: 'Comorile se ascund în multe locuri: under the tree, sub copac; behind the rock, în spatele pietrei; next to the well, lângă fântână; on the bridge, pe pod.', s: { obiecte: [ob('a', '🌳', 'under the tree', 90, 140, 56), ob('b', '🪨', 'behind the rock', 237, 140, 56), ob('c', '⛲', 'next to the well', 386, 140, 56), ob('d', '🌉', 'on the bridge', 534, 140, 56)] } },
  { c: 'B', q: { text: 'Behind the rock înseamnă...', rostit: 'Ce înseamnă behind the rock?', var: ['în spatele pietrei', 'sub piatră', 'lângă piatră'], corect: 'în spatele pietrei', bine: 'Well done! behind înseamnă în spatele.', rau: 'behind înseamnă în spatele, deci: în spatele pietrei. Sub este under.' } },
  { c: 'B', poza: 'arata', t: 'În oraș întrebăm politicos: Excuse me, how do I get to the library? Răspunsul poate fi: Go straight on and turn right. It’s on the left. Biblioteca e pe stânga.', s: { obiecte: [], creta: ['Excuse me, how do I get', 'to the library?', 'Go straight on and turn right.', 'It’s on the left.'], cretaY: 80 } },
  { c: 'B', q: { text: 'How do I get to...? înseamnă...', rostit: 'Ce înseamnă How do I get to the park?', var: ['Cum ajung la parc?', 'Unde e parcul tău?', 'Cât de mare e parcul?'], corect: 'Cum ajung la parc?', bine: 'Very good! get to înseamnă a ajunge la.', rau: 'How do I get to the park? înseamnă Cum ajung la parc?' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu, {nume}. Eu sunt robotul tău și fac exact ce îmi spui. Du-mă de la steag până la copac! Copacul este drept înainte, la patru pași.', s: { obiecte: HARTA, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Go straight on. Take four step. Stop!' },
  { c: 'B', poza: 'arata', t: 'Robotul a ajuns! O mică corectură: la mai mulți pași punem S: Take four steps. Doar la un pas spunem one step.', s: { obiecte: [...HARTA, ...SAGETI.slice(0, 4)] } },
  { c: 'B', q: { text: 'De la copac, comoara e la dreapta, la patru pași. Ce spui?', var: ['Turn right. Take four steps.', 'Turn left. Take four steps.', 'Go back. Take four steps.'], corect: 'Turn right. Take four steps.', bine: 'Well done! Dreapta și patru pași.', rau: 'Comoara este la dreapta: Turn right. Take four steps.' }, s: { obiecte: [...HARTA, ...SAGETI] } },
  { c: 'B', q: { text: 'Where is the treasure?', rostit: 'Where is the treasure? Uită-te unde s-au oprit săgețile.', var: ['It’s behind the rock.', 'It’s under the tree.', 'It’s next to the well.'], corect: 'It’s behind the rock.', bine: 'Very good! Comoara e ascunsă în spatele pietrei.', rau: 'Săgețile se opresc la piatră, iar comoara e în spatele ei: It’s behind the rock.' }, s: { obiecte: [COMOARA, ...HARTA, ...SAGETI] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: când cineva stă cu fața spre tine, dreapta lui este în partea stângii tale! Când dai indicații, gândește-te încotro privește el.', s: { obiecte: [ob('a', '🧍', 'eu', 200, 140, 100), ob('b', '🧍', 'el, cu fața spre mine', 424, 140, 100)] } },
  { c: 'B', q: { text: 'Prietenul stă cu fața spre tine. Mâna lui dreaptă este...', var: ['în partea stângii tale', 'în partea dreptei tale'], corect: 'în partea stângii tale', bine: 'Yes! Când stăm față în față, părțile se inversează.', rau: 'Față în față, părțile se inversează: dreapta lui e în partea stângii tale.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: un pas este one step, fără S. Mai mulți pași primesc S: two steps, ten steps.', s: { obiecte: [et('a', 'one step', 200, 120, '#bfdbfe', 30), et('b', 'five steps', 424, 120, '#bbf7d0', 30)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Turn left îți spune încotro să mergi. on the left îți spune unde se află locul: pe stânga. Turn right. The shop is on the left. Ia-o la dreapta. Magazinul este pe stânga.', s: { obiecte: [et('a', 'Turn left. → mergi', 312, 100, '#bfdbfe', 26), et('b', 'It’s on the left. → se află', 312, 200, '#fde68a', 26)] } },
  { c: 'B', q: { text: 'Care e corect: Magazinul este pe dreapta.', rostit: 'Cum spui în engleză: Magazinul este pe dreapta.', var: ['The shop is on the right.', 'The shop is turn right.', 'The shop is on the left.'], corect: 'The shop is on the right.', bine: 'Well done! Unde se află: on the right.', rau: 'Ca să spui unde se află, folosești on the right: The shop is on the right.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Un turist vrea să ajungă la muzeu. Tu ești jos, lângă stradă. Ascultă indicațiile: First go straight on. Then turn right. The museum is on the left.', s: { obiecte: ORAS, creta: [] } },
  { c: 'B', q: { text: 'Pe ce parte a străzii este muzeul?', var: ['on the left', 'on the right'], corect: 'on the left', bine: 'Very good! După ce o iei la dreapta, muzeul e pe stânga.', rau: 'Indicația spune: The museum is on the left. Pe stânga.' }, s: { obiecte: cu(ORAS, 'museum', { lumina: true }) } },
  { c: 'B', q: { text: 'Turistul întreabă: How do I get to the park?', rostit: 'Turistul întreabă: How do I get to the park? Parcul e chiar în față, pe stânga. Ce răspunzi?', var: ['Go straight on. It’s on the left.', 'Turn right. It’s on the right.', 'Go back. It’s on the right.'], corect: 'Go straight on. It’s on the left.', bine: 'Well done! Mergi înainte, iar parcul e pe stânga.', rau: 'Parcul e drept înainte, pe partea stângă: Go straight on. It’s on the left.' }, s: { obiecte: cu(ORAS, 'park', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum ascunde și tu o comoară acasă sau în curte, cu un adult alături. Desenează harta, pune săgeți și scrie indicațiile în engleză.', s: { obiecte: [], creta: ['First go straight on.', 'Take ___ steps.', 'Then turn ___.', 'The treasure is ___ the ___.'], cretaY: 80 } },
  { c: 'C', poza: 'bucuros', t: 'First go straight on. Take six steps. Then turn left. Take two steps. The treasure is under the bed!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo, exploratorule! Ai legat indicațiile cu First și then și ai pus S la pași. Un sfat: în oraș, drumul îl întrebi doar împreună cu un adult din familie sau de la oameni de încredere, ca un polițist.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată tot ce am învățat despre orientare.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Turn left!', randuri: ['Go straight on. Turn left. Turn right. Go back. Stop!', 'Take one step. Take five steps. · First…, then…', 'under the tree, behind the rock, next to the well', 'Excuse me, how do I get to the library?', 'Turn right: încotro mergi · on the right: unde se află'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Turn left: ia-o la stânga. On the left: pe stânga. Go back: mergi înapoi. One step, dar five steps. First…, then…: întâi…, apoi….') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Right înseamnă...', 'Ce înseamnă right?', 'dreapta', ['stânga', 'înapoi']),
    b('Next to the well înseamnă...', 'Ce înseamnă next to the well?', 'lângă fântână', ['în fântână', 'după pod']),
    b('Mergi înapoi se spune...', 'Cum spui în engleză: Mergi înapoi.', 'Go back.', ['Go straight on.', 'Turn left.']),
    // mediu
    e('Take ... step.', 'Completează: Take one... Alegi step sau steps?', 'step', ['steps'], 'La un singur pas nu punem S: one step.'),
    e('First go straight on, then turn right înseamnă...', 'Ce înseamnă First go straight on, then turn right?', 'Întâi mergi înainte, apoi ia-o la dreapta.', ['Întâi ia-o la dreapta, apoi mergi înainte.', 'Mergi înainte până la dreapta.']),
    e('Cum spui: Școala este pe stânga.', 'Cum spui în engleză: Școala este pe stânga.', 'The school is on the left.', ['The school is turn left.', 'The school is on the right.']),
    // de gândire
    e('➡️👣👣 Ce indicație arată desenul?', 'Desenul arată o săgeată spre dreapta și doi pași. Ce indicație este?', 'Turn right. Take two steps.', ['Turn left. Take two steps.', 'Turn right. Take two step.'], 'Săgeata spre dreapta: turn right. Doi pași: two steps, cu S.'),
    e('Prietenul din fața ta trebuie s-o ia spre fereastra din stânga ta. Ce îi spui?', null, 'Turn right.', ['Turn left.', 'Go back.'], 'Față în față, părțile se inversează: stânga ta este dreapta lui.'),
  ];
}
