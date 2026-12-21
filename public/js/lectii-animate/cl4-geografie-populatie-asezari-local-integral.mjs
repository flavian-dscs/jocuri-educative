// Geografie, clasa a IV-a (varianta Integrală): Orizontul local – populație, așezări, activități — toată lecția, concis.
// Ce știm deja: localitatea (sat sau oraș), de ce se așază oamenii în văi, în depresiuni și lângă ape. Populația (copii,
// adulți, vârstnici; numărul aflat la primărie și prin recensământ; cum crește și cum scade; navetiștii; oameni de mai
// multe naționalități). Satul (așezare rurală; vatra și moșia; sate adunate, răsfirate, risipite). Orașul (așezare
// urbană; centrul, cartierele, zona industrială; dotări, transport în comun). Comuna (sate cu o primărie, reședința
// comunei), orașul, municipiul, reședința de județ; primarul și consiliul local. Activitățile: agricultura, industria,
// construcțiile, comerțul, transporturile, serviciile, turismul; legătura cu natura locului. Exersăm pe Valea Florilor
// (inventată), capcane, grija pentru mediu, harta meseriilor din familie.
// Varianta De bază: cl4-geografie-populatie-asezari-local. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-populatie-asezari-local-integral', baza: 'cl4-geografie-populatie-asezari-local', titlu: 'Orizontul local: populație, așezări, activități', icon: '🏘️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-populatie-asezari-local'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Populația', 'Satul', 'Orașul', 'Comuna, orașul, municipiul', 'Activitățile oamenilor', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;

const START = [ob('s1', '🏘️', '', 312, 150, 130), et('s2', 'Populație, așezări, activități', 312, 290, '#fde68a', 24)];
const STIM = [ob('k1', '🏡', 'satul', 160, 110, 70), ob('k2', '🏙️', 'orașul', 464, 110, 70), et('k3', 'oamenii se așază lângă ape, în văi și în depresiuni', 312, 260, '#fde68a', 18)];
const LOCUITORI = [ob('o1', '👶', 'copii', 110, 120, 64), ob('o2', '🧑‍🔧', 'adulți', 312, 120, 64), ob('o3', '👵', 'vârstnici', 514, 120, 64), et('o4', 'toți locuitorii = populația localității', 312, 260, '#fde68a', 20), et('o5', 'numărul lor: la primărie, din recensământ', 312, 315, '#ffffff', 18)];
const SCHIMB = [et('c0', 'populația CREȘTE', 160, 50, '#bbf7d0', 21), ob('c1', '👶', 'se nasc copii', 90, 150, 54), ob('c2', '🚚', 'vin oameni noi', 230, 150, 54),
  et('d0', 'populația SCADE', 464, 50, '#fecaca', 21), ob('d1', '🧳', 'oamenii se mută', 394, 150, 54), ob('d2', '🏙️', 'pleacă la oraș', 534, 150, 54), et('n', '🚌 navetiștii: locuiesc aici, lucrează în altă localitate', 312, 285, '#bfdbfe', 17)];
