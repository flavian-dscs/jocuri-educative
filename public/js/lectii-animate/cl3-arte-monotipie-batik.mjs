// Arte vizuale și abilități practice, clasa a III-a: monotipia (pictăm pe o placă netedă și imprimăm o singură
// dată, în oglindă) și batikul (ceara oprește vopseaua; batik pe hârtie; ouăle încondeiate). Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-monotipie-batik', titlu: 'Monotipia și batikul', icon: '🖼️', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-monotipie-batik'] };
export const CAPITOLE = ['Pornim', 'Monotipia', 'Batikul', 'Ceara la noi', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi învățăm două tehnici cu nume ciudate: monotipia și batikul. Una face o singură imprimare, cealaltă se joacă cu ceara.' },
  { c: 'C', poza: 'gandeste', t: 'Monotipie? Sună ca numele unui dinozaur!' },
  { c: 'B', poza: 'bucuros', t: 'Ha! Mono înseamnă unu. Monotipia este o imprimare care iese o singură dată. A doua oară nu mai iese la fel.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Avem nevoie de o suprafață netedă: o folie groasă de plastic sau o placă de plexiglas. Pictăm pe ea repede, cu guașă sau tempera groasă, cât culoarea e încă udă.', s: { obiecte: rand([['placa', '🔲', 'placă netedă'], ['culoare', '🎨', 'culoare groasă'], ['hartie', '📄', 'hârtie']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Așezăm peste pictură o foaie de hârtie, o apăsăm cu palma și o ridicăm încet, de la un colț. Culoarea a trecut de pe placă pe foaie!', s: { obiecte: coloanaCuv([['p1', 'Pictăm pe placă, repede'], ['p2', 'Punem foaia și apăsăm'], ['p3', 'Ridicăm foaia de la un colț']], 110, {}, 80) } },
  { c: 'B', poza: 'arata', t: 'Petele se lățesc și capătă texturi pe care nu le poți picta cu pensula. Iar imaginea iese întoarsă, ca în oglindă.' },
  { c: 'B', q: { text: 'De câte ori putem imprima la fel aceeași monotipie?', var: ['o singură dată', 'de zece ori', 'de o sută de ori'], corect: 'o singură dată', bine: 'Corect! Mono înseamnă unu: o singură imprimare.', rau: 'Monotipia iese la fel o singură dată. Pe placă rămâne prea puțină culoare pentru a doua.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă scriu numele meu pe placă?' },
  { c: 'B', poza: 'arata', t: 'Atunci pe foaie se va citi de la dreapta la stânga. De aceea, literele le scriem pe placă întoarse, ca în oglindă.', s: { obiecte: [{ k: 'oglinda', w: 'ERAOS', l: 'scris pe placă, întors', box: true, m: 44, x: 200, y: 150 }, { k: 'foaie', w: 'SOARE', l: 'citit pe foaie', box: true, bg: '#fde68a', m: 44, x: 424, y: 150 }] } },
  { c: 'B', q: { text: 'Cum iese imaginea la monotipie?', var: ['ca în oglindă', 'exact la fel', 'tăiată în două'], corect: 'ca în oglindă', bine: 'Bravo! Ce e în stânga pe placă ajunge în dreapta pe foaie.', rau: 'Foaia se pune peste placă, așa că imaginea iese întoarsă, ca în oglindă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Batikul este o tehnică veche de vopsire a pânzei, venită din Indonezia. Meșterii desenează pe pânză cu ceară topită, apoi pun pânza în vopsea.', s: { obiecte: rand([['ceara', '🕯️', 'ceară'], ['panza', '🧣', 'pânză'], ['vopsea', '🪣', 'vopsea']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Vopseaua colorează pânza peste tot, în afară de locurile acoperite cu ceară. La urmă ceara se îndepărtează, iar desenul apare deschis, pe fond colorat.' },
  { c: 'B', poza: 'arata', t: 'Ceara fierbinte arde, așa că batikul pe pânză îl face doar un adult. Noi facem un batik pe hârtie, fără pericol: desenăm cu creioane cerate și pictăm peste ele cu acuarelă.', s: { obiecte: coloanaCuv([['b1', 'Desenăm apăsat cu creioane cerate'], ['b2', 'Pictăm peste tot cu acuarelă'], ['b3', 'Desenul apare ca prin magie']], 110, {}, 80) } },
  { c: 'B', poza: 'arata', t: 'Ceara respinge apa. Acuarela colorează hârtia, dar alunecă de pe liniile de ceară. Desenul ascuns iese la iveală!' },
  { c: 'C', poza: 'bucuros', t: 'Am desenat cu ceară albă un fulg de nea, apoi am pictat albastru peste el. Fulgul a apărut alb!', s: { obiecte: [{ k: 'fulg', e: '❄️', x: 312, y: 150, m: 130, lumina: true }] } },
  { c: 'B', q: { text: 'De ce nu se colorează liniile de ceară?', var: ['ceara respinge apa', 'ceara e invizibilă', 'ceara e lipicioasă'], corect: 'ceara respinge apa', bine: 'Corect! Acuarela are multă apă, iar ceara n-o lasă să intre.', rau: 'Ceara respinge apa, așa că acuarela alunecă de pe liniile de ceară.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Știi unde se folosește la noi aceeași idee? La ouăle încondeiate! Meșterii desenează pe ou cu ceară topită, cu un bețișor numit chișiță, apoi pun oul în vopsea.', s: { obiecte: rand([['ou', '🥚', 'ou'], ['chisita', '🖊️', 'chișiță'], ['ceara2', '🕯️', 'ceară']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Pentru mai multe culori, meșterul repetă: ceară, vopsea galbenă, iar ceară, vopsea roșie, la urmă neagră. Apoi un adult topește ceara lângă flacără, iar modelul apare în toate culorile.', s: { obiecte: [{ k: 'c1', w: 'galben', box: true, bg: '#facc15', c: '#1f2937', m: 26, x: 150, y: 160 }, { k: 'c2', w: 'roșu', box: true, bg: '#dc2626', c: '#ffffff', m: 26, x: 312, y: 160 }, { k: 'c3', w: 'negru', box: true, bg: '#111827', c: '#ffffff', m: 26, x: 474, y: 160 }] } },
  { c: 'B', q: { text: 'Ce au în comun batikul și ouăle încondeiate?', var: ['folosesc ceara', 'folosesc nisipul', 'folosesc sfoara'], corect: 'folosesc ceara', bine: 'Bravo! În ambele, ceara păstrează desenul neatins de vopsea.', rau: 'Și la batik, și la ouăle încondeiate, ceara acoperă desenul, iar vopseaua colorează restul.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la monotipie culoarea trece de pe placă pe hârtie, iar la batik ceara păstrează desenul neatins.', s: { obiecte: [], card: { titlu: '⭐ Monotipia și batikul', randuri: ['Monotipia: pictăm pe o placă și imprimăm o singură dată', 'Imaginea iese ca în oglindă', 'Batikul: ceara oprește vopseaua', 'Ouăle încondeiate: ceară cu chișița, apoi vopsea', 'Cu ceara fierbinte lucrează doar un adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Monotipia: o singură imprimare, ca în oglindă. Batikul: ceara acoperă desenul, iar vopseaua colorează restul.' });
  return [
    e('Mono înseamnă...', null, 'unu', ['mulți', 'culoare']),
    e('O monotipie o putem imprima la fel...', null, 'o singură dată', ['de multe ori']),
    e('La monotipie, imaginea iese...', null, 'ca în oglindă', ['la fel', 'mai mare']),
    e('La batik, ce oprește vopseaua?', null, 'ceara', ['apa', 'sarea']),
    e('🥚 Ouăle încondeiate se decorează cu...', 'Cu ce se decorează ouăle încondeiate?', 'ceară și vopsea', ['lipici și sclipici', 'pix și creion']),
    e('Cu ceara fierbinte lucrează...', null, 'doar un adult', ['orice copil', 'nimeni']),
  ];
}
