// Istorie, clasa a IV-a (varianta Integrală): Istorici și cronicari despre personalități ale minorităților — toată lecția
// de la școală, spusă concis. Ce știm deja: personalitatea, minoritatea națională, Transilvania multietnică, izvoarele
// istorice (scrise și nescrise). Cronicarul (cronică, letopiseț) și istoricul; cronicarii Moldovei: Grigore Ureche („De la
// Râm ne tragem”), Miron Costin, Ion Neculce („O samă de cuvinte”); Dimitrie Cantemir, „Descrierea Moldovei” (în latină,
// pentru Academia din Berlin; descrie și neamurile din Moldova). Personalități: Matia Corvin (Cluj, 1443; fiul lui Iancu de
// Hunedoara; rege al Ungariei; biblioteca; corbul din stemă; istoricul Antonio Bonfini; „regele cel drept”; statuia din
// Cluj), Johannes Honterus (sas din Brașov, secolul al XVI-lea: școala, tipografia, harta Transilvaniei din 1532, statuia
// de lângă Biserica Neagră), Samuel von Brukenthal (sas, guvernator al Transilvaniei; muzeul din Sibiu, deschis în 1817).
// Exersăm: axa timpului, personalitate – oraș. Capcane: cronicarul nu e mereu imparțial, minoritate ≠ mai puțin important,
// personalitățile minorităților sunt ale tuturor. Varianta De bază: cl4-istorie-cronicari-minoritati. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-cronicari-minoritati-integral', baza: 'cl4-istorie-cronicari-minoritati', titlu: 'Istorici și cronicari despre personalități ale minorităților', icon: '📜', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-cronicari-minoritati'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Cronicari și istorici', 'Cantemir și neamurile Moldovei', 'Matia Corvin', 'Honterus și Brukenthal', 'Exersăm împreună', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim și Ce știm deja
const START = [ob('s1', '📜', 'cronici vechi', 200, 140, 100), ob('s2', '🤝', 'oameni din mai multe popoare', 430, 140, 100), et('s3', 'o istorie scrisă de toți și despre toți', 312, 290, '#fde68a', 20)];
const PERS = [ob('p1', '⭐', 'personalitate', 170, 130, 90), ob('p2', '📚', 'izvoare scrise', 460, 130, 90), et('p3', 'PERSONALITATE: om care a făcut lucruri importante', 312, 290, '#bbf7d0', 17)];
const MINORITATE = [ob('m0', '🇷🇴', 'cetățeni români', 170, 120, 90), ob('m01', '🗣️', 'altă limbă maternă, alte tradiții', 460, 120, 90), et('m02', 'MINORITATE NAȚIONALĂ', 312, 260, '#bbf7d0', 22), et('m03', 'maghiari, germani, romi, ucraineni, turci, tătari...', 312, 315, '#fffbea', 16)];
const IZVOARE = [ob('i1', '🪙', 'nescrise: monede, unelte, clădiri', 170, 130, 90), ob('i2', '📜', 'scrise: documente, scrisori, cronici', 460, 130, 90), et('i3', 'IZVOR ISTORIC: urmă din trecut', 312, 290, '#fde68a', 20)];

// Cronicari și istorici
const CRON_IST = [ob('c1', '✍️', 'CRONICARUL: scrie an după an', 170, 130, 90), ob('c2', '🔎', 'ISTORICUL: cercetează și compară', 460, 130, 90), et('c3', 'LETOPISEȚ: cronică, scrierea anilor', 312, 290, '#bbf7d0', 20)];
const CRONICARI = [ob('r1', '📖', 'Grigore Ureche', 112, 120, 80), ob('r2', '📖', 'Miron Costin', 312, 120, 80), ob('r3', '📖', 'Ion Neculce', 512, 120, 80), et('r4', 'cronicari ai Moldovei, în limba română', 312, 255, '#fde68a', 19), et('r5', 'Ureche: „De la Râm ne tragem”', 312, 310, '#fffbea', 18)];
const NECULCE = [ob('n1', '📖', 'Costin continuă letopisețul lui Ureche', 170, 130, 90), ob('n2', '📜', 'Neculce: „O samă de cuvinte”', 460, 130, 90), et('n3', 'O SAMĂ DE CUVINTE: niște povestiri, legende', 312, 290, '#fffbea', 18)];

