// Geografie, clasa a IV-a (varianta Completă): Vegetația, animalele și solurile României, pe larg. Etajele de
// vegetație și de ce există (cu cât urcăm, cu atât e mai rece): stepa și silvostepa, pădurile de stejar, de fag, de
// conifere, pajiștile alpine; vegetația Deltei; animalele fiecărui etaj, ale Deltei, ale Dunării și ale Mării Negre;
// solul (humusul, roca), cernoziomurile din câmpii, solurile de pădure; ocrotirea naturii (Parcul Național Retezat,
// Rezervația Biosferei Delta Dunării, capra neagră, floarea de colț); exersăm: potrivim plante și animale cu etajul lor;
// capcane: stepa de azi e aproape toată cultivată, nu orice pădure e de brad, delfinul trăiește în mare, nu în râu;
// aplicăm: etajul naturii din jurul localității mele. Varianta De bază: cl4-geografie-vegetatie-animale-soluri.
// Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-vegetatie-animale-soluri-complet', baza: 'cl4-geografie-vegetatie-animale-soluri', titlu: 'Vegetația, animalele și solurile României', icon: '🌲', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-vegetatie-animale-soluri'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, fill = '#1f2937', a = 'start') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="${a}">${t}</text>`;
// etajele de vegetație pe un munte, de jos în sus (desen 600 × 300)
const BENZI = [[30, 82, '#bef264', 'pajiști alpine', '#1f2937'], [82, 138, '#166534', 'păduri de conifere', '#ffffff'], [138, 194, '#15803d', 'păduri de fag', '#ffffff'], [194, 248, '#4ade80', 'păduri de stejar', '#1f2937'], [248, 300, '#fde68a', 'stepă și silvostepă (câmpie)', '#1f2937']];
const ETAJE = { k: 'etaje', img: svg(`<defs><clipPath id="m"><polygon points="0,300 0,40 70,30 600,300"/></clipPath></defs><rect width="600" height="300" fill="#bae6fd"/><g clip-path="url(#m)">${BENZI.map(([a, b, c]) => `<rect y="${a}" width="600" height="${b - a}" fill="${c}"/>`).join('')}</g>${BENZI.map(([a, b, , t, f]) => txt(12, (a + b) / 2 + 6, t, 15, f)).join('')}<text x="560" y="40" font-size="15" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="end">↑ tot mai sus, tot mai rece</text>`, 600, 300), x: 312, y: 180, m: 600, h: 300 };
const rand = (k, eticheta, emoji, nume, y, bg) => [et(k, eticheta, 140, y, bg, 16), ob(`${k}a`, emoji, nume, 430, y - 6, 34)];
const ANIMALE = [
  ...rand('r1', 'pajiști alpine', '🐐 🦅', 'capra neagră, acvila', 50, '#bef264'),
  ...rand('r2', 'păduri de conifere', '🐻 🦌', 'ursul, cerbul, râsul', 115, '#86efac'),
  ...rand('r3', 'păduri de fag', '🐺 🦊', 'lupul, vulpea', 180, '#86efac'),
  ...rand('r4', 'păduri de stejar', '🐗 🐿️', 'mistrețul, veverița, căprioara', 245, '#bbf7d0'),
  ...rand('r5', 'stepă (câmpie)', '🐇 🐦', 'iepurele, popândăul, prepelița', 310, '#fde68a'),
];
const DELTA = [ob('d1', '🦢', 'pelicani, lebede, egrete', 110, 140, 70), ob('d2', '🐟', 'crapul, știuca, somnul', 312, 140, 70), ob('d3', '🐬', 'delfinul, în Marea Neagră', 514, 140, 70), et('d4', 'Delta Dunării: stuf, papură, nuferi', 312, 280, '#99f6e4', 20)];
// floarea de colț: petale albe, pufoase, în formă de stea (desen 100 × 100)
const FLOARE = { k: 'o2', img: svg(`${Array.from({ length: 8 }, (_, i) => `<ellipse cx="50" cy="24" rx="9" ry="22" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" transform="rotate(${i * 45} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="12" fill="#d9f99d" stroke="#65a30d" stroke-width="2"/>`, 100, 100), l: 'floarea de colț', x: 424, y: 150, m: 90 };
// solul, văzut în tăietură (desen 600 × 240)
const SOL = { k: 'sol', img: svg(`<rect width="600" height="40" fill="#bae6fd"/>${Array.from({ length: 30 }, (_, i) => `<line x1="${10 + i * 20}" y1="40" x2="${16 + i * 20}" y2="22" stroke="#16a34a" stroke-width="4"/>`).join('')}<rect y="40" width="600" height="90" fill="#3f2a14"/>${txt(300, 92, 'solul: strat afânat, cu humus', 18, '#fde68a', 'middle')}<rect y="130" width="600" height="110" fill="#9ca3af"/>${txt(300, 192, 'roca de dedesubt', 18, '#1f2937', 'middle')}`, 600, 240), x: 312, y: 170, m: 600, h: 240 };
const OCROTIT = [ob('p1', '🏞️', 'Parcul Național Retezat', 150, 130, 70), ob('p2', '🦢', 'Rezervația Biosferei Delta Dunării', 450, 130, 70), et('p3', 'aici plantele și animalele sunt ocrotite de lege', 312, 280, '#bbf7d0', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Azi facem o drumeție imaginară, de la câmpie până pe vârful muntelui, și descoperim cum se schimbă plantele, animalele și chiar pământul de sub picioare.', s: { obiecte: [ob('a', '🌲', '', 200, 160, 110), ob('b', '🐻', '', 420, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Când am urcat cu telecabina, jos erau fagi, apoi brazi, iar sus doar iarbă și stânci!' },
  { c: 'B', poza: 'arata', t: 'Ai văzut chiar etajele naturii! Azi aflăm de ce sunt așa și ce animale trăiesc pe fiecare.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cu cât urcăm mai sus, cu atât e mai rece și bate vântul mai tare. Fiecare plantă crește acolo unde îi priește. Așa s-au format etajele de vegetație, ca etajele unui bloc.', s: { obiecte: [ETAJE] } },
  { c: 'B', poza: 'arata', t: 'Jos, la câmpie, e stepa, cu ierburi care rezistă la secetă. Puțin mai sus, silvostepa, cu ierburi și pâlcuri de copaci. Pe dealurile joase cresc păduri de stejar, iar pe dealurile înalte și pe munții mai mici, păduri de fag.' },
  { c: 'B', poza: 'arata', t: 'Pe munți cresc păduri de conifere: brazi și molizi, cu ace care rămân verzi și iarna. Sus de tot, unde e prea frig și vânt pentru copaci, sunt pajiștile alpine, cu ierburi scunde, flori și tufe de jneapăn.' },
  { c: 'B', q: { text: 'De ce nu cresc copaci pe vârfurile cele mai înalte?', var: ['e prea frig și bate vântul', 'nu plouă niciodată', 'sunt prea mulți oameni'], corect: 'e prea frig și bate vântul', bine: 'Corect! Sus e frig și vânt puternic, așa că rămân doar ierburi și tufe scunde.', rau: 'Pe munți plouă și ninge mult, iar oameni sunt puțini. Copacii lipsesc pentru că e prea frig și bate vântul.' } },
  { c: 'B', poza: 'arata', t: 'Fiecare etaj are animalele lui. Sus, capra neagră și acvila. În pădurile de conifere, ursul brun, cerbul, râsul și cocoșul de munte. În pădurile de fag și de stejar, lupul, vulpea, mistrețul, căprioara și veverița. La câmpie, iepurele, popândăul și prepelița.', s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'Delta Dunării e un loc aparte, cu stuf, papură și nuferi. Aici trăiesc pelicani, lebede, egrete și multe alte păsări. În Dunăre și în lacurile Deltei sunt crapi, știuci și somni, iar în Marea Neagră, delfini.', s: { obiecte: DELTA } },
  { c: 'B', q: { text: 'Ce animal trăiește în pădurile de conifere?', var: ['ursul brun', 'popândăul', 'pelicanul'], corect: 'ursul brun', bine: 'Bravo! Ursul brun trăiește în pădurile de la munte.', rau: 'Popândăul trăiește la câmpie, iar pelicanul în Deltă. În pădurile de conifere trăiește ursul brun.' }, s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'Plantele cresc în sol, stratul afânat de la suprafață. Sub el e roca. Solul are humus, format din frunze, rădăcini și resturi de vietăți, care hrănește plantele. Un strat de sol se formează foarte încet, în sute și mii de ani.', s: { obiecte: [SOL] } },
  { c: 'B', poza: 'arata', t: 'Cele mai fertile soluri sunt cernoziomurile, negre, din câmpii: Câmpia Română, Dobrogea, Moldova. Sub păduri, pe dealuri, sunt soluri mai deschise la culoare. La munte, solul e subțire și are multe pietre.', s: { obiecte: [ob('c1', '🌾', 'grâu', 140, 150, 70), ob('c2', '🌽', 'porumb', 312, 150, 70), ob('c3', '🌻', 'floarea-soarelui', 484, 150, 70), et('c4', 'cernoziom: sol negru, foarte fertil', 312, 280, '#fde68a', 20)] } },
  { c: 'B', q: { text: 'Unde sunt cele mai fertile soluri?', var: ['în câmpii', 'pe vârfurile munților', 'pe stânci'], corect: 'în câmpii', bine: 'Corect! Cernoziomurile din câmpii sunt cele mai fertile.', rau: 'La munte solul e subțire și pietros. Cele mai fertile soluri, cernoziomurile, sunt în câmpii.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum potrivim. Îți spun o plantă sau un animal, iar tu alegi etajul. Privește din nou etajele.', s: { obiecte: [ETAJE] } },
  { c: 'B', q: { text: 'Fagul formează păduri:', var: ['pe dealurile înalte și pe munții mai mici', 'în Delta Dunării', 'pe pajiștile alpine'], corect: 'pe dealurile înalte și pe munții mai mici', bine: 'Bravo! Etajul fagului e între stejar și conifere.', rau: 'Fagul crește mai sus decât stejarul, dar mai jos decât bradul: pe dealurile înalte și pe munții mai mici.' } },
  { c: 'B', q: { text: 'Popândăul își sapă vizuina:', var: ['în stepă, la câmpie', 'în pădurea de brad', 'pe stâncile munților'], corect: 'în stepă, la câmpie', bine: 'Corect! Popândăul trăiește în stepă, printre ierburi.', rau: 'Popândăul e un animal de câmpie: își sapă vizuina în stepă.' } },
  { c: 'C', poza: 'gandeste', t: 'Iar cerbul îl găsesc în pădurile de la munte, unde sunt și urșii!' },
  { c: 'B', q: { text: 'Pe ce sol cultivă fermierii cel mai bine grâul?', var: ['pe cernoziom', 'pe solul pietros de munte', 'pe nisipul plajei'], corect: 'pe cernoziom', bine: 'Bravo! Cernoziomul e negru și bogat în humus.', rau: 'Solul pietros și nisipul au puțin humus. Grâul crește cel mai bine pe cernoziom.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: stepa de azi aproape că nu se mai vede. Pe cernoziomurile fertile, oamenii au arat pământul și au făcut lanuri. Când vezi azi la câmpie grâu și porumb, acolo a fost odată stepă.', s: { obiecte: [ob('s1', '🌿', 'odinioară: stepă', 200, 150, 80), ob('s2', '🌾', 'azi: lanuri cultivate', 424, 150, 80)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu orice pădure e de brad. Pe dealuri cresc stejari și fagi, care își pierd frunzele toamna. Brazii și molizii, verzi și iarna, sunt mai ales la munte.' },
  { c: 'B', q: { text: 'O pădure de pe un deal jos, care își pierde frunzele toamna, este probabil de:', var: ['stejar', 'brad', 'molid'], corect: 'stejar', bine: 'Corect! Stejarul crește pe dealurile joase și își pierde frunzele toamna.', rau: 'Bradul și molidul au ace și rămân verzi iarna. Pe dealul jos, pădurea e probabil de stejar.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: delfinul nu trăiește în Dunăre, ci în apa sărată a Mării Negre. Iar pelicanii nu trăiesc pe munte, ci în Delta Dunării, unde găsesc pește din belșug.', s: { obiecte: DELTA } },
  { c: 'B', q: { text: 'Unde poți vedea delfini în România?', var: ['în Marea Neagră', 'în râul Olt', 'în lacul Bâlea'], corect: 'în Marea Neagră', bine: 'Bravo! Delfinii trăiesc în apa sărată a Mării Negre.', rau: 'Râurile și lacurile de munte au apă dulce. Delfinii trăiesc în Marea Neagră.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Natura trebuie ocrotită. Parcul Național Retezat și Rezervația Biosferei Delta Dunării sunt locuri în care plantele și animalele sunt apărate de lege. Capra neagră și floarea de colț sunt ocrotite și ele.', s: { obiecte: OCROTIT } },
  { c: 'B', poza: 'arata', t: 'Acum gândește-te la localitatea ta, {nume}. În ce etaj de vegetație se află? Ce copaci cresc în pădurea cea mai apropiată? Ce animale sălbatice trăiesc prin preajmă? Ce sol are grădina bunicilor?', s: { obiecte: [ob('o1', '🐐', 'capra neagră', 200, 150, 80), FLOARE] } },
  { c: 'C', poza: 'bucuros', t: 'La noi, pe dealuri, sunt păduri de stejar, cu mistreți și căprioare. Iar în grădină pământul e negru și gras!' },
  { c: 'B', q: { text: 'În drumeție găsești o floare de colț. Ce faci?', var: ['o fotografiez și o las acolo', 'o culeg pentru acasă', 'o smulg cu rădăcină'], corect: 'o fotografiez și o las acolo', bine: 'Corect! Floarea de colț e ocrotită de lege. O lăsăm să crească.', rau: 'Floarea de colț e ocrotită. Nu o culegem: o fotografiem și o lăsăm în locul ei.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte etajele naturii și cum le ocrotim.', s: { obiecte: [], card: { titlu: '⭐ Vegetație, animale, soluri', randuri: ['Mai sus → mai rece: stepă, stejar, fag, conifere, pajiști alpine.', 'Capra neagră sus; ursul în pădurile de conifere; popândăul la câmpie.', 'Delta: stuf, pelicani, pești. Marea Neagră: delfini.', 'Solul: strat afânat, cu humus; cernoziomul din câmpii e cel mai fertil.', 'Ocrotim: Retezat, Delta Dunării, capra neagră, floarea de colț.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Mai sus → mai rece: stepă, stejar, fag, conifere, pajiști alpine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce vegetație e cel mai jos, la câmpie?', null, 'stepa', ['pajiștea alpină', 'pădurea de molid']),
    b('Unde trăiește pelicanul?', null, 'în Delta Dunării', ['pe vârful munților', 'în pădurea de fag']),
    b('Ce sol e cel mai fertil?', null, 'cernoziomul', ['solul pietros de munte', 'nisipul']),
    // mediu
    e('Ce se află sub stratul de sol?', null, 'roca', ['humusul', 'iarba'], 'Sub sol se află roca.'),
    e('Ce copaci rămân verzi și iarna?', null, 'bradul și molidul', ['stejarul și fagul', 'teiul și salcia'], 'Coniferele au ace care nu cad toamna.'),
    e('Ce animal trăiește printre stâncile de sus ale munților?', null, 'capra neagră', ['popândăul', 'mistrețul']),
    // de gândire
    e('De ce vezi azi puțină stepă la câmpie?', null, 'a fost transformată în lanuri', ['a fost acoperită de mare', 's-a mutat la munte'], 'Pe cernoziom, oamenii au făcut culturi.'),
    e('Pe un munte urci din pădurea de fag. Ce întâlnești mai sus?', null, 'pădurea de conifere', ['pădurea de stejar', 'stepa'], 'După fag urmează coniferele, apoi pajiștile alpine.'),
  ];
}
