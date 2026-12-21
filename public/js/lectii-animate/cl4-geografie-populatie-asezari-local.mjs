// Geografie, clasa a IV-a: Orizontul local – populație, așezări, activități ale oamenilor. Locuitorii și numărul lor
// (aflat la primărie; crește și scade); așezările: satul (rural) și orașul (urban), comuna; activitățile oamenilor:
// agricultura (cultivarea plantelor, creșterea animalelor), industria, comerțul, transportul, serviciile, turismul.
// Valea Florilor este inventată; copilul e invitat să se gândească la localitatea lui. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-populatie-asezari-local', titlu: 'Orizontul local: populație, așezări, activități', icon: '🏘️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-populatie-asezari-local'] };
export const CAPITOLE = ['Pornim', 'Locuitorii', 'Satul și orașul', 'Activitățile oamenilor', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const LOCUITORI = [ob('o1', '👶', 'copii', 110, 140, 70), ob('o2', '🧑‍🔧', 'adulți', 312, 140, 70), ob('o3', '👵', 'vârstnici', 514, 140, 70), et('o4', 'toți = populația localității', 312, 280, '#fde68a', 22)];
const SAT_ORAS = [
  et('s0', 'SATUL (rural)', 160, 40, '#bbf7d0', 22), ob('s1', '🏡', 'case cu curți', 90, 130, 56), ob('s2', '🐄', 'animale', 230, 130, 56), ob('s3', '🌽', 'grădini, câmpuri', 160, 250, 56),
  et('o0', 'ORAȘUL (urban)', 464, 40, '#bfdbfe', 22), ob('o1', '🏢', 'blocuri', 394, 130, 56), ob('o2', '🏭', 'fabrici', 534, 130, 56), ob('o3', '🏥', 'spitale, licee', 464, 250, 56),
];
const ACTIV = [
  ob('a1', '🚜', 'agricultura', 90, 100, 60), ob('a2', '🏭', 'industria', 240, 100, 60), ob('a3', '🛒', 'comerțul', 390, 100, 60), ob('a4', '🚌', 'transportul', 540, 100, 60),
  ob('a5', '🏫', 'învățământul', 160, 250, 60), ob('a6', '🏥', 'sănătatea', 312, 250, 60), ob('a7', '🏨', 'turismul', 464, 250, 60),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Data trecută am cercetat natura din jurul localității. Azi cercetăm oamenii: cine locuiește acolo, în ce fel de așezare și cu ce se ocupă.', s: { obiecte: [ob('g', '🏘️', '', 312, 160, 130)] } },
  { c: 'C', poza: 'gandeste', t: 'În blocul meu sunt multe familii. Toți suntem locuitorii orașului?' },

  // Locuitorii
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Toți oamenii care locuiesc într-o localitate, copii, adulți și vârstnici, formează populația ei. Câți locuitori are localitatea afli de la primărie.', s: { obiecte: LOCUITORI } },
  { c: 'B', poza: 'arata', t: 'Numărul locuitorilor se schimbă. Crește când se nasc copii sau când vin oameni noi să locuiască acolo. Scade când mulți oameni se mută în altă parte.' },
  { c: 'B', q: { text: 'De unde afli câți locuitori are localitatea ta?', var: ['de la primărie', 'de la magazin', 'de la gară'], corect: 'de la primărie', bine: 'Corect! Primăria ține evidența locuitorilor.', rau: 'Magazinul și gara nu țin evidența locuitorilor. Informația o găsești la primărie.' } },

  // Satul și orașul
  { cap: 2, c: 'B', poza: 'arata', t: 'Locurile în care trăiesc oamenii se numesc așezări omenești. Sunt de două feluri: satele, numite așezări rurale, și orașele, numite așezări urbane.', s: { obiecte: SAT_ORAS } },
  { c: 'B', poza: 'arata', t: 'La sat sunt case cu curți și grădini, iar mulți oameni lucrează pământul și cresc animale. La oraș sunt blocuri, multe străzi, fabrici, magazine mari, spitale și licee.', s: { obiecte: cu(SAT_ORAS, ['s1', 's2', 's3', 'o1', 'o2', 'o3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai multe sate vecine formează o comună, care are o singură primărie. Valea Florilor, localitatea noastră inventată, este satul în care se află primăria comunei.' },
  { c: 'B', q: { text: 'Cum se numește o așezare cu blocuri, fabrici și spitale?', var: ['oraș', 'sat', 'comună'], corect: 'oraș', bine: 'Bravo! Orașul este o așezare urbană.', rau: 'Satul are mai ales case cu curți, iar comuna e un grup de sate. Blocurile, fabricile și spitalele sunt la oraș.' } },

  // Activitățile oamenilor
  { cap: 3, c: 'B', poza: 'arata', t: 'Oamenii fac multe activități. În agricultură cultivă plante și cresc animale. În industrie lucrează în fabrici. În comerț vând și cumpără. Mai sunt transportul, învățământul, sănătatea și turismul.', s: { obiecte: ACTIV } },
  { c: 'B', q: { text: 'Bunicul cultivă porumb și crește vaci. În ce activitate lucrează?', var: ['agricultura', 'comerțul', 'transportul'], corect: 'agricultura', bine: 'Corect! Cultivarea plantelor și creșterea animalelor înseamnă agricultură.', rau: 'Comerțul înseamnă să vinzi, iar transportul, să duci oameni sau mărfuri. Bunicul lucrează în agricultură.' }, s: { obiecte: cu(ACTIV, 'a1', { lumina: true }) } },
  { c: 'B', q: { text: 'Mama lucrează la o fabrică de mobilă. În ce activitate lucrează?', var: ['industria', 'agricultura', 'turismul'], corect: 'industria', bine: 'Bravo! Fabricile fac parte din industrie.', rau: 'În fabrici se lucrează în industrie. Agricultura e la câmp, iar turismul, cu oaspeții.' }, s: { obiecte: ACTIV } },
  { c: 'C', poza: 'bucuros', t: 'Tata e șofer de autobuz, deci lucrează în transport. Iar doamna învățătoare lucrează în învățământ!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Gândește-te la localitatea ta și ține minte!', s: { obiecte: [], card: { titlu: '⭐ Oamenii orizontului local', randuri: ['Toți locuitorii formează populația localității.', 'Așezările: satele (rurale) și orașele (urbane).', 'Mai multe sate formează o comună.', 'Activități: agricultură, industrie, comerț, transport, servicii, turism.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Satul e o așezare rurală, orașul una urbană. Agricultura: plante și animale.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Toți locuitorii unei localități formează:', null, 'populația', ['vegetația', 'relieful']),
    e('Satul este o așezare:', null, 'rurală', ['urbană', 'industrială']),
    e('Mai multe sate vecine, cu o singură primărie, formează:', null, 'o comună', ['un oraș', 'un cartier']),
    e('Cine vinde și cumpără lucrează în:', null, 'comerț', ['agricultură', 'industrie'], 'Magazinele și piețele țin de comerț.'),
    e('Creșterea oilor face parte din:', null, 'agricultură', ['industrie', 'transport'], 'Agricultura: cultivarea plantelor și creșterea animalelor.'),
    e('Numărul locuitorilor crește când:', null, 'se nasc copii și vin oameni noi', ['oamenii se mută în altă parte', 'se închide școala'], 'Nașterile și oamenii care vin să locuiască acolo cresc populația.'),
  ];
}
