// Opțional „Comunicare relațională”, clasa a II-a: Nevoile fiziologice – corpul fizic; monitorizarea celor 5 elemente
// (respirație, hrană, hidratare, somn, mișcare). Profesor: Inimi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-comunicare-nevoile-corpului', titlu: 'Nevoile corpului: respirație, hrană, hidratare, somn, mișcare', icon: '🫁', clasa: 2, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-comunicare-relationala-nevoile-corpului'] };
export const CAPITOLE = ['Pornim', 'Aer și hrană', 'Apă și somn', 'Mișcarea', 'Jurnalul', 'Regula'];

const CINCI = rand([['aer', '🌬️', 'respirație'], ['hrana', '🍎', 'hrană'], ['apa', '💧', 'hidratare'], ['somn', '😴', 'somn'], ['misc', '🤸', 'mișcare']], 150, { m: 72 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Corpul tău lucrează pentru tine toată ziua. Azi aflăm de ce are nevoie ca să fie bine.', s: { obiecte: [{ k: 'corp', e: '🧒', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Corpul meu are nevoi? Ca o plantă care are nevoie de apă?' },
  { c: 'B', poza: 'arata', t: 'Exact așa! Corpul are cinci nevoi de bază: să respire, să mănânce, să bea apă, să doarmă și să se miște.', s: { obiecte: CINCI } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima nevoie este aerul. Respirăm tot timpul, chiar și când dormim. De aceea aerisim camera și ne jucăm des afară.', s: { obiecte: cu(CINCI, 'aer', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Hai să respirăm împreună, liniștit. Tragi aerul pe nas, încet, cât număr până la patru. Apoi îl lași să iasă ușor pe gură.', s: { obiecte: [{ k: 'nas', e: '🌬️', x: 312, y: 120, m: 110 }], creta: ['inspir: 1, 2, 3, 4', 'expir: 1, 2, 3, 4'], cretaY: 260 } },
  { c: 'C', poza: 'bucuros', t: 'Ce bine! Respirația lentă mă liniștește.', s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua nevoie este hrana. Ea ne dă putere să ne jucăm și să învățăm. Mâncăm variat: fructe, legume, pâine, lactate, ouă, carne sau pește.', s: { obiecte: rand([['mar', '🍎'], ['morc', '🥕'], ['paine', '🍞'], ['lapte', '🥛'], ['ou', '🥚']], 150, { m: 72 }) } },
  { c: 'B', q: { text: 'De ce avem nevoie de hrană?', var: ['ne dă putere să creștem și să învățăm', 'ca să stăm toată ziua', 'nu avem nevoie'], corect: 'ne dă putere să creștem și să învățăm', bine: 'Corect! Hrana variată ne dă putere.', rau: 'Hrana ne dă putere să creștem, să ne jucăm și să învățăm.' }, s: { obiecte: cu(CINCI, 'hrana', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'A treia nevoie este hidratarea, adică apa. Corpul are nevoie de apă ca să funcționeze bine. Bem apă când ne este sete, mai ales după alergat și când e cald.', s: { obiecte: [{ k: 'apa', e: '💧', x: 200, y: 150, m: 110 }, { k: 'pahar', e: '🥛', x: 424, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'A patra nevoie este somnul. În somn, corpul se odihnește și crește, iar mintea pune în ordine ce ai învățat. Copiii de vârsta ta au nevoie de multe ore de somn, mai multe decât adulții.', s: { obiecte: [{ k: 'luna', e: '🌙', x: 200, y: 130, m: 100 }, { k: 'somn', e: '😴', x: 424, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Ce face corpul în timpul somnului?', var: ['se odihnește și crește', 'aleargă', 'mănâncă'], corect: 'se odihnește și crește', bine: 'Bravo! Somnul ne odihnește și ne ajută să creștem.', rau: 'În somn corpul se odihnește și crește, iar mintea pune ordine în ce am învățat.' }, s: { obiecte: cu(CINCI, 'somn', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai alergat mult în curte și îți este sete. Ce bei?', var: ['apă', 'nimic', 'doar suc dulce'], corect: 'apă', bine: 'Perfect! Apa este cea mai bună când ne este sete.', rau: 'Când ne este sete, cel mai bine bem apă.' }, s: { obiecte: cu(CINCI, 'apa', { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'A cincea nevoie este mișcarea. Alergăm, sărim, dansăm, mergem pe jos sau cu bicicleta. Ar fi bine să ne mișcăm cel puțin o oră în fiecare zi.', s: { obiecte: rand([['alerg', '🏃', 'alerg'], ['dans', '💃', 'dansez'], ['bici', '🚲', 'pedalez']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă stau toată ziua în fața ecranului?' },
  { c: 'B', poza: 'arata', t: 'Atunci corpul nu primește mișcarea de care are nevoie. Fă pauze: ridică-te, întinde-te, sari puțin pe loc.', s: { obiecte: [{ k: 'ecran', e: '📺', x: 200, y: 150, m: 100 }, { k: 'sari', e: '🤸', x: 424, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Care este una dintre cele cinci nevoi ale corpului?', var: ['mișcarea', 'jucăriile noi', 'televizorul'], corect: 'mișcarea', bine: 'Corect! Mișcarea este una dintre cele cinci nevoi.', rau: 'Cele cinci nevoi sunt: respirație, hrană, apă, somn și mișcare.' }, s: { obiecte: CINCI } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ca să avem grijă de corp, îl observăm. Facem un jurnal cu cinci căsuțe și, seara, bifăm ce am făcut în ziua aceea.', s: { obiecte: CINCI, creta: ['✅ respirație  ✅ hrană  ✅ apă', '✅ somn  ✅ mișcare'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Încearcă o săptămână! Desenează pe o foaie cele cinci semne: aer, hrană, apă, somn, mișcare. Seara, pune câte o bifă la fiecare.', s: { creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Și dacă o căsuță rămâne goală, știu ce să fac mâine!' },
  { c: 'B', poza: 'arata', t: 'Exact! Iar dacă simți oboseală sau nu te simți bine mai multe zile, spune-i unui adult. El te poate duce la medic.', s: { obiecte: [{ k: 'adult', e: '🧑‍⚕️', x: 312, y: 150, m: 120 }] } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cele cinci nevoi ale corpului tău!', s: { obiecte: [], card: { titlu: '⭐ Nevoile corpului', randuri: ['🌬️ Respir aer curat · 🍎 Mănânc variat', '💧 Beau apă · 😴 Dorm destul', '🤸 Mă mișc în fiecare zi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Corpul are cinci nevoi: respirație, hrană, apă, somn și mișcare.' });
  return [
    e('Câte nevoi de bază ale corpului am învățat?', 'cinci', ['două', 'zece']),
    e('🌬️ Respirăm...', 'tot timpul', ['doar ziua', 'doar la sport'], 'Respirăm...'),
    e('Când ne este sete, cel mai bine bem...', 'apă', ['suc dulce', 'nimic']),
    e('În somn, corpul...', 'se odihnește și crește', ['aleargă', 'se plictisește']),
    e('Hrana trebuie să fie...', 'variată', ['doar dulce', 'mereu aceeași']),
    e('Cât timp ne mișcăm, de preferat, în fiecare zi?', 'cel puțin o oră', ['deloc', 'un minut']),
    e('Stai mult la ecran. Ce faci?', 'fac o pauză de mișcare', ['mai stau', 'mă culc pe birou']),
    e('Seara, în jurnalul cu cinci căsuțe...', 'bifez ce am făcut', ['desenez mașini', 'nu scriu nimic']),
    e('Simți oboseală mai multe zile. Ce faci?', 'îi spun unui adult', ['nu spun nimănui', 'mă ascund']),
  ];
}
