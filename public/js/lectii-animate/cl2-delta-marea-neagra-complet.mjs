// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Delta Dunării și Marea Neagră. Fluviul (Dunărea
// izvorăște din Germania și trece prin zece țări); cele trei brațe (Chilia: cel mai lung, cu cea mai multă apă; Sulina: cel
// mai scurt, îndreptat pentru vapoare; Sfântu Gheorghe: cel mai vechi, cu cotituri); delta crește cu mâlul adus de fluviu;
// a doua deltă din Europa, după a Volgăi; rezervație a biosferei și patrimoniu mondial; Tulcea, poarta deltei; viața în
// deltă: stuful și plaurul, pelicanul comun și cel creț (punga e o plasă, nu un coș; pescuiesc în grup; păsări călătoare),
// cormoranul, egreta, stârcul, somnul, morunul; Marea Neagră: apă sărată, dar mai puțin decât oceanele, experimentul cu
// sarea, plaja, portul Constanța, hamsia, calcanul, midiile, căluțul de mare; capcanele (delfinul nu e pește, apa de mare nu
// potolește setea, meduzele nu le atingem, steagurile de pe plajă). Varianta De bază: cl2-delta-marea-neagra. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-delta-marea-neagra-complet', baza: 'cl2-delta-marea-neagra', titlu: 'Delta Dunării și Marea Neagră', icon: '🌊', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-delta-marea-neagra'] };
export const CAPITOLE = ['Pornim', 'Delta Dunării', 'Viața în deltă', 'Marea Neagră', 'Capcane', 'Regula'];

const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, m, x, y, bg });
const ob = (k, e, l, x, y, m = 80, alt = {}) => ({ k, e, l, x, y, m, ...alt });
const sir = (e, n) => Array.from({ length: Math.ceil(n / 5) }, (_, i) => e.repeat(Math.min(5, n - i * 5))).join(' ');

