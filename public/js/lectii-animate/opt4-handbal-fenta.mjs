// Opțional Minihandbal, clasa a IV-a: fenta (mișcarea înșelătoare): schimbarea simplă de direcție și schimbarea
// dublă de direcție, cu și fără minge, cu respectarea regulii pașilor. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-handbal-fenta', titlu: 'Fenta: schimbarea simplă și dublă de direcție', icon: '🤾', clasa: 4, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minihandbal-fenta'] };
export const CAPITOLE = ['Pornim', 'Ce e fenta', 'Fenta simplă și fenta dublă', 'Fenta bună', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['ap', '🛡️', 'apărătorul'], ['fen', '🎭', 'fenta'], ['liber', '🥅', 'drum liber']], 170, { m: 90 });
const SEMNE = rand([['pas', '👣', 'un pas'], ['umar', '💪', 'umărul'], ['priv', '👀', 'privirea'], ['minge', '🤾', 'mingea']], 170, { m: 70 });
const SIMPLA = [
  ob('ap', '🛡️', 'apărătorul', 312, 110, 70),
  ob('at', '🏃', 'eu', 312, 300, 70),
  et('f', '1. arăt spre stânga ⬅', 150, 210, '#fde68a', 20),
  et('p', '2. plec spre dreapta ➡', 474, 210, '#bbf7d0', 20),
];
const DUBLA = [
  ob('ap', '🛡️', 'apărătorul', 312, 110, 70),
  ob('at', '🏃', 'eu', 312, 300, 70),
  et('f1', '1. arăt dreapta ➡', 474, 180, '#fde68a', 20),
  et('f2', '2. arăt stânga ⬅', 150, 180, '#fde68a', 20),
  et('p', '3. plec dreapta ➡', 474, 250, '#bbf7d0', 20),
];
const BUNA = [
  et('a', 'aproape de apărător, nu de departe', 312, 80, '#bfdbfe', 20),
  et('b', 'mișcarea de fentă: scurtă, dar convingătoare', 312, 145, '#bfdbfe', 20),
  et('c', 'plecarea: explozivă', 312, 210, '#bfdbfe', 20),
  et('d', 'pasul de fentă se numără la cei trei pași', 312, 275, '#fecaca', 20),
  et('e', 'fără împins: trec pe lângă apărător, nu prin el', 312, 340, '#fecaca', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Ai văzut cum un jucător îl lasă pe apărător în urmă, fără să-l atingă? Folosește o fentă. Azi învățăm fenta cu schimbare simplă și cu schimbare dublă de direcție.', s: { obiecte: START } },

  // Ce e fenta
  { cap: 1, c: 'B', poza: 'arata', t: 'Fenta este o mișcare înșelătoare: îi arăți apărătorului că pleci într-o parte, iar el se mută acolo. Tu pleci repede în cealaltă parte, pe drumul rămas liber.' },
  { c: 'B', poza: 'arata', t: 'Cu ce îl păcălim? Cu un pas într-o parte, cu umărul, cu privirea sau cu mingea, pe care o ducem ca și cum am pasa. Fenta e voie: face parte din joc, nu e o înșelăciune urâtă.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Ce este fenta?', var: ['o mișcare care îl păcălește pe apărător', 'o greșeală de regulament', 'o pasă înapoi la portar'], corect: 'o mișcare care îl păcălește pe apărător', bine: 'Corect! Arăți într-o parte și pleci în cealaltă.', rau: 'Fenta e o mișcare înșelătoare: arăți într-o parte și pleci în cealaltă.' } },

  // Fenta simplă
  { cap: 2, c: 'B', poza: 'arata', t: 'Fenta cu schimbare simplă de direcție: facem un pas hotărât spre stânga, cu umărul și privirea tot acolo. Apărătorul se mută spre stânga. Imediat împingem din piciorul stâng și plecăm spre dreapta.', s: { obiecte: SIMPLA } },
  { c: 'B', poza: 'arata', t: 'Pasul de fentă e scurt, ca să ne putem întoarce repede din el. Genunchii sunt îndoiți, iar greutatea corpului rămâne deasupra piciorului care împinge.', s: { obiecte: cu(SIMPLA, ['f', 'p'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ai făcut fenta spre stânga. Încotro pleci?', var: ['spre dreapta', 'tot spre stânga', 'înapoi, spre poarta mea'], corect: 'spre dreapta', bine: 'Corect! Pleci pe partea pe care a lăsat-o liberă apărătorul.', rau: 'După fenta spre stânga, pleci spre dreapta, pe drumul rămas liber.' } },

  // Fenta dublă
  { c: 'B', poza: 'arata', t: 'Uneori apărătorul nu se lasă păcălit de o singură fentă. Atunci facem fenta cu schimbare dublă de direcție: arătăm spre dreapta, apoi spre stânga, și plecăm până la urmă tot spre dreapta.', s: { obiecte: DUBLA } },
  { c: 'B', poza: 'arata', t: 'Apărătorul crede că a ghicit a doua mișcare și se mută spre stânga. Noi am ales însă prima direcție. Fenta dublă cere mișcări și mai rapide și mai mult echilibru.', s: { obiecte: cu(DUBLA, ['f2', 'p'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci la fenta dublă păcălesc de două ori, și apărătorul nu mai știe pe unde trec!' },
  { c: 'B', q: { text: 'Câte mișcări înșelătoare are fenta dublă înainte de plecare?', var: ['două', 'una', 'zece'], corect: 'două', bine: 'Bravo! Două schimbări de direcție, apoi plecarea.', rau: 'Fenta dublă are două mișcări înșelătoare: într-o parte, în cealaltă, apoi plecarea.' } },

  // Fenta bună
  { cap: 3, c: 'B', poza: 'arata', t: 'O fentă bună se face aproape de apărător, la un pas sau doi de el. De departe, el are timp să se întoarcă. Mișcarea de fentă e scurtă, dar convingătoare, iar plecarea e explozivă.', s: { obiecte: cu(BUNA, ['a', 'b', 'c'], { lumina: true }) } },
  { c: 'B', q: { text: 'De unde facem fenta?', var: ['aproape de apărător', 'foarte departe de el', 'de lângă bancă'], corect: 'aproape de apărător', bine: 'Corect! De aproape, el nu mai are timp să se întoarcă.', rau: 'Fenta se face aproape de apărător, ca să nu aibă timp să se întoarcă.' } },
  { c: 'B', poza: 'arata', t: 'Cu mingea în mână, pasul de fentă se numără printre cei trei pași. De aceea gândim dinainte câți pași mai avem. Și trecem pe lângă apărător, nu prin el: nu-l împingem cu umărul sau cu mâna.', s: { obiecte: cu(BUNA, ['d', 'e'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cu mingea în mână, pasul de fentă se numără la cei trei pași?', var: ['da', 'nu', 'doar la fenta dublă'], corect: 'da', bine: 'Corect! Fiecare pas cu mingea în mână se numără.', rau: 'Da. Orice pas cu mingea în mână se numără, inclusiv pasul de fentă.' } },
  { c: 'B', q: { text: 'Ai trecut de apărător cu o fentă. Ce faci mai departe?', var: ['arunc la poartă sau pasez repede', 'mă opresc să mă bucur', 'aștept apărătorul'], corect: 'arunc la poartă sau pasez repede', bine: 'Bravo! Folosim imediat avantajul câștigat.', rau: 'După fentă folosim repede avantajul: aruncare la poartă sau pasă.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte fenta.', s: { obiecte: [], card: { titlu: '⭐ Fenta', randuri: ['Arăt într-o parte, plec în cealaltă', 'Fenta simplă: o schimbare de direcție', 'Fenta dublă: două schimbări, apoi plecarea', 'Aproape de apărător; plecare explozivă', 'Pasul de fentă se numără; nu împing apărătorul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fenta e o mișcare înșelătoare. La fenta simplă arătăm într-o parte și plecăm în cealaltă. La fenta dublă arătăm într-o parte, apoi în cealaltă, și plecăm în prima. O facem aproape de apărător, fără să-l împingem, și numărăm pașii.' });
  return [
    e('Fenta se mai numește mișcare...', null, 'înșelătoare', ['interzisă', 'de odihnă']),
    e('Fenta spre dreapta, apoi plec spre...', null, 'stânga', ['dreapta', 'tavan']),
    e('Fenta dublă are... mișcări înșelătoare.', 'Câte mișcări înșelătoare are fenta dublă?', 'două', ['zero', 'cinci']),
    e('Fenta o facem... de apărător.', 'De unde facem fenta?', 'aproape', ['foarte departe', 'în spatele']),
    e('🎭 Apărătorul îl păcălim cu pasul, umărul, privirea sau...', 'Cu ce mai putem păcăli apărătorul?', 'mingea', ['fluierul', 'tabela de scor']),
    e('Pe lângă apărător trecem...', null, 'fără să-l împingem', ['împingându-l', 'trăgându-l de tricou']),
  ];
}
