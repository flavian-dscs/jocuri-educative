// Opțional „Educație audiovizuală”, clasa a III-a: Imaginea în mișcare: jucării și dispozitive optice (taumatropul,
// cartea animată, zootropul, lanterna magică), instrumente de redare și de înregistrare; camera de filmat:
// istoric, funcție, caracteristici. Profesor: Scutu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-audiovizual-imaginea-in-miscare', titlu: 'Imaginea care se mișcă: de la jucării optice la camera de filmat', icon: '🎞️', clasa: 3, materie: 'educatie-audiovizuala', mascota: 'scutu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-audiovizuala-imaginea-in-miscare'] };
export const CAPITOLE = ['Pornim', 'Iluzia mișcării', 'Jucării optice', 'Camera de filmat', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const CADRE = rand([['c1', '🧍', 'imaginea 1'], ['c2', '🚶', 'imaginea 2'], ['c3', '🏃', 'imaginea 3']], 150, { m: 100 });
const TAUMATROP = [
  { k: 'pasare', e: '🐦', l: 'o față', x: 150, y: 150, m: 100 },
  { k: 'rot', e: '🔄', l: 'răsucim', x: 312, y: 150, m: 70 },
  { k: 'colivie', w: '┃ ┃ ┃ ┃', box: true, bg: '#fde68a', l: 'cealaltă față', x: 474, y: 150, m: 50 },
];
const PARTI = coloanaCuv([['ob', '🔍 obiectivul: aici intră lumina'], ['viz', '👁️ vizorul sau ecranul'], ['mem', '💾 memoria: păstrează imaginile'], ['rec', '🔴 butonul de înregistrare']], 70, { m: 24, bg: '#bfdbfe' }, 72);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Scutu. Te-ai întrebat vreodată cum se mișcă personajele dintr-un desen animat? Azi aflăm secretul.', s: { obiecte: [{ k: 'clapa', e: '🎬', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cred că cineva le desenează mișcându-se. Dar cum se poate?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată secretul: un film este făcut din foarte multe imagini statice, puse una după alta. Fiecare este puțin diferită de cea dinainte.', s: { obiecte: CADRE } },
  { c: 'B', poza: 'arata', t: 'Când imaginile trec foarte repede prin fața ochilor, creierul le leagă între ele. Și atunci vedem mișcare, deși fiecare imagine stă pe loc.', s: { obiecte: cu(CADRE, ['c1', 'c2', 'c3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La cinema, trec cam douăzeci și patru de imagini în fiecare secundă. Atât de repede, încât nu le mai vedem una câte una.', s: { obiecte: [et('sec', '24 de imagini într-o secundă', 312, 110, '#fde68a', 30), { k: 'film', e: '🎞️', x: 312, y: 250, m: 100 }] } },
  { c: 'B', q: { text: 'Din ce este făcut un film?', var: ['din multe imagini puse una după alta', 'dintr-o singură pictură', 'doar din sunete'], corect: 'din multe imagini puse una după alta', bine: 'Corect! Imaginile trec repede, iar noi vedem mișcare.', rau: 'Un film are foarte multe imagini statice. Trecute repede, ele par să se miște.' }, s: { obiecte: CADRE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Înainte de cinema, oamenii au inventat jucării optice, care păcălesc ochiul. Prima este taumatropul: un disc care are pe o față o pasăre, iar pe cealaltă o colivie.', s: { obiecte: TAUMATROP } },
  { c: 'B', poza: 'arata', t: 'Răsucești repede discul cu ajutorul a două sfori. Și ce vezi? Pasărea pare să stea în colivie! Ochiul unește cele două imagini.', s: { obiecte: cu(TAUMATROP, 'rot', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce vezi când răsucești repede taumatropul cu pasărea și colivia?', var: ['pasărea în colivie', 'două păsări', 'un disc alb'], corect: 'pasărea în colivie', bine: 'Bravo! Ochiul unește cele două desene într-o singură imagine.', rau: 'Când discul se învârte repede, ochiul unește desenele: vedem pasărea în colivie.' }, s: { obiecte: TAUMATROP } },
  { c: 'B', poza: 'arata', t: 'Apoi, cartea animată. Pe colțul fiecărei pagini este un desen puțin schimbat. Când răsfoiești repede, desenul prinde viață.', s: { obiecte: rand([['p1', '⚽', 'jos'], ['p2', '⚽', 'mai sus'], ['p3', '⚽', 'și mai sus']], 150, { m: 70 }) } },
  { c: 'B', poza: 'arata', t: 'Zootropul este un cilindru cu fante. Înăuntru se pune o bandă cu desene. Când îl învârți și privești prin fante, desenele par să se miște.', s: { obiecte: [{ k: 'zoo', w: '▮ ▯ ▮ ▯ ▮ ▯ ▮', box: true, bg: '#fde68a', l: 'zootropul', x: 312, y: 130, m: 50 }, { k: 'cal', e: '🐎', x: 312, y: 260, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Ca să arate imagini multor oameni deodată, s-a folosit lanterna magică. Ea arunca pe perete, mărite, imagini pictate pe sticlă. Azi avem proiectorul, televizorul, calculatorul și telefonul.', s: { obiecte: rand([['pr', '📽️', 'proiector'], ['tv', '📺', 'televizor'], ['pc', '💻', 'calculator'], ['tel', '📱', 'telefon']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Hai să facem și noi o carte animată! Iei un carnețel mic. Pe fiecare pagină desenezi o minge, puțin mai sus decât pe pagina dinainte. Apoi răsfoiești repede, cu degetul mare.', s: { obiecte: [{ k: 'carnet', e: '📒', x: 200, y: 150, m: 110 }, et('pas', '⚽ puțin mai sus pe fiecare pagină', 430, 150, '#bbf7d0', 22)] } },
  { c: 'C', poza: 'bucuros', t: 'Mingea mea o să sară! Poate fac și o pisică ce aleargă.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Apoi a venit camera de filmat. Ea prinde foarte multe imagini în fiecare secundă, una după alta. Așa înregistrează imaginea în mișcare.', s: { obiecte: [{ k: 'cam', e: '🎥', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Aparatul de fotografiat înregistrează imagini statice. Camera de filmat înregistrează imagini în mișcare. Telefonul de azi le poate face pe amândouă.', s: { obiecte: rand([['ap', '📷', 'imagini statice'], ['cf', '🎥', 'imagini în mișcare'], ['tl', '📱', 'amândouă']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cu ce înregistrăm imagini în mișcare?', var: ['cu camera de filmat', 'cu pensula', 'cu taumatropul'], corect: 'cu camera de filmat', bine: 'Corect! Camera de filmat prinde multe imagini în fiecare secundă.', rau: 'Pensula pictează, iar taumatropul doar păcălește ochiul. Imaginile în mișcare le înregistrează camera de filmat.' } },
  { c: 'B', poza: 'arata', t: 'Acum mai bine de o sută de ani, frații Lumière, din Franța, au arătat publicului primele filme, cu un aparat numit cinematograf. Primele camere aveau o manivelă, pe care operatorul o învârtea cu mâna.', s: { obiecte: [{ k: 'veche', e: '📽️', x: 312, y: 140, m: 130 }, et('man', 'manivela se învârtea cu mâna', 312, 290, '#fde68a', 22)] } },
  { c: 'B', poza: 'arata', t: 'Imaginile se înregistrau pe o bandă numită peliculă. Mai târziu au apărut camerele cu casete, iar azi camerele sunt digitale și păstrează filmul pe un card de memorie.', s: { obiecte: rand([['pel', '🎞️', 'pelicula'], ['cas', '📼', 'caseta'], ['card', '💾', 'cardul de memorie']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Orice cameră are câteva părți importante: obiectivul, prin care intră lumina, vizorul sau ecranul, prin care privește operatorul, memoria și butonul de înregistrare.', s: { obiecte: PARTI } },
  { c: 'B', q: { text: 'Prin ce parte a camerei intră lumina?', var: ['prin obiectiv', 'prin buton', 'prin card'], corect: 'prin obiectiv', bine: 'Perfect! Lumina intră prin obiectiv, ca printr-un ochi.', rau: 'Obiectivul este ochiul camerei. Prin el intră lumina.' }, s: { obiecte: PARTI } },
  { c: 'C', poza: 'gandeste', t: 'Deci când filmez cu telefonul, el face multe imagini foarte repede?' },
  { c: 'B', poza: 'arata', t: 'Exact! Iar când apeși pe redare, ți le arată la fel de repede. Ochiul tău le vede ca pe o mișcare.', s: { obiecte: CADRE } },
  { c: 'B', q: { text: 'Cum se numea banda pe care se înregistrau filmele demult?', var: ['pelicula', 'ilustrația', 'manivela'], corect: 'pelicula', bine: 'Bravo! Pelicula era banda pe care camera înregistra imaginile.', rau: 'Manivela se învârtea, ilustrația e o imagine din carte. Banda era pelicula.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum se naște imaginea în mișcare.', s: { obiecte: [], card: { titlu: '⭐ Imaginea în mișcare', randuri: ['🎞️ Un film: multe imagini statice, una după alta', '👁️ Trecute repede, ochiul vede mișcare', '🔄 Jucării optice: taumatropul, cartea animată, zootropul', '🎥 Camera de filmat înregistrează imagini în mișcare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Un film are multe imagini statice. Trecute repede, ochiul le vede ca pe o mișcare.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Un film este format din...', 'multe imagini statice', ['un singur desen', 'doar sunete']),
    e('Taumatropul are pe cele două fețe...', 'două desene diferite', ['același cântec', 'o oglindă'], 'Taumatropul unește două desene când îl răsucim repede.'),
    e('Ce jucărie optică are fante și se învârte?', 'zootropul', ['taumatropul', 'pensula'], 'Zootropul este un cilindru cu fante.'),
    e('Cartea animată funcționează când...', 'o răsfoiești repede', ['o citești rar', 'o închizi']),
    e('Ce înregistrează aparatul de fotografiat?', 'imagini statice', ['doar sunete', 'mirosuri'], 'Aparatul foto prinde imagini statice. Camera de filmat, imagini în mișcare.'),
    e('Banda pe care se înregistrau filmele demult se numea...', 'peliculă', ['ilustrație', 'manivelă'], 'Pelicula era banda pe care se înregistrau imaginile.'),
    e('Ce aparat arată filmul pe ecranul mare de la cinema?', 'proiectorul', ['microfonul', 'creionul'], 'Proiectorul redă imaginile pe ecranul mare.'),
    e('Lumina intră în cameră prin...', 'obiectiv', ['manivelă', 'difuzor'], 'Obiectivul este ochiul camerei.'),
    e('Cine leagă între ele imaginile care trec repede?', 'ochiul și creierul nostru', ['camera singură', 'televizorul']),
  ];
}
