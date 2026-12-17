// Arte vizuale și abilități practice, clasa a II-a: desenul stilizat (forme simplificate, ca în motivele
// populare) și gravura sigură pentru copii: zgâriem tușul de pe ceară, imprimăm polistirenul apăsat. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-stilizare-gravura', titlu: 'Desenul: stilizare și gravură', icon: '🖋️', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-stilizare-gravura'] };
export const CAPITOLE = ['Pornim', 'Stilizarea', 'Gravura pe ceară', 'Gravura din polistiren', 'Regula'];

const forma = (k, w, l, x, y = 250) => ({ k, w, l, box: true, m: 44, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi desenăm în două feluri noi: stilizăm formele și facem o gravură, adică un desen zgâriat.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'A stiliza înseamnă a simplifica. Păstrăm doar ce e important dintr-un lucru și îl desenăm cu linii și forme simple, geometrice.' },
  { c: 'B', poza: 'arata', t: 'Un brad stilizat devine un triunghi peste un bețișor. Soarele devine un cerc cu raze drepte. O floare devine un cerc cu petale ovale.', s: { obiecte: [...rand([['brad', '🌲'], ['soare', '☀️'], ['floare', '🌼']], 100, { m: 80 }), forma('bradS', '▲', 'brad stilizat', 156), forma('soareS', '✳', 'soare stilizat', 312), forma('floareS', '✿', 'floare stilizată', 468)] } },
  { c: 'C', poza: 'gandeste', t: 'Unde găsesc desene stilizate?' },
  { c: 'B', poza: 'arata', t: 'Pe ia românească, pe covoare și pe ouăle încondeiate! Meșterii populari au stilizat cocoși, brazi, stele și flori și au făcut din ele modele frumoase.', s: { obiecte: rand([['ia', '👚', 'ia'], ['covor', '🧶', 'covorul'], ['ou', '🥚', 'oul încondeiat']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce înseamnă a stiliza un desen?', var: ['a-l simplifica', 'a-l șterge', 'a-l rupe'], corect: 'a-l simplifica', bine: 'Corect! Păstrăm doar forma importantă, cu linii simple.', rau: 'A stiliza înseamnă a simplifica: păstrăm doar ce e important.' } },
  { c: 'B', q: { text: '🌲 Un brad stilizat seamănă cu...', rostit: 'Cu ce formă seamănă un brad stilizat?', var: ['un triunghi', 'un cerc', 'o pată'], corect: 'un triunghi', bine: 'Bravo! Bradul stilizat e un triunghi pe un bețișor.', rau: 'Bradul stilizat seamănă cu un triunghi.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Gravura este un desen zgâriat sau adâncit într-o suprafață. Gravorii adevărați lucrează cu unelte speciale. Noi folosim o metodă sigură, fără unelte ascuțite.' },
  { c: 'B', poza: 'arata', t: 'Întâi colorăm toată foaia de carton cu creioane cerate, în pete vii. Apoi o acoperim cu tuș negru și o lăsăm să se usuce.', s: { obiecte: coloanaCuv([['g1', '1. Colorăm cartonul cu ceară'], ['g2', '2. Acoperim totul cu tuș negru'], ['g3', '3. Zgâriem desenul']], 110) } },
  { c: 'B', poza: 'arata', t: 'La urmă zgâriem desenul cu coada unei pensule sau cu un bețișor de lemn. Sub negru apar liniile colorate, ca niște artificii!', s: { obiecte: [{ k: 'artificii', e: '🎆', x: 312, y: 150, m: 140, lumina: true }] } },
  { c: 'C', poza: 'bucuros', t: 'Am zgâriat o pisică și are blana în toate culorile!' },
  { c: 'B', q: { text: 'Cu ce zgâriem desenul de pe ceară?', var: ['coada pensulei', 'un cuțit', 'o foarfecă'], corect: 'coada pensulei', bine: 'Corect! Coada pensulei zgârie tușul fără să ne rănim.', rau: 'Zgâriem cu coada pensulei sau cu un bețișor de lemn, nu cu unelte ascuțite.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Altă gravură: luăm o tăviță curată de polistiren și desenăm pe ea apăsând cu un creion bont. Liniile rămân adâncite, dar nu facem găuri.', s: { obiecte: rand([['tavita', '⬜', 'tăviță de polistiren'], ['creion', '✏️', 'creion bont']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Întindem culoare pe tăviță cu o rolă, punem deasupra o foaie și o apăsăm ușor cu palma. Ridicăm foaia: liniile adâncite au rămas albe, pe un fond colorat!' },
  { c: 'B', poza: 'arata', t: 'Atenție: imaginea iese întoarsă, ca în oglindă. Dacă vrem să scriem un cuvânt, îl scriem pe tăviță de la dreapta la stânga, cu literele întoarse.', s: { obiecte: [{ k: 'oglinda', e: '🪞', x: 312, y: 110, m: 90 }, { k: 'cuvT', w: 'ƎЯAOƧ', l: 'pe tăviță', box: true, m: 36, x: 170, y: 260 }, { k: 'cuv', w: 'SOARE', l: 'pe foaie', box: true, m: 36, x: 454, y: 260 }] } },
  { c: 'B', q: { text: 'Am imprimat gravura din polistiren. Cum iese imaginea?', var: ['ca în oglindă', 'de două ori mai mare', 'fără culoare'], corect: 'ca în oglindă', bine: 'Bravo! Gravura imprimată iese întoarsă, ca în oglindă.', rau: 'La imprimare, imaginea se întoarce, ca în oglindă.' } },
  { c: 'B', q: { text: 'Ce culoare au pe foaie liniile adâncite în polistiren?', var: ['rămân albe', 'sunt negre', 'sunt aurii'], corect: 'rămân albe', bine: 'Corect! Rola nu ajunge în liniile adâncite, așa că ele rămân albe.', rau: 'Culoarea nu intră în liniile adâncite, așa că pe foaie ele rămân albe.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: stilizăm ca să simplificăm forma. Gravura o facem zgâriind sau apăsând, fără unelte ascuțite.', s: { obiecte: [], card: { titlu: '⭐ Stilizare și gravură', randuri: ['Stilizăm: simplificăm forma', 'Modele stilizate: ia, covoare, ouă încondeiate', 'Gravura pe ceară: zgâriem tușul negru', 'Gravura din polistiren iese ca în oglindă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'A stiliza înseamnă a simplifica. Gravura e un desen zgâriat sau apăsat: pe ceară zgâriem tușul, polistirenul îl apăsăm și îl imprimăm.' });
  return [
    e('Desenul simplificat, cu forme geometrice, este un desen...', null, 'stilizat', ['șters', 'pătat']),
    e('🥚 Unde găsim modele stilizate?', 'Unde găsim modele stilizate?', 'pe ouăle încondeiate', ['în nori', 'în supă']),
    e('Gravura este un desen...', null, 'zgâriat sau adâncit', ['lipit cu clei', 'cusut cu ața']),
    e('Peste ceara colorată întindem...', null, 'tuș negru', ['apă', 'lipici']),
    e('Pe tăvița de polistiren desenăm apăsând cu...', null, 'un creion bont', ['un cui', 'un cuțit']),
    e('Imaginea imprimată din polistiren iese...', null, 'ca în oglindă', ['neschimbată', 'cu susul în jos']),
  ];
}