// harta simplă: Dunărea se desface în trei brațe (de sus în jos: nord, mijloc, sud) care ajung la mare
const HARTA = [
  et('du', 'Dunărea', 90, 200, '#bfdbfe', 24),
  { k: 's1', w: '↗', x: 180, y: 140, m: 36 }, { k: 's2', w: '➜', x: 180, y: 200, m: 36 }, { k: 's3', w: '↘', x: 180, y: 260, m: 36 },
  et('b1', 'Chilia: cel mai lung', 330, 90, '#bbf7d0'), et('b2', 'Sulina: cel mai scurt', 330, 200, '#bbf7d0'), et('b3', 'Sfântu Gheorghe: cel mai vechi', 330, 310, '#bbf7d0'),
  et('ma', '🌊 Marea Neagră', 540, 200, '#93c5fd', 22),
];
const harta = (chei) => cu(HARTA, chei, { lumina: true });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi facem o călătorie lungă: urmăm Dunărea prin deltă, până în Marea Neagră, și cercetăm tot ce trăiește acolo.' },
  { c: 'C', poza: 'bucuros', t: 'Iau binoclul! Vreau să văd pelicani.' },
  { c: 'B', poza: 'arata', t: 'Mai întâi, ce este Dunărea? Este un fluviu, adică o apă curgătoare mare, care se varsă direct în mare. Dunărea izvorăște din Germania și trece prin zece țări, printre care și România.', s: { obiecte: [ob('fl', '🏞️', 'fluviul Dunărea', 200, 150, 120), { k: 'fs', w: '➜', x: 340, y: 150, m: 44 }, ob('fm', '🌊', 'marea', 460, 150, 110)] } },
  { c: 'B', q: { text: 'Ce este Dunărea?', var: ['un fluviu', 'un lac', 'o mare'], corect: 'un fluviu', bine: 'Bravo! Dunărea este un fluviu: o apă curgătoare mare, care se varsă în mare.', rau: 'Lacul are apă stătătoare. Dunărea curge și se varsă în mare: este un fluviu.' } },

  // Delta Dunării
  { cap: 1, c: 'B', poza: 'arata', t: 'Aproape de mare, Dunărea se desface în trei brațe. Chilia este cel mai lung și duce cea mai multă apă. Sulina este cel mai scurt și a fost îndreptat pentru vapoare. Sfântu Gheorghe este cel mai vechi și face multe cotituri.', s: { obiecte: harta(['b1', 'b2', 'b3']) } },
  { c: 'B', poza: 'arata', t: 'Între brațe se întinde Delta Dunării: un ținut cu canale, lacuri, bălți și stuf. Delta crește încet spre mare, pentru că Dunărea aduce mereu mâl și nisip.', s: { obiecte: HARTA, creta: ['Delta Dunării'], cretaY: 375 } },
  { c: 'B', poza: 'arata', t: 'Delta Dunării este a doua deltă ca mărime din Europa, după delta fluviului Volga. Ea este o rezervație a biosferei: plantele și animalele de aici sunt ocrotite de lege. Face parte și din patrimoniul mondial, adică e o comoară a întregii lumi.', s: { obiecte: [ob('rz', '🛡️', 'rezervație a biosferei', 312, 150, 120)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Orașul Tulcea este numit poarta deltei. De acolo pornești cu vaporul sau cu barca. Prin deltă sunt puține drumuri, așa că se circulă mai ales pe apă.', s: { obiecte: rand([['t1', '🏙️', 'Tulcea'], ['t2', '🚢', 'vaporul'], ['t3', '🛶', 'barca']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Care braț al Dunării este cel mai lung?', var: ['Chilia', 'Sulina', 'Sfântu Gheorghe'], corect: 'Chilia', bine: 'Corect! Chilia este cel mai lung braț și duce cea mai multă apă.', rau: 'Sulina este cel mai scurt braț, iar Sfântu Gheorghe cel mai vechi. Cel mai lung este Chilia.' }, s: { obiecte: HARTA } },

  // Viața în deltă
  { cap: 2, c: 'B', poza: 'arata', t: 'Stuful acoperă întinderi uriașe în deltă. Uneori rădăcinile lui se împletesc cu pământ și formează insule care plutesc, numite plaur. Pe plaur își fac cuiburile multe păsări.', s: { obiecte: [ob('pl', '🌾', 'plaur: insulă plutitoare', 312, 140, 120), et('pw', 'apă', 312, 290, '#bfdbfe', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc? Pelicanul ține peștii în punga de sub cioc, ca într-un coș, și îi mănâncă mai târziu.' },
  { c: 'B', poza: 'arata', t: 'Mulți cred asta, dar nu e așa! Punga îi folosește ca o plasă: prinde peștele cu apă cu tot, scurge apa și înghite peștele. Pelicanii pescuiesc adesea în grup: împing peștii spre apa mică.', s: { obiecte: [ob('pe', '🐦', 'pelicanul', 200, 150, 110), ob('ps', '🐟', 'plasa: prinde și scurge apa', 434, 160, 70)] } },
  { c: 'B', q: { text: 'La ce îi folosește pelicanului punga de sub cioc?', var: ['ca plasă de pescuit', 'ca să păstreze hrana', 'ca să cânte'], corect: 'ca plasă de pescuit', bine: 'Bravo! Cu punga prinde peștele, scurge apa și apoi îl înghite.', rau: 'Punga nu e un coș de păstrat mâncarea. Este o plasă: prinde peștele, scurge apa, apoi pelicanul îl înghite.' } },
  { c: 'B', poza: 'arata', t: 'În deltă trăiesc două feluri de pelicani: pelicanul comun și pelicanul creț. Sunt păsări călătoare: vin primăvara, își cresc puii și pleacă toamna spre țări mai calde.', s: { obiecte: rand([['pc1', '🐦', 'pelicanul comun'], ['pc2', '🐦', 'pelicanul creț']], 160, { m: 100 }) } },
  { c: 'B', q: { text: 'Pe un lac din deltă stăteau 9 pelicani. Au mai venit 6. Câți pelicani sunt acum?', rostit: 'Pe un lac din deltă stăteau nouă pelicani. Au mai venit șase. Câți pelicani sunt acum?', var: [15, 14, 16], corect: 15, bine: 'Corect! Nouă plus șase egal cincisprezece pelicani: trei grupe de câte cinci.', rau: 'Numără pe grupe de câte cinci: nouă și încă unu fac zece, apoi încă cinci. Nouă plus șase egal cincisprezece.' }, s: { obiecte: [{ k: 'pg1', e: sir('🐦', 9), l: 'stăteau', x: 312, y: 80, m: 44 }, { k: 'pg2', e: sir('🐦', 6), l: 'au venit', x: 312, y: 190, m: 44 }], creta: ['9 + 6 = ?'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'Cormoranul se scufundă după pești, apoi stă pe o creangă cu aripile desfăcute, ca să le usuce la soare. Egreta și stârcul pândesc nemișcați în apa mică.', s: { obiecte: rand([['co', '🐦', 'cormoranul'], ['eg', '🐦', 'egreta'], ['sc', '🐦', 'stârcul']], 160, { m: 90 }), creta: [] } },
  { c: 'B', q: { text: 'Ce pasăre își usucă aripile la soare după ce se scufundă?', var: ['cormoranul', 'pelicanul', 'lebăda'], corect: 'cormoranul', bine: 'Bravo! Cormoranul stă cu aripile desfăcute, ca niște rufe întinse la uscat.', rau: 'Cormoranul se scufundă după pești, apoi își usucă aripile desfăcute la soare.' } },
  { c: 'B', poza: 'arata', t: 'În apele deltei trăiesc crapul, știuca și somnul, un pește mare, cu mustăți lungi. Morunul, un pește uriaș, vine din mare în Dunăre ca să-și depună icrele. El este ocrotit.', s: { obiecte: rand([['f1', '🐟', 'crapul'], ['f2', '🐟', 'știuca'], ['f3', '🐟', 'somnul'], ['f4', '🐟', 'morunul']], 160, { m: 70 }) } },

  // Marea Neagră
  { cap: 3, c: 'B', poza: 'arata', t: 'Dunărea se varsă în Marea Neagră. Apa mării este sărată, dar mai puțin sărată decât apa oceanelor. Asta pentru că multe râuri și fluvii îi aduc apă dulce.', s: { obiecte: [ob('m1', '🏞️', 'apă dulce', 190, 150, 100), { k: 'ms', w: '➜', x: 312, y: 150, m: 44 }, ob('m2', '🌊', 'apă sărată', 434, 150, 110)] } },
  { c: 'B', poza: 'arata', t: 'Facem un experiment. Punem puțină apă de mare într-o farfurie, la soare. Apa se evaporă, adică se transformă în vapori și pleacă în aer. Pe fundul farfuriei rămân cristale albe de sare.', s: { obiecte: [ob('x1', '🍽️', 'apă de mare', 150, 150, 90), ob('x2', '☀️', 'apa se evaporă', 312, 150, 90), ob('x3', '🧂', 'rămâne sarea', 474, 150, 90)] } },
  { c: 'B', q: { text: 'Ce rămâne în farfurie după ce apa mării se evaporă?', var: ['sarea', 'nisipul', 'zahărul'], corect: 'sarea', bine: 'Corect! Apa pleacă în aer, iar sarea rămâne pe fundul farfuriei.', rau: 'Apa mării are sare în ea. Când apa se evaporă, sarea rămâne în farfurie.' } },
  { c: 'B', poza: 'arata', t: 'Pe litoralul nostru sunt plaje cu nisip, amestecat cu bucățele de scoici. Constanța este cel mai mare port al țării: aici vin vapoare din toată lumea.', s: { obiecte: rand([['c1', '🏖️', 'plaja'], ['c2', '🐚', 'scoici sfărâmate'], ['c3', '🚢', 'portul Constanța']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'În Marea Neagră trăiesc pești ca hamsia, stavridul și calcanul, care e lat și turtit. Pe stânci se prind midiile, niște scoici negre. Trăiește aici chiar și căluțul de mare!', s: { obiecte: [...rand([['n1', '🐟', 'hamsia'], ['n2', '🐟', 'calcanul'], ['n3', '🐚', 'midiile']], 130, { m: 70 }), et('n4', 'și căluțul de mare', 312, 290, '#e9d5ff', 24)] } },

  // Capcane
  { cap: 4, c: 'B', poza: 'arata', t: 'Prima capcană: delfinul nu este pește. El respiră aer cu plămâni, printr-o nară din creștetul capului. Puii lui se nasc vii și sug lapte de la mama lor.', s: { obiecte: [ob('d1', '🐬', 'delfinul: respiră aer', 312, 150, 130)] } },
  { c: 'B', q: { text: 'De ce iese delfinul la suprafața apei?', var: ['ca să ia aer', 'ca să bea apă', 'ca să se usuce'], corect: 'ca să ia aer', bine: 'Bravo! Delfinul respiră cu plămâni, ca noi, de aceea iese să ia aer.', rau: 'Delfinul nu are branhii, ca peștii. Respiră cu plămâni, așa că iese la suprafață să ia aer.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: apa mării nu potolește setea, din cauza sării. La plajă luăm cu noi apă de băut. Meduzele nu le atingem, nici pe cele de pe nisip, pentru că unele pot înțepa ușor pielea.', s: { obiecte: [ob('a1', '🌊', 'nu se bea', 190, 150, 100), ob('a2', '💧', 'apă de băut', 434, 150, 100)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: steagul de pe plajă. Steagul verde înseamnă că putem intra în apă. Cel galben înseamnă că trebuie să fim atenți. Cel roșu înseamnă că nu intrăm deloc. Și mereu intrăm doar cu un adult.', s: { obiecte: [et('sv', 'verde: putem intra', 140, 150, '#bbf7d0', 22), et('sg', 'galben: atenție', 312, 150, '#fde68a', 22), et('sr', 'roșu: nu intrăm', 484, 150, '#fecaca', 22)] } },
  { c: 'B', q: { text: 'Pe plajă flutură steagul roșu. Ce facem?', var: ['nu intrăm în apă', 'înotăm departe', 'intrăm doar puțin'], corect: 'nu intrăm în apă', bine: 'Corect! Steagul roșu înseamnă pericol: azi nu intrăm deloc în apă.', rau: 'Steagul roșu înseamnă că intrarea în apă e interzisă. Nu intrăm deloc.' } },
  { c: 'C', poza: 'bucuros', t: 'Din deltă și de la mare iau cu mine doar fotografii și amintiri. Gunoiul îl duc înapoi.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am descoperit în călătoria noastră.', s: { obiecte: [], card: { titlu: '⭐ Delta și Marea Neagră', randuri: ['Dunărea este un fluviu: se varsă în Marea Neagră prin trei brațe.', 'Brațele: Chilia, Sulina și Sfântu Gheorghe.', 'Delta: stuf, plaur, canale; pelicani, cormorani, pești.', 'Delta este o rezervație a biosferei, ocrotită de lege.', 'Marea Neagră are apă sărată. Delfinul respiră aer, nu e pește.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Dunărea este un fluviu și se varsă în Marea Neagră prin trei brațe: Chilia, Sulina și Sfântu Gheorghe. Delta e plină de stuf, pelicani și pești.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce este Dunărea?', null, 'un fluviu', ['un lac', 'un pârâu'], 'Dunărea este o apă curgătoare mare, care se varsă în mare: un fluviu.'),
    b('În ce mare se varsă Dunărea?', null, 'în Marea Neagră', ['în Marea Baltică', 'într-un lac']),
    b('Ce pasăre are o pungă sub cioc?', null, 'pelicanul', ['cormoranul', 'egreta'], 'Pelicanul prinde peștii cu punga de sub cioc, ca o plasă.'),
    // mediu
    e('Cum se numesc insulele plutitoare din deltă?', null, 'plaur', ['dig', 'baraj'], 'Rădăcinile stufului se împletesc și formează insule plutitoare, numite plaur.'),
    e('Care braț al Dunării este cel mai scurt?', null, 'Sulina', ['Chilia', 'Sfântu Gheorghe'], 'Chilia este cel mai lung, Sulina cel mai scurt, Sfântu Gheorghe cel mai vechi.'),
    e('Ce oraș este numit poarta deltei?', null, 'Tulcea', ['Constanța', 'Brașov'], 'Din Tulcea pornesc vapoarele și bărcile spre deltă.'),
    // de gândire
    e('Pe plajă sunt 8 pescăruși și mai vin 7. Câți pescăruși sunt?', 'Pe plajă sunt opt pescăruși și mai vin șapte. Câți pescăruși sunt?', 15, [14, 16], 'Opt și încă doi fac zece, apoi încă cinci.'),
    e('De ce nu este delfinul un pește?', null, 'respiră cu plămâni', ['are coadă', 'înoată repede'], 'Delfinul respiră aer cu plămâni, iar puii lui sug lapte.'),
  ];
}
