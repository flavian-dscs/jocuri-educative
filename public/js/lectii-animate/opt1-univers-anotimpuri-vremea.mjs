// Opțional „Start în aventura cunoașterii Universului”, clasa I: Anotimpurile și vremea – de ce e frig iarna și cald vara,
// cum se pregătesc plantele și animalele, calendarul naturii. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-univers-anotimpuri-vremea', titlu: 'Anotimpurile și vremea: cum se adaptează plantele și animalele', icon: '🍂', clasa: 1, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-aventura-universului-anotimpurile-si-vremea'] };
export const CAPITOLE = ['Pornim', 'Vremea', 'Cald și frig', 'Plante și animale', 'Calendarul naturii', 'Regula'];

const ANOT = rand([['pr', '🌸', 'primăvara'], ['va', '☀️', 'vara'], ['to', '🍂', 'toamna'], ['ia', '⛄', 'iarna']], 150, { m: 90 });
const VREMEA = rand([['soare', '☀️', 'soare'], ['nori', '☁️', 'nori'], ['ploaie', '🌧️', 'ploaie'], ['vant', '💨', 'vânt'], ['ninge', '❄️', 'ninsoare']], 150, { m: 72 });
const casa = (k) => ({ k, e: '🏡', x: 312, y: 300, m: 80 });
const VARA = [{ k: 'soareSus', e: '☀️', l: 'sus pe cer', x: 312, y: 50, m: 80 }, casa('casa'), { k: 'raze', w: '↓ ↓ ↓', x: 312, y: 170, m: 50, c: '#fde047' }];
const IARNA = [{ k: 'soareJos', e: '🌤️', l: 'jos pe cer', x: 80, y: 230, m: 70 }, casa('casa'), { k: 'raze', w: '→', x: 190, y: 260, m: 50, c: '#fde047' }, { k: 'fulg', e: '❄️', x: 480, y: 120, m: 60 }];
const ZILE = ['L', 'M', 'M', 'J', 'V'];
const VREMEA_ZILEI = ['☀️', '☁️', '🌧️', '☀️', '❄️'];
const CALENDAR = ZILE.flatMap((z, i) => [
  { k: `z${i}`, w: z, box: true, m: 24, bg: '#e0f2fe', x: 104 + i * 104, y: 110 },
  { k: `v${i}`, e: VREMEA_ZILEI[i], x: 104 + i * 104, y: 210, m: 60 },
]);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm de ce iarna este frig, iar vara este cald, și cum se pregătesc plantele și animalele.' },
  { c: 'C', poza: 'bucuros', t: 'Eu iubesc iarna pentru zăpadă și vara pentru vacanță!' },
  { c: 'B', poza: 'arata', t: 'Anul are patru anotimpuri: primăvara, vara, toamna și iarna. Ele vin mereu unul după altul.', s: { obiecte: ANOT } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Vremea ne spune cum este afară azi: cu soare, cu nori, cu ploaie, cu vânt sau cu ninsoare.', s: { obiecte: VREMEA } },
  { c: 'B', poza: 'arata', t: 'Vremea se poate schimba de la o zi la alta, chiar și de dimineață până seara. Un anotimp ține însă trei luni.' },
  { c: 'B', q: { text: 'Afară cad fulgi albi și reci. Ce vreme este?', var: ['ninge', 'plouă', 'e soare'], corect: 'ninge', bine: 'Corect! Fulgii albi și reci sunt fulgi de zăpadă: ninge.', rau: 'Când cad fulgi albi și reci, spunem că ninge.' } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar de ce este frig iarna și cald vara?', s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Vara, Soarele urcă sus pe cer, iar ziua este lungă. Razele lui încălzesc mult pământul.', s: { obiecte: VARA } },
  { c: 'B', poza: 'arata', t: 'Iarna, Soarele stă jos pe cer, iar ziua este scurtă. Pământul primește mai puțină căldură, așa că este frig.', s: { obiecte: IARNA } },
  { c: 'B', poza: 'arata', t: 'Asta se întâmplă pentru că Pământul este puțin înclinat, în timp ce face înconjurul Soarelui. Un drum întreg în jurul Soarelui durează un an.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 312, y: 170, m: 90 }, { k: 'drum', w: '◯', x: 312, y: 170, m: 260, c: '#bfdbfe' }, { k: 'glob', e: '🌍', x: 470, y: 120, m: 60 }] } },
  { c: 'B', q: { text: 'De ce este cald vara?', var: ['Soarele e sus pe cer și ziua e lungă', 'Soarele crește vara', 'vântul e mereu cald'], corect: 'Soarele e sus pe cer și ziua e lungă', bine: 'Bravo! Vara, Soarele urcă sus și ne încălzește multe ore.', rau: 'Soarele nu crește. Vara, el urcă mai sus pe cer și ziua durează mai mult, de aceea e cald.' }, s: { obiecte: VARA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Plantele și animalele simt schimbarea anotimpurilor. Toamna, berzele și rândunelele pleacă în țările calde, iar primăvara se întorc.', s: { obiecte: [{ k: 'pasari', e: '🐦 🐦 🐦', l: 'păsări călătoare', x: 200, y: 150, m: 60 }, { k: 'sageata', w: '→', x: 360, y: 150, m: 50, c: '#fef9c3' }, { k: 'cald', e: '🌴', l: 'țările calde', x: 480, y: 150, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Veverița strânge alune și ghinde pentru iarnă. Ursul doarme aproape toată iarna, în bârlogul lui.', s: { obiecte: rand([['veverita', '🐿️', 'veverița'], ['alune', '🌰', 'provizii'], ['urs', '🐻', 'ursul doarme']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Iarna, multor animale le crește o blană mai deasă, care le ține de cald. Iar toamna, multor copaci le cad frunzele.', s: { obiecte: rand([['iepure', '🐇', 'blană deasă'], ['copac', '🍂', 'frunze căzute']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Plantele caută lumina. O plantă pusă lângă fereastră își apleacă frunzele spre lumină.', s: { obiecte: [{ k: 'fereastra', e: '🪟', l: 'lumina', x: 180, y: 150, m: 110 }, { k: 'planta', e: '🪴', x: 420, y: 170, m: 110 }] } },
  { c: 'B', q: { text: 'Ce face veverița toamna?', var: ['strânge hrană pentru iarnă', 'pleacă în țările calde', 'își pierde blana'], corect: 'strânge hrană pentru iarnă', bine: 'Corect! Veverița își face provizii de alune și ghinde.', rau: 'Păsările călătoare pleacă în țările calde. Veverița rămâne și strânge hrană pentru iarnă.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Unde pleacă berzele toamna?', var: ['în țările calde', 'în bârlog', 'sub zăpadă'], corect: 'în țările calde', bine: 'Bravo! Berzele zboară spre țările calde și se întorc primăvara.', rau: 'În bârlog doarme ursul. Berzele zboară toamna spre țările calde.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Hai să facem un calendar al naturii! În fiecare zi, te uiți pe fereastră și desenezi vremea: un soare, un nor, o picătură de ploaie sau un fulg.', s: { obiecte: CALENDAR } },
  { c: 'C', poza: 'bucuros', t: 'Și la sfârșitul săptămânii număr câte zile cu soare au fost!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Poți nota și ce vezi în natură: frunze căzute, muguri, păsări care pleacă sau care se întorc.' },
  { c: 'B', q: { text: 'Ce desenezi în calendarul naturii într-o zi cu ploaie?', var: ['o picătură de ploaie', 'un soare', 'un fulg de nea'], corect: 'o picătură de ploaie', bine: 'Perfect! Pentru ploaie desenăm o picătură sau un nor cu ploaie.', rau: 'Soarele e pentru zilele senine, fulgul pentru ninsoare. Pentru ploaie desenăm o picătură.' } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre anotimpuri și vreme!', s: { obiecte: [], card: { titlu: '⭐ Anotimpurile și vremea', randuri: ['Vara, Soarele e sus și ziua e lungă: e cald.', 'Iarna, Soarele e jos și ziua e scurtă: e frig.', 'Berzele pleacă, ursul doarme, veverița strânge hrană.', 'Plantele se apleacă spre lumină.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Vara, Soarele e sus și ziua e lungă. Iarna, Soarele e jos și ziua e scurtă. Animalele se pregătesc pentru iarnă.' });
  return [
    e('Câte anotimpuri are anul?', 'patru', ['două', 'șase']),
    e('Iarna, ziua este...', 'scurtă', ['lungă', 'cât un an']),
    e('Vara, Soarele urcă...', 'sus pe cer', ['sub pământ', 'jos de tot']),
    e('Ce animal doarme aproape toată iarna?', 'ursul', ['vrabia', 'veverița']),
    e('Toamna, multor copaci...', 'le cad frunzele', ['le cresc flori', 'le cresc fructe noi']),
    e('Primăvara, berzele...', 'se întorc din țările calde', ['pleacă la Polul Nord', 'dorm în bârlog']),
    e('O plantă de lângă fereastră se apleacă spre...', 'lumină', ['perete', 'podea']),
    e('Cerul e acoperit și cad picături de apă. Ce vreme este?', 'plouă', ['ninge', 'e senin']),
    e('Iarna, multe animale au blana...', 'mai deasă', ['mai subțire', 'albastră']),
  ];
}
