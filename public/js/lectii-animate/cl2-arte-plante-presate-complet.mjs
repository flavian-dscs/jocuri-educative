// Arte vizuale și abilități practice, clasa a II-a (varianta Completă): plante presate – regulile culegătorului (cu un
// adult, puțin, nu plante ocrotite: floarea de colț, papucul doamnei; nu plante necunoscute, pot fi otrăvitoare; nu în gură;
// ne spălăm pe mâini); ce plante se presează bine (subțiri și plate) și ce nu (groase, ude); straturile presei, eticheta,
// schimbarea hârtiei, cam o săptămână; cum știm că e gata, penseta; exersăm: compoziția felicitării (încercăm fără lipici,
// elementul principal, echilibru, loc pentru urare), lipirea în puncte mici; capcane (mucegai, prea mult lipici, plante
// rupte); aplicăm: invitația la expoziția clasei, folia transparentă. Varianta De bază: cl2-arte-plante-presate. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-plante-presate-complet', baza: 'cl2-arte-plante-presate', titlu: 'Felicitări și invitații cu plante presate', icon: '🍁', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-felicitari-plante-presate'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const REGULI = coloanaCuv([['r1', '🧑‍🤝‍🧑 Merg cu un adult și întreb'], ['r2', '🤏 Culeg puțin, unde sunt multe'], ['r3', '🚫 Nu culeg plante ocrotite'], ['r4', '❓ Nu culeg plante necunoscute'], ['r5', '🧼 La final mă spăl pe mâini']], 80, { m: 24 }, 62);
const BUNE = rand([['artar', '🍁', 'frunză de arțar'], ['trifoi', '☘️', 'trifoi'], ['pansea', '🌸', 'panseluță'], ['feriga', '🌿', 'ferigă']], 150, { m: 80 });
const PRESA = coloanaCuv([['p1', '📚 o carte groasă, dedesubt'], ['p2', '📰 ziar și o hârtie albă'], ['p3', '🍁 plantele, întinse, fără să se atingă'], ['p4', '📰 hârtie albă și încă un ziar'], ['p5', '📚 cărți grele, deasupra']], 70, { m: 22 }, 66);
const COMPOZITIE = coloanaCuv([['k1', 'Încerc întâi fără lipici'], ['k2', 'Floarea mare: elementul principal'], ['k3', 'Frunze mici în jurul ei'], ['k4', 'Las loc liber pentru urare']], 90, { m: 24 }, 72);
const CAPCANE = coloanaCuv([['g1', 'plante ude sau groase'], ['g2', 'prea mult lipici'], ['g3', 'plante luate cu degetele, în grabă']], 100, { m: 24, bg: '#fee2e2' }, 90);
const INVITATIA = coloanaCuv([['i1', 'Vă invităm la expoziția Plante din grădina noastră!'], ['i2', 'Unde: în sala de clasă'], ['i3', 'Când: joi, la ora 17'], ['i4', 'Vă așteaptă elevii clasei a II-a']], 80, { m: 22 }, 74);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi învățăm pe larg cum presăm frunze și flori. Apoi facem din ele o felicitare și o invitație.' },
  { c: 'B', poza: 'arata', t: 'O plantă presată este o plantă uscată și turtită între foi de hârtie. Își păstrează forma și culoarea multe luni. Cu ea împodobim felicitări, invitații și semne de carte.', s: { obiecte: rand([['fel', '💌', 'felicitare'], ['inv', '✉️', 'invitație'], ['semn', '🔖', 'semn de carte']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Întâi, regulile culegătorului. Mergem cu un adult și îl întrebăm înainte să rupem ceva. Culegem doar câteva frunze sau flori, din locuri unde sunt multe.', s: { obiecte: cu(REGULI, ['r1', 'r2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Unele plante sunt ocrotite de lege, cum sunt floarea de colț și papucul doamnei. Pe ele nu le rupem niciodată. Le privim și le putem fotografia.', s: { obiecte: cu(REGULI, 'r3', { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre aceste plante este ocrotită de lege?', var: ['floarea de colț', 'trifoiul', 'păpădia'], corect: 'floarea de colț', bine: 'Corect! Floarea de colț crește rar, pe stâncile munților. O privim, dar nu o culegem.', rau: 'Trifoiul și păpădia sunt plante comune. Floarea de colț este ocrotită, deci nu o culegem.' } },
  { c: 'B', poza: 'arata', t: 'Nu culegem plante pe care nu le cunoaștem. Unele sunt otrăvitoare, chiar dacă au flori frumoase sau bobițe colorate. Nu punem plante în gură, iar după lucru ne spălăm pe mâini cu apă și săpun.', s: { obiecte: cu(REGULI, ['r4', 'r5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Vedem o plantă cu bobițe roșii, pe care nu o cunoaștem. Ce facem?', var: ['o lăsăm în pace', 'o gustăm', 'o culegem toată'], corect: 'o lăsăm în pace', bine: 'Corect! O plantă necunoscută poate fi otrăvitoare. Nu o atingem și întrebăm un adult ce plantă este.', rau: 'Plantele necunoscute pot fi otrăvitoare. Nu le culegem și nu le gustăm. O lăsăm în pace și întrebăm un adult.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cel mai bine se presează plantele subțiri și plate: frunza de arțar, trifoiul, panseluța, feriga. Ele au puțină apă, așa că se usucă repede și frumos.', s: { obiecte: BUNE } },
  { c: 'B', poza: 'arata', t: 'Florile groase, cum este un trandafir întreg, au multă apă. Se usucă greu și pot face mucegai. Din trandafir presăm doar petalele, una câte una.', s: { obiecte: [{ k: 'tr', e: '🌹', l: 'trandafir întreg: se usucă greu', tai: true, x: 190, y: 150, m: 100 }, { k: 'pet', w: 'petalele, una câte una', box: true, m: 26, bg: '#dcfce7', x: 450, y: 150 }] } },
  { c: 'B', q: { text: 'Care plantă se presează cel mai ușor?', var: ['frunza de arțar', 'trandafirul întreg', 'un boboc gros'], corect: 'frunza de arțar', bine: 'Bravo! Frunza de arțar este subțire și plată, așa că se usucă repede.', rau: 'Plantele groase au multă apă și se usucă greu. Frunza de arțar este subțire și plată, deci se presează ușor.' } },
  { c: 'B', poza: 'arata', t: 'Culegem într-o zi uscată, după ce s-a uscat roua. Apa rămasă pe plantă face pete și mucegai. Alegem frunze întregi, fără găuri și fără pete.', s: { obiecte: [{ k: 'soare', e: '☀️', l: 'zi uscată: da', x: 190, y: 150, m: 100 }, { k: 'roua', e: '💧', l: 'plantă udă: nu', tai: true, x: 434, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Acum facem presa. Pe o carte groasă punem un ziar și o hârtie albă, care trage apa. Întindem plantele pe ea, cu petalele desfăcute, fără să se atingă.', s: { obiecte: cu(PRESA, ['p1', 'p2', 'p3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Le acoperim cu încă o hârtie albă și un ziar, iar deasupra punem câteva cărți grele. Pe ziar scriem numele plantelor și ziua în care le-am cules.', s: { obiecte: cu(PRESA, ['p4', 'p5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După două sau trei zile, ridicăm cărțile și schimbăm hârtia umedă cu una uscată. Apoi punem cărțile la loc. În total, plantele stau la presat cam o săptămână.', s: { obiecte: [], creta: ['Ziua 1: punem plantele la presat', 'Ziua 3: schimbăm hârtia umedă', 'Ziua 7: plantele sunt gata'], cretaY: 140 } },
  { c: 'B', q: { text: 'De ce schimbăm hârtia după câteva zile?', var: ['s-a umezit', 's-a rupt singură', 'e prea albă'], corect: 's-a umezit', bine: 'Corect! Hârtia a tras apa din plante. Una uscată trage și restul de apă, ca să nu apară mucegai.', rau: 'Hârtia trage apa din plante și se umezește. O schimbăm cu una uscată, ca plantele să se usuce bine.' } },
  { c: 'B', poza: 'arata', t: 'Cum știm că planta e gata? Este plată, foșnește ușor și nu se mai simte rece sau umedă. Acum se rupe ușor, așa că o ridicăm cu o pensetă, nu cu degetele.', s: { obiecte: [{ k: 'gata', e: '🍂', l: 'uscată, plată, foșnește', x: 312, y: 150, m: 120 }], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Facem împreună o felicitare pentru mama, de opt martie. Îndoim un carton în două. Pe față așezăm plantele, iar înăuntru scriem urarea.', s: { obiecte: [{ k: 'felicitare', e: '💌', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Întâi încercăm fără lipici. Așezăm plantele pe carton și le mutăm până ne place. Floarea cea mai mare este elementul principal, iar frunzele mici stau în jurul ei.', s: { obiecte: cu(COMPOZITIE, ['k1', 'k2', 'k3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Am pus toate frunzele într-un colț, iar restul cartonului a rămas gol.' },
  { c: 'B', poza: 'arata', t: 'Atunci compoziția pare că alunecă într-o parte. Mută câteva frunze și spre colțul celălalt, ca să fie echilibrată. Lasă și un loc liber pentru urare.', s: { obiecte: cu(COMPOZITIE, 'k4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum lipim. Ridicăm fiecare plantă cu penseta și punem pe spatele ei câteva puncte mici de lipici, cu vârful unui bețișor. Apoi apăsăm ușor, cu o foaie curată pusă peste ea.' },
  { c: 'B', q: { text: 'Cum punem lipiciul pe o frunză presată?', var: ['câteva puncte mici', 'un strat gros', 'pe toată fața'], corect: 'câteva puncte mici', bine: 'Bravo! Câteva puncte mici țin frunza, fără să o ude și fără să o păteze.', rau: 'Frunza presată e subțire și se udă ușor. Punem doar câteva puncte mici de lipici, pe spatele ei.' } },
  { c: 'C', poza: 'bucuros', t: 'Înăuntru am scris urarea cu litere îngrijite: La mulți ani, mămico! Te iubesc mult!', s: { obiecte: [], creta: ['La mulți ani, mămico!', 'Te iubesc mult!'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: plantele ude sau groase. Ele fac mucegai și pete maronii. Presăm doar plante uscate și subțiri.', s: { obiecte: cu(CAPCANE, 'g1', { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: prea mult lipici. Lipiciul trece prin frunză și o pătează, iar cartonul se încrețește.', s: { obiecte: cu(CAPCANE, 'g2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: luăm planta uscată cu degetele, în grabă. Ea se sfărâmă în bucăți mici. Folosim penseta și lucrăm încet.', s: { obiecte: cu(CAPCANE, 'g3', { lumina: true }) } },
  { c: 'B', q: { text: 'Frunza de pe felicitare s-a pătat, iar cartonul s-a încrețit. Ce am greșit?', var: ['prea mult lipici', 'prea puțin lipici', 'hârtia albă'], corect: 'prea mult lipici', bine: 'Corect! Lipiciul mult udă frunza și cartonul. Câteva puncte mici sunt de ajuns.', rau: 'Petele și cartonul încrețit vin de la prea mult lipici. Punem doar câteva puncte mici.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum invitația. Clasa face o expoziție cu plante presate și îi invităm pe părinți. Scriem la ce invităm, unde, în ce zi și la ce oră. La sfârșit scriem cine invită.', s: { obiecte: INVITATIA } },
  { c: 'B', q: { text: 'Pe invitație am scris la ce invităm, locul, ziua și cine invită. Ce mai lipsește?', var: ['ora', 'o glumă', 'vremea'], corect: 'ora', bine: 'Bravo! Fără oră, invitații nu știu când să vină.', rau: 'Mai lipsește ora. Fără ea, invitații nu știu când să vină.' } },
  { c: 'B', poza: 'bucuros', t: 'Peste plante putem lipi o folie transparentă, cu ajutorul unui adult, ca lucrarea să rămână frumoasă mult timp. La final strângem masa și ne spălăm bine pe mâini.', s: { obiecte: rand([['fel', '💌', 'felicitare'], ['inv', '✉️', 'invitație'], ['sapun', '🧼', 'mâini curate']], 150, { m: 90 }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre plantele presate.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Plante presate', randuri: ['Culeg puțin, cu un adult', 'Nu culeg plante ocrotite sau necunoscute', 'Presez între hârtii, sub cărți grele', 'Lipesc cu puncte mici de lipici', 'Invitația: la ce, unde, ziua și ora'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Presăm plante subțiri și uscate, între hârtii, sub cărți grele, cam o săptămână. Lipim cu puncte mici de lipici.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🏔️ Floarea de colț și papucul doamnei sunt plante...', 'Ce fel de plante sunt floarea de colț și papucul doamnei?', 'ocrotite', ['de grădină', 'de cameră'], 'Plantele ocrotite de lege nu se culeg. Le privim și le putem fotografia.'),
    b('O plantă pe care nu o cunoaștem...', null, 'nu o culegem', ['o gustăm', 'o rupem toată'], 'O plantă necunoscută poate fi otrăvitoare. O lăsăm în pace și întrebăm un adult.'),
    b('🧼 După ce lucrăm cu plante, ne spălăm pe mâini cu...', 'Cu ce ne spălăm pe mâini după ce lucrăm cu plante?', 'apă și săpun', ['suc', 'lipici'], 'După lucru ne spălăm bine pe mâini cu apă și săpun.'),
    // mediu
    e('Cel mai ușor se presează o plantă...', null, 'subțire și plată', ['groasă și udă', 'cu bobocul închis']),
    e('După două sau trei zile, hârtia umedă o...', null, 'schimbăm', ['udăm', 'pictăm'], 'Hârtia trage apa din plante. O schimbăm cu una uscată, ca să nu apară mucegai.'),
    e('Înainte să lipim plantele pe felicitare, le așezăm...', null, 'fără lipici, de probă', ['direct cu mult lipici', 'pe jos'], 'Întâi încercăm fără lipici și mutăm plantele până ne place compoziția.'),
    // de gândire
    e('Plantele au făcut mucegai la presat. Probabil erau...', null, 'ude', ['uscate', 'subțiri'], 'Apa rămasă pe plantă face pete și mucegai. Culegem într-o zi uscată.'),
    e('Invitații știu unde și în ce zi vin, dar nu știu când. Am uitat să scriem...', null, 'ora', ['locul', 'titlul'], 'Pe invitație scriem la ce invităm, unde, ziua, ora și cine invită.'),
  ];
}
