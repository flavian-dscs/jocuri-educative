// Geografie, clasa a IV-a (varianta Integrală): Principalele produse agricole. Căi de comunicație — toată lecția de la
// școală, spusă concis. Ce știm deja: activitățile economice, treptele de relief. Agricultura: cele două ramuri, ce o
// influențează (relief, climă, sol); cerealele (grâu, porumb, orz, ovăz) în câmpii, „grânarele țării”; irigații și mașini
// agricole; plantele pentru industrie (floarea-soarelui, sfecla de zahăr). Livezi și vii (podgorii) pe dealuri, cartofi în
// depresiuni, legume în lunci, sere și solarii. Creșterea animalelor: bovine, ovine, porcine, păsări, albine, pești; unde și
// de ce; transhumanța. Căile de comunicație: rutiere (drumuri, autostrăzi, drumuri peste munți), feroviare, conducte;
// București, nod de comunicații; navale (fluviale pe Dunăre: Galați, Brăila, Giurgiu, Drobeta-Turnu Severin; maritime:
// Constanța, Mangalia; Canalul Dunăre – Marea Neagră; Delta), aeriene (aeroporturi). Exersăm: alegem transportul.
// Capcane. Varianta De bază: cl4-geografie-agricultura-cai-comunicatie. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-agricultura-cai-comunicatie-integral', baza: 'cl4-geografie-agricultura-cai-comunicatie', titlu: 'Principalele produse agricole. Căi de comunicație', icon: '🌾', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-agricultura-cai-comunicatie'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Agricultura și plantele de câmp', 'Livezi, vii, legume', 'Creșterea animalelor', 'Căile de comunicație pe uscat', 'Pe apă și prin aer', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });
const ing = (lista) => lista.map((o) => (o.l && o.l.length > 12 ? { ...o, cls: 'ingust' } : o));

