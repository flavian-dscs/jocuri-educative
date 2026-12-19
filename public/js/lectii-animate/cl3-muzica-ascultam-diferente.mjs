// Muzică și mișcare, clasa a III-a: Ascultăm muzică cu o fișă de ascultare: tempo (lent, moderat, rapid; accelerează,
// rărește), nuanțe și schimbarea lor (crescendo, decrescendo), familiile de instrumente (coarde, suflat, percuție, clape)
// și instrumentele populare (nai, fluier, cobză, țambal). Piese din domeniul public: Zborul cărăbușului (Rimski-Korsakov),
// În grota regelui munților (Grieg), Lebăda (Saint-Saëns), Ciocârlia (populară). Profesor: Noti.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-ascultam-diferente', titlu: 'Ascultăm ca un detectiv: tempo, nuanțe, instrumente', icon: '🔎', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['3-muzica-ascultam-diferente'] };
export const CAPITOLE = ['Pornim', 'Lent sau rapid', 'Tare sau încet', 'Cine cântă', 'Regula'];

// Fișa de ascultare: trei rânduri (tempo, nuanța, instrumentul).
const fisa = (tempo = '?', nuanta = '?', instr = '?', titlu) => [
  ...(titlu ? [{ k: 'ft', w: titlu, m: 30, c: '#fde68a', x: 312, y: 60 }] : []),
  ...[['f1', '⏱️ Tempo', tempo], ['f2', '🔊 Nuanța', nuanta], ['f3', '🎻 Instrumentul', instr]].flatMap(([k, a, b], i) => [
    { k: `${k}a`, w: a, box: true, bg: '#bfdbfe', m: 24, x: 190, y: 140 + i * 80 },
    { k: `${k}b`, w: b, box: true, bg: b === '?' ? '#fffbea' : '#bbf7d0', m: 24, x: 450, y: 140 + i * 80 },
  ]),
];
const FAMILII = [['cor', 'Coarde', 'vioară, chitară, violoncel', '#fde68a'], ['suf', 'Suflat', 'flaut, trompetă, nai', '#bfdbfe'], ['per', 'Percuție', 'tobă, xilofon', '#fecaca'], ['cla', 'Clape', 'pian', '#bbf7d0']];
const familii = () => FAMILII.flatMap(([k, a, b, bg], i) => [{ k: `${k}a`, w: a, box: true, bg, m: 24, x: 130, y: 70 + i * 85 }, { k: `${k}b`, w: b, m: 24, c: '#fff', x: 400, y: 70 + i * 85 }]);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi ascultăm muzica precum un detectiv: cu trei întrebări și o fișă de ascultare.', s: { obiecte: [{ k: 'lupa', e: '🔎', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce întrebări pune un detectiv al muzicii?' },
  { c: 'B', poza: 'arata', t: 'Iată-le: cât de repede merge muzica? Cât de tare sună? Ce instrument cântă? Le scriem într-un tabel, iar la fiecare ascultare îl completăm.', s: { obiecte: fisa() } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Viteza muzicii se numește tempo. Poate fi lent, ca pașii unui melc, moderat, ca mersul nostru obișnuit, sau rapid, ca fuga la joacă.', s: { obiecte: rand([['lent', '🐌', 'lent'], ['mod', '🚶', 'moderat'], ['rap', '🏃', 'rapid']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Uneori tempoul se schimbă chiar în timpul piesei. Dacă muzica se grăbește treptat, spunem că accelerează. Dacă încetinește treptat, spunem că rărește.', s: { obiecte: [{ k: 'a1', w: 'accelerează: tot mai repede', box: true, bg: '#fecaca', m: 26, x: 312, y: 130 }, { k: 'a2', w: 'rărește: tot mai rar', box: true, bg: '#bfdbfe', m: 26, x: 312, y: 230 }] } },
  { c: 'B', q: { text: 'Piesa Zborul cărăbușului, de compozitorul Rimski-Korsakov, imită zborul unei insecte grăbite. Ce tempo crezi că are?', var: ['rapid', 'lent', 'moderat'], corect: 'rapid', bine: 'Corect! Sunetele zboară foarte repede, unul după altul.', rau: 'O insectă grăbită zboară repede, iar muzica o imită cu un tempo rapid.' }, s: { obiecte: [{ k: 'gand', e: '🐝', m: 110, x: 312, y: 170 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Știi nuanțele piano, mezzoforte și forte. Azi ascultăm cum se schimbă ele. Când muzica devine tot mai tare, avem un crescendo. Când devine tot mai încetă, avem un decrescendo.', s: { obiecte: [{ k: 'cr', w: 'crescendo: tot mai tare 📈', box: true, bg: '#fecaca', m: 26, x: 312, y: 130 }, { k: 'de', w: 'decrescendo: tot mai încet 📉', box: true, bg: '#bfdbfe', m: 26, x: 312, y: 230 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ca o furtună care se apropie, tot mai tare, apoi pleacă, tot mai încet?' },
  { c: 'B', poza: 'bucuros', t: 'Exact așa! În piesa În grota regelui munților, de compozitorul Edvard Grieg, muzica pornește încet și rar, apoi crește și se grăbește până la final. Are crescendo și accelerează în același timp.', s: { obiecte: [{ k: 'munte', e: '⛰️', m: 120, x: 312, y: 170 }] } },
  { c: 'B', q: { text: 'Muzica pornește încet și devine tot mai tare. Cum se numește asta?', var: ['crescendo', 'decrescendo', 'tempo'], corect: 'crescendo', bine: 'Corect! Crescendo înseamnă că muzica devine treptat tot mai tare.', rau: 'Când muzica devine treptat tot mai tare, avem un crescendo.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Instrumentele se împart în familii. Cu coarde: vioara, chitara, violoncelul. De suflat: flautul, trompeta, naiul. De percuție: toba, xilofonul. Și cu clape: pianul.', s: { obiecte: familii() } },
  { c: 'B', poza: 'arata', t: 'Ca să recunoști instrumentul, ascultă cum începe și cât ține sunetul. Toba lovește scurt. Vioara cântă lin și poate ține sunetul mult. Naiul sună ca un vânt care cântă, cu un fâșâit ușor.' },
  { c: 'B', q: { text: 'În piesa Lebăda, de Camille Saint-Saëns, melodia o cântă un instrument mare, cu coarde și arcuș, ținut între genunchi. Care este?', var: ['violoncelul', 'trompeta', 'toba'], corect: 'violoncelul', bine: 'Bravo! Violoncelul cântă lin și adânc, ca o lebădă care plutește.', rau: 'Instrumentul mare, cu coarde și arcuș, ținut între genunchi, este violoncelul.' }, s: { obiecte: [{ k: 'lebada', e: '🦢', m: 110, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Și instrumentele populare românești au familiile lor. Naiul și fluierul sunt de suflat. Cobza și vioara au coarde. Țambalul are coarde lovite cu două ciocănele. Piesa populară Ciocârlia se cântă adesea la nai sau la vioară.', s: { obiecte: rand([['nai', '🎵', 'nai, fluier'], ['cobza', '🪕', 'cobză'], ['tamb', '🎶', 'țambal']], 170, { m: 80 }) } },
  { c: 'B', q: { text: 'Țambalul are coarde. Cu ce le lovește cântărețul?', var: ['cu ciocănele', 'cu arcușul', 'cu buzele'], corect: 'cu ciocănele', bine: 'Corect! Coardele țambalului sunt lovite cu două ciocănele.', rau: 'La țambal, coardele sunt lovite cu două ciocănele.' } },
  { c: 'B', poza: 'arata', t: 'Acum completăm fișa pentru Lebăda: tempo lent, nuanță piano, iar melodia o cântă violoncelul, însoțit de pian.', s: { obiecte: fisa('lent', 'piano', 'violoncel și pian', 'Lebăda') } },
  { c: 'C', poza: 'bucuros', t: 'Lent, piano, violoncel! Am completat fișa ca un detectiv.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ascultăm tempoul, nuanța și instrumentul, iar observațiile le scriem în fișă.', s: { obiecte: [], card: { titlu: '⭐ Ascultăm cu atenție', randuri: ['Tempo: lent, moderat sau rapid', 'Nuanța: piano, mezzoforte, forte', 'Crescendo: tot mai tare. Decrescendo: tot mai încet', 'Familii: coarde, suflat, percuție, clape'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Tempoul e viteza muzicii. Crescendo: tot mai tare, decrescendo: tot mai încet. Instrumentele au familii: coarde, suflat, percuție, clape.' });
  return [
    e('Viteza muzicii se numește...', null, 'tempo', ['nuanță', 'refren']),
    e('Muzica devine tot mai încetă. Asta se numește...', null, 'decrescendo', ['crescendo', 'ostinato']),
    e('Naiul este un instrument...', null, 'de suflat', ['cu coarde', 'de percuție']),
    e('Vioara și violoncelul sunt instrumente...', null, 'cu coarde', ['de suflat', 'cu clape']),
    e('Un tempo ca pașii melcului este...', null, 'lent', ['rapid', 'moderat']),
    e('Muzica se grăbește treptat. Spunem că...', null, 'accelerează', ['rărește', 'tace']),
  ];
}
