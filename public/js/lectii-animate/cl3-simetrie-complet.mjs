// Matematică, clasa a III-a (varianta Completă): Axa de simetrie – figura simetrică și axa ei, identificarea axei prin
// pliere (îndoim și decupăm), perechea fiecărui punct (la aceeași distanță de axă), axe verticale, orizontale și oblice,
// figuri cu una, două, patru sau nicio axă (triunghiurile), completarea desenului pe rețea (oglindim, nu copiem; axa
// orizontală), capcanele (linia dintre colțurile dreptunghiului, culorile steagului, literele S și N) și aplicații
// (cuvinte simetrice, masca de carnaval decupată din hârtie îndoită). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-simetrie-complet', baza: 'cl3-simetrie', titlu: 'Axa de simetrie: oglinda din figuri', icon: '🦋', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-axa-simetrie'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w = 100, h = 100) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const axa = (x1, y1, x2, y2, c = '#f472b6') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3" stroke-dasharray="7 5"/>`;
const txt = (x, y, s, c = '#fde68a', m = 14) => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${c}" text-anchor="middle">${s}</text>`;
// o literă mare (sau un cuvânt), cu axele cerute: v = verticală, o = orizontală
const LITERA = (l, axe = '') => svg(`<text x="50" y="84" font-size="92" font-family="Arial" font-weight="700" text-anchor="middle" fill="#fde68a">${l}</text>${axe.includes('v') ? axa(50, 4, 50, 96) : ''}${axe.includes('o') ? axa(4, 51, 96, 51) : ''}`);
const CUVANT = (c) => svg(`<text x="120" y="84" font-size="90" font-family="Arial" font-weight="700" text-anchor="middle" fill="#fde68a">${c}</text>${axa(4, 51, 236, 51)}`, 240, 100);
const AXA_V = svg(axa(5, 0, 5, 200), 10, 200);
const INIMA = (cuAxa = true) => svg(`<path d="M50,90 C20,68 6,48 8,32 C10,16 26,8 38,12 C44,14 48,19 50,24 C52,19 56,14 62,12 C74,8 90,16 92,32 C94,48 80,68 50,90 Z" fill="#ef4444" fill-opacity=".7" stroke="#fff" stroke-width="3"/>${cuAxa ? axa(50, 2, 50, 98) : ''}`);
// ulciorul decupat din hârtie îndoită: jumătatea din stânga (lângă îndoitură), apoi tot
const JUM = [[50, 10], [38, 10], [40, 24], [24, 46], [20, 70], [30, 90], [50, 90]];
const ULCIOR = (tot) => {
  const pts = tot ? [...JUM, ...JUM.slice(0, -1).reverse().slice(0, -1).map(([x, y]) => [100 - x, y])] : JUM;
  return svg(`<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="#f59e0b" fill-opacity=".6" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>${axa(50, 2, 50, 98)}${tot ? '' : txt(76, 56, 'îndoitura', '#f472b6', 10)}`);
};
const PATRAT_DIAG = svg(`<rect x="14" y="14" width="72" height="72" fill="#a855f7" fill-opacity=".5" stroke="#fff" stroke-width="4"/>${axa(6, 6, 94, 94)}`);
const PATRAT4 = svg(`<rect x="14" y="14" width="72" height="72" fill="#a855f7" fill-opacity=".5" stroke="#fff" stroke-width="4"/>${axa(50, 2, 50, 98)}${axa(2, 50, 98, 50)}${axa(6, 6, 94, 94)}${axa(94, 6, 6, 94)}`);
const TRI_DIFERIT = svg(`<polygon points="12,88 92,88 34,14" fill="#3b82f6" fill-opacity=".5" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`);
const TRI_ISOSCEL = svg(`<polygon points="50,8 84,90 16,90" fill="#22c55e" fill-opacity=".5" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>${axa(50, 2, 50, 98)}`);
// dreptunghiul îndoit pe linia dintre două colțuri: triunghiul îndoit iese în afară (nu se suprapune)
const DREPT_DIAG = svg(`<rect x="20" y="20" width="160" height="80" fill="#22c55e" fill-opacity=".45" stroke="#fff" stroke-width="4"/><polygon points="20,20 180,100 116,148" fill="#fca5a5" fill-opacity=".55" stroke="#fff" stroke-width="3" stroke-dasharray="5 4"/>${axa(20, 20, 180, 100, '#fde68a')}`, 200, 160);
const DREPT_AXE = svg(`<rect x="20" y="20" width="160" height="80" fill="#22c55e" fill-opacity=".45" stroke="#fff" stroke-width="4"/>${axa(100, 8, 100, 112)}${axa(8, 60, 192, 60)}`, 200, 120);
// steagul României: albastru, galben, roșu, cu axa orizontală
const STEAG = svg(`<rect x="10" y="10" width="60" height="100" fill="#002B7F"/><rect x="70" y="10" width="60" height="100" fill="#FCD116"/><rect x="130" y="10" width="60" height="100" fill="#CE1126"/><rect x="10" y="10" width="180" height="100" fill="none" stroke="#fff" stroke-width="3"/>${axa(2, 60, 198, 60)}`, 200, 120);
// rețeaua de 8 × 6 pătrățele (latura 30); celule = [rând, coloană, culoare]; axa verticală (v) sau orizontală (o)
const RETEA = (celule, ax = 'v', puncte = '') => {
  let s = celule.map(([r, c, f]) => `<rect x="${c * 30}" y="${r * 30}" width="30" height="30" fill="${f}"/>`).join('');
  for (let i = 0; i <= 8; i++) s += `<line x1="${i * 30}" y1="0" x2="${i * 30}" y2="180" stroke="#e2e8f0" stroke-opacity=".5" stroke-width="1.5"/>`;
  for (let i = 0; i <= 6; i++) s += `<line x1="0" y1="${i * 30}" x2="240" y2="${i * 30}" stroke="#e2e8f0" stroke-opacity=".5" stroke-width="1.5"/>`;
  return svg(s + (ax === 'v' ? axa(120, 0, 120, 180) : axa(0, 90, 240, 90)) + puncte, 240, 180);
};
const VERDE = '#22c55e', ROSU = '#f87171', VERDE2 = '#16a34a';
const STANGA = [[0, 3], [1, 2], [1, 3], [2, 1], [2, 2], [2, 3], [3, 0], [3, 1], [3, 2], [3, 3], [4, 3], [5, 3]];
const JUMATATE = STANGA.map(([r, c]) => [r, c, VERDE]);
const COPIAT = [...JUMATATE, ...STANGA.map(([r, c]) => [r, c + 4, ROSU])]; // mutat, nu oglindit: greșit
const OGLINDIT = [...JUMATATE, ...STANGA.map(([r, c]) => [r, 7 - c, VERDE2])];
const PERECHE = (A2) => RETEA([], 'v', `<circle cx="30" cy="60" r="7" fill="#fde68a"/>${txt(30, 46, 'A')}${A2 ? `<circle cx="210" cy="60" r="7" fill="#fde68a"/>${txt(210, 46, 'A′')}<line x1="30" y1="60" x2="210" y2="60" stroke="#fde68a" stroke-width="2" stroke-dasharray="3 4"/>` : ''}`);
const ORIZ = (tot) => RETEA([[1, 3, VERDE], ...(tot ? [[4, 3, VERDE2]] : [])], 'o');
const MASCA = svg(`<path d="M10,30 C30,10 70,10 90,30 C96,50 80,72 62,70 C56,62 44,62 38,70 C20,72 4,50 10,30 Z" fill="#a855f7" fill-opacity=".7" stroke="#fff" stroke-width="3"/><ellipse cx="32" cy="38" rx="9" ry="6" fill="#0f172a"/><ellipse cx="68" cy="38" rx="9" ry="6" fill="#0f172a"/>${axa(50, 2, 50, 98)}<line x1="32" y1="52" x2="50" y2="52" stroke="#fde68a" stroke-width="2"/><line x1="50" y1="52" x2="68" y2="52" stroke="#fde68a" stroke-width="2"/>${txt(39, 61, '3 cm', '#fde68a', 7)}${txt(61, 61, '3 cm', '#fde68a', 7)}`);

