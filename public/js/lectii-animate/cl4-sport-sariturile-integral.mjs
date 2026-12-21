// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția despre sărituri. Ce știm deja (fazele
// săriturii în lungime cu elan, aterizarea pe ambele picioare); școala săriturii (sărituri pe ambele picioare, pe un
// picior, pasul sărit, pasul săltat, sărituri ghemuite, la coardă; desprinderea și aterizarea); piciorul de bătaie;
// săritura în lungime cu elan, procedeul ghemuit: semnul de elan, ultimii pași, bătaia pe prag și linia de bătaie,
// cele trei momente ale zborului, aterizarea, măsurarea, încercarea nereușită, ieșirea din groapă; săritura în înălțime
// cu pășire: instalația, elanul oblic din partea opusă piciorului de bătaie, bătaia, piciorul de avânt, trecerea ca o
// foarfecă, aterizarea, ștacheta dărâmată și ridicarea ștachetei. Exersăm; capcane și siguranță; aplicăm; fișa.
// Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-sariturile-integral', baza: 'cl4-sport-sariturile', titlu: 'Săritura în lungime cu elan (fazele săriturii) și săritura în înălțime cu pășire', icon: '🦘', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-sariturile'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Școala săriturii', 'Lungimea: elanul și bătaia', 'Lungimea: zborul și aterizarea', 'Înălțimea cu pășire', 'Exersăm împreună', 'Capcane și siguranță', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const SIGUR = [
  ob('g1', '🏖️', 'nisip afânat', 110, 120, 80), ob('g2', '🟦', 'saltele groase', 312, 120, 80), ob('g3', '🧑‍🏫', 'cu profesorul', 514, 120, 80),
  et('g4', 'doar la ora de sport, pe rând, la semnal', 312, 290, '#fecdd3', 21),
];
const FAZE = [['e', 'elanul'], ['b', 'bătaia'], ['z', 'zborul'], ['a', 'aterizarea']].map(([k, w], i) => et(k, w, 85 + i * 152, 70, '#bfdbfe', 21));
const STIUTE = [...FAZE, et('t1', 'bătaia pe un picior', 312, 200, '#bbf7d0', 22), et('t2', 'aterizarea pe ambele picioare', 312, 270, '#bbf7d0', 22)];
const SCOALA = coloanaCuv([
  ['s1', 'sărituri pe ambele picioare'],
  ['s2', 'sărituri pe un picior'],
  ['s3', 'pasul sărit: de pe un picior pe altul'],
  ['s4', 'pasul săltat'],
  ['s5', 'sărituri cu genunchii la piept'],
], 60, { m: 21, bg: '#bfdbfe' }, 62);
const DOUA = [ob('d1', '🚀', 'desprinderea: puternică', 200, 130, 90), ob('d2', '🪶', 'aterizarea: moale', 430, 130, 90), et('d3', 'genunchii îndoiți, ca niște arcuri', 312, 290, '#bbf7d0', 22)];
const PISTA = [
  ...FAZE,
  et('semn', 'semnul de elan', 90, 250, '#fde68a', 18),
  et('prag', 'prag', 380, 250, '#ffffff', 20),
  ob('groapa', '🏖️', 'groapa', 530, 240, 80),
  ob('om', '🏃', null, 220, 170, 70),
];
const BATAIA = coloanaCuv([
  ['b1', 'talpa pusă energic pe prag'],
  ['b2', 'piciorul de bătaie se întinde'],
  ['b3', 'celălalt genunchi urcă înainte-sus'],
  ['b4', 'brațele urcă și ele'],
], 80, { m: 21, bg: '#bbf7d0' }, 64);
const ZBOR = coloanaCuv([['z1', '1. pas în aer: genunchiul sus'], ['z2', '2. picioarele se adună, genunchii la piept'], ['z3', '3. picioarele se întind înainte']], 90, { m: 21, bg: '#fde68a' }, 72);
const MASURA = [
  et('prag', 'linia de bătaie', 110, 160, '#ffffff', 19),
  ob('urma', '👣', 'urma cea mai apropiată', 450, 160, 70),
];
const INSTAL = [ob('st', '➖', 'ștacheta sau elasticul', 200, 140, 90), ob('sa', '🟦', 'saltele groase', 430, 140, 90), et('in', 'pe doi suporți; cade ușor dacă o atingem', 312, 290, '#bbf7d0', 20)];
const INALT = coloanaCuv([
  ['i1', 'elan oblic, câțiva pași'],
  ['i2', 'bat cu piciorul depărtat de ștachetă'],
  ['i3', 'piciorul de avânt trece primul'],
  ['i4', 'apoi piciorul de bătaie: ca o foarfecă'],
  ['i5', 'aterizez pe saltea, pe picioare'],
], 60, { m: 21, bg: '#bbf7d0' }, 62);
const PARTI = [
  et('l1', 'bat cu stângul', 170, 70, '#fde68a', 22), et('l2', 'vin din dreapta', 170, 130, '#ffffff', 20),
  et('r1', 'bat cu dreptul', 454, 70, '#bfdbfe', 22), et('r2', 'vin din stânga', 454, 130, '#ffffff', 20),
  et('p', 'elanul vine din partea opusă piciorului de bătaie', 312, 260, '#bbf7d0', 18),
];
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, iepurașul săritor. Azi facem toată lecția despre sărituri: școala săriturii, săritura în lungime cu elan, fază cu fază, și o săritură nouă, săritura în înălțime cu pășire.', s: { obiecte: [ob('i', '🦘', null, 200, 150, 110), ob('j', '🐇', null, 430, 150, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să exersez săriturile și acasă?' },
  { c: 'B', poza: 'arata', t: 'Nu. Săriturile se fac doar la ora de sport, cu profesorul: în lungime, în groapa cu nisip afânat și greblat; în înălțime, pe saltele groase. Sărim pe rând, la semnal, după încălzire. Acasă nu sărim cu elan și nu sărim peste obiecte.', s: { obiecte: SIGUR } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? Săritura în lungime cu elan are patru faze: elanul, bătaia, zborul și aterizarea. Bătaia se face pe un picior, iar aterizarea pe ambele picioare, cu genunchii îndoiți.', s: { obiecte: STIUTE } },
  { c: 'B', q: { text: 'Care e ordinea fazelor săriturii în lungime?', var: ['elan, bătaie, zbor, aterizare', 'bătaie, elan, zbor, aterizare', 'zbor, elan, bătaie, aterizare'], corect: 'elan, bătaie, zbor, aterizare', bine: 'Corect! Alergi, te desprinzi, zbori și aterizezi.', rau: 'Întâi alergi, adică elanul. Apoi te desprinzi, adică bătaia. Apoi zbori și aterizezi.' }, s: { obiecte: FAZE } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra învățăm fiecare fază mai bine și adăugăm săritura în înălțime cu pășire. Amândouă sunt probe de atletism.' },
  { c: 'B', poza: 'arata', t: 'La sărituri, viteza și forța lucrează împreună: elanul aduce viteza, iar bătaia puternică o transformă în lungime sau în înălțime.' },

  // Școala săriturii
  { cap: 2, c: 'B', poza: 'arata', t: 'Școala săriturii ne pregătește picioarele. Facem sărituri pe ambele picioare, sărituri pe un picior, pasul sărit, de pe un picior pe altul, pasul săltat și sărituri cu genunchii la piept. Și săriturile la coardă ajută.', s: { obiecte: SCOALA } },
  { c: 'B', poza: 'arata', t: 'Ele ne învață două lucruri. Desprinderea, puternică, din tot piciorul și din brațe. Și aterizarea, moale, cu genunchii îndoiți, ca niște arcuri.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Cum aterizăm după o săritură?', var: ['cu genunchii îndoiți', 'cu genunchii întinși', 'pe spate'], corect: 'cu genunchii îndoiți', bine: 'Corect! Genunchii îndoiți amortizează căderea.', rau: 'Cu genunchii întinși, aterizarea doare. Îi îndoim, ca niște arcuri.' }, s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'La săriturile cu elan bătaia se face pe un picior: piciorul de bătaie, de obicei cel mai puternic. Ca să-l afli, gândește-te cu ce picior te desprinzi când sari peste o baltă.' },
  { c: 'B', q: { text: 'Pasul sărit înseamnă sărituri...', var: ['de pe un picior pe altul', 'pe ambele picioare', 'doar pe loc'], corect: 'de pe un picior pe altul', bine: 'Bravo! La pasul sărit, fiecare pas e o mică săritură lungă.', rau: 'La pasul sărit trecem de pe un picior pe altul, ca niște pași lungi prin aer.' }, s: { obiecte: cu(SCOALA, 's3', { lumina: true }) } },

  // Lungimea: elanul și bătaia
  { cap: 3, c: 'B', poza: 'arata', t: 'Săritura în lungime cu elan, procedeul ghemuit. Elanul pornește de la semnul de elan, pus pe pistă. De la el alergi mereu același număr de pași, ca să ajungi la prag cu piciorul de bătaie.', s: { obiecte: cu(PISTA, ['e', 'semn'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Elanul e tot mai rapid. Pe ultimii pași nu încetinești. Ultimul pas e puțin mai scurt și mai rapid, ca să te poți desprinde înainte și în sus. Privirea rămâne înainte, nu în jos, la prag.', s: { obiecte: cu(PISTA, 'e', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu ajung exact la prag?' },
  { c: 'B', poza: 'arata', t: 'Atunci muți semnul de elan. Dacă treci de prag, îl muți puțin înapoi. Dacă nu ajungi până la prag, îl muți puțin mai aproape de prag. Numărul de pași rămâne același.', s: { obiecte: cu(PISTA, 'semn', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Bătaia se face pe un singur picior, pus energic pe prag. Marginea pragului dinspre groapă e linia de bătaie. Piciorul de bătaie se întinde, celălalt genunchi urcă înainte și în sus, iar brațele urcă și ele.', s: { obiecte: BATAIA } },
  { c: 'B', q: { text: 'La bătaie, ce face genunchiul piciorului liber?', var: ['urcă înainte și în sus', 'rămâne jos', 'se duce înapoi'], corect: 'urcă înainte și în sus', bine: 'Corect! Genunchiul care urcă ne ajută să zburăm mai departe.', rau: 'La bătaie, piciorul de bătaie se întinde, iar celălalt genunchi urcă energic înainte și în sus.' }, s: { obiecte: BATAIA } },
  { c: 'B', q: { text: 'Treci de două ori dincolo de linia de bătaie. Ce faci?', var: ['mut semnul de elan înapoi', 'alerg mai repede', 'mut semnul înainte'], corect: 'mut semnul de elan înapoi', bine: 'Bravo! Păstrezi numărul de pași și pornești puțin mai din spate.', rau: 'Dacă treci de linie, elanul e prea lung. Muți semnul de elan puțin înapoi.' }, s: { obiecte: cu(PISTA, 'semn', { lumina: true }) } },

  // Lungimea: zborul și aterizarea
  { cap: 4, c: 'B', poza: 'arata', t: 'Zborul în procedeul ghemuit are trei momente. Întâi rămâi o clipă ca într-un pas în aer, cu genunchiul sus. Apoi piciorul de bătaie vine lângă celălalt, iar genunchii urcă spre piept: te ghemuiești.', s: { obiecte: cu(ZBOR, ['z1', 'z2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Înainte de aterizare, picioarele se întind înainte, iar brațele vin înainte. Așa tălpile ajung cât mai departe.', s: { obiecte: cu(ZBOR, 'z3', { lumina: true }) } },
  { c: 'B', q: { text: 'În procedeul ghemuit, unde vin genunchii în zbor?', var: ['spre piept', 'întinși în spate', 'depărtați lateral'], corect: 'spre piept', bine: 'Bravo! De aici vine numele: ne ghemuim în aer.', rau: 'În procedeul ghemuit genunchii urcă spre piept. De aici vine numele.' }, s: { obiecte: ZBOR } },
  { c: 'B', poza: 'arata', t: 'Aterizăm pe ambele picioare deodată, cu genunchii îndoiți, și ducem corpul și brațele înainte, ca să nu cădem pe spate. Apoi ieșim din groapă prin față, nu înapoi peste urme.', s: { obiecte: cu(PISTA, ['a', 'groapa'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Săritura se măsoară în linie dreaptă, de la linia de bătaie până la urma din nisip cea mai apropiată de ea. Dacă ai călcat dincolo de linie la bătaie, încercarea e nereușită și nu se măsoară. De obicei ai mai multe încercări, iar cea mai bună contează.', s: { obiecte: MASURA } },
  { c: 'B', q: { text: 'Ai aterizat, apoi ai căzut cu mâna în spate. Până unde se măsoară?', var: ['până la urma mâinii', 'până la călcâie', 'până la vârfuri'], corect: 'până la urma mâinii', bine: 'Corect! Se măsoară până la urma cea mai apropiată de linie.', rau: 'Se măsoară până la urma cea mai apropiată de linia de bătaie: aici, urma mâinii.' }, s: { obiecte: MASURA } },
  { c: 'B', q: { text: 'De ce ieșim din groapă prin față?', var: ['ca să nu stricăm urmele', 'e mai aproape de bancă', 'ca să sărim iar'], corect: 'ca să nu stricăm urmele', bine: 'Bravo! Urmele trebuie să rămână ca să se poată măsura săritura.', rau: 'Dacă ieșim înapoi, călcăm peste urme și săritura nu se mai poate măsura corect.' } },

  // Înălțimea cu pășire
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum, săritura în înălțime cu pășire. Sărim peste o ștachetă ușoară sau peste un elastic, pus pe doi suporți, cu saltele groase în spate. Ștacheta cade ușor dacă o atingem, ca să nu ne lovim.', s: { obiecte: INSTAL } },
  { c: 'B', poza: 'arata', t: 'Elanul vine oblic, nu drept spre ștachetă, din câțiva pași, într-o alergare nu prea rapidă. Vine din partea opusă piciorului de bătaie: dacă bați cu stângul, vii din dreapta; dacă bați cu dreptul, vii din stânga.', s: { obiecte: PARTI } },
  { c: 'B', q: { text: 'Un coleg bate cu piciorul drept. Din ce parte vine elanul?', var: ['din stânga', 'din dreapta', 'drept din față'], corect: 'din stânga', bine: 'Bravo! Elanul vine din partea opusă piciorului de bătaie.', rau: 'Elanul vine din partea opusă piciorului de bătaie. Bate cu dreptul, deci vine din stânga.' }, s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Bătaia se face aproape de ștachetă, pe piciorul mai depărtat de ea. Piciorul apropiat de ștachetă se numește piciorul de avânt: el urcă întins, înainte și în sus, și trece primul peste ștachetă.', s: { obiecte: cu(INALT, ['i1', 'i2', 'i3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi urcă și piciorul de bătaie și trece peste ștachetă, în timp ce piciorul de avânt coboară. Picioarele se încrucișează ca lamele unei foarfece. Pășim prin aer, cu trunchiul drept.', s: { obiecte: cu(INALT, 'i4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Aterizăm pe saltea, întâi pe piciorul de avânt, apoi pe celălalt, cu genunchii îndoiți. Nu ne aruncăm cu mâinile înainte.', s: { obiecte: cu(INALT, 'i5', { lumina: true }) } },
  { c: 'B', q: { text: 'La săritura în înălțime cu pășire, ce picior trece primul peste ștachetă?', var: ['piciorul de avânt', 'piciorul de bătaie', 'amândouă odată'], corect: 'piciorul de avânt', bine: 'Corect! Piciorul de avânt, cel apropiat de ștachetă, trece primul.', rau: 'Bătaia se face pe piciorul depărtat. Piciorul de avânt, cel apropiat de ștachetă, urcă și trece primul.' }, s: { obiecte: INALT } },
  { c: 'B', poza: 'arata', t: 'Înălțimea se măsoară de la sol până la ștachetă. Dacă dărâmi ștacheta, încercarea e nereușită. Dacă treci fără s-o atingi, profesorul o ridică puțin, treptat.', s: { obiecte: INSTAL } },
  { c: 'B', q: { text: 'Ai trecut peste ștachetă, dar ai atins-o și a căzut. Cum e încercarea?', var: ['nereușită', 'reușită', 'valorează dublu'], corect: 'nereușită', bine: 'Corect! Încercarea reușește doar dacă ștacheta rămâne pe suporți.', rau: 'Dacă ștacheta cade, încercarea e nereușită, chiar dacă ai ajuns dincolo.' }, s: { obiecte: INSTAL } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Colegul tău ne spune cum sare în înălțime. El bate cu piciorul stâng.', s: { obiecte: INALT } },
  { c: 'C', poza: 'gandeste', t: 'Alerg drept spre ștachetă, bat cu piciorul drept, care e lângă ea, și mă arunc cu mâinile înainte pe saltea.' },
  { c: 'B', poza: 'arata', t: 'Trei lucruri de corectat. Elanul vine oblic, din dreapta, pentru că bați cu stângul. Bați cu piciorul depărtat de ștachetă, adică stângul. Și aterizezi pe picioare, nu pe mâini.', s: { obiecte: cu(INALT, ['i1', 'i2', 'i5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul bate cu stângul. Care e piciorul lui de avânt?', var: ['dreptul', 'stângul', 'amândouă'], corect: 'dreptul', bine: 'Bravo! Stângul bate, iar dreptul, apropiat de ștachetă, trece primul.', rau: 'Piciorul de avânt e celălalt picior, nu cel de bătaie. Dacă bate cu stângul, avântul îl face dreptul.' } },

  // Capcane și siguranță
  { cap: 7, c: 'B', poza: 'arata', t: 'Iată capcanele săriturilor. Pe unele le facem fără să ne dăm seama.', s: { obiecte: GRESELI } },
  { c: 'B', poza: 'arata', t: 'Cine încetinește sau se uită în jos, la prag, își strică pașii și sare în jos, nu înainte. Cine cade cu mâna în spate își scurtează săritura. Iar la înălțime, cu elanul drept spre ștachetă nu poți păși peste ea ca o foarfecă.', s: { obiecte: cu(GRESELI, ['x1', 'x2', 'x4', 'x5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Nu sărim niciodată peste o sfoară ținută strâns sau peste o bară fixă: dacă o atingem, cădem. Folosim doar ștacheta care cade ușor sau elasticul, cu saltele. Dacă te doare glezna sau genunchiul, te oprești și îi spui profesorului.', s: { obiecte: cu(GRESELI, 'x6', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg aterizează cu genunchii întinși. Ce îi spui?', var: ['să îndoaie genunchii', 'să sară mai sus', 'e bine așa'], corect: 'să îndoaie genunchii', bine: 'Bravo! Genunchii îndoiți amortizează căderea.', rau: 'Cu genunchii întinși, lovitura aterizării trece prin picioare. Genunchii se îndoaie la aterizare.' }, s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce nu sărim peste o sfoară ținută strâns?', var: ['ne prinde piciorul și cădem', 'e prea ușor', 'se rupe sfoara'], corect: 'ne prinde piciorul și cădem', bine: 'Corect! Ștacheta sau elasticul cedează, sfoara strânsă nu.', rau: 'Sfoara ținută strâns nu cedează: ne prinde piciorul și cădem. Folosim ștacheta care cade sau elasticul.' }, s: { obiecte: cu(GRESELI, 'x6', { lumina: true }) } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Foarfeca o folosești și la joacă: la Elasticul, sari peste elastic pășind, cu un picior după altul. Elasticul se întinde dacă îl atingi.', s: { obiecte: [ob('el', '🎗️', 'Elasticul', 312, 140, 100)] } },
  { c: 'B', q: { text: 'Prima săritură: 2 m 50 cm. A doua: 2 m 80 cm. Cu cât a fost mai lungă a doua?', rostit: 'Prima săritură: doi metri și cincizeci de centimetri. A doua: doi metri și optzeci de centimetri. Cu cât a fost mai lungă a doua?', var: ['30 cm', '50 cm', '1 m'], corect: '30 cm', bine: 'Corect! Optzeci minus cincizeci fac treizeci de centimetri.', rau: 'Metrii sunt la fel, deci scădem centimetrii: optzeci minus cincizeci fac treizeci.' }, s: { obiecte: [], creta: ['2 m 80 cm − 2 m 50 cm = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Ridică-te și încearcă, pe loc, fără să sari. Stai pe piciorul de bătaie și ridică celălalt genunchi înainte și în sus, cu brațele sus. Aceasta e poziția de după bătaie. Revino și repetă de câteva ori, încet.', s: { obiecte: [ob('p', '🧍', 'imităm bătaia, pe loc', 312, 140, 100)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am reușit! Dar săritura adevărată o fac doar la sport, pe nisip sau pe saltele.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Cu profesorul, pe rând și la semnal. Iar la jocul de la final, săritura în înălțime te așteaptă din nou.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Desprindere puternică, aterizare moale.', 'Lungimea: elan, bătaie, zbor, aterizare.', 'Elanul: de la semnul de elan, tot mai rapid.', 'Bătaia pe un picior, pe prag; zborul ghemuit.', 'Măsor de la linie la urma cea mai apropiată.', 'Înălțimea: elan oblic, din partea opusă.', 'Piciorul de avânt trece primul: foarfeca.', 'Doar la ora de sport, pe nisip sau saltele.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['semnul de elan: de unde pornesc elanul', 'linia de bătaie: marginea pragului', 'procedeul ghemuit: genunchii la piept', 'ștacheta: bara ușoară peste care sărim', 'piciorul de avânt: urcă primul', 'pășire: trecere ca o foarfecă'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Orice săritură are o desprindere puternică și o aterizare moale, cu genunchii îndoiți.',
    'Săritura în lungime cu elan are patru faze: elanul, bătaia, zborul și aterizarea.',
    'Elanul pornește de la semnul de elan, cu același număr de pași, tot mai rapid; nu încetinim înainte de prag.',
    'Bătaia se face pe un picior, pe prag; celălalt genunchi urcă. În zbor (procedeul ghemuit) genunchii vin la piept, apoi picioarele se întind înainte.',
    'Lungimea se măsoară de la linia de bătaie la urma cea mai apropiată. Călcarea dincolo de linie = încercare nereușită.',
    'Înălțimea cu pășire: elan oblic, din partea opusă piciorului de bătaie; bătaia pe piciorul depărtat de ștachetă.',
    'Piciorul de avânt trece primul, apoi piciorul de bătaie, ca o foarfecă. Aterizăm pe saltea, pe picioare. Ștacheta dărâmată = încercare nereușită.',
    'Săriturile se fac doar la ora de sport, cu profesorul, pe nisip sau pe saltele, după încălzire.',
  ],
  cuvinte: [
    { cuvant: 'semnul de elan', sens: 'semnul de pe pistă de la care pornim elanul' },
    { cuvant: 'linia de bătaie', sens: 'marginea pragului dinspre groapă; de la ea se măsoară' },
    { cuvant: 'procedeul ghemuit', sens: 'în zbor aducem genunchii la piept' },
    { cuvant: 'ștachetă', sens: 'bara ușoară, pusă pe suporți, peste care sărim în înălțime' },
    { cuvant: 'piciorul de avânt', sens: 'piciorul care urcă primul; la înălțime, cel apropiat de ștachetă' },
    { cuvant: 'pășire', sens: 'trecerea peste ștachetă cu un picior după altul, ca o foarfecă' },
  ],
  intrebari: [
    { q: 'Care sunt fazele săriturii în lungime cu elan?', r: 'Elanul, bătaia, zborul și aterizarea.' },
    { q: 'Cum se măsoară săritura în lungime?', r: 'De la linia de bătaie până la urma din nisip cea mai apropiată de ea.' },
    { q: 'Bați cu piciorul stâng. Din ce parte vine elanul la înălțimea cu pășire?', r: 'Din dreapta (din partea opusă piciorului de bătaie).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Săritura în lungime: elanul, bătaia pe un picior, zborul ghemuit, aterizarea pe ambele picioare. Săritura în înălțime cu pășire: elan oblic, bătaia pe piciorul depărtat, picioarele trec ca o foarfecă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Alergarea dinaintea săriturii se numește...', null, 'elan', ['bătaie', 'zbor']),
    e('Desprinderea de pe sol se numește...', null, 'bătaie', ['aterizare', 'elan']),
    e('În lungime, aterizăm pe...', null, 'ambele picioare', ['un picior', 'mâini']),
    e('Bara peste care sărim în înălțime se numește...', null, 'ștachetă', ['prag', 'jalon']),
    // mediu
    e('Marginea pragului dinspre groapă este...', null, 'linia de bătaie', ['semnul de elan', 'linia de sosire'], 'Săritura se măsoară de la linia de bătaie.'),
    e('Pe ultimii pași ai elanului...', null, 'nu încetinesc', ['mă opresc puțin', 'merg'], 'Elanul e tot mai rapid, până la bătaie.'),
    e('În zbor, după „pasul în aer”, genunchii vin...', null, 'spre piept', ['în spate', 'depărtați'], 'Ne ghemuim, apoi întindem picioarele înainte.'),
    e('La înălțime cu pășire, bătaia se face pe piciorul...', null, 'depărtat de ștachetă', ['apropiat de ștachetă', 'din față'], 'Piciorul apropiat, de avânt, urcă primul.'),
    e('Elanul la înălțimea cu pășire vine...', null, 'oblic', ['drept', 'cu spatele'], 'Elanul oblic ne lasă să pășim peste ștachetă.'),
    // de gândire
    e('Bați cu piciorul stâng. Din ce parte vine elanul la înălțime?', null, 'din dreapta', ['din stânga', 'drept din față'], 'Elanul vine din partea opusă piciorului de bătaie.'),
    e('Rămâi de fiecare dată înainte de prag, la bătaie. Ce faci?', null, 'mut semnul de elan puțin înainte', ['mut semnul înapoi', 'fac pași mai mici la final'], 'Pașii tăi nu ajung până la prag: muți semnul puțin mai aproape de prag și păstrezi numărul de pași.'),
    e('📏 Ai sărit 2 m 60 cm, iar colegul 2 m 45 cm. Cu cât ai sărit mai mult?', 'Ai sărit doi metri și șaizeci de centimetri, iar colegul doi metri și patruzeci și cinci de centimetri. Cu cât ai sărit mai mult?', '15 cm', ['25 cm', '1 m'], 'Metrii sunt la fel: șaizeci minus patruzeci și cinci fac cincisprezece centimetri.'),
    e('Ai trecut ștacheta, dar ai atins-o și a căzut. Încercarea e...', null, 'nereușită', ['reușită', 'dublă'], 'Ștacheta trebuie să rămână pe suporți.'),
    e('Unde exersăm săriturile cu elan?', null, 'la ora de sport, cu profesorul', ['acasă, pe pat', 'pe stradă'], 'Săriturile se fac doar pe nisip sau pe saltele, cu profesorul.'),
  ];
}
