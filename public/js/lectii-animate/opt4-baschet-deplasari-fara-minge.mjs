// Opțional „Educație prin minibaschet”, clasa a IV-a: jocul fără minge: poziția fundamentală (înaltă, medie, joasă),
// alergarea de viteză, schimbarea tempoului și variațiile de ritm, alergarea laterală, schimbările de direcție din alergarea
// normală și laterală, săriturile pe un picior și pe ambele picioare. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-baschet-deplasari-fara-minge', titlu: 'Mișcarea fără minge: alergare laterală, schimbări de direcție, sărituri', icon: '🏃', clasa: 4, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minibaschet-deplasari-fara-minge'] };
export const CAPITOLE = ['Pornim', 'Poziția fundamentală', 'Alergăm', 'Direcție și sărituri', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['poz', '🧍', 'poziția'], ['alg', '🏃', 'alergarea'], ['lat', '↔️', 'lateral'], ['sar', '🦘', 'săritura']], 170, { m: 80 });
const POZITIA = [
  et('p1', '👣 picioarele depărtate cât umerii', 312, 60, '#bbf7d0', 21),
  et('p2', '🦵 genunchii îndoiți, greutatea pe pingele', 312, 125, '#bfdbfe', 21),
  et('p3', '🧍 spatele drept, privirea înainte', 312, 190, '#fde68a', 21),
  et('p4', '🙌 brațele pregătite, ușor îndoite', 312, 255, '#fecaca', 21),
];
const INALTIMI = rand([['ina', '🧍', 'înaltă: genunchii puțin îndoiți'], ['med', '🧎', 'medie: mai îndoiți'], ['jos', '🦆', 'joasă: aproape așezați']], 170, { m: 70 });
const ALERGARI = [
  et('vit', '⚡ alergare de viteză: cât de repede pot', 312, 80, '#fecaca', 21),
  et('tem', '🔁 schimb tempoul: încet → repede → încet', 312, 160, '#fde68a', 21),
  et('lat', '↔️ alergare laterală: pași adăugați', 312, 240, '#bfdbfe', 21),
];
const DIRECTIE = [
  { k: 'j1', e: '🔶', x: 150, y: 120, m: 40 }, { k: 'j2', e: '🔶', x: 312, y: 260, m: 40 }, { k: 'j3', e: '🔶', x: 474, y: 120, m: 40 },
  { k: 'zig', w: '↘ ↗ ↘ zigzag printre jaloane', c: '#ffffff', m: 20, x: 312, y: 350 },
  { k: 'cop', e: '🏃', x: 80, y: 60, m: 50 },
];
const SARITURI = rand([['unu', '🦩', 'pe un picior'], ['doua', '🦘', 'pe ambele picioare']], 170, { m: 100 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. În cea mai mare parte a meciului nu ai mingea în mâini. Atunci alergi, te oprești, te întorci și sari, ca să fii mereu la locul potrivit. Azi învățăm mișcarea fără minge.', s: { obiecte: START } },
  { c: 'B', q: { text: 'Cât timp din meci un jucător nu are mingea?', var: ['cea mai mare parte', 'niciodată', 'doar o secundă'], corect: 'cea mai mare parte', bine: 'Corect! Mingea e una, jucătorii sunt mulți. Mișcarea fără minge contează enorm.', rau: 'Mingea e la un singur jucător odată. Ceilalți se mișcă fără ea, aproape tot meciul.' } },

  // Poziția fundamentală
  { cap: 1, c: 'B', poza: 'arata', t: 'Totul pornește din poziția fundamentală. Picioarele stau depărtate cam cât umerii. Genunchii sunt îndoiți, iar greutatea corpului e pe pingele, partea din față a tălpii.', s: { obiecte: cu(POZITIA, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Spatele rămâne drept, privirea e înainte, iar brațele sunt pregătite, ușor îndoite. Din această poziție putem porni repede în orice direcție.', s: { obiecte: cu(POZITIA, ['p3', 'p4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe ce parte a tălpii stă greutatea în poziția fundamentală?', var: ['pe pingele, în față', 'pe călcâie', 'pe marginea tălpii'], corect: 'pe pingele, în față', bine: 'Bravo! Pe pingele putem porni imediat.', rau: 'Pe călcâie suntem lenți. Greutatea stă pe pingele, partea din față a tălpii.' } },
  { c: 'B', poza: 'arata', t: 'Poziția fundamentală are trei înălțimi. Înaltă, cu genunchii puțin îndoiți, când suntem departe de minge. Medie, cea mai folosită. Joasă, aproape așezați, când apărăm sau protejăm mingea.', s: { obiecte: INALTIMI } },
  { c: 'B', q: { text: 'Când folosim poziția joasă?', var: ['când apărăm sau protejăm mingea', 'când ne odihnim pe bancă', 'când ieșim din teren'], corect: 'când apărăm sau protejăm mingea', bine: 'Corect! Jos suntem stabili și greu de depășit.', rau: 'Poziția joasă o folosim în apărare și când protejăm mingea: suntem mai stabili.' } },

  // Alergăm
  { cap: 2, c: 'B', poza: 'arata', t: 'Alergarea de viteză: corpul ușor aplecat înainte, brațele se mișcă pe lângă corp, alergăm pe pingele. O folosim la contraatac sau când ne întoarcem repede în apărare.', s: { obiecte: cu(ALERGARI, 'vit', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Schimbarea tempoului înseamnă să alergăm când încet, când repede. Variațiile de ritm înseamnă să schimbăm lungimea și repeziciunea pașilor. Așa îl păcălim pe adversar: crede că stăm, iar noi țâșnim!', s: { obiecte: cu(ALERGARI, 'tem', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Adică alerg încet, apoi deodată foarte repede, și scap de adversar!' },
  { c: 'B', q: { text: 'De ce schimbăm tempoul alergării?', var: ['ca să-l păcălim pe adversar', 'ca să ne odihnim tot meciul', 'pentru că așa cere arbitrul'], corect: 'ca să-l păcălim pe adversar', bine: 'Exact! Adversarul nu știe când pornim.', rau: 'Schimbăm tempoul ca adversarul să nu poată ghici când țâșnim.' } },
  { c: 'B', poza: 'arata', t: 'Alergarea laterală se face cu pași adăugați: un picior se duce în lateral, celălalt vine lângă el. Picioarele nu se încrucișează și nu se lovesc. Corpul rămâne jos, cu fața spre joc.', s: { obiecte: cu(ALERGARI, 'lat', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce nu facem cu picioarele la alergarea laterală?', var: ['nu le încrucișăm', 'nu le îndoim deloc', 'nu le mișcăm'], corect: 'nu le încrucișăm', bine: 'Corect! Pașii adăugați nu se încrucișează, așa nu ne împiedicăm.', rau: 'La pașii adăugați picioarele se apropie, dar nu se încrucișează niciodată.' } },

  // Direcție și sărituri
  { cap: 3, c: 'B', poza: 'arata', t: 'Schimbarea de direcție: frânăm pe piciorul din afară, cu genunchiul îndoit, și ne împingem din el spre noua direcție. Dacă vrem să mergem la stânga, frânăm pe piciorul drept.', s: { obiecte: DIRECTIE } },
  { c: 'B', poza: 'arata', t: 'O putem face din alergarea normală sau din alergarea laterală. La ora de sport exersăm în zigzag printre jaloane: alergăm, frânăm, ne împingem, alergăm din nou.', s: { obiecte: cu(DIRECTIE, 'zig', { lumina: true }) } },
  { c: 'B', q: { text: 'Vrei să schimbi direcția spre stânga. Pe ce picior frânezi?', var: ['pe piciorul drept', 'pe piciorul stâng'], corect: 'pe piciorul drept', bine: 'Bravo! Piciorul din afară frânează și împinge spre stânga.', rau: 'Frânăm pe piciorul din afară. Ca să mergem la stânga, frânăm pe dreptul.' } },
  { c: 'B', poza: 'arata', t: 'Săriturile: pe un picior, la aruncarea din alergare; pe ambele picioare, la recuperarea mingii sau la aruncarea de pe loc. Ne desprindem cu brațele în sus și aterizăm pe pingele, cu genunchii îndoiți.', s: { obiecte: SARITURI } },
  { c: 'B', q: { text: 'Pe ce sărim când recuperăm mingea de la panou?', var: ['pe ambele picioare', 'pe un singur picior, cu ochii închiși', 'nu sărim deloc'], corect: 'pe ambele picioare', bine: 'Corect! Pe ambele picioare suntem mai stabili în aer și la aterizare.', rau: 'La recuperare sărim de pe ambele picioare: e mai stabil și mai sigur.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne mișcăm fără minge.', s: { obiecte: [], card: { titlu: '⭐ Mișcarea fără minge', randuri: ['Poziția fundamentală: genunchii îndoiți, greutatea pe pingele', 'Înaltă, medie sau joasă, după fază', 'Schimbăm tempoul ca să scăpăm de adversar', 'Lateral: pași adăugați, fără să încrucișăm picioarele', 'Schimbăm direcția frânând pe piciorul din afară'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În poziția fundamentală genunchii sunt îndoiți și greutatea e pe pingele. Alergarea laterală se face cu pași adăugați, fără să încrucișăm picioarele. Schimbăm direcția frânând pe piciorul din afară.' });
  return [
    e('În poziția fundamentală, picioarele stau depărtate cât...', null, 'umerii', ['o palmă', 'terenul']),
    e('Poziția folosită cel mai des este cea...', null, 'medie', ['culcată', 'pe un picior']),
    e('Alergarea laterală se face cu pași...', null, 'adăugați', ['încrucișați', 'înapoi']),
    e('Alerg încet, apoi deodată repede. Asta e o schimbare de...', null, 'tempo', ['echipă', 'minge']),
    e('Ca să merg la dreapta, frânez pe piciorul...', null, 'stâng', ['drept']),
    e('🦘 La recuperarea mingii sărim pe...', 'Pe ce sărim la recuperarea mingii?', 'ambele picioare', ['un picior', 'mâini']),
  ];
}
