// Ora de fotbal (opțional), clasa a III-a: jocul portarului. Rolul și echipamentul (tricou de altă culoare, mănuși;
// mâinile doar în propria suprafață de pedeapsă); poziția de bază; prinderea mingii rostogolite (picioarele apropiate,
// palmele ca o lopățică), a mingii la piept și a mingii înalte (palmele în formă de „W”), adusă apoi la piept; boxarea
// mingii (cu pumnul, departe și spre lateral, când nu o putem prinde sigur); repunerea mingii în joc cu mâna (rostogolită
// sau aruncată) și cu piciorul. Siguranța: mingea din mâinile portarului nu se lovește.
// Programa: 3-ora-de-fotbal-portarul. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-fotbal-portarul', titlu: 'Jocul portarului: prinderea, boxarea și repunerea mingii', icon: '🧤', clasa: 3, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-ora-de-fotbal-portarul'] };
export const CAPITOLE = ['Pornim', 'Poziția de bază', 'Prinderea mingii', 'Boxarea', 'Repunerea în joc', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('p', '🥅', '', 312, 150, 170), ob('g', '🧤', 'portarul', 312, 190, 70), et('c', 'cu mâinile: doar în suprafața lui de pedeapsă', 312, 330, '#e0f2fe', 19)];
const POZITIE = coloanaCuv([['b1', '🦵 picioarele depărtate cât umerii'], ['b2', '🦵 genunchii ușor îndoiți'], ['b3', '🙌 brațele în față, palmele deschise'], ['b4', '👀 privirea pe minge, tot timpul']], 80, { m: 21, bg: '#dcfce7' }, 68);
const PRINDERI = [
  et('jos', 'mingea pe jos: picioarele apropiate, palmele ca o lopățică', 312, 90, '#bbf7d0', 18),
  et('mij', 'mingea la piept: o cuprindem cu brațele și o strângem', 312, 170, '#bfdbfe', 18),
  et('sus', 'mingea înaltă: palmele în „W”, degetele mari aproape', 312, 250, '#fde68a', 18),
  et('fin', 'la final, mereu: mingea adusă și strânsă la piept', 312, 330, '#fef9c3', 18),
];
const BOXARE = [ob('b', '👊', 'boxarea', 200, 160, 100), ob('m', '⚽', '', 330, 110, 50), { k: 's', w: '↗ departe și spre lateral', c: '#ffffff', m: 22, x: 460, y: 160 }, et('n', 'când nu putem prinde mingea sigur', 312, 310, '#fee2e2', 20)];
const REPUNERE = [
  ob('r', '🎳', 'rostogolită cu mâna: la un coleg apropiat', 160, 150, 80),
  ob('a', '💪', 'aruncată cu mâna: mai departe', 464, 150, 80),
  ob('l', '🦶', 'cu piciorul: departe, spre un coleg liber', 312, 300, 80),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi vorbim despre un jucător special: portarul. El apără poarta și este singurul care poate juca mingea cu mâinile, dar numai în suprafața lui de pedeapsă.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Portarul poartă un tricou de altă culoare decât colegii lui și decât adversarii, ca arbitrul să-l recunoască ușor. Poate purta mănuși, care îl ajută să țină mingea.', s: { obiecte: cu(START, 'g', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde poate prinde portarul mingea cu mâinile?', var: ['în suprafața lui de pedeapsă', 'oriunde pe teren', 'doar la mijlocul terenului'], corect: 'în suprafața lui de pedeapsă', bine: 'Corect! În afara ei, joacă la fel ca ceilalți, cu piciorul.', rau: 'Portarul joacă mingea cu mâinile doar în suprafața lui de pedeapsă.' }, s: { obiecte: cu(START, 'c', { lumina: true }) } },

  // Poziția de bază
  { cap: 1, c: 'B', poza: 'arata', t: 'Poziția de bază a portarului: picioarele depărtate cât umerii, genunchii ușor îndoiți, greutatea pe partea din față a tălpii. Brațele sunt în față, cu palmele deschise, iar privirea urmărește mingea tot timpul.', s: { obiecte: POZITIE } },
  { c: 'B', poza: 'arata', t: 'Portarul se mută odată cu mingea, cu pași mici, în lateral, ca să stea mereu între minge și mijlocul porții.', s: { obiecte: cu(POZITIE, 'b4', { lumina: true }) } },
  { c: 'B', q: { text: 'În poziția de bază, genunchii portarului sunt...', var: ['ușor îndoiți', 'complet întinși', 'pe pământ'], corect: 'ușor îndoiți', bine: 'Bravo! Așa poate sări repede în orice parte.', rau: 'Genunchii ușor îndoiți îi dau portarului viteză.' } },

  // Prinderea mingii
  { cap: 2, c: 'B', poza: 'arata', t: 'Mingea care vine pe jos: portarul apropie picioarele, ca mingea să nu treacă printre ele, se apleacă și o ia cu palmele lipite ca o lopățică, cu degetele în jos. Apoi o ridică la piept.', s: { obiecte: cu(PRINDERI, 'jos', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mingea care vine la piept o cuprindem cu brațele și o strângem la piept, ca într-un coșuleț. Mingea înaltă o prindem cu brațele sus și palmele în formă de W: degetele mari aproape unul de altul, în spatele mingii.', s: { obiecte: cu(PRINDERI, ['mij', 'sus'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Oricum am prinde-o, la final aducem mingea la piept și o strângem bine. O minge scăpată din mâini în fața porții e cel mai mare pericol.', s: { obiecte: cu(PRINDERI, 'fin', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce portarul apropie picioarele când prinde o minge pe jos?', var: ['ca mingea să nu treacă printre ele', 'ca să fie mai înalt', 'ca să alerge mai repede'], corect: 'ca mingea să nu treacă printre ele', bine: 'Corect! Picioarele apropiate fac un zid în spatele palmelor.', rau: 'Picioarele apropiate opresc mingea să treacă printre ele.' } },
  { c: 'B', q: { text: 'Cum stau palmele la prinderea mingii înalte?', var: ['în formă de W, degetele mari aproape', 'lipite de corp', 'strânse pumn'], corect: 'în formă de W, degetele mari aproape', bine: 'Bravo! Degetele mari în spatele mingii o opresc.', rau: 'Mingea înaltă se prinde cu palmele în formă de W, cu degetele mari aproape.' } },

  // Boxarea
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori portarul nu poate prinde mingea sigur: e prea sus, prea tare sau sunt mulți jucători în jur. Atunci o boxează: o lovește cu pumnul sau cu ambii pumni, ca s-o trimită departe de poartă.', s: { obiecte: BOXARE } },
  { c: 'B', poza: 'arata', t: 'Boxăm mingea departe și spre lateral, nu spre mijloc, în fața porții, unde o poate lua un adversar. Pumnul lovește doar mingea; avem grijă la jucătorii din jur.', s: { obiecte: cu(BOXARE, 's', { lumina: true }) } },
  { c: 'B', q: { text: 'Când boxează portarul mingea?', var: ['când nu o poate prinde sigur', 'de fiecare dată', 'când mingea e pe jos'], corect: 'când nu o poate prinde sigur', bine: 'Corect! Dacă poate, portarul prinde mingea.', rau: 'Prinderea e cea mai sigură. Boxăm doar când nu putem prinde sigur mingea.' } },
  { c: 'B', q: { text: 'Încotro boxăm mingea?', var: ['departe și spre lateral', 'înapoi, spre poartă', 'în fața porții, la mijloc'], corect: 'departe și spre lateral', bine: 'Bravo! Departe de poarta noastră.', rau: 'Mingea boxată pleacă departe și spre lateral, nu în fața porții.' } },

  // Repunerea în joc
  { cap: 4, c: 'B', poza: 'arata', t: 'După ce a prins mingea, portarul o repune în joc. Cu mâna, o rostogolește pe jos la un coleg apropiat sau o aruncă pe deasupra umărului, mai departe. Cu piciorul, o trimite departe, spre un coleg liber.', s: { obiecte: REPUNERE } },
  { c: 'B', poza: 'arata', t: 'Repunerea rostogolită e cea mai sigură, pentru că mingea ajunge ușor la coleg. Portarul privește întâi cine e liber și abia apoi repune mingea.', s: { obiecte: cu(REPUNERE, 'r', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să lovesc mingea când e în mâinile portarului?' },
  { c: 'B', poza: 'arata', t: 'Nu. Mingea ținută în mâini de portar nu se lovește: e fault și îl putem lovi pe el. Așteptăm până o repune în joc.' },
  { c: 'B', q: { text: 'Colegul tău e aproape și liber. Cum repui mingea, cel mai sigur?', var: ['rostogolită cu mâna', 'cu piciorul, cât mai tare', 'aruncată peste el'], corect: 'rostogolită cu mâna', bine: 'Corect! Mingea rostogolită ajunge ușor la coleg.', rau: 'La un coleg apropiat, repunerea rostogolită cu mâna e cea mai sigură.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum joacă portarul.', s: { obiecte: [], card: { titlu: '⭐ Jocul portarului', randuri: ['Cu mâinile, doar în suprafața lui de pedeapsă', 'Poziția: genunchii îndoiți, brațele în față, privirea pe minge', 'Prinde și strânge mingea la piept', 'Boxează doar când nu poate prinde sigur, spre lateral', 'Repune cu mâna sau cu piciorul, la un coleg liber'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Portarul joacă cu mâinile în suprafața lui de pedeapsă. Prinde mingea și o strânge la piept; o boxează spre lateral când nu o poate prinde sigur; o repune cu mâna sau cu piciorul.' });
  return [
    e('Tricoul portarului are...', null, 'altă culoare decât al celorlalți', ['aceeași culoare cu al colegilor', 'mâneci scurte, obligatoriu']),
    e('Mingea pe jos, portarul o prinde cu palmele ca...', null, 'o lopățică', ['un pumn', 'o foarfecă']),
    e('Boxarea se face cu...', null, 'pumnul', ['genunchiul', 'capul']),
    e('După prindere, mingea este strânsă la...', null, 'piept', ['genunchi', 'spate']),
    e('Mingea din mâinile portarului...', null, 'nu se lovește', ['se poate lovi', 'se ia cu forța']),
    e('Repunerea în joc se face cu mâna sau cu...', null, 'piciorul', ['capul', 'cotul']),
  ];
}
