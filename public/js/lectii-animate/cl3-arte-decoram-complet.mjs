// Arte vizuale și abilități practice, clasa a III-a (varianta Completă): arta decorativă – motivul decorativ și
// stilizarea; motivele populare (geometrice, vegetale, cu animale, ale cerului); ritmul (repetiție, alternanță), chenarul
// și motivul central, simetria prin hârtie pliată; pe textile: culori textile netoxice, cartonul din interior, ștampila
// din burete (cea din cartof o scobește adultul), șablonul tamponat, fixarea prin călcare (doar adultul); ceramica:
// lutul ars, roata olarului, Horezu (angoba turnată din corn, cocoșul), pictura doar pe exterior, cuptorul la adult;
// capcane (ștampila imprimă în oglindă, guașa iese la spălare, desenul mânjit); aplicăm: farfuria în stilul Horezu.
// Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-decoram-complet', baza: 'cl3-arte-decoram', titlu: 'Decorăm tricouri, sacoșe și ceramică', icon: '👕', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-decoram-textil-ceramica'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const OBIECTE = rand([['tricou', '👕', 'tricou'], ['sacosa', '👜', 'sacoșă'], ['farf', '🍽️', 'farfurie']], 150, { m: 100 });
const STILIZARE = [
  { k: 'nat', e: '🌺', l: 'floarea din natură', x: 170, y: 150, m: 110 },
  { k: 'sag', w: '➜', m: 44, x: 312, y: 150 },
  { k: 'stil', e: '🌼', l: 'motivul stilizat', x: 454, y: 150, m: 110 },
];
const FELURI = [
  { k: 'fg', w: 'geometrice', l: 'romb, zig-zag, spirală', box: true, bg: '#fde68a', m: 24, x: 170, y: 80 },
  { k: 'fv', w: 'vegetale', l: 'brad, frunză, floare', box: true, bg: '#bbf7d0', m: 24, x: 454, y: 80 },
  { k: 'fa', w: 'cu animale', l: 'cocoș, pasăre, pește', box: true, bg: '#fecaca', m: 24, x: 170, y: 240 },
  { k: 'fc', w: 'ale cerului', l: 'soare, stea', box: true, bg: '#bfdbfe', m: 24, x: 454, y: 240 },
];
const RITM = [
  { k: 'rt1', w: 'repetiție', m: 22, x: 312, y: 50, c: '#fde68a' },
  ...rand([['r1', '🌼'], ['r2', '🌼'], ['r3', '🌼'], ['r4', '🌼'], ['r5', '🌼']], 110, { m: 54 }),
  { k: 'rt2', w: 'alternanță', m: 22, x: 312, y: 200, c: '#fde68a' },
  ...rand([['a1', '🌼'], ['a2', '🍃'], ['a3', '🌼'], ['a4', '🍃'], ['a5', '🌼']], 260, { m: 54 }),
];
const CHENAR = [
  ...[150, 258, 366, 474].map((x, i) => ({ k: 'cs' + i, e: '🍃', x, y: 50, m: 46 })),
  ...[150, 258, 366, 474].map((x, i) => ({ k: 'cj' + i, e: '🍃', x, y: 330, m: 46 })),
  ...[130, 220].map((y, i) => ({ k: 'cl' + i, e: '🍃', x: 150, y: y + 15, m: 46 })),
  ...[130, 220].map((y, i) => ({ k: 'cd' + i, e: '🍃', x: 474, y: y + 15, m: 46 })),
  { k: 'centru', e: '🐓', l: 'motivul central', x: 312, y: 170, m: 100 },
];
const SIMETRIE = [
  { k: 'flut', e: '🦋', l: 'două jumătăți la fel', x: 140, y: 150, m: 110 },
  ...coloanaCuv([['sm1', 'pliez hârtia în două'], ['sm2', 'desenez jumătate lângă pliu'], ['sm3', 'decupez și deschid']], 90, { m: 20 }, 85, 450),
];
const TEXTIL = [
  ...rand([['tricou', '👕', 'spălat'], ['carton', '📦', 'carton'], ['culori', '🎨', 'culori textile']], 110, { m: 80 }),
  { k: 'sort', w: 'șorț, masa acoperită cu ziare', box: true, bg: '#e5e7eb', c: '#1f2937', m: 22, x: 312, y: 290 },
];
const STAMPILA = [
  { k: 'st1', w: 'burete decupat, lipit pe un capac', l: 'îl facem noi', box: true, bg: '#bbf7d0', m: 21, x: 312, y: 80 },
  { k: 'st2', w: 'cartof scobit', l: 'îl scobește adultul, cu cuțitul', box: true, bg: '#fde68a', m: 21, x: 312, y: 190 },
  { k: 'st3', w: 'puțină vopsea, apăs drept o dată', box: true, bg: '#e0f2fe', m: 21, x: 312, y: 300 },
];
const SABLON = coloanaCuv([['sb1', 'șablonul: carton cu motivul decupat'], ['sb2', 'îl țin bine apăsat'], ['sb3', 'tamponez cu buretele aproape uscat'], ['sb4', 'ridic șablonul drept în sus']], 80, { m: 21 }, 78);
const FIXARE = [
  { k: 'fier', e: '🧺', l: 'după uscare', x: 170, y: 140, m: 90 },
  { k: 'fierb', w: 'fierul de călcat: doar adultul', l: 'pe dos, după instrucțiuni', box: true, bg: '#fee2e2', m: 21, x: 430, y: 140 },
];
const CERAMICA = [
  { k: 'lut', e: '🏺', l: 'lut modelat și ars', x: 130, y: 120, m: 90 },
  { k: 'corn', w: 'angoba: lut lichid colorat', l: 'turnată dintr-un corn', box: true, bg: '#fde68a', m: 21, x: 420, y: 90 },
  { k: 'cocos', e: '🐓', l: 'cocoșul de Horezu', x: 420, y: 230, m: 80 },
  { k: 'cul', w: 'roșcat, crem, verde, albastru, maro', m: 18, x: 312, y: 350, c: '#fde68a' },
];
const CANA = [
  { k: 'cana', e: '☕', l: 'pictez doar pe exterior', x: 170, y: 140, m: 110 },
  ...coloanaCuv([['cn1', 'markere pentru ceramică'], ['cn2', 'două degete sub buză'], ['cn3', 'cuptorul: doar adultul']], 70, { m: 21 }, 80, 440),
];
const CHENAR_PAS = coloanaCuv([['cp1', '1. câte un motiv în fiecare colț'], ['cp2', '2. unul la mijlocul fiecărei laturi'], ['cp3', '3. golurile, împărțite egal']], 100, { m: 22 }, 90);
const PROBA = [
  { k: 'pata', e: '💧', l: 'prea multă vopsea', x: 170, y: 150, m: 90, tai: true },
  { k: 'proba', w: 'proba: pe o pânză veche', box: true, bg: '#bbf7d0', m: 22, x: 440, y: 150 },
];
const OGLINDA = [
  { k: 'og1', w: 'R', l: 'pe ștampilă', box: true, bg: '#fde68a', m: 60, x: 200, y: 150 },
  { k: 'og2', w: 'Я', l: 'pe tricou: în oglindă', box: true, bg: '#e0f2fe', m: 60, x: 424, y: 150 },
];
const CAPCANE = coloanaCuv([['cc1', 'ștampila imprimă în oglindă'], ['cc2', 'guașa iese la spălare'], ['cc3', 'desenul ud se mânjește']], 100, { m: 24, bg: '#fee2e2' }, 90);
const FARFURIE = coloanaCuv([['ff1', 'fond: crem'], ['ff2', 'în mijloc: un cocoș stilizat'], ['ff3', 'chenar: valuri și spirale'], ['ff4', 'culori: maro, verde, albastru']], 80, { m: 22, bg: '#fef3c7' }, 78);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Anul trecut ai stilizat forme și ai imprimat desene. Azi folosim aceste tehnici ca să decorăm un tricou, o sacoșă de pânză și o farfurie: obiecte unicat, făcute de noi.', s: { obiecte: OBIECTE } },
  { c: 'B', poza: 'arata', t: 'Arta decorativă înfrumusețează obiectele pe care le folosim în fiecare zi. Un decor bun se potrivește cu obiectul: pe o sacoșă, un chenar de frunze, pe o farfurie, o floare în mijloc.' },
  { c: 'C', poza: 'gandeste', t: 'Și de unde pornesc? Nu știu ce să desenez.' },
  { c: 'B', poza: 'arata', t: 'Pornim de la un motiv decorativ, o formă simplă. O floare adevărată are multe detalii, așa că o stilizăm, adică o simplificăm. Păstrăm doar petalele mari și mijlocul.', s: { obiecte: STILIZARE } },
  { c: 'B', q: { text: 'Când simplificăm o floare și păstrăm doar formele mari, o...', var: ['stilizăm', 'copiem exact', 'ștergem'], corect: 'stilizăm', bine: 'Corect! Forma stilizată e simplă, ușor de repetat și de recunoscut.', rau: 'A simplifica o formă, păstrând doar ce e important, înseamnă a o stiliza.' }, s: { obiecte: cu(STILIZARE, 'stil', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Motivele populare de pe ii, covoare și ștergare sunt de mai multe feluri. Unele sunt geometrice, altele sunt vegetale, adică din lumea plantelor. Mai sunt motive cu animale și motive ale cerului, ca soarele și steaua.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Bradul, frunza și floarea sunt motive...', var: ['vegetale', 'geometrice', 'cu animale'], corect: 'vegetale', bine: 'Bravo! Ele vin din lumea plantelor, deci sunt motive vegetale.', rau: 'Bradul, frunza și floarea sunt plante, deci sunt motive vegetale. Rombul și spirala sunt geometrice.' }, s: { obiecte: cu(FELURI, 'fv', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Motivele se așază după un ritm. La repetiție, același motiv revine la distanțe egale. La alternanță, două motive vin pe rând. Așa ia naștere un model.', s: { obiecte: RITM } },
  { c: 'B', poza: 'arata', t: 'Chenarul, numit și bordură, merge de jur împrejurul marginii. Motivul central stă în mijloc și atrage privirea. O farfurie poate avea și chenar, și motiv central.', s: { obiecte: CHENAR } },
  { c: 'B', q: { text: 'Frunzele puse de jur împrejurul marginii formează...', var: ['un chenar', 'un motiv central', 'o pată'], corect: 'un chenar', bine: 'Corect! Chenarul, sau bordura, înconjoară marginea și încadrează decorul.', rau: 'Motivele de pe margine, de jur împrejur, formează un chenar. Motivul central stă în mijloc.' }, s: { obiecte: CHENAR.map((o) => (o.k === 'centru' ? o : { ...o, lumina: true })) } },
  { c: 'B', poza: 'arata', t: 'Un motiv simetric are două jumătăți la fel, ca aripile fluturelui. Îl obținem ușor: pliem hârtia în două, desenăm jumătate de motiv lângă pliu și decupăm cu foarfeca cu vârf rotunjit. Când deschidem, motivul e simetric.', s: { obiecte: SIMETRIE } },
  { c: 'B', poza: 'arata', t: 'Pe textile folosim culori pentru textile sau markere textile, netoxice. Tricoul se spală și se usucă înainte. Înăuntru punem un carton, iar masa o acoperim cu ziare. Purtăm un șorț sau o cămașă veche.', s: { obiecte: TEXTIL } },
  { c: 'B', poza: 'arata', t: 'Ștampila o putem face singuri: decupăm un motiv dintr-un burete subțire, cu foarfeca cu vârf rotunjit, și îl lipim pe un capac. Ștampila din cartof o scobește un adult, pentru că se lucrează cu cuțitul.', s: { obiecte: STAMPILA } },
  { c: 'B', poza: 'arata', t: 'Șablonul este un carton din care am decupat motivul. Îl ținem bine apăsat și tamponăm vopseaua prin gol, cu un burete aproape uscat. La sfârșit ridicăm șablonul drept în sus.', s: { obiecte: SABLON } },
  { c: 'B', poza: 'arata', t: 'După ce vopseaua s-a uscat, un adult calcă desenul pe dos, cu fierul de călcat, cum scrie pe ambalajul culorilor. Căldura fixează culoarea, ca să nu iasă la spălare.', s: { obiecte: FIXARE } },
  { c: 'B', q: { text: 'De ce calcă adultul tricoul pictat, după ce s-a uscat?', var: ['să fixeze culoarea', 'să-l usuce', 'să-l coloreze'], corect: 'să fixeze culoarea', bine: 'Corect! Căldura fixează culoarea. Fierul e fierbinte, așa că îl folosește doar adultul.', rau: 'Tricoul e deja uscat. Călcatul fixează culoarea, ca să nu iasă la spălare, și îl face un adult.' }, s: { obiecte: cu(FIXARE, 'fierb', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ceramica este lut modelat și ars în cuptor, la foc mare, ca să devină tare. Olarul modelează vasul pe roata olarului. La Horezu, olarii pun pe vas lut lichid colorat, numit angobă, pe care îl lasă să curgă dintr-un corn, ca dintr-o pâlnie.', s: { obiecte: CERAMICA } },
  { c: 'B', q: { text: 'Cum se numește lutul lichid colorat cu care decorează olarii din Horezu?', var: ['angobă', 'acuarelă', 'aracet'], corect: 'angobă', bine: 'Bravo! Angoba curge din corn și desenează cocoși, spirale și flori pe fondul crem.', rau: 'Lutul lichid colorat se numește angobă. Olarii îl lasă să curgă dintr-un corn.' }, s: { obiecte: cu(CERAMICA, 'corn', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Noi pictăm pe o cană sau o farfurie albă, cu markere pentru ceramică. Pictăm doar pe exterior, la cel puțin două degete sub buza cănii, unde punem gura. Dacă markerele se fixează la cuptor, cana o pune în cuptor un adult.', s: { obiecte: CANA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Exersăm întâi pe hârtie, nu pe material. Desenăm conturul sacoșei la mărimea ei reală și încercăm acolo motivele și ritmul lor.', s: { obiecte: [{ k: 'sacosa', e: '👜', l: 'întâi pe hârtie', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am făcut un chenar de frunze, dar la colț nu a mai încăput frunza și am înghesuit-o.' },
  { c: 'B', poza: 'arata', t: 'Chenarul îl începem din colțuri. Punem întâi câte un motiv în fiecare colț, apoi câte unul la mijlocul fiecărei laturi. Golurile rămase le împărțim în mod egal.', s: { obiecte: CHENAR_PAS } },
  { c: 'B', q: { text: 'Cu ce începem un chenar, ca să nu înghesuim motivele?', var: ['cu colțurile', 'cu mijlocul foii', 'la întâmplare'], corect: 'cu colțurile', bine: 'Corect! Colțurile și mijloacele laturilor ne arată cum împărțim locul rămas.', rau: 'Începem cu colțurile, apoi mijlocul laturilor. Așa motivele se împart egal și nu se înghesuie.' }, s: { obiecte: cu(CHENAR_PAS, 'cp1', { lumina: true, bg: '#fde68a' }) } },
  { c: 'C', poza: 'gandeste', t: 'Am ștampilat de două ori în același loc și s-a întins o pată.' },
  { c: 'B', poza: 'arata', t: 'Ștampila a avut prea multă vopsea și s-a mișcat. Luăm puțină vopsea, întinsă pe o farfurie, apăsăm o singură dată și ridicăm drept. Facem întâi o probă pe o bucată de pânză veche.', s: { obiecte: PROBA } },
  { c: 'B', q: { text: 'Unde încercăm întâi ștampila nouă?', var: ['pe o pânză veche', 'direct pe tricou', 'pe mânecă'], corect: 'pe o pânză veche', bine: 'Bravo! Proba ne arată câtă vopsea trebuie și cât de tare apăsăm.', rau: 'Facem întâi o probă pe o pânză veche. Așa nu stricăm tricoul dacă ies pete.' }, s: { obiecte: cu(PROBA, 'proba', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ștampila imprimă în oglindă. Ce e în dreapta pe ștampilă apare în stânga pe tricou. Literele și motivele nesimetrice le decupăm întoarse pe ștampilă.', s: { obiecte: OGLINDA } },
  { c: 'B', q: { text: 'Decupezi pe ștampilă litera R, scrisă normal. Cum apare pe tricou?', var: ['întoarsă, în oglindă', 'la fel', 'mai mare'], corect: 'întoarsă, în oglindă', bine: 'Corect! Ștampila imprimă ca o oglindă. De aceea litera se decupează întoarsă.', rau: 'Ștampila imprimă în oglindă, deci litera iese întoarsă. O decupăm întoarsă de la început.' }, s: { obiecte: cu(OGLINDA, 'og2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: culoarea nepotrivită. Guașa obișnuită iese de pe tricou la prima spălare. Pe textile folosim culori textile, iar pe ceramică, markere pentru ceramică.', s: { obiecte: cu(CAPCANE, 'cc2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: desenul ud se mânjește. Dacă îl atingem sau îndoim tricoul prea devreme, vopseaua se întinde. Lăsăm lucrarea întinsă pe masă până se usucă de tot.', s: { obiecte: cu(CAPCANE, 'cc3', { lumina: true }) } },
  { c: 'B', q: { text: 'Vrei să pictezi un tricou pe care îl speli des. Ce culori alegi?', var: ['culori textile', 'guașă', 'acuarele'], corect: 'culori textile', bine: 'Bravo! Culorile textile, fixate la călcat de un adult, rezistă la spălare.', rau: 'Guașa și acuarelele ies la spălare. Pe tricou folosim culori textile.' }, s: { obiecte: CAPCANE } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem o farfurie decorativă în stilul Horezu, pe o farfurie albă. Desenăm întâi ușor, cu creionul, un cerc în mijloc și un chenar pe margine. Apoi pictăm cu markere pentru ceramică.', s: { obiecte: FARFURIE } },
  { c: 'C', poza: 'bucuros', t: 'În mijloc am pictat un cocoș stilizat, cu coada din spirale. Pe margine am făcut un chenar de valuri verzi și albastre!', s: { obiecte: cu(FARFURIE, ['ff2', 'ff3'], { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Superb! Farfuria e decorativă, deci nu mâncăm din ea, ci o agățăm pe perete, ca la Horezu. Dacă trebuie fixată la cuptor, o coace un adult. La sfârșit închidem markerele și curățăm masa.', s: { obiecte: [{ k: 'final', e: '🍽️', l: 'farfuria în stilul Horezu', x: 312, y: 160, m: 140 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre decorarea obiectelor.', s: { obiecte: [], card: { titlu: '⭐ Decorăm', randuri: ['Motivul e o formă stilizată: geometrică, vegetală sau cu animale.', 'Motivele se repetă, alternează, fac un chenar sau stau în centru.', 'Pe textile: culori textile, carton înăuntru, ștampilă sau șablon.', 'Ștampila imprimă în oglindă, deci facem întâi o probă.', 'Fierul de călcat, cuțitul și cuptorul rămân la adult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Alegem un motiv stilizat, îl așezăm cu ritm și folosim culori potrivite. Fierul de călcat și cuptorul le folosește adultul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Forma simplă de la care pornește un decor se numește...', null, 'motiv', ['chenar', 'șablon'], 'Motivul e forma care se repetă în decor.'),
    b('🔥 Cine folosește fierul de călcat și cuptorul?', 'Cine folosește fierul de călcat și cuptorul?', 'un adult', ['copilul singur', 'colegul de bancă'], 'Ce e fierbinte folosește doar adultul.'),
    b('Floare, frunză, floare, frunză. Această așezare este...', null, 'alternanță', ['repetiție', 'chenar'], 'La alternanță, două motive vin pe rând.'),
    // mediu
    e('Rombul, zig-zagul și spirala sunt motive...', null, 'geometrice', ['vegetale', 'cu animale'], 'Motivele geometrice sunt linii și forme din geometrie.'),
    e('🏺 Lutul lichid colorat de la Horezu se numește...', 'Cum se numește lutul lichid colorat de la Horezu?', 'angobă', ['guașă', 'aracet'], 'Olarii lasă angoba să curgă dintr-un corn.'),
    e('La șablon, vopseaua ajunge pe material doar prin...', null, 'golul decupat', ['spatele cartonului', 'marginea mesei'], 'Șablonul acoperă tot, în afară de motivul decupat.'),
    // de gândire
    e('O ștampilă imprimă desenul...', null, 'în oglindă', ['mai mare', 'în altă culoare'], 'Ce e în dreapta pe ștampilă apare în stânga pe material.'),
    e('Chenarul tău nu a încăput la colț. Data viitoare începi cu...', null, 'colțurile', ['mijlocul foii', 'o pată'], 'Întâi colțurile, apoi mijlocul laturilor, apoi golurile.'),
  ];
}
