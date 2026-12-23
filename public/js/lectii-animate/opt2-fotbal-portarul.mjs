// Ora de fotbal (opțional), clasa a II-a: jocul portarului: poziția de bază; prinderea mingii joase (palmele ca o
// lopățică, picioarele apropiate în spatele mâinilor), a mingii la piept și a mingii înalte (degetele în formă de W,
// apoi mingea adusă la piept); repunerea mingii în joc (rostogolită cu mâna, aruncată peste umăr, degajată cu
// piciorul) spre un coleg liber; boxarea mingii înalte cu pumnul, sus și departe de poartă. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt2-fotbal-portarul', titlu: 'Jocul portarului', icon: '🧤', clasa: 2, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['2-ora-de-fotbal-portarul'] };
export const CAPITOLE = ['Pornim', 'Prinderea', 'Repunerea', 'Boxarea', 'Regula'];

const START = rand([['pri', '🧤', 'prinderea'], ['rep', '🎳', 'repunerea'], ['box', '👊', 'boxarea']], 170, { m: 90 });
const POZITIE = coloanaCuv([
  ['p1', 'picioarele depărtate cât umerii'],
  ['p2', 'genunchii îndoiți, greutatea pe vârfuri'],
  ['p3', 'mâinile în față, privirea pe minge'],
], 110, { m: 24 }, 70);
const PRINDERI = coloanaCuv([
  ['jos', 'mingea pe jos: palmele ca o lopățică'],
  ['piept', 'mingea la piept: o strângem în brațe'],
  ['sus', 'mingea sus: degetele ca un W'],
], 110, { m: 24 }, 75);
const REPUNERI = rand([['ros', '🎳', 'rostogolită cu mâna'], ['umar', '💪', 'aruncată peste umăr'], ['deg', '🦶', 'degajată cu piciorul']], 170, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Portarul e singurul jucător care poate prinde mingea cu mâinile, dar doar în careul lui. Azi învățăm să prindem, să repunem și să boxăm mingea.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Poziția de bază: picioarele depărtate cât umerii, genunchii îndoiți, greutatea pe vârfuri. Mâinile stau în față, gata să prindă. Privim mereu mingea.', s: { obiecte: POZITIE } },
  { c: 'B', q: { text: 'Unde are voie portarul să prindă mingea cu mâinile?', var: ['în careul lui', 'oriunde pe teren', 'doar la centru'], corect: 'în careul lui', bine: 'Corect! În careul lui, portarul poate folosi mâinile.', rau: 'Portarul poate prinde mingea cu mâinile doar în careul lui.' } },

  // Prinderea
  { cap: 1, c: 'B', poza: 'arata', t: 'Mingea vine pe jos: ne aplecăm, ținem picioarele apropiate, ca un zid în spatele mâinilor. Palmele stau ca o lopățică, cu degetele în jos. Luăm mingea și o aducem la piept.', s: { obiecte: cu(PRINDERI, 'jos', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce ținem picioarele apropiate la mingea pe jos?', var: ['ca mingea să nu treacă printre ele', 'ca să sărim', 'ca să alergăm'], corect: 'ca mingea să nu treacă printre ele', bine: 'Bravo! Picioarele sunt un zid în spatele mâinilor.', rau: 'Picioarele apropiate fac un zid: dacă mingea scapă din mâini, nu trece printre ele.' } },
  { c: 'B', poza: 'arata', t: 'Mingea vine la piept sau la burtă: o primim cu brațele și o strângem la piept. Corpul stă mereu în spatele mingii.', s: { obiecte: cu(PRINDERI, 'piept', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mingea vine sus: ridicăm mâinile în fața capului. Degetele mari și arătătoarele aproape se ating și fac un W. Prindem mingea, apoi o aducem repede la piept.', s: { obiecte: cu(PRINDERI, 'sus', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'W, ca o fereastră prin care văd mingea!' },
  { c: 'B', q: { text: 'Ce formă fac degetele la prinderea mingii înalte?', var: ['un W', 'un pumn', 'o cruce'], corect: 'un W', bine: 'Corect! Apoi aducem mingea la piept.', rau: 'Degetele mari și arătătoarele fac un W, în fața capului.' } },

  // Repunerea
  { cap: 2, c: 'B', poza: 'arata', t: 'După ce a prins mingea, portarul o repune în joc. Unui coleg apropiat îi trimite mingea rostogolită cu mâna, pe jos, ca la popice. E cea mai sigură repunere.', s: { obiecte: cu(REPUNERI, 'ros', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Unui coleg mai departe, portarul îi aruncă mingea cu o mână, peste umăr. Sau o degajează cu piciorul: lasă mingea din mână și o lovește cu șiretul plin.', s: { obiecte: cu(REPUNERI, ['umar', 'deg'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum repui mingea la un coleg aflat aproape?', var: ['o rostogolesc cu mâna', 'o degajez cât de tare', 'o țin în mână'], corect: 'o rostogolesc cu mâna', bine: 'Bravo! Pe jos, colegul o preia ușor.', rau: 'La un coleg aproape, rostogolim mingea pe jos, cu mâna.' } },
  { c: 'B', poza: 'arata', t: 'Repunem mingea spre un coleg liber, nu spre adversari și nu prin mijlocul unui grup. Ne uităm întâi, apoi trimitem.' },

  // Boxarea
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori mingea e înaltă, iar în jurul ei sunt mulți jucători. Dacă nu o putem prinde sigur, o boxăm: o lovim cu pumnul, sau cu ambii pumni lipiți, sus și departe.' },
  { c: 'B', poza: 'arata', t: 'Boxăm mingea departe de poartă, spre lateral, nu în fața porții. Privim mingea, nu jucătorii. Și ne ferim să atingem cu pumnul capul cuiva.' },
  { c: 'B', q: { text: 'Când boxăm mingea?', var: ['când nu o putem prinde sigur', 'la fiecare minge', 'când mingea e pe jos'], corect: 'când nu o putem prinde sigur', bine: 'Corect! Prinderea e mai bună, dar boxarea ne salvează când e aglomerat.', rau: 'Boxăm mingea înaltă când nu o putem prinde sigur. Altfel, o prindem.' } },
  { c: 'B', q: { text: 'Unde trimitem mingea boxată?', var: ['sus, departe de poartă', 'în fața porții noastre', 'în jos, la picioare'], corect: 'sus, departe de poartă', bine: 'Bravo! Spre lateral, departe de pericol.', rau: 'Mingea boxată pleacă sus și departe de poarta noastră, spre lateral.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce face portarul.', s: { obiecte: [], card: { titlu: '⭐ Jocul portarului', randuri: ['Poziția: genunchii îndoiți, mâinile în față', 'Jos: lopățica, picioarele apropiate', 'Sus: degetele ca un W, apoi mingea la piept', 'Repunerea: spre un coleg liber', 'Boxarea: cu pumnul, sus și departe de poartă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Portarul prinde mingea în careul lui: pe jos cu palmele ca o lopățică, sus cu degetele ca un W, apoi o aduce la piept. O repune spre un coleg liber și o boxează cu pumnul, sus și departe, când nu o poate prinde sigur.' });
  return [
    e('Portarul prinde mingea cu mâinile în...', null, 'careul lui', ['tot terenul', 'tribună']),
    e('🧤 La mingea înaltă, degetele fac un...', 'La mingea înaltă, ce formă fac degetele?', 'W', ['O', 'pumn']),
    e('După prindere, mingea vine la...', null, 'piept', ['genunchi', 'gleznă']),
    e('Boxarea se face cu...', null, 'pumnul', ['piciorul', 'capul']),
    e('Repunerea cea mai sigură, la un coleg apropiat:', 'Care e repunerea cea mai sigură la un coleg apropiat?', 'mingea rostogolită', ['un șut cât de tare', 'mingea aruncată spre adversar']),
    e('În poziția de bază, genunchii portarului sunt...', null, 'îndoiți', ['țepeni', 'pe pământ']),
  ];
}
