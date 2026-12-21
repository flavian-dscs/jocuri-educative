// Joc și mișcare, clasa a IV-a: coordonarea ochi–mână și ochi–picior: ochii văd, creierul hotărăște, mâna sau
// piciorul execută; Țintașii iscusiți cu popice și cu o țintă mobilă (cercul rostogolit), aruncarea înaintea țintei
// care se mișcă, driblingul cu privirea ridicată; conducerea mingii cu piciorul printre jaloane și trimiterea ei cu
// latul piciorului spre popice; Vânătorii și rațele (minge moale, doar la picioare; rața atinsă trece la vânători;
// varianta cu mingea rostogolită, peste care rațele sar). Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-coordonare-ochi-mana-picior', titlu: 'Coordonarea ochi–mână și ochi–picior', icon: '🎯', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-joc-miscare-coordonare-ochi-mana-picior'] };
export const CAPITOLE = ['Pornim', 'Ochi și mână', 'Ochi și picior', 'Vânătorii și rațele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['mana', '✋', 'ochi și mână'], ['picior', '🦶', 'ochi și picior'], ['rate', '🦆', 'Vânătorii și rațele']], 170, { m: 90 });
const COORD = [
  ob('o', '👀', 'ochii văd', 110, 170, 80), { k: 's1', w: '➜', c: '#ffffff', m: 40, x: 210, y: 160 },
  ob('c', '🧠', 'creierul hotărăște', 312, 170, 80), { k: 's2', w: '➜', c: '#ffffff', m: 40, x: 414, y: 160 },
  ob('m', '✋', 'mâna execută', 514, 170, 80),
];
const TINTE = [
  ...[0, 1, 2].map((i) => ({ k: `p${i}`, e: '🍶', m: 40, x: 470 + i * 40, y: 120 })),
  et('fix', 'ținte fixe: popice', 510, 60, '#bbf7d0', 19),
  ob('cerc', '⭕', 'ținta mobilă: cercul rostogolit', 470, 270, 70),
  ob('tin', '🧒', 'țintașul', 110, 200, 70),
  ob('minge', '⚾', '', 230, 200, 34),
];
const CONDUCERE = [
  ...[0, 1, 2, 3].map((i) => ({ k: `j${i}`, e: '🔺', m: 36, x: 170 + i * 100, y: i % 2 ? 250 : 150 })),
  ob('jucator', '🏃', '', 70, 200, 60),
  ob('minge', '⚽', '', 110, 230, 30),
  et('t', 'atingeri mici, mingea aproape', 312, 50, '#bbf7d0', 21),
];
const POPICE = [
  ...[0, 1, 2].map((i) => ({ k: `p${i}`, e: '🍶', m: 46, x: 480 + i * 45, y: 200 })),
  ob('jucator', '🧒', 'latul piciorului', 130, 200, 80),
  ob('minge', '⚽', '', 220, 240, 36),
];
const RATE = [
  { k: 'teren', w: '- - - terenul rațelor - - -', c: '#ffffff', m: 17, x: 312, y: 100 },
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `r${i}`, e: '🦆', m: 40, x: 200 + (i % 3) * 110, y: i < 3 ? 160 : 250 })),
  ob('v1', '🧒', 'vânători', 312, 40, 46), ob('v2', '👧', 'vânători', 312, 345, 46),
  ob('minge', '🔴', 'minge moale', 470, 60, 30),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi de ce prind eu un morcov din zbor? Pentru că ochii și lăbuțele mele lucrează împreună! Azi exersăm coordonarea ochi și mână și coordonarea ochi și picior.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Coordonarea înseamnă că ochii văd, creierul hotărăște, iar mâna sau piciorul fac mișcarea potrivită, la momentul potrivit. Cu cât exersăm mai mult, cu atât totul merge mai repede.', s: { obiecte: COORD } },
  { c: 'B', q: { text: 'Ce lucrează împreună la coordonarea ochi și mână?', var: ['ochii, creierul și mâna', 'doar mâna', 'doar urechile'], corect: 'ochii, creierul și mâna', bine: 'Corect! Ochii văd, creierul hotărăște, mâna execută.', rau: 'Mâna singură nu știe unde să arunce. Ochii văd, creierul hotărăște, iar mâna execută.' } },

  // Ochi și mână
  { cap: 1, c: 'B', poza: 'arata', t: 'La Țintașii iscusiți, în varianta clasei a patra, avem două feluri de ținte. Țintele fixe sunt popice făcute din sticle de plastic. Ținta mobilă este un cerc mare, rostogolit încet de un coleg, prin care trimitem mingea moale.', s: { obiecte: TINTE } },
  { c: 'B', poza: 'arata', t: 'Secretul: privim ținta, nu mâna. Când ținta se mișcă, aruncăm puțin înaintea ei, acolo unde va ajunge. Iar colegul care rostogolește cercul stă lateral, departe de drumul mingii.', s: { obiecte: cu(TINTE, 'cerc', { lumina: true }) } },
  { c: 'B', q: { text: 'Cercul se rostogolește spre dreapta. Unde trimiți mingea?', var: ['puțin înaintea lui', 'exact unde e acum', 'în spatele lui'], corect: 'puțin înaintea lui', bine: 'Bravo! Mingea și cercul se întâlnesc acolo unde ajunge cercul.', rau: 'Până ajunge mingea, cercul s-a mutat. Aruncăm puțin înaintea lui, unde va ajunge.' } },
  { c: 'B', poza: 'arata', t: 'Ochi și mână exersăm și cu driblingul: împingem mingea în podea cu palma, cu degetele răsfirate. O privim doar cu coada ochiului, ca să vedem și ce e în jur.' },

  // Ochi și picior
  { cap: 2, c: 'B', poza: 'arata', t: 'La coordonarea ochi și picior, piciorul face ce văd ochii. Conducem mingea cu piciorul printre jaloane, cu atingeri mici, ca mingea să rămână aproape de noi.', s: { obiecte: CONDUCERE } },
  { c: 'B', poza: 'arata', t: 'Apoi trimitem mingea spre popice cu latul piciorului, adică cu partea dinăuntru a labei. Piciorul de sprijin stă lângă minge. Privim întâi ținta, apoi mingea, chiar în clipa loviturii.', s: { obiecte: POPICE } },
  { c: 'C', poza: 'gandeste', t: 'Deci mă uit la popice, apoi la minge, nu la cer!' },
  { c: 'B', q: { text: 'Cu ce parte a piciorului trimiți mingea cel mai precis?', var: ['cu latul piciorului', 'cu vârful', 'cu călcâiul'], corect: 'cu latul piciorului', bine: 'Corect! Latul piciorului are o suprafață mare și trimite mingea drept.', rau: 'Vârful și călcâiul trimit mingea la întâmplare. Latul piciorului, partea dinăuntru, e cel mai precis.' } },

  // Vânătorii și rațele
  { cap: 3, c: 'B', poza: 'arata', t: 'Vânătorii și rațele este un joc de coordonare pentru toți. Rațele stau într-un teren desenat pe jos. Vânătorii stau afară, pe două laturi opuse, își pasează o minge moale și încearcă să atingă rațele, doar la picioare.', s: { obiecte: RATE } },
  { c: 'B', poza: 'arata', t: 'Rațele urmăresc mingea cu privirea și se feresc: fug, sar sau se mută. Vânătorii pasează repede între ei, ca să surprindă rațele. Rața atinsă nu stă pe bancă: trece la vânători. Când nu mai sunt rațe, schimbăm rolurile.', s: { obiecte: cu(RATE, ['r0', 'r1', 'r2', 'r3', 'r4'], { lumina: true }) } },
  { c: 'B', q: { text: 'La Vânătorii și rațele, unde țintește vânătorul?', var: ['la picioare', 'la cap', 'la spate, cât mai tare'], corect: 'la picioare', bine: 'Corect! Doar la picioare, cu o minge moale.', rau: 'Capul și spatele nu sunt ținte. Vânătorul țintește doar picioarele, cu o minge moale.' } },
  { c: 'B', poza: 'arata', t: 'Și o variantă pentru ochi și picior: vânătorii rostogolesc mingea pe jos, iar rațele sar peste ea cu ambele picioare. Cine sare la timp rămâne rață!', s: { obiecte: cu(RATE, 'minge', { lumina: true }) } },
  { c: 'B', q: { text: 'În varianta noastră, rața atinsă...', var: ['trece la vânători', 'stă pe bancă până la final', 'pleacă acasă'], corect: 'trece la vânători', bine: 'Corect! Toți joacă până la capăt, doar rolul se schimbă.', rau: 'La noi nimeni nu stă pe bancă. Rața atinsă trece la vânători și joacă mai departe.' } },
  { c: 'B', poza: 'bucuros', t: 'Coordonarea se exersează oriunde: prinde o minge moale aruncată în sus, lovește un balon de mai multe ori fără să cadă, conduce mingea în curte. Câte puțin, în fiecare zi!', s: { obiecte: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum îți faci ochii, mâinile și picioarele să lucreze împreună.', s: { obiecte: [], card: { titlu: '⭐ Coordonarea ochi–mână și ochi–picior', randuri: ['Ochii văd, creierul hotărăște, corpul execută', 'Privim ținta, nu mâna', 'Ținta care se mișcă: aruncăm înaintea ei', 'Cu piciorul: latul piciorului, mingea aproape', 'Mingi moi, doar la picioare; nimeni nu stă pe bancă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Privim ținta, nu mâna. Spre o țintă care se mișcă aruncăm puțin înaintea ei. Mingea o conducem cu atingeri mici și o trimitem cu latul piciorului. La Vânătorii și rațele țintim doar picioarele, cu o minge moale.' });
  return [
    e('La aruncarea la țintă privim...', null, 'ținta', ['mâna', 'podeaua']),
    e('Spre o țintă care se mișcă aruncăm...', null, 'puțin înaintea ei', ['în spatele ei', 'cu ochii închiși']),
    e('Mingea condusă cu piciorul trebuie să rămână...', null, 'aproape de noi', ['cât mai departe', 'în aer']),
    e('Trimitem mingea precis cu...', null, 'latul piciorului', ['vârful piciorului', 'genunchiul']),
    e('🦆 La Vânătorii și rațele, vânătorii țintesc...', 'La Vânătorii și rațele, ce țintesc vânătorii?', 'picioarele', ['capul', 'spatele']),
    e('La dribling, mingea o privim...', null, 'cu coada ochiului', ['fix, fără să vedem altceva', 'deloc, cu ochii închiși']),
  ];
}
