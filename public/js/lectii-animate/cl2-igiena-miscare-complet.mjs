// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Sănătatea – igiena personală, somnul și mișcarea, pe larg:
// ce înseamnă igiena (mâini, dinți, corp, unghii, haine), cum apare caria și cum ne periem dinții, obiectele personale care nu se
// împrumută, rutina de seară; exersăm: ordinea spălatului pe mâini, încălzirea înainte de efort, pauzele active și spatele drept;
// capcanele (doar apă fără săpun, mâinile care par curate, culcatul târziu la sfârșit de săptămână, „sportul” pe tabletă);
// aplicăm: numărăm orele de somn (grupate câte cinci) și minutele de mișcare dintr-o zi (o oră = 60 de minute). Profesor: Labo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-igiena-miscare-complet', baza: 'cl2-igiena-miscare', titlu: 'Igiena, somnul și mișcarea', icon: '🧼', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-igiena-miscare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });
// obiecte de numărat, în grupe de câte 5: după al cincilea lăsăm un spațiu mai mare
const grupe = (p, e, n, y, m = 40) => {
  const pas = m + 10, gol = 30;
  const lat = n * pas - 10 + Math.floor((n - 1) / 5) * gol;
  return Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m, y, x: Math.round(312 - lat / 2 + m / 2 + i * pas + Math.floor(i / 5) * gol) }));
};

