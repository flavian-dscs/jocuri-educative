// Educație nutrițională (opțional), clasa I: Peștele, ouăle și lactatele. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-nutritie-peste-oua-lactate', titlu: 'Peștele, ouăle și lactatele', icon: '🐟', clasa: 1, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-nutritionala-peste-oua-lactate'] };
export const CAPITOLE = ['Pornim', 'Peștele', 'Ouăle', 'Lactatele', 'Regula'];

const APE = [
  { k: 'rau', box: true, w: '🏞️ apă dulce', bg: '#81d4fa', c: '#01579b', x: 170, y: 70, m: 26 },
  { k: 'mare', box: true, w: '🌊 apă sărată', bg: '#1e88e5', c: '#fff', x: 454, y: 70, m: 26 },
  { k: 'pastrav', e: '🐟', l: 'păstrăv', x: 170, y: 200, m: 90 },
  { k: 'somon', e: '🐠', l: 'somon', x: 360, y: 200, m: 70 },
  { k: 'ton', e: '🐟', l: 'ton', x: 454, y: 200, m: 70 },
  { k: 'sardine', e: '🐡', l: 'sardine', x: 548, y: 200, m: 70 },
];
const OUA = rand([['gaina', '🐔', 'găină'], ['prepelita', '🐦', 'prepeliță'], ['rata', '🦆', 'rață'], ['gasca', '🪿', 'gâscă']], 120, { m: 80 });
const OU_MARIMI = [
  { k: 'mic', e: '🥚', l: 'prepeliță: mic, cu pete', x: 170, y: 270, m: 40 },
  { k: 'mare', e: '🥚', l: 'gâscă: foarte mare', x: 454, y: 260, m: 100 },
];
const LAPTE = rand([['vaca', '🐄', 'vacă'], ['bivolita', '🐃', 'bivoliță'], ['oaie', '🐑', 'oaie']], 120, { m: 90 });
const LACTATE = rand([['chefir', '🥛', 'chefir'], ['batut', '🥛', 'lapte bătut'], ['iaurt', '🍶', 'iaurt'], ['branza', '🧀', 'brânză']], 270, { m: 60 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi cunoaștem trei grupe de alimente care ne ajută să creștem: peștele, ouăle și lactatele.', s: { obiecte: rand([['peste', '🐟', 'pește'], ['ou', '🥚', 'ouă'], ['lapte', '🥛', 'lactate']], 160, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu știu doar ouăle de găină și laptele de vacă. Mai sunt și altele?' },
  { c: 'B', poza: 'bucuros', t: 'Sunt multe! Toate au în ele proteine, care ne ajută să creștem și să fim puternici.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Peștii trăiesc în apă. Unii trăiesc în apă dulce, în râuri și lacuri de munte, cum este păstrăvul.', s: { obiecte: cu(APE, ['rau', 'pastrav'], { lumina: true }).filter((o) => ['rau', 'pastrav'].includes(o.k)) } },
  { c: 'B', poza: 'arata', t: 'Alții trăiesc în apa sărată a mării: somonul, tonul și sardinele.', s: { obiecte: cu(APE, ['mare', 'somon', 'ton', 'sardine'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde trăiește păstrăvul?', var: ['în apă dulce, de munte', 'în deșert', 'în copaci'], corect: 'în apă dulce, de munte', bine: 'Bravo! Păstrăvul iubește apele reci și curate de munte.', rau: 'Păstrăvul trăiește în râurile și lacurile de munte, în apă dulce.' }, s: { obiecte: APE } },
  { c: 'B', poza: 'arata', t: 'Peștele are multe oase mici. De aceea, un adult te ajută să le scoți înainte să mănânci.', s: { obiecte: [{ k: 'farf', e: '🍽️', x: 230, y: 170, m: 110 }, { k: 'adult', e: '🧑‍🍳', x: 420, y: 170, m: 110 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ouăle le primim de la păsări. Cel mai des mâncăm ouă de găină. Dar există și ouă de prepeliță, de rață și de gâscă.', s: { obiecte: OUA } },
  { c: 'B', poza: 'arata', t: 'Oul de prepeliță e mic și are pete. Oul de gâscă e foarte mare!', s: { obiecte: [...OUA, ...OU_MARIMI] } },
  { c: 'C', poza: 'bucuros', t: 'Oul de prepeliță e cât un nasture mare!' },
  { c: 'B', q: { text: 'Care ou este cel mai mic?', var: ['oul de prepeliță', 'oul de gâscă', 'oul de rață'], corect: 'oul de prepeliță', bine: 'Corect! Prepelița e o pasăre mică, iar oul ei e mic și pătat.', rau: 'Cel mai mic este oul de prepeliță. Oul de gâscă e foarte mare.' }, s: { obiecte: OU_MARIMI } },
  { c: 'B', poza: 'arata', t: 'Ouăle le mâncăm doar bine gătite. Și ne spălăm pe mâini după ce atingem ouăle crude.', s: { obiecte: [{ k: 'ou', e: '🍳', x: 230, y: 160, m: 110 }, { k: 'sapun', e: '🧼', x: 420, y: 160, m: 100 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Laptele îl primim de la vaci, dar și de la bivolițe și de la oi.', s: { obiecte: LAPTE } },
  { c: 'B', poza: 'arata', t: 'Din lapte se fac produsele lactate: iaurtul, brânza, chefirul și laptele bătut.', s: { obiecte: [...LAPTE, ...LACTATE] } },
  { c: 'B', poza: 'arata', t: 'Chefirul și laptele bătut sunt lactate proaspete, puțin acrișoare. Ele se țin la frigider.', s: { obiecte: [...cu(LACTATE, ['chefir', 'batut'], { lumina: true }), { k: 'frigider', e: '🧊', l: 'la rece', x: 312, y: 120, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Lactatele au calciu, care face oasele și dinții puternici.', s: { obiecte: [{ k: 'os', e: '🦴', l: 'oase', x: 230, y: 160, m: 100 }, { k: 'dinte', e: '🦷', l: 'dinți', x: 420, y: 160, m: 100 }] } },
  { c: 'B', q: { text: 'De la ce animal NU primim lapte?', var: ['de la găină', 'de la bivoliță', 'de la oaie'], corect: 'de la găină', bine: 'Bravo! Găina ne dă ouă, nu lapte.', rau: 'Laptele îl dau vaca, bivolița și oaia. Găina ne dă ouă.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Care dintre acestea este un produs lactat?', var: ['chefirul', 'sardinele', 'oul de rață'], corect: 'chefirul', bine: 'Perfect! Chefirul se face din lapte.', rau: 'Chefirul se face din lapte, deci este un produs lactat.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Acum o temă pentru acasă: deschide frigiderul împreună cu un adult și caută un produs lactat. Spune-i cum se numește!', s: { obiecte: [{ k: 'frig', e: '🧊', x: 230, y: 160, m: 110 }, { k: 'iaurt', e: '🧀', x: 420, y: 160, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu știu deja: avem iaurt și brânză!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: peștele, ouăle și lactatele ne dau putere să creștem.', s: { obiecte: [], card: { titlu: '⭐ Peștele, ouăle, lactatele', randuri: ['🐟 Pește: de apă dulce și de mare', '🥚 Ouă: găină, prepeliță, rață, gâscă', '🥛 Lapte: vacă, bivoliță, oaie', '🦴 Ne ajută să creștem puternici'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Peștii trăiesc în apă dulce sau sărată. Ouăle vin de la păsări. Laptele vine de la vacă, bivoliță, oaie.' });
  return [
    e('🐟 Păstrăvul trăiește în...', 'apă dulce', ['apă sărată', 'nisip']),
    e('🌊 Care pește trăiește în mare?', 'tonul', ['păstrăvul', 'niciunul']),
    e('🥚 Ce pasăre face ouă mici, cu pete?', 'prepelița', ['gâsca', 'rața']),
    e('🪿 Oul de gâscă este...', 'foarte mare', ['foarte mic', 'pătrat']),
    e('🐃 Ce animal ne dă lapte?', 'bivolița', ['rața', 'găina']),
    e('🥛 Chefirul se face din...', 'lapte', ['pește', 'făină']),
    e('🧊 Laptele bătut îl păstrăm...', 'la frigider', ['la soare', 'pe calorifer']),
    e('🦴 Lactatele ne ajută să avem...', 'oase și dinți puternici', ['păr albastru', 'aripi']),
    e('🍳 Ouăle le mâncăm...', 'bine gătite', ['crude', 'cu coajă']),
  ];
}
