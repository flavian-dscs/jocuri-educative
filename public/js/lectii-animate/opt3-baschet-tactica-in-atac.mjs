// Opțional „Educație prin minibaschet”, clasa a III-a: acțiuni tactice individuale în atac: ocuparea locului în
// teren după reguli de spațiu și timp (ne răspândim, nu ne îngrămădim lângă minge, ne mișcăm la timp); demarcarea
// pentru a primi mingea (schimbăm direcția și viteza, cerem mingea cu mâna); depășirea apărătorului și apoi aruncarea
// la coș sau pasa; recuperarea mingii după aruncarea nereușită, proprie sau a coechipierilor. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-baschet-tactica-in-atac', titlu: 'Cum atacăm: loc, demarcare, depășire', icon: '🧠', clasa: 3, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minibaschet-tactica-in-atac'] };
export const CAPITOLE = ['Locul în teren', 'Demarcarea', 'Depășirea', 'Recuperarea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const INGRAMADIT = [
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `g${i}`, e: i % 2 ? '👧' : '🧒', m: 46, x: 140 + (i % 3) * 30, y: 160 + Math.floor(i / 3) * 40 })),
  { k: 'mg', e: '🏀', m: 30, x: 170, y: 250 },
  et('rau', 'îngrămădiți: greu de pasat', 160, 330, '#fee2e2', 19),
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `r${i}`, e: i % 2 ? '👧' : '🧒', m: 46, x: [380, 560, 470, 380, 560][i], y: [110, 110, 190, 270, 270][i] })),
  et('bine', 'răspândiți: loc pentru pase', 470, 330, '#dcfce7', 19),
];
const DEMARCARE = [
  { k: 'ap', e: '🛡️', l: 'apărătorul', m: 60, x: 240, y: 180 },
  { k: 'eu', e: '🏃', l: 'eu', m: 70, x: 330, y: 250 },
  { k: 'v', w: '↩ schimb direcția și viteza', c: '#ffffff', m: 20, x: 420, y: 330 },
  { k: 'mana', e: '🙋', l: 'cer mingea cu mâna', m: 70, x: 470, y: 160 },
  { k: 'col', e: '👧', l: 'colegul cu mingea', m: 60, x: 90, y: 120 },
];
const DEPASIRE = coloanaCuv([['d1', 'trec de apărător prin dribling'], ['d2', 'drum liber spre coș? → arunc'], ['d3', 'un alt apărător îmi iese în cale? → pasez colegului liber']], 100, { m: 20, bg: '#e0f2fe' }, 90);
const RECUPERARE = [
  { k: 'cos', e: '🗑️', m: 70, x: 312, y: 80 },
  { k: 'mg', e: '🏀', m: 40, x: 380, y: 140 },
  { k: 'r1', e: '🧒', l: 'merg spre coș', m: 60, x: 200, y: 240 },
  { k: 'r2', e: '👧', l: 'sar și prind cu ambele mâini', m: 60, x: 430, y: 240 },
  et('pr', 'mingea la piept, bine strânsă: o protejez', 312, 345, '#fef3c7', 19),
];

