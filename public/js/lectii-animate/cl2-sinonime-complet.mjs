// Comunicare în limba română, clasa a II-a (varianta Completă): cuvinte cu sens asemănător – termenul sinonime și
// sensul unui cuvânt; un cuvânt poate avea mai multe sinonime (zăpadă, nea, omăt); sinonime pentru ființe și lucruri,
// însușiri și acțiuni (sinonimul răspunde la aceeași întrebare); sens asemănător, nu identic (mare, uriaș);
// capcane: opusele, cuvintele care doar merg împreună (ploaie, umbrelă), sinonimul potrivit în propoziție
// (ceasul merge, adică funcționează); aplicăm: rescriem un text fără repetări și înțelegem un cuvânt nou (neaua).
// Texte originale. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-sinonime-complet', baza: 'cl2-sinonime', titlu: 'Cuvinte cu sens asemănător', icon: '🤝', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-sens-asemanator'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ALBASTRU = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca';
// textul cu repetări de la început și varianta lui fără repetări
const TEXT = [
  { k: 'titlu', w: 'O zi de neuitat', x: 312, y: 60, m: 26, c: GALBEN },
  ...coloanaCuv([
    ['r0', 'Azi a fost o zi frumoasă.'],
    ['r1', 'Am primit în dar o minge frumoasă.'],
    ['r2', 'Seara, mama mi-a citit o poveste frumoasă.'],
  ], 150, { m: 22 }, 70),
];
const TEXT_NOU = cu(cu(TEXT, 'r1', { w: 'Am primit în dar o minge minunată.' }), 'r2', { w: 'Seara, mama mi-a citit o poveste încântătoare.' });
// o pereche de sinonime, cu desenul deasupra
const pereche = (p, e, a, b, bg = ALBASTRU) => [
  { k: `${p}e`, e, x: 312, y: 100, m: 100 },
  { k: `${p}a`, w: a, box: true, bg, m: 30, x: 180, y: 260 },
  { k: `${p}q`, w: '=', m: 40, c: '#fff', x: 312, y: 260 },
  { k: `${p}b`, w: b, box: true, bg, m: 30, x: 444, y: 260 },
];
// trei rânduri: întrebarea familiei și perechea de sinonime
const FAMILII = [
  ['f1', 'Ce este?', 'drum = cale', ALBASTRU],
  ['f2', 'Cum este?', 'harnic = silitor', GALBEN],
  ['f3', 'Ce face?', 'a privi = a se uita', VERDE],
].flatMap(([k, q, p, bg], i) => [
  { k: `${k}q`, w: q, m: 24, c: '#fff', x: 150, y: 80 + i * 85 },
  { k: `${k}p`, w: p, box: true, bg, m: 26, x: 410, y: 80 + i * 85 },
]);
const desen = (k, e) => [{ k, e, x: 312, y: 130, m: 120 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ne întâlnim din nou cu sinonimele, cuvintele gemene. Aflăm cum le găsim, cum le alegem și cum ne ajută să vorbim și să scriem mai frumos.' },
  { c: 'C', poza: 'gandeste', t: 'Le știu: casă și locuință! Mai e ceva de aflat?' },
  { c: 'B', poza: 'arata', t: 'Destule lucruri! Ascultă un text scurt, scris de mine. Azi a fost o zi frumoasă. Am primit în dar o minge frumoasă. Seara, mama mi-a citit o poveste frumoasă.', s: { obiecte: TEXT } },
  { c: 'B', q: { text: 'Ce cuvânt se repetă în text?', rostit: null, var: ['frumoasă', 'minge', 'poveste'], corect: 'frumoasă', bine: 'Exact! Frumoasă apare de trei ori, iar textul sună cam plictisitor. La sfârșitul lecției îl reparăm cu sinonime.', rau: 'Cuvântul frumoasă apare în fiecare rând: zi frumoasă, minge frumoasă, poveste frumoasă. Repetarea face textul plictisitor.' }, s: { obiecte: cu(TEXT, ['r0', 'r1', 'r2'], { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, definiția. Sinonimele sunt cuvinte care se scriu diferit, dar au sens asemănător. Sensul este ceea ce înseamnă un cuvânt.', s: { obiecte: [{ k: 'def', w: 'Sinonimele: cuvinte diferite, cu sens asemănător.', box: true, bg: VERDE, m: 22, x: 312, y: 40 }, ...pereche('v', '😄', 'vesel', 'bucuros')] } },
  { c: 'B', poza: 'arata', t: 'Un cuvânt poate avea mai mulți frați. Zăpada se mai numește nea sau omăt. Avem trei sinonime pentru același lucru.', s: { obiecte: [{ k: 've', e: '☃️', x: 312, y: 100, m: 100 }, { k: 'z1', w: 'zăpadă', box: true, bg: ALBASTRU, m: 30, x: 150, y: 260 }, { k: 'z2', w: 'nea', box: true, bg: ALBASTRU, m: 30, x: 312, y: 260 }, { k: 'z3', w: 'omăt', box: true, bg: ALBASTRU, m: 30, x: 474, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Găsim sinonime pentru ființe și lucruri: drum și cale. Pentru însușiri: harnic și silitor. Și pentru acțiuni: a privi și a se uita.', s: { obiecte: FAMILII } },
  { c: 'B', poza: 'arata', t: 'Atenție! Sinonimul răspunde la aceeași întrebare. A alerga arată ce face cineva, deci căutăm tot o acțiune: a fugi.', s: { obiecte: [...cu(FAMILII, 'f3q', { lumina: true }), { k: 'f4p', w: 'a alerga = a fugi', box: true, bg: VERDE, m: 26, x: 410, y: 340 }] } },
  { c: 'B', q: { text: 'Care este sinonimul lui „a alerga”?', rostit: 'Care este sinonimul lui a alerga?', var: ['a fugi', 'a se opri', 'stadion'], corect: 'a fugi', bine: 'Bravo! A alerga și a fugi spun aproape același lucru și sunt amândouă acțiuni.', rau: 'Sinonimul este a fugi. A se opri este opusul, iar stadionul este locul unde alergăm, nu o acțiune.' }, s: { obiecte: desen('alerg', '🏃') } },
  { c: 'B', poza: 'arata', t: 'Sens asemănător nu înseamnă mereu același sens. Mare și uriaș sunt sinonime, dar uriaș înseamnă foarte, foarte mare. Un măr mare încape în mână. Un elefant uriaș nu încape nici în curte!', s: { obiecte: [{ k: 'm1', e: '🍎', x: 180, y: 130, m: 70 }, { k: 'm2', e: '🐘', x: 444, y: 120, m: 140 }, { k: 'm1w', w: 'mare', box: true, bg: GALBEN, m: 30, x: 180, y: 290 }, { k: 'm2w', w: 'uriaș', box: true, bg: GALBEN, m: 30, x: 444, y: 290 }] } },
  { c: 'B', q: { text: 'Care cuvânt arată că ceva este foarte, foarte mare?', rostit: null, var: ['uriaș', 'mare', 'mic'], corect: 'uriaș', bine: 'Corect! Uriaș este sinonimul lui mare, dar spune mai mult.', rau: 'Uriaș înseamnă foarte, foarte mare. Este sinonimul lui mare, dar mai puternic. Mic este opusul.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Îți spun un cuvânt, iar tu îi cauți sinonimul. Primul cuvânt: a începe.', s: { obiecte: [{ k: 'ex', w: 'a începe = ?', box: true, bg: VERDE, m: 36, x: 312, y: 200 }] } },
  { c: 'C', poza: 'gandeste', t: 'A începe... A termina?' },
  { c: 'B', poza: 'arata', t: 'Aproape, dar a termina este opusul! Sinonimul este a porni. Ploaia a început. Putem spune și: ploaia a pornit.', s: { obiecte: [{ k: 'ex', w: 'a începe = a porni', box: true, bg: VERDE, m: 36, x: 312, y: 160 }, { k: 'ex2', w: 'a termina', box: true, bg: ROSU, m: 30, x: 312, y: 280, tai: true }] } },
  { c: 'B', q: { text: 'Care este sinonimul lui „harnic”?', rostit: 'Care este sinonimul lui harnic?', var: ['silitor', 'leneș', 'vesel'], corect: 'silitor', bine: 'Bravo! Un copil harnic este un copil silitor: muncește și învață cu drag.', rau: 'Sinonimul este silitor. Leneș este opusul, iar vesel este altă însușire.' }, s: { obiecte: desen('har', '🐝') } },
  { c: 'B', q: { text: 'Care cuvânt NU este sinonim cu „frumos”?', rostit: 'Care cuvânt nu este sinonim cu frumos?', var: ['urât', 'minunat', 'drăguț'], corect: 'urât', bine: 'Corect! Urât este opusul lui frumos. Minunat și drăguț sunt sinonimele lui.', rau: 'Minunat și drăguț spun aproape același lucru ca frumos. Urât spune contrariul, deci nu este sinonim.' }, s: { obiecte: desen('fr', '🌺') } },
  { c: 'C', poza: 'bucuros', t: 'Am găsit și eu o pereche: prieten și amic!', s: { obiecte: pereche('pr', '🤝', 'prieten', 'amic', VERDE) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: opusul. Sinonimele spun același lucru, iar opusele spun contrariul. Vesel și bucuros sunt sinonime. Vesel și trist sunt opuse.', s: { obiecte: [{ k: 'c1', w: 'vesel', box: true, bg: ALBASTRU, m: 30, x: 312, y: 80 }, { k: 'c2', w: 'bucuros', box: true, bg: VERDE, m: 30, x: 170, y: 250, l: 'sinonim' }, { k: 'c3', w: 'trist', box: true, bg: ROSU, m: 30, x: 454, y: 250, l: 'opus' }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cuvintele care merg împreună, dar nu înseamnă același lucru. Ploaia și umbrela se întâlnesc des. Totuși, ploaia nu este o umbrelă!', s: { obiecte: [{ k: 'c1', e: '🌧️', x: 200, y: 120, m: 100 }, { k: 'c2', e: '☂️', x: 424, y: 120, m: 100 }, { k: 'c3', w: 'ploaie ≠ umbrelă', box: true, bg: ROSU, m: 30, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Sunt sinonime „școală” și „caiet”?', rostit: 'Sunt sinonime cuvintele școală și caiet?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Caietul îl folosim la școală, dar cele două cuvinte nu înseamnă același lucru.', rau: 'Caietul și școala merg împreună, dar nu înseamnă același lucru. Deci nu sunt sinonime.' }, s: { obiecte: [{ k: 'c1', e: '🏫', x: 200, y: 140, m: 100 }, { k: 'c2', e: '📒', x: 424, y: 140, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: sinonimul trebuie să se potrivească în propoziție. Bunicul merge prin parc, adică se plimbă. Dar ceasul merge nu înseamnă că ceasul se plimbă! Înseamnă că funcționează.', s: { obiecte: [{ k: 'c1', e: '👴', x: 150, y: 110, m: 90 }, { k: 'c2', e: '⏰', x: 474, y: 110, m: 90 }, { k: 'c3', w: 'Bunicul se plimbă.', box: true, bg: VERDE, m: 22, x: 150, y: 260 }, { k: 'c4', w: 'Ceasul funcționează.', box: true, bg: VERDE, m: 22, x: 474, y: 260 }] } },
  { c: 'B', q: { text: '„Televizorul nu mai merge.” Ce cuvânt poate înlocui „merge”?', rostit: 'Televizorul nu mai merge. Ce cuvânt poate înlocui cuvântul merge?', var: ['funcționează', 'se plimbă', 'aleargă'], corect: 'funcționează', bine: 'Bravo! Un televizor nu se plimbă și nu aleargă. Nu mai merge înseamnă nu mai funcționează.', rau: 'Un televizor nu se plimbă. Aici, merge înseamnă funcționează: televizorul s-a stricat.' }, s: { obiecte: desen('tv', '📺') } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum reparăm textul de la început. Primul frumoasă îl lăsăm. Pe celelalte două le înlocuim cu sinonime.', s: { obiecte: cu(TEXT, ['r1', 'r2'], { lumina: true, bg: GALBEN }) } },
  { c: 'B', poza: 'arata', t: 'Azi a fost o zi frumoasă. Am primit în dar o minge minunată. Seara, mama mi-a citit o poveste încântătoare.', s: { obiecte: cu(TEXT_NOU, ['r1', 'r2'], { bg: VERDE }) } },
  { c: 'C', poza: 'bucuros', t: 'Acum sună mult mai bine! Și înțelesul a rămas același.' },
  { c: 'B', poza: 'arata', t: 'Sinonimele te ajută și să înțelegi cuvinte noi. Într-o carte citești: Peste sat a căzut neaua. Dacă știi că nea înseamnă zăpadă, înțelegi tot.', s: { obiecte: [{ k: 'ne', e: '🏘️', x: 312, y: 110, m: 100 }, { k: 'nw', w: 'Peste sat a căzut neaua.', box: true, bg: ALBASTRU, m: 26, x: 312, y: 270 }] } },
  { c: 'B', q: { text: 'Ana a zis: „Bună dimineața!” Ce sinonim pui în locul lui „a zis”?', rostit: 'Ana a zis: Bună dimineața! Ce sinonim pui în locul lui a zis?', var: ['a spus', 'a tăcut', 'a scris'], corect: 'a spus', bine: 'Corect! Ana a spus: Bună dimineața! Înțelesul rămâne același.', rau: 'A zis înseamnă a spus. A tăcut este opusul, iar a scris înseamnă altceva.' }, s: { obiecte: desen('zis', '🗣️') } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce sunt sinonimele și cum le folosim.', s: { obiecte: [], card: { titlu: '⭐ Sinonimele', randuri: ['Cuvinte diferite, cu sens asemănător: vesel, bucuros.', 'Un cuvânt poate avea mai multe sinonime: zăpadă, nea, omăt.', 'Sinonimul răspunde la aceeași întrebare: a privi, a se uita.', 'Opusele nu sunt sinonime: vesel și trist.', 'Alegem sinonimul potrivit, ca să nu repetăm același cuvânt.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Caută cuvântul care spune aproape același lucru, nu opusul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Sinonimul lui „zăpadă”?', 'Care este sinonimul lui zăpadă?', 'nea', ['ploaie', 'gheață']),
    b('Sinonimul lui „bucuros”?', 'Care este sinonimul lui bucuros?', 'vesel', ['trist', 'obosit']),
    b('Sinonimul lui „a sosi”?', 'Care este sinonimul lui a sosi?', 'a ajunge', ['a pleca', 'a dormi']),
    // mediu
    e('Sinonimul lui „curajos”?', 'Care este sinonimul lui curajos?', 'viteaz', ['fricos', 'grăbit']),
    e('Care NU este sinonim cu „repede”?', 'Care cuvânt nu este sinonim cu repede?', 'încet', ['iute', 'rapid'], 'Sinonimele spun același lucru; opusul spune contrariul.'),
    e('Sinonimul lui „teamă”?', 'Care este sinonimul lui teamă?', 'frică', ['curaj', 'liniște']),
    // de gândire
    e('Care pereche NU este de sinonime?', 'Care pereche nu este de sinonime?', 'cald, rece', ['drum, cale', 'iute, repede'], 'Două cuvinte opuse nu sunt sinonime.'),
    e('„Arborele are frunze verzi.” Ce cuvânt poate înlocui „arborele”?', 'Arborele are frunze verzi. Ce cuvânt poate înlocui cuvântul arborele?', 'copacul', ['frunza', 'pădurea'], 'Sinonimul trebuie să se potrivească în propoziție, fără să schimbe înțelesul.'),
  ];
}
