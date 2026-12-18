// Științe ale naturii, clasa a III-a: Grupele de animale (I) – nevertebrate (insectele: trei părți ale corpului, șase picioare, antene; păianjenul nu e insectă), pești (solzi, înotătoare, branhii, icre) și amfibieni (piele umedă, mormolocul cu branhii, adultul cu plămâni). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-insecte-pesti-amfibieni', titlu: 'Grupele de animale: insecte, pești, amfibieni', icon: '🐞', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-grupe-animale-nevertebrate-pesti-amfibieni'] };
export const CAPITOLE = ['Pornim', 'Insectele', 'Peștii', 'Amfibienii', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const GRUPE = [
  et('g0', 'ANIMALE', 312, 50, '#e5e7eb', 28),
  et('g1', 'fără coloană: nevertebrate', 170, 130, '#fde68a'),
  et('g2', 'cu coloană: vertebrate', 454, 130, '#bbf7d0'),
  { k: 'g1e', e: '🐞🐌🪱', x: 170, y: 230, m: 54 },
  { k: 'g2e', e: '🐟🐸🐦', x: 454, y: 230, m: 54 },
];
const INSECTA = [
  { k: 'in', e: '🐜', x: 200, y: 170, m: 170 },
  et('i1', 'cap cu 2 antene', 470, 80), et('i2', 'torace cu 6 picioare', 470, 170), et('i3', 'abdomen', 470, 260),
];
const PESTE = [
  { k: 'pe', e: '🐟', x: 200, y: 170, m: 170 },
  et('p1', 'corp acoperit cu solzi', 470, 70, '#bfdbfe'), et('p2', 'înotătoare', 470, 140, '#bfdbfe'), et('p3', 'respiră prin branhii', 470, 210, '#bfdbfe'), et('p4', 'depun icre', 470, 280, '#bfdbfe'),
];
const BROASCA = rand([['b1', '🥚', 'ouă în apă'], ['b2', '〰️', 'mormolocul: branhii'], ['b3', '🐸', 'broasca: plămâni']], 160, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Pe Pământ trăiesc atât de multe animale, încât oamenii de știință le-au împărțit în grupe. Azi cunoaștem trei grupe: insectele, peștii și amfibienii.' },
  { c: 'C', poza: 'gandeste', t: 'Și după ce le împart în grupe?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi ne uităm dacă au coloană vertebrală, adică șira spinării. Gărgărița, melcul și râma nu au: ele sunt nevertebrate. Peștele, broasca și pasărea au coloană: sunt vertebrate.', s: { obiecte: GRUPE } },
  { c: 'B', poza: 'arata', t: 'Cele mai multe nevertebrate sunt insecte. Corpul unei insecte are trei părți: capul, toracele și abdomenul. Pe cap are două antene, iar pe torace, șase picioare. Multe insecte au și aripi.', s: { obiecte: INSECTA } },
  { c: 'B', poza: 'arata', t: 'Albina, fluturele, furnica, gărgărița și lăcusta sunt insecte. Păianjenul nu este insectă: are opt picioare și corpul din două părți.', s: { obiecte: rand([['x1', '🐝', 'albina'], ['x2', '🦋', 'fluturele'], ['x3', '🐞', 'gărgărița'], ['x4', '🕷️', 'păianjenul: nu']], 150, { m: 72 }) } },
  { c: 'B', q: { text: 'Câte picioare are o insectă?', var: ['șase', 'opt', 'patru'], corect: 'șase', bine: 'Bravo! Toate insectele au șase picioare, prinse de torace.', rau: 'Insectele au șase picioare. Opt picioare are păianjenul, care nu este insectă.' }, s: { obiecte: INSECTA } },
  { c: 'B', q: { text: 'Care dintre aceste animale NU este insectă?', rostit: 'Care dintre aceste animale nu este insectă?', var: ['păianjenul', 'albina', 'furnica'], corect: 'păianjenul', bine: 'Corect! Păianjenul are opt picioare, deci nu este insectă.', rau: 'Albina și furnica au șase picioare. Păianjenul are opt, deci nu e insectă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Peștii sunt vertebrate care trăiesc numai în apă. Corpul lor alungit e acoperit cu solzi. Înoată cu ajutorul înotătoarelor și respiră prin branhii aerul dizolvat în apă. Femelele depun ouă mici, numite icre.', s: { obiecte: PESTE } },
  { c: 'B', poza: 'arata', t: 'În râurile și lacurile noastre trăiesc crapul, știuca, somnul și păstrăvul. În Marea Neagră trăiesc scrumbia, hamsia și calcanul.', s: { obiecte: rand([['r1', '🐟', 'crapul'], ['r2', '🐠', 'păstrăvul'], ['r3', '🐡', 'calcanul']], 150, { m: 84 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și delfinul? El trăiește tot în mare.' },
  { c: 'B', poza: 'arata', t: 'Bună întrebare! Delfinul trăiește în mare, dar nu este pește. Respiră cu plămâni și iese la suprafață după aer. Despre grupa lui vorbim data viitoare.', s: { obiecte: [{ k: 'de', e: '🐬', l: 'delfinul: nu e pește', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Prin ce respiră peștii?', var: ['prin branhii', 'prin plămâni', 'prin solzi'], corect: 'prin branhii', bine: 'Bravo! Branhiile iau aerul care e dizolvat în apă.', rau: 'Peștii respiră prin branhii. Solzii le acoperă corpul.' }, s: { obiecte: PESTE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Amfibienii își duc viața și în apă, și pe uscat. Pielea lor e goală, fără solzi, și mereu umedă. Broasca, salamandra și tritonul sunt amfibieni.', s: { obiecte: rand([['m1', '🐸', 'broasca'], ['m2', '🦎', 'salamandra'], ['m3', '💧', 'piele umedă']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Broasca depune ouăle în apă. Din ou iese un mormoloc, cu coadă și branhii, ca un pește mic. Apoi îi cresc picioarele, coada dispare și apar plămânii. Broasca adultă respiră prin plămâni și prin piele.', s: { obiecte: BROASCA } },
  { c: 'B', q: { text: 'Cum se numește puiul broaștei?', var: ['mormoloc', 'omidă', 'icră'], corect: 'mormoloc', bine: 'Corect! Mormolocul trăiește în apă și respiră prin branhii, ca peștii.', rau: 'Puiul broaștei este mormolocul. Omida este puiul fluturelui.' }, s: { obiecte: BROASCA } },
  { c: 'C', poza: 'bucuros', t: 'Deci broasca e pește când e mică și animal de uscat când crește?' },
  { c: 'B', poza: 'arata', t: 'Seamănă cu un pește doar ca formă. Broasca e amfibian toată viața, dar se transformă mult în timp ce crește. Și de aceea are nevoie de apă curată, ca să-și crească puii.' },
  { c: 'B', q: { text: 'Care animal este amfibian?', var: ['salamandra', 'șopârla', 'știuca'], corect: 'salamandra', bine: 'Bravo! Salamandra are pielea umedă și fără solzi și își începe viața în apă.', rau: 'Știuca e pește, iar șopârla are solzi. Salamandra, cu pielea umedă, e amfibian.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte trei grupe de animale și semnele lor.', s: { obiecte: [], card: { titlu: '⭐ Insecte, pești, amfibieni', randuri: ['Insectele: trei părți ale corpului, șase picioare, două antene.', 'Peștii: solzi, înotătoare, respiră prin branhii, depun icre.', 'Amfibienii: piele umedă, ouă în apă; mormolocul devine broască.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Insectele au șase picioare. Peștii au solzi și branhii. Amfibienii au pielea umedă și trăiesc și în apă, și pe uscat.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care animal este insectă?', 'gărgărița', ['păianjenul', 'râma']),
    e('Din câte părți e format corpul unei insecte?', 'trei', ['două', 'cinci']),
    e('Cum se numesc ouăle peștilor?', 'icre', ['mormoloci', 'crisalide'], 'Peștii depun ouă mici, numite icre.'),
    e('Care animal este pește?', 'păstrăvul', ['delfinul', 'tritonul'], 'Delfinul respiră cu plămâni, tritonul e amfibian. Păstrăvul e pește.'),
    e('Cum este pielea amfibienilor?', 'umedă, fără solzi', ['acoperită cu pene', 'acoperită cu blană'], 'Amfibienii au pielea goală și umedă.'),
    e('Prin ce respiră broasca adultă?', 'plămâni și piele', ['doar branhii', 'antene'], 'Mormolocul are branhii. Broasca adultă respiră prin plămâni și prin piele.'),
  ];
}
