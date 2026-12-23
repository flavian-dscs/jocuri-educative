// Ora de fotbal (opțional), clasa a II-a: rolurile în joc, îndeplinite prin rotație: responsabilul de grupă (conduce
// grupa, are grijă de materiale; ceilalți îl ascultă), arbitrul (conduce jocul, e imparțial), arbitrul de linie
// (ridică stegulețul când mingea iese din teren), scorerul (notează și anunță scorul), componentul echipei;
// comportamentul în concurs: comunicare civilizată, medierea conflictelor, acceptarea deciziilor arbitrului,
// încurajarea coechipierilor și felicitarea adversarilor. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt2-fotbal-roluri-arbitru', titlu: 'Rolurile în joc și respectul pentru arbitru', icon: '🧑‍⚖️', clasa: 2, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['2-ora-de-fotbal-roluri-arbitru'] };
export const CAPITOLE = ['Pornim', 'Rolurile', 'Arbitrii și scorerul', 'Cum ne purtăm', 'Regula'];

const ROLURI = rand([['resp', '🧢', 'responsabil de grupă'], ['arb', '🧑‍⚖️', 'arbitru'], ['lin', '🚩', 'arbitru de linie'], ['sco', '📋', 'scorer']], 170, { m: 70 });
const SARCINI = coloanaCuv([
  ['s1', 'arbitrul: conduce jocul, fluieră'],
  ['s2', 'arbitrul de linie: ridică stegulețul'],
  ['s3', 'scorerul: notează golurile și scorul'],
], 110, { m: 24 }, 75);
const PURTARE = coloanaCuv([
  ['p1', 'vorbim frumos, fără jigniri'],
  ['p2', 'acceptăm decizia arbitrului'],
  ['p3', 'ne încurajăm coechipierii'],
  ['p4', 'felicităm adversarii la final'],
], 90, { m: 24 }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. La ora de fotbal nu suntem doar jucători. Pe rând, fiecare poate fi responsabil de grupă, arbitru, arbitru de linie sau scorer.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Rolurile se schimbă prin rotație: azi ești jucător, data viitoare ești arbitru. Așa învățăm cu toții să conducem și să ascultăm.' },

  // Rolurile
  { cap: 1, c: 'B', poza: 'arata', t: 'Responsabilul de grupă conduce grupa la încălzire și la exerciții, după indicațiile profesorului. Are grijă de mingi și de jaloane. Ceilalți din grupă îl ascultă.', s: { obiecte: cu(ROLURI, 'resp', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face responsabilul de grupă?', var: ['conduce grupa și are grijă de materiale', 'marchează toate golurile', 'stă pe bancă'], corect: 'conduce grupa și are grijă de materiale', bine: 'Corect! Și vorbește frumos cu colegii.', rau: 'Responsabilul de grupă conduce grupa la exerciții și are grijă de mingi și jaloane.' } },
  { c: 'B', poza: 'arata', t: 'Un responsabil bun dă indicații clare și politicoase. Un coleg bun îl ascultă, chiar dacă azi e altcineva la conducere. Mâine poate fi rândul lui.' },
  { c: 'C', poza: 'gandeste', t: 'Deci când sunt responsabil, vorbesc frumos, iar când nu sunt, ascult!' },
  { c: 'B', q: { text: 'De ce se schimbă rolurile prin rotație?', var: ['ca fiecare să încerce toate rolurile', 'ca să conducă mereu același', 'ca să nu mai jucăm'], corect: 'ca fiecare să încerce toate rolurile', bine: 'Bravo! Toți învățăm și să conducem, și să ascultăm.', rau: 'Prin rotație, fiecare elev ajunge pe rând în fiecare rol.' } },

  // Arbitrii și scorerul
  { cap: 2, c: 'B', poza: 'arata', t: 'Arbitrul conduce jocul. Fluieră faulturile, arată cine repune mingea și cine bate loviturile. El e imparțial: nu ține cu nicio echipă, nici cu prietenii lui.', s: { obiecte: cu(SARCINI, 's1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Arbitrul de linie stă pe marginea terenului. Când mingea iese peste linie, ridică stegulețul ca să-l anunțe pe arbitru. Scorerul notează golurile și anunță scorul.', s: { obiecte: cu(SARCINI, ['s2', 's3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face arbitrul de linie când mingea iese din teren?', var: ['ridică stegulețul', 'șutează mingea', 'notează scorul'], corect: 'ridică stegulețul', bine: 'Corect! Așa îl ajută pe arbitru.', rau: 'Arbitrul de linie ridică stegulețul când mingea iese din teren.' } },
  { c: 'B', q: { text: 'Cine notează golurile și scorul?', var: ['scorerul', 'portarul', 'arbitrul de linie'], corect: 'scorerul', bine: 'Bravo! Scorerul ține socoteala meciului.', rau: 'Scorerul notează golurile și anunță scorul.' } },
  { c: 'B', poza: 'arata', t: 'Acceptăm deciziile arbitrilor, chiar și când nu ne plac. Și arbitrul poate greși, dar nu ne certăm cu el. Dacă e nevoie, căpitanul întreabă politicos.' },
  { c: 'B', q: { text: 'Arbitrul a dat o decizie care nu-ți place. Ce faci?', var: ['o accept și joc mai departe', 'mă cert cu el', 'plec de pe teren'], corect: 'o accept și joc mai departe', bine: 'Corect! Fără un arbitru respectat nu există joc.', rau: 'Acceptăm decizia arbitrului și jucăm mai departe.' } },

  // Cum ne purtăm
  { cap: 3, c: 'B', poza: 'arata', t: 'În concurs vorbim frumos, fără jigniri și fără porecle. Ne încurajăm coechipierii, mai ales când greșesc: „Nu-i nimic, data viitoare!”', s: { obiecte: cu(PURTARE, ['p1', 'p3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă doi colegi se ceartă, îi ajutăm să se liniștească. Îi ascultăm pe amândoi, căutăm împreună o soluție corectă, iar dacă nu reușim, chemăm profesorul. Asta înseamnă să mediezi un conflict.' },
  { c: 'B', q: { text: 'Doi colegi se ceartă pe minge. Ce faci?', var: ['îi liniștesc și îi ascult pe amândoi', 'țin cu prietenul meu', 'mă cert și eu'], corect: 'îi liniștesc și îi ascult pe amândoi', bine: 'Bravo! Așa se mediază un conflict.', rau: 'Îi liniștim, îi ascultăm pe amândoi și căutăm o soluție. Dacă nu merge, chemăm profesorul.' } },
  { c: 'B', poza: 'bucuros', t: 'La final, indiferent de scor, dăm mâna cu adversarii și îi felicităm. Am câștigat? Nu râdem de ei. Am pierdut? Nu ne supărăm: învățăm.', s: { obiecte: cu(PURTARE, 'p4', { lumina: true }) } },
  { c: 'B', q: { text: 'Meciul s-a terminat și ai pierdut. Ce faci?', var: ['felicit adversarii', 'plec supărat', 'spun că au trișat'], corect: 'felicit adversarii', bine: 'Corect! Așa face un sportiv adevărat.', rau: 'La final felicităm adversarii, indiferent de scor.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte rolurile și regulile de purtare.', s: { obiecte: [], card: { titlu: '⭐ Rolurile în joc', randuri: ['Rolurile se schimbă prin rotație', 'Responsabilul conduce, ceilalți ascultă', 'Arbitrul fluieră, arbitrul de linie ridică stegulețul', 'Scorerul notează scorul', 'Acceptăm decizia, ne încurajăm, felicităm adversarii'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Rolurile se schimbă prin rotație. Responsabilul de grupă conduce grupa, arbitrul conduce jocul și e imparțial, arbitrul de linie ridică stegulețul, scorerul notează scorul. Acceptăm deciziile, ne încurajăm și felicităm adversarii.' });
  return [
    e('Arbitrul care nu ține cu nicio echipă este...', null, 'imparțial', ['grăbit', 'supărat']),
    e('🚩 Stegulețul îl ridică...', 'Cine ridică stegulețul?', 'arbitrul de linie', ['scorerul', 'portarul']),
    e('📋 Scorerul...', 'Ce face scorerul?', 'notează scorul', ['fluieră faulturile', 'apără poarta']),
    e('Rolurile se schimbă prin...', null, 'rotație', ['ceartă', 'noroc']),
    e('La final, adversarii îi...', null, 'felicităm', ['ironizăm', 'ignorăm']),
    e('Decizia arbitrului o...', null, 'acceptăm', ['contestăm urlând', 'ignorăm']),
  ];
}
