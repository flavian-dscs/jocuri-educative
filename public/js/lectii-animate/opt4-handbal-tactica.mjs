// Opțional Minihandbal, clasa a IV-a: acțiuni tactice: în atac, demarcajul direct, angajarea pivotului și aruncarea
// la poartă; în apărare, replierea promptă și oportună, marcajul adversarului direct și respingerea mingii. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-handbal-tactica', titlu: 'Demarcajul, pivotul, replierea și marcajul', icon: '🧠', clasa: 4, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minihandbal-tactica'] };
export const CAPITOLE = ['Pornim', 'Demarcajul direct', 'Angajarea pivotului', 'Replierea și marcajul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['dem', '🏃', 'demarcajul'], ['piv', '🎯', 'pivotul'], ['rep', '↩️', 'replierea']], 170, { m: 90 });
const DEMARCAJ = [
  ob('ap', '🛡️', 'apărătorul direct', 230, 200, 70),
  ob('at', '🏃', 'eu, fără minge', 330, 200, 70),
  ob('col', '🤾', 'colegul cu mingea', 312, 60, 70),
  et('a', '1. pornesc într-o parte', 140, 320, '#bbf7d0', 18), et('b', '2. schimb brusc direcția', 312, 320, '#bbf7d0', 18), et('c', '3. cer mingea, liber', 484, 320, '#bbf7d0', 18),
];
const PIVOT = [
  { k: 'poarta', e: '🥅', x: 312, y: 370, m: 70 },
  ob('d1', '🛡️', '', 220, 280, 55), ob('piv', '🎯', 'pivotul', 312, 280, 60), ob('d2', '🛡️', '', 404, 280, 55),
  ob('ext', '🤾', 'interul cu mingea', 312, 90, 70),
  et('n', 'pasă scurtă, rapidă, la pivotul liber', 312, 180, '#fde68a', 18),
];
const REPLIERE = [
  ob('pier', '❌', 'am pierdut mingea', 470, 90, 60),
  { k: 'sag', w: '← ← ← înapoi, în viteză', c: '#ffffff', m: 22, x: 312, y: 170 },
  ob('poarta', '🥅', 'poarta noastră', 110, 170, 70),
  et('m', 'apoi fiecare își marchează adversarul direct', 312, 270, '#bfdbfe', 19),
  et('r', 'la aruncare: brațele sus, resping mingea', 312, 340, '#bfdbfe', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Tactica înseamnă să gândești în joc: unde alergi, cui pasezi, ce faci când ai pierdut mingea. Azi învățăm trei idei: demarcajul, angajarea pivotului și replierea, urmată de marcajul adversarului direct.', s: { obiecte: START } },

  // Demarcajul direct
  { cap: 1, c: 'B', poza: 'arata', t: 'Adversarul direct este jucătorul care te marchează pe tine. Demarcajul direct înseamnă să scapi de el ca să poți primi mingea liber. Fără minge, pornești într-o parte, apoi schimbi brusc direcția și viteza.', s: { obiecte: DEMARCAJ } },
  { c: 'B', poza: 'arata', t: 'Când ești liber, ceri mingea cu brațul ridicat sau strigând numele colegului. Colegul cu mingea te vede și pasează. Demarcajul se face fără să împingi apărătorul: doar cu mișcare, viteză și schimbare de direcție.', s: { obiecte: cu(DEMARCAJ, ['a', 'b', 'c'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă demarcajul direct?', var: ['scap de adversarul meu ca să primesc mingea', 'îmi împing adversarul', 'stau pe loc și aștept'], corect: 'scap de adversarul meu ca să primesc mingea', bine: 'Corect! Prin schimbare de direcție și viteză.', rau: 'Demarcajul înseamnă să scapi de adversarul direct, cu mișcare, ca să primești mingea liber.' } },
  { c: 'B', q: { text: 'Cu ce scapi corect de apărător?', var: ['cu schimbare de direcție și de viteză', 'împingându-l', 'ținându-l de tricou'], corect: 'cu schimbare de direcție și de viteză', bine: 'Bravo! Fără contact, doar mișcare.', rau: 'Scapi de apărător schimbând brusc direcția și viteza, fără să-l atingi.' } },

  // Angajarea pivotului
  { cap: 2, c: 'B', poza: 'arata', t: 'Pivotul este atacantul care joacă aproape de semicerc, printre apărători. A-l angaja înseamnă a-i trimite mingea atunci când e liber. Pivotul se întoarce repede spre poartă și aruncă de aproape.', s: { obiecte: PIVOT } },
  { c: 'B', poza: 'arata', t: 'Pasa la pivot trebuie să fie scurtă și rapidă, trecută printre apărători. Dacă pivotul e marcat strâns, nu forțăm pasa: pasăm în altă parte sau aruncăm noi la poartă, dacă avem culoar.', s: { obiecte: cu(PIVOT, 'n', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci pasez la pivot doar când e liber, iar el aruncă repede, de aproape!' },
  { c: 'B', q: { text: 'Unde joacă pivotul?', var: ['aproape de semicerc, printre apărători', 'lângă banca de rezerve', 'în poarta proprie'], corect: 'aproape de semicerc, printre apărători', bine: 'Corect! De acolo aruncă de aproape.', rau: 'Pivotul joacă lângă semicerc, printre apărătorii adverși.' } },
  { c: 'B', q: { text: 'Pivotul e marcat strâns. Ce faci?', var: ['pasez în altă parte sau arunc eu', 'forțez pasa la el', 'țin mingea mult timp'], corect: 'pasez în altă parte sau arunc eu', bine: 'Bravo! Alegem varianta bună.', rau: 'Dacă pivotul nu e liber, nu forțăm pasa: pasăm altundeva sau aruncăm, dacă avem culoar.' } },

  // Replierea și marcajul
  { cap: 3, c: 'B', poza: 'arata', t: 'Replierea: când am pierdut mingea, toată echipa se întoarce în viteză spre poarta noastră. Promptă înseamnă imediat, fără să ne oprim să ne supărăm. Oportună înseamnă la momentul potrivit și pe drumul cel mai scurt.', s: { obiecte: REPLIERE } },
  { c: 'B', poza: 'arata', t: 'Ajunși în apărare, fiecare își caută adversarul direct și îl marchează: stă între el și poarta noastră, în poziție de apărare. Când adversarul aruncă de la distanță, ridicăm brațele și încercăm să respingem mingea, fără să lovim aruncătorul.', s: { obiecte: cu(REPLIERE, ['m', 'r'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce faci imediat după ce echipa a pierdut mingea?', var: ['mă repliez în viteză spre poarta noastră', 'mă opresc și mă supăr', 'merg încet la centru'], corect: 'mă repliez în viteză spre poarta noastră', bine: 'Corect! Replierea promptă ne salvează de contraatac.', rau: 'Imediat după pierderea mingii ne repliem în viteză spre poarta noastră.' } },
  { c: 'B', q: { text: 'Unde stai când marchezi adversarul direct?', var: ['între el și poarta noastră', 'în spatele lui, lângă poarta adversă', 'pe linia de centru'], corect: 'între el și poarta noastră', bine: 'Bravo! Așa îi închizi drumul spre poartă.', rau: 'Apărătorul stă între adversarul lui și poarta noastră.' } },
  { c: 'B', poza: 'arata', t: 'Atacul și apărarea se leagă: după o aruncare a noastră ne repliem, după ce am recuperat mingea pornim din nou spre poarta adversă. Un jucător bun nu se oprește niciodată din gândit.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ideile tactice de azi.', s: { obiecte: [], card: { titlu: '⭐ Gândesc în joc', randuri: ['Demarcaj: schimb direcția și viteza, apoi cer mingea', 'Pivotul: pasă scurtă, rapidă, doar când e liber', 'Pierdem mingea: ne repliem imediat, în viteză', 'Marchez adversarul direct, între el și poartă', 'La aruncare: brațele sus, resping mingea'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Demarcajul: scap de adversarul direct schimbând direcția și viteza. Pivotul joacă lângă semicerc și primește pase scurte când e liber. După ce pierdem mingea ne repliem imediat și fiecare își marchează adversarul direct.' });
  return [
    e('Jucătorul care te marchează pe tine este adversarul...', null, 'direct', ['din tribună', 'de rezervă']),
    e('Atacantul care joacă aproape de semicerc se numește...', null, 'pivot', ['portar', 'arbitru']),
    e('Întoarcerea rapidă în apărare se numește...', null, 'repliere', ['fentă', 'dribling']),
    e('🏃 Scap de apărător prin schimbare de direcție și de...', 'Scap de apărător prin schimbare de direcție și de ce?', 'viteză', ['tricou', 'minge']),
    e('Când marchez, stau între adversar și...', null, 'poarta noastră', ['banca adversă', 'tribună']),
    e('Pasa la pivot trebuie să fie scurtă și...', null, 'rapidă', ['înaltă', 'lentă']),
  ];
}
