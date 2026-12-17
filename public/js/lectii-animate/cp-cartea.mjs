// Comunicare în limba română, clasa pregătitoare: Cartea – coperte, foaie, pagină, text, ilustrații; cărți de
// forme și mărimi diferite; unde stau imaginile față de text. Profesor: Bipo.
import { FINAL, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cp-cartea', titlu: 'Cartea: coperta, pagina, textul și imaginile', icon: '📖', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-cartea'] };
export const CAPITOLE = ['Pornim', 'Coperta', 'Foaia și pagina', 'Text și ilustrații', 'Cărțile', 'Regula'];

// o carte desenată din cartonașe: coperta (sau pagina) cu titlu, imagine și rânduri de text
const pagina = (titlu, e, randuri = 0, lumina = null) => [
  titlu ? { k: 'titlu', w: titlu, x: 312, y: 70, m: 34, c: '#fde68a', lumina: lumina === 'titlu' } : null,
  e ? { k: 'il', e, x: 312, y: randuri ? 150 : 180, m: 100, lumina: lumina === 'il' } : null,
  ...Array.from({ length: randuri }, (_, i) => ({ k: `r${i}`, w: '▬▬▬▬▬▬▬▬▬▬', x: 312, y: 240 + i * 34, m: 22, c: '#e2e8f0', lumina: lumina === 'text' })),
].filter(Boolean);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo și iubesc cărțile. Azi aflăm din ce este făcută o carte.' },
  { c: 'C', poza: 'bucuros', t: 'Eu am acasă o carte cu povești!', s: { obiecte: [{ k: 'c', e: '📕', x: 312, y: 160, m: 140 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Partea de afară a cărții se numește copertă. Pe coperta din față scrie titlul cărții și, de multe ori, numele celui care a scris-o.', s: { obiecte: [...pagina('Scufița Roșie', '👧🐺', 0, 'titlu'), { k: 'et', w: 'coperta', box: true, m: 28, x: 312, y: 340 }] } },
  { c: 'B', poza: 'arata', t: 'O carte are două coperte: coperta din față și coperta din spate. Ele apără foile cărții, ca o haină.', s: { obiecte: rand([['f', '📘', 'în față'], ['s', '📗', 'în spate']], 160, { m: 110 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Înăuntru sunt foile. Fiecare foaie are două fețe, iar fiecare față se numește pagină. Paginile au numere, jos, ca să le găsim ușor.', s: { obiecte: [{ k: 'cd', e: '📖', x: 312, y: 150, m: 150 }, ...randCuv([['n1', '1'], ['n2', '2']], 290, { m: 26 })] } },
  { c: 'B', poza: 'arata', t: 'Întoarcem foile cu grijă, de colț, una câte una. Nu le îndoim și nu le rupem!', s: { obiecte: [{ k: 'cd', e: '📖', x: 312, y: 150, m: 150 }, { k: 'mana', e: '👆', x: 430, y: 250, m: 70, lumina: true }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe pagină găsim textul, adică rândurile scrise cu litere, și ilustrațiile, adică desenele.', s: { obiecte: pagina(null, '🏰', 3) } },
  { c: 'B', poza: 'arata', t: 'Ilustrația ne arată ce se întâmplă în text. Uneori stă deasupra textului, alteori sub el sau lângă el.', s: { obiecte: pagina(null, '🏰', 3, 'il') } },
  { c: 'B', q: { text: 'Cum se numesc desenele din carte?', rostit: 'Cum se numesc desenele din carte?', var: ['ilustrații', 'coperte', 'litere'], corect: 'ilustrații', bine: 'Bravo! Desenele din carte sunt ilustrații.', rau: 'Desenele din carte se numesc ilustrații.' }, s: { obiecte: pagina(null, '🐉', 2, 'il') } },
  { c: 'B', q: { text: 'Unde scrie titlul cărții?', rostit: 'Unde scrie titlul cărții?', var: ['pe coperta din față', 'pe ultima pagină', 'nicăieri'], corect: 'pe coperta din față', bine: 'Corect! Titlul îl găsim pe coperta din față.', rau: 'Titlul cărții scrie pe coperta din față.' }, s: { obiecte: pagina('Ursul păcălit', '🐻🦊') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Cărțile sunt de multe feluri: mari sau mici, groase sau subțiri, cu multe imagini sau cu mult text. Unele au chiar pagini care se ridică!', s: { obiecte: rand([['m', '📚', 'groase'], ['n', '📒', 'subțiri'], ['d', '📔', 'cu imagini']], 160, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Cartea mea preferată este mică și are multe ilustrații!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: cartea are coperte și foi; foile au pagini; pe pagini găsim textul și ilustrațiile.', s: { obiecte: [], card: { titlu: '⭐ Cartea', randuri: ['Coperta din față și din spate', 'Foile au pagini cu numere', 'Pe pagină: text și ilustrații'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Gândește-te la o carte pe care o ai acasă.' });
  return [
    e('Ce apără foile cărții, ca o haină?', 'Ce apără foile cărții, ca o haină?', 'coperta', ['pagina', 'textul']),
    e('Rândurile scrise cu litere sunt…', 'Rândurile scrise cu litere din carte sunt…', 'textul', ['ilustrațiile', 'copertele']),
    e('Câte fețe are o foaie?', 'Câte fețe, adică pagini, are o foaie?', 'două', ['una', 'zece']),
    e('Unde găsim numărul paginii?', 'Unde găsim numărul paginii?', 'jos, pe pagină', ['pe copertă', 'în ilustrație']),
    e('Cum întoarcem foile?', 'Cum întoarcem foile cărții?', 'cu grijă, de colț', ['le îndoim', 'repede, rupându-le']),
    e('📖 Ce ne arată ilustrația?', 'Ce ne arată ilustrația?', 'ce se întâmplă în text', ['numărul paginii', 'titlul']),
  ];
}
