// Științe ale naturii, clasa a IV-a (varianta Integrală): Transferul de căldură. Materiale conductoare și izolatoare de
// căldură — toată lecția de la școală, spusă concis. Ce știm deja: căldura topește gheața, apa îngheață și fierbe; corpuri
// calde și reci. Temperatura (termometrul, gradele Celsius) și căldura (trece de la un corp la altul). Cum trece căldura:
// mereu de la corpul mai cald la cel mai rece, până la aceeași temperatură; prin atingere, prin aerul și apa care se mișcă
// (aerul cald urcă), fără atingere (Soarele, focul). Conductoarele de căldură (metalele: cuprul, aluminiul, fierul; oala,
// caloriferul) și izolatoarele (lemnul, pluta, plasticul, lâna, polistirenul, aerul liniștit; mânerele, geamul termopan,
// termosul cu vid). Exersăm: sortăm obiectele, predicția cu gheața pe metal și pe lemn. Capcane: frigul nu călătorește
// (frigiderul), puloverul nu face căldură, mâna nu e termometru. Aplicăm: trei borcane învelite diferit, casele izolate,
// zăpada și penele, siguranța la bucătărie. Varianta De bază: cl4-transferul-caldurii. Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-transferul-caldurii-integral', baza: 'cl4-transferul-caldurii', titlu: 'Transferul de căldură. Materiale conductoare și izolatoare de căldură', icon: '🌡️', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-transferul-caldurii'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Temperatura și căldura', 'Cum trece căldura', 'Conductoare de căldură', 'Izolatoare de căldură', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const sag = (k, x, y = 140) => ({ k, w: '➜', x, y, m: 56, c: '#f87171' });