// Cantemir
const CANTEMIR = [ob('d1', '📚', 'Dimitrie Cantemir, domn și învățat', 112, 120, 80), ob('d2', '🗺️', '„Descrierea Moldovei”', 312, 120, 80), ob('d3', '🏛️', 'Academia din Berlin', 512, 120, 80), et('d4', 'scrisă în latină, limba învățaților Europei', 312, 270, '#fffbea', 18)];
const NEAMURI = [ob('q1', '⛰️', 'munți, ape, orașe', 112, 130, 80), ob('q2', '🧑‍🌾', 'românii', 312, 130, 80), ob('q3', '🤝', 'greci, armeni, evrei, unguri...', 512, 130, 80), et('q4', 'Cantemir descrie și neamurile din Moldova', 312, 290, '#bbf7d0', 19)];

// Matia Corvin
const MATIA = [ob('m1', '🏠', 'născut la Cluj, 1443', 112, 130, 80), ob('m2', '🛡️', 'fiul lui Iancu de Hunedoara', 312, 130, 80), ob('m3', '👑', 'rege al Ungariei', 512, 130, 80), et('m4', 'Matia Corvin', 312, 290, '#fde68a', 22)];
const BIBLIO = [ob('b1', '👑', 'peste treizeci de ani rege', 170, 130, 90), ob('b2', '📚', 'o bibliotecă vestită', 460, 130, 90), et('b3', 'cărți scrise de mână, împodobite', 312, 290, '#fffbea', 20)];
const CORB = [ob('k1', '🐦', 'corbul cu un inel în cioc', 170, 130, 90), ob('k2', '📜', 'corvus = corb, în latină', 460, 130, 90), et('k3', 'de aici numele: Corvin', 312, 290, '#bbf7d0', 22)];
const MATIA2 = [ob('n1', '📜', 'Antonio Bonfini, istoric', 112, 130, 80), ob('n2', '🧥', '„regele cel drept”', 312, 130, 80), ob('n3', '🗽', 'statuia din Cluj', 512, 130, 80), et('n4', 'cinstit de maghiari, dar și de români', 312, 290, '#bbf7d0', 19)];

// Honterus și Brukenthal
const HONT0 = [ob('h0', '🎓', 'a învățat în alte țări', 170, 130, 90), ob('h01', '🏙️', 'sas din Brașov', 460, 130, 90), et('h02', 'Johannes Honterus: secolul al XVI-lea', 312, 290, '#fde68a', 20)];
const HONTERUS = [ob('h1', '🏫', 'o școală', 112, 120, 80), ob('h2', '🖨️', 'o tipografie', 312, 120, 80), ob('h3', '🗺️', 'harta Transilvaniei, 1532', 512, 120, 80), et('h4', 'TIPOGRAFIE: atelierul unde se tipăresc cărți', 312, 260, '#fffbea', 17), et('h5', 'statuia lui: lângă Biserica Neagră', 312, 312, '#bbf7d0', 18)];
const BRUK0 = [ob('g1', '🏛️', 'guvernator al Transilvaniei', 170, 130, 90), ob('g2', '👑', 'în numele Mariei Tereza', 460, 130, 90), et('g3', 'Samuel von Brukenthal: secolul al XVIII-lea', 312, 290, '#fde68a', 19)];
const BRUK = [ob('b1', '🖼️', 'tablouri', 112, 130, 80), ob('b2', '📚', 'cărți', 312, 130, 80), ob('b3', '🪙', 'monede', 512, 130, 80), et('b4', 'Muzeul Brukenthal, Sibiu: deschis în 1817', 312, 290, '#bbf7d0', 20)];

