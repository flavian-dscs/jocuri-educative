// Științe ale naturii, clasa a III-a (varianta Completă): Transformări ale materiei – temperatura și termometrul; harta celor
// patru transformări, două câte două; topirea și temperatura de topire (gheață, ciocolată, unt, ceară, fier; metalul turnat
// în forme); solidificarea la aceeași temperatură (zero grade la apă), lava care devine rocă; vaporizarea: evaporare (încet,
// la suprafață, la orice temperatură) și fierbere (în tot lichidul, la o sută de grade, doar cu un adult); condensarea
// (geamul aburit pe dinăuntru); exersăm: starea de la început, de la sfârșit și numele transformării; capcanele (topire nu e
// dizolvare, materialul și masa rămân aceleași, schimbările care nu se mai întorc); aplicăm: întrecerea cuburilor de gheață,
// sarea rămasă după evaporare, ciocolata topită fără foc. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-transformari-materie-complet', baza: 'cl3-transformari-materie', titlu: 'Topire, solidificare, vaporizare, condensare', icon: '🫕', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-topire-solidificare-vaporizare-condensare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

// harta transformărilor: cele trei stări și săgețile dintre ele
const HARTA = [
  ob('h1', '🧊', 'SOLID', 110, 110, 80), ob('h2', '💧', 'LICHID', 312, 110, 80), ob('h3', '💨', 'GAZ', 514, 110, 80),
  et('a1', 'topire →', 211, 230, '#fecaca', 20), et('a2', '← solidificare', 211, 300, '#bfdbfe', 20),
  et('a3', 'vaporizare →', 413, 230, '#fecaca', 20), et('a4', '← condensare', 413, 300, '#bfdbfe', 20),
  et('a5', 'roșu: încălzim · albastru: răcim', 312, 370, '#f8fafc', 18),
];
const TERMOMETRU = [ob('tm', '🌡️', 'termometrul', 170, 150, 120), et('tm1', 'temperatura: cât de cald sau de rece', 430, 110, '#fde68a', 20), et('tm2', 'se măsoară în grade Celsius: °C', 430, 190, '#f8fafc', 20)];
const TOPIRE = [
  et('tp0', 'TOPIRE: solid → lichid, la încălzire', 312, 40, '#fecaca', 22),
  ob('tp1', '🧊', 'gheața: 0 °C', 90, 150, 70), ob('tp2', '🍫', 'ciocolata: cam 30 °C', 240, 150, 70), ob('tp3', '🕯️', 'ceara: cam 60 °C', 390, 150, 70), ob('tp4', '⚙️', 'fierul: peste 1500 °C', 540, 150, 70),
  et('tp5', 'fiecare material are temperatura lui de topire', 312, 300, '#f8fafc', 20),
];
const METAL = rand([['mt1', '🏭', 'cuptor uriaș'], ['mt2', '🫗', 'metal topit turnat în forme'], ['mt3', '🔔', 'se răcește: clopot, piese, șine']], 150, { m: 86 });
const SOLIDIF = [et('sd0', 'SOLIDIFICARE: lichid → solid, la răcire', 312, 40, '#bfdbfe', 22), ob('sd1', '💧', 'apa îngheață la 0 °C', 200, 160, 100), ob('sd2', '🧊', 'gheața se topește la 0 °C', 424, 160, 100), et('sd3', 'aceeași temperatură, la dus și la întors', 312, 320, '#f8fafc', 20)];
const LAVA = [ob('lv1', '🌋', 'lava fierbinte curge', 170, 140, 110), ob('lv2', '🪨', 'se răcește: rocă, ca bazaltul', 454, 140, 110)];
const VAPORIZARE = [
  et('vz', 'VAPORIZARE: lichid → gaz', 312, 40, '#fecaca', 22),
  ob('v1', '👕', '', 170, 130, 80), et('v1t', 'EVAPORARE: încet, la suprafață', 170, 230, '#fde68a', 17), et('v1u', 'la orice temperatură', 170, 285, '#f8fafc', 17),
  ob('v2', '♨️', '', 454, 130, 80), et('v2t', 'FIERBERE: repede, în tot lichidul', 454, 230, '#fde68a', 17), et('v2u', 'apa: la 100 °C, doar cu un adult', 454, 285, '#f8fafc', 17),
];
const GRABIM = rand([['gr1', '☀️', 'căldură'], ['gr2', '🌬️', 'vânt'], ['gr3', '🍽️', 'suprafață mare']], 150, { m: 90 });
const CONDENS = [et('cd0', 'CONDENSARE: gaz → lichid, la răcire', 312, 40, '#bfdbfe', 22), ...rand([['cd1', '🪞', 'oglinda din baie'], ['cd2', '🪟', 'geamul rece'], ['cd3', '🍲', 'capacul oalei']], 160, { m: 84 })];
const GEAM = [ob('gm1', '🏠', 'înăuntru: aer cald, cu vapori', 170, 140, 100), ob('gm2', '🪟', 'geamul rece de iarnă', 454, 140, 100), et('gm3', 'picăturile apar pe dinăuntru', 312, 300, '#bbf7d0', 22)];
const CAZ = (e, l) => [ob('cz', e, l, 312, 130, 120), et('cz1', 'la început? · la sfârșit? · ce transformare?', 312, 300, '#f8fafc', 20)];
const DIZOLVARE = [ob('dz1', '🍵', 'zahărul în ceai: se dizolvă', 200, 140, 110), ob('dz2', '🍫', 'ciocolata la căldură: se topește', 424, 140, 110), et('dz3', 'dizolvare ≠ topire', 312, 300, '#fde68a', 26)];
const CANTAR = [ob('ca1', '🧊', 'cub de gheață în pungă închisă', 170, 130, 100), ob('ca2', '⚖️', 'după topire: aceeași greutate', 454, 130, 100), et('ca3', 'tot apă, doar în altă stare', 312, 300, '#bbf7d0', 22)];
const INTOARCERE = [
  et('io1', 'SE POT ÎNTOARCE', 170, 50, '#bbf7d0', 22), et('io2', 'NU SE MAI ÎNTORC', 454, 50, '#fecaca', 22),
  et('io3', '🧊 apa îngheață, apoi se topește', 170, 140, '#f0fdf4', 17), et('io4', '🍫 ciocolata se topește, apoi se întărește', 170, 220, '#f0fdf4', 17),
  et('io5', '🥚 oul fiert nu mai devine crud', 454, 140, '#fff1f2', 17), et('io6', '🍞 pâinea prăjită nu mai devine moale', 454, 220, '#fff1f2', 17),
  et('io7', 'stânga: schimbări de stare', 312, 320, '#f8fafc', 20),
];
const CUBURI = [
  et('cb0', 'Întrecerea cuburilor de gheață', 312, 40, '#bfdbfe', 22),
  ob('cb1', '☀️', 'farfurie la soare', 130, 150, 80), ob('cb2', '🌳', 'farfurie la umbră', 312, 150, 80), ob('cb3', '🥛', 'pahar cu apă călduță', 494, 150, 80),
  et('cb4', 'notăm în tabel: după cât timp s-a topit?', 312, 300, '#f8fafc', 20),
];
const SARE = rand([['sa1', '🧂', 'o linguriță de sare în apă'], ['sa2', '🍽️', 'pe farfurie, la soare'], ['sa3', '💎', 'rămân cristale de sare']], 150, { m: 84 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Știi deja că apa poate fi gheață, apă lichidă sau vapori. Azi aflăm cum trec și alte materiale dintr-o stare în alta: ceara, ciocolata, chiar și metalele, cu experimente fără foc.' },
  { c: 'C', poza: 'gandeste', t: 'Deci ciocolata și fierul se topesc la fel ca gheața?' },
  { c: 'B', poza: 'arata', t: 'Da, toate se topesc, dar fiecare la altă temperatură. Temperatura ne arată cât de cald sau de rece este un corp. O măsurăm cu termometrul, în grade Celsius.', s: { obiecte: TERMOMETRU } },
  { c: 'B', poza: 'arata', t: 'Avem patru transformări, două câte două, ca niște drumuri dus-întors. Topirea și solidificarea leagă solidul de lichid. Vaporizarea și condensarea leagă lichidul de gaz. La topire și vaporizare încălzim, iar la solidificare și condensare răcim.', s: { obiecte: HARTA } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Topirea este trecerea unui corp din starea solidă în starea lichidă, prin încălzire. Temperatura la care se topește se numește temperatură de topire. Gheața se topește la zero grade, ciocolata la puțin peste treizeci, iar ceara de lumânare la cam șaizeci de grade.', s: { obiecte: TOPIRE } },
  { c: 'B', poza: 'arata', t: 'Metalele au temperaturi de topire foarte mari. Fierul se topește abia la peste o mie cinci sute de grade, în cuptoare uriașe din fabrici. Metalul topit e turnat în forme, iar când se răcește devine piese, clopote sau șine de tren.', s: { obiecte: METAL } },
  { c: 'B', q: { text: 'Ce se topește la cea mai mică temperatură?', var: ['gheața', 'ciocolata', 'fierul'], corect: 'gheața', bine: 'Corect! Gheața se topește la zero grade, ciocolata la peste treizeci, iar fierul la peste o mie cinci sute.', rau: 'Gheața se topește deja la zero grade. Ciocolata are nevoie de peste treizeci de grade, iar fierul de mult mai mult.' }, s: { obiecte: TOPIRE } },
  { c: 'B', poza: 'arata', t: 'Solidificarea este drumul invers: un lichid se răcește și devine solid. Iată ceva interesant: un material se solidifică la aceeași temperatură la care se topește. Apa îngheață la zero grade, iar gheața se topește tot la zero grade.', s: { obiecte: SOLIDIF } },
  { c: 'B', poza: 'arata', t: 'Și în natură au loc solidificări. Lava fierbinte care iese dintr-un vulcan curge, se răcește și devine rocă tare, ca bazaltul. Iarna, apa din bălți se solidifică și devine gheață.', s: { obiecte: LAVA } },
  { c: 'B', q: { text: 'Ce se întâmplă cu lava care se răcește?', var: ['se solidifică', 'se topește', 'se evaporă'], corect: 'se solidifică', bine: 'Bravo! Lava e rocă topită. Când se răcește, trece din lichid în solid: se solidifică.', rau: 'Lava se răcește și trece din starea lichidă în starea solidă. Aceasta este solidificarea.' }, s: { obiecte: LAVA } },
  { c: 'B', poza: 'arata', t: 'Vaporizarea este trecerea din starea lichidă în starea gazoasă. Are două feluri. Evaporarea are loc încet, doar la suprafața lichidului, la orice temperatură. Fierberea are loc repede, în tot lichidul, cu bule mari, iar apa fierbe la o sută de grade.', s: { obiecte: VAPORIZARE } },
  { c: 'B', poza: 'arata', t: 'Evaporarea e mai rapidă la căldură, la vânt și când lichidul e întins pe o suprafață mare. Fierberea o privim doar lângă un adult: apa care fierbe și aburul ei ard pielea.', s: { obiecte: GRABIM } },
  { c: 'B', q: { text: 'Unde are loc evaporarea?', var: ['doar la suprafață', 'în tot lichidul', 'doar în oală'], corect: 'doar la suprafață', bine: 'Corect! Evaporarea e lentă și se petrece la suprafață. Fierberea se petrece în tot lichidul, cu bule.', rau: 'În tot lichidul, cu bule, are loc fierberea. Evaporarea are loc încet, doar la suprafața lichidului.' }, s: { obiecte: VAPORIZARE } },
  { c: 'B', poza: 'arata', t: 'Condensarea este trecerea din starea gazoasă în starea lichidă, prin răcire. Vaporii de apă din aer sunt invizibili. Când ating ceva rece, devin picături mici, pe care le vedem: pe oglinda din baie, pe geamul rece, pe capacul oalei.', s: { obiecte: CONDENS } },
  { c: 'B', q: { text: 'Iarna, geamurile se aburesc pe dinăuntru. De unde vine apa?', var: ['din aerul camerei', 'de afară, prin sticlă', 'din ramă'], corect: 'din aerul camerei', bine: 'Bravo! Vaporii din aerul cald al camerei ating sticla rece și se condensează pe ea.', rau: 'Apa nu trece prin sticlă. Vaporii din aerul camerei ating geamul rece și se condensează pe partea dinăuntru.' }, s: { obiecte: GEAM } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Pentru fiecare întâmplare spui starea de la început, starea de la sfârșit și numele transformării. Prima: ciocolata topită e turnată în forme și pusă la frigider.', s: { obiecte: CAZ('🍫', 'ciocolata în forme, la frigider') } },
  { c: 'C', poza: 'gandeste', t: 'La început e lichidă, la sfârșit e solidă. Este solidificare, prin răcire.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! A doua: o băltoacă dispare într-o zi însorită de vară.', s: { obiecte: CAZ('💧', 'băltoaca dispare la soare') } },
  { c: 'C', poza: 'gandeste', t: 'Apa din băltoacă a fiert la soare, deci este fierbere.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Apa a trecut în vapori, deci e o vaporizare. Dar n-a fiert: soarele nu o încălzește până la o sută de grade și nu apar bule. A fost o evaporare, încet, la suprafață.' },
  { c: 'B', q: { text: 'Ultima: pe capacul oalei cu supă apar picături. Ce transformare este?', var: ['condensare', 'topire', 'fierbere'], corect: 'condensare', bine: 'Corect! Vaporii din oală ating capacul mai rece și devin picături: gaz în lichid.', rau: 'Vaporii, adică gazul, ating capacul mai rece și devin picături de apă. Din gaz în lichid: condensare.' }, s: { obiecte: CAZ('🍲', 'picături pe capacul oalei') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: topirea nu e același lucru cu dizolvarea. Zahărul pus în ceai nu se topește, ci se dizolvă: se împrăștie în apă în bucățele atât de mici încât nu se mai văd. Ca să se topească, zahărul ar avea nevoie de o căldură mult mai mare.', s: { obiecte: DIZOLVARE } },
  { c: 'B', q: { text: 'Amestecăm sare în apă și ea nu se mai vede. Ce s-a întâmplat?', var: ['s-a dizolvat', 's-a topit', 's-a evaporat'], corect: 's-a dizolvat', bine: 'Bravo! Sarea s-a împrăștiat în apă, în bucățele foarte mici. Nu s-a încălzit, deci nu s-a topit.', rau: 'Sarea nu s-a încălzit, deci nu s-a topit. S-a împrăștiat în apă în bucățele foarte mici: s-a dizolvat.' }, s: { obiecte: DIZOLVARE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: când gheața se topește, materialul nu se schimbă. E tot apă, doar în altă stare. Pune un cub de gheață într-o pungă închisă și cântărește-o: după topire, cântarul arată la fel.', s: { obiecte: CANTAR } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: nu toate schimbările se pot întoarce. Apa înghețată se poate topi și îngheța din nou, oricât de des. Dar un ou fiert nu mai devine crud, iar pâinea prăjită nu mai devine moale. Acestea nu sunt schimbări de stare.', s: { obiecte: INTOARCERE } },
  { c: 'B', q: { text: 'Care schimbare se poate întoarce?', var: ['apa care îngheață', 'oul care fierbe', 'pâinea prăjită'], corect: 'apa care îngheață', bine: 'Corect! Gheața se poate topi la loc. Schimbările de stare se pot întoarce.', rau: 'Oul fiert și pâinea prăjită nu mai revin cum erau. Apa înghețată se poate topi la loc.' }, s: { obiecte: INTOARCERE } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Facem o întrecere a cuburilor de gheață. Pui trei cuburi la fel: unul pe o farfurie la soare, unul pe o farfurie la umbră și unul într-un pahar cu apă călduță de la robinet. Notezi într-un tabel după cât timp s-a topit fiecare.', s: { obiecte: CUBURI } },
  { c: 'B', q: { text: 'Care cub se topește ultimul?', var: ['cel de la umbră', 'cel de la soare', 'cel din apa călduță'], corect: 'cel de la umbră', bine: 'Bravo! La umbră primește cea mai puțină căldură, deci se topește cel mai încet.', rau: 'Soarele și apa călduță îi dau gheții multă căldură. Cubul de la umbră primește cel mai puțin, deci se topește ultimul.' }, s: { obiecte: cu(CUBURI, 'cb2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea experiment durează câteva zile. Dizolvăm o linguriță de sare într-un pahar cu apă și turnăm puțin pe o farfurie, la soare. Apa se evaporă, iar pe farfurie rămân cristale mici de sare. Așa se obține sare și din apa mării, în bazine mari, la soare.', s: { obiecte: SARE } },
  { c: 'B', q: { text: 'De ce rămâne sarea pe farfurie?', var: ['doar apa se evaporă', 'sarea se topește', 'sarea îngheață'], corect: 'doar apa se evaporă', bine: 'Corect! Apa trece în vapori și pleacă în aer, iar sarea rămâne pe farfurie.', rau: 'Sarea nu se evaporă la soare. Pleacă doar apa, în vapori, iar sarea rămâne pe farfurie.' }, s: { obiecte: SARE } },
  { c: 'B', poza: 'arata', t: 'Și în bucătărie topim fără foc, cu un adult alături. Pui ciocolata într-o pungă bine închisă și o ții într-un castron cu apă caldă de la robinet. Apoi o torni în forme și o pui la frigider, unde se solidifică din nou.', s: { obiecte: rand([['ci1', '🍫', 'ciocolata în pungă'], ['ci2', '🥣', 'apă caldă: se topește'], ['ci3', '❄️', 'frigider: se solidifică']], 150, { m: 86 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles tot drumul! Când încălzim, avem topire și vaporizare. Când răcim, avem solidificare și condensare.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cele patru transformări și capcanele lor.', s: { obiecte: [], card: { titlu: '⭐ Transformările materiei', randuri: ['Topirea: din solid în lichid, prin încălzire. Fiecare material are temperatura lui de topire.', 'Solidificarea: din lichid în solid, prin răcire, la aceeași temperatură.', 'Vaporizarea: din lichid în gaz. Evaporarea e lentă, la suprafață. Fierberea e rapidă, în tot lichidul.', 'Condensarea: din gaz în lichid, prin răcire.', 'Materialul rămâne același. Topirea nu e dizolvare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La încălzire: topire și vaporizare. La răcire: solidificare și condensare. Materialul rămâne același.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește trecerea din solid în lichid?', null, 'topire', ['condensare', 'solidificare'], 'Gheața care devine apă se topește.'),
    b('Apa pusă la congelator devine gheață. Este:', null, 'solidificare', ['topire', 'evaporare'], 'Din lichid în solid, prin răcire: solidificare.'),
    b('Cu ce măsurăm temperatura?', null, 'cu termometrul', ['cu rigla', 'cu ceasul'], 'Termometrul arată temperatura, în grade Celsius.'),
    // mediu
    e('Zahărul pus în ceai...', null, 'se dizolvă', ['se topește', 'se evaporă'], 'Zahărul se împrăștie în apă, în bucățele foarte mici. Asta e dizolvare, nu topire.'),
    e('Fierberea are loc...', null, 'în tot lichidul', ['doar la suprafață', 'doar la frigider'], 'La fierbere apar bule de vapori în tot lichidul.'),
    e('Cum s-au format rocile ca bazaltul?', null, 'din lavă solidificată', ['din gheață topită', 'din nori'], 'Lava fierbinte se răcește și devine rocă tare.'),
    // de gândire
    e('Apa îngheață la 0 °C. La câte grade se topește gheața?', 'Apa îngheață la zero grade. La câte grade se topește gheața?', 'la zero grade', ['la zece grade', 'la cincizeci de grade'], 'Un material se topește la aceeași temperatură la care se solidifică.'),
    e('Un cub de gheață de 20 g se topește într-o pungă închisă. Cât cântărește apa?', 'Un cub de gheață de douăzeci de grame se topește într-o pungă închisă. Cât cântărește apa?', 'douăzeci de grame', ['zece grame', 'zero grame'], 'La topire materialul rămâne același și nimic nu iese din pungă.'),
  ];
}