const SAT = [ob('s1', '🏡', 'case cu curți', 90, 110, 56), ob('s2', '🏫', 'școala', 240, 110, 56), ob('s3', '🏪', 'magazinul', 390, 110, 56), ob('s4', '🎭', 'căminul cultural', 540, 110, 56), et('s5', 'satul = așezare RURALĂ', 312, 250, '#bbf7d0', 22), et('s6', 'oamenii lucrează mult în agricultură', 312, 310, '#ffffff', 18)];
const casa = (x, y) => `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" fill="#b91c1c"/>`;
// satul văzut de sus: vatra (casele) și moșia (terenurile din jur) (desen 520 × 300)
const VATRA = { k: 'vatra', img: svg(`<rect width="520" height="300" fill="#fde68a"/>${[40, 80, 220, 260].map((y) => `<line x1="0" y1="${y}" x2="520" y2="${y}" stroke="#ca8a04" stroke-width="2"/>`).join('')}<ellipse cx="90" cy="70" rx="80" ry="50" fill="#16a34a"/>${txt(90, 76, 'pădure', 15, '#ffffff')}<rect x="380" y="200" width="130" height="90" fill="#86efac"/>${txt(445, 250, 'pășune', 15)}<ellipse cx="260" cy="155" rx="135" ry="80" fill="#fefce8" stroke="#374151" stroke-width="3"/>${[[200, 120], [230, 110], [265, 118], [300, 112], [325, 135], [210, 150], [245, 150], [285, 150], [320, 165], [215, 185], [255, 190], [295, 192]].map(([x, y]) => casa(x, y)).join('')}${txt(260, 225, 'vatra satului', 18)}${txt(190, 290, 'moșia satului: câmpuri, pădure, pășune', 15)}`, 520, 300), x: 312, y: 180, m: 520, h: 300 };
// trei forme de sate (desen 600 × 220)
const puncte = (pts) => pts.map(([x, y]) => casa(x, y)).join('');
const FORME_SAT = { k: 'forme', img: svg(`<rect x="10" y="10" width="180" height="170" fill="#bbf7d0"/>${puncte([[80, 80], [95, 80], [110, 80], [80, 95], [95, 95], [110, 95], [125, 95], [80, 110], [95, 110], [110, 110], [95, 125], [125, 110]])}${txt(100, 205, 'adunat (la câmpie)', 15, '#fde68a')}<rect x="210" y="10" width="180" height="170" fill="#bbf7d0"/><path d="M220 160 C 260 120, 320 110, 380 30" stroke="#3b82f6" stroke-width="6" fill="none"/>${puncte([[238, 132], [258, 120], [280, 114], [300, 108], [318, 96], [336, 82], [352, 66], [366, 50]])}${txt(300, 205, 'răsfirat (pe vale)', 15, '#fde68a')}<rect x="410" y="10" width="180" height="170" fill="#86efac"/>${puncte([[430, 40], [500, 30], [560, 70], [450, 110], [530, 130], [470, 160], [575, 165]])}${txt(500, 205, 'risipit (la munte)', 15, '#fde68a')}`, 600, 220), x: 312, y: 170, m: 600, h: 220 };
const ORAS = [ob('c1', '🏛️', 'centrul: primăria, piața', 110, 110, 60), ob('c2', '🏢', 'cartierele de locuințe', 312, 110, 60), ob('c3', '🏭', 'zona industrială', 514, 110, 60), et('c4', 'orașul = așezare URBANĂ', 312, 250, '#bfdbfe', 22), et('c5', 'spitale, licee, teatre, transport în comun', 312, 310, '#ffffff', 18)];
const COMUNA = [ob('a1', '🏡', 'satul A', 110, 110, 56), ob('a2', '🏡', 'satul B', 312, 110, 56), ob('a3', '🏡', 'satul C', 514, 110, 56), et('a4', 'sat + sat + sat = o comună', 312, 230, '#bbf7d0', 22), et('a5', 'o singură primărie, în satul reședință', 312, 300, '#fde68a', 19)];
const URBAN = [ob('u1', '🏙️', 'oraș', 110, 110, 60), ob('u2', '🌆', 'municipiu: oraș mare și important', 312, 110, 60), ob('u3', '⭐', 'reședința de județ', 514, 110, 56), et('u4', 'primarul și consiliul local conduc localitatea', 312, 280, '#fde68a', 19)];
const ACTIV = [
  ob('a1', '🚜', 'agricultura', 90, 90, 54), ob('a2', '🏭', 'industria', 240, 90, 54), ob('a3', '🏗️', 'construcțiile', 390, 90, 54), ob('a4', '🛒', 'comerțul', 540, 90, 54),
  ob('a5', '🚌', 'transporturile', 90, 240, 54), ob('a6', '🏫', 'învățământul', 240, 240, 54), ob('a7', '🏥', 'sănătatea', 390, 240, 54), ob('a8', '🏨', 'turismul', 540, 240, 54),
];
const AGRI = [ob('g1', '🌾', 'cultura plantelor', 112, 110, 64), ob('g2', '🐄', 'creșterea animalelor', 312, 110, 64), ob('g3', '🪵➜🪑', 'industria: din lemn, mobilă', 512, 110, 46), et('g4', 'industria transformă materiile prime în produse', 312, 270, '#fde68a', 18)];
const NATURA = [ob('n1', '🐑', 'la munte: oi, lemn, turism', 110, 130, 64), ob('n2', '🍇', 'la deal: livezi, vii', 312, 130, 64), ob('n3', '🌾', 'la câmpie: grâu, porumb', 514, 130, 64), et('n4', 'activitățile depind de natura locului', 312, 280, '#fde68a', 20)];
const MEDIU = [et('m1', '♻️ sortăm deșeurile pentru reciclare', 312, 70, '#bbf7d0', 20), et('m2', '🌳 plantăm copaci', 312, 140, '#bbf7d0', 20), et('m3', '🚯 nu aruncăm gunoaie pe câmp și în ape', 312, 210, '#fecaca', 20), et('m4', '🚲 mergem pe jos sau cu bicicleta', 312, 280, '#bfdbfe', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi. Azi parcurgem toată lecția despre oamenii din orizontul local: câți sunt, în ce fel de așezări trăiesc și cu ce se ocupă.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Bunica locuiește la sat și are găini, iar noi stăm la bloc, la oraș. Suntem în același orizont local?' },
  { c: 'B', poza: 'bucuros', t: 'Dacă satul bunicii e aproape de orașul tău, da! Exersăm pe Valea Florilor, o localitate inventată, iar tu te gândești la a ta.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja că localitatea este un sat sau un oraș. Oamenii și-au construit așezările lângă ape, pe văi și în depresiuni, unde e adăpost, apă și teren bun de lucrat.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Ce este o localitate?', var: ['un sat sau un oraș', 'o pădure', 'un râu'], corect: 'un sat sau un oraș', bine: 'Corect! Localitatea este locul unde trăiesc oamenii: sat sau oraș.', rau: 'Pădurea și râul sunt elemente ale naturii. Localitatea este un sat sau un oraș.' }, s: { obiecte: STIM } },
  { c: 'B', q: { text: 'De ce și-au construit oamenii casele lângă ape?', var: ['aveau apă pentru ei și pentru animale', 'apa ține cald iarna', 'acolo nu bate vântul niciodată'], corect: 'aveau apă pentru ei și pentru animale', bine: 'Bravo! Fără apă nu se poate trăi.', rau: 'Oamenii, animalele și grădinile au nevoie de apă. De aceea casele s-au construit lângă ape.' } },

  // Populația
  { cap: 2, c: 'B', poza: 'arata', t: 'Toți oamenii care locuiesc într-o localitate formează populația ei: copii, adulți și vârstnici. Numărul locuitorilor îl afli de la primărie. În toată țara, oamenii sunt numărați o dată la mai mulți ani, prin recensământ.', s: { obiecte: LOCUITORI } },
  { c: 'B', poza: 'arata', t: 'Populația se schimbă. Crește când se nasc copii și când vin oameni noi să locuiască acolo. Scade când mulți oameni se mută în altă parte. Unii locuiesc într-o localitate și merg zilnic la muncă în alta: ei se numesc navetiști.', s: { obiecte: SCHIMB } },
  { c: 'B', poza: 'arata', t: 'În multe localități trăiesc împreună români și oameni de alte naționalități, de exemplu maghiari, romi, germani sau ucraineni. Fiecare își păstrează limba și obiceiurile, iar toți trăiesc împreună, ca vecini.', s: { obiecte: [ob('p1', '🤝', '', 312, 140, 110), et('p2', 'vecini de mai multe naționalități', 312, 280, '#fde68a', 21)] } },
  { c: 'B', q: { text: 'Într-un sat s-au mutat zece familii noi. Ce se întâmplă cu populația?', var: ['crește', 'scade', 'rămâne la fel'], corect: 'crește', bine: 'Corect! Oamenii veniți să locuiască acolo măresc populația.', rau: 'Familiile noi au venit să locuiască în sat, deci numărul locuitorilor crește.' }, s: { obiecte: cu(SCHIMB, 'c2', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește numărarea tuturor locuitorilor țării?', var: ['recensământ', 'navetă', 'moșie'], corect: 'recensământ', bine: 'Bravo! Prin recensământ aflăm câți locuitori are fiecare localitate.', rau: 'Naveta e drumul zilnic la muncă, moșia e pământul satului. Numărarea locuitorilor e recensământul.' } },
  { c: 'B', q: { text: 'Tatăl Ioanei locuiește în sat și merge zilnic la fabrica din oraș. El este:', var: ['navetist', 'turist', 'vârstnic'], corect: 'navetist', bine: 'Corect! Navetistul face zilnic drumul dintre casă și locul de muncă, aflat în altă localitate.', rau: 'Turistul vine în vacanță. Cine merge zilnic la muncă în altă localitate este navetist.' }, s: { obiecte: cu(SCHIMB, 'n', { lumina: true }) } },

  // Satul
  { cap: 3, c: 'B', poza: 'arata', t: 'Așezările omenești sunt de două feluri: satele și orașele. Satul este o așezare rurală. Are case cu curți și grădini, o școală, un magazin, adesea un cămin cultural. Mulți săteni lucrează în agricultură.', s: { obiecte: SAT } },
  { c: 'B', poza: 'arata', t: 'Un sat are două părți. Vatra satului este locul cu case, curți și grădini. Moșia satului este formată din terenurile din jur: câmpuri, pășuni, păduri, unde oamenii muncesc.', s: { obiecte: [VATRA] } },
  { c: 'B', poza: 'arata', t: 'Satele au forme diferite. La câmpie, casele stau adunate. Pe văi, se înșiră de-a lungul râului și al drumului: satul e răsfirat. La munte, casele sunt departe una de alta: satul e risipit.', s: { obiecte: [FORME_SAT] } },
  { c: 'B', q: { text: 'Câmpurile, pășunile și pădurile din jurul satului formează:', var: ['moșia satului', 'vatra satului', 'centrul satului'], corect: 'moșia satului', bine: 'Bravo! Pe moșie muncesc sătenii.', rau: 'Vatra are casele și curțile. Terenurile din jur, unde se muncește, formează moșia.' }, s: { obiecte: [VATRA] } },
  { c: 'B', q: { text: 'Un sat cu case împrăștiate pe pantele munților, departe una de alta, este:', var: ['risipit', 'adunat', 'răsfirat'], corect: 'risipit', bine: 'Corect! La munte, casele sunt risipite printre pășuni.', rau: 'Satul adunat e la câmpie, iar cel răsfirat se înșiră pe vale. Casele depărtate, la munte, formează un sat risipit.' }, s: { obiecte: [FORME_SAT] } },

  // Orașul
  { cap: 4, c: 'B', poza: 'arata', t: 'Orașul este o așezare urbană. Are mai mulți locuitori și clădiri mai înalte. În centru sunt primăria, piața și multe magazine. În jur sunt cartierele de locuințe, iar mai departe, adesea, zona industrială, cu fabrici.', s: { obiecte: ORAS } },
  { c: 'B', poza: 'arata', t: 'Orașul are dotări pe care satul nu le are de obicei: spitale, licee, teatre, cinematografe, gări. Oamenii circulă cu mijloace de transport în comun: autobuze, tramvaie, troleibuze.', s: { obiecte: cu(ORAS, 'c5', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde se află, de obicei, primăria unui oraș?', var: ['în centru', 'în zona industrială', 'în pădure'], corect: 'în centru', bine: 'Bravo! În centru sunt primăria, piața și multe magazine.', rau: 'Zona industrială are fabrici. Primăria e, de obicei, în centrul orașului.' }, s: { obiecte: cu(ORAS, 'c1', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește o așezare urbană?', var: ['oraș', 'sat', 'moșie'], corect: 'oraș', bine: 'Corect! Urban înseamnă de oraș, iar rural înseamnă de sat.', rau: 'Satul e așezare rurală. Așezarea urbană este orașul.' } },

  // Comuna, orașul, municipiul
  { cap: 5, c: 'B', poza: 'arata', t: 'Mai multe sate vecine, conduse de aceeași primărie, formează o comună. Satul în care se află primăria se numește reședința comunei.', s: { obiecte: COMUNA } },
  { c: 'B', poza: 'arata', t: 'Un oraș mare și important se numește municipiu. Orașul în care se află conducerea județului este reședința de județ. Orice comună, oraș sau municipiu este condus de un primar și de consiliul local, aleși de locuitori.', s: { obiecte: URBAN } },
  { c: 'C', poza: 'gandeste', t: 'Deci și localitatea noastră are un primar, ales de oamenii care locuiesc în ea!' },
  { c: 'B', q: { text: 'Comuna Valea Florilor are trei sate. Câte primării are?', var: ['una', 'trei', 'niciuna'], corect: 'una', bine: 'Bravo! Comuna are o singură primărie, în satul reședință.', rau: 'Toate satele unei comune au o singură primărie, aflată în satul reședință al comunei.' }, s: { obiecte: COMUNA } },
  { c: 'B', q: { text: 'Un oraș mare și important se numește:', var: ['municipiu', 'comună', 'sat'], corect: 'municipiu', bine: 'Corect! Municipiile sunt orașele mari și importante.', rau: 'Comuna e formată din sate. Orașul mare și important este municipiu.' }, s: { obiecte: cu(URBAN, 'u2', { lumina: true }) } },

  // Activitățile oamenilor
  { cap: 6, c: 'B', poza: 'arata', t: 'Oamenii au multe activități: agricultura, industria, construcțiile, comerțul, transporturile, învățământul, sănătatea și turismul.', s: { obiecte: ACTIV } },
  { c: 'B', poza: 'arata', t: 'Agricultura înseamnă cultura plantelor și creșterea animalelor. Industria se face în fabrici: acolo materiile prime sunt transformate în produse. De exemplu, din lemn se face mobilă, iar din lapte, brânză.', s: { obiecte: AGRI } },
  { c: 'B', poza: 'arata', t: 'Comerțul înseamnă vânzarea și cumpărarea mărfurilor, în magazine și piețe. Transporturile duc oameni și mărfuri. Învățământul, sănătatea și altele sunt servicii pentru oameni. Turismul înseamnă primirea celor care vin să viziteze.', s: { obiecte: ACTIV } },
  { c: 'B', poza: 'arata', t: 'Activitățile depind de natura locului. La munte, oamenii cresc oi și vaci, lucrează lemnul și primesc turiști. La deal sunt livezi și vii. La câmpie se cultivă grâu, porumb și floarea-soarelui.', s: { obiecte: NATURA } },
  { c: 'B', q: { text: 'Medicul și învățătoarea lucrează în:', var: ['servicii', 'industrie', 'agricultură'], corect: 'servicii', bine: 'Corect! Sănătatea și învățământul sunt servicii pentru oameni.', rau: 'Ei nu lucrează în fabrici și nici la câmp. Sănătatea și învățământul sunt servicii.' }, s: { obiecte: cu(ACTIV, ['a6', 'a7'], { lumina: true }) } },
  { c: 'B', q: { text: 'O fabrică face mese și scaune din lemn. Ce activitate este?', var: ['industria', 'agricultura', 'turismul'], corect: 'industria', bine: 'Bravo! Fabrica transformă lemnul în mobilă: asta e industrie.', rau: 'În fabrică, lemnul devine mobilă. Transformarea materiilor prime în produse înseamnă industrie.' }, s: { obiecte: AGRI } },
  { c: 'B', q: { text: 'Într-un sat de munte, care activitate e cea mai potrivită?', var: ['creșterea oilor', 'cultivarea orezului', 'pescuitul pe mare'], corect: 'creșterea oilor', bine: 'Corect! Pășunile de munte sunt bune pentru oi.', rau: 'Orezul are nevoie de câmpie cu multă apă, iar marea e departe. La munte sunt pășuni bune pentru oi.' }, s: { obiecte: NATURA } },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Exersăm pe Valea Florilor. Vatra satului e în vale, lângă râu. Pe moșie sunt lanuri de grâu, o pășune și o pădure. Satul are o școală, o primărie, un magazin și o mică fabrică de lactate.', s: { obiecte: [VATRA] } },
  { c: 'B', q: { text: 'Laptele pentru fabrică vine de la fermele din sat. Ce activitate îl produce?', var: ['creșterea animalelor', 'comerțul', 'transportul'], corect: 'creșterea animalelor', bine: 'Corect! Vacile crescute la ferme dau laptele.', rau: 'Laptele vine de la vaci, deci de la creșterea animalelor, care face parte din agricultură.' } },
  { c: 'C', poza: 'gandeste', t: 'Iar brânza ajunge la magazin cu un camion. Deci acolo lucrează și transportul, și comerțul!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Activitățile sunt legate ca verigile unui lanț: de la fermă la fabrică, apoi la magazin și pe masa noastră.' },
  { c: 'B', poza: 'arata', t: 'O capcană: nu doar numărul locuitorilor face dintr-o așezare un oraș. Un sat mare poate avea mai mulți locuitori decât un oraș mic. Orașul se recunoaște și după activități și dotări: fabrici, licee, spitale, multe magazine.', s: { obiecte: ORAS } },
  { c: 'B', q: { text: 'Ce arată mai sigur că o așezare este un oraș?', var: ['are licee, spitale și fabrici', 'are o școală', 'are case cu curți'], corect: 'are licee, spitale și fabrici', bine: 'Bravo! Dotările și activitățile arată că e oraș.', rau: 'Și satele au școli și case cu curți. Liceele, spitalele și fabricile arată că e un oraș.' } },
  { c: 'B', poza: 'arata', t: 'Activitățile oamenilor pot strica natura: fumul fabricilor, gunoaiele aruncate, pădurile tăiate. De aceea avem grijă: sortăm deșeurile, plantăm copaci și nu aruncăm gunoaie pe câmp sau în ape.', s: { obiecte: MEDIU } },
  { c: 'B', poza: 'arata', t: 'Acum fă harta meseriilor din familia ta, {nume}. Întreabă-i pe părinți și pe bunici ce meserie au și scrie fiecare meserie în căsuța activității potrivite.', s: { obiecte: ACTIV } },
  { c: 'C', poza: 'bucuros', t: 'Mama e asistentă, la sănătate. Tata e mecanic la o fabrică, la industrie. Bunicul are livadă, deci agricultură!' },
  { c: 'B', q: { text: 'Mătușa are o pensiune unde primește oaspeți veniți în vacanță. În ce căsuță o scrii?', var: ['turism', 'industrie', 'transporturi'], corect: 'turism', bine: 'Corect! Primirea oaspeților în vacanță înseamnă turism.', rau: 'Pensiunea primește oameni veniți să se odihnească și să viziteze. Asta e turism.' }, s: { obiecte: cu(ACTIV, 'a8', { lumina: true }) } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre oamenii orizontului local.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Populația: toți locuitorii; crește și scade; recensământul îi numără.', 'Navetiștii: locuiesc într-o localitate și lucrează în alta.', 'Satul: așezare rurală; vatra și moșia; adunat, răsfirat, risipit.', 'Orașul: așezare urbană; centrul, cartierele, zona industrială.', 'Comuna: mai multe sate, o singură primărie. Municipiul: oraș mare și important.', 'Activități: agricultură, industrie, construcții, comerț, transporturi, servicii, turism.', 'Activitățile depind de natura locului; avem grijă de mediu.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['populație: toți locuitorii unui loc', 'recensământ: numărarea locuitorilor', 'navetist: merge zilnic la muncă în altă localitate', 'rural: de sat; urban: de oraș', 'vatra satului: locul cu case; moșia: terenurile din jur', 'municipiu: oraș mare și important'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Populația unei localități înseamnă toți locuitorii ei: copii, adulți, vârstnici. Ei sunt numărați prin recensământ.',
    'Populația crește când se nasc copii și când vin oameni noi; scade când oamenii se mută. Navetiștii merg zilnic la muncă în altă localitate.',
    'Satul este o așezare rurală: are vatra (casele, curțile) și moșia (câmpuri, pășuni, păduri). Satele pot fi adunate, răsfirate sau risipite.',
    'Orașul este o așezare urbană: centrul (primăria, piața), cartierele de locuințe, zona industrială; spitale, licee, transport în comun.',
    'Comuna este formată din mai multe sate, cu o singură primărie (în satul reședință). Un oraș mare și important este municipiu.',
    'Activitățile oamenilor: agricultura, industria, construcțiile, comerțul, transporturile, serviciile (învățământ, sănătate), turismul.',
    'Activitățile depind de natura locului: la munte oi, lemn, turism; la deal livezi și vii; la câmpie grâu și porumb.',
  ],
  cuvinte: [
    { cuvant: 'populație', sens: 'toți locuitorii unei localități' },
    { cuvant: 'recensământ', sens: 'numărarea tuturor locuitorilor' },
    { cuvant: 'navetist', sens: 'om care merge zilnic la muncă în altă localitate' },
    { cuvant: 'rural / urban', sens: 'de sat / de oraș' },
    { cuvant: 'vatra satului', sens: 'locul cu case, curți și grădini' },
    { cuvant: 'municipiu', sens: 'oraș mare și important' },
  ],
  intrebari: [
    { q: 'Care sunt cele două părți ale unui sat?', r: 'Vatra satului (casele, curțile) și moșia satului (câmpurile, pășunile, pădurile).' },
    { q: 'Ce este o comună?', r: 'Mai multe sate vecine, conduse de aceeași primărie.' },
    { q: 'Numește trei activități ale oamenilor.', r: 'De exemplu: agricultura, industria, comerțul (sau transporturile, turismul, serviciile).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Satul: vatra și moșia. Comuna: mai multe sate. Activitățile depind de natura locului.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Orașul este o așezare:', null, 'urbană', ['rurală', 'risipită'], 'Urban înseamnă de oraș.'),
    e('Satul este o așezare:', null, 'rurală', ['urbană', 'industrială'], 'Rural înseamnă de sat.'),
    e('Toți locuitorii unei localități formează:', null, 'populația', ['moșia', 'vatra'], 'Populația înseamnă toți locuitorii.'),
    e('Lucrul într-o fabrică ține de:', null, 'industrie', ['agricultură', 'turism'], 'În fabrici se face industrie.'),
    // mediu
    e('Partea satului cu case, curți și grădini se numește:', null, 'vatra satului', ['moșia satului', 'comuna'], 'Vatra are casele; moșia, terenurile din jur.'),
    e('Un oraș mare și important se numește:', null, 'municipiu', ['comună', 'sat'], 'Orașele mari și importante sunt municipii.'),
    e('Mai multe sate cu o singură primărie formează:', null, 'o comună', ['un municipiu', 'un cartier'], 'Comuna e formată din sate vecine.'),
    e('Cultura plantelor și creșterea animalelor formează:', null, 'agricultura', ['comerțul', 'industria'], 'Agricultura: plante și animale.'),
    e('Cine merge zilnic la muncă în altă localitate este:', null, 'navetist', ['turist', 'primar'], 'Navetistul face zilnic drumul dus-întors.'),
    // de gândire
    e('De la fermă la magazin: laptele trece prin agricultură, industrie, transport și:', null, 'comerț', ['turism', 'învățământ'], 'La magazin se vinde: asta este comerț.'),
    e('Un sat la câmpie, cu pământ bun. Ce activitate e cea mai potrivită?', null, 'cultivarea grâului', ['creșterea caprelor negre', 'exploatarea lemnului'], 'La câmpie se cultivă cereale.'),
    e('Într-un sat s-au născut puțini copii și au plecat multe familii. Populația:', null, 'scade', ['crește', 'rămâne la fel'], 'Când pleacă mai mulți decât vin, populația scade.'),
    e('Un sat cu casele înșirate de-a lungul unei văi este:', null, 'răsfirat', ['adunat', 'risipit'], 'Pe văi, casele se înșiră lângă râu și drum.'),
  ];
}