export const PASI = [
  // Locul în teren
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un atac bun nu înseamnă doar un jucător rapid. Azi învățăm să ne gândim în atac: unde stăm, cum ne eliberăm, cum trecem de apărător și ce facem când mingea nu intră.' },
  { c: 'B', poza: 'arata', t: 'Prima regulă de spațiu: nu ne îngrămădim lângă minge. Ne răspândim în teren, la câțiva pași unii de alții. Așa avem loc de pase, iar un apărător nu poate păzi doi jucători deodată.', s: { obiecte: INGRAMADIT } },
  { c: 'B', poza: 'arata', t: 'Regula de timp: ne mișcăm la momentul potrivit. Nu stăm prea mult în același loc și nu alergăm toți deodată spre minge. Fiecare are locul lui și îl ocupă la timp.' },
  { c: 'B', q: { text: 'De ce ne răspândim în teren, în atac?', var: ['ca să avem loc pentru pase', 'ca să nu mai primim mingea', 'ca să ne odihnim'], corect: 'ca să avem loc pentru pase', bine: 'Corect! Jucătorii răspândiți primesc ușor mingea.', rau: 'Ne răspândim ca să avem loc pentru pase și să nu ne încurcăm.' }, s: { obiecte: cu(INGRAMADIT, 'bine', { lumina: true }) } },

  // Demarcarea
  { cap: 1, c: 'B', poza: 'arata', t: 'Demarcarea înseamnă să scapi de apărătorul tău ca să poți primi mingea. Schimbi direcția și viteza: pornești într-o parte, apoi te întorci brusc și alergi spre locul liber.', s: { obiecte: cu(DEMARCARE, ['ap', 'eu', 'v'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când ești liber, ceri mingea: ridici mâna, te uiți la colegul cu mingea și poți spune scurt „Aici!”. Colegul vede că ești pregătit și îți pasează.', s: { obiecte: cu(DEMARCARE, 'mana', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu stau pe loc să aștept mingea, ci mă mișc ca să fiu liber!' },
  { c: 'B', q: { text: 'Ce este demarcarea?', var: ['mă eliberez de apărător ca să primesc mingea', 'stau lipit de apărătorul meu', 'mă ascund după coechipieri'], corect: 'mă eliberez de apărător ca să primesc mingea', bine: 'Corect! Demarcarea ne face liberi pentru pasă.', rau: 'Demarcarea înseamnă să scapi de apărător ca să primești mingea.' } },
  { c: 'B', q: { text: 'Cum îi arăți colegului că ești liber?', var: ['ridic mâna și mă uit la el', 'mă întorc cu spatele', 'stau ascuns după un adversar'], corect: 'ridic mâna și mă uit la el', bine: 'Bravo! Mâna ridicată spune: „Pasează-mi!”', rau: 'Ridicăm mâna și ne uităm la colegul cu mingea.' } },

  // Depășirea
  { cap: 2, c: 'B', poza: 'arata', t: 'Depășirea înseamnă să treci de apărător, de obicei prin dribling. După ce ai trecut, privești: dacă drumul spre coș e liber, arunci. Dacă îți iese în cale alt apărător, pasezi unui coleg liber.', s: { obiecte: DEPASIRE } },
  { c: 'B', poza: 'arata', t: 'Un jucător bun nu încearcă să treacă singur de toți. Când un coleg e mai liber sau mai aproape de coș, îi dăm lui mingea. Așa înscrie echipa.' },
  { c: 'B', q: { text: 'Ai trecut de apărătorul tău, dar îți iese în cale alt apărător. Ce faci?', var: ['pasez unui coleg liber', 'încerc să trec singur de toți', 'mă opresc și țin mingea'], corect: 'pasez unui coleg liber', bine: 'Corect! Colegul liber are o aruncare mai ușoară.', rau: 'Când drumul se închide, pasăm unui coleg liber.' } },

  // Recuperarea
  { cap: 3, c: 'B', poza: 'arata', t: 'Nu toate aruncările intră. Când mingea sare din inel sau din panou, o recuperăm: mergem spre coș, urmărim mingea cu privirea și ne pregătim să sărim.', s: { obiecte: cu(RECUPERARE, ['r1', 'mg'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Sărim și prindem mingea cu ambele mâini, apoi o aducem la piept și o ținem bine strânsă, ca s-o protejăm, fără să lovim pe cineva cu coatele. Recuperăm și după aruncarea noastră, și după aruncarea unui coechipier.', s: { obiecte: cu(RECUPERARE, ['r2', 'pr'], { lumina: true }) } },
  { c: 'B', q: { text: 'Aruncarea colegului n-a intrat. Ce faci?', var: ['merg spre coș să recuperez mingea', 'mă supăr și stau pe loc', 'plec spre bancă'], corect: 'merg spre coș să recuperez mingea', bine: 'Corect! O minge recuperată e încă o șansă de coș.', rau: 'Mergem spre coș și încercăm să recuperăm mingea.' } },
  { c: 'B', q: { text: 'Cum ții mingea recuperată?', var: ['la piept, cu ambele mâini', 'cu o mână, sus, deasupra capului', 'pe podea, lângă picior'], corect: 'la piept, cu ambele mâini', bine: 'Bravo! Așa nimeni nu ți-o poate lua ușor.', rau: 'Mingea recuperată o ținem la piept, cu ambele mâini.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum atacăm.', s: { obiecte: [], card: { titlu: '⭐ Cum atacăm', randuri: ['Ne răspândim, nu ne îngrămădim', 'Ne mișcăm la timp, fiecare la locul lui', 'Demarcarea: scap de apărător, cer mingea', 'Depășesc, apoi arunc sau pasez', 'Mingea n-a intrat? Merg să o recuperez'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În atac ne răspândim, ne demarcăm ca să primim mingea, depășim apărătorul, apoi aruncăm sau pasăm colegului liber. După o aruncare ratată, mergem să recuperăm mingea.' });
  return [
    e('În atac, jucătorii stau...', null, 'răspândiți în teren', ['toți lângă minge', 'toți sub un coș']),
    e('Ca să mă demarc, schimb...', null, 'direcția și viteza', ['tricoul', 'mingea cu alta']),
    e('După depășire, cu drum liber spre coș...', null, 'arunc la coș', ['mă opresc', 'țin mingea pe loc']),
    e('Mingea care sare din inel o...', null, 'recuperăm', ['lăsăm să plece', 'lovim cu piciorul']),
    e('Cer mingea ridicând...', null, 'mâna', ['piciorul', 'banca']),
    e('Un jucător bun în atac...', null, 'pasează colegului mai liber', ['nu pasează niciodată', 'stă mereu pe loc']),
  ];
}