const IGIENA = rand([['i1', '🧼', 'mâinile'], ['i2', '🪥', 'dinții'], ['i3', '🚿', 'corpul'], ['i4', '✂️', 'unghiile'], ['i5', '👕', 'hainele']], 150, { m: 70 });
const RUTINA = rand([['r1', '🛁', 'baie'], ['r2', '🪥', 'dinții'], ['r3', '👕', 'pijamaua'], ['r4', '📖', 'povestea'], ['r5', '😴', 'somnul']], 150, { m: 70 });
// pașii spălatului pe mâini, în ordine, și aceiași pași amestecați
const PASII = [['p1', '💧 udăm mâinile'], ['p2', '🧼 punem săpun'], ['p3', '🙌 frecăm 20 de secunde'], ['p4', '🚿 clătim bine'], ['p5', '🧺 ne ștergem cu prosop curat']];
const ORDONAT = coloanaCuv(PASII, 70, { m: 24, bg: '#bbf7d0' }, 66);
const AMESTECAT = ORDONAT.map((o, i) => ({ ...o, bg: '#fde68a', y: 70 + [3, 0, 4, 1, 2][i] * 66 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi învățăm pe larg despre igienă, somn și mișcare. Igiena înseamnă tot ce facem ca să ne păstrăm corpul curat și sănătos.' },
  { c: 'C', poza: 'gandeste', t: 'Igiena înseamnă doar spălatul pe mâini?' },
  { c: 'B', poza: 'arata', t: 'Mâinile sunt doar începutul. Avem grijă și de dinți, de corp, de unghii și de haine. Iar somnul bun și mișcarea țin și ele corpul sănătos.', s: { obiecte: IGIENA } },
  { c: 'B', q: { text: 'Ce înseamnă igiena?', var: ['ne păstrăm curați', 'mâncăm repede', 'ne uităm la desene'], corect: 'ne păstrăm curați', bine: 'Bravo! Igiena înseamnă să ne păstrăm corpul și lucrurile curate, ca să fim sănătoși.', rau: 'Igiena înseamnă tot ce facem ca să ne păstrăm curați și sănătoși: ne spălăm, ne periem dinții, purtăm haine curate.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Să începem cu dinții. După masă, pe dinți rămân resturi de mâncare. Microbii din gură se hrănesc cu ele, mai ales cu zahărul, și fac încet o gaură în dinte. Gaura aceasta se numește carie.', s: { obiecte: [{ k: 'di', e: '🦷', x: 220, y: 150, m: 110 }, { k: 'za', e: '🍬', l: 'zahărul', x: 410, y: 150, m: 80 }], creta: ['caria = o gaură în dinte'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'De aceea ne periem dinții de două ori pe zi, dimineața și seara, cam două minute. Periem fiecare dinte: în față, în spate și sus, unde mestecăm.', s: { obiecte: rand([['z1', '☀️', 'dimineața'], ['z2', '🌙', 'seara'], ['z3', '⏱️', 'două minute']], 150, { m: 84 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Periuța este doar a noastră. Nu împrumutăm periuța, prosopul sau pieptănul, pentru că odată cu ele trec și microbii. Și mergem la control la medicul dentist, chiar dacă nu ne doare nimic.', s: { obiecte: rand([['n1', '🪥', 'periuța'], ['n2', '🧺', 'prosopul'], ['n3', '🪮', 'pieptănul']], 150, { m: 84 }) } },
  { c: 'B', q: { text: 'De câte ori pe zi ne periem dinții?', var: ['de două ori', 'o dată pe săptămână', 'niciodată'], corect: 'de două ori', bine: 'Corect! Dimineața și seara, cam două minute de fiecare dată.', rau: 'Ne periem dinții de două ori pe zi: dimineața și seara, înainte de culcare.' } },
  { c: 'B', poza: 'arata', t: 'Corpul transpiră, mai ales după joacă. Facem des baie sau duș și ne spălăm pe față. Purtăm haine curate, iar unghiile le tăiem scurt, cu ajutorul unui adult.', s: { obiecte: [{ k: 'du', e: '🚿', l: 'baie sau duș', x: 200, y: 150, m: 100 }, { k: 'ha', e: '👕', l: 'haine curate', x: 424, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Și somnul are reguli. Ne culcăm cam la aceeași oră în fiecare seară. Avem o rutină de seară: baie, dinți, pijama, poveste și somn.', s: { obiecte: RUTINA } },
  { c: 'B', q: { text: 'După ce ne-am periat dinții seara, mâncăm bomboane?', var: ['nu', 'da'], corect: 'nu', bine: 'Bravo! Zahărul ar sta pe dinți toată noaptea și i-ar strica.', rau: 'După periajul de seară nu mai mâncăm. Zahărul ar sta pe dinți toată noaptea și ar face carii.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Am amestecat pașii spălatului pe mâini. Spune-mi ordinea lor corectă.', s: { obiecte: AMESTECAT } },
  { c: 'C', poza: 'gandeste', t: 'Întâi udăm mâinile și punem săpun. Frecăm douăzeci de secunde, clătim bine și ne ștergem cu un prosop curat.', s: { obiecte: ORDONAT } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Și mișcarea are o ordine. Înainte de alergat ne încălzim câteva minute, ca mușchii să se pregătească. După efort bem apă și ne odihnim puțin.', s: { obiecte: rand([['e1', '🤸', 'încălzire'], ['e2', '🏃', 'joacă, sport'], ['e3', '💧', 'apă, odihnă']], 150, { m: 84 }) } },
  { c: 'B', q: { text: 'Ce facem înainte de alergare?', var: ['ne încălzim', 'mâncăm mult', 'ne culcăm'], corect: 'ne încălzim', bine: 'Corect! Încălzirea pregătește mușchii și ne ferește de întinderi.', rau: 'Înainte de alergare ne încălzim câteva minute: rotim brațele, ne aplecăm, sărim ușor.' } },
  { c: 'B', poza: 'arata', t: 'Când stăm mult pe scaun, facem pauze active: ne ridicăm, ne întindem, mergem puțin. La masă stăm cu spatele drept și cu tălpile pe podea. Ghiozdanul îl purtăm pe ambii umeri.', s: { obiecte: rand([['a1', '🙆', 'ne întindem'], ['a2', '🪑', 'spatele drept'], ['a3', '🎒', 'pe ambii umeri']], 150, { m: 84 }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: spălatul doar cu apă. Apa singură nu scoate bine microbii și grăsimea de pe piele. Săpunul îi desprinde, iar apa îi duce.', s: { obiecte: [et('c1', '💧 doar apă', 190, 150, '#fecaca', 26), et('c2', '💧 apă + 🧼 săpun', 440, 150, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: mâinile care par curate. Microbii sunt atât de mici încât nu îi vedem. De aceea ne spălăm înainte de masă, chiar dacă mâinile arată curate.', s: { obiecte: [{ k: 'mn', e: '🖐️', l: 'pare curată', x: 220, y: 150, m: 100 }, { k: 'mi', e: '🦠', l: 'microbii nu se văd', x: 420, y: 150, m: 70 }] } },
  { c: 'B', q: { text: 'Mâinile par curate. Ne spălăm înainte de masă?', var: ['da', 'nu'], corect: 'da', bine: 'Bravo! Microbii nu se văd, așa că ne spălăm înainte de fiecare masă.', rau: 'Da, ne spălăm. Microbii sunt prea mici ca să-i vedem, chiar și pe mâinile care par curate.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: culcatul târziu la sfârșit de săptămână. Corpul are un ceas al lui și se încurcă, iar luni dimineața ne trezim greu. Ora de culcare rămâne cam aceeași în fiecare zi.', s: { obiecte: [{ k: 'ce', e: '⏰', l: 'aceeași oră', x: 312, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: sportul pe ecran. Un joc de fotbal pe tabletă nu este mișcare! Mișcare înseamnă că lucrează corpul tău: picioarele, brațele și inima.', s: { obiecte: [{ k: 'tb', e: '📱', l: 'fotbal pe tabletă', x: 200, y: 150, m: 90, tai: true }, { k: 'mg', e: '⚽', l: 'fotbal în curte', x: 424, y: 150, m: 90 }] } },
  { c: 'B', q: { text: 'Care este mișcare adevărată?', var: ['săritul coarda', 'fotbal pe tabletă', 'desene animate'], corect: 'săritul coarda', bine: 'Corect! La săritul coarda lucrează picioarele, brațele și inima.', rau: 'Pe tabletă și la desene stăm pe loc. Săritul coarda pune tot corpul în mișcare.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Hai să socotim. Ana se culcă la ora opt seara și se trezește la ora șapte dimineața. Fiecare lună de pe tablă este o oră de somn. Numără-le pe grupe.', s: { obiecte: grupe('lu', '🌙', 11, 140), creta: ['de la ora 20:00 la ora 7:00'], cretaY: 270 } },
  { c: 'B', q: { text: 'Câte ore doarme Ana?', var: [11, 10, 9], corect: 11, bine: 'Bravo! Cinci și cu cinci fac zece, și încă una: unsprezece ore. Este un somn bun pentru un copil de vârsta ta.', rau: 'Pe tablă sunt două grupe de câte cinci și încă o lună. Cinci și cu cinci fac zece, plus una: unsprezece ore.' } },
  { c: 'B', poza: 'arata', t: 'Acum mișcarea. Ana merge pe jos la școală douăzeci de minute și înapoi tot douăzeci. După-amiaza se joacă afară treizeci de minute. Ține minte: o oră are șaizeci de minute.', s: { obiecte: [{ k: 'pj', e: '🚶', l: '20 de minute', x: 130, y: 120, m: 80 }, { k: 'pi', e: '🚶', l: '20 de minute', x: 312, y: 120, m: 80 }, { k: 'jc', e: '⚽', l: '30 de minute', x: 494, y: 120, m: 80 }], creta: ['20 + 20 + 30 = ?', 'o oră = 60 de minute'], cretaY: 260 } },
  { c: 'B', q: { text: '20 + 20 + 30 = ?', rostit: 'Douăzeci de minute, plus douăzeci, plus treizeci. Câte minute de mișcare are Ana?', var: [70, 60, 50], corect: 70, bine: 'Corect! Șaptezeci de minute, adică mai mult de o oră. Ana s-a mișcat destul azi.', rau: 'Douăzeci plus douăzeci fac patruzeci, plus treizeci fac șaptezeci de minute. Este mai mult de o oră.' } },
  { c: 'C', poza: 'bucuros', t: 'Diseară fac rutina de somn: baie, dinți, poveste și la culcare la timp!', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile igienei, ale somnului și ale mișcării.', s: { obiecte: [], card: { titlu: '⭐ Igiena, somnul și mișcarea', randuri: ['Mâinile: apă și săpun, 20 de secunde, chiar dacă par curate.', 'Dinții: periați dimineața și seara, cam două minute.', 'Periuța, prosopul și pieptănul sunt doar ale noastre.', 'Somnul: aceeași oră de culcare, fără ecrane înainte.', 'Mișcarea: cel puțin o oră pe zi, cu încălzire și apă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne spălăm cu apă și săpun, ne periem dinții dimineața și seara, dormim la aceeași oră și ne mișcăm cel puțin o oră pe zi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('De câte ori pe zi ne periem dinții?', null, 'de două ori', ['o dată pe lună', 'niciodată'], 'Dimineața și seara.'),
    b('Cu ce ne spălăm bine pe mâini?', null, 'cu apă și săpun', ['doar cu apă', 'cu un șervețel']),
    b('Ce nu împrumutăm de la colegi?', null, 'periuța de dinți', ['o carte', 'o minge'], 'Obiectele de igienă sunt doar ale noastre.'),
    // mediu
    e('Ce este caria?', null, 'o gaură în dinte', ['o periuță', 'o pastă de dinți'], 'Apare când microbii se hrănesc cu zahărul rămas pe dinți.'),
    e('Ce facem înainte de alergare?', null, 'ne încălzim', ['mâncăm mult', 'ne culcăm']),
    e('Cât timp ne periem dinții?', null, 'cam două minute', ['cinci secunde', 'o oră']),
    // de gândire
    e('Dan doarme de la 9 seara la 6 dimineața. Câte ore doarme?', 'Dan doarme de la nouă seara la șase dimineața. Câte ore doarme?', 9, [15, 3], 'Numără orele: de la nouă la douăsprezece, apoi de la douăsprezece la șase.'),
    e('Mara aleargă 30 de minute și înoată 30 de minute. Cât s-a mișcat?', 'Mara aleargă treizeci de minute și înoată treizeci de minute. Cât timp s-a mișcat?', 'o oră', ['o jumătate de oră', 'două ore'], 'O oră are șaizeci de minute.'),
  ];
}
