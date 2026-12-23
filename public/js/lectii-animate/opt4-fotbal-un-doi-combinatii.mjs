// Opționalul Ora de fotbal, clasa a IV-a: acțiuni tactice în atac. Individuale: demarcajul și depășirea
// adversarului; colective: pasa, un-doi, combinațiile între doi-trei jucători (triunghiul), încheiate cu șut la
// poartă. Proba de evaluare: conducerea mingii printre 5 jaloane, pasa către un coechipier, reprimirea ei și șutul
// la poartă din deplasare. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-fotbal-un-doi-combinatii', titlu: 'Un-doi și combinațiile în doi-trei jucători', icon: '🔁', clasa: 4, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-ora-de-fotbal-combinatii-un-doi'] };
export const CAPITOLE = ['Pornim', 'Demarcaj și depășire', 'Un-doi', 'Combinații în trei', 'Proba și regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['de', '🙋', 'mă demarchez'], ['ud', '🔁', 'un-doi'], ['tr', '🔺', 'triunghiul'], ['su', '🥅', 'șut la poartă']], 170, { m: 80 });
const DEMARCAJ = coloanaCuv([['d1', '🏃 mă mișc ca să scap de adversar'], ['d2', '↔️ schimb direcția, ies în spațiul liber'], ['d3', '🙋 ridic mâna: Sunt liber!']], 120, { m: 24, bg: '#bfdbfe' }, 80);
const UNDOI = [
  ob('a', '🏃', 'A, cu mingea', 100, 280, 70),
  ob('ad', '🧍‍♂️', 'adversarul', 312, 280, 70),
  ob('b', '🏃‍♀️', 'B, perete', 312, 110, 70),
  et('u1', '1 · A pasează la B', 160, 170, '#bbf7d0', 20),
  et('u2', '2 · B îi dă mingea înapoi, în fața lui A', 470, 170, '#bbf7d0', 20),
  et('u3', 'A trece pe lângă adversar ➜', 470, 350, '#fde68a', 20),
];
const TRIUNGHI = [
  ob('a', '🏃', 'A', 140, 300, 60),
  ob('b', '🏃‍♀️', 'B', 312, 110, 60),
  ob('c', '🏃‍♂️', 'C', 484, 300, 60),
  { k: 'l1', w: '↗', c: '#ffffff', m: 50, x: 220, y: 200 },
  { k: 'l2', w: '↘', c: '#ffffff', m: 50, x: 404, y: 200 },
  ob('po', '🥅', 'șut la poartă', 560, 150, 70),
  et('r', 'după pasă, mă mișc din nou', 312, 370, '#bfdbfe', 20),
];
const PROBA = [
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `j${i}`, e: '🔶', m: 34, x: 80 + i * 70, y: 300 })),
  et('p1', '1. conduc printre 5 jaloane', 200, 360, '#fde68a', 18),
  ob('co', '🏃‍♀️', 'coechipierul', 470, 160, 60),
  et('p2', '2. pasez · 3. mă mișc și primesc', 470, 250, '#bbf7d0', 18),
  ob('po', '🥅', '4. șut din deplasare', 560, 60, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un singur jucător trece greu de toată echipa adversă. Dar doi-trei colegi care își pasează mingea trec ușor. Azi învățăm demarcajul, un-doi și combinațiile în trei, încheiate cu șut la poartă.', s: { obiecte: START } },

  // Demarcaj și depășire
  { cap: 1, c: 'B', poza: 'arata', t: 'Demarcajul înseamnă să te miști ca să scapi de adversarul care te marchează și să fii liber pentru pasă. Schimbi direcția, ieși în spațiul liber și ridici mâna: Sunt liber!', s: { obiecte: DEMARCAJ } },
  { c: 'B', q: { text: 'Ce înseamnă să te demarchezi?', var: ['să te miști ca să fii liber pentru pasă', 'să stai lângă adversar', 'să ieși de pe teren'], corect: 'să te miști ca să fii liber pentru pasă', bine: 'Corect! Colegul cu mingea are nevoie de cineva liber.', rau: 'Lângă adversar nu primești mingea. Demarcajul înseamnă să te miști ca să fii liber.' } },
  { c: 'B', poza: 'arata', t: 'Depășirea înseamnă să treci de adversar cu mingea. O poți face singur, cu o fentă și o schimbare de ritm, sau împreună cu un coleg, printr-o pasă. Cea mai cunoscută este un-doi.' },

  // Un-doi
  { cap: 2, c: 'B', poza: 'arata', t: 'Un-doi: A are mingea și un adversar în față. A îi pasează lui B, aceasta e pasa unu, apoi aleargă pe lângă adversar. B îi dă imediat mingea înapoi, în fața lui A: aceasta e pasa doi.', s: { obiecte: UNDOI } },
  { c: 'B', poza: 'arata', t: 'B joacă precum un perete: mingea vine și pleacă înapoi dintr-o singură atingere. Adversarul se uită după minge, iar A trece pe lângă el și primește mingea în spatele lui.', s: { obiecte: cu(UNDOI, ['b', 'u3'], { lumina: true }) } },
  { c: 'B', q: { text: 'La un-doi, ce face A imediat după prima pasă?', var: ['aleargă pe lângă adversar', 'se oprește și privește', 'se întoarce în apărare'], corect: 'aleargă pe lângă adversar', bine: 'Corect! A trebuie să ajungă în spatele adversarului, unde vine pasa doi.', rau: 'Dacă A se oprește, pasa doi nu are cui să ajungă. Imediat după pasă, A aleargă pe lângă adversar.' } },
  { c: 'B', q: { text: 'La un-doi, cum îi dă B mingea înapoi?', var: ['dintr-o atingere, în fața lui A', 'după ce o oprește și o ține', 'peste capul lui A, spre tribună'], corect: 'dintr-o atingere, în fața lui A', bine: 'Bravo! Ca un perete: repede și precis.', rau: 'Dacă B ține mingea, adversarul are timp să se întoarcă. Pasa doi e dintr-o atingere, în fața lui A.' } },
  { c: 'C', poza: 'gandeste', t: 'Deci adversarul se uită la minge, iar eu fug pe lângă el!' },

  // Combinații în trei
  { cap: 3, c: 'B', poza: 'arata', t: 'Combinațiile în trei jucători seamănă cu un triunghi. A pasează la B, B la C, iar C poate șuta la poartă sau poate pasa din nou. Cel care a pasat nu stă: se mișcă din nou, ca să fie iar liber.', s: { obiecte: TRIUNGHI } },
  { c: 'B', poza: 'arata', t: 'În triunghi, purtătorul mingii are mereu doi colegi cărora le poate pasa. Combinația se încheie cu un șut la poartă: cu șiretul plin, pentru putere, sau cu latul, pentru precizie. Privim poarta înainte de șut.', s: { obiecte: cu(TRIUNGHI, 'po', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce e util triunghiul în combinații?', var: ['purtătorul are doi colegi cărora le poate pasa', 'toți stau pe loc', 'mingea nu mai trebuie pasată'], corect: 'purtătorul are doi colegi cărora le poate pasa', bine: 'Corect! Două variante de pasă îl încurcă pe adversar.', rau: 'În triunghi jucătorii se mișcă și pasează. Purtătorul are mereu doi colegi cărora le poate pasa.' } },
  { c: 'B', q: { text: 'Ai pasat mingea. Ce faci?', var: ['mă mișc ca să fiu iar liber', 'stau pe loc', 'cer mingea înapoi, nemișcat'], corect: 'mă mișc ca să fiu iar liber', bine: 'Bravo! Pasează și mișcă-te: aceasta e regula combinațiilor.', rau: 'Jucătorul care stă pe loc e marcat ușor. După pasă ne mișcăm, ca să fim iar liberi.' } },

  // Proba și regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Proba de evaluare: conduci mingea printre 5 jaloane, o pasezi unui coechipier, te miști ca s-o primești înapoi și șutezi la poartă din deplasare.', s: { obiecte: PROBA } },
  { c: 'B', poza: 'arata', t: 'Printre jaloane conducem mingea cu atingeri mici, aproape de picior. După ultimul jalon ridicăm privirea, pasăm cu latul, alergăm spre poartă, primim mingea și șutăm fără să ne oprim.', s: { obiecte: cu(PROBA, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este ordinea corectă la probă?', var: ['jaloane, pasă, reprimire, șut', 'șut, pasă, jaloane, reprimire', 'pasă, șut, jaloane, reprimire'], corect: 'jaloane, pasă, reprimire, șut', bine: 'Corect! Conducere, pasă, reprimire și șut la poartă.', rau: 'Proba începe cu conducerea printre jaloane, urmează pasa, reprimirea și, la final, șutul.' } },
  { c: 'B', poza: 'arata', t: 'Ține minte cum atacăm împreună.', s: { obiecte: [], card: { titlu: '⭐ Un-doi și combinațiile', randuri: ['Demarcaj: mă mișc ca să fiu liber', 'Un-doi: pasez, alerg, primesc înapoi', 'Peretele pasează dintr-o atingere', 'Triunghiul: după pasă, mă mișc din nou', 'Proba: jaloane, pasă, reprimire, șut'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Demarcajul înseamnă să te miști ca să fii liber. La un-doi pasezi, alergi pe lângă adversar și primești mingea înapoi. În triunghi, după pasă te miști din nou. Proba: jaloane, pasă, reprimire, șut.' });
  return [
    e('La un-doi, colegul care dă pasa înapoi joacă precum un...', null, 'perete', ['portar', 'arbitru', 'spectator']),
    e('Câte jaloane sunt la proba de conducere a mingii?', null, '5', ['2', '10', '20']),
    e('Să treci de adversar cu mingea se numește...', null, 'depășire', ['marcaj', 'dublaj', 'henț']),
    e('🔺 Trei jucători care își pasează mingea formează un...', 'Ce formează trei jucători care își pasează mingea?', 'triunghi', ['cerc', 'zid', 'pătrat']),
    e('După ce ai pasat, tu...', null, 'te miști din nou', ['stai pe loc', 'te așezi']),
    e('Combinația se încheie, de obicei, cu...', null, 'un șut la poartă', ['o pauză', 'un aut', 'un henț']),
  ];
}
