// Matematică și explorarea mediului, clasa I: Compunem probleme după imagini și după exerciții (datele și întrebarea). Profesor: Cifo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-compunem-probleme', titlu: 'Compunem probleme după imagini', icon: '✍️', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-compunem-probleme'] };
export const CAPITOLE = ['Pornim', 'Ce are o problemă', 'Din imagine', 'Din exercițiu', 'Regula'];

const sir = (p, e, n, x0, y, pas = 52, alt = {}) => Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m: 46, x: x0 + i * pas, y, ...alt }));
// lacul cu rățuște: cinci înoată, trei vin (luminate)
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const APA = svg('<ellipse cx="280" cy="60" rx="276" ry="56" fill="#38bdf8"/><ellipse cx="280" cy="60" rx="230" ry="38" fill="#7dd3fc"/>', 560, 120);
const LAC = [{ k: 'lac', img: APA, m: 560, h: 120, x: 312, y: 165 }, ...sir('r', '🦆', 5, 110, 150), ...sir('n', '🦆', 3, 420, 150, 52, { lumina: true })];
// copilul cu baloane: șapte rămân, două zboară
const BALOANE = [{ k: 'copil', e: '🧒', m: 100, x: 312, y: 250 }, ...sir('b', '🎈', 7, 156, 130), ...sir('z', '🎈', 2, 440, 40, 60, { lumina: true })];
const PARTI = (lum) => coloanaCuv([['d', 'Ce știm: datele'], ['i', 'Întrebarea: Câte…?']], 110, { m: 30 }, 90).map((o, i) => ({ ...o, lumina: lum === i, bg: i ? '#fde68a' : '#bfdbfe' }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi nu doar rezolvăm probleme: le inventăm noi!' },
  { c: 'C', poza: 'bucuros', t: 'Eu inventez o problemă? Pot să încerc?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sigur! O problemă are două părți. Întâi, ce știm: numerele, adică datele. La sfârșit, întrebarea.', s: { obiecte: PARTI(-1) } },
  { c: 'B', q: { text: 'Ce lipsește acestei probleme?', rostit: 'Ascultă: Pe masă sunt patru mere. Mama mai pune două mere. Ce lipsește acestei probleme?', var: ['întrebarea', 'datele', 'nimic'], corect: 'întrebarea', bine: 'Corect! Lipsește întrebarea: Câte mere sunt acum pe masă?', rau: 'Știm numerele, dar nu știm ce trebuie să aflăm. Lipsește întrebarea: Câte mere sunt acum pe masă?' }, s: { obiecte: [...PARTI(1), { k: 'mere', e: '🍎', m: 60, x: 520, y: 110 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum privește imaginea. Pe lac înoată cinci rățuște. Vin în zbor încă trei.', s: { obiecte: LAC } },
  { c: 'C', poza: 'gandeste', t: 'Deci știm: cinci rățuște, și mai vin trei. Ce întrebăm?' },
  { c: 'B', q: { text: 'Ce întrebare se potrivește?', rostit: 'Ce întrebare de matematică se potrivește imaginii?', var: ['Câte rățuște sunt?', 'Ce culoare au?', 'Unde e lacul?'], corect: 'Câte rățuște sunt?', bine: 'Bravo! O problemă de matematică întreabă cât sau câte. Cinci plus trei egal opt rățuște.', rau: 'O problemă de matematică întreabă câte sunt: Câte rățuște sunt acum pe lac?' } },
  { c: 'B', poza: 'arata', t: 'Am compus problema: Pe lac înoată cinci rățuște. Mai vin trei. Câte rățuște sunt acum pe lac?', s: { creta: ['5 + 3 = 8'], cretaY: 270 } },
  { c: 'B', q: { text: 'Ce operație arată imaginea?', rostit: 'Un copil ține nouă baloane, iar două zboară. Ce operație arată imaginea?', var: ['scădere', 'adunare'], corect: 'scădere', bine: 'Da! Baloanele pleacă, deci rămân mai puține. Nouă minus doi egal șapte.', rau: 'Baloanele zboară, deci copilul rămâne cu mai puține. Este o scădere.' }, s: { obiecte: BALOANE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Problema poate fi așa: Un copil are nouă baloane. Două îi scapă și zboară. Câte baloane îi rămân?', s: { creta: ['9 − 2 = 7'], cretaY: 300 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Putem compune o problemă și pornind de la un exercițiu. Uite: douăzeci plus zece.', s: { obiecte: [{ k: 'oi', e: '🐑', m: 90, x: 470, y: 130 }], creta: ['20 + 10 = ?'], cretaY: 100 } },
  { c: 'C', poza: 'bucuros', t: 'Știu! La fermă sunt douăzeci de oi. Mai vin zece oi. Câte oi sunt acum la fermă?' },
  { c: 'B', q: { text: 'Se potrivește cu 20 + 10?', rostit: 'Problema se potrivește cu exercițiul douăzeci plus zece?', var: ['da', 'nu'], corect: 'da', bine: 'Perfect! Douăzeci de oi, mai vin zece: treizeci de oi.', rau: 'Se potrivește: douăzeci de oi, și mai vin zece. Douăzeci plus zece egal treizeci.' } },
  { c: 'B', q: { text: 'Ce poveste se potrivește cu 15 − 5?', rostit: 'Ce poveste se potrivește cu exercițiul cincisprezece minus cinci?', var: ['pleacă cinci', 'mai vin cinci'], corect: 'pleacă cinci', bine: 'Corect! La scădere ceva pleacă: din cincisprezece pleacă cinci și rămân zece.', rau: 'La scădere rămân mai puține: din cincisprezece pleacă cinci.' }, s: { obiecte: [{ k: 'pas', e: '🐦', m: 90, x: 470, y: 130 }], creta: ['15 − 5 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Un sfat: numerele trebuie să fie potrivite. Nu putem mânca mai multe bomboane decât avem!', s: { obiecte: [{ k: 'bom', e: '🍬', m: 90, x: 312, y: 150 }], creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum compunem o problemă.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Compunem o problemă', randuri: ['Spunem ce știm: numerele din imagine.', 'Vin, primim: adunăm. Pleacă, mâncăm: scădem.', 'La sfârșit punem întrebarea: Câte…?'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O problemă are datele (ce știm) și întrebarea. Vin sau primim: adunăm. Pleacă sau mâncăm: scădem.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('„Ai 6 mere. Mănânci 2.” Ce lipsește?', 'Ai șase mere. Mănânci două. Ce lipsește acestei probleme?', 'întrebarea', ['datele', 'nimic']),
    e('🐦🐦🐦 pe gard, mai vin 🐦🐦. Ce operație?', 'Pe gard stau trei păsări și mai vin două. Ce operație facem?', 'adunare', ['scădere']),
    e('🍪 Ai 8, mănânci 3. Ce întrebare?', 'Ai opt biscuiți și mănânci trei. Ce întrebare se potrivește?', 'Câți au rămas?', ['Câți ai primit?', 'Ce gust au?']),
    e('Ce poveste se potrivește cu 7 + 2?', 'Ce poveste se potrivește cu exercițiul șapte plus doi?', 'mai vin doi', ['pleacă doi']),
    e('🐟 10 pești, 4 sunt mutați. Câți rămân?', 'Într-un acvariu sunt zece pești. Patru sunt mutați în alt acvariu. Câți pești rămân?', 6, [14, 4]),
    e('🍬 Ai 3, mănânci 5. Se poate?', 'Ai trei bomboane și mănânci cinci. Se poate?', 'nu se poate', ['se poate'], 'Nu poți mânca mai multe bomboane decât ai: numerele trebuie să fie potrivite.'),
  ];
}
