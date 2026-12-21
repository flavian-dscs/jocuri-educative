// Geografie, clasa a IV-a (varianta Completă): Principalele produse agricole și căile de comunicație, pe larg. Agricultura:
// cultivarea plantelor (cereale: grâu, porumb, orz, ovăz; plante pentru industrie: floarea-soarelui, sfecla de zahăr;
// cartoful, legumele; pomi fructiferi și viță-de-vie) și creșterea animalelor (bovine, ovine, porcine, păsări, albine);
// unde se găsesc (câmpii – „grânarele țării”, dealuri, munte), transhumanța. Căile de comunicație: rutiere, feroviare,
// navale (fluviale – Dunărea, porturile Galați și Brăila; maritime – Constanța; Canalul Dunăre–Marea Neagră), aeriene,
// conductele. Exersăm: alegem transportul potrivit. Capcane: agricultura nu înseamnă doar plante, fluvial ≠ maritim, rutier
// nu înseamnă doar autostradă. Aplicăm: drumul micului dejun. Varianta De bază: cl4-geografie-agricultura-cai-comunicatie.
// Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-agricultura-cai-comunicatie-complet', baza: 'cl4-geografie-agricultura-cai-comunicatie', titlu: 'Principalele produse agricole. Căi de comunicație', icon: '🌾', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-agricultura-cai-comunicatie'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });

// Pornim
const MASA = [ob('m1', '🍞', 'pâine', 120, 140, 80), ob('m2', '🥛', 'lapte', 250, 140, 80), ob('m3', '🧈', 'unt', 380, 140, 80), ob('m4', '🍯', 'miere', 510, 140, 80), et('m5', 'De unde vin?', 312, 270, '#fde68a', 26)];
const AGRI = [et('a0', 'AGRICULTURA', 312, 50, '#fde68a', 26), ob('a1', '🌽', 'cultivarea plantelor', 180, 170, 90), ob('a2', '🐄', 'creșterea animalelor', 444, 170, 90), ALB('a3', 'fermieri, agricultori, crescători de animale', 312, 290)];

// Descoperim: treptele de relief și ce se cultivă pe fiecare
const TREPTE = [
  et('t1', '⛰️ MUNTE', 110, 60, '#e5e7eb', 20), ALB('t1a', 'pășuni: oi, vaci', 110, 105), ALB('t1b', 'cartofi în depresiuni', 110, 135),
  et('t2', '🏞️ DEALURI', 312, 130, '#fde68a', 20), ALB('t2a', 'livezi: meri, pruni', 312, 175), ALB('t2b', 'vii: struguri', 312, 205),
  et('t3', '🌾 CÂMPII', 514, 200, '#bbf7d0', 20), ALB('t3a', 'grâu, porumb', 514, 245), ALB('t3b', 'floarea-soarelui, sfeclă', 514, 275),
  ALB('t4', '━━━━━━━━━━━━━━ coborâm spre câmpie ➜', 312, 330, 18),
];
const CEREALE = [
  ob('grau', '🌾', 'grâu → făină, pâine', 160, 90, 66), ob('porumb', '🌽', 'porumb → mălai', 464, 90, 66),
  ob('orz', '🌾', 'orz, ovăz → hrană pentru animale', 160, 230, 56), ob('floarea', '🌻', 'floarea-soarelui → ulei', 464, 230, 66),
];
const INDUSTRIE = [ob('sf', '🍠', 'sfecla de zahăr', 160, 130, 80), et('zah', '→ zahăr', 160, 250, '#fef3c7', 20), ob('fab', '🏭', 'fabrica', 312, 160, 70), ob('ul', '🌻', 'semințe', 464, 130, 80), et('ul2', '→ ulei', 464, 250, '#fef3c7', 20)];
const ANIMALE = [
  ob('vaca', '🐄', 'bovine: vaci', 90, 110, 64), ob('oaie', '🐑', 'ovine: oi', 240, 110, 64), ob('porc', '🐖', 'porcine: porci', 390, 110, 64), ob('gaina', '🐔', 'păsări', 530, 110, 64),
  ob('albina', '🐝', 'albine: miere', 200, 260, 54), ob('peste', '🐟', 'pești în iazuri', 430, 260, 54),
];
const TRANSHUMANTA = [ob('tv', '☀️', 'vara: la munte', 150, 90, 60), ob('ti', '❄️', 'iarna: la câmpie', 474, 90, 60), ob('to', '🐑🐑🐑', '', 312, 200, 50), ALB('tz', '⛰️ ⇄ 🌾', 312, 280, 40)];
const CAI = [
  ob('rut', '🚗', 'rutiere', 90, 90, 64), ob('fer', '🚆', 'feroviare', 240, 90, 64), ob('nav', '🚢', 'navale', 390, 90, 64), ob('aer', '✈️', 'aeriene', 530, 90, 64),
];
const RUT = [...CAI, et('r1', 'șosele, drumuri județene, autostrăzi', 312, 200, '#fef3c7', 18), et('r2', 'gări și căi ferate', 312, 250, '#fef3c7', 18)];
const NAV = [...cu(CAI, 'nav', { lumina: true }),
  et('n1', 'fluvială: pe Dunăre (porturile Galați, Brăila)', 312, 180, '#bfdbfe', 17), et('n2', 'maritimă: pe Marea Neagră (portul Constanța)', 312, 225, '#bfdbfe', 17),
  et('n3', 'Canalul Dunăre – Marea Neagră: drum mai scurt', 312, 270, '#bfdbfe', 17), et('n4', '✈️ aeroporturi: cel mai mare, lângă București', 312, 320, '#e9d5ff', 17)];

