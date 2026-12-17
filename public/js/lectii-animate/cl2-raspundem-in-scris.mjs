// Comunicare în limba română, clasa a II-a: Răspundem în scris la întrebări despre un text – găsim cuvântul
// întrebării (Cine? Ce? Unde? Când? De ce?), căutăm răspunsul în text și scriem o propoziție întreagă,
// care repetă cuvintele întrebării, cu literă mare și punct. Profesor: Bipo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-raspundem-in-scris', titlu: 'Răspundem în scris la întrebări', icon: '❓', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-raspundem-in-scris'] };
export const CAPITOLE = ['Pornim', 'Cuvântul întrebării', 'Răspunsul întreg', 'Încearcă tu', 'Regula'];

// textul de pe tablă: titlul și propozițiile; rândurile din `lumina` pulsează
const TEXT = [['tt', 'Mărul bunicului'], ['t0', 'Primăvara, Ana și bunicul au plantat un măr.'], ['t1', 'L-au plantat în grădină, lângă fântână.'], ['t2', 'Ana a udat pomul în fiecare zi.'], ['t3', 'Toamna, mărul a dat primele mere.'], ['t4', 'Ana s-a bucurat mult.']];
const text = (lumina = []) => coloanaCuv(TEXT, 45, { m: 20, bg: '#fef9c3' }, 62).map((o) => ({ ...o, lumina: lumina.includes(o.k), ...(o.k === 'tt' ? { bg: '#fde68a', m: 26 } : {}) }));
// cuvintele întrebării, fiecare cu ce cere
const CUVINTE = [['Cine?', 'o persoană'], ['Unde?', 'locul'], ['Când?', 'timpul'], ['De ce?', 'motivul']];
const cuvinte = (lumina = -1) => CUVINTE.map(([w, l], i) => ({ k: `c${i}`, w, l, box: true, bg: '#e0f2fe', m: 30, x: Math.round((624 * (i + 1)) / 5), y: 170, lumina: lumina === i }));
// întrebarea, apoi răspunsul scurt (tăiat) și răspunsul întreg
const raspuns = (intrebare, scurt, intreg, taie = false) => [
  { k: 'ri', w: intrebare, box: true, bg: '#e0f2fe', m: 24, x: 312, y: 80 },
  { k: 'rs', w: scurt, box: true, bg: '#fecaca', m: 24, x: 312, y: 180, tai: taie },
  ...(intreg ? [{ k: 'rf', w: intreg, box: true, bg: '#bbf7d0', m: 22, x: 312, y: 280, lumina: true }] : []),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi citim un text scurt și răspundem în scris la întrebări despre el. Citește-l cu mine.', s: { obiecte: text() } },
  { c: 'C', poza: 'gandeste', t: 'Pot să răspund doar cu un cuvânt, ca atunci când vorbim?' },
  { c: 'B', poza: 'bucuros', t: 'Când vorbim, da. Dar în scris răspundem cu o propoziție întreagă. Așa, oricine citește răspunsul înțelege despre ce este vorba.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi citim întrebarea cu atenție și căutăm cuvântul întrebării. El ne spune ce căutăm în text.', s: { obiecte: cuvinte() } },
  { c: 'B', poza: 'arata', t: 'Întrebarea cine cere o persoană. Unde cere locul. Când cere timpul. De ce cere motivul, iar răspunsul are de obicei cuvintele pentru că.', s: { obiecte: cuvinte(3) } },
  { c: 'B', q: { text: 'Întrebarea Când? ne cere…', rostit: 'Întrebarea când ne cere ce?', var: ['timpul', 'locul', 'o persoană'], corect: 'timpul', bine: 'Bravo! Când ne cere timpul: primăvara, ieri, la ora opt.', rau: 'Când ne cere timpul. Locul îl cere întrebarea unde.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Întrebarea este: Unde au plantat mărul? În text găsim: în grădină. Dar dacă scriem doar în grădină, răspunsul nu e întreg.', s: { obiecte: raspuns('Unde au plantat mărul?', 'În grădină.', null) } },
  { c: 'B', poza: 'arata', t: 'Luăm cuvintele din întrebare și adăugăm răspunsul: Ana și bunicul au plantat mărul în grădină. Acum e o propoziție întreagă!', s: { obiecte: raspuns('Unde au plantat mărul?', 'În grădină.', 'Ana și bunicul au plantat mărul în grădină.', true) } },
  { c: 'B', poza: 'arata', t: 'Nu uităm: răspunsul începe cu literă mare și se termină cu punct. Și scriem doar ce spune textul, nu ce ne închipuim noi.' },
  { c: 'B', q: { text: 'Cine a udat pomul? Care răspuns e scris bine?', rostit: 'Cine a udat pomul? Care răspuns este scris bine?', var: ['Ana a udat pomul.', 'Ana.', 'a udat pomul'], corect: 'Ana a udat pomul.', bine: 'Corect! E o propoziție întreagă, cu literă mare și punct.', rau: 'Răspunsul bine scris este: Ana a udat pomul. Repetă cuvintele întrebării.' }, s: { obiecte: text(['t2']) } },
  { cap: 3, c: 'B', q: { text: 'Când au plantat mărul?', rostit: null, var: ['Au plantat mărul primăvara.', 'Au plantat mărul toamna.', 'Primăvara.'], corect: 'Au plantat mărul primăvara.', bine: 'Bravo! Ai găsit timpul în text și ai scris o propoziție întreagă.', rau: 'Textul spune: primăvara. Răspunsul întreg este: Au plantat mărul primăvara.' }, s: { obiecte: text(['t0']) } },
  { c: 'B', q: { text: 'De ce s-a bucurat Ana?', rostit: null, var: ['mărul a dat mere', 'a nins mult', 'a plecat bunicul'], corect: 'mărul a dat mere', bine: 'Perfect! Scriem așa: Ana s-a bucurat pentru că mărul a dat mere.', rau: 'Textul spune că mărul a dat primele mere. Scriem: Ana s-a bucurat pentru că mărul a dat mere.' }, s: { obiecte: text(['t3', 't4']) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă întrebarea e Unde este fântâna? Scriu: Fântâna este în grădină, lângă măr?' },
  { c: 'B', poza: 'bucuros', t: 'Exact așa! Ai repetat cuvintele întrebării și ai adăugat răspunsul din text. Încearcă tu acasă cu orice poveste citită.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte pașii unui răspuns scris.', s: { obiecte: [], card: { titlu: '⭐ Răspundem în scris', randuri: ['Găsim cuvântul întrebării: Cine? Unde? Când? De ce?', 'Căutăm răspunsul în text.', 'Scriem o propoziție întreagă, cu literă mare și punct.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Repetă cuvintele întrebării și adaugă răspunsul din text, cu literă mare și punct.' });
  return [
    e('Ce întrebare cere locul?', null, 'Unde?', ['Cine?', 'Când?']),
    e('Cu ce cuvinte începe de obicei răspunsul la De ce?', 'Cu ce cuvinte începe de obicei răspunsul la întrebarea de ce?', 'pentru că', ['ieri', 'acolo']),
    e('Cine merge la școală? Care răspuns e întreg?', null, 'Mara merge la școală.', ['Mara.', 'la școală']),
    e('Când a nins? Care răspuns e întreg?', null, 'A nins ieri.', ['Ieri.', 'a nins ieri']),
    e('Cum se termină răspunsul scris?', null, 'cu punct', ['cu virgulă', 'fără semn']),
    e('De unde luăm răspunsul?', null, 'din text', ['din închipuire', 'de la colegi']),
  ];
}
