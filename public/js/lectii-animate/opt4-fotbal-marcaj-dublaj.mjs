// Opționalul Ora de fotbal, clasa a IV-a: acțiuni tactice de apărare. Individuale: marcajul; colective: dublajul;
// deposedarea de minge prin atac din față și prin atac din lateral (corect, fără împingere, piedică sau alunecare);
// jocurile bilaterale cu temă și jocurile școală. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-fotbal-marcaj-dublaj', titlu: 'Apărarea: marcajul, dublajul și deposedarea', icon: '🛡️', clasa: 4, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-ora-de-fotbal-marcaj-dublaj'] };
export const CAPITOLE = ['Pornim', 'Marcajul', 'Dublajul', 'Deposedarea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['ma', '👀', 'marchez'], ['du', '🛡️', 'dublez'], ['de', '🦶', 'deposedez']], 170, { m: 90 });
const MARCAJ = [
  ob('po', '🥅', 'poarta mea', 70, 200, 80),
  ob('eu', '🧍', 'eu', 250, 200, 80),
  ob('ad', '🧍‍♂️', 'adversarul meu', 400, 200, 80),
  ob('mi', '⚽', 'mingea', 550, 110, 50),
  et('m1', 'între adversar și poarta mea', 250, 330, '#bfdbfe', 19),
  et('m2', 'văd și mingea, și adversarul', 470, 330, '#bfdbfe', 19),
];
const DUBLAJ = [
  ob('po', '🥅', 'poarta noastră', 70, 200, 80),
  ob('ad', '🏃‍♂️', 'adversarul cu mingea', 470, 200, 80),
  ob('a', '🧍', 'eu îl atac', 340, 200, 70),
  ob('b', '🧍‍♀️', 'colega mă dublează', 220, 290, 70),
  et('d1', 'Te dublez!', 220, 370, '#bbf7d0', 20),
];
const DEPOSEDARE = [
  et('f', '⬆️ DIN FAȚĂ: corp jos, latul în calea mingii', 312, 90, '#bbf7d0', 20),
  et('f2', 'greutatea corpului în spatele piciorului', 312, 150, '#eff6ff', 19),
  et('l', '➡️ DIN LATERAL: alerg lângă el, iau mingea', 312, 240, '#bbf7d0', 20),
  et('l2', 'cu piciorul cel mai apropiat de minge', 312, 300, '#eff6ff', 19),
];
const INTERZIS = rand([['i1', '🙅', 'nu împing'], ['i2', '🚫', 'fără piedică'], ['i3', '⛔', 'fără alunecare'], ['i4', '👕', 'nu țin de tricou']], 180, { m: 70 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. O echipă bună nu doar atacă, ci se și apără. Azi învățăm trei lucruri de apărare: marcajul, dublajul și deposedarea corectă de minge.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'În apărare avem un scop: adversarii să nu ajungă ușor la poarta noastră, iar mingea să revină la echipa noastră. Și totul se face corect, fără să ne lovim.' },

  // Marcajul
  { cap: 1, c: 'B', poza: 'arata', t: 'Marcajul înseamnă că am în grijă un adversar. Stau între el și poarta mea, aproape de el, și privesc în același timp și mingea, și adversarul.', s: { obiecte: MARCAJ } },
  { c: 'B', poza: 'arata', t: 'Cu cât adversarul e mai aproape de poarta mea, cu atât stau mai aproape de el. Dacă se mișcă, mă mișc și eu. Nu îl țin de tricou și nu îl împing: îl urmăresc.', s: { obiecte: cu(MARCAJ, ['m1', 'm2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde stai când îți marchezi adversarul?', var: ['între el și poarta mea', 'în spatele lui, spre poarta lor', 'departe, lângă tușă'], corect: 'între el și poarta mea', bine: 'Corect! Așa poți opri o pasă sau un șut.', rau: 'Dacă stai în spatele lui sau departe, adversarul primește ușor mingea. Stai între el și poarta ta.' } },
  { c: 'B', q: { text: 'Adversarul pe care îl marchezi se mișcă spre poarta ta. Ce faci?', var: ['îl urmăresc, aproape de el', 'îl țin de tricou', 'rămân pe loc'], corect: 'îl urmăresc, aproape de el', bine: 'Bravo! Marcajul e o urmărire, nu o ținere.', rau: 'Ținutul de tricou e greșeală, iar dacă rămâi pe loc, scapă. Îl urmărești, aproape de el.' } },

  // Dublajul
  { cap: 2, c: 'B', poza: 'arata', t: 'Dublajul este o acțiune colectivă. Când un coleg atacă adversarul care are mingea, eu stau puțin în spatele colegului, lateral, la câțiva metri. Dacă adversarul trece de el, intervin eu.', s: { obiecte: DUBLAJ } },
  { c: 'B', poza: 'arata', t: 'Ne vorbim: Te dublez! sau Sunt în spatele tău! Colegul din față știe că are ajutor și poate ataca mingea mai sigur.', s: { obiecte: cu(DUBLAJ, ['b', 'd1'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde stă colegul care face dublajul?', var: ['puțin în spatele colegului care atacă', 'lângă poarta adversă', 'chiar în fața adversarului'], corect: 'puțin în spatele colegului care atacă', bine: 'Corect! E a doua linie de apărare.', rau: 'Dublajul e ajutorul din spate. Colegul stă puțin în spatele celui care atacă mingea.' } },
  { c: 'C', poza: 'gandeste', t: 'Deci dacă adversarul trece de colegul meu, tot mai are de trecut și de mine!' },

  // Deposedarea
  { cap: 3, c: 'B', poza: 'arata', t: 'Deposedarea prin atac din față: ne apropiem controlat, nu ne aruncăm. Stăm cu genunchii îndoiți. Când adversarul împinge mingea puțin prea departe de picior, punem latul în calea mingii, cu greutatea corpului în spatele piciorului.', s: { obiecte: cu(DEPOSEDARE, ['f', 'f2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Deposedarea prin atac din lateral: alergăm lângă adversar, umăr lângă umăr. Cu piciorul cel mai apropiat de minge, luăm mingea sau o trimitem afară din calea lui.', s: { obiecte: cu(DEPOSEDARE, ['l', 'l2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Jucăm mereu mingea, nu piciorul adversarului. Nu împingem cu mâinile, nu punem piedică, nu ținem de tricou și nu alunecăm pe jos spre minge: în regulamentul nostru, alunecarea este greșeală.', s: { obiecte: INTERZIS } },
  { c: 'B', q: { text: 'La deposedarea din lateral, cu ce picior iei mingea?', var: ['cu cel mai apropiat de minge', 'cu cel mai depărtat de minge', 'cu amândouă, sărind'], corect: 'cu cel mai apropiat de minge', bine: 'Corect! Așa ajungi la minge fără să-l lovești pe adversar.', rau: 'Piciorul depărtat ar trece prin fața adversarului. Folosim piciorul cel mai apropiat de minge.' } },
  { c: 'B', q: { text: 'Care deposedare este corectă?', var: ['pun latul în calea mingii', 'îl împing cu mâinile', 'alunec pe jos spre picioarele lui'], corect: 'pun latul în calea mingii', bine: 'Bravo! Jucăm mingea, nu adversarul.', rau: 'Împingerea și alunecarea sunt greșeli. Corect e să pui latul în calea mingii.' } },
  { c: 'B', poza: 'arata', t: 'Exersăm în jocuri bilaterale cu temă, de exemplu: fiecare își marchează un adversar. Și în jocuri școală: profesorul oprește jocul, ne arată ce am făcut bine și ce putem face mai bine, apoi continuăm.' },
  { c: 'B', q: { text: 'Ce este un joc școală?', var: ['un joc în care profesorul oprește și explică', 'un joc fără reguli', 'un joc doar pentru portari'], corect: 'un joc în care profesorul oprește și explică', bine: 'Corect! Învățăm chiar în timpul jocului.', rau: 'La jocul școală, profesorul oprește jocul, explică și apoi continuăm.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne apărăm corect.', s: { obiecte: [], card: { titlu: '⭐ Apărarea', randuri: ['Marcaj: între adversar și poarta mea', 'Dublaj: ajutorul din spatele colegului', 'Din față: corp jos, latul în calea mingii', 'Din lateral: piciorul cel mai apropiat de minge', 'Jucăm mingea: fără împins, piedică, alunecare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Marcajul: stai între adversar și poarta ta. Dublajul: stai în spatele colegului care atacă mingea. Deposedăm corect, jucând mingea, fără împingere, piedică sau alunecare.' });
  return [
    e('A avea în grijă un adversar se numește...', null, 'marcaj', ['dublaj', 'un-doi', 'fentă']),
    e('Ajutorul din spatele colegului care atacă mingea este...', null, 'dublajul', ['marcajul', 'demarcajul']),
    e('În regulamentul nostru, alunecarea pe jos spre minge este...', null, 'greșeală', ['permisă', 'obligatorie']),
    e('🛡️ La deposedare jucăm...', 'Ce jucăm la deposedare?', 'mingea', ['piciorul adversarului', 'tricoul adversarului']),
    e('Când îl dublezi pe coleg, îi spui...', null, 'Te dublez!', ['Pleacă de aici!', 'Nu mă interesează!']),
    e('La deposedarea din față, genunchii sunt...', null, 'îndoiți', ['întinși țepeni', 'pe sol']),
  ];
}
