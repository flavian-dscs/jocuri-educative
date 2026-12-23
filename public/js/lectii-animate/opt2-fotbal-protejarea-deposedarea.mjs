// Ora de fotbal (opțional), clasa a II-a: protejarea mingii cu corpul (corpul între adversar și minge, genunchii
// îndoiți, brațele pentru echilibru, fără împins) și cu interiorul labei (mingea pe piciorul dinspre partea opusă
// adversarului); deposedarea prin atac din față (ne apropiem încet, stăm echilibrați, privim mingea, punem latul în
// calea ei; jucăm mingea, nu piciorul adversarului; fără alunecări și fără atac din spate). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt2-fotbal-protejarea-deposedarea', titlu: 'Protejarea mingii și deposedarea din față', icon: '🛡️', clasa: 2, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['2-ora-de-fotbal-protejarea-deposedarea'] };
export const CAPITOLE = ['Pornim', 'Protejarea mingii', 'Deposedarea din față', 'Corect și sigur', 'Regula'];

const START = rand([['pro', '🛡️', 'protejăm mingea'], ['dep', '🦶', 'luăm mingea'], ['fp', '🤝', 'jucăm corect']], 170, { m: 90 });
const SCUT = [
  { k: 'adv', e: '🧑', m: 80, x: 150, y: 190, l: 'adversarul' },
  { k: 'eu', e: '🧒', m: 80, x: 312, y: 190, l: 'eu: corpul la mijloc' },
  { k: 'mg', e: '⚽', m: 40, x: 450, y: 230, l: 'mingea, departe de el' },
];
const ATAC = coloanaCuv([
  ['a1', '1. mă apropii încet, în față'],
  ['a2', '2. genunchii îndoiți, echilibrat'],
  ['a3', '3. privesc mingea, nu picioarele'],
  ['a4', '4. pun latul în calea mingii'],
], 90, { m: 24 }, 70);
const NU = rand([['imp', '🚫', 'nu împingem'], ['spate', '🚫', 'nu atacăm din spate'], ['alun', '🚫', 'nu alunecăm cu piciorul']], 170, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. În joc, adversarul vrea să ne ia mingea, iar noi vrem s-o luăm pe a lui. Azi învățăm să protejăm mingea și să o luăm corect, din față.', s: { obiecte: START } },

  // Protejarea mingii
  { cap: 1, c: 'B', poza: 'arata', t: 'Protejăm mingea punându-ne corpul între adversar și minge. Adversarul e într-o parte, mingea e în partea cealaltă. El trebuie să treacă de noi ca s-ajungă la ea.', s: { obiecte: SCUT } },
  { c: 'B', q: { text: 'Unde stă corpul nostru când protejăm mingea?', var: ['între adversar și minge', 'în spatele adversarului', 'departe de minge'], corect: 'între adversar și minge', bine: 'Corect! Corpul nostru e ca un scut.', rau: 'Ne punem corpul între adversar și minge, ca un scut.' }, s: { obiecte: cu(SCUT, 'eu', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ținem mingea cu interiorul piciorului celui mai departe de adversar. Genunchii sunt îndoiți, ca să stăm stabil. Brațele ne țin echilibrul, dar nu împing.', s: { obiecte: cu(SCUT, 'mg', { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce picior ținem mingea când o protejăm?', var: ['cu cel mai departe de adversar', 'cu cel mai aproape de adversar', 'cu niciunul'], corect: 'cu cel mai departe de adversar', bine: 'Bravo! Așa mingea e cât mai departe de el.', rau: 'Ținem mingea pe piciorul cel mai depărtat de adversar.' } },
  { c: 'C', poza: 'gandeste', t: 'Pot să-l țin pe adversar cu mâna, ca să nu ajungă la minge?' },
  { c: 'B', poza: 'arata', t: 'Nu. Nu-l ținem, nu-l tragem și nu-l împingem. Folosim corpul ca pe un zid, stând pe loc sau mișcându-ne cu mingea. Și căutăm repede un coleg liber.' },
  { c: 'B', q: { text: 'Când protejezi mingea, poți împinge adversarul cu mâinile?', var: ['nu, e greșeală', 'da, oricât', 'da, dacă nu vede arbitrul'], corect: 'nu, e greșeală', bine: 'Corect! Brațele sunt doar pentru echilibru.', rau: 'Împinsul cu mâinile e greșeală. Brațele ne ajută doar la echilibru.' } },

  // Deposedarea din față
  { cap: 2, c: 'B', poza: 'arata', t: 'A deposeda înseamnă să-i iei mingea adversarului. Noi învățăm atacul din față: venim spre adversar dinainte, unde ne vede.', s: { obiecte: ATAC } },
  { c: 'B', poza: 'arata', t: 'Ne apropiem încet, cu genunchii îndoiți. Privim mingea, nu picioarele lui, ca să nu ne păcălească. Când el împinge mingea puțin mai departe, punem latul piciorului în calea ei.', s: { obiecte: cu(ATAC, ['a3', 'a4'], { lumina: true }) } },
  { c: 'B', q: { text: 'La deposedare, ce privim?', var: ['mingea', 'picioarele adversarului', 'tribuna'], corect: 'mingea', bine: 'Bravo! Picioarele pot păcăli, mingea nu.', rau: 'Privim mingea. Picioarele adversarului se pot mișca să ne păcălească.' } },
  { c: 'B', q: { text: 'Cu ce parte a piciorului blocăm mingea la deposedare?', var: ['cu latul', 'cu vârful', 'cu talpa ridicată'], corect: 'cu latul', bine: 'Corect! Latul e o suprafață mare și sigură.', rau: 'Punem latul, adică interiorul labei, în calea mingii.' } },

  // Corect și sigur
  { cap: 3, c: 'B', poza: 'arata', t: 'Jucăm mingea, nu piciorul adversarului. Nu atacăm din spate, nu împingem și nu alunecăm cu picioarele înainte. Așa nimeni nu se lovește.', s: { obiecte: NU } },
  { c: 'B', q: { text: 'De ce nu atacăm din spate?', var: ['adversarul nu ne vede și se poate lovi', 'e mai greu de alergat', 'mingea e în față'], corect: 'adversarul nu ne vede și se poate lovi', bine: 'Corect! Din față ne vede și se poate feri.', rau: 'Din spate adversarul nu ne vede. Îl putem lovi, iar arbitrul dă fault.' }, s: { obiecte: cu(NU, 'spate', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă am atins piciorul adversarului în loc de minge, e fault. Ne oprim, ne cerem scuze și îl ajutăm să se ridice, dacă e bine.' },
  { c: 'B', q: { text: 'Ai atins din greșeală piciorul adversarului. Ce faci?', var: ['îmi cer scuze', 'râd', 'fug cu mingea'], corect: 'îmi cer scuze', bine: 'Bravo! Așa face un jucător corect.', rau: 'Ne cerem scuze și verificăm dacă adversarul e bine.' } },
  { c: 'B', poza: 'bucuros', t: 'Am luat mingea? Ridicăm privirea și o pasăm repede unui coleg. Am pierdut-o? Nu ne supărăm: încercăm din nou, corect.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum protejăm și cum luăm mingea.', s: { obiecte: [], card: { titlu: '⭐ Protejarea și deposedarea', randuri: ['Corpul între adversar și minge', 'Mingea pe piciorul cel mai depărtat', 'Deposedăm din față: privim mingea, punem latul', 'Jucăm mingea, nu piciorul', 'Nu împingem, nu atacăm din spate'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Protejăm mingea cu corpul pus între adversar și minge, ținând-o pe piciorul cel mai depărtat. Deposedăm din față, privind mingea și punând latul în calea ei. Jucăm mingea, nu piciorul, fără împins.' });
  return [
    e('Corpul care protejează mingea e ca un...', null, 'scut', ['trambulină', 'fluier']),
    e('Deposedarea înseamnă să...', null, 'iei mingea adversarului', ['dai mingea arbitrului', 'arunci mingea']),
    e('Atacăm pentru minge din...', null, 'față', ['spate', 'tribună']),
    e('🛡️ Când protejăm mingea, brațele...', 'Când protejăm mingea, ce fac brațele?', 'ne țin echilibrul', ['împing adversarul', 'țin mingea']),
    e('La deposedare jucăm...', null, 'mingea', ['piciorul adversarului', 'tricoul adversarului']),
    e('Genunchii, când protejăm mingea, sunt...', null, 'îndoiți', ['țepeni', 'pe pământ']),
  ];
}
