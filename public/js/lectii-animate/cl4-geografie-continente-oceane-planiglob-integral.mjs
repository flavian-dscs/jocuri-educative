// Geografie, clasa a IV-a (varianta Integrală): Continente și oceane. Planiglobul – imaginea Terrei — toată lecția de la
// școală, spusă concis. Ce știm deja: globul (Ecuatorul, emisferele, polii) și harta. Planiglobul (harta întregii Terre pe o
// suprafață plană; punctele cardinale; în dreptunghi sau în două cercuri – emisfera vestică și estică; culorile; Ecuatorul,
// paralelele, meridianele; deformează formele lângă poli; globul și planiglobul comparate). Uscatul și apa (7 părți din 10
// apă; continent, insulă, peninsulă, ocean, mare). Cele 7 continente în ordinea mărimii, cu câte un semn al fiecăruia (Asia –
// Everest; Africa – Sahara, Nil; Americile – Istmul Panama, Anzii, Amazonul, Groenlanda; Antarctica – gheață, Emil Racoviță;
// Europa – Eurasia; Australia – Oceania). Cele 5 oceane, legate între ele (Pacificul – cel mai mare și mai adânc; Atlanticul;
// Indianul; Oceanul de Sud; Arcticul). Exersăm pe planiglob și capcanele.
// Varianta De bază: cl4-geografie-continente-oceane-planiglob. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-continente-oceane-planiglob-integral', baza: 'cl4-geografie-continente-oceane-planiglob', titlu: 'Continente și oceane. Planiglobul', icon: '🗺️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-continente-oceane-planiglob'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Planiglobul', 'Uscatul și apa', 'Cele șapte continente', 'Cele cinci oceane', 'Exersăm pe planiglob', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

