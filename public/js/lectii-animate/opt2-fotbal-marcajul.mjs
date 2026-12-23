// Ora de fotbal (opțional), clasa a II-a: acțiuni tactice individuale de apărare: marcajul (îmi urmăresc adversarul,
// ca să nu primească ușor mingea): stau între el și poarta noastră, aproape, văd și adversarul, și mingea; mai
// aproape când el e aproape de minge sau de poartă; fără ținut și fără împins; când echipa recuperează mingea, mă
// demarchez; jocuri bilaterale cu temă (fiecare își marchează adversarul) și jocul școală. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt2-fotbal-marcajul', titlu: 'Marcajul în apărare', icon: '👀', clasa: 2, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['2-ora-de-fotbal-marcajul'] };
export const CAPITOLE = ['Pornim', 'Unde stau', 'Cât de aproape', 'Jocul cu temă', 'Regula'];

const START = rand([['adv', '🧑', 'adversarul meu'], ['eu', '🧒', 'eu îl urmăresc'], ['po', '🥅', 'poarta noastră']], 170, { m: 90 });
const LINIE = [
  { k: 'adv', e: '🧑', m: 70, x: 150, y: 200, l: 'adversarul' },
  { k: 'eu', e: '🧒', m: 70, x: 330, y: 200, l: 'eu, la mijloc' },
  { k: 'po', e: '🥅', m: 100, x: 540, y: 200, l: 'poarta noastră' },
  { k: 'mg', e: '⚽', m: 34, x: 200, y: 330, l: 'mingea' },
];
const DISTANTA = coloanaCuv([
  ['d1', 'adversarul e aproape de minge: mă apropii'],
  ['d2', 'adversarul e departe de minge: mă depărtez puțin'],
  ['d3', 'mereu: văd și adversarul, și mingea'],
], 110, { m: 22 }, 75);
const TEMA = rand([['t1', '🔵🔴', 'fiecare cu adversarul lui'], ['t2', '⏸️', 'jocul școală: ne oprim și învățăm']], 170, { m: 90 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Când adversarii au mingea, ne apărăm. Azi învățăm marcajul: fiecare își urmărește un adversar, ca să nu primească ușor mingea.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Marcajul e opusul demarcajului. Adversarul încearcă să se facă liber, iar noi încercăm să nu-l lăsăm liber.' },
  { c: 'B', q: { text: 'Ce înseamnă marcajul?', var: ['îmi urmăresc adversarul', 'mă duc în loc liber', 'stau în poartă'], corect: 'îmi urmăresc adversarul', bine: 'Corect! Ca să nu primească ușor mingea.', rau: 'Marcajul înseamnă să-ți urmărești adversarul în apărare.' } },

  // Unde stau
  { cap: 1, c: 'B', poza: 'arata', t: 'Stăm între adversar și poarta noastră. Așa, dacă primește mingea, trebuie să treacă întâi de noi ca să ajungă la poartă.', s: { obiecte: LINIE } },
  { c: 'B', q: { text: 'Unde stai când îți marchezi adversarul?', var: ['între el și poarta noastră', 'în spatele lui', 'lângă poarta adversă'], corect: 'între el și poarta noastră', bine: 'Bravo! Îl oprim înainte să ajungă la poartă.', rau: 'Stăm între adversar și poarta noastră.' }, s: { obiecte: cu(LINIE, 'eu', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ne așezăm puțin oblic, ca să vedem și adversarul, și mingea. Dacă ne uităm doar la minge, adversarul fuge pe la spate. Dacă ne uităm doar la el, nu vedem pasa.', s: { obiecte: cu(LINIE, ['adv', 'mg'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci cu un ochi la minge și cu celălalt la adversar!' },
  { c: 'B', poza: 'bucuros', t: 'Așa e! Întoarcem ușor capul și privim des în ambele părți.' },
  { c: 'B', q: { text: 'Ce privești când marchezi?', var: ['și adversarul, și mingea', 'doar mingea', 'doar tribuna'], corect: 'și adversarul, și mingea', bine: 'Corect! Așa nu ne scapă nici el, nici pasa.', rau: 'Privim și adversarul, și mingea, ca să nu ne scape nimic.' } },

  // Cât de aproape
  { cap: 2, c: 'B', poza: 'arata', t: 'Cât de aproape stăm? Dacă adversarul e aproape de minge sau de poarta noastră, ne apropiem de el, la un pas-doi. Dacă e departe de minge, ne putem depărta puțin, ca să-i ajutăm și pe colegi.', s: { obiecte: DISTANTA } },
  { c: 'B', q: { text: 'Adversarul tău e aproape de minge. Ce faci?', var: ['mă apropii de el', 'plec departe', 'mă așez'], corect: 'mă apropii de el', bine: 'Bravo! Așa nu-l lăsăm să primească ușor.', rau: 'Când adversarul e aproape de minge, ne apropiem de el.' }, s: { obiecte: cu(DISTANTA, 'd1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Marcăm corect: nu ținem adversarul de tricou, nu-l împingem și nu-l călcăm pe picioare. Ne folosim de poziție și de atenție.' },
  { c: 'B', q: { text: 'Poți ține adversarul de tricou ca să nu fugă?', var: ['nu, e fault', 'da, ușor', 'da, dacă nu vede arbitrul'], corect: 'nu, e fault', bine: 'Corect! Marcăm doar cu poziția și cu atenția.', rau: 'Ținutul de tricou e fault. Marcăm prin poziție.' } },
  { c: 'B', poza: 'arata', t: 'Când echipa noastră recuperează mingea, lăsăm marcajul și ne demarcăm. Din apărători devenim atacanți.' },

  // Jocul cu temă
  { cap: 3, c: 'B', poza: 'arata', t: 'La ora din sală jucăm meciuri cu temă: fiecare elev are un adversar pe care îl marchează. La jocul școală, profesorul oprește uneori jocul și ne arată unde ar fi trebuit să stăm.', s: { obiecte: TEMA } },
  { c: 'B', q: { text: 'La jocul școală, de ce oprește profesorul jocul?', var: ['ca să ne arate ce putem face mai bine', 'ca să ne pedepsească', 'ca să plecăm acasă'], corect: 'ca să ne arate ce putem face mai bine', bine: 'Bravo! Învățăm chiar din joc.', rau: 'La jocul școală, profesorul oprește jocul ca să ne explice ce putem face mai bine.' }, s: { obiecte: cu(TEMA, 't2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă adversarul tău te-a depășit, nu te opri. Strigă la colegi că a scăpat și aleargă înapoi, între el și poartă.' },
  { c: 'B', q: { text: 'Adversarul tău a scăpat de tine. Ce faci?', var: ['alerg înapoi și anunț colegii', 'mă opresc supărat', 'îl trag de tricou'], corect: 'alerg înapoi și anunț colegii', bine: 'Corect! Apărarea e treaba întregii echipe.', rau: 'Nu ne oprim: alergăm înapoi și anunțăm colegii.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum marcăm un adversar.', s: { obiecte: [], card: { titlu: '⭐ Marcajul', randuri: ['Stau între adversar și poarta noastră', 'Văd și adversarul, și mingea', 'Aproape de minge: mă apropii de el', 'Fără ținut, fără împins', 'Am recuperat mingea? Mă demarchez'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La marcaj stăm între adversar și poarta noastră, privind și adversarul, și mingea. Ne apropiem de el când e aproape de minge. Nu-l ținem și nu-l împingem. Când recuperăm mingea, ne demarcăm.' });
  return [
    e('Marcajul e o acțiune de...', null, 'apărare', ['atac', 'pauză']),
    e('La marcaj stau între adversar și...', null, 'poarta noastră', ['poarta adversă', 'tribună']),
    e('👀 La marcaj privesc...', 'Ce privesc la marcaj?', 'adversarul și mingea', ['doar cerul', 'doar ghetele']),
    e('Ținutul de tricou este...', null, 'fault', ['permis', 'o pasă']),
    e('Am recuperat mingea. Acum...', null, 'mă demarchez', ['rămân lipit de adversar', 'mă așez']),
    e('Adversarul e aproape de minge. Eu...', null, 'mă apropii', ['plec departe', 'mă opresc']),
  ];
}