const START = [ob('s1', '🌡️', null, 312, 130, 130), et('s2', 'Cum călătorește căldura?', 312, 280, '#fde68a', 26)];
const DEJA = [
  ob('dj1', '🧊', 'gheața se topește la căldură', 110, 130, 80), ob('dj2', '❄️', 'apa îngheață la 0 °C', 312, 130, 80), ob('dj3', '♨️', 'apa fierbe la 100 °C', 514, 130, 80),
  et('dj4', 'căldura schimbă starea apei', 312, 300, '#fde68a', 22),
];
const TERMOMETRU = [
  ob('tm', '🌡️', 'termometrul', 110, 170, 110),
  et('d1', 'TEMPERATURA: cât de cald sau rece e un corp', 390, 90, '#fde68a', 19),
  et('d2', 'se măsoară în grade Celsius: °C', 390, 160, '#f8fafc', 19),
  et('d3', 'CĂLDURA: trece de la un corp la altul', 390, 250, '#fecaca', 19),
  et('d4', 'îl încălzește pe cel care o primește', 390, 320, '#f8fafc', 19),
];
const CANA = [ob('cn', '☕', 'laptele: 60 °C', 150), sag('s1', 312), ob('pm', '🤲', 'palmele: mai reci', 474), et('r1', 'de la corpul mai cald la cel mai rece', 312, 300, '#fecaca', 22)];
const ZAPADA = [ob('pm', '🤲', 'palmele: calde', 150), sag('s1', 312), ob('zp', '❄️', 'bulgărele: rece', 474), et('r1', 'acum căldura pleacă din palme', 312, 300, '#bfdbfe', 22)];
const ECHILIBRU = [
  ob('la', '🥛', 'laptele rece: 10 °C', 170, 120, 90), ob('ap', '♨️', 'apa caldă: 50 °C', 454, 120, 90),
  et('r1', 'laptele se încălzește, apa se răcește', 312, 250, '#fde68a', 22), et('r2', 'la final: aceeași temperatură', 312, 320, '#bbf7d0', 24),
];
const DRUMURI = [
  ob('dr1', '🍲', 'prin atingere: oala, supa', 110, 130, 80), ob('dr2', '♨️', 'prin aer: aerul cald urcă', 312, 130, 80), ob('dr3', '☀️', 'fără atingere: Soarele', 514, 130, 80),
  et('dr4', 'trei drumuri ale căldurii', 312, 300, '#fde68a', 24),
];
const CONDUCTOARE = [
  et('h1', 'CONDUCTOARE de căldură', 312, 45, '#fecaca', 24),
  ob('m1', '🍳', 'tigaia de fier', 110, 150, 76), ob('m2', '🫖', 'ibricul de cupru', 312, 150, 76), ob('m3', '♨️', 'caloriferul', 514, 150, 76),
  et('m4', 'metalele: căldura trece repede', 312, 300, '#fecaca', 22),
];
const LINGURA = [ob('lg1', '🥄', 'lingura de metal: se încălzește', 170, 140, 90), ob('lg2', '🪵', 'lingura de lemn: rămâne rece', 454, 140, 90), et('lg3', 'în aceeași cană cu ceai fierbinte', 312, 300, '#f8fafc', 21)];
const TABEL = [
  et('h1', 'Conductoare', 160, 45, '#fecaca', 24), et('h2', 'Izolatoare', 464, 45, '#bfdbfe', 24),
  et('a1', 'cuprul', 160, 105, '#f8fafc'), et('a2', 'lemnul, pluta', 464, 105, '#f8fafc'),
  et('b1', 'aluminiul', 160, 160, '#f8fafc'), et('b2', 'plasticul', 464, 160, '#f8fafc'),
  et('c1', 'fierul, oțelul', 160, 215, '#f8fafc'), et('c2', 'lâna, blana, penele', 464, 215, '#f8fafc'),
  et('d1', 'căldura trece repede', 160, 300, '#fecaca', 20), et('d2', 'polistirenul, aerul liniștit', 464, 270, '#f8fafc'),
  et('e2', 'căldura trece foarte greu', 464, 330, '#bfdbfe', 20),
];
const MANERE = [ob('mn1', '🍳', 'tigaia: metal', 170, 130, 90), ob('mn2', '✋', 'mânerul: plastic sau lemn', 454, 130, 90), et('mn3', 'metal pentru mâncare, izolator pentru mână', 312, 300, '#bbf7d0', 21)];
const AER = [ob('ln', '🧶', 'lâna', 100, 120, 76), ob('bl', '🐻', 'blana', 240, 120, 76), ob('pn', '🐦', 'penele', 380, 120, 76), ob('cs', '🧱', 'polistirenul', 520, 120, 76), et('r1', 'aer prins în spații mici, care nu se mișcă', 312, 290, '#bfdbfe', 22)];
const TERMOS = [
  ob('tp', '🪟', 'geamul termopan', 170, 120, 100), ob('ts', '🍵', 'termosul', 454, 120, 100),
  et('r1', 'două sau trei foi de sticlă', 170, 250, '#f8fafc', 18), et('r2', 'pereți dubli, între ei: vid', 454, 250, '#f8fafc', 18),
  et('r3', 'VID = loc aproape gol, fără aer', 312, 330, '#fde68a', 22),
];
const AMESTEC = [
  ob('o1', '🍳', 'tigaia', 100, 110, 70), ob('o2', '🧤', 'mănușa', 250, 110, 70), ob('o3', '♨️', 'caloriferul', 400, 110, 70),
  ob('o4', '🥄', 'lingura de lemn', 530, 110, 70), ob('o5', '🫖', 'ibricul de cupru', 170, 270, 70), ob('o6', '🧣', 'fularul', 454, 270, 70),
];
const SORTAT = [
  et('h1', 'Conductoare', 160, 45, '#fecaca', 24), et('h2', 'Izolatoare', 464, 45, '#bfdbfe', 24),
  ob('o1', '🍳', 'tigaia', 160, 120, 60), ob('o3', '♨️', 'caloriferul', 160, 215, 60), ob('o5', '🫖', 'ibricul de cupru', 160, 310, 60),
  ob('o2', '🧤', 'mănușa', 464, 120, 60), ob('o4', '🥄', 'lingura de lemn', 464, 215, 60), ob('o6', '🧣', 'fularul', 464, 310, 60),
];
const GHEATA = [
  ob('g1', '🧊', null, 170, 110, 60), et('p1', 'tavă de aluminiu', 170, 175, '#e5e7eb', 20),
  ob('g2', '🧊', null, 454, 110, 60), et('p2', 'placă de lemn', 454, 175, '#d6a76c', 20),
  et('r1', 'amândouă: la temperatura camerei', 312, 290, '#fde68a', 22),
];
const FRIGIDER = [ob('fr', '🧊', 'mâncarea pierde căldură', 200, 140, 90), sag('s1', 360, 140), ob('sp', '♨️', 'grătarul din spate: cald', 480, 140, 80), et('r1', 'Frigul nu călătorește. Căldura, da.', 312, 300, '#fecaca', 24)];
const FULAR = [ob('c1', '🧊', 'neînvelit: se topește repede', 170, 140, 80), ob('c2', '🧣', 'în fular: se topește încet', 454, 140, 80), et('r1', 'Lâna nu încălzește, doar încetinește căldura.', 312, 300, '#bbf7d0', 22)];
const CLANTA = [ob('us', '🚪', null, 312, 130, 110), et('cl', 'clanța de metal: pare rece', 140, 130, '#e5e7eb', 20), et('lm', 'ușa de lemn: pare caldă', 484, 130, '#d6a76c', 20), et('r1', 'Aceeași temperatură! Mâna nu e termometru.', 312, 300, '#fde68a', 22)];
const BORCANE = (dupa) => [
  ob('b1', '🫙', 'neînvelit', 110, 110, 90), ob('b2', '🫙', 'în ziare', 312, 110, 90), ob('z2', '📰', null, 312, 120, 50), ob('b3', '🫙', 'în lână', 514, 110, 90), ob('z3', '🧶', null, 514, 120, 50),
  et('t1', dupa ? 'după 30 min: 28 °C' : 'la început: 40 °C', 110, 240, dupa ? '#bfdbfe' : '#fde68a', 19),
  et('t2', dupa ? 'după 30 min: 32 °C' : 'la început: 40 °C', 312, 240, '#fde68a', 19),
  et('t3', dupa ? 'după 30 min: 35 °C' : 'la început: 40 °C', 514, 240, dupa ? '#fecaca' : '#fde68a', 19),
  et('r1', dupa ? 'Toate s-au răcit, dar în ritmuri diferite.' : 'Schimbăm un singur lucru: învelișul.', 312, 330, '#bbf7d0', 22),
];
const CASA = [ob('bl', '🏢', 'blocul în polistiren', 110, 130, 80), ob('zp', '🌾', 'grâul sub zăpadă', 312, 130, 80), ob('pa', '🐦', 'penele zbârlite iarna', 514, 130, 80), et('r1', 'izolatoarele păstrează căldura', 312, 290, '#bbf7d0', 22)];
const SIGURANTA = [
  et('g0', 'La bucătărie, doar cu un adult', 312, 60, '#bbf7d0', 24),
  et('g1', 'Nu atingem vasele de pe aragaz.', 312, 135, '#fecaca'),
  et('g2', 'Mănuși groase și USCATE', 312, 195, '#fecaca'),
  et('g3', 'Mănușa udă lasă căldura să treacă!', 312, 255, '#fecaca'),
  et('g4', 'Mânerul tigăii: spre interiorul aragazului', 312, 315, '#fecaca'),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi parcurgem toată lecția despre căldură: cum trece de la un obiect la altul, ce materiale o lasă să treacă și cum o păstrăm acolo unde avem nevoie de ea.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Cana cu lapte fierbinte îmi încălzește palmele. Dar un bulgăre de zăpadă mi le răcește. Cum se întâmplă asta?' },
  { c: 'B', poza: 'arata', t: 'Răspunsul ține de drumul căldurii. Dar întâi, să ne amintim ce știm.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi că gheața se topește la căldură. Apa îngheață la zero grade și fierbe la o sută de grade. Căldura schimbă starea apei.', s: { obiecte: DEJA } },
  { c: 'B', q: { text: 'Ce se întâmplă cu un cub de gheață ținut în palmă?', var: ['se topește', 'se face mai mare', 'rămâne la fel'], corect: 'se topește', bine: 'Corect! Palma îi dă căldură, iar gheața se topește.', rau: 'Palma e mai caldă decât gheața și îi dă căldură. Gheața se topește.' }, s: { obiecte: DEJA } },
  { c: 'B', q: { text: 'La câte grade îngheață apa?', rostit: 'La câte grade îngheață apa?', var: ['0 °C', '100 °C', '50 °C'], corect: '0 °C', bine: 'Bravo! Apa îngheață la zero grade Celsius.', rau: 'La o sută de grade apa fierbe. Ea îngheață la zero grade.' }, s: { obiecte: cu(DEJA, 'dj2', { lumina: true }) } },

  // Temperatura și căldura
  { cap: 2, c: 'B', poza: 'arata', t: 'Două cuvinte pe care le folosim corect. Temperatura ne spune cât de cald sau de rece este un corp. O măsurăm cu termometrul, în grade Celsius.', s: { obiecte: cu(TERMOMETRU, ['d1', 'd2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Căldura este ceva ce trece de la un corp la altul și îl încălzește pe cel care o primește. Trecerea ei se numește transfer de căldură.', s: { obiecte: cu(TERMOMETRU, ['d3', 'd4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce măsurăm temperatura apei dintr-un pahar?', var: ['cu termometrul', 'cu cântarul', 'cu rigla'], corect: 'cu termometrul', bine: 'Bravo! Termometrul arată temperatura, în grade Celsius.', rau: 'Cântarul măsoară masa, rigla măsoară lungimea. Temperatura o măsurăm cu termometrul.' }, s: { obiecte: TERMOMETRU } },
  { c: 'B', q: { text: 'Ce ne spune temperatura unui corp?', var: ['cât de cald sau rece este', 'cât de greu este', 'cât de mare este'], corect: 'cât de cald sau rece este', bine: 'Corect! Greutatea o aflăm cu cântarul, iar temperatura, cu termometrul.', rau: 'Greutatea și mărimea se măsoară altfel. Temperatura arată cât de cald sau rece e corpul.' } },

  // Cum trece căldura
  { cap: 3, c: 'B', poza: 'arata', t: 'Regula cea mai importantă: căldura trece mereu de la corpul mai cald la corpul mai rece, niciodată invers. Laptele din cană e mult mai cald decât palmele tale, așa că el le dă căldură.', s: { obiecte: CANA } },
  { c: 'B', poza: 'arata', t: 'La bulgărele de zăpadă, drumul se întoarce. Acum palmele sunt corpul mai cald, așa că acum căldura pleacă din ele spre zăpadă. Zăpada se topește, iar palmele se răcesc.', s: { obiecte: ZAPADA } },
  { c: 'B', poza: 'arata', t: 'Pune o cutie cu lapte rece într-un vas cu apă caldă. Laptele primește căldură, apa o pierde, până când ajung la aceeași temperatură. Atunci transferul se oprește.', s: { obiecte: ECHILIBRU } },
  { c: 'B', poza: 'arata', t: 'Căldura are trei drumuri. Prin atingere: flacăra încălzește oala, iar oala, supa. Prin aerul sau apa care se mișcă: caloriferul încălzește aerul, iar aerul cald urcă și se plimbă prin cameră. Și fără atingere: Soarele ne încălzește de foarte departe, prin razele lui.', s: { obiecte: DRUMURI } },
  { c: 'B', q: { text: 'Când se oprește transferul de căldură dintre lapte și apă?', var: ['la aceeași temperatură', 'când apa fierbe', 'după exact o oră'], corect: 'la aceeași temperatură', bine: 'Corect! Când cele două corpuri sunt la fel de calde, căldura nu mai trece.', rau: 'Căldura trece doar de la cald la rece. Când au aceeași temperatură, transferul se oprește.' }, s: { obiecte: ECHILIBRU } },
  { c: 'B', q: { text: 'Cum ne încălzește Soarele?', var: ['fără atingere, prin raze', 'prin atingere', 'prin aerul din cameră'], corect: 'fără atingere, prin raze', bine: 'Bravo! Soarele e foarte departe, iar căldura lui vine prin raze.', rau: 'Soarele nu ne atinge. Căldura lui ajunge la noi prin raze, fără atingere.' }, s: { obiecte: cu(DRUMURI, 'dr3', { lumina: true }) } },

  // Conductoare de căldură
  { cap: 4, c: 'B', poza: 'arata', t: 'Materialele prin care căldura trece repede se numesc conductoare de căldură. Cele mai bune sunt metalele: cuprul, aluminiul, fierul. De aceea oalele, tigăile și caloriferele sunt din metal.', s: { obiecte: CONDUCTOARE } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă las o linguriță de metal în ceaiul fierbinte?' },
  { c: 'B', poza: 'arata', t: 'Coada ei se încălzește repede, pentru că metalul conduce căldura. O linguriță de lemn, în același ceai, rămâne rece la capăt.', s: { obiecte: LINGURA } },
  { c: 'B', q: { text: 'Care dintre aceste materiale este conductor de căldură?', var: ['aluminiul', 'pluta', 'lâna'], corect: 'aluminiul', bine: 'Corect! Aluminiul este metal, iar metalele conduc repede căldura.', rau: 'Pluta și lâna lasă căldura să treacă greu. Aluminiul, ca toate metalele, o conduce repede.' }, s: { obiecte: CONDUCTOARE } },
  { c: 'B', q: { text: 'De ce sunt oalele făcute din metal?', var: ['căldura trece repede la mâncare', 'metalul e mai ușor', 'metalul ține mâncarea rece'], corect: 'căldura trece repede la mâncare', bine: 'Bravo! Metalul duce repede căldura de la flacără la mâncare.', rau: 'Alegem metalul pentru că este conductor: duce repede căldura la mâncare.' }, s: { obiecte: cu(CONDUCTOARE, 'm1', { lumina: true }) } },

  // Izolatoare de căldură
  { cap: 5, c: 'B', poza: 'arata', t: 'Materialele prin care căldura trece foarte greu se numesc izolatoare de căldură: lemnul, pluta, plasticul, lâna, polistirenul și aerul care stă liniștit. Ele nu opresc căldura de tot, dar o încetinesc foarte mult.', s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'De aceea tigaia are mâner de plastic sau de lemn. Metal acolo unde vrem ca, prin el, căldura să ajungă repede la mâncare. Izolator acolo unde ne ținem mâna.', s: { obiecte: MANERE } },
  { c: 'B', poza: 'arata', t: 'Secretul multor izolatoare este aerul prins în spații mici. Între firele de lână, în blană, printre pene și în polistiren stă aer care nu se poate mișca. Aerul liniștit lasă căldura să treacă foarte greu.', s: { obiecte: AER } },
  { c: 'B', poza: 'arata', t: 'Geamul termopan are două sau trei foi de sticlă, cu aer sau alt gaz între ele. Termosul are pereți dubli, iar dintre ei aerul a fost scos aproape tot. Locul aproape gol se numește vid, iar prin el căldura abia mai trece.', s: { obiecte: TERMOS } },
  { c: 'B', q: { text: 'Care dintre aceste materiale este izolator de căldură?', var: ['pluta', 'cuprul', 'fierul'], corect: 'pluta', bine: 'Bravo! Pluta e plină de bule mici de aer.', rau: 'Cuprul și fierul sunt metale, deci bune conductoare. Pluta este izolatoare.' }, s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'De ce păstrează termosul ceaiul cald multe ore?', var: ['are vid între pereți', 'are apă între pereți', 'face singur căldură'], corect: 'are vid între pereți', bine: 'Corect! Prin vid, căldura abia mai poate trece.', rau: 'Termosul nu face căldură. Între pereții lui e vid, iar căldura abia trece prin el.' }, s: { obiecte: cu(TERMOS, 'ts', { lumina: true }) } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Sortează obiectele: care sunt conductoare de căldură și care sunt izolatoare?', s: { obiecte: AMESTEC } },
  { c: 'C', poza: 'gandeste', t: 'Tigaia, caloriferul și ibricul sunt din metal, deci sunt conductoare. Mănușa, lingura de lemn și fularul sunt izolatoare.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Ai ținut cont de material, nu de cât de cald pare obiectul.', s: { obiecte: SORTAT } },
  { c: 'B', poza: 'arata', t: 'Acum o predicție. Punem un cub de gheață pe o tavă de aluminiu și altul, la fel, pe o placă de lemn. Tava și placa stau de mult în aceeași cameră, deci au aceeași temperatură.', s: { obiecte: GHEATA } },
  { c: 'B', q: { text: 'Care cub de gheață se topește primul?', var: ['cel de pe tava de metal', 'cel de pe placa de lemn', 'se topesc deodată'], corect: 'cel de pe tava de metal', bine: 'Bravo! Metalul aduce repede căldura camerei spre gheață.', rau: 'Mulți aleg lemnul, pentru că metalul pare rece. Dar metalul conduce mult mai repede căldura spre gheață.' }, s: { obiecte: GHEATA } },
  { c: 'B', poza: 'arata', t: 'Tava și placa sunt mai calde decât gheața, deci amândouă îi dau căldură. Dar metalul o aduce repede, iar lemnul abia o lasă să treacă.', s: { obiecte: cu(GHEATA, 'g1', { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: frigul nu este ceva care călătorește. Frigiderul nu pune frig în mâncare. El scoate căldura din ea și o dă afară, prin grătarul din spatele lui, care e cald.', s: { obiecte: FRIGIDER } },
  { c: 'B', q: { text: 'Cum răcește frigiderul mâncarea?', var: ['scoate căldura din ea', 'pune frig în ea', 'o acoperă cu gheață'], corect: 'scoate căldura din ea', bine: 'Corect! Mâncarea pierde căldură, iar frigiderul o duce afară.', rau: 'Frigul nu se mută dintr-un loc în altul. Frigiderul scoate căldura din mâncare.' }, s: { obiecte: FRIGIDER } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: puloverul nu face căldură. Învelim un cub de gheață într-un fular de lână și lăsăm altul neînvelit. Cubul din fular se topește mai încet! Pe noi ne încălzește corpul, iar lâna doar păstrează căldura lângă el.', s: { obiecte: FULAR } },
  { c: 'B', q: { text: 'De ce se topește mai încet cubul învelit în fular?', var: ['lâna încetinește căldura', 'lâna răcește gheața', 'lâna e udă'], corect: 'lâna încetinește căldura', bine: 'Bravo! Lâna este izolator: căldura camerei ajunge greu la gheață.', rau: 'Lâna nu face nici frig, nici cald. Ea încetinește căldura care vine spre gheață.' }, s: { obiecte: FULAR } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: mâna nu este termometru. Clanța de metal pare mai rece decât ușa de lemn, deși au aceeași temperatură. Metalul ia repede căldura din palmă, de aceea îl simți rece.', s: { obiecte: CLANTA } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Ce înveliș păstrează mai bine căldura? Un adult toarnă apă caldă de patruzeci de grade în trei borcane la fel. Unul rămâne neînvelit, unul e învelit în ziare, iar altul în lână.', s: { obiecte: BORCANE(false) } },
  { c: 'C', poza: 'gandeste', t: 'Predicția mea: apa din borcanul cu lână rămâne cea mai caldă, pentru că lâna are mult aer prins între fire.' },
  { c: 'B', poza: 'arata', t: 'După treizeci de minute: neînvelit, douăzeci și opt de grade. În ziare, treizeci și două. În lână, treizeci și cinci. Predicția s-a confirmat! Toate s-au răcit, deci izolatorul doar încetinește căldura.', s: { obiecte: BORCANE(true) } },
  { c: 'B', q: { text: 'Cu câte grade s-a răcit apa din borcanul neînvelit?', rostit: 'Apa din borcanul neînvelit a avut la început patruzeci de grade, iar la final, douăzeci și opt. Cu câte grade s-a răcit?', var: [12, 8, 28], corect: 12, bine: 'Bravo! Patruzeci minus douăzeci și opt fac doisprezece grade.', rau: 'Scădem: patruzeci minus douăzeci și opt fac doisprezece grade.' }, s: { obiecte: BORCANE(true) } },
  { c: 'B', poza: 'arata', t: 'Oamenii folosesc izolatoarele peste tot. Blocurile se îmbracă în polistiren, ca să păstreze căldura iarna. Natura face la fel: zăpada, plină de aer, acoperă grâul ca o plapumă, iar păsările își zbârlesc penele când e ger.', s: { obiecte: CASA } },
  { c: 'B', poza: 'arata', t: 'Și siguranța: la bucătărie lucrăm doar cu un adult și nu atingem vasele de pe aragaz. Adultul prinde oala fierbinte cu mănuși groase și uscate. O mănușă udă nu mai apără, pentru că apa lasă căldura să treacă mult mai ușor decât aerul.', s: { obiecte: SIGURANTA } },
  { c: 'B', q: { text: 'Adultul scoate tava fierbinte din cuptor. Cu ce o prinde?', var: ['cu mănuși groase și uscate', 'cu mănuși ude', 'cu mâna goală'], corect: 'cu mănuși groase și uscate', bine: 'Corect! Mănușa groasă și uscată are aer prins în ea.', rau: 'Mâna goală s-ar arde, iar mănușa udă lasă căldura să treacă. Folosim mănuși groase și uscate.' }, s: { obiecte: SIGURANTA } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Temperatura se măsoară cu termometrul, în grade Celsius.', 'Căldura trece de la cald la rece, până la aceeași temperatură.', 'Căldura trece prin atingere, prin aer și apă, sau prin razele Soarelui.', 'Conductoare de căldură: metalele, ca cuprul, aluminiul, fierul.', 'Izolatoare: lemnul, plasticul, pluta, lâna, polistirenul, aerul liniștit.', 'Izolatorul doar încetinește căldura. Frigul nu călătorește.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['temperatură: cât de cald sau rece e un corp', 'transfer de căldură: trecerea căldurii între corpuri', 'conductor de căldură: lasă căldura să treacă repede', 'izolator de căldură: lasă căldura să treacă greu', 'vid: loc aproape gol, fără aer'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Temperatura arată cât de cald sau rece este un corp; se măsoară cu termometrul, în grade Celsius (°C).',
    'Căldura trece mereu de la corpul mai cald la cel mai rece, până când au aceeași temperatură.',
    'Căldura trece prin atingere, prin aerul și apa care se mișcă și fără atingere, prin razele Soarelui.',
    'Conductoare de căldură: metalele (cuprul, aluminiul, fierul). Din ele facem oale și calorifere.',
    'Izolatoare de căldură: lemnul, pluta, plasticul, lâna, polistirenul, aerul liniștit, vidul din termos.',
    'Izolatoarele nu fac căldură și nu o opresc de tot: doar o încetinesc. Frigul nu călătorește.',
    'Mâna nu e termometru; oala fierbinte se prinde cu mănuși groase și uscate.',
  ],
  cuvinte: [
    { cuvant: 'temperatură', sens: 'cât de cald sau de rece este un corp' },
    { cuvant: 'termometru', sens: 'instrumentul cu care măsurăm temperatura' },
    { cuvant: 'transfer de căldură', sens: 'trecerea căldurii de la un corp la altul' },
    { cuvant: 'conductor de căldură', sens: 'material prin care căldura trece repede (metalele)' },
    { cuvant: 'izolator de căldură', sens: 'material prin care căldura trece foarte greu (lemn, lână)' },
    { cuvant: 'vid', sens: 'loc aproape gol, fără aer (între pereții termosului)' },
  ],
  intrebari: [
    { q: 'Încotro trece căldura între două corpuri?', r: 'De la corpul mai cald la corpul mai rece, până ajung la aceeași temperatură.' },
    { q: 'Dă două exemple de conductoare și două de izolatoare de căldură.', r: 'Conductoare: cuprul, aluminiul. Izolatoare: lemnul, lâna.' },
    { q: 'De ce au tigăile mâner de plastic sau de lemn?', r: 'Plasticul și lemnul sunt izolatoare: căldura nu ajunge la mână.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Căldura trece de la cald la rece. Metalele o conduc repede, iar izolatoarele o încetinesc.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cu ce măsurăm temperatura?', null, 'cu termometrul', ['cu cântarul', 'cu rigla'], 'Termometrul măsoară temperatura, în grade Celsius.'),
    e('Încotro trece căldura?', null, 'de la cald la rece', ['de la rece la cald', 'nu trece deloc'], 'Căldura trece mereu de la corpul mai cald la corpul mai rece.'),
    e('Care material este conductor de căldură?', null, 'aluminiul', ['pluta', 'lâna'], 'Metalele, ca aluminiul și cuprul, conduc repede căldura.'),
    e('Care material este izolator de căldură?', null, 'lemnul', ['cuprul', 'fierul'], 'Lemnul lasă căldura să treacă foarte greu.'),
    // mediu
    e('Ce se află între pereții unui termos?', null, 'vid, aproape fără aer', ['apă caldă', 'nisip'], 'Dintre pereții termosului aerul a fost scos aproape tot. Acest loc gol se numește vid.'),
    e('De ce ține de cald blana ursului?', null, 'păstrează căldura corpului', ['face singură căldură', 'lasă frigul afară'], 'Căldura o face corpul ursului. Blana, cu aerul prins în ea, o oprește să plece.'),
    e('Cum răcește frigiderul mâncarea?', null, 'scoate căldura din ea', ['pune frig în ea', 'o învelește în lână'], 'Frigul nu călătorește. Frigiderul scoate căldura din mâncare și o dă afară.'),
    e('O linguriță de metal stă în ceai fierbinte. Ce simți la coada ei?', null, 'e caldă', ['e rece', 'e udă'], 'Metalul conduce căldura de la ceai până la coada linguriței.'),
    e('Cum ajunge la noi căldura Soarelui?', null, 'prin raze, fără atingere', ['prin atingere', 'prin fire'], 'Soarele e foarte departe. Căldura lui vine prin raze.'),
    // de gândire
    e('Un cub de gheață stă pe o tavă de metal, altul pe o placă de lemn. Care se topește primul?', null, 'cel de pe metal', ['cel de pe lemn', 'se topesc deodată'], 'Metalul conduce repede căldura camerei spre gheață, lemnul foarte încet.'),
    e('Apa dintr-un borcan avea 40 °C, iar după o oră avea 25 °C. Cu câte grade s-a răcit?', 'Apa dintr-un borcan avea patruzeci de grade, iar după o oră avea douăzeci și cinci de grade. Cu câte grade s-a răcit?', 15, [65, 25], 'Scădem temperatura de la final din temperatura de la început.'),
    e('De ce clanța de metal pare mai rece decât ușa de lemn?', null, 'metalul ia repede căldura din mână', ['clanța e mai rece', 'lemnul face căldură'], 'Au aceeași temperatură. Metalul ia repede căldura din palmă, așa că îl simțim rece.'),
    e('De ce o mănușă udă nu apără de oala fierbinte?', null, 'apa lasă căldura să treacă', ['apa e prea rece', 'mănușa e prea grea'], 'Apa lasă căldura să treacă mult mai ușor decât aerul prins în mănușa uscată.'),
  ];
}
