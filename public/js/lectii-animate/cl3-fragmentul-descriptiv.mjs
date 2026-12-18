// Limba și literatura română, clasa a III-a: fragmentul descriptiv dintr-un text narativ – povestirea se
// oprește și ne arată cum arată un loc sau o ființă; cuvintele care arată cum sunt lucrurile, comparațiile
// cu „ca”, ordinea descrierii (de la întreg la amănunte, ca o cameră de filmat); ilustrăm fragmentul.
// Merge mai departe de cl2-descriem. Text original: „În poiană”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-fragmentul-descriptiv', titlu: 'Fragmentul descriptiv: cum arată locurile și ființele', icon: '🏞️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-fragmentul-descriptiv'] };
export const CAPITOLE = ['Pornim', 'Povestim sau descriem?', 'Cuvinte și comparații', 'În ordine', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'În poiană', x: 312, y: 36, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Dimineața, Andrei și bunicul au urcat spre poiană.'],
    ['r1', 'Poiana era ca un covor verde, presărat cu flori galbene.'],
    ['r2', 'La margine, brazii înalți stăteau drepți ca niște soldați.'],
    ['r3', 'Printre ierburi, un pârâu limpede șopotea încet.'],
    ['r4', 'Pe o piatră, o șopârlă verde, cu ochi mici, stătea la soare.'],
    ['r5', 'Bunicul a scos merele din rucsac și s-au așezat la umbră.'],
  ], 85, { m: 16 }, 50),
];
const DESCRIERE = ['r1', 'r2', 'r3', 'r4'];
const lumina = (chei, bg = '#fde68a') => cu(TEXT, chei, { lumina: true, bg });
const INSUSIRI = [
  { k: 'a1', w: 'covor verde', box: true, bg: '#bbf7d0', m: 24, x: 170, y: 90 },
  { k: 'a2', w: 'flori galbene', box: true, bg: '#fde68a', m: 24, x: 454, y: 90 },
  { k: 'a3', w: 'brazi înalți', box: true, bg: '#bbf7d0', m: 24, x: 170, y: 200 },
  { k: 'a4', w: 'pârâu limpede', box: true, bg: '#bfdbfe', m: 24, x: 454, y: 200 },
  { k: 'a5', w: 'șopârlă verde', box: true, bg: '#bbf7d0', m: 24, x: 170, y: 310 },
  { k: 'a6', w: 'ochi mici', box: true, bg: '#e2e8f0', m: 24, x: 454, y: 310 },
];
const COMPARATII = [
  { k: 'c1', w: 'poiana ca un covor verde', box: true, bg: '#fef3c7', m: 24, x: 312, y: 110 },
  { k: 'c2', w: 'brazii ca niște soldați', box: true, bg: '#fef3c7', m: 24, x: 312, y: 220 },
  { k: 'ce', e: '🌲💂', x: 312, y: 325, m: 60 },
];
const CAMERA = [
  { k: 'o1', e: '🏞️', l: 'poiana întreagă', x: 90, y: 160, m: 80 },
  { k: 'o2', e: '🌲', l: 'marginea', x: 236, y: 160, m: 80 },
  { k: 'o3', e: '💧', l: 'pârâul', x: 382, y: 160, m: 80 },
  { k: 'o4', e: '🦎', l: 'șopârla', x: 528, y: 160, m: 80 },
  { k: 'sag', w: 'de la întreg la amănunte ➜', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 320 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Uneori, o poveste se oprește din alergat și ne arată un loc sau o ființă, ca într-o fotografie. Azi învățăm să recunoaștem aceste fragmente.' },
  { c: 'B', poza: 'arata', t: 'Ascultă: În poiană. Dimineața, Andrei și bunicul au urcat spre poiană. Poiana era ca un covor verde, presărat cu flori galbene. La margine, brazii înalți stăteau drepți ca niște soldați. Printre ierburi, un pârâu limpede șopotea încet. Pe o piatră, o șopârlă verde, cu ochi mici, stătea la soare. Bunicul a scos merele din rucsac și s-au așezat la umbră.', s: { obiecte: TEXT } },
  { c: 'C', poza: 'bucuros', t: 'Parcă văd poiana cu ochii mei! Și aud pârâul.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul și ultimul rând ne spun ce fac personajele: au urcat, au scos merele, s-au așezat. Aici povestitorul povestește.', s: { obiecte: lumina(['r0', 'r5'], '#bfdbfe') } },
  { c: 'B', poza: 'arata', t: 'Rândurile din mijloc nu spun ce fac Andrei și bunicul. Ne arată cum arată poiana. Acesta este un fragment descriptiv: o bucată de text care descrie.', s: { obiecte: lumina(DESCRIERE) } },
  { c: 'B', q: { text: 'Care propoziție descrie?', rostit: null, var: ['Brazii erau înalți.', 'Bunicul a scos merele.'], corect: 'Brazii erau înalți.', bine: 'Bravo! Ne arată cum erau brazii, nu ce a făcut cineva.', rau: 'Bunicul a scos merele spune o acțiune. Brazii erau înalți ne arată cum arătau brazii.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În descriere găsim multe cuvinte care arată cum sunt lucrurile și ființele: covor verde, flori galbene, brazi înalți, pârâu limpede, șopârlă verde, ochi mici.', s: { obiecte: INSUSIRI } },
  { c: 'B', q: { text: 'Cum era pârâul?', rostit: null, var: ['limpede', 'tulbure', 'înghețat'], corect: 'limpede', bine: 'Corect! Un pârâu limpede are apa curată, prin care vezi pietrele.', rau: 'Al patrulea rând: un pârâu limpede șopotea încet.' }, s: { obiecte: lumina('r3') } },
  { c: 'B', poza: 'arata', t: 'Descrierea folosește și comparații, cu ajutorul cuvântului ca. Poiana era ca un covor verde. Brazii stăteau drepți ca niște soldați.', s: { obiecte: COMPARATII } },
  { c: 'B', q: { text: 'Cu ce sunt comparați brazii?', rostit: null, var: ['cu niște soldați', 'cu un covor', 'cu niște flori'], corect: 'cu niște soldați', bine: 'Bravo! Stau drepți, în rând, ca niște soldați.', rau: 'Al treilea rând: brazii stăteau drepți ca niște soldați.' } },
  { c: 'C', poza: 'gandeste', t: 'Și pârâul șopotea, ca un om care vorbește încet!' },
  { c: 'B', poza: 'bucuros', t: 'Bine ai observat! Scriitorul îi dă pârâului o faptă de om, ca să-l auzim mai bine.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'O descriere bună are ordine. Ca o cameră de filmat: întâi arată poiana întreagă, apoi marginea cu brazii, apoi pârâul din iarbă, iar la sfârșit o șopârlă mică, pe o piatră.', s: { obiecte: CAMERA } },
  { c: 'B', q: { text: 'Ce aflăm despre șopârlă?', rostit: null, var: ['verde, cu ochi mici', 'e mare și albastră', 'doarme în copac'], corect: 'verde, cu ochi mici', bine: 'Perfect! Și ființele se descriu: culoarea, ochii, ce fac.', rau: 'Al cincilea rând: o șopârlă verde, cu ochi mici, stătea la soare.' }, s: { obiecte: lumina('r4') } },
  { c: 'C', poza: 'bucuros', t: 'Acum pot să desenez poiana doar din cuvinte: covorul verde, brazii, pârâul și șopârla!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce este fragmentul descriptiv.', s: { obiecte: [], card: { titlu: '⭐ Fragmentul descriptiv', randuri: ['Ne arată cum arată un loc sau o ființă.', 'Are cuvinte care arată cum sunt lucrurile: înalt, limpede.', 'Folosește comparații: ca un covor verde.', 'Merge în ordine: de la întreg la amănunte.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fragmentul descriptiv ne arată cum arată un loc sau o ființă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce ne arată un fragment descriptiv?', null, 'cum arată ceva', ['ce s-a întâmplat', 'cine a scris textul']),
    e('Marea era albastră ca cerul. Ce găsim în propoziție?', null, 'o comparație', ['un dialog', 'o întrebare'], 'Cuvântul ca ne arată comparația.'),
    e('Care propoziție descrie?', null, 'Frunzele erau aurii.', ['Ana a alergat acasă.', 'Tata a deschis ușa.']),
    e('Pisica avea blana moale și ochii verzi. Ce descrie propoziția?', null, 'o ființă', ['un loc', 'o acțiune']),
    e('Care cuvânt arată cum este ceva?', null, 'înalt', ['aleargă', 'casă'], 'Căutăm cuvântul care arată o însușire.'),
    e('În ce ordine poate merge o descriere?', null, 'întâi întregul, apoi amănuntele', ['la întâmplare', 'doar sfârșitul']),
  ];
}