// Exersăm: ce transport alegem
const ALEGE = (cine) => [et('ce', cine, 312, 60, '#fde68a', 21), ...CAI];

// Aplicăm: micul dejun
const DEJUN = [
  ob('d1', '🍞', 'pâine: grâu, câmpie', 110, 110, 70), ob('d2', '🥛', 'lapte: vacă, fermă', 312, 110, 70), ob('d3', '🍯', 'miere: albine', 514, 110, 70),
  ob('d4', '🍎', 'măr: livadă, deal', 200, 250, 60), ob('d5', '🚚', 'drumul spre magazin', 424, 250, 60),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi pornim într-o călătorie: urmărim pâinea, laptele și mierea de pe masă, de la câmpul unde au crescut până la noi acasă.', s: { obiecte: MASA } },
  { c: 'C', poza: 'gandeste', t: 'Eu știu doar că le cumpărăm de la magazin. Cine le face, de fapt?' },
  { c: 'B', poza: 'arata', t: 'Le produc oamenii care lucrează în agricultură. Agricultura are două ramuri: cultivarea plantelor și creșterea animalelor. Oamenii care lucrează pământul se numesc agricultori sau fermieri.', s: { obiecte: AGRI } },
  { c: 'B', q: { text: 'Ce înseamnă agricultura?', var: ['cultivarea plantelor și creșterea animalelor', 'doar cultivarea florilor', 'fabricarea mașinilor'], corect: 'cultivarea plantelor și creșterea animalelor', bine: 'Corect! Agricultura are două ramuri: cultivarea plantelor și creșterea animalelor.', rau: 'Mașinile se fac în fabrici. Agricultura înseamnă cultivarea plantelor și creșterea animalelor.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu peste tot cresc aceleași plante. Ele depind de relief, de climă și de sol. Uită-te la tablă: de la munte, prin dealuri, coborâm spre câmpie. Fiecare treaptă are culturile ei.', s: { obiecte: TREPTE } },
  { c: 'B', poza: 'arata', t: 'Cerealele sunt cele mai cultivate plante din țara noastră. Grâul și porumbul cresc mai ales în câmpii, pe soluri foarte roditoare. De aceea, câmpiile sunt numite grânarele țării. Mai cultivăm orz și ovăz, folosite mai ales ca hrană pentru animale.', s: { obiecte: CEREALE } },
  { c: 'B', q: { text: 'Care sunt cele mai cultivate cereale din România?', var: ['grâul și porumbul', 'orezul și ovăzul', 'merele și prunele'], corect: 'grâul și porumbul', bine: 'Bravo! Grâul și porumbul ocupă cele mai mari suprafețe din câmpii.', rau: 'Merele și prunele sunt fructe, nu cereale. Cele mai cultivate cereale sunt grâul și porumbul.' }, s: { obiecte: cu(CEREALE, ['grau', 'porumb'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Unele plante sunt cultivate ca să fie prelucrate în fabrici. Din semințele de floarea-soarelui se face uleiul, iar din rădăcina sfeclei de zahăr se face zahărul.', s: { obiecte: INDUSTRIE } },
  { c: 'B', poza: 'arata', t: 'Pe dealurile însorite sunt livezi de meri, pruni, cireși și peri, dar și podgorii, adică vii întinse, cu struguri. Cartofii cresc bine în zonele mai răcoroase, cum sunt depresiunile dintre munți. Legumele le găsim în grădinile din luncile râurilor și din jurul orașelor.', s: { obiecte: cu(TREPTE, ['t2', 't2a', 't2b'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Creșterea animalelor e la fel de importantă. Crescătorii au vaci, oi, porci și păsări. Apicultorii îngrijesc albinele, iar în iazuri și bălți se cresc pești. De la animale avem lapte, carne, ouă, lână, piele și miere.', s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'Pe pășunile de la munte și de la deal pasc oile și vacile. Odinioară, ciobanii urcau vara cu turmele la munte și coborau iarna spre câmpie, unde era mai cald. Această mutare a turmelor se numește transhumanță.', s: { obiecte: TRANSHUMANTA } },
  { c: 'B', q: { text: 'Cum se numește mutarea turmelor de oi vara la munte și iarna la câmpie?', var: ['transhumanță', 'recoltă', 'irigație'], corect: 'transhumanță', bine: 'Corect! Ciobanii mutau turmele după anotimp: aceasta este transhumanța.', rau: 'Recolta înseamnă strângerea roadelor, iar irigația, udarea câmpurilor. Mutarea turmelor se numește transhumanță.' } },
  { c: 'B', poza: 'arata', t: 'Produsele trebuie duse departe: din câmpie în orașe, din porturi în alte țări. Pentru asta folosim căile de comunicație. Ele sunt de patru feluri: rutiere, feroviare, navale și aeriene.', s: { obiecte: CAI } },
  { c: 'B', poza: 'arata', t: 'Căile rutiere sunt drumurile: de la ulița satului la șosele și autostrăzi. Pe ele merg mașini, autobuze și camioane. Căile feroviare sunt căile ferate, cu șine, pe care trenurile duc mulți oameni și mărfuri grele.', s: { obiecte: cu(RUT, ['rut', 'fer'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Căile navale sunt pe apă. Pe Dunăre avem navigație fluvială, cu porturile Galați și Brăila. Pe Marea Neagră avem navigație maritimă, cu portul Constanța, cel mai mare al țării. Canalul Dunăre – Marea Neagră scurtează drumul vapoarelor spre Constanța. Iar avioanele folosesc căile aeriene.', s: { obiecte: NAV } },
  { c: 'B', poza: 'arata', t: 'Mai există și un drum ascuns, sub pământ: conductele. Prin ele curg gazele naturale și petrolul, de la locul unde sunt scoase până la fabrici și case.', s: { obiecte: [ob('cd', '🛢️', 'conducte: gaze, petrol', 312, 160, 90)] } },
  { c: 'B', q: { text: 'Pe ce cale de comunicație se află portul Galați, pe Dunăre?', var: ['navală fluvială', 'navală maritimă', 'aeriană'], corect: 'navală fluvială', bine: 'Bravo! Dunărea este un fluviu, deci drumul pe ea este o cale navală fluvială.', rau: 'Maritim înseamnă pe mare. Dunărea este un fluviu, deci Galațiul este un port fluvial.' }, s: { obiecte: NAV } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum alegem împreună drumul potrivit. Ne gândim la trei lucruri: cât de grea e marfa, cât de departe trebuie dusă și cât de repede trebuie să ajungă.', s: { obiecte: ALEGE('greu? departe? repede?') } },
  { c: 'C', poza: 'gandeste', t: 'Primul exemplu: multe tone de grâu din Bărăgan trebuie duse la portul Constanța. E foarte greu și destul de departe. Aș alege trenul de marfă!', s: { obiecte: cu(ALEGE('🌾 multe tone de grâu → Constanța'), 'fer', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Trenul duce încărcături mari pe distanțe lungi. Iar de la Constanța, grâul pleacă mai departe cu vaporul, spre alte țări.', s: { obiecte: cu(ALEGE('🌾 grâu: tren, apoi vapor'), ['fer', 'nav'], { lumina: true }) } },
  { c: 'B', q: { text: 'Căpșunile proaspete trebuie duse azi la piața din orașul vecin. Ce alegem?', var: ['camionul, pe șosea', 'vaporul, pe mare', 'avionul'], corect: 'camionul, pe șosea', bine: 'Corect! Pentru drumuri scurte, de la fermă până la piață, camionul pe șosea este cel mai potrivit.', rau: 'Orașul vecin e aproape, iar acolo nu ajunge vaporul. Avionul e prea mult pentru un drum scurt. Camionul pe șosea e alegerea bună.' }, s: { obiecte: ALEGE('🍓 căpșuni → orașul vecin, azi') } },
  { c: 'B', q: { text: 'O familie vrea să ajungă repede într-o țară foarte îndepărtată. Ce cale alege?', var: ['aeriană', 'feroviară', 'navală fluvială'], corect: 'aeriană', bine: 'Bravo! Avionul este cel mai rapid pentru distanțe foarte mari.', rau: 'Trenul și vaporul pe râu ar merge zile întregi. Pentru drum lung și rapid alegem avionul, pe calea aeriană.' }, s: { obiecte: ALEGE('👨‍👩‍👧 departe și repede') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: agricultura nu înseamnă doar plante. Un cioban care își paște oile și un apicultor care are grijă de albine lucrează și ei în agricultură, în creșterea animalelor.', s: { obiecte: [ob('c1', '🧑‍🌾', 'cultivă plante', 200, 150, 90), ob('c2', '🐑', 'crește animale', 424, 150, 90), et('c3', 'amândoi: AGRICULTURĂ', 312, 290, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: navigația fluvială și cea maritimă. Fluvială înseamnă pe un fluviu sau pe un râu mare, ca Dunărea. Maritimă înseamnă pe mare. Constanța e port maritim, Galați și Brăila sunt porturi fluviale.', s: { obiecte: [et('f1', 'FLUVIAL: pe Dunăre', 170, 120, '#bfdbfe', 21), et('f2', 'MARITIM: pe mare', 454, 120, '#93c5fd', 21), ALB('f3', 'Galați, Brăila', 170, 180), ALB('f4', 'Constanța', 454, 180)] } },
  { c: 'B', q: { text: 'Portul Constanța este un port:', var: ['maritim', 'fluvial', 'aerian'], corect: 'maritim', bine: 'Corect! Constanța este la Marea Neagră, deci e un port maritim.', rau: 'Constanța stă pe țărmul Mării Negre. Un port la mare este un port maritim.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: calea rutieră nu înseamnă doar autostrada. Și drumul de țară, și strada din oraș sunt căi rutiere. Iar floarea-soarelui nu este o floare de grădină: se cultivă pe câmpuri uriașe, pentru semințele din care se face ulei.', s: { obiecte: [ob('r1', '🛣️', 'autostradă', 150, 150, 70), ob('r2', '🛤️', 'drum de țară', 312, 150, 70), ob('r3', '🏙️', 'stradă', 474, 150, 70), et('r4', 'toate sunt căi rutiere', 312, 270, '#fef3c7', 22)] } },
  { c: 'B', q: { text: 'Ulița pietruită dintr-un sat este o cale de comunicație:', var: ['rutieră', 'feroviară', 'navală'], corect: 'rutieră', bine: 'Bravo! Orice drum pe care merg oameni, căruțe sau mașini este o cale rutieră.', rau: 'Pe ulița satului nu merg trenuri și nici vapoare. Este un drum, deci o cale rutieră.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm totul la micul tău dejun. Pâinea vine din grâul cultivat în câmpie. Laptele vine de la vacile unei ferme. Mierea vine de la albine, iar mărul, dintr-o livadă de pe deal.', s: { obiecte: DEJUN } },
  { c: 'C', poza: 'gandeste', t: 'Și toate au ajuns la magazin cu camionul, pe șosea. Poate grâul a mers întâi cu trenul până la moară!', s: { obiecte: cu(DEJUN, 'd5', { lumina: true }) } },
  { c: 'B', q: { text: 'Untul de pe pâine vine de la:', var: ['creșterea animalelor', 'cultivarea plantelor', 'o mină'], corect: 'creșterea animalelor', bine: 'Corect! Untul se face din smântâna laptelui de vacă, deci vine din creșterea animalelor.', rau: 'Untul se face din lapte, iar laptele îl dau vacile. Vine deci din creșterea animalelor.' } },
  { c: 'B', poza: 'arata', t: 'Acum gândește-te la locul tău. Ce se cultivă pe câmpurile din jurul localității tale? Ce animale cresc oamenii acolo? Ce drumuri trec pe lângă tine: o șosea, o cale ferată, poate un râu mare?', s: { obiecte: [ob('loc', '🏡', 'localitatea mea', 312, 120, 90), et('l1', 'ce se cultivă?', 150, 260, '#bbf7d0', 18), et('l2', 'ce animale?', 312, 260, '#fef3c7', 18), et('l3', 'ce drumuri?', 474, 260, '#bfdbfe', 18)] } },
  { c: 'C', poza: 'bucuros', t: 'Lângă noi trece o cale ferată și se cultivă porumb! Data viitoare, la cumpărături, citesc pe etichetă de unde vin produsele.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat.', s: { obiecte: [], card: { titlu: '⭐ Agricultura și căile de comunicație', randuri: ['Agricultura: cultivarea plantelor și creșterea animalelor.', 'Câmpii: grâu, porumb, floarea-soarelui, sfeclă de zahăr.', 'Dealuri: livezi și vii. Munte: pășuni cu oi și vaci.', 'Căi: rutiere, feroviare, navale și aeriene.', 'Constanța: port maritim. Galați, Brăila: porturi la Dunăre.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Câmpii: cereale. Dealuri: livezi și vii. Munte: pășuni. Căi: rutiere, feroviare, navale, aeriene.') => ({ q, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Din porumb se face:', 'mălai', ['zahăr', 'lână'], 'Porumbul măcinat dă mălaiul.'),
    b('Trenurile circulă pe calea:', 'feroviară', ['aeriană', 'navală'], 'Feroviar vine de la fier: șinele de fier ale căii ferate.'),
    b('Ce ne dau oile?', 'lână și lapte', ['miere', 'ulei'], 'Oile sunt tunse pentru lână, iar din laptele lor se face brânză.'),
    // mediu
    e('Câmpiile sunt numite „grânarele țării” pentru că:', 'acolo se cultivă mult grâu și porumb', ['acolo sunt multe mine', 'acolo sunt munți înalți'], 'Pe pământul neted și roditor al câmpiilor cresc cele mai multe cereale.'),
    e('Unde găsim mai ales podgorii, adică vii întinse?', 'pe dealurile însorite', ['pe vârfurile munților', 'în mare'], 'Vița-de-vie iubește soarele și pantele dealurilor.'),
    e('Galați și Brăila sunt porturi:', 'fluviale, la Dunăre', ['maritime, la mare', 'aeriene'], 'Ele se află pe malul Dunării, care este un fluviu.'),
    // de gândire
    e('Ce cale alegi pentru multe tone de cărbune duse pe sute de kilometri?', 'calea ferată', ['calea aeriană', 'o bicicletă pe șosea'], 'Trenul de marfă duce încărcături foarte grele pe distanțe lungi.'),
    e('Prin ce sunt transportate gazele naturale?', 'prin conducte', ['cu avionul', 'cu căruța'], 'Gazele curg prin țevi mari, numite conducte.'),
    e('Un cioban care își crește oile lucrează în:', 'agricultură', ['transporturi', 'comerț'], 'Creșterea animalelor este una dintre cele două ramuri ale agriculturii.'),
  ];
}
