// Educație fizică, clasa a IV-a: săriturile. Școala săriturii (sărituri pe ambele picioare, pe un picior, pasul sărit,
// pasul săltat; desprinderea puternică și aterizarea moale); săritura în lungime cu elan, procedeul ghemuit, cu cele
// patru faze (elanul, bătaia, zborul, aterizarea) și măsurarea; săritura în înălțime cu pășire (elanul oblic, bătaia
// pe piciorul depărtat de ștachetă, trecerea ca o foarfecă, aterizarea pe saltea). Doar la ora de sport. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-sariturile', titlu: 'Săritura în lungime cu elan (fazele săriturii) și săritura în înălțime cu pășire', icon: '🦘', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-sariturile'] };
export const CAPITOLE = ['Pornim', 'Școala săriturii', 'Săritura în lungime', 'Săritura în înălțime', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const SIGUR = [
  ob('g1', '🏖️', 'nisip afânat', 110, 120, 80), ob('g2', '🟦', 'saltele groase', 312, 120, 80), ob('g3', '🧑‍🏫', 'cu profesorul', 514, 120, 80),
  et('g4', 'doar la ora de sport, pe rând', 312, 290, '#fecdd3', 22),
];
const SCOALA = coloanaCuv([
  ['s1', 'sărituri pe ambele picioare'],
  ['s2', 'sărituri pe un picior'],
  ['s3', 'pasul sărit: de pe un picior pe altul'],
  ['s4', 'pasul săltat'],
], 80, { m: 21, bg: '#bfdbfe' }, 66);
const DOUA = [ob('d1', '🚀', 'desprinderea: puternică', 200, 130, 90), ob('d2', '🪶', 'aterizarea: moale', 430, 130, 90), et('d3', 'genunchii îndoiți, ca niște arcuri', 312, 290, '#bbf7d0', 22)];
const FAZE = [['e', 'elanul'], ['b', 'bătaia'], ['z', 'zborul'], ['a', 'aterizarea']].map(([k, w], i) => et(k, w, 85 + i * 152, 70, '#bfdbfe', 21));
const PISTA = [
  ...FAZE,
  et('semn', 'semnul de elan', 90, 250, '#fde68a', 18),
  et('prag', 'prag', 380, 250, '#ffffff', 20),
  ob('groapa', '🏖️', 'groapa', 530, 240, 80),
  ob('om', '🏃', null, 220, 170, 70),
];
const INALT = coloanaCuv([
  ['i1', 'elan oblic, câțiva pași'],
  ['i2', 'bat cu piciorul depărtat de ștachetă'],
  ['i3', 'piciorul apropiat trece primul'],
  ['i4', 'apoi celălalt: ca o foarfecă'],
  ['i5', 'aterizez pe saltea, pe picioare'],
], 60, { m: 21, bg: '#bbf7d0' }, 62);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, iepurașul săritor. La clasa a treia ai învățat săritura în lungime cu elan. Azi o învățăm mai bine, fază cu fază, și învățăm o săritură nouă: săritura în înălțime cu pășire.', s: { obiecte: [ob('i', '🦘', null, 200, 150, 110), ob('j', '🐇', null, 430, 150, 110)] } },
  { c: 'B', poza: 'arata', t: 'Întâi, siguranța. Săriturile se fac doar la ora de sport, cu profesorul: în lungime, în groapa cu nisip afânat; în înălțime, pe saltele groase. Acasă nu sărim cu elan și nu sărim peste obiecte.', s: { obiecte: SIGUR } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Școala săriturii ne pregătește picioarele. Facem sărituri pe ambele picioare, sărituri pe un picior, pasul sărit, de pe un picior pe altul, și pasul săltat. Le facem după încălzire, pe distanțe scurte.', s: { obiecte: SCOALA } },
  { c: 'B', poza: 'arata', t: 'Orice săritură are două momente importante. Desprinderea, puternică, din tot piciorul. Și aterizarea, moale, cu genunchii îndoiți, ca niște arcuri.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Cum aterizăm după o săritură?', var: ['cu genunchii îndoiți', 'cu genunchii întinși', 'pe spate'], corect: 'cu genunchii îndoiți', bine: 'Corect! Genunchii îndoiți amortizează căderea.', rau: 'Cu genunchii întinși, aterizarea doare. Îi îndoim, ca niște arcuri.' }, s: { obiecte: DOUA } },
  { c: 'C', poza: 'gandeste', t: 'Cu ce picior bat, la săritura cu elan?' },
  { c: 'B', poza: 'arata', t: 'Cu piciorul de bătaie, de obicei cel mai puternic. Ca să-l afli, gândește-te cu ce picior te desprinzi când sari peste o baltă.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Săritura în lungime cu elan, procedeul ghemuit, are patru faze: elanul, bătaia, zborul și aterizarea.', s: { obiecte: PISTA } },
  { c: 'B', poza: 'arata', t: 'Elanul pornește de la semnul de elan. Alergi mereu același număr de pași, tot mai repede, fără să încetinești înainte de prag. Privirea rămâne înainte, nu în jos.', s: { obiecte: cu(PISTA, ['e', 'semn'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Bătaia se face pe un singur picior, pe prag, energic. Piciorul de bătaie se întinde, iar celălalt genunchi urcă înainte și în sus. Brațele urcă și ele.', s: { obiecte: cu(PISTA, ['b', 'prag'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe câte picioare facem bătaia la săritura în lungime cu elan?', var: ['pe un picior', 'pe ambele', 'pe niciunul'], corect: 'pe un picior', bine: 'Corect! Pe piciorul de bătaie.', rau: 'Din alergare, bătaia se face pe un singur picior, piciorul de bătaie.' }, s: { obiecte: PISTA } },
  { c: 'B', poza: 'arata', t: 'În zbor, piciorul de bătaie vine lângă celălalt, iar genunchii urcă spre piept: ne ghemuim, ca o minge. Înainte de aterizare, întindem picioarele înainte.', s: { obiecte: cu(PISTA, 'z', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Aterizăm pe ambele picioare deodată, cu genunchii îndoiți, și ducem corpul și brațele înainte, ca să nu cădem pe spate. Săritura se măsoară de la linia de bătaie până la urma cea mai apropiată.', s: { obiecte: cu(PISTA, ['a', 'groapa'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce fază urmează după bătaie?', var: ['zborul', 'elanul', 'aterizarea'], corect: 'zborul', bine: 'Bravo! Elanul, bătaia, zborul, aterizarea.', rau: 'Ordinea fazelor este: elanul, bătaia, zborul și aterizarea. După bătaie zburăm.' }, s: { obiecte: FAZE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, săritura în înălțime cu pășire. Sărim peste o ștachetă ușoară sau peste un elastic, întins între doi suporți, cu saltele groase în spate. Ștacheta cade ușor dacă o atingem.', s: { obiecte: [ob('st', '➖', 'ștacheta sau elasticul', 200, 140, 90), ob('sa', '🟦', 'saltele groase', 430, 140, 90)] } },
  { c: 'B', poza: 'arata', t: 'Elanul vine oblic, nu drept spre ștachetă, din câțiva pași. Bătaia se face pe piciorul mai depărtat de ștachetă.', s: { obiecte: cu(INALT, ['i1', 'i2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Piciorul apropiat de ștachetă urcă întins și trece primul peste ea. Apoi urcă și piciorul de bătaie, ca o foarfecă. Practic, pășim prin aer peste ștachetă, cu trunchiul drept. Aterizăm pe saltea, pe picioare.', s: { obiecte: cu(INALT, ['i3', 'i4', 'i5'], { lumina: true }) } },
  { c: 'B', q: { text: 'La săritura în înălțime cu pășire, ce picior trece primul peste ștachetă?', var: ['cel apropiat de ștachetă', 'piciorul de bătaie', 'amândouă odată'], corect: 'cel apropiat de ștachetă', bine: 'Corect! Piciorul apropiat urcă primul, apoi vine piciorul de bătaie.', rau: 'Bătaia se face pe piciorul depărtat. Piciorul apropiat de ștachetă urcă și trece primul.' }, s: { obiecte: INALT } },
  { c: 'B', q: { text: 'Cum vine elanul la săritura în înălțime cu pășire?', var: ['oblic', 'drept spre ștachetă', 'cu spatele'], corect: 'oblic', bine: 'Bravo! Elanul oblic ne lasă să pășim peste ștachetă.', rau: 'La pășire elanul vine oblic, din lateral, nu drept spre ștachetă.' }, s: { obiecte: cu(INALT, 'i1', { lumina: true }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum sărim.', s: { obiecte: [], card: { titlu: '⭐ Săriturile', randuri: ['Desprindere puternică, aterizare moale.', 'Lungimea: elan, bătaie, zbor, aterizare.', 'Bătaia pe un picior, zborul ghemuit.', 'Măsor de la linie la urma cea mai apropiată.', 'Înălțimea: elan oblic, foarfecă peste ștachetă.', 'Doar la ora de sport, pe nisip sau saltele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Săritura în lungime: elanul, bătaia pe un picior, zborul ghemuit, aterizarea pe ambele picioare. Săritura în înălțime cu pășire: elan oblic, bătaia pe piciorul depărtat, picioarele trec ca o foarfecă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Alergarea dinaintea săriturii se numește...', null, 'elan', ['bătaie', 'zbor']),
    e('Desprinderea de pe sol se numește...', null, 'bătaie', ['aterizare', 'elan']),
    e('În procedeul ghemuit, în zbor, genunchii vin...', null, 'spre piept', ['în spate', 'depărtați lateral']),
    e('În lungime, aterizăm pe...', null, 'ambele picioare', ['un picior', 'mâini']),
    e('Săritura în lungime se măsoară până la urma...', null, 'cea mai apropiată de linie', ['cea mai depărtată', 'vârfurilor']),
    e('La înălțime cu pășire, bătaia se face pe piciorul...', null, 'depărtat de ștachetă', ['apropiat de ștachetă', 'din față'], 'Piciorul apropiat urcă primul, iar cel depărtat bate.'),
    e('Unde exersăm săriturile cu elan?', null, 'la ora de sport, cu profesorul', ['acasă, pe pat', 'pe stradă'], 'Săriturile se fac doar pe nisip sau pe saltele, cu profesorul.'),
  ];
}