const fig = (k, img, x, y, m, h) => ({ k, img, x, y, m, h: h || m });
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi cercetăm pe larg simetria: cum găsim axa prin îndoire, câte axe are fiecare figură și cum desenăm jumătatea care lipsește.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că fluturele este simetric. Dar de ce spunem așa?', s: { obiecte: [{ k: 'flut', e: '🦋', m: 150, x: 312, y: 165 }] } },
  { c: 'B', poza: 'arata', t: 'Pentru că o linie îl împarte în două jumătăți care se potrivesc perfect una peste alta. Linia aceasta se numește axă de simetrie. Figura care are o axă de simetrie se numește figură simetrică.', s: { obiecte: [{ k: 'flut', e: '🦋', m: 150, x: 312, y: 165 }, fig('ax', AXA_V, 312, 165, 10, 220), et('e1', 'axa de simetrie', 312, 320, '#fbcfe8')] } },
  { c: 'B', q: { text: 'Când spunem că o figură este simetrică?', var: ['are o axă de simetrie', 'este colorată', 'are colțuri'], corect: 'are o axă de simetrie', bine: 'Corect! Dacă există o linie care o împarte în două jumătăți care se suprapun exact, figura este simetrică.', rau: 'Culorile sau colțurile nu ajung. Figura este simetrică doar dacă are o axă de simetrie: o linie care o împarte în două jumătăți care se suprapun.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cum găsim axa? Prin pliere, adică prin îndoire. Decupăm figura și o îndoim. Dacă cele două jumătăți se suprapun exact, linia de îndoire este o axă de simetrie.', s: { obiecte: [fig('inima', INIMA(), 312, 165, 220)] } },
  { c: 'B', poza: 'arata', t: 'Putem lucra și invers. Îndoim o foaie, desenăm o jumătate de ulcior lipită de îndoitură și decupăm pe contur.', s: { obiecte: [fig('ulcior', ULCIOR(false), 312, 165, 240)] } },
  { c: 'B', poza: 'bucuros', t: 'Când desfacem foaia, avem un ulcior întreg și simetric. Îndoitura a devenit axa de simetrie.', s: { obiecte: [fig('ulcior', ULCIOR(true), 312, 165, 240)] } },
  { c: 'B', poza: 'arata', t: 'Fiecare punct al figurii are o pereche de partea cealaltă a axei. Perechea stă la aceeași înălțime și la aceeași distanță de axă. Punctul A este la trei pătrățele de axă, deci și perechea lui, pe care o notăm A prim.', s: { obiecte: [fig('ret', PERECHE(true), 312, 165, 360, 270)] } },
  { c: 'B', q: { text: 'Punctul A e la 3 pătrățele în stânga axei. La câte pătrățele în dreapta axei e perechea lui?', rostit: 'Punctul A este la trei pătrățele în stânga axei. La câte pătrățele în dreapta axei este perechea lui?', var: [3, 6, 4], corect: 3, bine: 'Bravo! Perechea stă tot la trei pătrățele de axă, doar că de partea cealaltă. Între ele sunt șase pătrățele.', rau: 'Distanța până la axă rămâne aceeași: trei pătrățele, de partea cealaltă. Șase pătrățele sunt între punct și perechea lui.' }, s: { obiecte: [fig('ret', PERECHE(false), 312, 165, 360, 270)] } },
  { c: 'B', poza: 'arata', t: 'Axa poate fi verticală, orizontală sau chiar oblică, adică înclinată. La pătrat, linia care unește două colțuri opuse este tot o axă de simetrie. Îndoit pe ea, pătratul se suprapune exact.', s: { obiecte: [fig('p', PATRAT_DIAG, 312, 165, 220)] } },
  { c: 'B', poza: 'arata', t: 'Unele figuri au o singură axă, altele mai multe, iar altele niciuna. Inima are una, litera H are două, pătratul are patru, iar litera F nu are niciuna.', s: { obiecte: [fig('f1', INIMA(), 90, 160, 120), fig('f2', LITERA('H', 'vo'), 237, 160, 120), fig('p', PATRAT4, 384, 160, 120), fig('f4', LITERA('F'), 531, 160, 120), et('e1', '1 axă', 90, 270, '#bbf7d0'), et('e2', '2 axe', 237, 270, '#bfdbfe'), et('e3', '4 axe', 384, 270, '#e9d5ff'), et('e4', 'nicio axă', 531, 270, '#fecdd3')] } },
  { c: 'B', q: { text: 'Un triunghi are toate laturile diferite. Câte axe de simetrie are?', var: [0, 1, 3], corect: 0, bine: 'Corect! Oricum l-am îndoi, laturile diferite nu se suprapun. Triunghiul cu două laturi egale are o axă, iar cel cu toate laturile egale are trei.', rau: 'Când toate laturile sunt diferite, nicio îndoire nu le suprapune, deci nu are nicio axă. Triunghiul cu două laturi egale are o axă.' }, s: { obiecte: [fig('t1', TRI_DIFERIT, 200, 165, 190), fig('t2', TRI_ISOSCEL, 424, 165, 190), et('e1', 'laturi diferite', 200, 300, '#fecdd3'), et('e2', 'două laturi egale', 424, 300, '#bbf7d0')] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm pe rețea. Axa este linia punctată din mijloc. Trebuie să desenăm, în dreapta, jumătatea care lipsește. Cum ai proceda?', s: { obiecte: [fig('ret', RETEA(JUMATATE), 312, 165, 360, 270)] } },
  { c: 'C', poza: 'gandeste', t: 'Copiez desenul în dreapta axei, exact cum este!', s: { obiecte: [fig('ret', RETEA(COPIAT), 312, 165, 360, 270)] } },
  { c: 'B', poza: 'arata', t: 'Atenție, ai mutat desenul, nu l-ai oglindit! În oglindă, pătrățelele lipite de axă rămân lipite de axă, iar cel mai depărtat rămâne cel mai depărtat. Acum ai un brăduț simetric.', s: { obiecte: [fig('ret', RETEA(OGLINDIT), 312, 165, 360, 270)] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Pentru fiecare pătrățel număr câte pătrățele sunt până la axă și colorez la fel de departe, de partea cealaltă.' },
  { c: 'B', q: { text: 'Axa e orizontală. Un pătrățel e la 2 pătrățele deasupra ei. Unde e pătrățelul simetric?', rostit: 'Acum axa este orizontală. Un pătrățel este la două pătrățele deasupra ei. Unde este pătrățelul simetric?', var: ['sub axă', 'deasupra axei', 'pe axă'], corect: 'sub axă', bine: 'Bravo! Tot la două pătrățele de axă, dar dedesubt. La axa orizontală, oglinda se face în sus și în jos.', rau: 'Perechea stă de partea cealaltă a axei. Axa este culcată, deci perechea este sub ea, tot la două pătrățele.' }, s: { obiecte: [fig('ret', ORIZ(false), 312, 165, 360, 270)] } },
  { c: 'B', poza: 'arata', t: 'Uite perechea: la aceeași distanță de axă, pe aceeași coloană, dar dedesubt.', s: { obiecte: [fig('ret', ORIZ(true), 312, 165, 360, 270)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: dreptunghiul. Mulți cred că linia dintre două colțuri opuse este axă. Îndoim pe ea și colțurile nu se suprapun! Partea îndoită iese în afara figurii.', s: { obiecte: [fig('d', DREPT_DIAG, 312, 165, 330, 264)] } },
  { c: 'B', q: { text: 'Câte axe de simetrie are dreptunghiul?', var: [2, 4, 0], corect: 2, bine: 'Bravo! Una verticală și una orizontală, prin mijlocul laturilor. Liniile dintre colțuri nu sunt axe, ca la pătrat.', rau: 'Liniile dintre colțuri nu trec testul îndoirii. Rămân doar două axe: una verticală și una orizontală, prin mijlocul laturilor.' }, s: { obiecte: [fig('d', DREPT_AXE, 312, 165, 330, 198)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: contează și culorile. Ca formă, steagul României este un dreptunghi. Dar dacă îl îndoim pe verticală, albastrul cade peste roșu. Pe orizontală, fiecare culoare cade peste ea însăși.', s: { obiecte: [fig('st', STEAG, 312, 165, 330, 198)] } },
  { c: 'B', q: { text: 'Câte axe de simetrie are steagul României, cu tot cu culori?', var: [1, 2, 0], corect: 1, bine: 'Exact! Doar axa orizontală: sus și jos culorile sunt aceleași. Pe verticală, albastrul nu se potrivește cu roșul.', rau: 'Pe verticală, albastrul ar cădea peste roșu, deci nu e axă. Rămâne una singură: axa orizontală.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: unele litere par simetrice, dar nu sunt. La litera S și la litera N, o jumătate este întoarsă față de cealaltă. Dacă le îndoim, nu se suprapun, oricum am încerca.', s: { obiecte: [fig('l1', LITERA('S'), 200, 165, 180), fig('l2', LITERA('N'), 424, 165, 180), et('e1', 'nicio axă', 312, 300, '#fecdd3')] } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu ghicesc după ochi. Fac testul îndoirii, cu o foaie sau în gând, la fiecare figură.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Simetria e peste tot în jurul nostru: la frunze, la fluturi, la fața omului, la clădiri și în modelele cusute pe ii și pe covoare.', s: { obiecte: [{ k: 'a1', e: '🍁', m: 90, x: 130, y: 160 }, { k: 'flut', e: '🦋', m: 90, x: 312, y: 160 }, { k: 'a3', e: '🏛️', m: 90, x: 494, y: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Și cuvintele pot fi simetrice! Literele B, E și C au fiecare o axă orizontală. De aceea, tot cuvântul BEC se potrivește dacă îl îndoim pe orizontală.', s: { obiecte: [fig('cuv', CUVANT('BEC'), 312, 165, 400, 167)] } },
  { c: 'B', q: { text: 'Care cuvânt are o axă orizontală?', var: ['COD', 'PAR', 'LAC'], corect: 'COD', bine: 'Bravo! C, O și D au fiecare o axă orizontală, deci tot cuvântul se suprapune când îl îndoim pe orizontală.', rau: 'P, R, L și A nu au axă orizontală. În cuvântul COD, toate literele au axă orizontală.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Acum facem o mască de carnaval. Îndoim un carton, desenăm jumătate de mască lângă îndoitură și decupăm cu o foarfecă cu vârf rotunjit, cu grijă. Când o desfacem, ochii ies la fel de departe de mijloc.', s: { obiecte: [fig('masca', MASCA, 312, 165, 300)] } },
  { c: 'B', q: { text: 'Un ochi al măștii e la 3 cm de îndoitură. Cât de departe e celălalt ochi de îndoitură?', rostit: 'Un ochi al măștii este la trei centimetri de îndoitură. Cât de departe de îndoitură este celălalt ochi?', var: ['3 cm', '6 cm', '1 cm'], corect: '3 cm', bine: 'Corect! Îndoitura este axa, iar perechea stă la aceeași distanță de ea: trei centimetri.', rau: 'Îndoitura este axa de simetrie. Celălalt ochi este perechea primului, deci stă tot la trei centimetri de ea.' } },
  { c: 'C', poza: 'bucuros', t: 'Și pot afla cât de departe sunt ochii unul de altul: trei plus trei, șase centimetri!', s: { creta: ['3 cm + 3 cm = 6 cm'], cretaY: 340 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce este axa de simetrie și cum o găsim.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Axa de simetrie', randuri: ['Axa de simetrie împarte figura în două jumătăți care se suprapun.', 'O găsim prin pliere: îndoim și verificăm.', 'Fiecare punct are o pereche, la aceeași distanță de axă.', 'Dreptunghiul are două axe, pătratul patru, cercul nenumărate.', 'Și culorile trebuie să se potrivească.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Îndoaie figura în gând pe linie: dacă jumătățile se suprapun exact, linia este axă de simetrie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum verificăm dacă o linie este axă de simetrie?', null, 'îndoim figura pe ea', ['o colorăm', 'o măsurăm']),
    b('Câte axe de simetrie are dreptunghiul?', null, 2, [4, 1], 'Liniile dintre colțuri nu sunt axe la dreptunghi.'),
    b('Care literă nu are nicio axă de simetrie?', null, 'N', ['H', 'A']),
    // mediu
    e('Punctul M e la 4 pătrățele în stânga axei. La câte pătrățele în dreapta axei e perechea lui?', 'Punctul M este la patru pătrățele în stânga axei. La câte pătrățele în dreapta axei este perechea lui?', 4, [8, 2], 'Perechea stă la aceeași distanță de axă, de partea cealaltă.'),
    e('Câte axe de simetrie are un triunghi cu toate laturile diferite?', null, 0, [1, 3]),
    e('Care cuvânt are o axă orizontală?', null, 'DECI', ['MAMA', 'TATA'], 'Caută cuvântul în care fiecare literă are o axă orizontală.'),
    // de gândire
    e('Ochii unei măști simetrice sunt la 8 cm unul de altul. La ce distanță e fiecare ochi de axă?', 'Ochii unei măști simetrice sunt la opt centimetri unul de altul. La ce distanță de axă este fiecare ochi?', '4 cm', ['8 cm', '16 cm'], 'Axa trece exact prin mijloc, între cei doi ochi.'),
    e('Un pătrat are jumătatea din stânga roșie și pe cea din dreapta albastră. Câte axe are, cu tot cu culori?', 'Un pătrat are jumătatea din stânga roșie și jumătatea din dreapta albastră. Câte axe de simetrie are, cu tot cu culori?', 1, [4, 2], 'Încearcă pe rând fiecare axă a pătratului și vezi dacă și culorile cad una peste alta.'),
  ];
}
