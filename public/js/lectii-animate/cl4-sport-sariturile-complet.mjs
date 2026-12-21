// Educație fizică, clasa a IV-a (varianta Aprofundată): săriturile. Școala săriturii și rostul ei (desprinderea și
// aterizarea); piciorul de bătaie; săritura în lungime cu elan, procedeul ghemuit: semnul de elan, ultimii pași, bătaia
// pe prag, zborul, aterizarea, măsurarea și încercarea nereușită; săritura în înălțime cu pășire: instalația, elanul
// oblic din partea opusă piciorului de bătaie, bătaia, trecerea ca o foarfecă, aterizarea, ștacheta dărâmată. Exersăm:
// corectăm o săritură; capcane și siguranță; aplicăm: Elasticul, calculul săriturii, o imitare sigură pe loc. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-sariturile-complet', baza: 'cl4-sport-sariturile', titlu: 'Săritura în lungime cu elan (fazele săriturii) și săritura în înălțime cu pășire', icon: '🦘', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-sariturile'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
const ZBOR = coloanaCuv([['z1', '1. pas în aer: genunchiul sus'], ['z2', '2. picioarele se adună, genunchii la piept'], ['z3', '3. picioarele se întind înainte']], 90, { m: 21, bg: '#fde68a' }, 72);
const MASURA = [
  et('prag', 'linia de bătaie', 110, 160, '#ffffff', 19),
  ob('urma', '👣', 'urma cea mai apropiată', 450, 160, 70),
];
const INSTAL = [ob('st', '➖', 'ștacheta sau elasticul', 200, 140, 90), ob('sa', '🟦', 'saltele groase', 430, 140, 90), et('in', 'ștacheta cade ușor dacă o atingem', 312, 290, '#bbf7d0', 21)];
const INALT = coloanaCuv([
  ['i1', 'elan oblic, câțiva pași'],
  ['i2', 'bat cu piciorul depărtat de ștachetă'],
  ['i3', 'piciorul apropiat trece primul'],
  ['i4', 'apoi celălalt: ca o foarfecă'],
  ['i5', 'aterizez pe saltea, pe picioare'],
], 60, { m: 21, bg: '#bbf7d0' }, 62);
const GRESELI = coloanaCuv([
  ['x1', '❌ încetinesc înainte de prag'],
  ['x2', '❌ privesc în jos, la prag'],
  ['x3', '❌ aterizez cu genunchii întinși'],
  ['x4', '❌ cad cu mâna în spate'],
  ['x5', '❌ la înălțime, vin drept spre ștachetă'],
  ['x6', '❌ sar peste o sfoară ținută strâns'],
], 45, { m: 20, bg: '#fee2e2' }, 54);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, iepurașul săritor. La clasa a treia ai învățat săritura în lungime cu elan. Azi o învățăm mai bine, fază cu fază, și învățăm o săritură nouă: săritura în înălțime cu pășire.', s: { obiecte: [ob('i', '🦘', null, 200, 150, 110), ob('j', '🐇', null, 430, 150, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Săritura în înălțime? Adică peste o bară?' },
  { c: 'B', poza: 'arata', t: 'Da, peste o bară ușoară, numită ștachetă, sau peste un elastic. Sărim pășind prin aer, ca și cum am face un pas mare peste ea.' },
  { c: 'B', poza: 'arata', t: 'Întâi, siguranța. Săriturile se fac doar la ora de sport, cu profesorul: în lungime, în groapa cu nisip afânat; în înălțime, pe saltele groase. Ne încălzim gleznele și genunchii. Acasă nu sărim cu elan și nu sărim peste obiecte.', s: { obiecte: SIGUR } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Școala săriturii ne pregătește picioarele. Facem sărituri pe ambele picioare, sărituri pe un picior, pasul sărit, de pe un picior pe altul, și pasul săltat. Le facem după încălzire, pe distanțe scurte.', s: { obiecte: SCOALA } },
  { c: 'B', poza: 'arata', t: 'Ele ne învață două lucruri. Desprinderea, puternică, din tot piciorul. Și aterizarea, moale, cu genunchii îndoiți, ca niște arcuri.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Cum aterizăm după o săritură?', var: ['cu genunchii îndoiți', 'cu genunchii întinși', 'pe spate'], corect: 'cu genunchii îndoiți', bine: 'Corect! Genunchii îndoiți amortizează căderea.', rau: 'Cu genunchii întinși, aterizarea doare. Îi îndoim, ca niște arcuri.' }, s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Săritura în lungime cu elan, procedeul ghemuit, are patru faze: elanul, bătaia, zborul și aterizarea.', s: { obiecte: PISTA } },
  { c: 'B', poza: 'arata', t: 'Elanul pornește de la semnul de elan. Alergi mereu același număr de pași, tot mai repede, fără să încetinești înainte de prag. Ultimul pas e puțin mai scurt și mai rapid. Privirea rămâne înainte.', s: { obiecte: cu(PISTA, ['e', 'semn'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Bătaia se face pe un singur picior, piciorul de bătaie, pus energic pe prag. Marginea pragului dinspre groapă e linia de bătaie. Piciorul de bătaie se întinde, celălalt genunchi urcă înainte și în sus, iar brațele urcă și ele.', s: { obiecte: cu(PISTA, ['b', 'prag'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum afli care e piciorul tău de bătaie?', var: ['cu el sar peste o baltă', 'e mereu stângul', 'e cel mai lung'], corect: 'cu el sar peste o baltă', bine: 'Corect! Piciorul cu care te desprinzi firesc e de obicei piciorul de bătaie.', rau: 'Piciorul de bătaie nu e același la toți. Îl afli văzând cu ce picior te desprinzi când sari peste o baltă.' } },
  { c: 'B', poza: 'arata', t: 'Zborul are trei momente. Întâi rămâi o clipă ca într-un pas în aer, cu genunchiul sus. Apoi piciorul de bătaie vine lângă celălalt, iar genunchii urcă spre piept. Înainte de aterizare, picioarele se întind înainte.', s: { obiecte: ZBOR } },
  { c: 'B', poza: 'arata', t: 'Aterizăm pe ambele picioare deodată, cu genunchii îndoiți, și ducem corpul și brațele înainte, ca să nu cădem pe spate. Ieșim din groapă prin față.', s: { obiecte: cu(PISTA, ['a', 'groapa'], { lumina: true }) } },
  { c: 'B', q: { text: 'În procedeul ghemuit, unde vin genunchii în zbor?', var: ['spre piept', 'întinși în spate', 'depărtați lateral'], corect: 'spre piept', bine: 'Bravo! Ne ghemuim ca o minge, apoi întindem picioarele înainte.', rau: 'În procedeul ghemuit genunchii urcă spre piept. De aici vine numele.' }, s: { obiecte: ZBOR } },
  { c: 'B', poza: 'arata', t: 'Săritura se măsoară de la linia de bătaie până la urma din nisip cea mai apropiată de ea. Dacă ai călcat dincolo de linie la bătaie, încercarea e nereușită și nu se măsoară.', s: { obiecte: MASURA } },
  { c: 'B', q: { text: 'Ai aterizat, apoi ai căzut cu mâna în spate. Până unde se măsoară?', var: ['până la urma mâinii', 'până la călcâie', 'până la vârfuri'], corect: 'până la urma mâinii', bine: 'Corect! Se măsoară până la urma cea mai apropiată de linie.', rau: 'Se măsoară până la urma cea mai apropiată de linia de bătaie: aici, urma mâinii.' }, s: { obiecte: MASURA } },
  { c: 'B', poza: 'arata', t: 'Acum, săritura în înălțime cu pășire. Sărim peste o ștachetă ușoară sau peste un elastic, întins între doi suporți, cu saltele groase în spate. Ștacheta cade ușor dacă o atingem, ca să nu ne lovim.', s: { obiecte: INSTAL } },
  { c: 'B', poza: 'arata', t: 'Elanul vine oblic, din câțiva pași, din partea opusă piciorului de bătaie. Dacă bați cu stângul, vii din dreapta. Bătaia se face aproape de ștachetă, pe piciorul mai depărtat de ea.', s: { obiecte: cu(INALT, ['i1', 'i2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Piciorul apropiat de ștachetă urcă întins și trece primul peste ea. Apoi urcă și piciorul de bătaie, ca o foarfecă. Trunchiul stă drept. Aterizăm pe saltea, întâi pe piciorul care a trecut primul, cu genunchii îndoiți.', s: { obiecte: cu(INALT, ['i3', 'i4', 'i5'], { lumina: true }) } },
  { c: 'B', q: { text: 'La săritura în înălțime cu pășire, ce picior trece primul peste ștachetă?', var: ['cel apropiat de ștachetă', 'piciorul de bătaie', 'amândouă odată'], corect: 'cel apropiat de ștachetă', bine: 'Corect! Piciorul apropiat urcă primul, apoi vine piciorul de bătaie.', rau: 'Bătaia se face pe piciorul depărtat. Piciorul apropiat de ștachetă urcă și trece primul.' }, s: { obiecte: INALT } },
  { c: 'B', poza: 'arata', t: 'Dacă dărâmi ștacheta, încercarea e nereușită. Dacă treci fără s-o atingi, profesorul o ridică puțin, treptat.' },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Colegul tău ne spune cum sare în înălțime. El bate cu piciorul stâng.', s: { obiecte: INALT } },
  { c: 'C', poza: 'gandeste', t: 'Alerg drept spre ștachetă, bat cu piciorul drept, care e lângă ea, și mă arunc cu mâinile înainte pe saltea.' },
  { c: 'B', poza: 'arata', t: 'Trei lucruri de corectat. Elanul vine oblic, din dreapta, pentru că bați cu stângul. Bați cu piciorul depărtat de ștachetă, adică stângul. Și aterizezi pe picioare, nu pe mâini.', s: { obiecte: cu(INALT, ['i1', 'i2', 'i5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg bate cu piciorul drept. Din ce parte vine elanul?', var: ['din stânga', 'din dreapta', 'drept din față'], corect: 'din stânga', bine: 'Bravo! Elanul vine din partea opusă piciorului de bătaie.', rau: 'Elanul vine din partea opusă piciorului de bătaie. Bate cu dreptul, deci vine din stânga.' } },
  { c: 'B', q: { text: 'La lungime, ai călcat de două ori dincolo de linie. Ce schimbi?', var: ['mut semnul de elan puțin înapoi', 'alerg mai repede', 'închid ochii'], corect: 'mut semnul de elan puțin înapoi', bine: 'Corect! Păstrezi același număr de pași, dar pornești puțin mai din spate.', rau: 'Dacă depășești linia, elanul e prea lung pentru pașii tăi. Muți semnul de elan puțin înapoi.' }, s: { obiecte: cu(PISTA, 'semn', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată capcanele săriturilor. Pe unele le facem fără să ne dăm seama.', s: { obiecte: GRESELI } },
  { c: 'B', poza: 'arata', t: 'Cine încetinește sau se uită în jos, la prag, își strică pașii și sare în jos, nu înainte. Iar cine cade cu mâna în spate își scurtează săritura.', s: { obiecte: cu(GRESELI, ['x1', 'x2', 'x4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Nu sărim niciodată peste o sfoară ținută strâns sau peste o bară fixă: dacă o atingem, cădem. Folosim doar ștacheta care cade ușor sau elasticul, cu saltele.', s: { obiecte: cu(GRESELI, 'x6', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg aterizează cu genunchii întinși. Ce îi spui?', var: ['să îndoaie genunchii', 'să sară mai sus', 'e bine așa'], corect: 'să îndoaie genunchii', bine: 'Bravo! Genunchii îndoiți amortizează căderea.', rau: 'Cu genunchii întinși, lovitura aterizării trece prin picioare. Genunchii se îndoaie la aterizare.' }, s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce faci dacă te doare glezna după o săritură?', var: ['mă opresc și spun profesorului', 'mai sar o dată', 'nu spun nimic'], corect: 'mă opresc și spun profesorului', bine: 'Corect! Nu sărim cu durere.', rau: 'Cu durere nu continuăm. Ne oprim și îi spunem profesorului.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Foarfeca o folosești și la joacă: la Elasticul, sari peste elastic pășind, cu un picior după altul. Elasticul se întinde dacă îl atingi.', s: { obiecte: [ob('el', '🎗️', 'Elasticul', 312, 140, 100)] } },
  { c: 'B', q: { text: 'Prima săritură: 2 m 50 cm. A doua: 2 m 80 cm. Cu cât a fost mai lungă a doua?', rostit: 'Prima săritură: doi metri și cincizeci de centimetri. A doua: doi metri și optzeci de centimetri. Cu cât a fost mai lungă a doua?', var: ['30 cm', '50 cm', '1 m'], corect: '30 cm', bine: 'Corect! Optzeci minus cincizeci fac treizeci de centimetri.', rau: 'Metrii sunt la fel, deci scădem centimetrii: optzeci minus cincizeci fac treizeci.' }, s: { obiecte: [], creta: ['2 m 80 cm − 2 m 50 cm = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Ridică-te și încearcă, pe loc, fără să sari. Stai pe piciorul de bătaie și ridică celălalt genunchi înainte și în sus, cu brațele sus. Aceasta e poziția de după bătaie. Revino și repetă de câteva ori, încet.', s: { obiecte: [ob('p', '🧍', 'imităm bătaia, pe loc', 312, 140, 100)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am reușit! Dar săritura adevărată o fac doar la sport, pe nisip sau pe saltele.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Cu profesorul, pe rând și la semnal. Iar la jocul de la final, săritura în înălțime te așteaptă din nou.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum sărim.', s: { obiecte: [], card: { titlu: '⭐ Săriturile', randuri: ['Desprindere puternică, aterizare moale.', 'Lungimea: elan, bătaie, zbor, aterizare.', 'Bătaia pe un picior, zborul ghemuit.', 'Măsor de la linie la urma cea mai apropiată.', 'Înălțimea: elan oblic, foarfecă peste ștachetă.', 'Doar la ora de sport, pe nisip sau saltele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Săritura în lungime: elanul, bătaia pe un picior, zborul ghemuit, aterizarea pe ambele picioare. Săritura în înălțime cu pășire: elan oblic, bătaia pe piciorul depărtat, picioarele trec ca o foarfecă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Alergarea dinaintea săriturii se numește...', null, 'elan', ['bătaie', 'zbor']),
    b('Desprinderea de pe sol se numește...', null, 'bătaie', ['aterizare', 'elan']),
    b('În lungime, aterizăm pe...', null, 'ambele picioare', ['un picior', 'mâini']),
    // mediu
    e('Marginea pragului dinspre groapă este...', null, 'linia de bătaie', ['semnul de elan', 'linia de sosire'], 'Săritura se măsoară de la linia de bătaie.'),
    e('În zbor, după „pasul în aer”, genunchii vin...', null, 'spre piept', ['în spate', 'depărtați'], 'Ne ghemuim, apoi întindem picioarele înainte.'),
    e('La înălțime cu pășire, bătaia se face pe piciorul...', null, 'depărtat de ștachetă', ['apropiat de ștachetă', 'din față'], 'Piciorul apropiat urcă primul, iar cel depărtat bate.'),
    e('Ai dărâmat ștacheta. Încercarea este...', null, 'nereușită', ['reușită', 'dublă']),
    // de gândire
    e('Bați cu piciorul stâng. Din ce parte vine elanul la înălțime?', null, 'din dreapta', ['din stânga', 'drept din față'], 'Elanul vine din partea opusă piciorului de bătaie.'),
    e('📏 Ai sărit 2 m 60 cm, iar colegul 2 m 45 cm. Cu cât ai sărit mai mult?', 'Ai sărit doi metri și șaizeci de centimetri, iar colegul doi metri și patruzeci și cinci de centimetri. Cu cât ai sărit mai mult?', '15 cm', ['25 cm', '1 m'], 'Metrii sunt la fel: șaizeci minus patruzeci și cinci fac cincisprezece centimetri.'),
    e('De ce nu sărim peste o sfoară ținută strâns?', null, 'ne prinde piciorul și cădem', ['e prea ușor', 'se rupe sfoara'], 'Folosim ștacheta care cade ușor sau elasticul, cu saltele.'),
  ];
}
