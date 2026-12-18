// Limba și literatura română, clasa a III-a: Cerem și oferim informații – pe cine întrebăm (persoana care știe)
// și unde căutăm întâi (orar, afiș, program); întrebări cu răspuns da/nu față de întrebări care cer mai multe
// informații; spunem de ce întrebăm și cerem detalii în plus; răspunsul complet (ce, unde, când); când nu știm,
// spunem sincer și îndrumăm. Continuă cl2-cerem-informatii. Profesor: Bipo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-informatii', titlu: 'Cerem și oferim informații', icon: '❓', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-informatii'] };
export const CAPITOLE = ['Pornim', 'Pe cine întrebăm', 'Întrebări bune', 'Răspunsuri complete', 'Regula'];

const XS = [110, 270, 470];
const CERCURI = [
  { k: 'ch', w: 'Cercurile școlii', box: true, bg: '#fde68a', m: 24, x: 312, y: 45 },
  ...[['h', 'cercul', 'ziua și ora', 'sala'], ['s', 'șah', 'marți, ora 14', 'sala 5'], ['d', 'dans', 'miercuri, ora 15', 'sala de sport'], ['p', 'pictură', 'joi, ora 13', 'sala 2']].flatMap(([k, a, b, c], i) => [
    { k: `${k}1`, w: a, box: true, bg: i ? '#e0f2fe' : '#fef3c7', m: 20, x: XS[0], y: 115 + i * 70 },
    { k: `${k}2`, w: b, box: true, bg: i ? null : '#fef3c7', m: 20, x: XS[1], y: 115 + i * 70 },
    { k: `${k}3`, w: c, box: true, bg: i ? null : '#fef3c7', m: 20, x: XS[2], y: 115 + i * 70 },
  ]),
].map((o) => (o.bg === null ? (({ bg, ...r }) => r)(o) : o));
const lum = (chei) => cu(CERCURI, chei, { lumina: true });
const DOUA = [
  { k: 'i1', w: 'Este deschisă biblioteca?', box: true, bg: '#fecdd3', m: 24, x: 312, y: 90 },
  { k: 'i1r', w: 'Da.', box: true, m: 22, x: 312, y: 150 },
  { k: 'i2', w: 'Când este deschisă biblioteca?', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 240 },
  { k: 'i2r', w: 'De luni până vineri, între orele 8 și 16.', box: true, m: 20, x: 312, y: 300 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. În fiecare zi avem nevoie de informații: la ce oră începe un cerc, unde e o sală, cât costă un bilet. Azi învățăm să le cerem bine și să le oferim bine.' },
  { c: 'C', poza: 'gandeste', t: 'Știu deja să întreb politicos: Mă scuzați, unde este biblioteca?' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Azi mergem mai departe: pe cine întrebăm, cum punem întrebarea ca să aflăm tot ce ne trebuie și cum răspundem complet când ne întreabă alții.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi alegem persoana potrivită: pe cineva care chiar știe. Despre o carte o întrebăm pe bibliotecară. Despre un tren, pe cineva de la ghișeul gării. Despre teme, pe doamna învățătoare.', s: { obiecte: rand([['bib', '📚', 'bibliotecara'], ['gar', '🚉', 'ghișeul gării'], ['inv', '🏫', 'doamna învățătoare']], 170, { m: 100 }) } },
  { c: 'B', q: { text: 'Pe cine întrebi dacă biblioteca are o carte despre dinozauri?', rostit: null, var: ['pe bibliotecară', 'pe șoferul autobuzului', 'pe un trecător'], corect: 'pe bibliotecară', bine: 'Bravo! Bibliotecara știe ce cărți sunt în bibliotecă.', rau: 'Întrebăm persoana care știe: bibliotecara.' } },
  { c: 'B', poza: 'arata', t: 'Uneori informația e chiar în fața noastră, scrisă: pe un orar, pe un afiș sau pe un program. Uite programul cercurilor din școala noastră. Întâi ne uităm, apoi întrebăm.', s: { obiecte: CERCURI } },
  { c: 'B', q: { text: 'Când are loc cercul de dans?', rostit: null, var: ['miercuri, la ora cincisprezece', 'marți, la ora paisprezece', 'joi, la ora treisprezece'], corect: 'miercuri, la ora cincisprezece', bine: 'Corect! Pe rândul dans scrie: miercuri, ora cincisprezece, în sala de sport.', rau: 'Căutăm rândul dans: miercuri, la ora cincisprezece.' }, s: { obiecte: lum(['d1', 'd2', 'd3']) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Sunt două feluri de întrebări. Unele primesc doar da sau nu: Este deschisă biblioteca? Altele cer mai multe informații: Când este deschisă biblioteca?', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Dacă vrei să afli mai mult dintr-o dată, pune o întrebare care începe cu cine, ce, unde, când, cum, cât sau de ce. Răspunsul ei aduce mai multe informații.', s: { obiecte: cu(DOUA, ['i2', 'i2r'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care întrebare aduce mai multe informații?', rostit: null, var: ['Când pleacă trenul?', 'Pleacă trenul?'], corect: 'Când pleacă trenul?', bine: 'Bravo! La ea nu se poate răspunde doar cu da sau nu.', rau: 'La Pleacă trenul? se răspunde doar da sau nu. Când pleacă trenul? aduce ora exactă.' } },
  { c: 'B', poza: 'arata', t: 'Spune și de ce întrebi, ca omul să te poată ajuta. Nu doar: Unde e sala? Ci: Bună ziua! Caut sala unde se ține concursul de șah. Unde o găsesc, vă rog?' },
  { c: 'B', poza: 'arata', t: 'Dacă răspunsul nu e complet, mai pui o întrebare: Și la ce oră începe? Trebuie să aduc ceva? Așa afli tot ce îți trebuie.' },
  { c: 'C', poza: 'bucuros', t: 'Iar la sfârșit spun mulțumesc!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum invers: cineva ne cere nouă o informație. Un coleg nou întreabă: Când e cercul de șah? Răspundem complet: ziua, ora și locul. Cercul de șah e marți, la ora paisprezece, în sala cinci.', s: { obiecte: lum(['s1', 's2', 's3']) } },
  { c: 'B', q: { text: 'Care răspuns este complet?', rostit: null, var: ['Marți, ora paisprezece, sala cinci.', 'Undeva în școală.', 'Nu știu exact.'], corect: 'Marți, ora paisprezece, sala cinci.', bine: 'Corect! Colegul află ziua, ora și locul.', rau: 'Un răspuns complet spune ziua, ora și locul: marți, ora paisprezece, sala cinci.' } },
  { c: 'B', poza: 'arata', t: 'Dacă nu știm răspunsul, spunem sincer și îndrumăm: Nu știu, dar la secretariat sigur știu. E mai bine decât să dăm o informație greșită.' },
  { c: 'B', q: { text: 'Un părinte te întreabă unde e cabinetul medical, dar nu știi. Ce spui?', rostit: null, var: ['Nu știu, întrebați la secretariat.', 'Cred că e sus.', 'Nu mă interesează.'], corect: 'Nu știu, întrebați la secretariat.', bine: 'Bravo! Spui adevărul și îl îndrumi spre cine știe.', rau: 'Nu ghicim. Spunem sincer că nu știm și îndrumăm: întrebați la secretariat.' }, s: { obiecte: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum cerem și cum oferim informații.', s: { obiecte: [], card: { titlu: '⭐ Cerem și oferim informații', randuri: ['Întrebăm pe cineva care știe sau citim orarul și afișul.', 'Punem întrebări care cer mai multe informații: când, unde, cât.', 'Spunem de ce întrebăm și cerem detalii în plus.', 'Răspundem complet; dacă nu știm, îndrumăm spre cine știe.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Întrebăm persoana care știe, punem întrebări clare și răspundem complet: ce, unde, când.' });
  return [
    e('Pe cine întrebi la ce oră pleacă trenul?', null, 'la ghișeul gării', ['un coleg de clasă', 'bibliotecara']),
    e('Care întrebare primește doar da sau nu?', null, 'Ai o radieră?', ['Unde e radiera?', 'Cât costă radiera?']),
    e('Cu ce cuvânt întrebi ca să afli prețul?', null, 'cât', ['unde', 'cine']),
    e('Cercul de pictură: joi, ora 13, sala 2. Unde are loc?', 'Cercul de pictură e joi, la ora treisprezece, în sala doi. Unde are loc?', 'în sala doi', ['în sala cinci', 'în sala de sport']),
    e('Nu știi răspunsul. Ce faci?', null, 'spun sincer și îndrum', ['inventez ceva', 'plec fără un cuvânt']),
    e('Ce conține un răspuns complet despre o activitate?', null, 'ziua, ora și locul', ['doar ziua', 'doar locul']),
  ];
}
