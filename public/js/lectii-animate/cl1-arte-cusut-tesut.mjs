// Arte vizuale și abilități practice, clasa I: coasem un nasture cu ac gros, bont, lângă un adult;
// țesem un covoraș din benzi de hârtie (pe deasupra, pe dedesubt), ca la războiul de țesut. Profesor: Penso.
import { FINAL, rand, randCuv, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-arte-cusut-tesut', titlu: 'Coasem un nasture și țesem din hârtie', icon: '🪡', clasa: 1, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['1-arte-cusut-tesut'] };
export const CAPITOLE = ['Pornim', 'Pregătim', 'Coasem nasturele', 'Țesem', 'Regula'];

// un covoraș țesut: pătrățele în două culori, alternând ca tabla de șah
const covoras = [];
for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) covoras.push({ k: `t${r}${c}`, e: (r + c) % 2 ? '🟨' : '🟦', x: 182 + c * 52, y: 72 + r * 52, m: 46 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi facem două lucruri de meșter: coasem un nasture și țesem un covoraș din benzi de hârtie.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru cusut folosim un ac gros, cu vârful bont, de plastic sau de metal. Lucrăm doar când un adult stă lângă noi.', s: { obiecte: rand([['ac', '🪡', 'ac bont'], ['ata', '🧵', 'ață'], ['nasture', '🔘', 'nasture']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Nasturele are două sau patru găuri. Îl coasem pe o bucată de pânză rară sau pe un carton cu găurele, prinse bine.' },
  { c: 'B', poza: 'arata', t: 'Adultul ne ajută să trecem ața prin urechea acului. La capătul lung al aței facem un nod, ca să nu iasă prin pânză.' },
  { c: 'B', q: { text: 'Cu ce fel de ac coasem noi?', var: ['gros, cu vârf bont', 'subțire și ascuțit', 'fără ureche'], corect: 'gros, cu vârf bont', bine: 'Corect! Acul bont nu ne înțeapă.', rau: 'Copiii folosesc un ac gros, cu vârful bont, lângă un adult.' } },
  { c: 'B', q: { text: 'De ce facem nod la capătul aței?', var: ['să nu iasă ața', 'să fie frumos', 'să se rupă'], corect: 'să nu iasă ața', bine: 'Bravo! Nodul oprește ața în pânză.', rau: 'Nodul ține ața, ca să nu iasă prin pânză.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pas cu pas: trecem acul de pe dos și ieșim pe față prin prima gaură. Apoi intrăm prin a doua gaură și ieșim iar pe dos.', s: { obiecte: coloanaCuv([['n1', '1. Ies pe față prin gaura 1'], ['n2', '2. Intru prin gaura 2'], ['n3', '3. Repet de 4 ori'], ['n4', '4. Fac nod pe dos']], 90) } },
  { c: 'B', poza: 'arata', t: 'Repetăm de patru ori, ca nasturele să fie prins bine. La final facem un nod pe dos, iar adultul taie ața.' },
  { c: 'C', poza: 'bucuros', t: 'Am cusut un nasture la haina ursulețului de pluș!', s: { obiecte: [{ k: 'urs', e: '🧸', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Ce facem după ce am cusut de patru ori?', var: ['un nod pe dos', 'o gaură nouă', 'un desen'], corect: 'un nod pe dos', bine: 'Corect! Nodul de pe dos ține nasturele.', rau: 'La final facem un nod pe dos.' } },
  { c: 'B', poza: 'arata', t: 'Acul nu îl punem în gură și nu îl lăsăm pe masă. Îl înfigem într-o pernuță pentru ace.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum țesem. Îndoim o foaie colorată și tăiem fâșii de la îndoitură, fără să ajungem la margine. Foaia rămâne întreagă, cu tăieturi ca niște gratii.' },
  { c: 'B', poza: 'arata', t: 'Luăm o bandă de altă culoare și o trecem pe rând: pe deasupra, pe dedesubt, pe deasupra, pe dedesubt.', s: { obiecte: randCuv([['b1', 'sus'], ['b2', 'jos'], ['b3', 'sus'], ['b4', 'jos'], ['b5', 'sus']], 150, { m: 26 }) } },
  { c: 'B', q: { text: 'Prima bandă a început pe deasupra. Cum începe a doua?', var: ['pe dedesubt', 'tot pe deasupra', 'nu contează'], corect: 'pe dedesubt', bine: 'Bravo! Așa benzile se țin una pe alta.', rau: 'Banda următoare începe invers: pe dedesubt.' } },
  { c: 'B', poza: 'bucuros', t: 'Banda următoare o începem invers. Așa apare un model ca tabla de șah. Covorașul e gata!', s: { obiecte: covoras } },
  { c: 'B', poza: 'arata', t: 'Așa lucrează și țesătoarele la războiul de țesut, cu fire de lână. Din ele ies covoare, ștergare și pânză.', s: { obiecte: rand([['lana', '🧶', 'lână'], ['covor', '🟥', 'covor']], 150, { m: 90 }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: coasem cu acul bont, doar lângă un adult. Țesem trecând banda pe deasupra și pe dedesubt.', s: { obiecte: [], card: { titlu: '⭐ Cusut și țesut', randuri: ['Ac bont, cu un adult lângă mine', 'Nod la capăt · cos de 4 ori · nod pe dos', 'Țes: pe deasupra, pe dedesubt'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Acul copiilor e gros și bont. Facem nod la capătul aței. La țesut, banda trece pe deasupra, apoi pe dedesubt.' });
  return [
    e('🪡 Acul pentru copii are vârful...', 'Cum este vârful acului pentru copii?', 'bont', ['ascuțit', 'tăios']),
    e('Ca ața să nu iasă prin pânză, facem la capăt...', null, 'un nod', ['o gaură', 'un desen']),
    e('🔘 Nasturele are de obicei două sau...', 'Nasturele are de obicei două sau câte găuri?', 'patru găuri', ['zece găuri', 'nicio gaură']),
    e('La țesut, banda trece pe deasupra, apoi...', null, 'pe dedesubt', ['tot pe deasupra', 'pe lângă']),
    e('Când nu lucrăm, acul îl punem în...', null, 'pernuța de ace', ['gură', 'buzunar']),
    e('🧶 Covoarele se țes la...', 'Unde se țes covoarele?', 'războiul de țesut', ['mașina de spălat', 'cuptor']),
  ];
}
