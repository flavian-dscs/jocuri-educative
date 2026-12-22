// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a III-a: Obiectivele de Dezvoltare Durabilă.
// Ce înseamnă dezvoltare durabilă; cele 17 obiective stabilite de țările lumii; câteva exemple pe înțelesul
// copiilor; cum privim un film documentar despre ele; ce poate face un copil. Profesor: Bufi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-design-dezvoltare-durabila', titlu: 'Obiectivele de Dezvoltare Durabilă', icon: '🌍', clasa: 3, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-design-thinking-obiectivele-dezvoltarii-durabile'] };
export const CAPITOLE = ['Pornim', 'Ce e durabil', 'Cele 17 obiective', 'Filmul documentar', 'Ce pot face eu', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const OAMENI = coloanaCuv([['o1', '🍞 Foamete zero'], ['o2', '🩺 Sănătate și bunăstare'], ['o3', '📚 Educație de calitate'], ['o4', '💧 Apă curată pentru toți']], 80, { m: 24, bg: '#bfdbfe' }, 70);
const NATURA = coloanaCuv([['n1', '♻️ Consum responsabil'], ['n2', '🌡️ Acțiune pentru climă'], ['n3', '🐟 Viața în apă'], ['n4', '🌳 Viața pe uscat']], 80, { m: 24, bg: '#bbf7d0' }, 70);
const COPIL = rand([['c1', '🚰', 'închid robinetul'], ['c2', '📚', 'am grijă de cărți'], ['c3', '♻️', 'sortez deșeurile'], ['c4', '🌱', 'plantez și îngrijesc']], 150, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi, bufnița care știe multe. Azi aflăm despre un plan mare, făcut de țările lumii, ca să avem grijă de oameni și de planetă.', s: { obiecte: [{ k: 'glob', e: '🌍', x: 312, y: 150, m: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Un plan pentru toată planeta? Și ce treabă am eu cu el?' },
  { c: 'B', poza: 'bucuros', t: 'Ai mai multă treabă decât crezi! La finalul lecției vei vedea că și un copil poate ajuta.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Dezvoltare durabilă înseamnă să trăim bine azi, fără să stricăm lumea pentru copiii de mâine. Durabil înseamnă ceva care ține mult timp.', s: { obiecte: [{ k: 'azi', e: '🧒', l: 'noi, azi', x: 170, y: 140, m: 100 }, { k: 'sag', e: '➡️', x: 312, y: 140, m: 70 }, { k: 'maine', e: '👶', l: 'copiii de mâine', x: 454, y: 140, m: 100 }, et('dur', 'durabil = care ține mult timp', 312, 300, '#fde68a', 26)] } },
  { c: 'B', poza: 'arata', t: 'Gândește-te la un pom cu mere. Dacă tăiem tot pomul ca să luăm merele, anul viitor nu mai avem nimic. Dacă avem grijă de pom, ne dă mere în fiecare an.', s: { obiecte: [{ k: 'pom', e: '🌳', x: 200, y: 140, m: 130 }, { k: 'mar', e: '🍎', x: 430, y: 140, m: 100 }, et('an', 'grijă azi → mere și mâine', 312, 300, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Ce înseamnă dezvoltare durabilă?', var: ['să trăim bine azi și să lăsăm o lume bună pentru mâine', 'să folosim tot acum, repede', 'să construim cât mai multe magazine'], corect: 'să trăim bine azi și să lăsăm o lume bună pentru mâine', bine: 'Corect! Ne gândim și la noi, și la copiii care vin după noi.', rau: 'Dacă folosim tot acum, nu mai rămâne nimic pentru mâine. Durabil înseamnă să avem grijă și de viitor.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Țările lumii s-au adunat la Organizația Națiunilor Unite și au stabilit împreună șaptesprezece obiective. Le numim Obiectivele de Dezvoltare Durabilă.', s: { obiecte: [et('nr', '17 obiective', 312, 110, '#fde68a', 40), et('odd', 'ODD = Obiectivele de Dezvoltare Durabilă', 312, 240, '#bfdbfe', 22)] } },
  { c: 'B', poza: 'arata', t: 'Unele obiective sunt despre oameni: nimeni să nu sufere de foame, toți să fie sănătoși, toți copiii să meargă la o școală bună și toți să aibă apă curată.', s: { obiecte: OAMENI } },
  { c: 'B', poza: 'arata', t: 'Altele sunt despre planetă: să folosim lucrurile cu grijă, să protejăm clima, să avem grijă de viața din ape și de pădurile și animalele de pe uscat.', s: { obiecte: NATURA } },
  { c: 'C', poza: 'gandeste', t: 'Și până când vor țările să le atingă?' },
  { c: 'B', poza: 'arata', t: 'Și-au propus să le atingă până în anul două mii treizeci. Atunci tu vei fi deja adolescent. Dar grija pentru planetă continuă și după aceea!' },
  { c: 'B', poza: 'arata', t: 'Iar ultimul obiectiv ne amintește ceva important: nimeni nu le poate atinge singur. Țările, oamenii și copiii trebuie să lucreze împreună.', s: { obiecte: [{ k: 'maini', e: '🤝', x: 312, y: 140, m: 140 }, et('imp', 'Parteneriate: lucrăm împreună', 312, 300, '#fde68a', 26)] } },
  { c: 'B', q: { text: 'Câte Obiective de Dezvoltare Durabilă au stabilit țările lumii?', var: ['șaptesprezece', 'trei', 'o sută'], corect: 'șaptesprezece', bine: 'Bravo! Sunt șaptesprezece obiective.', rau: 'Țările lumii au stabilit șaptesprezece obiective.' } },
  { c: 'B', q: { text: 'Toți copiii să învețe la o școală bună. Despre ce obiectiv este vorba?', var: ['Educație de calitate', 'Viața în apă', 'Acțiune pentru climă'], corect: 'Educație de calitate', bine: 'Corect! Este obiectivul Educație de calitate.', rau: 'Școala bună pentru toți copiii este obiectivul Educație de calitate.' }, s: { obiecte: OAMENI } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Cum aflu mai multe despre aceste obiective?' },
  { c: 'B', poza: 'arata', t: 'Un mod frumos este un film documentar. Un documentar arată lucruri adevărate: oameni, locuri, animale, așa cum sunt în realitate.', s: { obiecte: [{ k: 'film', e: '🎬', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Când privești un documentar, fii un detectiv. Întreabă-te: ce problemă arată filmul? Cu ce obiectiv se leagă? Ce fac oamenii ca s-o rezolve?', s: { obiecte: coloanaCuv([['d1', '🔍 Ce problemă arată filmul?'], ['d2', '🌍 Cu ce obiectiv se leagă?'], ['d3', '💡 Ce fac oamenii ca s-o rezolve?']], 100, { m: 24, bg: '#bfdbfe' }, 80) } },
  { c: 'B', q: { text: 'Un documentar arată un râu plin de deșeuri și oameni care îl curăță. Cu ce obiectiv se leagă?', var: ['Viața în apă', 'Educație de calitate', 'Foamete zero'], corect: 'Viața în apă', bine: 'Perfect! Un râu curat ajută viața din apă.', rau: 'Râul și peștii lui țin de obiectivul Viața în apă.' }, s: { obiecte: NATURA } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Și acum, ce poți face tu? Închizi robinetul când te speli pe dinți. Ai grijă de cărți și de caiete. Sortezi deșeurile. Plantezi și îngrijești o floare.', s: { obiecte: COPIL } },
  { c: 'C', poza: 'bucuros', t: 'Deci când închid robinetul, ajut la obiectivul despre apă!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Fapte mici, făcute de mulți oameni, devin o schimbare mare.', s: { obiecte: cu(COPIL, 'c1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce poate face un copil pentru planetă?', var: ['sortează deșeurile', 'lasă lumina aprinsă toată ziua', 'aruncă hârtii pe jos'], corect: 'sortează deșeurile', bine: 'Bravo! Sortarea deșeurilor ajută planeta.', rau: 'Lumina aprinsă degeaba și hârtiile pe jos fac rău planetei. Sortarea deșeurilor o ajută.' }, s: { obiecte: COPIL } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă: privește cu un adult un documentar scurt despre natură, potrivit pentru copii. Apoi desenează ce ți-a plăcut și scrie cu ce obiectiv se leagă.', s: { obiecte: [{ k: 'tv', e: '📺', x: 200, y: 150, m: 110 }, { k: 'desen', e: '🖍️', x: 430, y: 150, m: 110 }, et('tema', 'film + desen + obiectivul', 312, 300, '#fde68a', 26)] } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: grija pentru oameni și pentru planetă începe cu fapte mici, chiar de azi.', s: { obiecte: [], card: { titlu: '⭐ Obiectivele de Dezvoltare Durabilă', randuri: ['Durabil = trăim bine azi și lăsăm o lume bună pentru mâine', 'Țările lumii au stabilit 17 obiective (ODD)', 'Unele sunt despre oameni, altele despre planetă', 'Fapte mici, făcute de mulți, schimbă mult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Cele șaptesprezece obiective ne ajută să avem grijă de oameni și de planetă, azi și mâine.' });
  return [
    e('Câte Obiective de Dezvoltare Durabilă există?', 'șaptesprezece', ['cinci', 'două']),
    e('Cuvântul „durabil” înseamnă...', 'care ține mult timp', ['care se strică repede', 'foarte scump'], 'Cuvântul durabil înseamnă...'),
    e('Cine a stabilit aceste obiective?', 'țările lumii, împreună', ['un singur copil', 'o fabrică']),
    e('Apă curată pentru toți este un obiectiv despre...', 'oameni', ['jocuri', 'mașini']),
    e('Grija pentru păduri ține de obiectivul...', 'Viața pe uscat', ['Educație de calitate', 'Foamete zero']),
    e('Un film documentar arată...', 'lucruri adevărate', ['doar personaje inventate', 'doar reclame']),
    e('Închizi robinetul când te speli pe dinți. Ajuți la...', 'apă curată pentru toți', ['viața pe Lună', 'nimic']),
    e('Ultimul obiectiv ne spune să lucrăm...', 'împreună', ['singuri', 'în grabă']),
    e('Cine poate ajuta la aceste obiective?', 'și copiii, și adulții', ['doar adulții', 'nimeni']),
  ];
}
