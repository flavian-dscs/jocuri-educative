// Opționalul Ora de fotbal, clasa a IV-a: acțiunea tactică colectivă în atac – pasa. Pasa bună (latul, piciorul de
// sprijin, pe sol, cu forța potrivită); pasele în doi din alergare (culoarul, pasa în fața colegului, comunicarea);
// proba de evaluare: pase în doi din alergare pe distanța de 20 de metri. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-fotbal-pase-in-doi', titlu: 'Pasele în doi din alergare', icon: '🤝', clasa: 4, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-ora-de-fotbal-pase-in-doi'] };
export const CAPITOLE = ['Pornim', 'Pasa bună', 'Pase din alergare', 'Proba de 20 de metri', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['a', '🏃', 'eu'], ['mi', '⚽', 'pasa'], ['b', '🏃‍♀️', 'colegul']], 170, { m: 90 });
const PASA = coloanaCuv([['p1', '🦶 cu latul, glezna fixă'], ['p2', '👣 sprijinul lângă minge, spre coleg'], ['p3', '⚽ lovesc mingea la mijloc: merge pe sol'], ['p4', '💪 forța potrivită distanței']], 90, { m: 23, bg: '#bbf7d0' }, 72);
const CULOAR = [
  { k: 'l1', w: '┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅', c: '#ffffff', m: 24, x: 312, y: 110 },
  { k: 'l2', w: '┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅', c: '#ffffff', m: 24, x: 312, y: 290 },
  ob('a', '🏃', 'A', 140, 150, 60),
  ob('b', '🏃‍♀️', 'B', 140, 250, 60),
  ob('mi', '⚽', '', 200, 160, 30),
  ob('loc', '🎯', 'aici va ajunge B', 330, 250, 50),
  et('dist', '4–5 metri între noi', 520, 200, '#fde68a', 19),
];
const PROBA = [
  ob('j1', '🔶', 'start', 70, 200, 50),
  ob('j2', '🔶', 'sosire', 554, 200, 50),
  et('m', '⟵ 20 de metri ⟶', 312, 120, '#bfdbfe', 22),
  et('c1', 'pasele ajung la coleg', 312, 230, '#bbf7d0', 19),
  et('c2', 'mingea merge pe sol, în culoar', 312, 280, '#bbf7d0', 19),
  et('c3', 'alergăm fără să ne oprim', 312, 330, '#bbf7d0', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Mingea aleargă mai repede decât orice jucător. De aceea, în fotbal, pasa este cea mai importantă acțiune a echipei. Azi învățăm pasele în doi din alergare.', s: { obiecte: START } },

  // Pasa bună
  { cap: 1, c: 'B', poza: 'arata', t: 'O pasă bună o dăm cu latul, cu glezna fixă. Piciorul de sprijin stă lângă minge, cu vârful spre coleg. Lovim mingea la mijloc, ca să meargă pe sol, nu prin aer.', s: { obiecte: PASA } },
  { c: 'B', poza: 'arata', t: 'Forța o potrivim după distanță: o pasă prea slabă se oprește la adversar, una prea tare scapă de coleg. Înainte de pasă ne uităm la coleg, iar el ne arată unde vrea mingea.', s: { obiecte: cu(PASA, 'p4', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce lovim mingea la mijloc, la o pasă cu latul?', var: ['ca să meargă pe sol', 'ca să zboare cât mai sus', 'ca să se oprească imediat'], corect: 'ca să meargă pe sol', bine: 'Corect! Mingea pe sol se preia mai ușor.', rau: 'Dacă lovim mingea jos, sub mijloc, ea zboară. Lovită la mijloc, merge pe sol și se preia ușor.' } },
  { c: 'B', q: { text: 'Pasa ta a fost prea slabă. Ce se poate întâmpla?', var: ['o ia un adversar', 'ajunge mai repede la coleg', 'e mereu gol'], corect: 'o ia un adversar', bine: 'Bravo! Forța potrivită contează la fiecare pasă.', rau: 'O pasă prea slabă se oprește pe drum, unde o poate lua un adversar.' } },

  // Pase din alergare
  { cap: 2, c: 'B', poza: 'arata', t: 'La pasele în doi din alergare, doi colegi aleargă în același sens, unul lângă altul, la patru-cinci metri distanță. Mingea merge de la unul la altul, în timp ce amândoi înaintează.', s: { obiecte: CULOAR } },
  { c: 'B', poza: 'arata', t: 'Secretul: pasa o dăm în fața colegului, acolo unde va ajunge el, nu în spatele lui. Dacă pasăm în spate, colegul trebuie să se oprească și să se întoarcă.', s: { obiecte: cu(CULOAR, 'loc', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul aleargă lângă tine. Unde îi trimiți pasa?', var: ['în fața lui, unde va ajunge', 'în spatele lui', 'cât mai departe de el'], corect: 'în fața lui, unde va ajunge', bine: 'Corect! Așa colegul primește mingea din alergare, fără să se oprească.', rau: 'Pasa în spate îl oprește pe coleg. O dăm în fața lui, unde va ajunge.' } },
  { c: 'B', poza: 'arata', t: 'Cel care primește preia mingea cu latul, chiar în direcția în care aleargă, sau o pasează direct înapoi, dintr-o atingere. Alergăm într-un ritm în care putem controla mingea, nu în sprint.' },
  { c: 'C', poza: 'bucuros', t: 'Și ne strigăm pe nume, ca să știm când vine mingea!' },
  { c: 'B', poza: 'arata', t: 'Exact! Comunicăm: Aici!, ridicăm mâna, ne privim. Perechea reușește împreună. Dacă pasa n-a ieșit, nu ne certăm: spunem Nu-i nimic! și continuăm.' },
  { c: 'B', q: { text: 'Colegul a dat o pasă greșită. Ce îi spui?', var: ['Nu-i nimic, continuăm!', 'Iar ai greșit!', 'Nu mai joc cu tine.'], corect: 'Nu-i nimic, continuăm!', bine: 'Bravo! Încurajarea ajută perechea.', rau: 'Cearta nu repară pasa. Îl încurajăm: Nu-i nimic, continuăm!' } },

  // Proba de 20 de metri
  { cap: 3, c: 'B', poza: 'arata', t: 'Proba de evaluare: pase în doi din alergare, pe distanța de 20 de metri, marcată cu jaloane la start și la sosire. Pornim împreună de la start și pasăm până trecem de sosire.', s: { obiecte: cu(PROBA, ['j1', 'j2', 'm'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Profesorul urmărește dacă pasele ajung la coleg, dacă mingea merge pe sol, în culoar, și dacă alergăm fără să ne oprim. Nu câștigă cine aleargă cel mai repede, ci perechea care pasează curat.', s: { obiecte: cu(PROBA, ['c1', 'c2', 'c3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe ce distanță se face proba de pase în doi din alergare?', var: ['20 de metri', '5 metri', '100 de metri'], corect: '20 de metri', bine: 'Corect! Distanța e marcată cu jaloane.', rau: 'Proba se face pe distanța de 20 de metri.' } },
  { c: 'B', q: { text: 'La probă, ce contează cel mai mult?', var: ['pasele curate, fără opriri', 'să alergăm cât mai repede, oricum', 'să ținem mingea doar noi'], corect: 'pasele curate, fără opriri', bine: 'Bravo! Viteza vine cu timpul, pasele curate se exersează acum.', rau: 'Proba arată cum pasăm în doi: pase curate, pe sol, fără opriri.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum pasăm în doi.', s: { obiecte: [], card: { titlu: '⭐ Pasele în doi', randuri: ['Pasa cu latul, pe sol, cu forța potrivită', 'Alergăm alături, la 4–5 metri', 'Pasa în fața colegului, nu în spate', 'Ne strigăm și ne încurajăm', 'Proba: pase în doi pe 20 de metri'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pasa bună se dă cu latul, pe sol, cu forța potrivită. La pasele în doi alergăm alături, la 4–5 metri, și trimitem mingea în fața colegului. Proba se face pe 20 de metri.' });
  return [
    e('Pasa în doi din alergare o trimitem...', null, 'în fața colegului', ['în spatele colegului', 'spre tribună']),
    e('Pentru pase scurte și precise folosim...', null, 'latul', ['vârful', 'călcâiul', 'genunchiul']),
    e('La pasele în doi, între noi sunt cam...', null, '4 sau 5 metri', ['30 de metri', 'un centimetru']),
    e('🔶 Proba de pase în doi din alergare se face pe...', 'Pe ce distanță se face proba de pase în doi din alergare?', '20 de metri', ['2 metri', '50 de metri', '200 de metri']),
    e('O pasă prea tare...', null, 'scapă de coleg', ['ajunge mereu bine', 'se oprește la jumătate']),
    e('Colegul a greșit pasa. Îi spun...', null, 'Nu-i nimic, continuăm!', ['Din cauza ta!', 'Stai deoparte!']),
  ];
}
