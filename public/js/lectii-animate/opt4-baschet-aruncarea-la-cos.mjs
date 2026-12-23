// Opțional „Educație prin minibaschet”, clasa a IV-a: aruncările la coș: de pe loc, cu o mână de deasupra capului;
// din dribling, cu o mână de deasupra capului (mâna îndemânatică, opțional și cea neîndemânatică); din alergare;
// criteriile: prinderea mingii, executarea celor două pășiri, respectarea regulii pașilor. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-baschet-aruncarea-la-cos', titlu: 'Aruncarea la coș din dribling și din alergare: cele două pășiri', icon: '🏀', clasa: 4, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minibaschet-aruncarea-la-cos'] };
export const CAPITOLE = ['Pornim', 'De pe loc', 'Cele două pășiri', 'Din dribling și din alergare', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = [
  { k: 'cos', e: '🥅', l: 'coșul', x: 500, y: 110, m: 80 },
  { k: 'cop', e: '⛹️', x: 160, y: 230, m: 100 },
  { k: 'arc', w: '⤴ mingea urcă în arc și intră de sus', c: '#ffffff', m: 18, x: 330, y: 70 },
];
const DE_PE_LOC = [
  et('l1', '👣 picioarele cât umerii, genunchii îndoiți', 312, 55, '#bbf7d0', 20),
  et('l2', '🖐️ mingea pe degete; cotul sub minge, spre coș', 312, 120, '#bfdbfe', 20),
  et('l3', '🤚 cealaltă mână doar sprijină mingea, din lateral', 312, 185, '#fde68a', 20),
  et('l4', '⬆️ întindem picioarele și brațul, încheietura se îndoaie', 312, 250, '#fecaca', 20),
];
const PASIRI = [
  { k: 'p1', w: '1️⃣ dreptul: prind mingea', box: true, bg: '#bfdbfe', m: 22, x: 140, y: 230 },
  { k: 'p2', w: '2️⃣ stângul: mă desprind', box: true, bg: '#bbf7d0', m: 22, x: 330, y: 170 },
  { k: 'p3', w: '⬆️ arunc cu dreapta', box: true, bg: '#fde68a', m: 22, x: 500, y: 100 },
  { k: 'cos', e: '🥅', x: 560, y: 40, m: 50 },
];
const PANOU = rand([['pan', '🟥', 'ținta: colțul de sus al pătratului de pe panou'], ['gen', '🦵', 'genunchiul mâinii care aruncă urcă']], 170, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Coșul este scopul jocului! Azi învățăm să aruncăm de pe loc, dar și din dribling și din alergare, cu cele două pășiri, fără să încălcăm regula pașilor.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'O aruncare bună face mingea să urce în arc și să cadă în coș de sus. O minge trimisă drept, fără arc, lovește des inelul.', s: { obiecte: cu(START, 'arc', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum zboară mingea la o aruncare bună?', var: ['în arc, ca să intre de sus', 'drept, pe lângă inel', 'pe jos, spre panou'], corect: 'în arc, ca să intre de sus', bine: 'Corect! Mingea care cade de sus are mai mult loc să intre.', rau: 'Mingea trimisă drept lovește inelul. O trimitem în arc, ca să cadă în coș.' } },

  // De pe loc
  { cap: 1, c: 'B', poza: 'arata', t: 'Aruncarea de pe loc, cu o mână de deasupra capului. Picioarele sunt depărtate cât umerii, genunchii ușor îndoiți. Mingea stă pe degetele mâinii care aruncă, iar cotul e sub minge, îndreptat spre coș.', s: { obiecte: cu(DE_PE_LOC, ['l1', 'l2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cealaltă mână doar sprijină mingea din lateral; ea nu aruncă. Ne uităm la inel, întindem picioarele și brațul în sus, iar la final încheietura se îndoaie spre coș, ca și cum am pune mâna în coș.', s: { obiecte: cu(DE_PE_LOC, ['l3', 'l4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde stă cotul brațului care aruncă?', var: ['sub minge, spre coș', 'departe, în lateral', 'lipit de burtă, jos'], corect: 'sub minge, spre coș', bine: 'Bravo! Cotul arată drumul mingii.', rau: 'Dacă cotul fuge în lateral, mingea pleacă strâmb. Cotul stă sub minge, spre coș.' } },
  { c: 'B', q: { text: 'Ce face mâna care nu aruncă?', var: ['doar sprijină mingea din lateral', 'împinge și ea mingea spre coș'], corect: 'doar sprijină mingea din lateral', bine: 'Corect! Aruncă o singură mână.', rau: 'Dacă împing ambele mâini, mingea pleacă strâmb. Cealaltă mână doar sprijină.' } },

  // Cele două pășiri
  { cap: 2, c: 'B', poza: 'arata', t: 'Când aruncăm din mișcare, avem voie la două pășiri cu mingea în mâini. Pentru mâna dreaptă: prindem mingea pe pasul cu dreptul, apoi pășim cu stângul și ne desprindem de pe el, aruncând cu dreapta.', s: { obiecte: PASIRI } },
  { c: 'C', poza: 'bucuros', t: 'Dreptul, stângul, sus! Așa țin minte cele două pășiri.' },
  { c: 'B', poza: 'arata', t: 'Pentru mâna stângă e invers: prindem pe stângul, pășim cu dreptul și ne desprindem de pe el. Deci ne desprindem mereu de pe piciorul opus mâinii care aruncă.', s: { obiecte: cu(PASIRI, 'p2', { lumina: true }) } },
  { c: 'B', q: { text: 'Arunci cu mâna dreaptă. De pe ce picior te desprinzi?', var: ['de pe stângul', 'de pe dreptul', 'de pe ambele'], corect: 'de pe stângul', bine: 'Corect! Dreptul, stângul, sus.', rau: 'La aruncarea cu dreapta ne desprindem de pe piciorul opus, stângul.' } },
  { c: 'B', poza: 'arata', t: 'Regula pașilor: după ce prindem mingea, nu putem face mai mult de două pășiri până o aruncăm sau o pasăm. Un al treilea pas înseamnă pași, iar mingea trece la adversari.' },
  { c: 'B', q: { text: 'Câte pășiri ai voie să faci cu mingea în mâini, la aruncarea din mișcare?', var: ['două', 'trei', 'câte vreau'], corect: 'două', bine: 'Bravo! A treia ar fi pași.', rau: 'Avem voie la două pășiri. Al treilea pas e o abatere: pași.' } },

  // Din dribling și din alergare
  { cap: 3, c: 'B', poza: 'arata', t: 'Din dribling: driblăm spre coș, prindem mingea pe primul pas, facem a doua pășire și ne desprindem. Genunchiul de pe partea mâinii care aruncă urcă în sus, iar mingea pleacă de deasupra capului.', s: { obiecte: PANOU } },
  { c: 'B', poza: 'arata', t: 'Din alergare: primim o pasă în timp ce alergăm, o prindem pe primul pas și facem tot cele două pășiri. Venind din lateral, țintim panoul: colțul de sus al pătratului desenat pe el, iar mingea ricoșează în coș.', s: { obiecte: cu(PANOU, 'pan', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde țintim când venim din lateral la aruncarea din dribling?', var: ['colțul de sus al pătratului de pe panou', 'mijlocul inelului, drept', 'partea de jos a panoului'], corect: 'colțul de sus al pătratului de pe panou', bine: 'Corect! Mingea lovește panoul și cade în coș.', rau: 'Din lateral folosim panoul: țintim colțul de sus al pătratului desenat pe el.' } },
  { c: 'B', poza: 'arata', t: 'Începem cu mâna îndemânatică. Când merge bine, încercăm și cu mâna neîndemânatică, de pe cealaltă parte a coșului. Și aterizăm pe ambele picioare, cu genunchii îndoiți, fără să ne agățăm de coș.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum aruncăm la coș.', s: { obiecte: [], card: { titlu: '⭐ Aruncarea la coș', randuri: ['Cotul sub minge, încheietura se îndoaie spre coș', 'Cealaltă mână doar sprijină', 'Două pășiri: pentru dreapta, dreptul, stângul, sus', 'Al treilea pas înseamnă pași', 'Din lateral, țintim colțul pătratului de pe panou'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'De pe loc: cotul sub minge, cealaltă mână doar sprijină, încheietura se îndoaie spre coș. Din mișcare avem voie la două pășiri; pentru mâna dreaptă: dreptul, stângul, sus. Al treilea pas înseamnă pași.' });
  return [
    e('La aruncarea de pe loc, mingea stă pe...', null, 'degete', ['palmă, lipită', 'cot']),
    e('La aruncarea din dribling avem voie la...', null, 'două pășiri', ['cinci pași', 'niciun pas']),
    e('Pentru mâna stângă, ne desprindem de pe piciorul...', null, 'drept', ['stâng']),
    e('Un al treilea pas cu mingea în mâini înseamnă...', null, 'pași', ['coș', 'fault']),
    e('🥅 Mingea aruncată bine zboară...', 'Cum zboară mingea aruncată bine?', 'în arc', ['drept, fără arc', 'pe jos']),
    e('La final, încheietura mâinii care aruncă se îndoaie spre...', null, 'coș', ['tavan', 'spate']),
  ];
}
