// Dezvoltare personală, clasa a II-a (varianta Completă): Igiena în orice situație și sănătatea noastră, pe larg –
// microbii și ce este igiena; când ne spălăm pe mâini (momentele) și cum (pașii, cel puțin douăzeci de secunde);
// obiectele personale; cei patru prieteni ai sănătății (hrana, apa, mișcarea, somnul); exersăm igiena la piscină,
// în excursie și după sport; capcanele (gelul nu înlocuiește apa și săpunul la murdăria vizibilă, apa limpede din pârâu
// nu e neapărat curată, medicamentele nu sunt bomboane); aplicăm: o zi sănătoasă (dinții, masa, mișcarea, somnul)
// și ce facem când ne simțim rău. Fără sfaturi de tratament: spunem unui adult, iar la nevoie mergem la medic. Profesor: Inimi.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-dp-igiena-sanatatea-complet', baza: 'cl2-dp-igiena-sanatatea', titlu: 'Igiena oriunde și sănătatea noastră', icon: '🧼', clasa: 2, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-dezvoltare-igiena-si-sanatatea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });

const MOMENTE = coloanaCuv([
  ['m1', '🍽️ înainte de masă'],
  ['m2', '🚽 după toaletă'],
  ['m3', '🌳 după joaca afară'],
  ['m4', '🐕 după ce mângâi un animal'],
  ['m5', '🤧 după ce îmi suflu nasul'],
], 60, { m: 22, bg: '#e0f2fe' }, 66);
const SPALARE = coloanaCuv([
  ['sp1', '1. ud mâinile cu apă'],
  ['sp2', '2. pun săpun'],
  ['sp3', '3. frec palmele, degetele, unghiile'],
  ['sp4', '4. clătesc bine'],
  ['sp5', '5. șterg cu prosopul meu'],
], 60, { m: 22, bg: '#bbf7d0' }, 66);
const PERSONALE = [
  { k: 'tit', w: 'OBIECTE PERSONALE', m: 24, c: '#1d4ed8', x: 312, y: 30 },
  ...coloanaCuv([['o1', '🪥 periuța de dinți'], ['o2', 'prosopul'], ['o3', 'pieptenele'], ['o4', 'sticla de apă']], 95, { m: 22, bg: '#e0f2fe' }, 70),
];
const PISCINA = coloanaCuv([
  ['pi1', '🩱 costumul de baie'],
  ['pi2', 'casca'],
  ['pi3', '🩴 papucii'],
  ['pi4', 'prosopul meu'],
  ['pi5', '🚿 duș înainte și după'],
], 60, { m: 22, bg: '#e0f2fe' }, 66);
const TRUSA = rand([['ser', '🧻', 'șervețele'], ['gel', '🧴', 'gel pentru mâini'], ['apa', '💧', 'sticla mea'], ['pg', '🛍️', 'pungă pentru gunoi']], 160, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi aflăm pe larg cum ne păstrăm curați oriunde am fi și cum avem grijă de sănătatea noastră în fiecare zi.', s: { obiecte: [{ k: 'sap', e: '🧼', x: 220, y: 160, m: 120 }, { k: 'inima', e: '❤️', x: 404, y: 160, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Știu să mă spăl pe mâini. Dar cum îmi dau seama când e nevoie, dacă nu-mi spune nimeni?' },
  { c: 'B', poza: 'arata', t: 'Bună întrebare! Microbii sunt viețuitoare foarte mici, pe care nu le vedem cu ochii. Unii ne pot îmbolnăvi. Igiena înseamnă tot ce facem ca să fim curați și să ne ferim de microbi.', s: { obiecte: [{ k: 'mic', e: '🦠', l: 'microbii', x: 200, y: 150, m: 100 }, { k: 'lupa', e: '🔍', l: 'nu-i vedem cu ochii', x: 424, y: 150, m: 100 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Sunt momente când ne spălăm pe mâini de fiecare dată: înainte de masă, după toaletă și după joaca afară. La fel, după ce mângâiem un animal și după ce ne suflăm nasul.', s: { obiecte: MOMENTE } },
  { c: 'B', q: { text: 'Care este un moment în care ne spălăm mereu pe mâini?', var: ['înainte de masă', 'înainte de somn', 'când ne uităm la desene'], corect: 'înainte de masă', bine: 'Corect! Înainte de masă ne spălăm pe mâini, ca microbii să nu ajungă în mâncare și apoi în gură.', rau: 'Ne spălăm mereu înainte de masă, după toaletă, după joaca afară, după un animal și după ce ne suflăm nasul.' } },
  { c: 'B', poza: 'arata', t: 'Și cum ne spălăm? Udăm mâinile și punem săpun. Frecăm palmele, degetele, unghiile și dosul palmelor. Apoi clătim și ne ștergem cu prosopul nostru.', s: { obiecte: SPALARE } },
  { c: 'B', poza: 'arata', t: 'Frecăm cel puțin douăzeci de secunde. Cam cât ținem în gând de două ori cântecul La mulți ani. Așa săpunul are timp să ia microbii cu el.', s: { obiecte: [{ k: 'cron', e: '⏱️', l: 'cel puțin 20 de secunde', x: 200, y: 150, m: 100 }, { k: 'cant', e: '🎂', l: 'La mulți ani, de două ori', x: 424, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Unele obiecte sunt personale, adică doar ale noastre: periuța de dinți, prosopul, pieptenele și sticla de apă. Pe ele rămân microbi. De aceea nu le împrumutăm și nu le folosim pe ale altora.', s: { obiecte: PERSONALE } },
  { c: 'B', q: { text: 'Un coleg îți cere pieptenele tău. Ce faci?', var: ['îi explic că e personal', 'i-l dau', 'îl arunc'], corect: 'îi explic că e personal', bine: 'Bravo! Pieptenele e un obiect personal. Îi spui frumos de ce nu-l împrumuți.', rau: 'Pieptenele e un obiect personal: nu-l împrumutăm. Îi explicăm frumos colegului de ce.' } },
  { c: 'B', poza: 'arata', t: 'Sănătatea are patru prieteni: hrana bună, apa, mișcarea și somnul. Ne întâlnim cu ei în fiecare zi. La sfârșitul lecției vedem cum arată o zi cu toți patru.', s: { obiecte: rand([['h', '🥕', 'hrana bună'], ['a', '💧', 'apa'], ['mi', '🏃', 'mișcarea'], ['so', '😴', 'somnul']], 160, { m: 80 }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum gândim împreună: cum păstrăm igiena în locuri diferite? Prima situație: mergi la piscină. Ce iei la tine?', s: { obiecte: [{ k: 'pisc', e: '🏊', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Iau costumul de baie, casca, papucii și prosopul meu. Și fac duș înainte și după bazin.', s: { obiecte: PISCINA } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Papucii ne apără picioarele pe pardoseala udă. Dușul de dinainte păstrează apa curată pentru toți, iar cel de după ne curăță de apa cu clor.', s: { obiecte: cu(PISCINA, ['pi3', 'pi5'], { lumina: true, bg: '#bbf7d0' }) } },
  { c: 'B', poza: 'arata', t: 'A doua situație: excursia. Ne trebuie o trusă mică: șervețele, gel pentru mâini, sticla noastră cu apă și o pungă pentru gunoi. Gunoiul îl ducem cu noi până la primul coș.', s: { obiecte: TRUSA } },
  { c: 'B', q: { text: 'Ești în excursie și ți-ai suflat nasul. Unde pui șervețelul?', var: ['în punga de gunoi', 'pe iarbă', 'după un copac'], corect: 'în punga de gunoi', bine: 'Corect! Șervețelul folosit are microbi. Îl punem în pungă și apoi îl aruncăm la coș.', rau: 'Șervețelul folosit nu rămâne în natură. Îl punem în punga de gunoi, iar apoi îl aruncăm la coș.' }, s: { obiecte: cu(TRUSA, 'pg', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia situație: după sport. Am transpirat, așa că ne spălăm pe mâini și pe față, ne schimbăm tricoul și bem apă. Acasă facem duș și punem hainele la spălat.', s: { obiecte: rand([['sp', '🏃', 'am transpirat'], ['tr', '👕', 'tricou curat'], ['ap', '💧', 'bem apă'], ['du', '🚿', 'duș acasă']], 160, { m: 80 }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: gelul pentru mâini. Ne ajută când nu avem apă, dar nu ia pământul sau noroiul de pe mâini. Când murdăria se vede, ne spălăm cu apă și săpun.', s: { obiecte: [{ k: 'nor', e: '🤲', l: 'mâini cu pământ', x: 140, y: 140, m: 90 }, { k: 'gel', e: '🧴', l: 'gelul nu ajunge', x: 312, y: 140, m: 90 }, { k: 'sap', e: '🧼', l: 'apă și săpun', x: 484, y: 140, m: 90 }, et('r', 'Murdăria se vede? Apă și săpun!', 312, 310, '#fde68a', 22)] } },
  { c: 'B', q: { text: 'Ai mâinile pline de pământ după grădinărit. Cu ce le cureți?', var: ['cu apă și săpun', 'doar cu gel', 'pe pantaloni'], corect: 'cu apă și săpun', bine: 'Bravo! Pământul pleacă doar cu apă și săpun. Gelul e pentru când mâinile par curate și nu avem apă.', rau: 'Când murdăria se vede, gelul nu ajunge. Ne spălăm cu apă și săpun.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: apa limpede din natură. Un pârâu poate părea curat, dar în apă pot fi microbi pe care nu-i vedem. În excursie bem doar apa adusă de acasă sau pe cea pe care ne-o dă un adult.', s: { obiecte: [{ k: 'par', e: '🏞️', l: 'pârâul pare limpede', x: 200, y: 150, m: 110 }, { k: 'apa', e: '💧', l: 'apa adusă de acasă', x: 424, y: 150, m: 110 }, et('r', 'Limpede nu înseamnă curată.', 312, 310, '#fde68a', 22)] } },
  { c: 'B', q: { text: 'În excursie vezi un pârâu limpede. Bei din el?', var: ['nu, beau apa mea', 'da, e limpede'], corect: 'nu, beau apa mea', bine: 'Corect! Microbii nu se văd. Bem apa adusă de acasă sau pe cea dată de un adult.', rau: 'Apa poate părea curată și totuși să aibă microbi. Bem doar apa noastră sau pe cea dată de un adult.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: unele medicamente și vitamine au gust dulce și seamănă cu bomboanele. Nu sunt bomboane! Nu le luăm niciodată singuri, nici pe ale fraților. Doar un adult ni le dă.', s: { obiecte: [{ k: 'pi', e: '💊', l: 'nu sunt bomboane', x: 200, y: 150, m: 100 }, { k: 'ad', e: '🧑', l: 'doar de la un adult', x: 424, y: 150, m: 100 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm într-o zi sănătoasă. Ne spălăm pe dinți dimineața și seara, de fiecare dată câte două minute. Cât timp ne spălăm pe dinți într-o zi?', s: { obiecte: [{ k: 'dinti', e: '🪥', l: 'dimineața și seara', x: 200, y: 130, m: 100 }, { k: 'cron', e: '⏱️', l: 'câte 2 minute', x: 424, y: 130, m: 100 }], creta: ['2 × 2 = ?'], cretaY: 290 } },
  { c: 'B', q: { text: '2 × 2 = ?', rostit: 'De două ori câte două minute. Câte minute ne spălăm pe dinți într-o zi?', var: [4, 2, 6], corect: 4, bine: 'Corect! Două minute dimineața și două minute seara fac patru minute pe zi.', rau: 'De două ori câte două minute: doi ori doi egal patru. Patru minute pe zi.' } },
  { c: 'B', poza: 'arata', t: 'La masă, alegem des fructe, legume, lactate și pâine. Dulciurile, cartofii prăjiți și sucurile le alegem doar din când în când. Iar când ne e sete, bem apă.', s: { obiecte: [et('des', 'DES', 160, 50, '#bbf7d0', 26), { k: 'fr', e: '🍎🥕🥛🍞', x: 160, y: 150, m: 50 }, et('rar', 'RAR', 464, 50, '#fecaca', 26), { k: 'du', e: '🍬🍟🥤', x: 464, y: 150, m: 50 }, et('apa', '💧 Când mi-e sete: apă.', 312, 300, '#e0f2fe', 24)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ne mișcăm cel puțin o oră pe zi: alergăm, sărim, ne jucăm afară. Seara ne culcăm la aceeași oră, ca să dormim cam zece ore. Așa corpul crește și se odihnește.', s: { obiecte: rand([['mi', '🏃', 'cel puțin o oră de mișcare'], ['so', '😴', 'somn: cam 10 ore']], 160, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mă doare burta la școală?' },
  { c: 'B', poza: 'arata', t: 'Îi spui imediat doamnei învățătoare sau adultului de lângă tine. Acasă le spui celor care au grijă de tine. Adultul hotărăște ce faceți și, dacă e nevoie, mergeți la medic.', s: { obiecte: [{ k: 'ad', e: '🗣️', l: 'spun unui adult', x: 200, y: 150, m: 100 }, { k: 'med', e: '🩺', l: 'la nevoie, la medic', x: 424, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Te doare capul la școală. Ce faci?', var: ['spun unui adult', 'iau o pastilă', 'nu spun nimic'], corect: 'spun unui adult', bine: 'Bravo! Adultul știe ce e de făcut și, la nevoie, te duce la medic.', rau: 'Nu luăm medicamente singuri și nu ascundem durerea. Spunem unui adult, iar el hotărăște ce facem.' } },
  { c: 'C', poza: 'bucuros', t: 'Pun în rucsac trusa mea, beau apă din sticla mea și seara mă culc la timp!', s: { obiecte: TRUSA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: igiena ne însoțește peste tot, iar sănătatea o îngrijim în fiecare zi.', s: { obiecte: [], card: { titlu: '⭐ Igiena și sănătatea', randuri: ['Mă spăl pe mâini des, cu apă și săpun.', 'Obiectele personale nu le împrumut.', 'Beau apă, aleg des fructe și legume.', 'Mă mișc cel puțin o oră pe zi și dorm bine.', 'Când mă simt rău, spun unui adult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne spălăm pe mâini cu apă și săpun, nu împrumutăm obiectele personale, bem apă și ne mișcăm. Când ne simțim rău, spunem unui adult.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Când ne spălăm mereu pe mâini?', null, 'după toaletă', ['doar duminica', 'niciodată'], 'Ne spălăm înainte de masă, după toaletă, după joacă și după un animal.'),
    b('Ce obiect nu împrumutăm?', null, 'periuța de dinți', ['o carte', 'o minge'], 'Periuța, prosopul, pieptenele și sticla de apă sunt obiecte personale.'),
    b('💧 Ce bem când ne e sete?', 'Ce bem când ne e sete?', 'apă', ['suc acidulat', 'sirop'], 'Apa este cea mai bună băutură pentru corp.'),
    // mediu
    e('Cât timp frecăm mâinile cu săpun?', null, 'douăzeci de secunde', ['o secundă', 'o oră'], 'Frecăm cel puțin douăzeci de secunde, cât cântăm de două ori La mulți ani.'),
    e('🏊 Ce purtăm în picioare la piscină?', 'Ce purtăm în picioare la piscină?', 'papuci', ['cizme', 'pantofi de oraș'], 'Papucii ne apără picioarele pe pardoseala udă.'),
    e('Dimineața 2 minute, seara 2 minute. Câte minute ne spălăm pe dinți?', 'Dimineața două minute, seara două minute. Câte minute ne spălăm pe dinți într-o zi?', 4, [2, 6], 'Doi ori doi egal patru.'),
    // de gândire
    e('Ai mâinile pline de noroi. Ce e mai bine?', null, 'apă și săpun', ['doar gel', 'un șervețel uscat'], 'Când murdăria se vede, gelul nu ajunge.'),
    e('Găsești pe masă pastile colorate. Ce faci?', null, 'spun unui adult', ['gust una', 'le împart colegilor'], 'Medicamentele nu sunt bomboane. Doar un adult ni le dă.'),
  ];
}