// Planiglobul desenat (schematic, nu la scară exactă): fiecare continent are culoarea lui. pg transformă longitudinea
// și latitudinea în puncte pe desen (600 × 300); pe tablă, desenul stă cu colțul în (12, 25).
const pg = (lon, lat) => [Math.round((lon + 180) * 1.667), Math.round((90 - lat) * 1.667)];
const contur = (pts) => pts.map(([a, b], i) => `${i ? 'L' : 'M'}${pg(a, b).join(' ')}`).join('') + 'Z';
const CONT = {
  an: ['#fca5a5', [[-165, 65], [-140, 70], [-95, 72], [-65, 60], [-55, 50], [-75, 35], [-80, 25], [-90, 16], [-80, 8], [-97, 18], [-105, 20], [-118, 32], [-125, 48], [-150, 60]]],
  gr: ['#fca5a5', [[-73, 78], [-60, 82], [-30, 83], [-18, 80], [-20, 70], [-42, 60], [-52, 64], [-58, 75]]],
  as: ['#86efac', [[-80, 10], [-60, 8], [-35, -7], [-40, -22], [-58, -38], [-68, -55], [-75, -45], [-72, -20], [-81, -5]]],
  eu: ['#fde68a', [[-10, 36], [-9, 43], [-5, 48], [5, 52], [8, 58], [5, 62], [15, 70], [30, 70], [40, 66], [55, 68], [60, 55], [50, 45], [40, 42], [28, 41], [25, 36], [15, 38], [10, 44], [3, 43]]],
  af: ['#fdba74', [[-17, 15], [-16, 25], [-6, 35], [10, 37], [32, 31], [35, 28], [43, 12], [51, 12], [40, -5], [35, -25], [20, -35], [12, -18], [9, 0], [-8, 5]]],
  asi: ['#c4b5fd', [[40, 42], [60, 55], [60, 70], [80, 75], [110, 77], [140, 72], [180, 68], [170, 60], [140, 50], [130, 40], [122, 30], [110, 20], [105, 10], [100, 2], [95, 15], [80, 8], [72, 20], [60, 25], [57, 23], [52, 15], [43, 13], [35, 30], [36, 36]]],
  au: ['#f9a8d4', [[115, -22], [130, -12], [142, -11], [153, -28], [145, -38], [135, -34], [115, -34]]],
  ant: ['#f1f5f9', [[-180, -78], [-120, -73], [-65, -64], [-40, -77], [20, -70], [90, -66], [150, -69], [180, -78], [180, -89], [-180, -89]]],
};
const planiglob = ({ lum = [], ecuator = true } = {}) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300"><rect width="600" height="300" rx="10" fill="#3b82f6"/>`
  + Object.entries(CONT).map(([k, [c, p]]) => `<path d="${contur(p)}" fill="${c}" stroke="${lum.includes(k) ? '#ffffff' : 'none'}" stroke-width="4"/>`).join('')
  + (ecuator ? `<line x1="0" y1="150" x2="600" y2="150" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="8 5"/>` : '') + '</svg>')}`;
const PLANI = (o = {}) => ({ k: 'plani', img: planiglob(o), x: 312, y: 175, m: 600, h: 300 });
// o etichetă pe planiglob, după longitudine și latitudine
const pl = (k, w, lon, lat, bg = '#fffbea', m = 14) => { const [x, y] = pg(lon, lat); return et(k, w, x + 12, y + 25, bg, m); };
const N_CONT = { an: pl('lan', 'America de Nord', -105, 48), as: pl('las', 'America de Sud', -60, -15), eu: pl('leu', 'Europa', 20, 54), af: pl('laf', 'Africa', 20, 8), asi: pl('lasi', 'Asia', 100, 55), au: pl('lau', 'Australia', 134, -26), ant: pl('lant', 'Antarctica', 0, -80) };
const N_OC = { pa: pl('opa', 'Oceanul Pacific', -150, 12, '#bfdbfe'), pa2: pl('opa2', 'Pacific', 160, 12, '#bfdbfe', 12), at: pl('oat', 'Oceanul Atlantic', -32, 25, '#bfdbfe'), in: pl('oin', 'Oceanul Indian', 80, -25, '#bfdbfe'), ar: pl('oar', 'Oceanul Arctic', 0, 84, '#bfdbfe'), su: pl('osu', 'Oceanul de Sud', -120, -55, '#bfdbfe') };

const TOATE_C = Object.values(N_CONT);
const TOATE_O = Object.values(N_OC);
const MARIME_C = [et('c1', '1. Asia', 160, 60, '#c4b5fd', 18), et('c2', '2. Africa', 160, 110, '#fdba74', 18), et('c3', '3. America de Nord', 160, 160, '#fca5a5', 18), et('c4', '4. America de Sud', 160, 210, '#86efac', 18), et('c5', '5. Antarctica', 460, 60, '#f1f5f9', 18), et('c6', '6. Europa', 460, 110, '#fde68a', 18), et('c7', '7. Australia', 460, 160, '#f9a8d4', 18), et('cm', 'de la cel mai mare la cel mai mic', 460, 230, '#fff8dc', 15)];
const MARIME_O = [et('o1', '1. Pacific', 312, 60, '#93c5fd', 19), et('o2', '2. Atlantic', 312, 115, '#bfdbfe', 19), et('o3', '3. Indian', 312, 170, '#bfdbfe', 19), et('o4', '4. de Sud', 312, 225, '#dbeafe', 19), et('o5', '5. Arctic', 312, 280, '#e0f2fe', 19)];
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });

const START = [ob('g', '🌍', '', 200, 160, 120), et('sag', '➜', 312, 160, '#fff8dc', 30), ob('h', '🗺️', '', 430, 160, 120), et('s2', 'Terra, toată dintr-o privire', 312, 300, '#fde68a', 24)];
const STIM = [ob('k1', '🌐', 'globul: modelul Terrei', 140, 120, 80), ob('k2', '🗺️', 'harta: desen micșorat, pe plan', 312, 120, 80), ob('k3', '🧭', 'pe hartă: nordul sus', 484, 120, 80), ALB('k4', 'Ecuatorul: emisfera nordică și emisfera sudică', 312, 270, 18)];
const CERCURI = [ob('ev', '🌎', '', 170, 150, 150), ob('ee', '🌍', '', 454, 150, 150), et('evl', 'emisfera vestică', 170, 270, '#bfdbfe', 16), et('ev2', 'cele două Americi', 170, 310, '#f8fafc', 13), et('eel', 'emisfera estică', 454, 270, '#bfdbfe', 16), et('ee2', 'Europa, Africa, Asia, Australia', 454, 310, '#f8fafc', 13)];
const CULORI = [et('u1', '🟦 albastru: apa (mai închis = mai adânc)', 312, 70, '#bfdbfe', 19), et('u2', '🟩 verde: câmpii', 312, 135, '#bbf7d0', 19), et('u3', '🟨 galben: dealuri, podișuri', 312, 195, '#fef3c7', 19), et('u4', '🟫 maro: munți', 312, 255, '#fed7aa', 19), ALB('u5', 'legenda ne spune ce înseamnă fiecare culoare', 312, 320, 17)];
const COMPAR = [et('c0', 'GLOBUL', 160, 50, '#bfdbfe', 22), et('c1', '✔ formele adevărate', 160, 120, '#bbf7d0', 18), et('c2', '✖ vezi doar o jumătate', 160, 180, '#fecaca', 18), et('c3', 'PLANIGLOBUL', 464, 50, '#fde68a', 22), et('c4', '✔ vezi toată Terra', 464, 120, '#bbf7d0', 18), et('c5', '✖ forme deformate lângă poli', 464, 180, '#fecaca', 17), ALB('c6', 'se pot îndoi pe o foaie, se pot pune într-o carte', 312, 280, 17)];
const PARTI = [et('p1', '💧💧💧💧💧💧💧 🟫🟫🟫', 312, 90, '#e0f2fe', 30), et('p2', 'din 10 părți: 7 apă, 3 uscat', 312, 180, '#fde68a', 22), ALB('p3', 'Terra: planeta albastră', 312, 260, 20)];
const CUVINTE = [
  et('w1', 'CONTINENT: uscat foarte mare, cu ape în jur', 312, 50, '#fde68a', 18), et('w2', 'INSULĂ: uscat mai mic, cu apă de jur împrejur', 312, 105, '#fef3c7', 18),
  et('w3', 'PENINSULĂ: uscat cu apă din trei părți', 312, 160, '#fef3c7', 18), et('w4', 'OCEAN: întindere uriașă de apă sărată', 312, 225, '#bfdbfe', 18),
  et('w5', 'MARE: mai mică, la marginea unui ocean', 312, 280, '#e0f2fe', 18),
];
const ASIA = [ob('a1', '🏔️', 'Munții Himalaya: vârful Everest', 140, 120, 74), ob('a2', '👥', 'cei mai mulți locuitori', 312, 120, 74), ob('a3', '🐼', 'China, India…', 484, 120, 74), et('a4', 'ASIA: cel mai mare continent', 312, 270, '#c4b5fd', 22)];
const AFRICA = [ob('f1', '🏜️', 'Sahara: cel mai mare deșert cald', 140, 120, 74), ob('f2', '🌊', 'Nilul: printre cele mai lungi fluvii', 312, 120, 74), ob('f3', '🦒', 'savana: lei, elefanți, girafe', 484, 120, 74), et('f4', 'AFRICA: traversată de Ecuator', 312, 270, '#fdba74', 22)];
const AMERICI = [ob('m1', '🏔️', 'Munții Stâncoși (Nord), Anzii (Sud)', 140, 120, 74), ob('m2', '🌳', 'Amazonul și pădurea amazoniană', 312, 120, 74), ob('m3', '🧊', 'Groenlanda: cea mai mare insulă', 484, 120, 74), et('m4', 'legate de Istmul Panama', 312, 270, '#fca5a5', 22)];
const SUD = [ob('n1', '🐧', 'Antarctica: gheață, pinguini', 140, 120, 74), ob('n2', '🔬', 'doar cercetători', 312, 120, 74), ob('n3', '🇷🇴', 'Emil Racoviță: primul român acolo', 484, 120, 74), et('n4', 'ANTARCTICA: în jurul Polului Sud', 312, 270, '#f1f5f9', 22)];
const MICI = [ob('e1', '🏰', 'Europa: lipită de Asia', 140, 120, 74), ob('e2', '🦘', 'Australia: cangurul, koala', 312, 120, 74), ob('e3', '🏝️', 'Oceania: Australia și insulele din Pacific', 484, 120, 74), et('e4', 'Australia: cel mai mic continent', 312, 270, '#f9a8d4', 22)];
const LEGATE = [et('o0', 'cele 5 oceane sunt legate între ele', 312, 60, '#bfdbfe', 21), et('o1', 'Pacificul: cel mai mare și cel mai adânc', 312, 125, '#93c5fd', 19), et('o2', 'locul cel mai adânc: ≈ 11 000 m', 312, 180, '#e0f2fe', 18), et('o3', 'Indianul: cel mai cald · Arcticul: cel mai mic', 312, 245, '#e0f2fe', 18), et('o4', 'Oceanul de Sud: în jurul Antarcticii', 312, 300, '#e0f2fe', 18)];
const NEAGRA = [ob('n1', '⚓', 'Marea Neagră', 100, 130, 70), et('n2', '➜', 200, 130, '#fff8dc', 26), ob('n3', '🌊', 'Marea Mediterană', 312, 130, 70), et('n4', '➜', 420, 130, '#fff8dc', 26), ob('n5', '🌍', 'Oceanul Atlantic', 524, 130, 70), ALB('n6', 'prin strâmtori: Bosfor, Dardanele, Gibraltar', 312, 270, 18)];
const POLII = [et('x1', 'POLUL NORD: Oceanul Arctic, înghețat', 312, 100, '#e0f2fe', 21), et('x2', 'POLUL SUD: Antarctica, un continent', 312, 180, '#f1f5f9', 21), ALB('x3', 'la nord apă înghețată, la sud uscat acoperit de gheață', 312, 260, 17)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi. Pe mine vezi Terra rotundă, dar doar pe jumătate. Azi învățăm toată lecția despre planiglob, harta întregii Terre, și despre cele șapte continente și cele cinci oceane.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Cum poți întinde o minge pe o foaie? Ar trebui s-o tai sau s-o turtești!' },
  { c: 'B', poza: 'arata', t: 'Ai dreptate, nu e ușor! De aceea, pe orice hartă a lumii, formele se schimbă puțin. Dar câștigăm ceva: vedem toată Terra dintr-o privire.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne amintim. Globul este modelul micșorat al Terrei. Ecuatorul o împarte în emisfera nordică și emisfera sudică. Harta este un desen micșorat al unui loc, pe o suprafață plană, cu nordul sus.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Ce linie împarte Terra în emisfera nordică și emisfera sudică?', var: ['Ecuatorul', 'axa', 'granița'], corect: 'Ecuatorul', bine: 'Corect! Ecuatorul este la jumătatea drumului dintre poli.', rau: 'Axa trece prin poli, iar granița desparte țări. Ecuatorul împarte Terra în nord și sud.' }, s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'Pe glob vezi formele adevărate, dar nu toată Terra deodată: cealaltă parte e mereu în spate. De aceea avem nevoie de planiglob.', s: { obiecte: [ob('g', '🌍', 'globul', 312, 160, 160)] } },

  // Planiglobul
  { cap: 2, c: 'B', poza: 'arata', t: 'Planiglobul este harta întregii suprafețe a Terrei, desenată pe o suprafață plană. Pe el, nordul este sus, sudul jos, estul în dreapta și vestul în stânga.', s: { obiecte: [PLANI({ ecuator: false }), et('n', 'N ⬆', 40, 50, '#fff8dc', 16)] } },
  { c: 'B', poza: 'arata', t: 'Planiglobul poate fi desenat ca un dreptunghi sau în două cercuri. În cercul din stânga, emisfera vestică, se văd cele două Americi. În cel din dreapta, emisfera estică, se văd Europa, Africa, Asia și Australia.', s: { obiecte: CERCURI } },
  { c: 'B', poza: 'arata', t: 'Pe planiglobul fizic, albastrul arată apa: cu cât e mai închis, cu atât apa e mai adâncă. Pe uscat, verdele arată câmpiile, galbenul, dealurile și podișurile, iar maroul, munții. Legenda ne spune ce înseamnă fiecare culoare.', s: { obiecte: CULORI } },
  { c: 'B', poza: 'arata', t: 'Pe planiglob sunt desenate și liniile închipuite: Ecuatorul, aici cu roșu, paralelele și meridianele. Pe planiglobul nostru, fiecare continent are altă culoare, ca să le deosebim ușor.', s: { obiecte: [PLANI({}), et('ec', 'Ecuatorul', 560, 160, '#fecaca', 14)] } },
  { c: 'B', poza: 'arata', t: 'Comparăm. Globul arată formele adevărate, dar doar pe jumătate. Planiglobul arată toată Terra și se poate pune într-o carte, dar deformează formele, mai ales lângă poli.', s: { obiecte: COMPAR } },
  { c: 'B', q: { text: 'Ce este planiglobul?', var: ['harta întregii Terre, pe o suprafață plană', 'un glob mai mare', 'harta unui singur oraș'], corect: 'harta întregii Terre, pe o suprafață plană', bine: 'Corect! „Plan” vine de la suprafața plană, „glob” de la Terra întreagă.', rau: 'Planiglobul nu e un glob și nu arată un singur oraș. E harta întregii Terre, pe o suprafață plană.' }, s: { obiecte: [PLANI({})] } },
  { c: 'B', q: { text: 'Unde deformează planiglobul cel mai mult formele?', var: ['lângă poli', 'la Ecuator', 'nicăieri'], corect: 'lângă poli', bine: 'Bravo! Ținuturile de lângă poli par mai mari decât sunt.', rau: 'Când întindem sfera pe plan, marginile de sus și de jos se lățesc. Deformările mari sunt lângă poli.' }, s: { obiecte: cu(COMPAR, 'c5', { lumina: true }) } },

  // Uscatul și apa
  { cap: 3, c: 'B', poza: 'arata', t: 'Vezi cât albastru este? Dacă împărțim suprafața Terrei în zece părți, șapte sunt apă și numai trei sunt uscat.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Cuvintele lecției. Continentul este o întindere foarte mare de uscat, înconjurată de ape. Insula e tot uscat cu apă de jur împrejur, dar mai mică. Peninsula are apă din trei părți. Oceanul este o întindere uriașă de apă sărată, iar marea e mai mică și se află la marginea unui ocean.', s: { obiecte: CUVINTE } },
  { c: 'B', q: { text: 'Cum se numește o întindere uriașă de apă sărată, între continente?', var: ['ocean', 'lac', 'râu'], corect: 'ocean', bine: 'Corect! Oceanele sunt cele mai mari ape de pe Terra.', rau: 'Lacul și râul sunt mult mai mici și au, de obicei, apă dulce. Întinderea uriașă de apă sărată este oceanul.' }, s: { obiecte: cu(CUVINTE, 'w4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce acoperă cea mai mare parte a Terrei?', var: ['apa', 'uscatul', 'pădurile'], corect: 'apa', bine: 'Bravo! Șapte părți din zece sunt apă.', rau: 'Uscatul are doar trei părți din zece. Cea mai mare parte e apă.' }, s: { obiecte: PARTI } },

  // Cele șapte continente
  { cap: 4, c: 'B', poza: 'arata', t: 'Pe Terra sunt șapte continente. De la cel mai mare la cel mai mic: Asia, Africa, America de Nord, America de Sud, Antarctica, Europa și Australia.', s: { obiecte: MARIME_C } },
  { c: 'B', poza: 'arata', t: 'Asia este cel mai mare continent și are cei mai mulți locuitori. Aici sunt Munții Himalaya, cu vârful Everest, cel mai înalt de pe Terra, de aproape opt mii nouă sute de metri.', s: { obiecte: ASIA } },
  { c: 'B', poza: 'arata', t: 'Africa este traversată prin mijloc de Ecuator. Aici este Sahara, cel mai mare deșert cald, și Nilul, unul dintre cele mai lungi fluvii de pe Terra. În savană trăiesc lei, elefanți și girafe.', s: { obiecte: AFRICA } },
  { c: 'B', poza: 'arata', t: 'America de Nord și America de Sud sunt legate printr-o fâșie îngustă de uscat, Istmul Panama. În America de Sud sunt Munții Anzi și fluviul Amazon, cel mai bogat în apă, cu cea mai mare pădure ecuatorială. Lângă America de Nord este Groenlanda, cea mai mare insulă de pe Terra.', s: { obiecte: AMERICI } },
  { c: 'B', poza: 'arata', t: 'Antarctica, în jurul Polului Sud, este acoperită de un strat gros de gheață. Nu are locuitori, doar cercetători. Un savant român, Emil Racoviță, a ajuns acolo acum mai bine de o sută de ani, cu o expediție de cercetare.', s: { obiecte: SUD } },
  { c: 'B', poza: 'arata', t: 'Europa, continentul nostru, este lipită de Asia: împreună formează Eurasia. Australia este cel mai mic continent, cu animale care nu trăiesc în altă parte, ca cangurul și koala. Australia, împreună cu insulele din Oceanul Pacific, formează Oceania.', s: { obiecte: MICI } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce Antarctica nu are orașe?' },
  { c: 'B', q: { text: 'De ce nu are Antarctica locuitori permanenți?', var: ['e acoperită de gheață și e foarte frig', 'e prea mică', 'e în mijlocul deșertului Sahara'], corect: 'e acoperită de gheață și e foarte frig', bine: 'Corect! Acolo trăiesc doar cercetători, pentru o vreme.', rau: 'Antarctica e mare și e departe de Sahara. E acoperită de gheață și e foarte frig.' }, s: { obiecte: SUD } },
  { c: 'B', q: { text: 'Care este cel mai mic continent?', var: ['Australia', 'Europa', 'Antarctica'], corect: 'Australia', bine: 'Bravo! Australia este cel mai mic continent.', rau: 'Europa e mică, dar Australia e și mai mică: este cel mai mic continent.' }, s: { obiecte: MARIME_C } },
  { c: 'B', q: { text: 'Pe ce continent se află deșertul Sahara?', var: ['Africa', 'Asia', 'America de Sud'], corect: 'Africa', bine: 'Corect! Sahara este în nordul Africii.', rau: 'Sahara, cel mai mare deșert cald, este în Africa.' }, s: { obiecte: [PLANI({ lum: ['af'] }), ...TOATE_C] } },

  // Cele cinci oceane
  { cap: 5, c: 'B', poza: 'arata', t: 'Pe Terra sunt cinci oceane, toate legate între ele: Pacificul, Atlanticul, Indianul, Oceanul de Sud și Arcticul.', s: { obiecte: [PLANI({}), ...TOATE_O] } },
  { c: 'B', poza: 'arata', t: 'Pacificul este cel mai mare și cel mai adânc ocean. În el se află locul cel mai adânc de pe Terra, de aproape unsprezece mii de metri. Atlanticul este al doilea: el desparte cele două Americi de Europa și de Africa.', s: { obiecte: cu(LEGATE, ['o1', 'o2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Oceanul Indian este între Africa, Asia și Australia și este cel mai cald. Oceanul de Sud înconjoară Antarctica. Arcticul, cel mai mic, este în jurul Polului Nord și e înghețat la suprafață.', s: { obiecte: cu(LEGATE, ['o3', 'o4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și Marea Neagră e legată de ocean: prin strâmtori și prin Marea Mediterană, apa ei ajunge în Oceanul Atlantic. De aceea, un vapor din Constanța poate ajunge pe orice ocean.', s: { obiecte: NEAGRA } },
  { c: 'B', q: { text: 'Care este cel mai mare ocean?', var: ['Pacificul', 'Atlanticul', 'Arcticul'], corect: 'Pacificul', bine: 'Corect! Pacificul este cel mai mare și cel mai adânc.', rau: 'Cel mai mare ocean este Pacificul. Arcticul este cel mai mic.' }, s: { obiecte: cu(LEGATE, 'o1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce ocean înconjoară Antarctica?', var: ['Oceanul de Sud', 'Oceanul Arctic', 'Oceanul Atlantic'], corect: 'Oceanul de Sud', bine: 'Bravo! Oceanul de Sud este în jurul Antarcticii.', rau: 'Arcticul e la Polul Nord. În jurul Antarcticii, la sud, este Oceanul de Sud.' }, s: { obiecte: [PLANI({ lum: ['ant'] }), N_OC.su, N_CONT.ant] } },

  // Exersăm pe planiglob
  { cap: 6, c: 'B', poza: 'arata', t: 'Călătorim pe planiglob! Plecăm cu vaporul din Europa spre America de Nord. Ce ocean traversăm?', s: { obiecte: [PLANI({ lum: ['eu', 'an'] }), ...TOATE_O] } },
  { c: 'C', poza: 'gandeste', t: 'Între ele e mult albastru, la mijloc. Acolo scrie Oceanul Atlantic!' },
  { c: 'B', q: { text: 'Ce ocean traversăm din Africa spre Australia?', var: ['Oceanul Indian', 'Oceanul Arctic', 'Oceanul Atlantic'], corect: 'Oceanul Indian', bine: 'Corect! Între Africa, Asia și Australia este Oceanul Indian.', rau: 'Uită-te pe planiglob: între Africa, Asia și Australia este Oceanul Indian.' }, s: { obiecte: [PLANI({ lum: ['af', 'au'] }), ...TOATE_O] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă plec din America de Sud spre Australia? Pe planiglob, Pacificul e și la stânga, și la dreapta!' },
  { c: 'B', poza: 'arata', t: 'Bine ai observat! Pe planiglob, Pacificul e tăiat în două, dar pe glob este o singură apă. Din America de Sud spre Australia traversezi Pacificul.', s: { obiecte: [PLANI({ lum: ['as', 'au'] }), ...cu(TOATE_O, ['opa', 'opa2'], { lumina: true })] } },
  { c: 'B', q: { text: 'Ce continent este traversat prin mijloc de Ecuator?', var: ['Africa', 'Europa', 'Antarctica'], corect: 'Africa', bine: 'Bravo! Linia roșie trece prin mijlocul Africii.', rau: 'Uită-te după linia roșie: ea trece prin mijlocul Africii.' }, s: { obiecte: [PLANI({}), ...TOATE_C] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: Australia este și un continent, și o țară, cu același nume. A doua: Europa și Asia nu sunt despărțite de un ocean, ci sunt lipite; granița dintre ele trece pe uscat, pe Munții Ural.', s: { obiecte: [PLANI({ lum: ['eu', 'asi', 'au'] }), ...cu(TOATE_C, ['leu', 'lasi', 'lau'], { lumina: true }), et('ural', 'Munții Ural', 412, 42, '#fff8dc', 13)] } },
  { c: 'B', poza: 'gandeste', t: 'A treia: la Polul Nord nu este un continent, ci Oceanul Arctic, înghețat. La Polul Sud este un continent, Antarctica, acoperit de gheață. A patra: Groenlanda pare uriașă pe planiglob, pentru că e aproape de pol, dar e o insulă, de câteva ori mai mică decât Australia.', s: { obiecte: POLII } },
  { c: 'B', q: { text: 'Marea Neagră este un ocean?', var: ['nu, este o mare', 'da, cel mai mic ocean', 'da, Oceanul de Sud'], corect: 'nu, este o mare', bine: 'Corect! Este o mare, legată prin alte mări de Oceanul Atlantic.', rau: 'Marea Neagră e mult mai mică decât un ocean: este o mare, legată de Atlantic prin alte mări.' }, s: { obiecte: NEAGRA } },
  { c: 'B', q: { text: 'Ce găsim la Polul Nord?', var: ['un ocean înghețat', 'un continent acoperit de gheață', 'un deșert cald'], corect: 'un ocean înghețat', bine: 'Bravo! La Polul Nord este Oceanul Arctic, înghețat la suprafață.', rau: 'Continentul acoperit de gheață, Antarctica, e la Polul Sud. La Polul Nord e Oceanul Arctic, înghețat.' }, s: { obiecte: POLII } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției: tot ce trebuie să știi despre continente, oceane și planiglob.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Planiglobul: harta întregii Terre, pe o suprafață plană; deformează lângă poli.', 'Din 10 părți ale Terrei: 7 sunt apă, 3 sunt uscat.', '7 continente: Asia, Africa, America de Nord, America de Sud, Antarctica, Europa, Australia.', 'Cel mai mare: Asia. Cel mai mic: Australia. România: în Europa.', '5 oceane: Pacific, Atlantic, Indian, de Sud, Arctic.', 'Pacificul: cel mai mare și cel mai adânc. Arcticul: cel mai mic.', 'Polul Nord: ocean înghețat. Polul Sud: Antarctica, un continent.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['planiglob: harta întregii Terre', 'continent: întindere foarte mare de uscat', 'insulă: uscat cu apă de jur împrejur', 'ocean: întindere uriașă de apă sărată', 'istm: fâșie îngustă de uscat care leagă două uscaturi'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Planiglobul este harta întregii suprafețe a Terrei, pe o suprafață plană. Arată toată Terra deodată, dar deformează formele lângă poli.',
    'Din 10 părți ale suprafeței Terrei, 7 sunt apă și 3 sunt uscat.',
    'Cele 7 continente, de la cel mai mare: Asia, Africa, America de Nord, America de Sud, Antarctica, Europa, Australia.',
    'Asia are cei mai mulți locuitori și vârful Everest; Africa e traversată de Ecuator; Antarctica e acoperită de gheață.',
    'Cele 5 oceane, legate între ele: Pacific (cel mai mare și mai adânc), Atlantic, Indian, de Sud, Arctic (cel mai mic).',
    'La Polul Nord este Oceanul Arctic, înghețat; la Polul Sud este continentul Antarctica.',
  ],
  cuvinte: [
    { cuvant: 'planiglob', sens: 'harta întregii Terre, pe o suprafață plană' },
    { cuvant: 'continent', sens: 'întindere foarte mare de uscat, înconjurată de ape' },
    { cuvant: 'insulă', sens: 'uscat înconjurat de apă din toate părțile' },
    { cuvant: 'peninsulă', sens: 'uscat înconjurat de apă din trei părți' },
    { cuvant: 'ocean', sens: 'întindere uriașă de apă sărată, între continente' },
    { cuvant: 'istm', sens: 'fâșie îngustă de uscat care leagă două uscaturi' },
  ],
  intrebari: [
    { q: 'Care sunt cele 7 continente?', r: 'Asia, Africa, America de Nord, America de Sud, Antarctica, Europa, Australia.' },
    { q: 'Care sunt cele 5 oceane?', r: 'Pacific, Atlantic, Indian, Oceanul de Sud, Arctic.' },
    { q: 'Ce este planiglobul?', r: 'Harta întregii Terre, desenată pe o suprafață plană.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Uită-te pe planiglob: șapte continente și cinci oceane.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Câte continente sunt pe Terra?', null, 7, [5, 10], 'Asia, Africa, cele două Americi, Antarctica, Europa, Australia.'),
    e('Câte oceane sunt pe Terra?', null, 5, [3, 7], 'Pacific, Atlantic, Indian, de Sud, Arctic.'),
    e('Care este cel mai mare continent?', null, 'Asia', ['Europa', 'Australia']),
    e('Ce arată culoarea albastră pe planiglob?', null, 'apa', ['pădurile', 'orașele'], 'Albastrul arată oceanele și mările.'),
    // mediu
    e('Pe ce continent se află România?', null, 'Europa', ['Asia', 'Africa'], 'România este o țară din Europa.'),
    e('Care este cel mai mic ocean?', null, 'Oceanul Arctic', ['Oceanul Pacific', 'Oceanul Atlantic'], 'Arcticul, de la Polul Nord, este cel mai mic ocean.'),
    e('Cum se numește uscatul format din Europa și Asia?', null, 'Eurasia', ['Antarctica', 'Oceania'], 'Europa și Asia sunt lipite: împreună formează Eurasia.'),
    e('Ce fâșie de uscat leagă America de Nord de America de Sud?', null, 'Istmul Panama', ['Munții Ural', 'Strâmtoarea Gibraltar'], 'Istmul Panama este o fâșie îngustă de uscat.'),
    e('Pe ce continent este vârful Everest?', null, 'Asia', ['Europa', 'Africa'], 'Everestul este în Munții Himalaya, în Asia.'),
    e('Ce român a ajuns printre primii cercetători în Antarctica?', null, 'Emil Racoviță', ['Vlad Țepeș', 'Robert Schuman'], 'Savantul Emil Racoviță a cercetat viața din Antarctica.'),
    // de gândire
    e('Ce găsim la Polul Sud?', null, 'un continent acoperit de gheață', ['un ocean înghețat', 'un deșert cald'], 'La Polul Sud este Antarctica. La Polul Nord e Oceanul Arctic.'),
    e('Groenlanda este:', null, 'o insulă', ['un continent', 'un ocean'], 'Groenlanda este cea mai mare insulă, nu un continent.'),
    e('Ce ocean traversezi din Europa spre America de Nord?', null, 'Oceanul Atlantic', ['Oceanul Indian', 'Oceanul Arctic'], 'Între Europa și America de Nord este Oceanul Atlantic.'),
    e('Din 10 părți ale suprafeței Terrei, câte sunt uscat?', 'Din zece părți ale suprafeței Terrei, câte sunt uscat?', 3, [7, 5], 'Șapte părți sunt apă și trei sunt uscat.'),
  ];
}