const MASA = [ob('m1', '🍞', 'pâine', 120, 130, 80), ob('m2', '🥛', 'lapte', 250, 130, 80), ob('m3', '🍎', 'măr', 380, 130, 80), ob('m4', '🍯', 'miere', 510, 130, 80), et('m5', 'De unde vin și pe ce drumuri ajung?', 312, 280, '#fde68a', 22)];
const ACTIV = ing([ob('a1', '🏭', 'industria', 110, 120, 70), ob('a2', '🌾', 'agricultura', 312, 120, 70), ob('a3', '🚚', 'transporturile', 514, 120, 70), et('a4', 'activități economice', 312, 270, '#fef3c7', 22)]);
const TREPTE = [
  et('t1', '⛰️ MUNTE', 110, 60, '#e5e7eb', 20), ALB('t1a', 'pășuni: oi, vaci', 110, 105), ALB('t1b', 'cartofi în depresiuni', 110, 135),
  et('t2', '🏞️ DEALURI', 312, 130, '#fde68a', 20), ALB('t2a', 'livezi: meri, pruni', 312, 175), ALB('t2b', 'vii: struguri', 312, 205),
  et('t3', '🌾 CÂMPII', 514, 200, '#bbf7d0', 20), ALB('t3a', 'grâu, porumb', 514, 245), ALB('t3b', 'floarea-soarelui, sfeclă', 514, 275),
  ALB('t4', 'coborâm spre câmpie ➜', 312, 330, 18),
];
const AGRI = [et('g0', 'AGRICULTURA', 312, 50, '#fde68a', 26), ob('g1', '🌽', 'cultivarea plantelor', 180, 160, 90), ob('g2', '🐄', 'creșterea animalelor', 444, 160, 90), ALB('g3', 'depinde de relief, climă și sol', 312, 290)];
const CEREALE = [
  ob('grau', '🌾', 'grâu → făină, pâine', 160, 80, 62), ob('porumb', '🌽', 'porumb → mălai', 464, 80, 62),
  ob('orz', '🌾', 'orz, ovăz → hrană pentru animale', 312, 190, 50),
  et('loc', 'Câmpia Română și Câmpia de Vest: grânarele țării', 312, 300, '#bbf7d0', 18),
];
const MASINI = [ob('u1', '🚜', 'tractoare: ară, seamănă', 130, 120, 70), ob('u2', '🌾', 'combine: strâng recolta', 312, 120, 70), ob('u3', '💧', 'canale de irigații', 494, 120, 70), et('u4', 'în câmpiile secetoase, ca Bărăganul, câmpurile se udă', 312, 280, '#bfdbfe', 17)];
const TEHNICE = [ob('sf', '🍠', 'sfecla de zahăr', 150, 120, 80), et('zah', '→ zahăr', 150, 230, '#fef3c7', 20), ob('fab', '🏭', 'fabrica', 312, 150, 70), ob('fs', '🌻', 'floarea-soarelui', 474, 120, 80), et('ul', '→ ulei', 474, 230, '#fef3c7', 20), et('pi', 'plante cultivate pentru fabrici', 312, 310, '#fde68a', 19)];
const DEALURI = ing([ob('mar', '🍎', 'livezi: meri, pruni, cireși, peri', 160, 90, 66), ob('vie', '🍇', 'vii: podgorii', 464, 90, 66), et('d1', 'pe dealurile însorite', 312, 190, '#fde68a', 20), et('d2', 'podgorii: Dealu Mare, Cotnari, Murfatlar', 312, 260, '#fffbea', 18)]);
const LEGUME = ing([ob('cart', '🥔', 'cartofi: depresiuni răcoroase', 120, 110, 66), ob('leg', '🍅', 'legume: în lunci', 312, 110, 66), ob('sera', '🏠', 'sere și solarii', 504, 110, 66), et('l1', 'Depresiunea Brașovului: cartofi', 312, 260, '#fffbea', 19)]);
const ANIMALE = ing([
  ob('vaca', '🐄', 'bovine: vaci', 90, 100, 60), ob('oaie', '🐑', 'ovine: oi', 240, 100, 60), ob('porc', '🐖', 'porcine: porci', 390, 100, 60), ob('gaina', '🐔', 'păsări', 530, 100, 60),
  et('v2', 'lapte, carne', 90, 190, '#fef3c7', 15), et('o2', 'lână, brânză', 240, 190, '#fef3c7', 15), et('pc', 'carne', 390, 190, '#fef3c7', 15), et('g3', 'ouă, carne', 530, 190, '#fef3c7', 15),
  ob('albina', '🐝', 'albine: miere', 200, 280, 50), ob('peste', '🐟', 'pești', 430, 280, 50),
]);
const UNDE = [et('w1', '⛰️ munte și deal: oi, vaci, pe pășuni', 312, 70, '#e5e7eb', 19), et('w2', '🌽 câmpii: porci, păsări, lângă porumb', 312, 140, '#bbf7d0', 19), et('w3', '🐟 Delta Dunării, iazuri: pești', 312, 210, '#bfdbfe', 19), et('w4', '🐝 lângă livezi și flori: albine', 312, 280, '#fef3c7', 19)];
const TRANSHUMANTA = [ob('tv', '☀️', 'vara: la munte', 150, 90, 60), ob('ti', '❄️', 'iarna: la câmpie', 474, 90, 60), ob('to', '🐑🐑🐑', '', 312, 200, 50), ALB('tz', '⛰️ ⇄ 🌾', 312, 290, 40)];
const CAI = [ob('rut', '🚗', 'rutiere', 90, 90, 64), ob('fer', '🚆', 'feroviare', 240, 90, 64), ob('nav', '🚢', 'navale', 390, 90, 64), ob('aer', '✈️', 'aeriene', 530, 90, 64)];
const CAI_DEF = [...CAI, et('c1', 'drumurile pe care circulă oameni și mărfuri', 312, 230, '#fde68a', 19), ALB('c2', 'transportul: de călători și de mărfuri', 312, 290)];
const RUT = [...cu(CAI, 'rut', { lumina: true }), et('r1', 'drumuri comunale, județene, naționale', 312, 190, '#fef3c7', 18), et('r2', 'autostrăzi: București – Constanța', 312, 240, '#fef3c7', 18), et('r3', 'peste munți: Transfăgărășanul', 312, 290, '#fef3c7', 18)];
const FER = [...cu(CAI, 'fer', { lumina: true }), et('f1', 'căi ferate, cu șine, și gări', 312, 190, '#fef3c7', 18), et('f2', 'trenul: mulți călători, mărfuri grele', 312, 240, '#fef3c7', 18)];
const NOD = [ob('buc', '🏙️', 'București', 312, 170, 80), ALB('n1', '↖', 230, 100, 34), ALB('n2', '↑', 312, 80, 34), ALB('n3', '↗', 394, 100, 34), ALB('n4', '←', 200, 170, 34), ALB('n5', '→', 424, 170, 34), ALB('n6', '↙', 230, 240, 34), ALB('n7', '↘', 394, 240, 34), et('n8', 'nod de comunicații: aici se întâlnesc multe drumuri', 312, 310, '#fde68a', 17)];
const CONDUCTE = [ob('cd', '🛢️', 'conducte', 200, 140, 90), ob('cg', '🔥', 'gaze naturale', 424, 140, 90), et('c3', 'drumuri ascunse, sub pământ', 312, 280, '#fef3c7', 20)];
const FLUVIAL = [...cu(CAI, 'nav', { lumina: true }), et('n1', 'FLUVIAL: pe Dunăre', 312, 180, '#bfdbfe', 21), et('n2', 'porturi: Galați, Brăila, Giurgiu, Drobeta-Turnu Severin', 312, 235, '#fffbea', 16), et('n3', 'poduri spre Bulgaria: Giurgiu, Calafat', 312, 290, '#fffbea', 17)];
const MARITIM = [...cu(CAI, 'nav', { lumina: true }), et('m1', 'MARITIM: pe Marea Neagră', 312, 180, '#93c5fd', 21), et('m2', 'porturi: Constanța (cel mai mare), Mangalia', 312, 235, '#fffbea', 17), et('m3', 'Canalul Dunăre – Marea Neagră: Cernavodă – Agigea', 312, 290, '#fffbea', 16)];
const AER = [...cu(CAI, 'aer', { lumina: true }), et('a1', 'cel mai mare aeroport: lângă București', 312, 180, '#e9d5ff', 18), et('a2', 'altele: Cluj-Napoca, Timișoara, Iași, Constanța', 312, 235, '#fffbea', 17), et('a3', 'avionul: cel mai rapid, dar scump', 312, 290, '#fffbea', 18)];
const ALEGE = (cine) => [et('ce', cine, 312, 60, '#fde68a', 21), ...CAI.map((o) => ({ ...o, y: 170 })), ALB('cr', 'greu? departe? repede?', 312, 290, 20)];
const CAPCANE = [et('p1', '🧑‍🌾 + 🐑 = agricultură (și ciobanul!)', 312, 70, '#bbf7d0', 19), et('p2', 'FLUVIAL = pe Dunăre · MARITIM = pe mare', 312, 150, '#bfdbfe', 19), et('p3', 'drum de țară, stradă, autostradă: toate rutiere', 312, 230, '#fef3c7', 19), et('p4', 'floarea-soarelui: plantă de câmp, pentru ulei', 312, 300, '#fde68a', 19)];
const DEJUN = ing([
  ob('d1', '🍞', 'pâine: grâu, câmpie', 110, 100, 66), ob('d2', '🥛', 'lapte: vaci, fermă', 312, 100, 66), ob('d3', '🍯', 'miere: albine', 514, 100, 66),
  ob('d4', '🍎', 'măr: livadă, deal', 200, 240, 58), ob('d5', '🚚', 'camionul, pe șosea', 424, 240, 58),
]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi învățăm toată lecția despre produsele agricole ale României și despre drumurile pe care ajung ele până la noi.', s: { obiecte: MASA } },
  { c: 'C', poza: 'gandeste', t: 'Pâinea o cumpărăm de la magazin. Dar înainte de magazin, de unde vine?' },
  { c: 'B', poza: 'bucuros', t: 'De pe câmp, de la fermă, din livadă. Hai să le urmărim drumul!' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'În lecția trecută am vorbit despre industrie. Ea este o activitate economică. Azi învățăm alte două: agricultura și transporturile.', s: { obiecte: ACTIV } },
  { c: 'B', poza: 'arata', t: 'Mai știi treptele de relief: munții, dealurile și podișurile, câmpiile. Pe fiecare treaptă oamenii cultivă alte plante și cresc alte animale.', s: { obiecte: TREPTE } },
  { c: 'B', q: { text: 'Care treaptă de relief este cea mai joasă și mai netedă?', var: ['câmpiile', 'munții', 'dealurile'], corect: 'câmpiile', bine: 'Corect! Pe câmpiile netede, mașinile agricole lucrează ușor.', rau: 'Munții sunt cei mai înalți, dealurile sunt la mijloc. Câmpiile sunt cele mai joase și netede.' }, s: { obiecte: cu(TREPTE, 't3', { lumina: true }) } },

  // Agricultura și plantele de câmp
  { cap: 2, c: 'B', poza: 'arata', t: 'Agricultura este munca oamenilor care cultivă plantele și cresc animale. Ea are două ramuri: cultivarea plantelor și creșterea animalelor. Oamenii care lucrează în agricultură se numesc agricultori sau fermieri.', s: { obiecte: AGRI } },
  { c: 'B', poza: 'arata', t: 'Ce cultivăm într-un loc depinde de relief, de climă și de sol. O plantă care iubește căldura nu crește bine sus, pe munte.' },
  { c: 'B', q: { text: 'Care sunt cele două ramuri ale agriculturii?', var: ['cultivarea plantelor și creșterea animalelor', 'construcția de case și de drumuri', 'fabricarea mașinilor'], corect: 'cultivarea plantelor și creșterea animalelor', bine: 'Corect! Pe câmp și la fermă.', rau: 'Casele, drumurile și mașinile nu țin de agricultură. Ramurile ei sunt cultivarea plantelor și creșterea animalelor.' }, s: { obiecte: AGRI } },
  { c: 'B', poza: 'arata', t: 'Cerealele sunt cele mai cultivate plante din țară. Grâul și porumbul cresc mai ales în Câmpia Română și în Câmpia de Vest, numite grânarele țării. Din grâu facem făină și pâine, din porumb, mălai. Orzul și ovăzul hrănesc mai ales animalele.', s: { obiecte: CEREALE } },
  { c: 'C', poza: 'gandeste', t: 'De ce tocmai în câmpii?' },
  { c: 'B', poza: 'arata', t: 'Pentru că sunt netede, au soluri foarte roditoare și veri calde. Tractoarele ară și seamănă, iar combinele strâng recolta. Unde plouă puțin, ca în Bărăgan, câmpurile se udă prin canale de irigații.', s: { obiecte: MASINI } },
  { c: 'B', poza: 'arata', t: 'Unele plante sunt cultivate ca să fie prelucrate în fabrici. Din semințele de floarea-soarelui se face uleiul, iar din rădăcina sfeclei de zahăr se face zahărul.', s: { obiecte: TEHNICE } },
  { c: 'B', q: { text: 'Din ce plantă se face uleiul din bucătărie?', var: ['floarea-soarelui', 'grâul', 'sfecla de zahăr'], corect: 'floarea-soarelui', bine: 'Bravo! Uleiul se face din semințele ei.', rau: 'Din grâu facem pâine, din sfeclă, zahăr. Uleiul se face din semințele de floarea-soarelui.' }, s: { obiecte: TEHNICE } },
  { c: 'B', q: { text: 'De ce sunt numite câmpiile „grânarele țării”?', var: ['acolo se cultivă cele mai multe cereale', 'acolo sunt cele mai multe păduri', 'acolo sunt cele mai multe mine'], corect: 'acolo se cultivă cele mai multe cereale', bine: 'Corect! Grâul și porumbul cresc mai ales în câmpii.', rau: 'Pădurile și minele sunt mai ales la munte. În câmpii se cultivă cele mai multe cereale.' }, s: { obiecte: CEREALE } },

  // Livezi, vii, legume
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe dealurile însorite sunt livezi cu meri, pruni, cireși și peri. Tot acolo sunt viile. O vie foarte întinsă se numește podgorie. Podgorii cunoscute sunt la Dealu Mare, la Cotnari și la Murfatlar.', s: { obiecte: DEALURI } },
  { c: 'B', poza: 'arata', t: 'Cartofii cresc bine în locurile mai răcoroase, ca Depresiunea Brașovului. Legumele cresc în luncile râurilor, unde e apă pentru udat, și în grădinile din jurul orașelor. În sere și solarii, legumele cresc și primăvara devreme.', s: { obiecte: LEGUME } },
  { c: 'C', poza: 'bucuros', t: 'Bunica are o livadă pe deal, cu pruni și meri. Acum știu de ce a ales dealul!' },
  { c: 'B', q: { text: 'Unde sunt mai ales livezile și viile?', var: ['pe dealuri', 'pe vârfurile munților', 'în Delta Dunării'], corect: 'pe dealuri', bine: 'Bravo! Pe dealurile însorite pomii și vița-de-vie cresc bine.', rau: 'Sus pe munte e prea frig, iar Delta e plină de apă. Livezile și viile sunt pe dealuri.' }, s: { obiecte: DEALURI } },
  { c: 'B', q: { text: 'Cum se numește o vie foarte întinsă?', var: ['podgorie', 'livadă', 'pășune'], corect: 'podgorie', bine: 'Corect! Ca podgoria de la Cotnari.', rau: 'Livada are pomi, pășunea are iarbă pentru animale. Via întinsă se numește podgorie.' }, s: { obiecte: cu(DEALURI, 'vie', { lumina: true }) } },

  // Creșterea animalelor
  { cap: 4, c: 'B', poza: 'arata', t: 'A doua ramură a agriculturii este creșterea animalelor. Vacile se numesc bovine, oile ovine, porcii porcine. Mai creștem păsări, albine și pești. Ele ne dau lapte, carne, ouă, lână, piele și miere.', s: { obiecte: ANIMALE } },
  { c: 'B', poza: 'arata', t: 'Oile și vacile pasc pe pășunile de la munte și de la deal. Porcii și păsările se cresc mai ales în câmpii, aproape de porumb, hrana lor. Peștii se cresc în iazuri și se prind în Delta Dunării, iar albinele stau lângă livezi și flori.', s: { obiecte: UNDE } },
  { c: 'B', poza: 'arata', t: 'Odinioară, ciobanii urcau vara cu turmele la munte, la iarbă proaspătă, și coborau iarna spre câmpie, unde era mai cald. Această mutare a turmelor se numește transhumanță.', s: { obiecte: TRANSHUMANTA } },
  { c: 'B', q: { text: 'De la ce animal obținem lâna?', var: ['de la oaie', 'de la porc', 'de la găină'], corect: 'de la oaie', bine: 'Corect! Din lână se fac haine călduroase și covoare.', rau: 'Lâna este blana tunsă a oilor.' }, s: { obiecte: cu(ANIMALE, 'oaie', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește mutarea turmelor vara la munte și iarna la câmpie?', var: ['transhumanță', 'recoltă', 'irigație'], corect: 'transhumanță', bine: 'Bravo! Turmele se mutau după anotimp.', rau: 'Recolta înseamnă strângerea roadelor, irigația, udarea câmpurilor. Mutarea turmelor se numește transhumanță.' }, s: { obiecte: TRANSHUMANTA } },
  { c: 'B', q: { text: 'De ce se cresc porcii și păsările mai ales în câmpii?', var: ['acolo se cultivă porumbul, hrana lor', 'acolo sunt pășuni alpine', 'acolo e cel mai frig'], corect: 'acolo se cultivă porumbul, hrana lor', bine: 'Corect! Hrana e aproape.', rau: 'Pășunile alpine sunt la munte, iar câmpia nu e locul cel mai rece. Porcii și păsările stau aproape de porumb, hrana lor.' }, s: { obiecte: cu(UNDE, 'w2', { lumina: true }) } },

  // Căile de comunicație pe uscat
  { cap: 5, c: 'B', poza: 'arata', t: 'Produsele trebuie duse departe: de la câmp la fabrică, de la fabrică la magazin. Drumurile pe care circulă oamenii și mărfurile se numesc căi de comunicație. Ele sunt rutiere, feroviare, navale și aeriene.', s: { obiecte: CAI_DEF } },
  { c: 'B', poza: 'arata', t: 'Căile rutiere sunt drumurile: comunale, județene, naționale și autostrăzile, ca cea dintre București și Constanța. Unele drumuri urcă peste munți, ca Transfăgărășanul. Pe ele merg mașini, autobuze și camioane, din poartă în poartă.', s: { obiecte: RUT } },
  { c: 'B', poza: 'arata', t: 'Căile feroviare sunt căile ferate, cu șine, și gările. Trenul duce mulți călători și mărfuri grele, pe distanțe lungi.', s: { obiecte: FER } },
  { c: 'B', poza: 'arata', t: 'Cele mai multe drumuri și căi ferate pleacă din București spre toate colțurile țării. De aceea spunem că Bucureștiul este un nod de comunicații.', s: { obiecte: NOD } },
  { c: 'B', poza: 'arata', t: 'Mai există și drumuri ascunse, sub pământ: conductele. Prin ele curg gazele naturale și petrolul, de la locul unde sunt scoase până la fabrici și case.', s: { obiecte: CONDUCTE } },
  { c: 'B', q: { text: 'Pe ce cale de comunicație circulă trenurile?', var: ['calea feroviară', 'calea aeriană', 'calea navală'], corect: 'calea feroviară', bine: 'Corect! Feroviar vine de la fier: trenurile merg pe șine de fier.', rau: 'Avioanele zboară pe calea aeriană, vapoarele merg pe calea navală. Trenurile merg pe calea feroviară.' }, s: { obiecte: FER } },
  { c: 'B', q: { text: 'Ce transportă conductele?', var: ['gaze naturale și petrol', 'călători', 'grâu și porumb'], corect: 'gaze naturale și petrol', bine: 'Bravo! Sunt drumuri pentru gaze și petrol.', rau: 'Călătorii merg cu trenul sau mașina, grâul cu camionul. Prin conducte curg gazele naturale și petrolul.' }, s: { obiecte: CONDUCTE } },

  // Pe apă și prin aer
  { cap: 6, c: 'B', poza: 'arata', t: 'Pe apă avem căi navale. Pe Dunăre, navigația se numește fluvială. Porturi la Dunăre sunt Galați, Brăila, Giurgiu și Drobeta-Turnu Severin. Peste Dunăre, podurile de la Giurgiu și de la Calafat duc în Bulgaria.', s: { obiecte: FLUVIAL } },
  { c: 'B', poza: 'arata', t: 'Pe Marea Neagră, navigația se numește maritimă. Constanța este cel mai mare port al țării; un alt port este Mangalia. Canalul Dunăre – Marea Neagră, între Cernavodă și Agigea, scurtează drumul vapoarelor spre Constanța.', s: { obiecte: MARITIM } },
  { c: 'C', poza: 'gandeste', t: 'Și în Delta Dunării cum circulă oamenii?' },
  { c: 'B', poza: 'arata', t: 'Mai ales cu barca și cu vaporul, pe brațele Dunării și pe canale. Acolo apa ține loc de drum.' },
  { c: 'B', poza: 'arata', t: 'Avioanele folosesc căile aeriene. Cel mai mare aeroport al țării este lângă București. Altele sunt la Cluj-Napoca, Timișoara, Iași și Constanța. Avionul este cel mai rapid, dar și cel mai scump; vaporul este lent, dar duce ieftin mărfuri foarte grele.', s: { obiecte: AER } },
  { c: 'B', q: { text: 'Portul Constanța este un port:', var: ['maritim', 'fluvial', 'aerian'], corect: 'maritim', bine: 'Corect! Constanța e la Marea Neagră.', rau: 'Fluvial înseamnă pe Dunăre. Constanța stă pe țărmul mării, deci e port maritim.' }, s: { obiecte: MARITIM } },
  { c: 'B', q: { text: 'Ce face Canalul Dunăre – Marea Neagră?', var: ['scurtează drumul vapoarelor spre Constanța', 'aduce apă de băut în munți', 'ține loc de cale ferată'], corect: 'scurtează drumul vapoarelor spre Constanța', bine: 'Bravo! Vapoarele de pe Dunăre ajung mai repede la mare.', rau: 'Canalul e o cale navală: scurtează drumul vapoarelor de la Cernavodă spre Constanța.' }, s: { obiecte: MARITIM } },
  { c: 'B', q: { text: 'Galați și Brăila sunt porturi:', var: ['fluviale, la Dunăre', 'maritime, la mare', 'aeriene'], corect: 'fluviale, la Dunăre', bine: 'Corect! Sunt porturi pe Dunăre.', rau: 'Galați și Brăila sunt pe Dunăre, deci sunt porturi fluviale.' }, s: { obiecte: FLUVIAL } },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum alegem drumul potrivit. Ne gândim la trei lucruri: cât de grea e marfa, cât de departe merge și cât de repede trebuie să ajungă.', s: { obiecte: ALEGE('Ce transport alegem?') } },
  { c: 'C', poza: 'gandeste', t: 'Multe vagoane de grâu din Bărăgan trebuie duse la portul Constanța. E foarte greu și departe: aleg trenul de marfă, apoi vaporul, spre alte țări!', s: { obiecte: cu(ALEGE('🌾 grâu: Bărăgan → Constanța'), ['fer', 'nav'], { lumina: true }) } },
  { c: 'B', q: { text: 'Căpșunile proaspete trebuie duse azi la piața din orașul vecin. Ce alegem?', var: ['camionul, pe șosea', 'vaporul, pe mare', 'avionul'], corect: 'camionul, pe șosea', bine: 'Corect! Pentru drumuri scurte, din poartă în poartă, camionul e potrivit.', rau: 'Orașul vecin e aproape și acolo nu ajunge vaporul. Avionul e prea mult. Alegem camionul, pe șosea.' }, s: { obiecte: ALEGE('🍓 căpșuni → orașul vecin') } },
  { c: 'B', q: { text: 'O familie vrea să ajungă repede într-o țară foarte îndepărtată. Ce cale alege?', var: ['aeriană', 'feroviară', 'navală fluvială'], corect: 'aeriană', bine: 'Bravo! Avionul e cel mai rapid pe distanțe mari.', rau: 'Trenul și vaporul ar merge zile întregi. Pentru drum lung și rapid alegem avionul.' }, s: { obiecte: ALEGE('👨‍👩‍👧 departe și repede') } },
  { c: 'B', poza: 'arata', t: 'Acum capcanele. Agricultura nu înseamnă doar plante: și ciobanul, și apicultorul lucrează în agricultură. Fluvial înseamnă pe Dunăre, maritim, pe mare. Drumul de țară și strada sunt și ele căi rutiere, nu doar autostrada. Iar floarea-soarelui nu e o floare de grădină, ci o plantă de câmp, pentru ulei.', s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Ulița pietruită dintr-un sat este o cale de comunicație:', var: ['rutieră', 'feroviară', 'navală'], corect: 'rutieră', bine: 'Bravo! Orice drum pe care merg oameni, căruțe sau mașini e cale rutieră.', rau: 'Pe uliță nu merg trenuri și nici vapoare. Este un drum, deci o cale rutieră.' }, s: { obiecte: cu(CAPCANE, 'p3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și acum micul tău dejun: pâinea vine din grâul de la câmpie, laptele de la vacile unei ferme, mierea de la albine, mărul dintr-o livadă de pe deal. Toate au ajuns la magazin pe căile de comunicație.', s: { obiecte: DEJUN } },
  { c: 'B', q: { text: 'Untul de pe pâine vine din:', var: ['creșterea animalelor', 'cultivarea plantelor', 'industria extractivă'], corect: 'creșterea animalelor', bine: 'Corect! Untul se face din laptele vacilor.', rau: 'Untul se face din lapte, iar laptele îl dau vacile: vine din creșterea animalelor.' }, s: { obiecte: DEJUN } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre agricultură și căile de comunicație.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Agricultura: cultivarea plantelor și creșterea animalelor.', 'Câmpii, grânarele țării: grâu, porumb, floarea-soarelui, sfeclă de zahăr.', 'Dealuri: livezi și vii (podgorii). Depresiuni: cartofi. Lunci: legume.', 'Munte și deal: oi și vaci pe pășuni. Câmpii: porci și păsări.', 'Căi de comunicație: rutiere, feroviare, navale, aeriene, conducte.', 'Fluvial: pe Dunăre (Galați, Brăila). Maritim: pe mare (Constanța).', 'București: nod de comunicații și cel mai mare aeroport.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['agricultură: cultivarea plantelor și creșterea animalelor', 'podgorie: vie foarte întinsă', 'irigație: udarea câmpurilor prin canale', 'transhumanță: mutarea turmelor după anotimp', 'feroviar: pe calea ferată', 'fluvial / maritim: pe un fluviu / pe mare'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Agricultura are două ramuri: cultivarea plantelor și creșterea animalelor. Ce se cultivă depinde de relief, climă și sol.',
    'În câmpii (Câmpia Română, Câmpia de Vest), „grânarele țării”: grâu, porumb, orz, ovăz, floarea-soarelui (ulei), sfeclă de zahăr (zahăr).',
    'Pe dealuri: livezi (meri, pruni, cireși, peri) și vii (podgorii: Dealu Mare, Cotnari, Murfatlar). În depresiuni: cartofi. În lunci, sere și solarii: legume.',
    'Oile și vacile pasc la munte și la deal; porcii și păsările se cresc mai ales în câmpii; pești în iazuri și în Delta Dunării. Transhumanța: turmele vara la munte, iarna la câmpie.',
    'Căile de comunicație: rutiere (drumuri, autostrăzi), feroviare (căi ferate), navale, aeriene; gazele și petrolul merg prin conducte. București este nod de comunicații.',
    'Navigație fluvială pe Dunăre (porturile Galați, Brăila, Giurgiu, Drobeta-Turnu Severin); maritimă pe Marea Neagră (Constanța, cel mai mare port; Mangalia). Canalul Dunăre – Marea Neagră scurtează drumul.',
  ],
  cuvinte: [
    { cuvant: 'agricultură', sens: 'cultivarea plantelor și creșterea animalelor' },
    { cuvant: 'podgorie', sens: 'vie foarte întinsă' },
    { cuvant: 'irigație', sens: 'udarea câmpurilor cu apă adusă prin canale' },
    { cuvant: 'transhumanță', sens: 'mutarea turmelor vara la munte și iarna la câmpie' },
    { cuvant: 'cale feroviară', sens: 'cale ferată, pe care merg trenurile' },
    { cuvant: 'fluvial / maritim', sens: 'pe un fluviu / pe mare' },
  ],
  intrebari: [
    { q: 'Ce se cultivă mai ales în câmpii și ce pe dealuri?', r: 'În câmpii: cereale (grâu, porumb), floarea-soarelui, sfeclă de zahăr. Pe dealuri: livezi și vii.' },
    { q: 'Care sunt cele patru feluri de căi de comunicație?', r: 'Rutiere, feroviare, navale și aeriene.' },
    { q: 'Care este cel mai mare port al României și ce fel de port este?', r: 'Constanța, un port maritim, la Marea Neagră.' },
  ],
};

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Câmpii: cereale. Dealuri: livezi și vii. Munte: pășuni. Căi: rutiere, feroviare, navale, aeriene.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Din ce plantă se face pâinea?', 'grâu', ['floarea-soarelui', 'sfeclă de zahăr'], 'Din grâu se face făina, iar din făină, pâinea.'),
    e('Din sfecla de zahăr se obține:', 'zahărul', ['uleiul', 'mălaiul'], 'Numele plantei te ajută: sfecla de zahăr.'),
    e('Avioanele circulă pe calea:', 'aeriană', ['rutieră', 'feroviară'], 'Avioanele pleacă de pe aeroporturi, pe calea aeriană.'),
    e('Ce produs ne dau albinele?', 'mierea', ['lâna', 'laptele'], 'Albinele adună nectar din flori și fac miere.'),
    // mediu
    e('Unde se cultivă mai ales grâul și porumbul?', 'în câmpii', ['pe vârful munților', 'în Delta Dunării'], 'Cerealele cresc pe pământul neted și roditor al câmpiilor.'),
    e('Livezile și viile se află mai ales:', 'pe dealuri', ['pe pășunile alpine', 'în mare'], 'Pe dealurile însorite cresc bine pomii și vița-de-vie.'),
    e('Unde cresc bine cartofii?', 'în depresiuni răcoroase, ca a Brașovului', ['în Delta Dunării', 'pe plaja mării'], 'Cartoful iubește locurile mai răcoroase.'),
    e('Dunărea este o cale de comunicație:', 'navală', ['feroviară', 'aeriană'], 'Pe apă circulă vapoarele: este o cale navală.'),
    e('Cum se numesc vacile, ca grup de animale?', 'bovine', ['ovine', 'porcine'], 'Vacile sunt bovine, oile ovine, porcii porcine.'),
    e('Ce oraș este numit nod de comunicații?', 'București', ['Sinaia', 'Tulcea'], 'Din București pleacă drumuri și căi ferate spre toată țara.'),
    // de gândire
    e('Cum se udă câmpurile în Bărăgan, unde plouă puțin?', 'prin canale de irigații', ['cu zăpadă adusă de la munte', 'nu se udă deloc'], 'Irigația înseamnă udarea câmpurilor cu apă adusă prin canale.'),
    e('Portul Galați, pe Dunăre, este un port:', 'fluvial', ['maritim', 'aerian'], 'Fluvial înseamnă pe un fluviu, ca Dunărea.'),
    e('Ce transport e potrivit pentru multe tone de cărbune, pe drum lung?', 'trenul de marfă', ['bicicleta', 'avionul de pasageri'], 'Trenul duce mărfuri grele pe distanțe lungi.'),
    e('Ciobanul care își paște oile lucrează în:', 'agricultură', ['industrie', 'transporturi'], 'Creșterea animalelor este o ramură a agriculturii.'),
  ];
}
