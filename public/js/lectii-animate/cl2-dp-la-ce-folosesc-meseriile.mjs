// Dezvoltare personală, clasa a II-a: La ce folosesc meseriile? Lanțul pâinii, meseriile de care are nevoie
// comunitatea, respect pentru orice muncă, femei și bărbați în orice meserie. Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-dp-la-ce-folosesc-meseriile', titlu: 'La ce folosesc meseriile?', icon: '🧑‍🔧', clasa: 2, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-dezvoltare-la-ce-folosesc-meseriile'] };
export const CAPITOLE = ['Pornim', 'Lanțul pâinii', 'Toți avem nevoie', 'Oricine poate', 'Regula'];

const LANT = rand([['fermier', '🌾', 'fermierul'], ['morar', '🏭', 'morarul'], ['brutar', '🥖', 'brutarul'], ['sofer', '🚚', 'șoferul'], ['vanzator', '🏪', 'vânzătorul']], 150, { m: 70 });
const COMUNITATE = rand([['sanatate', '🩺', 'sănătate'], ['siguranta', '👮', 'siguranță'], ['scoala', '📚', 'învățătură'], ['case', '🏗️', 'case și drumuri']], 150, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Știi deja multe meserii. Azi aflăm la ce folosesc ele și de ce avem nevoie unii de alții.', s: { obiecte: [{ k: 'oras', e: '🏙️', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Azi dimineață am mâncat o felie de pâine. Oare câți oameni au muncit pentru ea?', s: { obiecte: [{ k: 'brutar', e: '🍞', x: 312, y: 160, m: 140 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Hai să numărăm! Fermierul cultivă grâul. Morarul îl macină la moară și face făină. Brutarul frământă aluatul și coace pâinea.', s: { obiecte: cu(LANT, ['fermier', 'morar', 'brutar'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi șoferul o duce la magazin, iar vânzătorul ți-o vinde. Cinci meserii pentru o felie de pâine! Dacă lipsește una, pâinea nu mai ajunge pe masa ta.', s: { obiecte: [...cu(LANT, ['sofer', 'vanzator'], { lumina: true }), { k: 'cinci', w: '5 meserii = o pâine', box: true, m: 28, bg: '#fde68a', x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'Cine macină grâul și face făină?', var: ['morarul', 'brutarul', 'șoferul'], corect: 'morarul', bine: 'Corect! Morarul face făina, iar brutarul face din ea pâinea.', rau: 'Morarul macină grâul la moară. Brutarul coace pâinea din făină.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'O comunitate e ca o echipă mare. Unii ne îngrijesc sănătatea, alții ne păzesc, alții ne învață, alții ne construiesc casele și drumurile.', s: { obiecte: COMUNITATE } },
  { c: 'B', poza: 'gandeste', t: 'Închipuie-ți un oraș în care, o săptămână întreagă, nu lucrează nimeni de la salubritate, adică nimeni nu strânge gunoiul. Ce s-ar întâmpla?', s: { obiecte: rand([['g1', '🗑️'], ['g2', '🗑️'], ['g3', '🗑️']], 160, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Gunoiul s-ar aduna peste tot și ar mirosi urât. Ne-am putea și îmbolnăvi!' },
  { c: 'B', poza: 'arata', t: 'Exact. De aceea orice meserie cinstită merită respect: la birou, pe șantier, pe câmp sau pe stradă. Toate țin orașul în viață.', s: { obiecte: [{ k: 'resp', w: 'Orice muncă merită respect.', box: true, m: 30, bg: '#bbf7d0', x: 312, y: 160, lumina: true }] } },
  { c: 'B', q: { text: 'Cine ne îngrijește când suntem bolnavi?', var: ['medicul', 'zidarul', 'poștașul'], corect: 'medicul', bine: 'Da! Medicii și asistenții medicali ne ajută să ne facem bine.', rau: 'Când suntem bolnavi, ne îngrijesc medicul și asistentul medical.' }, s: { obiecte: COMUNITATE } },
  { c: 'B', q: { text: 'Fără ce meserie n-am avea case noi?', var: ['constructorul', 'bucătarul', 'vânzătorul'], corect: 'constructorul', bine: 'Bravo! Constructorii ridică case, școli și poduri.', rau: 'Casele noi le ridică constructorii.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Orice meserie o pot face și femeile, și bărbații. Doamna Elena e inginer constructor, iar domnul Mihai e asistent medical la spital.', s: { obiecte: [{ k: 'elena', e: '👷‍♀️', l: 'doamna Elena, inginer', x: 180, y: 150, m: 110 }, { k: 'mihai', e: '👨‍⚕️', l: 'domnul Mihai, asistent medical', x: 444, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Cine poate fi inginer constructor?', var: ['și femeile, și bărbații', 'doar bărbații', 'doar femeile'], corect: 'și femeile, și bărbații', bine: 'Corect! Contează să-ți placă și să înveți bine.', rau: 'Orice meserie o pot face și femeile, și bărbații. Contează ce îți place și cât de bine înveți.' } },
  { c: 'C', poza: 'gandeste', t: 'Mie îmi place să repar lucruri și să-i ajut pe oameni. Ce meserie mi s-ar potrivi?' },
  { c: 'B', poza: 'bucuros', t: 'Poate electrician, mecanic sau medic. Ai tot timpul să descoperi! Iar până atunci poți ajuta comunitatea chiar de acum: udând florile clasei sau ducându-i cumpărăturile unei vecine în vârstă.', s: { obiecte: coloanaCuv([['a1', 'Ud florile clasei.'], ['a2', 'Ajut un vecin în vârstă.'], ['a3', 'Strâng hârtiile din curte.']], 130, {}, 80) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare meserie ajută comunitatea, iar noi avem nevoie unii de alții.', s: { obiecte: [], card: { titlu: '⭐ La ce folosesc meseriile', randuri: ['Meseriile ne dau hrană, sănătate, case și siguranță.', 'Avem nevoie unii de alții.', 'Orice muncă merită respect și o poate face oricine.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fiecare meserie ajută comunitatea: hrană, sănătate, case, siguranță. Orice meserie o pot face și femeile, și bărbații.' });
  return [
    e('Cine coace pâinea?', null, 'brutarul', ['morarul', 'fermierul']),
    e('Cine cultivă grâul?', null, 'fermierul', ['brutarul', 'vânzătorul']),
    e('🗑️ Ce s-ar întâmpla fără salubritate?', 'Ce s-ar întâmpla fără oamenii care strâng gunoiul?', 'gunoi peste tot', ['nimic', 'un oraș mai curat']),
    e('Care meserie merită respect?', null, 'toate meseriile', ['doar cele de birou', 'niciuna']),
    e('Cine poate fi pilot de avion?', null, 'oricine învață', ['doar băieții', 'doar fetele']),
    e('Cine are grijă de siguranța noastră?', null, 'polițistul', ['cofetarul', 'grădinarul']),
  ];
}
