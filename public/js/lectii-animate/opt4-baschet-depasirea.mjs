// Opțional „Educație prin minibaschet”, clasa a IV-a: acțiuni tactice individuale în atac: ocuparea locului în teren
// (spațiu și timp), demarcarea, depășirea urmată de aruncare la coș sau de pasă, recuperarea după aruncarea ratată;
// proba: oprire – fentă de aruncare – dribling – aruncare la coș din dribling. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-baschet-depasirea', titlu: 'Depășirea: oprire, fentă de aruncare, dribling și aruncare la coș', icon: '⛹️', clasa: 4, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minibaschet-depasirea'] };
export const CAPITOLE = ['Pornim', 'Locul și demarcarea', 'Depășirea', 'Recuperarea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['loc', '📍', 'locul meu'], ['dem', '🏃', 'mă demarc'], ['dep', '⛹️', 'depășesc'], ['rec', '🙌', 'recuperez']], 170, { m: 80 });
const TEREN = [
  { k: 'cos', e: '🥅', x: 312, y: 40, m: 50 },
  { k: 'a1', e: '🔵', l: 'stânga', x: 130, y: 170, m: 44 }, { k: 'a2', e: '🔵', l: 'mijloc', x: 312, y: 250, m: 44 }, { k: 'a3', e: '🔵', l: 'dreapta', x: 494, y: 170, m: 44 },
  { k: 'dist', w: '↔ 3–4 pași între colegi', c: '#ffffff', m: 20, x: 312, y: 350 },
];
const DEMARCARE = [
  { k: 'at', e: '🔵', l: 'eu', x: 250, y: 200, m: 50 }, { k: 'ap', e: '🔴', l: 'apărătorul', x: 300, y: 150, m: 50 },
  { k: 'sag', w: '↙ pornesc într-o parte… ↗ și țâșnesc în cealaltă', c: '#ffffff', m: 18, x: 312, y: 300 },
  { k: 'mana', e: '✋', l: 'arăt unde vreau mingea', x: 470, y: 120, m: 50 },
];
const PROBA = [
  et('s1', '1. oprire într-un timp', 312, 60, '#bfdbfe', 21),
  et('s2', '2. fentă de aruncare', 312, 125, '#fde68a', 21),
  et('s3', '3. dribling pe lângă apărător', 312, 190, '#bbf7d0', 21),
  et('s4', '4. aruncare la coș din dribling', 312, 255, '#fecaca', 21),
];
const RECUP = rand([['ochi', '👀', 'urmăresc mingea'], ['sar', '🦘', 'sar pe ambele picioare'], ['prind', '🙌', 'prind cu ambele mâini']], 170, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi devenim mici antrenori: aflăm unde stăm în teren, cum scăpăm de apărător ca să primim mingea, cum îl depășim și ce facem când mingea nu intră în coș.', s: { obiecte: START } },

  // Locul în teren
  { cap: 1, c: 'B', poza: 'arata', t: 'Regula spațiului: nu ne strângem toți lângă minge. Ocupăm locuri diferite, în stânga, la mijloc și în dreapta, la trei-patru pași unul de altul. Așa apărătorii nu ne pot păzi pe toți deodată.', s: { obiecte: TEREN } },
  { c: 'B', poza: 'arata', t: 'Regula timpului: ne mișcăm la momentul potrivit. Nu stăm prea mult pe loc și nu alergăm când colegul cu mingea nu ne poate vedea. Ne mișcăm când el e gata să paseze.', s: { obiecte: cu(TEREN, 'dist', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce nu ne strângem toți lângă minge?', var: ['un apărător ne-ar păzi pe mai mulți deodată', 'pentru că e prea cald', 'ca să nu ne vadă arbitrul'], corect: 'un apărător ne-ar păzi pe mai mulți deodată', bine: 'Corect! Distanța dintre noi face loc pentru pase.', rau: 'Când stăm grămadă, apărătorii ne închid ușor. Ne răspândim în teren.' } },

  // Demarcarea
  { c: 'B', poza: 'arata', t: 'Demarcarea înseamnă să scăpăm de apărător ca să putem primi mingea. Pornim într-o parte, apoi schimbăm brusc direcția și tempoul și țâșnim în cealaltă. Arătăm cu mâna unde vrem mingea.', s: { obiecte: DEMARCARE } },
  { c: 'C', poza: 'gandeste', t: 'Adică îl păcălesc pe apărător cu o schimbare de direcție, fără minge!' },
  { c: 'B', q: { text: 'Ce înseamnă demarcarea?', var: ['scap de apărător ca să primesc mingea', 'stau lângă apărător, ascuns', 'ies din teren'], corect: 'scap de apărător ca să primesc mingea', bine: 'Bravo! Un jucător demarcat e un jucător liber.', rau: 'Demarcarea înseamnă să ne desprindem de apărător, ca să putem primi o pasă.' } },

  // Depășirea
  { cap: 2, c: 'B', poza: 'arata', t: 'Depășirea înseamnă să trecem de apărătorul nostru cu mingea. După depășire, avem două alegeri: aruncăm la coș, dacă drumul e liber, sau pasăm unui coleg, dacă vine alt apărător spre noi.', s: { obiecte: PROBA } },
  { c: 'B', poza: 'arata', t: 'Proba are patru părți. Ne oprim într-un timp. Facem o fentă de aruncare: ridicăm mingea ca și cum am arunca, dar nu aruncăm. Când apărătorul se ridică sau sare, driblăm pe lângă el și aruncăm la coș din dribling.', s: { obiecte: cu(PROBA, ['s1', 's2', 's3', 's4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este fenta de aruncare?', var: ['ne prefacem că aruncăm, dar nu aruncăm', 'aruncăm de două ori', 'ne oprim și stăm'], corect: 'ne prefacem că aruncăm, dar nu aruncăm', bine: 'Corect! Apărătorul se ridică, iar noi trecem pe lângă el.', rau: 'Fenta e o păcăleală: ridicăm mingea ca pentru aruncare, dar plecăm în dribling.' } },
  { c: 'B', poza: 'arata', t: 'Atenție la fentă: picioarele nu se mișcă din loc, pentru că încă ținem mingea în mâini. Ne alegem piciorul pivot, iar driblingul pornește înainte ca piciorul pivot să se ridice.', s: { obiecte: cu(PROBA, 's2', { lumina: true }) } },
  { c: 'B', q: { text: 'După oprire, faci fenta și pornești în dribling. Ce trebuie să plece primul?', var: ['mingea, în dribling', 'piciorul pivot'], corect: 'mingea, în dribling', bine: 'Bravo! Altfel ar fi pași.', rau: 'Dacă ridicăm piciorul pivot înainte să plece mingea, facem pași.' } },
  { c: 'B', q: { text: 'Ai depășit apărătorul, dar vine alt apărător spre tine. Ce faci?', var: ['pasez colegului rămas liber', 'arunc oricum, peste el', 'mă opresc și țin mingea'], corect: 'pasez colegului rămas liber', bine: 'Corect! Un coleg rămâne liber când apărătorul lui vine la tine.', rau: 'Când al doilea apărător vine spre noi, colegul lui e liber. Îi pasăm.' } },

  // Recuperarea
  { cap: 3, c: 'B', poza: 'arata', t: 'Nu toate aruncările intră. Recuperarea înseamnă să luăm mingea care sare din panou sau din inel. Urmărim mingea, ne așezăm între adversar și coș, sărim de pe ambele picioare și o prindem cu ambele mâini.', s: { obiecte: RECUP } },
  { c: 'B', poza: 'arata', t: 'După ce am prins-o, o ducem la piept sau deasupra capului, cu coatele puțin în afară, ca să nu ne-o ia nimeni. Apoi aruncăm iar sau pasăm unui coleg.', s: { obiecte: cu(RECUP, 'prind', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum sărim la recuperare?', var: ['de pe ambele picioare', 'de pe un picior, din alergare'], corect: 'de pe ambele picioare', bine: 'Corect! Suntem stabili în aglomerația de sub coș.', rau: 'La recuperare sărim de pe ambele picioare: e mai stabil sub coș.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce facem în atac.', s: { obiecte: [], card: { titlu: '⭐ Atacul individual', randuri: ['Ne răspândim în teren, la 3–4 pași unul de altul', 'Ne demarcăm cu schimbări de direcție și de tempo', 'Oprire, fentă, dribling, aruncare la coș', 'Driblingul pornește înainte să ridicăm piciorul pivot', 'Aruncare ratată? Recuperăm, cu ambele mâini'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ne răspândim în teren și ne demarcăm ca să primim mingea. Proba: oprire, fentă de aruncare, dribling, aruncare la coș din dribling. La recuperare sărim de pe ambele picioare și prindem cu ambele mâini.' });
  return [
    e('Să scăpăm de apărător ca să primim mingea se numește...', null, 'demarcare', ['marcaj', 'pauză']),
    e('Între colegi păstrăm cam...', null, '3–4 pași', ['un deget', '30 de pași']),
    e('Ne prefacem că aruncăm. Asta e o...', null, 'fentă de aruncare', ['aruncare liberă', 'pasă']),
    e('Proba începe cu...', null, 'oprirea', ['aruncarea', 'pauza']),
    e('🙌 Mingea care sare din panou după o ratare o luăm prin...', 'Cum se numește luarea mingii după o aruncare ratată?', 'recuperare', ['depășire', 'demarcare']),
    e('După depășire, dacă vine alt apărător, putem...', null, 'pasa colegului liber', ['ieși din teren', 'sta pe loc']),
  ];
}
