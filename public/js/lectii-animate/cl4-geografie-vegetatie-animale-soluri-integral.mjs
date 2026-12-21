// Geografie, clasa a IV-a (varianta Integrală): Vegetația, animalele și solurile României — toată lecția, spusă concis.
// Ce știm deja: de ce au nevoie plantele; la munte, cu cât urcăm, e mai frig. Vegetația și fauna; de ce se schimbă
// plantele de jos în sus (căldura și umezeala): etajele. Câmpia și dealurile: stepa (firuța, colilia, pelinul; Dobrogea,
// estul Câmpiei Române), silvostepa, pădurile de stejar și gorun, pădurile de fag (foioase); animalele lor (popândăul,
// hârciogul, iepurele, prepelița, potârnichea; căprioara, mistrețul, vulpea, lupul, veverița). Munții: pădurile de
// conifere (brad, molid, pin), jnepenii, pajiștile alpine; ursul brun, cerbul, râsul, cocoșul de munte, capra neagră,
// acvila de munte. Lunca (sălcii, plopi), Delta (stuf, papură, nuferi; pelicani, lebede, egrete, cormorani; crap,
// știucă, somn), sturionii (morunul, nisetrul), Marea Neagră (delfini, hamsii, calcani). Solul: roca, humusul,
// fertilitatea; cernoziomurile din câmpii, solurile brune de pădure, solurile subțiri de munte, solurile din lunci.
// Ocrotirea naturii: parcuri naționale (Retezat, primul), Rezervația Biosferei Delta Dunării, monumente ale naturii
// (floarea de colț, tisa, capra neagră, zimbrul). Exersăm și capcane. Varianta De bază:
// cl4-geografie-vegetatie-animale-soluri. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-vegetatie-animale-soluri-integral', baza: 'cl4-geografie-vegetatie-animale-soluri', titlu: 'Vegetația, animalele și solurile României', icon: '🌲', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-vegetatie-animale-soluri'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'De ce se schimbă vegetația', 'Câmpiile și dealurile', 'Munții', 'Lunca, Delta și marea', 'Solurile', 'Ocrotim natura', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const obi = (k, e, l, x, y = 150, m = 70) => ({ ...ob(k, e, l, x, y, m), cls: 'ingust' }); // etichetă lungă, pe două rânduri
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, fill = '#1f2937', a = 'start') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="${a}">${t}</text>`;
// etajele de vegetație pe un munte, de jos în sus (desen 600 × 300)
const BENZI = [[30, 70, '#bef264', 'pajiști alpine', '#1f2937'], [70, 110, '#65a30d', 'jnepeni, ienupăr', '#ffffff'], [110, 155, '#166534', 'păduri de conifere', '#ffffff'], [155, 200, '#15803d', 'păduri de fag', '#ffffff'], [200, 248, '#4ade80', 'păduri de stejar', '#1f2937'], [248, 300, '#fde68a', 'stepă și silvostepă (câmpie)', '#1f2937']];
const ETAJE = { k: 'etaje', img: svg(`<defs><clipPath id="m"><polygon points="0,300 0,40 70,30 600,300"/></clipPath></defs><rect width="600" height="300" fill="#bae6fd"/><g clip-path="url(#m)">${BENZI.map(([a, b, c]) => `<rect y="${a}" width="600" height="${b - a}" fill="${c}"/>`).join('')}</g>${BENZI.map(([a, b, , t, f]) => txt(12, (a + b) / 2 + 6, t, 15, f)).join('')}${txt(560, 40, '↑ tot mai sus, tot mai rece', 15, '#1f2937', 'end')}`, 600, 300), x: 312, y: 180, m: 600, h: 300 };
const NEVOI = [ob('n1', '☀️', 'lumină', 90, 120, 60), ob('n2', '💧', 'apă', 200, 120, 60), ob('n3', '💨', 'aer', 312, 120, 60), ob('n4', '🌡️', 'căldură', 424, 120, 60), ob('n5', '🟫', 'sol', 534, 120, 60), et('n6', 'de ce au nevoie plantele', 312, 260, '#bbf7d0', 20)];
const CUVINTE = [et('v1', 'VEGETAȚIA: toate plantele unui loc', 312, 110, '#bbf7d0', 22), et('v2', 'FAUNA: toate animalele sălbatice ale unui loc', 312, 200, '#fde68a', 20)];
const STEPA = [obi('s1', '🌾', 'stepa: ierburi care rezistă la secetă', 112, 110), obi('s2', '🌳', 'silvostepa: ierburi și pâlcuri de copaci', 312, 110), obi('s3', '🌳', 'păduri de stejar și gorun', 512, 110), et('s4', 'firuța, colilia, pelinul: ierburi de stepă', 312, 270, '#fde68a', 18)];
const FAG = [ob('f1', '🍂', 'fagul', 200, 130, 90), ob('f2', '🌳', 'stejarul', 424, 130, 90), et('f3', 'FOIOASE: își pierd frunzele toamna', 312, 270, '#fed7aa', 20)];
const AN_JOS = [ob('a1', '🐿️', 'popândăul', 90, 100, 56), ob('a2', '🐹', 'hârciogul', 236, 100, 56), ob('a3', '🐇', 'iepurele', 388, 100, 56), ob('a4', '🐦', 'prepelița', 534, 100, 56), ob('a5', '🦌', 'căprioara', 90, 235, 56), ob('a6', '🐗', 'mistrețul', 236, 235, 56), ob('a7', '🦊', 'vulpea', 388, 235, 56), ob('a8', '🐺', 'lupul', 534, 235, 56), et('a9', 'stepa', 312, 165, '#fde68a', 16), et('a10', 'pădurile de stejar și fag', 312, 320, '#bbf7d0', 16)];
const CONIF = [ob('c1', '🌲', 'bradul', 120, 130, 80), ob('c2', '🌲', 'molidul', 312, 130, 80), ob('c3', '🌲', 'pinul', 504, 130, 80), et('c4', 'CONIFERE: frunze ca acele, verzi și iarna', 312, 270, '#bbf7d0', 19), et('c5', 'semințele stau în conuri', 312, 325, '#ffffff', 17)];
const ALPIN = [obi('p1', '🌿', 'jnepeni, ienupăr: tufe scunde', 170, 130, 80), obi('p2', '🌼', 'pajiști alpine: ierburi și flori', 454, 130, 80), et('p3', 'sus: prea frig și prea mult vânt pentru copaci', 312, 280, '#bfdbfe', 18)];
const AN_MUNTE = [ob('m1', '🐻', 'ursul brun', 90, 120, 60), ob('m2', '🦌', 'cerbul', 236, 120, 60), ob('m3', '🐈', 'râsul', 388, 120, 60), { ...ob('m4', '🐓', 'cocoșul de munte', 534, 120, 60), cls: 'ingust' }, ob('m5', '🐐', 'capra neagră', 200, 260, 60), ob('m6', '🦅', 'acvila de munte', 424, 260, 60)];
const LUNCA = [ob('l1', '🌳', 'salcia', 200, 130, 90), ob('l2', '🌲', 'plopul', 424, 130, 90), et('l3', 'LUNCA: loc jos și umed, lângă râu', 312, 280, '#bfdbfe', 20)];
const DELTA = [obi('d1', '🌾', 'stuf, papură, nuferi', 112, 120), obi('d2', '🦢', 'pelicani, lebede, egrete, cormorani', 312, 120), obi('d3', '🐟', 'crap, știucă, somn', 512, 120), et('d4', 'Delta Dunării: raiul păsărilor', 312, 290, '#99f6e4', 20)];
const MARE = [obi('e1', '🐟', 'sturioni: morunul, nisetrul', 130, 130, 80), obi('e2', '🐬', 'delfini', 312, 130, 80), obi('e3', '🐠', 'hamsii, calcani', 494, 130, 80), et('e4', 'sturionii urcă din mare pe Dunăre', 312, 290, '#7dd3fc', 19)];
// solul, văzut în tăietură (desen 600 × 240)
const SOL = { k: 'sol', img: svg(`<rect width="600" height="40" fill="#bae6fd"/>${Array.from({ length: 30 }, (_, i) => `<line x1="${10 + i * 20}" y1="40" x2="${16 + i * 20}" y2="22" stroke="#16a34a" stroke-width="4"/>`).join('')}<rect y="40" width="600" height="90" fill="#3f2a14"/>${txt(300, 92, 'solul: strat afânat, cu humus', 18, '#fde68a', 'middle')}<rect y="130" width="600" height="110" fill="#9ca3af"/>${txt(300, 192, 'roca de dedesubt', 18, '#1f2937', 'middle')}`, 600, 240), x: 312, y: 170, m: 600, h: 240 };
const HUMUS = [ob('h1', '🍂', 'frunze', 112, 120, 70), ob('h2', '🌱', 'rădăcini', 312, 120, 70), ob('h3', '🪱', 'vietăți', 512, 120, 70), et('h4', 'putrezesc → HUMUS → hrană pentru plante', 312, 250, '#fde68a', 19), et('h5', 'mult humus = sol fertil', 312, 305, '#bbf7d0', 19)];
const CERNO = [ob('c1', '🌾', 'grâu', 140, 130, 70), ob('c2', '🌽', 'porumb', 312, 130, 70), ob('c3', '🌻', 'floarea-soarelui', 484, 130, 70), et('c4', 'CERNOZIOM: sol negru, foarte fertil, în câmpii', 312, 270, '#fde68a', 19)];
const SOLURI = [et('o1', '🌾 câmpii: cernoziomuri, negre, foarte fertile', 312, 80, '#fde68a', 18), et('o2', '🌳 dealuri cu păduri: soluri brune', 312, 150, '#fed7aa', 18), et('o3', '⛰️ munți: soluri subțiri, cu multe pietre', 312, 220, '#e5e7eb', 18), et('o4', '🌊 lunci: soluri aduse de ape', 312, 290, '#bfdbfe', 18)];
const OCROTIT = [obi('p1', '🏞️', 'Parcul Național Retezat: primul', 150, 120, 80), obi('p2', '🦢', 'Rezervația Biosferei Delta Dunării', 474, 120, 80), et('p3', 'arii protejate: aici natura e apărată de lege', 312, 280, '#bbf7d0', 18)];
// floarea de colț: petale albe, pufoase, în formă de stea (desen 100 × 100)
const FLOARE = (x) => ({ k: 'fl', img: svg(`${Array.from({ length: 8 }, (_, i) => `<ellipse cx="50" cy="24" rx="9" ry="22" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" transform="rotate(${i * 45} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="12" fill="#d9f99d" stroke="#65a30d" stroke-width="2"/>`, 100, 100), l: 'floarea de colț', x, y: 120, m: 70 });
const MONUMENTE = [FLOARE(90), ob('t1', '🌲', 'tisa', 236, 120, 60), ob('t2', '🐐', 'capra neagră', 388, 120, 60), ob('t3', '🦬', 'zimbrul', 534, 120, 60), et('t4', 'MONUMENTE ALE NATURII', 312, 240, '#fde68a', 21), et('t5', 'nu le culegem, nu le vânăm', 312, 300, '#fecaca', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi. Azi facem o drumeție închipuită, de la câmpie până pe vârful muntelui și apoi în Delta Dunării. Descoperim plantele, animalele și pământul în care cresc plantele, adică solul.', s: { obiecte: [ob('a', '🌲', '', 200, 160, 110), ob('b', '🐻', '', 420, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Când am urcat cu telecabina, jos erau fagi, apoi brazi, iar sus doar iarbă și stânci!' },
  { c: 'B', poza: 'bucuros', t: 'Ai văzut chiar etajele naturii! Azi aflăm de ce sunt așa.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știm de la științe că plantele au nevoie de lumină, apă, aer, căldură și sol. Animalele trăiesc acolo unde își găsesc hrana și adăpostul. Și mai știm că, pe munte, cu cât urcăm, cu atât e mai frig.', s: { obiecte: NEVOI } },
  { c: 'B', q: { text: 'De ce are nevoie o plantă ca să crească?', var: ['de lumină, apă, aer, căldură și sol', 'doar de întuneric', 'doar de zăpadă'], corect: 'de lumină, apă, aer, căldură și sol', bine: 'Corect! Fără ele, planta nu poate crește.', rau: 'Planta are nevoie de lumină, apă, aer, căldură și sol.' }, s: { obiecte: NEVOI } },

  // De ce se schimbă vegetația
  { cap: 2, c: 'B', poza: 'arata', t: 'Vegetația înseamnă toate plantele care cresc într-un loc: copaci, arbuști, ierburi și flori. Toate animalele sălbatice ale unui loc formează fauna lui.', s: { obiecte: CUVINTE } },
  { c: 'B', poza: 'arata', t: 'Plantele cresc acolo unde le priesc căldura și umezeala. La câmpie e cald și mai uscat. Cu cât urcăm, e tot mai răcoare și mai umed. De aceea plantele se schimbă de jos în sus, în etaje, ca etajele unui bloc.', s: { obiecte: [ETAJE] } },
  { c: 'B', q: { text: 'De ce se schimbă plantele când urcăm pe munte?', var: ['e tot mai frig', 'e tot mai cald', 'sunt mai mulți oameni'], corect: 'e tot mai frig', bine: 'Corect! Fiecare plantă crește acolo unde îi priește.', rau: 'Când urcăm, temperatura scade. Plantele se schimbă pentru că e tot mai frig.' }, s: { obiecte: [ETAJE] } },

  // Câmpiile și dealurile
  { cap: 3, c: 'B', poza: 'arata', t: 'Jos, la câmpie, în locurile cele mai calde și mai uscate, este stepa: ierburi care rezistă la secetă, ca firuța, colilia și pelinul. Stepa se află mai ales în Dobrogea și în estul Câmpiei Române.', s: { obiecte: STEPA } },
  { c: 'B', poza: 'arata', t: 'Puțin mai sus și mai umed e silvostepa: ierburi printre pâlcuri de copaci. Pe câmpiile mai umede și pe dealurile joase cresc păduri de stejar și de gorun, alături de tei, carpen și arțar.', s: { obiecte: cu(STEPA, ['s2', 's3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe dealurile înalte și pe munții mai scunzi cresc păduri de fag. Stejarii și fagii sunt foioase: își pierd frunzele toamna.', s: { obiecte: FAG } },
  { c: 'B', poza: 'arata', t: 'În stepă trăiesc animale care își sapă vizuini, ca popândăul și hârciogul, dar și iepurele, prepelița și potârnichea. În pădurile de stejar și de fag trăiesc căprioara, mistrețul, vulpea, lupul și veverița.', s: { obiecte: AN_JOS } },
  { c: 'B', q: { text: 'Ce vegetație se află în locurile cele mai calde și mai uscate, la câmpie?', var: ['stepa', 'pădurea de molid', 'pajiștea alpină'], corect: 'stepa', bine: 'Corect! Ierburile de stepă rezistă la secetă.', rau: 'Molidul și pajiștile alpine sunt sus, la munte. La câmpie, în locurile calde și uscate, e stepa.' }, s: { obiecte: STEPA } },
  { c: 'B', q: { text: 'Ce animal își sapă vizuina în stepă?', var: ['popândăul', 'capra neagră', 'pelicanul'], corect: 'popândăul', bine: 'Bravo! Popândăul trăiește printre ierburile stepei.', rau: 'Capra neagră e pe munte, iar pelicanul în Deltă. În stepă își sapă vizuina popândăul.' }, s: { obiecte: cu(AN_JOS, 'a1', { lumina: true }) } },

  // Munții
  { cap: 4, c: 'B', poza: 'arata', t: 'Pe munți, unde e mai rece, cresc păduri de conifere: brad, molid și pin. Coniferele au frunze ca acele, care rămân verzi și iarna, iar semințele lor stau în conuri.', s: { obiecte: CONIF } },
  { c: 'B', poza: 'arata', t: 'Mai sus, unde e prea frig și bate prea tare vântul pentru copaci, cresc tufe scunde de jneapăn și ienupăr. Sus de tot sunt pajiștile alpine, cu ierburi scurte și flori, printre care și floarea de colț.', s: { obiecte: ALPIN } },
  { c: 'B', poza: 'arata', t: 'În pădurile de conifere trăiesc ursul brun, cerbul, râsul și cocoșul de munte. Pe stâncile de sus sare capra neagră, iar pe cer zboară acvila de munte.', s: { obiecte: AN_MUNTE } },
  { c: 'B', q: { text: 'Ce copaci rămân verzi și iarna?', var: ['bradul și molidul', 'stejarul și fagul', 'teiul și carpenul'], corect: 'bradul și molidul', bine: 'Corect! Coniferele au ace care nu cad toamna.', rau: 'Stejarul, fagul, teiul și carpenul sunt foioase și își pierd frunzele. Bradul și molidul rămân verzi.' }, s: { obiecte: CONIF } },
  { c: 'B', q: { text: 'Ce animal sare pe stâncile cele mai înalte?', var: ['capra neagră', 'popândăul', 'mistrețul'], corect: 'capra neagră', bine: 'Bravo! Capra neagră trăiește sus, printre stânci.', rau: 'Popândăul e la câmpie, iar mistrețul în pădurile de stejar și fag. Pe stânci sare capra neagră.' }, s: { obiecte: cu(AN_MUNTE, 'm5', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Deci, de jos în sus: stepă, stejar, fag, conifere, jnepeni și pajiști alpine!', s: { obiecte: [ETAJE] } },

  // Lunca, Delta și marea
  { cap: 5, c: 'B', poza: 'arata', t: 'Pe malurile râurilor, în lunci, cresc sălcii și plopi, care iubesc apa. Această vegetație nu ține de etaje, ci de umezeala locului.', s: { obiecte: LUNCA } },
  { c: 'B', poza: 'arata', t: 'Delta Dunării e plină de stuf, papură și nuferi. Aici trăiesc pelicani, lebede, egrete, cormorani și multe alte păsări. Unele vin primăvara și pleacă toamna. În ape sunt crapi, știuci și somni.', s: { obiecte: DELTA } },
  { c: 'B', poza: 'arata', t: 'Din Marea Neagră urcă pe Dunăre sturionii, ca morunul și nisetrul. În Marea Neagră trăiesc delfini, hamsii și calcani.', s: { obiecte: MARE } },
  { c: 'B', q: { text: 'Ce plantă formează întinderi mari în Delta Dunării?', var: ['stuful', 'bradul', 'floarea de colț'], corect: 'stuful', bine: 'Corect! Stuful acoperă mari întinderi din Deltă.', rau: 'Bradul și floarea de colț sunt la munte. În Deltă cresc mai ales stuful și papura.' }, s: { obiecte: DELTA } },
  { c: 'B', q: { text: 'Unde trăiesc delfinii în România?', var: ['în Marea Neagră', 'în râul Olt', 'în lacul Bâlea'], corect: 'în Marea Neagră', bine: 'Bravo! Delfinii trăiesc în apa sărată a mării.', rau: 'Râurile și lacurile de munte au apă dulce. Delfinii trăiesc în Marea Neagră.' }, s: { obiecte: MARE } },

  // Solurile
  { cap: 6, c: 'B', poza: 'arata', t: 'Plantele cresc în sol, stratul afânat de la suprafața pământului. Sub el se află roca. Solul s-a format foarte încet, în mii de ani, din roca mărunțită și din resturile plantelor și ale animalelor, cu ajutorul apei și al aerului.', s: { obiecte: [SOL] } },
  { c: 'B', poza: 'arata', t: 'Partea închisă la culoare a solului se numește humus. Ea se formează din frunze, rădăcini și vietăți putrezite. Humusul hrănește plantele. Cu cât solul are mai mult humus, cu atât e mai fertil, adică dă recolte mai bogate.', s: { obiecte: HUMUS } },
  { c: 'B', poza: 'arata', t: 'În câmpii, sub stepă și silvostepă, sunt cernoziomurile: soluri negre, cu mult humus, cele mai fertile din țară. Pe ele se cultivă grâu, porumb și floarea-soarelui.', s: { obiecte: CERNO } },
  { c: 'B', poza: 'arata', t: 'Sub pădurile de pe dealuri sunt soluri brune, mai deschise la culoare. La munte, solul e subțire și are multe pietre. În lunci sunt soluri aduse de ape.', s: { obiecte: SOLURI } },
  { c: 'B', q: { text: 'Cum se numește partea solului care hrănește plantele?', var: ['humusul', 'roca', 'nisipul'], corect: 'humusul', bine: 'Corect! Humusul se formează din resturi de plante și animale.', rau: 'Roca e sub sol, iar nisipul are puțină hrană. Partea care hrănește plantele e humusul.' }, s: { obiecte: HUMUS } },
  { c: 'B', q: { text: 'Unde se află cele mai fertile soluri?', var: ['în câmpii', 'pe vârfurile munților', 'pe stânci'], corect: 'în câmpii', bine: 'Bravo! Cernoziomurile din câmpii sunt cele mai fertile.', rau: 'La munte solul e subțire și pietros. Cele mai fertile soluri, cernoziomurile, sunt în câmpii.' }, s: { obiecte: SOLURI } },

  // Ocrotim natura
  { cap: 7, c: 'B', poza: 'arata', t: 'Oamenii au tăiat multe păduri și au arat aproape toată stepa. Unele plante și animale au devenit rare. De aceea, natura e ocrotită prin lege, în arii protejate: parcuri naționale și rezervații naturale.', s: { obiecte: OCROTIT } },
  { c: 'B', poza: 'arata', t: 'Parcul Național Retezat a fost primul parc național al țării. Delta Dunării este rezervație a biosferei și face parte din patrimoniul natural al lumii.', s: { obiecte: cu(OCROTIT, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Unele plante și animale sunt declarate monumente ale naturii: floarea de colț, tisa, capra neagră, zimbrul. Nu avem voie să le culegem sau să le vânăm.', s: { obiecte: MONUMENTE } },
  { c: 'B', q: { text: 'În drumeție găsești o floare de colț. Ce faci?', var: ['o fotografiez și o las acolo', 'o culeg pentru acasă', 'o smulg cu rădăcină'], corect: 'o fotografiez și o las acolo', bine: 'Corect! Floarea de colț e ocrotită de lege.', rau: 'Floarea de colț e monument al naturii. Nu o culegem: o fotografiem și o lăsăm în locul ei.' }, s: { obiecte: MONUMENTE } },
  { c: 'B', q: { text: 'Care a fost primul parc național al României?', var: ['Parcul Național Retezat', 'parcul din centrul orașului', 'Câmpia Română'], corect: 'Parcul Național Retezat', bine: 'Bravo! Retezatul a fost primul parc național al țării.', rau: 'Un parc de oraș nu e parc național, iar Câmpia Română e o formă de relief. Primul a fost Parcul Național Retezat.' }, s: { obiecte: OCROTIT } },

  // Exersăm și capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum potrivim. Îți spun o plantă, un animal sau un sol, iar tu alegi locul lui. Privește din nou etajele.', s: { obiecte: [ETAJE] } },
  { c: 'B', q: { text: 'Pe un munte urci din pădurea de fag. Ce întâlnești mai sus?', var: ['pădurea de conifere', 'pădurea de stejar', 'stepa'], corect: 'pădurea de conifere', bine: 'Corect! După fag urmează coniferele, apoi jnepenii și pajiștile alpine.', rau: 'Stejarul și stepa sunt mai jos. Deasupra fagului urmează pădurea de conifere.' }, s: { obiecte: [ETAJE] } },
  { c: 'B', q: { text: 'Pe ce sol cultivă fermierii cel mai bine grâul?', var: ['pe cernoziom', 'pe solul pietros de munte', 'pe nisipul plajei'], corect: 'pe cernoziom', bine: 'Bravo! Cernoziomul e negru și bogat în humus.', rau: 'Solul pietros și nisipul au puțin humus. Grâul crește cel mai bine pe cernoziom.' }, s: { obiecte: CERNO } },
  { c: 'B', poza: 'arata', t: 'Prima capcană: stepa de azi aproape că nu se mai vede. Pe cernoziomurile fertile, oamenii au arat pământul și au făcut lanuri. Unde vezi azi grâu și porumb, odinioară era stepă.', s: { obiecte: [ob('x1', '🌿', 'odinioară: stepă', 200, 150, 80), ob('x2', '🌾', 'azi: lanuri', 424, 150, 80)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu orice pădure e de brad. Pe dealuri cresc stejari și fagi, care își pierd frunzele toamna. Brazii și molizii sunt mai ales la munte. Și a treia: delfinul nu trăiește în Dunăre, ci în apa sărată a mării.', s: { obiecte: [obi('y1', '🌳', 'dealuri: foioase', 130, 150, 80), obi('y2', '🌲', 'munți: conifere', 312, 150, 80), obi('y3', '🐬', 'delfinul: în mare', 494, 150, 80)] } },
  { c: 'B', q: { text: 'O pădure de pe un deal jos, care își pierde frunzele toamna, este probabil de:', var: ['stejar', 'brad', 'molid'], corect: 'stejar', bine: 'Corect! Stejarul crește pe dealurile joase și își pierde frunzele toamna.', rau: 'Bradul și molidul au ace și rămân verzi iarna. Pe dealul jos, pădurea e probabil de stejar.' } },
  { c: 'B', q: { text: 'Care afirmație este adevărată?', var: ['Ursul brun trăiește în pădurile de la munte', 'Pelicanul trăiește pe vârful munților', 'Delfinul trăiește în râul Olt'], corect: 'Ursul brun trăiește în pădurile de la munte', bine: 'Bravo! Ai ocolit toate capcanele.', rau: 'Pelicanul trăiește în Deltă, iar delfinul în mare. Adevărat e că ursul brun trăiește în pădurile de la munte.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre vegetația, animalele și solurile României.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Mai sus e mai rece, așa că vegetația e așezată în etaje.', 'De jos în sus: stepă și silvostepă, stejar, fag, conifere, jnepeni, pajiști alpine.', 'Câmpie: popândăul, iepurele. Păduri: căprioara, mistrețul, lupul. Munte: ursul, cerbul, capra neagră.', 'Delta: stuf, papură, nuferi; pelicani, lebede, pești. Marea Neagră: delfini, sturioni.', 'Solul: strat afânat, cu humus; sub el e roca.', 'Cernoziomurile din câmpii sunt cele mai fertile soluri.', 'Ocrotim: Parcul Național Retezat, Delta Dunării, floarea de colț, capra neagră, zimbrul.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['vegetație: plantele care cresc într-un loc', 'faună: animalele sălbatice ale unui loc', 'stepă: întindere cu ierburi care rezistă la secetă', 'conifere: copaci cu ace, verzi și iarna', 'humus: partea din sol care hrănește plantele', 'monument al naturii: plantă sau animal ocrotit de lege'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Cu cât urcăm, e mai rece; de aceea vegetația e așezată în etaje.',
    'De jos în sus: stepă și silvostepă, păduri de stejar, păduri de fag, păduri de conifere (brad, molid, pin), jnepeni, pajiști alpine.',
    'Animale: în stepă – popândăul, hârciogul, iepurele; în pădurile de stejar și fag – căprioara, mistrețul, lupul, vulpea; la munte – ursul brun, cerbul, râsul, capra neagră.',
    'Delta Dunării: stuf, papură, nuferi; pelicani, lebede, egrete; crap, știucă, somn. Marea Neagră: delfini, hamsii, calcani; sturionii urcă pe Dunăre.',
    'Solul este stratul afânat de la suprafața pământului; humusul îl face fertil. Sub sol se află roca.',
    'Cernoziomurile, negre, din câmpii, sunt cele mai fertile. Pe dealuri sunt soluri brune, la munte soluri subțiri.',
    'Natura e ocrotită de lege: Parcul Național Retezat (primul), Rezervația Biosferei Delta Dunării; monumente ale naturii: floarea de colț, tisa, capra neagră, zimbrul.',
  ],
  cuvinte: [
    { cuvant: 'vegetație', sens: 'toate plantele care cresc într-un loc' },
    { cuvant: 'faună', sens: 'toate animalele sălbatice ale unui loc' },
    { cuvant: 'stepă', sens: 'întindere cu ierburi care rezistă la secetă' },
    { cuvant: 'conifere', sens: 'copaci cu frunze ca acele, verzi și iarna (brad, molid, pin)' },
    { cuvant: 'humus', sens: 'partea închisă la culoare a solului, care hrănește plantele' },
    { cuvant: 'monument al naturii', sens: 'plantă, animal sau loc ocrotit de lege' },
  ],
  intrebari: [
    { q: 'Scrie etajele de vegetație, de jos în sus.', r: 'Stepă și silvostepă, păduri de stejar, păduri de fag, păduri de conifere, jnepeni, pajiști alpine.' },
    { q: 'Care sunt cele mai fertile soluri și unde se află?', r: 'Cernoziomurile, în câmpii.' },
    { q: 'Numește două monumente ale naturii.', r: 'De exemplu: floarea de colț și capra neagră (sau tisa, zimbrul).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Mai sus → mai rece: stepă, stejar, fag, conifere, jnepeni, pajiști alpine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce vegetație e cel mai jos, la câmpie?', null, 'stepa', ['pajiștea alpină', 'pădurea de molid']),
    e('Unde trăiește pelicanul?', null, 'în Delta Dunării', ['pe vârful munților', 'în pădurea de fag']),
    e('Ce sol e cel mai fertil?', null, 'cernoziomul', ['solul pietros de munte', 'nisipul']),
    e('Ce animal trăiește în pădurile de conifere?', null, 'ursul brun', ['popândăul', 'pelicanul']),
    // mediu
    e('Ce se află sub stratul de sol?', null, 'roca', ['humusul', 'iarba'], 'Sub sol se află roca.'),
    e('Ce copaci rămân verzi și iarna?', null, 'bradul și molidul', ['stejarul și fagul', 'teiul și salcia'], 'Coniferele au ace care nu cad toamna.'),
    e('Ce copaci cresc în lunca râurilor?', null, 'sălcii și plopi', ['brazi și molizi', 'jnepeni'], 'Salcia și plopul iubesc apa.'),
    e('Care este un monument al naturii?', null, 'floarea de colț', ['păpădia', 'porumbul'], 'Floarea de colț, tisa, capra neagră, zimbrul.'),
    e('Ce pești urcă din Marea Neagră pe Dunăre?', null, 'sturionii', ['păstrăvii de munte', 'peștii aurii'], 'Morunul și nisetrul sunt sturioni.'),
    e('Cum se numesc toate animalele sălbatice ale unui loc?', null, 'fauna', ['vegetația', 'solul']),
    // de gândire
    e('De ce vezi azi puțină stepă la câmpie?', null, 'a fost transformată în lanuri', ['a fost acoperită de mare', 's-a mutat la munte'], 'Pe cernoziom, oamenii au făcut culturi.'),
    e('Pe un munte urci din pădurea de fag. Ce întâlnești mai sus?', null, 'pădurea de conifere', ['pădurea de stejar', 'stepa'], 'După fag urmează coniferele, apoi jnepenii și pajiștile alpine.'),
    e('De ce nu cresc copaci pe vârfurile cele mai înalte?', null, 'e prea frig și bate vântul', ['nu e deloc apă', 'sunt prea mulți oameni'], 'Sus rămân doar tufe scunde și ierburi.'),
    e('De ce e cernoziomul atât de fertil?', null, 'are mult humus', ['are multe pietre', 'e foarte nisipos'], 'Humusul hrănește plantele.'),
  ];
}
