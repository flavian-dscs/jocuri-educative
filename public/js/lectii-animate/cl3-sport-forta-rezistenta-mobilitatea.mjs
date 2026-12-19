// Educație fizică, clasa a III-a: Forța (cu greutatea propriului corp, întâi corect, apoi mai mult), rezistența
// (ritmul în care încă poți vorbi, creștere treptată) și mobilitatea (întinderi lente, fără durere). Profesor: Iepu.
import { FINAL, rand, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-forta-rezistenta-mobilitatea', titlu: 'Forța, rezistența și mobilitatea', icon: '💪', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-forta-rezistenta-mobilitatea'] };
export const CAPITOLE = ['Pornim', 'Forța', 'Rezistența', 'Mobilitatea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const TREI = randCuv([['t1', 'forța'], ['t2', 'rezistența'], ['t3', 'mobilitatea']], 70, { m: 28, bg: '#fde68a' });
const FORTA = rand([['f1', '🦵', 'genuflexiuni'], ['f2', '🙌', 'flotări la perete'], ['f3', '🧘', 'abdomene'], ['f4', '✈️', 'avionul']], 210, { m: 66 });
const REZ = rand([['r1', '🏃', 'alergare ușoară'], ['r2', '🚲', 'bicicletă'], ['r3', '🏊', 'înot'], ['r4', '🪢', 'coarda, afară']], 210, { m: 66 });
const MOB = [et('m1', 'după încălzire', 312, 160, '#bbf7d0'), et('m2', 'lent, până la o întindere plăcută', 312, 230, '#bbf7d0'), et('m3', 'ținem 10 secunde, respirăm', 312, 300, '#bbf7d0')];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un corp sănătos e puternic, rezistent și mlădios. Azi aflăm ce înseamnă forța, rezistența și mobilitatea și cum le antrenăm în siguranță.', s: { obiecte: TREI } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Forța este puterea mușchilor: să împingi, să tragi, să ridici, să sari. La vârsta ta o antrenăm doar cu greutatea propriului corp.', s: { obiecte: cu(TREI, 't1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Exerciții de forță: genuflexiuni pentru picioare, flotări la perete sau cu genunchii pe saltea pentru brațe, abdomene pentru burtă și avionul pentru spate.', s: { obiecte: [...cu(TREI, 't1', { lumina: true }), ...FORTA] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să ridic ganterele grele din casă?' },
  { c: 'B', poza: 'arata', t: 'Nu. Greutățile mari pot răni oasele și încheieturile, care încă cresc. Corpul tău este cea mai bună sală de forță!' },
  { c: 'B', poza: 'arata', t: 'La forță, întâi facem mișcarea corect, apoi creștem numărul de repetări. Mai bine cinci flotări corecte decât cincisprezece strâmbe. Între seturi facem o pauză scurtă.', s: { obiecte: [et('c1', '5 corecte', 200, 180, '#bbf7d0', 30), et('c2', '15 strâmbe', 424, 180, '#fecdd3', 30), { k: 'x', w: '✔', m: 40, x: 200, y: 260 }, { k: 'y', w: '✘', m: 40, x: 424, y: 260 }] } },
  { c: 'B', q: { text: 'Cu ce antrenăm forța la vârsta ta?', var: ['greutatea corpului', 'gantere grele', 'cu nimic'], corect: 'greutatea corpului', bine: 'Corect! Genuflexiunile, flotările și abdomenele folosesc greutatea corpului.', rau: 'La vârsta ta, forța se antrenează cu greutatea propriului corp, nu cu gantere grele.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Rezistența înseamnă să poți face un efort mult timp, fără să obosești repede. O antrenăm cu alergare ușoară, mers pe bicicletă, înot sau sărituri la coardă afară.', s: { obiecte: [...cu(TREI, 't2', { lumina: true }), ...REZ] } },
  { c: 'B', poza: 'arata', t: 'Secretul este ritmul potrivit. Un test simplu: dacă în timp ce alergi poți spune o propoziție scurtă, ritmul e bun. Dacă gâfâi și nu poți vorbi deloc, încetinește.', s: { obiecte: [{ k: 'vorba', e: '🗣️', m: 90, x: 200, y: 170, l: 'pot vorbi: ritm bun' }, { k: 'gafai', e: '😮‍💨', m: 90, x: 424, y: 170, l: 'nu pot vorbi: încetinesc' }] } },
  { c: 'B', q: { text: 'Alergi și nu mai poți spune nicio vorbă. Ce faci?', var: ['încetinesc', 'accelerez', 'mă opresc brusc'], corect: 'încetinesc', bine: 'Bravo! Un ritm mai lent te ajută să alergi mai mult timp.', rau: 'Dacă nu mai poți vorbi, ritmul e prea mare. Încetinești, dar nu te oprești brusc.' } },
  { c: 'B', poza: 'arata', t: 'Rezistența crește încet: adăugăm câte puțin, de la o săptămână la alta. Azi alergi ușor trei minute, iar peste câteva săptămâni poți alerga cinci.', s: { obiecte: [et('s1', 'săptămâna 1: 3 minute', 312, 120, '#bfdbfe', 24), et('s2', 'săptămâna 3: 4 minute', 312, 200, '#bfdbfe', 24), et('s3', 'săptămâna 5: 5 minute', 312, 280, '#bbf7d0', 24)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Mobilitatea arată cât de mult se pot mișca încheieturile, ajutate de mușchi elastici. Un corp mobil se apleacă, se întinde și se răsucește ușor.', s: { obiecte: [...cu(TREI, 't3', { lumina: true }), { k: 'pisica', e: '🐈', m: 100, x: 312, y: 220, l: 'mlădios ca o pisică' }] } },
  { c: 'B', poza: 'arata', t: 'O antrenăm prin întinderi lente, după ce corpul e încălzit. Ajungem până unde simțim o întindere plăcută, ținem cât numărăm până la zece și respirăm liniștit.', s: { obiecte: MOB } },
  { c: 'C', poza: 'gandeste', t: 'Dacă trag mai tare, ajung mai departe?' },
  { c: 'B', poza: 'arata', t: 'Nu! Fără smucituri și fără durere. Mușchiul se lungește doar când e relaxat. Dacă doare, ai mers prea departe și te întorci puțin.' },
  { c: 'B', q: { text: 'Cum facem întinderile?', var: ['lent, fără durere', 'cu smucituri', 'foarte repede'], corect: 'lent, fără durere', bine: 'Corect! Lent, cu respirație liniștită, până la o întindere plăcută.', rau: 'Întinderile se fac lent, fără smucituri și fără durere.' }, s: { obiecte: MOB } },
  { c: 'B', poza: 'bucuros', t: 'O săptămână sportivă bună le are pe toate trei: exerciții de forță, mișcare lungă și ușoară și întinderi la final. Și, desigur, odihnă între antrenamente.', s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Alergarea ușoară, timp de zece minute, antrenează mai ales...', var: ['rezistența', 'forța', 'mobilitatea'], corect: 'rezistența', bine: 'Bravo! Un efort ușor și lung antrenează rezistența.', rau: 'Un efort ușor, care durează mult, antrenează rezistența.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: forța o antrenăm cu greutatea corpului, rezistența în ritmul în care putem vorbi, iar mobilitatea cu întinderi lente.', s: { obiecte: [], card: { titlu: '⭐ Forța, rezistența, mobilitatea', randuri: ['Forța: genuflexiuni, flotări, abdomene, cu greutatea corpului', 'Întâi corect, apoi mai multe repetări', 'Rezistența: efort lung, în ritmul în care pot vorbi', 'Mobilitatea: întinderi lente, după încălzire, fără durere'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Forța e puterea mușchilor și o antrenăm cu greutatea corpului. Rezistența înseamnă efort lung, într-un ritm în care putem vorbi. Mobilitatea se antrenează cu întinderi lente, fără durere.' });
  return [
    e('🦵 Genuflexiunile antrenează mai ales...', 'Genuflexiunile antrenează mai ales ce?', 'forța picioarelor', ['mobilitatea gâtului', 'viteza de reacție']),
    e('Cum crește rezistența?', null, 'treptat', ['într-o singură zi', 'fără efort']),
    e('Întinderile le facem...', null, 'după încălzire', ['cu mușchii reci', 'cu smucituri']),
    e('Ce e mai bine?', null, 'puține și corecte', ['multe și strâmbe', 'deloc']),
    e('O întindere o ținem cât numărăm până la...', null, 'zece', ['o sută', 'unu']),
    e('Poți spune o propoziție în timp ce alergi. Ritmul este...', null, 'potrivit', ['prea mare', 'periculos']),
  ];
}
