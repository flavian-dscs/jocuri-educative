// Educație fizică, clasa a III-a (varianta Completă): forța (definiție, grupele de mușchi și exercițiul fiecăreia,
// genuflexiunea corectă, repetări și serii), rezistența (efort lung și moderat, inima și pulsul măsurat la încheietură,
// proba vorbirii, alternanța alergare–mers), mobilitatea (încheieturile sau articulațiile, întinderi lente: fluturele,
// pisica); exersăm flotarea la perete; capcane (greutăți mari, respirația ținută, pornirea prea tare, arcuirile,
// durerea, comparațiile); aplicăm: antrenamentul în circuit și ce facem acasă, cu acordul părinților. Profesor: Iepu.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-forta-rezistenta-mobilitatea-complet', baza: 'cl3-sport-forta-rezistenta-mobilitatea', titlu: 'Forța, rezistența și mobilitatea', icon: '💪', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-forta-rezistenta-mobilitatea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const TREI = randCuv([['t1', 'forța'], ['t2', 'rezistența'], ['t3', 'mobilitatea']], 70, { m: 28, bg: '#fde68a' });
const ZILNIC = rand([['z1', '🎒', 'urc scările cu ghiozdanul'], ['z2', '🛝', 'mă joc mult în parc'], ['z3', '👟', 'îmi leg șireturile']], 220, { m: 70 });
const FORTA = [
  et('fd', 'Forța: mușchii împing, trag, ridică', 312, 60, '#ffffff', 22),
  { k: 'corp', e: '🧍', l: 'greutatea propriului corp', m: 100, x: 312, y: 210 },
];
const GRUPE = coloanaCuv([
  ['g1', 'picioarele: genuflexiuni'],
  ['g2', 'brațele și pieptul: flotări la perete'],
  ['g3', 'burta: abdomene pe saltea'],
  ['g4', 'spatele: avionul pe saltea'],
], 80, { m: 22, bg: '#bfdbfe' }, 78);
const GENU = [
  { k: 'genu', e: '🦵', m: 90, x: 95, y: 200 },
  ...coloanaCuv([
    ['n1', 'tălpile la lățimea umerilor'],
    ['n2', 'coborâm ca pe un scaun'],
    ['n3', 'spatele drept'],
    ['n4', 'genunchii spre vârfuri'],
    ['n5', 'urcăm expirând'],
  ], 80, { m: 20, bg: '#bbf7d0' }, 62, 380),
];
const REZ = [
  ...rand([['r1', '🏃', 'alergare ușoară'], ['r2', '🚲', 'bicicletă'], ['r3', '🏊', 'înot, cu un adult'], ['r4', '⚽', 'jocuri lungi']], 150, { m: 66 }),
  et('rd', 'Rezistența: efort lung, fără să obosim repede', 312, 300, '#fde68a', 21),
];
const PULS = [
  { k: 'inima', e: '❤️', l: 'inima pompează sânge', m: 80, x: 200, y: 90 },
  { k: 'mana', e: '✋', l: 'pulsul, la încheietură', m: 80, x: 424, y: 90 },
];
const ALT = [
  { k: 'vorba', e: '🗣️', l: 'pot vorbi: ritm bun', m: 80, x: 170, y: 100 },
  { k: 'gafai', e: '😮‍💨', l: 'nu pot vorbi: încetinesc', m: 80, x: 454, y: 100 },
  et('alt1', '1 minut alergare ușoară, apoi 1 minut mers', 312, 250, '#bfdbfe', 21),
  et('alt2', 'de 5 ori: 10 minute', 312, 320, '#bbf7d0', 22),
];
const ARTIC = [
  et('md', 'Mobilitatea: mișcări ample în încheieturi', 312, 50, '#ffffff', 22),
  ...randCuv([['j1', 'umărul'], ['j2', 'cotul'], ['j3', 'coloana']], 145, { m: 22, bg: '#bfdbfe' }),
  ...randCuv([['j4', 'șoldul'], ['j5', 'genunchiul'], ['j6', 'glezna']], 220, { m: 22, bg: '#bfdbfe' }),
  et('art', 'încheieturile se numesc și articulații', 312, 320, '#fde68a', 22),
];
const MOB = coloanaCuv([
  ['m1', 'după încălzire sau la finalul orei'],
  ['m2', 'lent, până la o întindere plăcută'],
  ['m3', 'ținem până la 10, respirăm liniștit'],
  ['m4', 'fluturele, pisica, aplecarea din șezând'],
], 80, { m: 21, bg: '#bbf7d0' }, 78);
const FLOT = [
  { k: 'perete', e: '🧱', m: 100, x: 85, y: 200 },
  ...coloanaCuv([
    ['fl1', 'la un pas mare de perete'],
    ['fl2', 'palmele la înălțimea umerilor'],
    ['fl3', 'corpul drept ca o scândură'],
    ['fl4', 'coborâm inspirând, împingem expirând'],
  ], 80, { m: 20, bg: '#bfdbfe' }, 78, 370),
];
const FLUTURE = [
  { k: 'flut', e: '🦋', l: 'fluturele', m: 90, x: 312, y: 90 },
  ...coloanaCuv([['u1', 'șezând, tălpile lipite'], ['u2', 'genunchii coboară încet, singuri'], ['u3', 'ținem până la 10, respirăm']], 210, { m: 21, bg: '#bbf7d0' }, 62),
];
const CAPCANE = coloanaCuv([
  ['c1', 'greutăți mari, gantere'],
  ['c2', 'ne ținem respirația'],
  ['c3', 'pornim alergarea prea tare'],
  ['c4', 'întinderi cu arcuiri, cu mușchii reci'],
  ['c5', 'continuăm deși doare'],
], 60, { m: 21, bg: '#fecdd3' }, 70);
const JURNAL = [
  et('pg0', 'Jurnalul meu de forță', 312, 60, '#ffffff', 22),
  et('pg1', 'azi: 5 flotări corecte la perete', 312, 150, '#bfdbfe', 22),
  et('pg2', 'peste o lună: 8 flotări corecte', 312, 230, '#bbf7d0', 22),
  et('pg3', 'Mă compar cu mine, nu cu alții.', 312, 320, '#fef9c3', 22),
];
const CIRCUIT = [
  et('ci0', 'Circuit: 30 de secunde lucru, 30 de secunde pauză', 312, 45, '#ffffff', 20),
  et('st1', '1. genuflexiuni: forța', 170, 140, '#bfdbfe', 18),
  et('st2', '2. flotări la perete: forța', 454, 140, '#bfdbfe', 18),
  et('st3', '3. pași pe loc: rezistența', 454, 250, '#fde68a', 18),
  et('st4', '4. fluturele: mobilitatea', 170, 250, '#bbf7d0', 18),
  { k: 'sageti', e: '🔁', m: 60, x: 312, y: 195 },
  et('ci5', 'apă și odihnă după circuit', 312, 345, '#fef9c3', 21),
];
const ACASA = coloanaCuv([
  ['h1', 'genuflexiuni'],
  ['h2', 'flotări la perete'],
  ['h3', 'echilibru lângă un perete'],
  ['h4', 'întinderi lente'],
  ['h5', 'joacă afară, cu acordul părinților'],
], 60, { m: 22, bg: '#bbf7d0' }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja că forța, rezistența și mobilitatea fac corpul puternic, rezistent și mlădios. Azi aflăm ce mușchi lucrează la fiecare exercițiu, ce sunt repetările și seriile și cum facem un antrenament în circuit.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'La ce îmi folosesc toate trei, în afară de ora de sport?' },
  { c: 'B', poza: 'arata', t: 'Forța te ajută să urci scările cu ghiozdanul. Rezistența te ajută să te joci mult în parc fără să obosești repede. Iar mobilitatea te ajută să te apleci ușor, ca să-ți legi șireturile.', s: { obiecte: [...TREI, ...ZILNIC] } },
  { c: 'B', q: { text: 'Te joci mult în parc și nu obosești repede. Ce calitate te ajută?', var: ['rezistența', 'forța', 'mobilitatea'], corect: 'rezistența', bine: 'Corect! Rezistența te ține în joc mult timp.', rau: 'Un efort lung, fără să obosești repede, cere rezistență.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Forța este capacitatea mușchilor de a învinge o greutate sau o împotrivire. Mușchii împing, trag sau ridică. La vârsta ta, greutatea pe care o ridicăm este propriul corp.', s: { obiecte: FORTA } },
  { c: 'B', poza: 'arata', t: 'Fiecare grupă de mușchi are exercițiul ei. Genuflexiunile lucrează picioarele, flotările la perete brațele și pieptul. Abdomenele lucrează burta, iar avionul spatele, amândouă pe saltea, la oră.', s: { obiecte: GRUPE } },
  { c: 'B', poza: 'arata', t: 'Genuflexiunea corectă: tălpile la lățimea umerilor, lipite de podea. Coborâm ca și cum ne-am așeza pe un scaun, cu spatele drept, iar genunchii merg în direcția vârfurilor. Urcăm expirând.', s: { obiecte: GENU } },
  { c: 'B', q: { text: 'La genuflexiune, încotro merg genunchii?', var: ['spre vârfuri', 'spre interior', 'unul spre altul'], corect: 'spre vârfuri', bine: 'Bravo! Așa genunchiul lucrează drept și nu se forțează.', rau: 'Genunchii nu se strâng spre interior. Ei merg în direcția vârfurilor.' } },
  { c: 'B', poza: 'arata', t: 'O repetare înseamnă o executare a exercițiului. O serie este un grup de repetări făcute fără pauză. Trei serii de câte opt genuflexiuni înseamnă douăzeci și patru, cu o pauză scurtă între serii.', s: { obiecte: [{ k: 'genu', e: '🦵', m: 80, x: 312, y: 80 }], creta: ['1 repetare = o genuflexiune', '1 serie = 8 repetări, fără pauză', '3 serii × 8 = 24 de repetări'], cretaY: 160 } },
  { c: 'B', poza: 'arata', t: 'Rezistența este capacitatea de a face un efort timp îndelungat, fără să obosești repede. O antrenăm cu efort moderat și lung: alergare ușoară, bicicletă, înot cu un adult sau jocuri lungi.', s: { obiecte: REZ, creta: [] } },
  { c: 'B', poza: 'arata', t: 'La efort, inima bate mai repede, ca să ducă mai mult sânge mușchilor. Bătăile ei se simt la încheietura mâinii, cu două degete, nu cu degetul mare. Acestea se numesc puls.', s: { obiecte: [...PULS, et('pd', 'cu două degete, nu cu degetul mare', 312, 260, '#fef9c3', 22)] } },
  { c: 'B', poza: 'arata', t: 'Numărăm bătăile timp de cincisprezece secunde și înmulțim cu patru, pentru că un minut are patru bucăți de cincisprezece secunde. Așa aflăm pulsul pe un minut.', s: { obiecte: PULS, creta: ['în 15 secunde: 25 de bătăi', '25 × 4 = 100 de bătăi pe minut'], cretaY: 210 } },
  { c: 'B', q: { text: 'În 15 secunde ai numărat 30 de bătăi. Câte bătăi sunt într-un minut?', rostit: 'În cincisprezece secunde ai numărat treizeci de bătăi. Câte bătăi sunt într-un minut?', var: [120, 45, 34], corect: 120, bine: 'Corect! Treizeci ori patru fac o sută douăzeci de bătăi pe minut.', rau: 'Înmulțim cu patru: treizeci ori patru fac o sută douăzeci.' } },
  { c: 'B', poza: 'arata', t: 'La rezistență alegem ritmul în care încă putem vorbi. Începem cu alternanța: un minut de alergare ușoară și un minut de mers, de cinci ori. Treptat, alergarea crește, iar mersul scade.', s: { obiecte: ALT, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mobilitatea este capacitatea încheieturilor de a face mișcări cât mai ample, ajutate de mușchi elastici. Încheieturile se mai numesc articulații: umărul, cotul, coloana, șoldul, genunchiul și glezna.', s: { obiecte: ARTIC } },
  { c: 'B', poza: 'arata', t: 'Mobilitatea o antrenăm prin întinderi lente, după încălzire sau la finalul orei. Ajungem până la o întindere plăcută, ținem cât numărăm rar până la zece și respirăm liniștit.', s: { obiecte: MOB } },
  { c: 'B', q: { text: 'Ce simțim la o întindere făcută corect?', var: ['o întindere plăcută', 'o durere puternică', 'o smucitură'], corect: 'o întindere plăcută', bine: 'Bravo! Mușchiul se lungește doar când e relaxat, fără durere.', rau: 'Durerea și smuciturile pot răni mușchiul. Ne oprim la o întindere plăcută.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să facem împreună o serie de flotări la perete. Stai la un pas mare de perete, cu palmele pe el, la înălțimea umerilor. Îndoim coatele până pieptul se apropie de perete, apoi împingem.', s: { obiecte: FLOT } },
  { c: 'C', poza: 'gandeste', t: 'Am scos șezutul în spate și a mers mai ușor!' },
  { c: 'B', poza: 'arata', t: 'A mers mai ușor, dar brațele și burta nu mai lucrau bine. Strânge ușor burta și ține corpul drept de la cap până la călcâie. Mai bine cinci flotări corecte decât cincisprezece strâmbe.' },
  { c: 'B', q: { text: 'Cum stă corpul la flotarea la perete?', var: ['drept ca o scândură', 'îndoit din șold', 'răsucit'], corect: 'drept ca o scândură', bine: 'Corect! Corpul drept face să lucreze brațele, pieptul și burta.', rau: 'Corpul stă drept ca o scândură, de la cap până la călcâie.' }, s: { obiecte: FLOT } },
  { c: 'B', poza: 'arata', t: 'Acum fluturele, pentru mobilitatea șoldurilor. Șezând, lipim tălpile una de alta și ținem gleznele cu mâinile. Lăsăm genunchii să coboare încet, singuri, și ținem cât numărăm rar până la zece.', s: { obiecte: FLUTURE } },
  { c: 'B', q: { text: 'La fluture, cum coboară genunchii?', var: ['încet, singuri', 'apăsați tare', 'cu arcuiri'], corect: 'încet, singuri', bine: 'Bravo! Mușchii relaxați se lungesc ușor, de la o zi la alta.', rau: 'Nu apăsăm și nu arcuim. Genunchii coboară încet, singuri.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: greutățile mari, ca ganterele părinților. Oasele și încheieturile tale încă cresc și se pot răni. Forța o antrenăm doar cu greutatea corpului.', s: { obiecte: cu(CAPCANE, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua: ne ținem respirația la efort. La partea grea expirăm, iar la partea ușoară inspirăm. A treia: pornim alergarea prea tare și ne oprim după un minut, cu junghi.', s: { obiecte: cu(CAPCANE, ['c2', 'c3'], { lumina: true }) } },
  { c: 'B', q: { text: 'La flotarea la perete, când expirăm?', var: ['când împingem', 'când coborâm', 'niciodată'], corect: 'când împingem', bine: 'Corect! Împingerea e partea grea, așa că atunci dăm aerul afară.', rau: 'Expirăm la partea grea, adică atunci când împingem în perete.' } },
  { c: 'B', poza: 'arata', t: 'A patra: întinderi cu arcuiri sau cu mușchii reci. A cincea: continuăm deși doare. Durerea sau amețeala înseamnă oprire: ne oprim și îi spunem unui adult.', s: { obiecte: cu(CAPCANE, ['c4', 'c5'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Colegul meu face mult mai multe flotări. Eu n-o să reușesc niciodată?' },
  { c: 'B', poza: 'bucuros', t: 'Ba da! Fiecare crește în ritmul lui. Notează câte flotări corecte faci azi, iar peste o lună vei vedea cât ai progresat. Și ne bucurăm de progresul colegilor, fără glume care rănesc.', s: { obiecte: JURNAL } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! La ora de sport facem un antrenament în circuit, cu patru stații. La fiecare stație lucrăm treizeci de secunde, apoi avem treizeci de secunde de pauză și trecem la următoarea.', s: { obiecte: CIRCUIT } },
  { c: 'B', q: { text: 'Circuitul are 4 stații, fiecare cu 30 de secunde lucru și 30 de secunde pauză. Câte minute durează un tur?', rostit: 'Circuitul are patru stații, fiecare cu treizeci de secunde lucru și treizeci de secunde pauză. Câte minute durează un tur?', var: [4, 2, 8], corect: 4, bine: 'Bravo! La fiecare stație trece un minut întreg, iar patru stații fac patru minute.', rau: 'Treizeci de secunde plus treizeci de secunde fac un minut la fiecare stație. Patru stații înseamnă patru minute.' } },
  { c: 'C', poza: 'gandeste', t: 'Și acasă ce exerciții pot face?' },
  { c: 'B', poza: 'arata', t: 'Acasă, cu acordul părinților, faci doar mișcări sigure: genuflexiuni, flotări la perete, echilibru lângă un perete și întinderi lente. Pentru rezistență, joacă afară. Exercițiile pe saltea le facem la oră, cu profesorul.', s: { obiecte: ACASA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum antrenăm cele trei calități ale corpului, în siguranță.', s: { obiecte: [], card: { titlu: '⭐ Forța, rezistența, mobilitatea', randuri: ['Forța: mușchii împing, trag, ridică; folosim greutatea corpului.', 'Întâi corect, apoi mai multe repetări; între serii facem pauză.', 'Rezistența: efort lung, în ritmul în care putem vorbi; crește treptat.', 'Mobilitatea: întinderi lente, ținute, după încălzire, fără arcuiri.', 'Expirăm la efort; la durere sau amețeală ne oprim și anunțăm un adult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Forța o antrenăm cu greutatea corpului, întâi corect, apoi mai mult. Rezistența cere efort lung, în ritmul în care putem vorbi. Mobilitatea se antrenează cu întinderi lente, fără durere.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Flotările la perete antrenează mai ales...', null, 'forța brațelor', ['mobilitatea gleznei', 'viteza de reacție'], 'La flotare, brațele și pieptul împing corpul. Asta înseamnă forță.'),
    b('Pulsul îl căutăm la încheietura mâinii, cu...', null, 'două degete', ['degetul mare', 'toată palma'], 'Degetul mare are și el puls, așa că ne-ar încurca. Folosim arătătorul și degetul mijlociu.'),
    b('O întindere o ținem cât numărăm rar până la...', null, 'zece', ['o sută', 'doi'], 'Întinderea se ține liniștit, cât numărăm rar până la zece, respirând.'),
    // mediu
    e('Faci trei serii de câte zece genuflexiuni. Câte genuflexiuni faci în total?', null, 30, [13, 20], 'Trei serii a câte zece repetări: zece plus zece plus zece.'),
    e('Ce articulație lucrează mai ales la exercițiul fluturele?', null, 'șoldul', ['cotul', 'umărul'], 'La fluture, genunchii coboară spre podea, iar mișcarea se face din șolduri.'),
    e('La genuflexiune, când expirăm?', null, 'când ne ridicăm', ['când coborâm', 'deloc'], 'Ridicarea e partea grea a genuflexiunii, iar la partea grea expirăm.'),
    // de gândire
    e('În 15 secunde ai numărat 20 de bătăi. Câte bătăi sunt într-un minut?', 'În cincisprezece secunde ai numărat douăzeci de bătăi. Câte bătăi sunt într-un minut?', 80, [35, 60], 'Un minut are patru bucăți de cincisprezece secunde, deci înmulțim cu patru.'),
    e('Maria aleargă atât de tare încât nu mai poate vorbi. Ce îi spui?', null, 'să încetinească', ['să accelereze', 'să se oprească brusc'], 'Dacă nu mai poți vorbi, ritmul e prea mare pentru rezistență. Încetinești, fără să te oprești brusc.'),
  ];
}