// Exersăm: axa 1400 – 1900, pas de un secol
const X1 = 50, P1 = 110, x1 = (an) => Math.round(X1 + ((an - 1400) / 100) * P1);
const AXA = { k: 'axa', img: axaImg(['1400', '1500', '1600', '1700', '1800', '1900'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const MA = (l = false) => pe('ma', '👑', '1443', x1(1443), l), HO = (l = false) => pe('ho', '🗺️', '1532', x1(1532), l), CA = (l = false) => pe('ca', '📚', '1716', x1(1716), l), BR = (l = false) => pe('br', '🖼️', '1817', x1(1817), l);
const LEG = [et('l1', '1443: se naște Matia, la Cluj', 312, 36, '#fffbea', 16), et('l2', '1532: harta lui Honterus', 312, 72, '#fffbea', 16), et('l3', '1716: Cantemir, „Descrierea Moldovei”', 312, 108, '#fffbea', 16), et('l4', '1817: se deschide Muzeul Brukenthal', 312, 144, '#fffbea', 16)];
const ORASE = [et('o1', 'Matia', 140, 70, '#ffffff', 20), et('o2', 'Honterus', 140, 150, '#ffffff', 20), et('o3', 'Brukenthal', 140, 230, '#ffffff', 20), et('o4', 'Sibiu', 470, 70, '#bbf7d0', 20), et('o5', 'Cluj', 470, 150, '#bbf7d0', 20), et('o6', 'Brașov', 470, 230, '#bbf7d0', 20)];

// Capcane
const PARERE = [ob('z1', '✍️', 'cronicarul: de partea cuiva?', 170, 130, 90), ob('z2', '⚖️', 'istoricul compară izvoarele', 460, 130, 90), et('z3', 'un singur izvor nu spune tot adevărul', 312, 290, '#fecaca', 19)];
const MINOR = [et('y1', 'minoritate = mai puțini oameni', 312, 90, '#fffbea', 21), et('y2', 'NU = mai puțin importanți', 312, 160, '#fecaca', 21), et('y3', 'toți cetățenii au aceleași drepturi', 312, 260, '#bbf7d0', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre cronicari și istorici și despre oameni de seamă din minoritățile țării noastre: Matia Corvin, Johannes Honterus și Samuel von Brukenthal.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă un om de seamă? Și cum aflăm despre oamenii de demult?' },
  { c: 'B', poza: 'arata', t: 'Un om de seamă, adică o personalitate, este cineva care a făcut lucruri importante pentru ceilalți. Despre cei de demult aflăm din izvoare scrise: cronici, documente și cărți de istorie.', s: { obiecte: PERS } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Îți amintești: o minoritate națională înseamnă cetățeni români care au altă limbă maternă și alte tradiții, cum sunt maghiarii, germanii, romii, ucrainenii, turcii sau tătarii.', s: { obiecte: MINORITATE } },
  { c: 'B', poza: 'arata', t: 'Am învățat și că Transilvania medievală era multietnică. Acolo trăiau români, maghiari, sași și secui. Sașii erau germani, chemați de regii Ungariei.' },
  { c: 'B', q: { text: 'Ce este o minoritate națională?', var: ['cetățeni români cu altă limbă maternă', 'turiști veniți în vacanță', 'oameni fără cetățenie'], corect: 'cetățeni români cu altă limbă maternă', bine: 'Corect! Ei sunt cetățeni români, cu altă limbă maternă și alte tradiții.', rau: 'Minoritățile naționale nu sunt turiști. Sunt cetățeni români, cu altă limbă maternă și alte tradiții.' }, s: { obiecte: MINORITATE } },
  { c: 'B', q: { text: 'Sașii din Transilvania erau:', var: ['germani', 'greci', 'turci'], corect: 'germani', bine: 'Bravo! Sașii au venit din ținuturile germane.', rau: 'Sașii au fost chemați de regii Ungariei din ținuturile germane. Erau germani.' } },
  { c: 'B', poza: 'arata', t: 'Mai știm că izvoarele istorice sunt urmele trecutului. Unele sunt nescrise, ca monedele, uneltele sau clădirile. Altele sunt scrise, ca documentele, scrisorile și cronicile. Azi ne ocupăm de cele scrise.', s: { obiecte: IZVOARE } },

  // Cronicari și istorici
  { cap: 2, c: 'B', poza: 'arata', t: 'Cronicarul nota întâmplările importante, an după an, mai ales pe cele din vremea lui. Cartea lui se numea cronică sau letopiseț, un cuvânt vechi care înseamnă scrierea anilor.', s: { obiecte: CRON_IST } },
  { c: 'B', poza: 'arata', t: 'Istoricul cercetează trecutul mai târziu. Citește multe izvoare, le compară, caută adevărul și explică de ce s-au petrecut lucrurile.', s: { obiecte: cu(CRON_IST, 'c2', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine nota întâmplările an după an, mai ales pe cele din vremea lui?', var: ['cronicarul', 'istoricul de azi', 'tipograful'], corect: 'cronicarul', bine: 'Corect! Cronicarul scria an după an. Istoricul cercetează mai târziu și compară izvoarele.', rau: 'Cel care scria an după an era cronicarul. Istoricul vine mai târziu și compară izvoarele.' }, s: { obiecte: CRON_IST } },
  { c: 'B', poza: 'arata', t: 'În Moldova au scris cronicari vestiți, în limba română: Grigore Ureche, Miron Costin și Ion Neculce. Ureche a scris că românii se trag de la Roma, cu vorbele: De la Râm ne tragem.', s: { obiecte: CRONICARI } },
  { c: 'B', poza: 'arata', t: 'Miron Costin a continuat letopisețul lui Ureche, iar Ion Neculce l-a continuat pe al lui Costin. Neculce a adunat și legende, într-o carte numită O samă de cuvinte, adică niște povestiri.', s: { obiecte: NECULCE } },
  { c: 'B', q: { text: 'Ce cronicar a adunat legende în „O samă de cuvinte”?', var: ['Ion Neculce', 'Grigore Ureche', 'Antonio Bonfini'], corect: 'Ion Neculce', bine: 'Bravo! Ion Neculce a adunat legendele în O samă de cuvinte.', rau: 'Ureche a început letopisețul, iar Bonfini era istoric italian. O samă de cuvinte este a lui Ion Neculce.' }, s: { obiecte: NECULCE } },
  { c: 'C', poza: 'gandeste', t: 'Dar cronicarii scriau doar despre români?' },

  // Cantemir și neamurile Moldovei
  { cap: 3, c: 'B', poza: 'arata', t: 'Nu doar. Dimitrie Cantemir, domn al Moldovei și mare învățat, a scris Descrierea Moldovei. Învățații de la Academia din Berlin, al cărei membru era, i-au cerut-o. De aceea a scris-o în latină, limba învățaților din toată Europa.', s: { obiecte: CANTEMIR } },
  { c: 'B', poza: 'arata', t: 'În carte, Cantemir descrie munții, apele și orașele Moldovei, dar și oamenii ei: pe români și pe celelalte neamuri care trăiau acolo, greci, armeni, evrei, unguri și alții, cu obiceiurile lor.', s: { obiecte: NEAMURI } },
  { c: 'B', q: { text: 'În ce limbă a scris Cantemir „Descrierea Moldovei”?', var: ['în latină', 'în engleză', 'în chineză'], corect: 'în latină', bine: 'Corect! Latina era atunci limba învățaților din toată Europa.', rau: 'Cantemir a scris în latină, ca s-o poată citi învățații din toată Europa.' }, s: { obiecte: CANTEMIR } },
  { c: 'B', q: { text: 'Pe cine descrie Cantemir, printre altele, în „Descrierea Moldovei”?', var: ['și neamurile care trăiau în Moldova', 'doar pe regii Franței', 'locuitorii Lunii'], corect: 'și neamurile care trăiau în Moldova', bine: 'Bravo! Și Moldova era o țară în care trăiau oameni din mai multe popoare.', rau: 'Cantemir descrie Moldova și pe toți oamenii ei: pe români și celelalte neamuri care trăiau acolo.' }, s: { obiecte: NEAMURI } },

  // Matia Corvin
  { cap: 4, c: 'B', poza: 'arata', t: 'Prima personalitate: Matia Corvin. S-a născut la Cluj, în o mie patru sute patruzeci și trei, într-o casă care se vede și azi. Era fiul lui Iancu de Hunedoara, voievodul Transilvaniei, dintr-o familie de origine română.', s: { obiecte: MATIA } },
  { c: 'B', poza: 'arata', t: 'Matia a ajuns rege al Ungariei și a domnit mai bine de treizeci de ani. A strâns o bibliotecă vestită în toată Europa, cu cărți scrise de mână și împodobite frumos.', s: { obiecte: BIBLIO } },
  { c: 'B', poza: 'arata', t: 'Pe stema familiei era un corb cu un inel în cioc. Corb se spune în latină corvus: de aici vine numele Corvin.', s: { obiecte: CORB } },
  { c: 'B', q: { text: 'De unde vine numele „Corvin”?', var: ['de la corbul din stemă', 'de la un râu', 'de la o cetate'], corect: 'de la corbul din stemă', bine: 'Corect! Corvus înseamnă corb, în latină.', rau: 'Pe stema familiei era un corb. Corb se spune corvus, în latină: de aici vine numele Corvin.' }, s: { obiecte: CORB } },
  { c: 'B', poza: 'arata', t: 'Istoricul italian Antonio Bonfini a trăit la curtea lui și a scris despre domnia lui. În poveștile populare maghiare, Matia este regele cel drept, care umbla printre oameni în haine simple, ca să vadă dacă sunt judecați cinstit. Statuia lui se află în centrul Clujului.', s: { obiecte: MATIA2 } },
  { c: 'B', q: { text: 'Cine a scris despre domnia lui Matia, trăind la curtea lui?', var: ['Antonio Bonfini', 'Ion Neculce', 'Dimitrie Cantemir'], corect: 'Antonio Bonfini', bine: 'Bravo! Istoricul italian Antonio Bonfini.', rau: 'Neculce și Cantemir au trăit mult mai târziu, în Moldova. Despre Matia a scris istoricul italian Antonio Bonfini.' }, s: { obiecte: MATIA2 } },
  { c: 'B', q: { text: 'Al cui fiu era Matia Corvin?', var: ['al lui Iancu de Hunedoara', 'al lui Mihai Viteazul', 'al lui Ștefan cel Mare'], corect: 'al lui Iancu de Hunedoara', bine: 'Corect! Iancu de Hunedoara a fost voievod al Transilvaniei.', rau: 'Matia era fiul lui Iancu de Hunedoara, voievodul Transilvaniei.' }, s: { obiecte: MATIA } },

  // Honterus și Brukenthal
  { cap: 5, c: 'B', poza: 'arata', t: 'Johannes Honterus a fost un sas din Brașov, care a trăit în secolul al șaisprezecelea. A învățat la universități din alte țări și s-a întors acasă cu multe cunoștințe.', s: { obiecte: HONT0 } },
  { c: 'B', poza: 'arata', t: 'La Brașov a pus bazele unei școli și a deschis o tipografie, ca să se tipărească acolo cărți pentru elevi. În o mie cinci sute treizeci și doi a desenat o hartă a Transilvaniei. Azi, statuia lui stă lângă Biserica Neagră.', s: { obiecte: HONTERUS } },
  { c: 'B', q: { text: 'Ce a desenat Honterus în 1532?', rostit: 'Ce a desenat Honterus în o mie cinci sute treizeci și doi?', var: ['o hartă a Transilvaniei', 'stema Moldovei', 'o corabie'], corect: 'o hartă a Transilvaniei', bine: 'Bravo! Harta lui Honterus arăta orașele, râurile și munții Transilvaniei.', rau: 'Honterus a desenat o hartă a Transilvaniei.' }, s: { obiecte: cu(HONTERUS, 'h3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Samuel von Brukenthal, tot sas, a trăit în secolul al optsprezecelea. A fost guvernator al Transilvaniei, adică a condus-o în numele împărătesei Maria Tereza, de la Viena.', s: { obiecte: BRUK0 } },
  { c: 'B', poza: 'arata', t: 'Brukenthal a strâns în palatul lui din Sibiu tablouri, cărți și monede. După dorința lui, colecțiile au fost deschise pentru public în o mie opt sute șaptesprezece. Muzeul Brukenthal este unul dintre cele mai vechi muzee din țară.', s: { obiecte: BRUK } },
  { c: 'B', q: { text: 'Ce funcție a avut Samuel von Brukenthal?', var: ['guvernator al Transilvaniei', 'rege al Ungariei', 'cronicar al Moldovei'], corect: 'guvernator al Transilvaniei', bine: 'Corect! A condus Transilvania în numele împărătesei Maria Tereza.', rau: 'Rege al Ungariei a fost Matia. Brukenthal a fost guvernator al Transilvaniei.' }, s: { obiecte: BRUK0 } },
  { c: 'B', q: { text: 'Unde se află Muzeul Brukenthal?', var: ['la Sibiu', 'la Iași', 'la Constanța'], corect: 'la Sibiu', bine: 'Bravo! În palatul lui Brukenthal din Sibiu.', rau: 'Muzeul Brukenthal este la Sibiu, în palatul în care și-a strâns colecțiile.' }, s: { obiecte: BRUK } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Așezăm pe axa timpului, cu pasul de un secol: nașterea lui Matia, în o mie patru sute patruzeci și trei, și harta lui Honterus, din o mie cinci sute treizeci și doi.', s: { obiecte: [AXA, ...MA(true), ...HO(true), ...LEG.slice(0, 2)] } },
  { c: 'C', poza: 'gandeste', t: 'Adaug cartea lui Cantemir, din o mie șapte sute șaisprezece, și Muzeul Brukenthal, din o mie opt sute șaptesprezece.', s: { obiecte: [AXA, ...MA(), ...HO(), ...CA(true), ...BR(true), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la „Descrierea Moldovei” (1716) până la deschiderea Muzeului Brukenthal (1817)?', rostit: 'Câți ani au trecut de la Descrierea Moldovei, din o mie șapte sute șaisprezece, până la deschiderea Muzeului Brukenthal, din o mie opt sute șaptesprezece?', var: [101, 111, 91], corect: 101, bine: 'Corect! O mie opt sute șaptesprezece minus o mie șapte sute șaisprezece fac o sută unu ani.', rau: 'Scădem: o mie opt sute șaptesprezece minus o mie șapte sute șaisprezece fac o sută unu ani.' }, s: { obiecte: [AXA, ...MA(), ...HO(), ...CA(true), ...BR(true), ...LEG] } },
  { c: 'B', q: { text: 'Care dintre ei a trăit primul?', var: ['Matia Corvin', 'Honterus', 'Brukenthal'], corect: 'Matia Corvin', bine: 'Corect! Matia stă cel mai la stânga pe axă.', rau: 'Pe axă, cel mai la stânga stă Matia, născut în o mie patru sute patruzeci și trei.' }, s: { obiecte: [AXA, ...MA(true), ...HO(), ...CA(), ...BR(), ...LEG] } },
  { c: 'B', poza: 'arata', t: 'Acum potrivim fiecare personalitate cu orașul ei. Matia, Honterus și Brukenthal; Sibiu, Cluj și Brașov.', s: { obiecte: ORASE } },
  { c: 'B', q: { text: 'Ce oraș se potrivește cu Honterus?', var: ['Brașov', 'Cluj', 'Sibiu'], corect: 'Brașov', bine: 'Bravo! Matia: Cluj. Honterus: Brașov. Brukenthal: Sibiu.', rau: 'Cluj e orașul lui Matia, iar Sibiu al lui Brukenthal. Honterus e legat de Brașov.' }, s: { obiecte: cu(ORASE, ['o2', 'o6'], { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: cronicarul nu e mereu imparțial. Uneori scria din auzite sau ținea cu un domn ori cu un neam. De aceea, istoricul nu se bazează pe un singur izvor, ci le compară.', s: { obiecte: PARERE } },
  { c: 'B', q: { text: 'Un istoric găsește două cronici care spun lucruri diferite. Ce face?', var: ['le compară și caută alte izvoare', 'o alege pe cea mai frumoasă', 'le aruncă pe amândouă'], corect: 'le compară și caută alte izvoare', bine: 'Bravo! Așa lucrează istoricul: compară și caută dovezi.', rau: 'Istoricul nu alege după frumusețe. Compară izvoarele și caută și altele, ca să afle adevărul.' }, s: { obiecte: PARERE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: minoritate înseamnă doar că sunt mai puțini oameni, nu că sunt mai puțin importanți. Toți cetățenii au aceleași drepturi.', s: { obiecte: MINOR } },
  { c: 'B', q: { text: '„Minoritate” înseamnă:', var: ['mai puțini oameni, la fel de importanți', 'oameni mai puțin importanți', 'oameni fără drepturi'], corect: 'mai puțini oameni, la fel de importanți', bine: 'Corect! Și toți au aceleași drepturi.', rau: 'Minoritate înseamnă doar că sunt mai puțini. Sunt la fel de importanți și au aceleași drepturi.' }, s: { obiecte: MINOR } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: personalitățile minorităților nu sunt doar ale lor. Matia e cinstit și de maghiari, și de români. Școala lui Honterus și muzeul lui Brukenthal sunt ale tuturor. Ei fac parte din istoria noastră, a tuturor.', s: { obiecte: MATIA2 } },
  { c: 'B', q: { text: 'Muzeul Brukenthal este:', var: ['al tuturor celor care îl vizitează', 'doar al sașilor', 'închis pentru copii'], corect: 'al tuturor celor care îl vizitează', bine: 'Bravo! Brukenthal a vrut ca toți să-i poată vedea colecțiile.', rau: 'Brukenthal a deschis colecțiile pentru public. Muzeul este al tuturor.' }, s: { obiecte: BRUK } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre cronicari, istorici și personalitățile minorităților.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Cronicarul scrie întâmplările an după an; istoricul compară izvoarele.', 'Cronicarii Moldovei: Grigore Ureche, Miron Costin, Ion Neculce.', 'Cantemir, „Descrierea Moldovei” (în latină): și neamurile din Moldova.', 'Matia Corvin: Cluj, 1443; fiul lui Iancu; rege al Ungariei; Bonfini.', 'Honterus, sas din Brașov: școala, tipografia, harta din 1532.', 'Brukenthal, sas, guvernator: muzeul din Sibiu, deschis în 1817.', 'Personalitățile minorităților fac parte din istoria tuturor.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['cronicar: cel care scrie întâmplările, an după an', 'letopiseț: cronică, scrierea anilor', 'istoric: cel care cercetează trecutul', 'minoritate națională: cetățeni cu altă limbă maternă', 'tipografie: atelierul unde se tipăresc cărți', 'guvernator: conducătorul unei provincii'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Cronicarul nota întâmplările an după an, într-o cronică (letopiseț); istoricul cercetează mai târziu și compară izvoarele.',
    'Cronicari ai Moldovei: Grigore Ureche („De la Râm ne tragem”), Miron Costin, Ion Neculce („O samă de cuvinte”).',
    'Dimitrie Cantemir a scris „Descrierea Moldovei”, în latină; acolo descrie și neamurile care trăiau în Moldova.',
    'Matia Corvin: născut la Cluj în 1443, fiul lui Iancu de Hunedoara, rege al Ungariei; istoricul Antonio Bonfini a scris despre el.',
    'Johannes Honterus, sas din Brașov (secolul al XVI-lea): școala, tipografia, harta Transilvaniei din 1532.',
    'Samuel von Brukenthal, sas, guvernator al Transilvaniei: colecțiile lui din Sibiu au devenit muzeu în 1817.',
    'Minoritate înseamnă mai puțini oameni, nu mai puțin importanți; personalitățile lor fac parte din istoria tuturor.',
  ],
  cuvinte: [
    { cuvant: 'cronicar', sens: 'cel care scrie întâmplările importante, an după an' },
    { cuvant: 'letopiseț', sens: 'cronică; scriere a anilor' },
    { cuvant: 'istoric', sens: 'cel care cercetează trecutul și compară izvoarele' },
    { cuvant: 'minoritate națională', sens: 'cetățeni români cu altă limbă maternă și alte tradiții' },
    { cuvant: 'tipografie', sens: 'atelierul în care se tipăresc cărți' },
    { cuvant: 'guvernator', sens: 'conducătorul unei provincii, în numele unui împărat' },
  ],
  intrebari: [
    { q: 'Prin ce se deosebește istoricul de cronicar?', r: 'Cronicarul scria an după an; istoricul cercetează mai târziu și compară izvoarele.' },
    { q: 'Ce oraș se leagă de Matia Corvin, de Honterus și de Brukenthal?', r: 'Matia: Cluj. Honterus: Brașov. Brukenthal: Sibiu.' },
    { q: 'Ce a scris Dimitrie Cantemir și în ce limbă?', r: '„Descrierea Moldovei”, în limba latină.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Matia: Cluj. Honterus: Brașov. Brukenthal: Sibiu. Istoricul compară izvoarele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce popor erau Honterus și Brukenthal?', null, 'sași', ['secui', 'greci'], 'Amândoi erau sași din Transilvania.'),
    e('Unde se află Muzeul Brukenthal?', null, 'la Sibiu', ['la Iași', 'la Constanța'], 'Muzeul Brukenthal este la Sibiu.'),
    e('În ce oraș s-a născut Matia Corvin?', null, 'Cluj', ['Suceava', 'Craiova'], 'Matia s-a născut la Cluj, într-o casă care se vede și azi.'),
    e('Ce pasăre era pe stema familiei Corvinilor?', null, 'corbul', ['vulturul', 'porumbelul'], 'Corbul cu un inel în cioc. Corvus înseamnă corb.'),
    // mediu
    e('Cum se mai numește o cronică veche?', null, 'letopiseț', ['abecedar', 'hartă'], 'Letopisețul este scrierea anilor.'),
    e('Cine a scris „De la Râm ne tragem”?', null, 'Grigore Ureche', ['Ion Neculce', 'Johannes Honterus'], 'Grigore Ureche, cronicar al Moldovei.'),
    e('Cine a adunat legende în „O samă de cuvinte”?', null, 'Ion Neculce', ['Miron Costin', 'Antonio Bonfini'], 'Ion Neculce a scris O samă de cuvinte.'),
    e('Ce a deschis Honterus la Brașov, pe lângă școală?', null, 'o tipografie', ['un port', 'o mină de sare'], 'În tipografia lui se tipăreau cărți pentru elevi.'),
    e('Ce a scris Antonio Bonfini?', null, 'despre domnia lui Matia', ['harta Transilvaniei', 'Descrierea Moldovei'], 'Bonfini, istoric italian, a trăit la curtea lui Matia.'),
    e('În ce an s-a deschis Muzeul Brukenthal?', null, '1817', ['1443', '1532'], 'Muzeul s-a deschis în o mie opt sute șaptesprezece.'),
    // de gândire
    e('De ce a scris Cantemir în latină?', null, 'ca să-l citească învățații din toată Europa', ['nu știa românește', 'era mai scurt'], 'Latina era atunci limba învățaților Europei.'),
    e('De ce compară istoricul mai multe izvoare?', null, 'un singur izvor poate greși', ['ca să termine repede', 'pentru că așa e frumos'], 'Cronicarul putea scrie din auzite sau putea ține cu cineva.'),
    e('„Minoritate” înseamnă:', null, 'mai puțini oameni, la fel de importanți', ['oameni mai puțin importanți', 'oameni fără drepturi'], 'Toți cetățenii au aceleași drepturi.'),
    e('Care a fost ordinea în timp?', null, 'Matia, Honterus, Brukenthal', ['Brukenthal, Matia, Honterus', 'Honterus, Brukenthal, Matia'], 'Secolul al cincisprezecelea, al șaisprezecelea, apoi al optsprezecelea.'),
  ];
}
