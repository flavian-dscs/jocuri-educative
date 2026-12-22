// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a IV-a: Viziunea pentru o lume mai bună: Care ar fi situația ideală?
// Viziunea (cum arată lucrurile când problema e rezolvată); problema văzută ca oportunitate de schimbare
// („Cum am putea…?”); construirea unei viziuni comune a clasei pornind de la întrebarea „Care ar fi situația ideală?”.
// Profesor: Bufi.
import { coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-design-situatia-ideala', titlu: 'Viziunea pentru o lume mai bună: Care ar fi situația ideală?', icon: '🌈', clasa: 4, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-design-thinking-situatia-ideala'] };
export const CAPITOLE = ['Pornim', 'Ce este o viziune', 'Problema, o oportunitate', 'Viziunea comună', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ACUM_IDEAL = [
  { k: 'acum', e: '🗑️', l: 'acum', x: 150, y: 130, m: 100 },
  et('a1', 'gunoaie, pământ gol', 150, 260, '#fecdd3', 22),
  { k: 'sag', e: '➡️', x: 312, y: 130, m: 70 },
  { k: 'ideal', e: '🌼', l: 'situația ideală', x: 474, y: 130, m: 100 },
  et('i1', 'curat, cu flori și o bancă', 474, 260, '#bbf7d0', 22),
];
const DESENE = [
  et('d1', '🌼 flori', 120, 80, '#ffffff', 24), et('d2', '🪑 bănci', 312, 80, '#ffffff', 24), et('d3', '🗑️ coșuri', 504, 80, '#ffffff', 24),
  et('d4', '📚 colț de citit', 120, 170, '#ffffff', 24), et('d5', '🌼 flori', 312, 170, '#ffffff', 24), et('d6', '🗑️ coșuri', 504, 170, '#ffffff', 24),
  et('d7', '🐝 căsuță de insecte', 170, 260, '#ffffff', 24), et('d8', '🪑 bănci', 454, 260, '#ffffff', 24),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi. Închide puțin ochii. Imaginează-ți curtea școlii așa cum ți-ar plăcea cel mai mult să fie. Ce vezi?', s: { obiecte: [{ k: 'vis', e: '💭', x: 312, y: 150, m: 150 }] } },
  { c: 'C', poza: 'bucuros', t: 'Văd flori, bănci la umbră și un colț liniștit unde citim în pauză!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Ce tocmai ai făcut are un nume: ți-ai construit o viziune.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'O viziune este imaginea clară a felului în care ar arăta lucrurile atunci când problema este rezolvată. Este ca o stea care ne arată încotro mergem.', s: { obiecte: [{ k: 'stea', e: '⭐', x: 312, y: 130, m: 130 }, et('vz', 'viziune = cum arată lumea după schimbare', 312, 290, '#bfdbfe', 24)] } },
  { c: 'B', poza: 'arata', t: 'Pornim de la o singură întrebare: Care ar fi situația ideală? Ideal înseamnă cel mai bine cu putință, așa cum ne-am dori.', s: { obiecte: [et('qi', 'Care ar fi situația ideală?', 312, 150, '#fde68a', 34)] } },
  { c: 'B', poza: 'arata', t: 'Să ne amintim colțul roșu de pe harta școlii: un loc cu ambalaje aruncate și pământ gol. Situația ideală ar fi un colț curat, cu flori și o bancă, unde copiilor le place să stea.', s: { obiecte: ACUM_IDEAL } },
  { c: 'B', q: { text: 'Ce este o viziune?', var: ['imaginea lucrurilor după ce problema e rezolvată', 'lista cu toate problemele', 'o temă pentru acasă'], corect: 'imaginea lucrurilor după ce problema e rezolvată', bine: 'Corect! Viziunea ne arată încotro mergem.', rau: 'Lista de probleme ne arată ce nu merge. Viziunea ne arată cum ar fi după ce rezolvăm problema.' }, s: { obiecte: ACUM_IDEAL } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar când văd o problemă, mă supăr. Cum să mă bucur de ea?' },
  { c: 'B', poza: 'arata', t: 'Bufnițele văd și în întuneric. Și noi putem vedea într-o problemă o oportunitate, adică o ocazie bună de a schimba ceva. Fiecare zonă roșie e un loc unde putem face bine.', s: { obiecte: [et('pb', '🔴 problemă', 170, 150, '#fecdd3', 30), { k: 'sag', e: '➡️', x: 312, y: 150, m: 60 }, et('op', '🌱 oportunitate', 454, 150, '#bbf7d0', 30)] } },
  { c: 'B', poza: 'arata', t: 'Un truc: transformăm problema într-o întrebare care începe cu „Cum am putea”. În loc de „Colțul e murdar”, spunem: Cum am putea face din colț un loc curat și plăcut?', s: { obiecte: [et('n1', '😞 Colțul e murdar.', 312, 100, '#fecdd3', 28), { k: 'jos', e: '⬇️', x: 312, y: 175, m: 50 }, et('n2', '💡 Cum am putea face din colț un loc plăcut?', 312, 250, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Cum transformăm problema „Nu avem unde citi în pauză” într-o oportunitate?', var: ['Cine e de vină că nu avem unde citi?', 'Cum am putea amenaja un colț de citit?', 'Nu ne trebuie să citim.'], corect: 'Cum am putea amenaja un colț de citit?', bine: 'Bravo! Întrebarea „Cum am putea” deschide drumul spre idei.', rau: 'Căutarea vinovaților nu ne ajută. Întrebarea care începe cu „Cum am putea” deschide drumul spre soluții.' } },
  { c: 'B', q: { text: 'Ce înseamnă oportunitate?', var: ['o ocazie bună de a schimba ceva', 'o pedeapsă', 'un lucru care nu se poate schimba'], corect: 'o ocazie bună de a schimba ceva', bine: 'Corect! O problemă poate fi o ocazie de a face bine.', rau: 'Oportunitatea nu e o pedeapsă. Este o ocazie bună de a schimba ceva.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'O viziune e mai puternică atunci când este a tuturor. De aceea construim o viziune comună a clasei, în patru pași.', s: { obiecte: coloanaCuv([['p1', '1. Fiecare desenează situația ideală'], ['p2', '2. Lipim desenele pe un panou'], ['p3', '3. Căutăm ce se repetă'], ['p4', '4. Scriem o propoziție a clasei']], 70, { m: 24, bg: '#bfdbfe' }, 72) } },
  { c: 'B', poza: 'arata', t: 'Iată desenele unei clase. Uită-te bine: ce apare de mai multe ori?', s: { obiecte: DESENE } },
  { c: 'B', q: { text: 'Ce apare de mai multe ori în desenele copiilor?', var: ['flori, bănci și coșuri', 'piscine', 'mașini'], corect: 'flori, bănci și coșuri', bine: 'Perfect! Acestea intră sigur în viziunea comună.', rau: 'Privește din nou tabla: florile, băncile și coșurile apar de câte două ori.' }, s: { obiecte: cu(DESENE, ['d1', 'd5', 'd2', 'd8', 'd3', 'd6'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ideile care apar o singură dată nu se pierd. Clasa discută și le poate adăuga, dacă toți sunt de acord. Apoi scrie viziunea: Colțul nostru va fi curat, verde și primitor, un loc unde ne place să stăm.', s: { obiecte: [et('vc', '🌈 Colțul nostru va fi curat, verde și primitor.', 312, 150, '#bbf7d0', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă viziunea pare prea mare pentru noi?' },
  { c: 'B', poza: 'arata', t: 'O viziune poate fi mare, dar drumul spre ea are pași mici. Nu trebuie să facem totul într-o zi. Important e să știm încotro mergem și să mergem împreună.' },
  { c: 'B', q: { text: 'Cum construim o viziune comună a clasei?', var: ['o alege doar cel mai înalt copil', 'fiecare își spune ideea, apoi căutăm ce avem în comun', 'o copiem de la altă clasă'], corect: 'fiecare își spune ideea, apoi căutăm ce avem în comun', bine: 'Bravo! Așa, fiecare copil se regăsește în viziunea clasei.', rau: 'O viziune comună e a tuturor. Fiecare își spune ideea și căutăm ce avem în comun.' } },
  { c: 'B', poza: 'arata', t: 'Activitate practică: alege un loc din școală sau din cartier care ți-ar plăcea să fie altfel. Desenează-l așa cum e acum în stânga foii și în situația ideală în dreapta.', s: { obiecte: [et('f1', 'ACUM', 170, 90, '#fecdd3', 30), et('f2', 'IDEAL', 454, 90, '#bbf7d0', 30), { k: 'cr', e: '🖍️', x: 312, y: 230, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez stația de autobuz: acum fără acoperiș, iar ideal, cu un acoperiș și un copac lângă ea!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: o viziune bună ne arată drumul spre schimbare!', s: { obiecte: [], card: { titlu: '⭐ Situația ideală', randuri: ['Viziunea: cum arată lumea după ce rezolvăm problema', 'Problema e o oportunitate: „Cum am putea…?”', 'Viziunea comună: ideile tuturor, ce avem în comun'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Viziunea arată situația ideală. O construim împreună, cu ideile tuturor.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce înseamnă „ideal”?', 'cel mai bine cu putință', ['cel mai rău', 'la întâmplare']),
    e('Viziunea ne arată...', 'încotro mergem', ['cine e de vină', 'cât e ceasul']),
    e('O problemă poate fi privită ca...', 'o oportunitate', ['o pedeapsă', 'un secret'], 'O oportunitate este o ocazie bună de a schimba ceva.'),
    e('Întrebarea care deschide drumul spre idei începe cu...', '„Cum am putea…?”', ['„Cine e de vină?”', '„De ce nu?”'], 'Transformăm problema într-o întrebare: „Cum am putea…?”'),
    e('Cine construiește viziunea comună a clasei?', 'toți copiii împreună', ['doar un copil', 'nimeni']),
    e('Ce facem cu desenele tuturor?', 'căutăm ce se repetă', ['le aruncăm', 'alegem doar unul la întâmplare']),
    e('Problema: „Banca e ruptă.” Care e situația ideală?', 'o bancă bună, pe care stăm în siguranță', ['nicio bancă', 'o bancă și mai ruptă']),
    e('Problema: „Nu avem unde citi.” Ce întrebare „Cum am putea” e bună?', 'Cum am putea face un colț de citit?', ['Cine a luat cărțile?', 'De ce să citim?']),
    e('Dacă viziunea pare prea mare...', 'mergem spre ea cu pași mici', ['renunțăm', 'o uităm'], 'Drumul spre o viziune mare are pași mici.'),
  ];
}
