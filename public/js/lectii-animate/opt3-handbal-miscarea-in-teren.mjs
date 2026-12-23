// Minihandbal (opțional), clasa a III-a: în atac – poziția fundamentală (înaltă, medie) și mișcarea în teren:
// alergarea lansată, schimbarea de direcție simplă și dublă, săriturile (de pe loc și cu elan, cu bătaie pe un
// picior și pe ambele), opririle, pornirile și întoarcerile. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-handbal-miscarea-in-teren', titlu: 'Poziția fundamentală și mișcarea în teren', icon: '🏃', clasa: 3, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minihandbal-miscarea-in-teren'] };
export const CAPITOLE = ['Pornim', 'Poziția fundamentală', 'Alergăm și schimbăm direcția', 'Sărituri, opriri, întoarceri', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['poz', '🧍', 'poziția'], ['alerg', '🏃', 'alergarea'], ['sar', '🦘', 'săritura'], ['opr', '✋', 'oprirea']], 170, { m: 80 });
const POZITIA = coloanaCuv([['p1', 'picioarele depărtate cât umerii'], ['p2', 'genunchii puțin îndoiți'], ['p3', 'greutatea pe partea din față a tălpii'], ['p4', 'brațele pregătite, privirea la joc']], 90, { m: 21, bg: '#bbf7d0' }, 75);
const INALTIMI = [
  { k: 'inalta', e: '🧍', m: 110, x: 200, y: 160, l: 'înaltă: aproape drept' },
  { k: 'medie', e: '🧎', m: 100, x: 424, y: 170, l: 'medie: genunchii mai îndoiți' },
];
const DIRECTII = [
  et('simpla', 'simplă: o singură schimbare ↗', 180, 120, '#bfdbfe', 20),
  et('dubla', 'dublă: stânga, apoi dreapta ↗↖', 440, 120, '#fde68a', 20),
  { k: 'cop', e: '🏃', m: 80, x: 312, y: 240 },
  et('pas', 'pasul de pe piciorul din exterior împinge corpul', 312, 340, '#eff6ff', 18),
];
const SARITURI = [
  et('loc', 'de pe loc: bătaie pe ambele picioare', 312, 100, '#bbf7d0', 20),
  et('elan', 'cu elan: alergăm și ne desprindem de pe un picior', 312, 180, '#bfdbfe', 20),
  { k: 'k', e: '🦘', m: 90, x: 312, y: 290 },
];
const OPRIRI = coloanaCuv([['o1', 'oprire într-un timp: ambele picioare odată'], ['o2', 'oprire în doi timpi: un picior, apoi celălalt'], ['o3', 'întoarcere: pe vârful unui picior, ca un compas']], 110, { m: 20, bg: '#fde68a' }, 85);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un bun jucător de minihandbal știe cum să stea și cum să se miște în teren. Azi învățăm poziția fundamentală, alergarea, schimbările de direcție, săriturile, opririle și întoarcerile.', s: { obiecte: START } },

  // Poziția fundamentală
  { cap: 1, c: 'B', poza: 'arata', t: 'Poziția fundamentală este poziția din care pornim la orice acțiune. Stăm cu picioarele depărtate cam cât lățimea umerilor, cu genunchii puțin îndoiți și cu greutatea pe partea din față a tălpii.', s: { obiecte: POZITIA } },
  { c: 'B', poza: 'arata', t: 'Brațele sunt pregătite, puțin în față, ca să primim mingea. Privirea este la joc: la minge, la colegi, la adversari. Din această poziție putem porni repede în orice direcție.', s: { obiecte: cu(POZITIA, 'p4', { lumina: true }) } },
  { c: 'B', q: { text: 'În poziția fundamentală, cum stau genunchii?', var: ['puțin îndoiți', 'complet întinși', 'pe sol'], corect: 'puțin îndoiți', bine: 'Corect! Genunchii îndoiți ne ajută să pornim repede.', rau: 'În poziția fundamentală genunchii sunt puțin îndoiți, gata de pornire.' } },
  { c: 'B', poza: 'arata', t: 'În atac folosim două înălțimi. Poziția înaltă, aproape dreaptă, când așteptăm mingea sau o pasăm. Poziția medie, cu genunchii mai îndoiți, când ne pregătim să pornim brusc sau să sărim.', s: { obiecte: INALTIMI } },
  { c: 'B', q: { text: 'Unde stă greutatea corpului în poziția fundamentală?', var: ['pe partea din față a tălpii', 'pe călcâie', 'pe un singur picior'], corect: 'pe partea din față a tălpii', bine: 'Bravo! Așa pornim ca un arc.', rau: 'Greutatea stă pe partea din față a tălpii. Pe călcâie am porni prea încet.' } },

  // Alergăm și schimbăm direcția
  { cap: 2, c: 'B', poza: 'arata', t: 'Alergarea lansată este alergarea rapidă, cu pași lungi și elastici, în care pornim din mers sau din alergare ușoară și accelerăm. O folosim când pornim pe contraatac, spre poarta adversă.', s: { obiecte: cu(START, 'alerg', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ca să scăpăm de un adversar, schimbăm direcția. Schimbarea simplă: o singură schimbare, de exemplu spre dreapta. Schimbarea dublă: întâi un pas spre stânga, ca să-l păcălim pe adversar, apoi plecăm repede spre dreapta.', s: { obiecte: DIRECTII } },
  { c: 'B', poza: 'arata', t: 'Secretul: piciorul din exterior împinge puternic în sol, iar corpul se apleacă puțin în direcția nouă. Nu schimbăm direcția dintr-o alergare cu picioarele țepene, ca să nu alunecăm.', s: { obiecte: cu(DIRECTII, 'pas', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci la schimbarea dublă îl păcălesc pe adversar cu primul pas?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Primul pas îl trimite pe adversar într-o parte, iar tu pleci în cealaltă.', s: { obiecte: cu(DIRECTII, 'dubla', { lumina: true }) } },
  { c: 'B', q: { text: 'Un pas spre stânga, apoi plecare repede spre dreapta. Ce este?', var: ['schimbarea dublă de direcție', 'schimbarea simplă de direcție', 'oprirea într-un timp'], corect: 'schimbarea dublă de direcție', bine: 'Corect! Două schimbări, una după alta.', rau: 'Când schimbăm direcția de două ori, una după alta, facem schimbarea dublă.' } },

  // Sărituri, opriri, întoarceri
  { cap: 3, c: 'B', poza: 'arata', t: 'Săriturile le facem de pe loc sau cu elan. De pe loc, ne desprindem de obicei de pe ambele picioare. Cu elan, alergăm câțiva pași și ne desprindem de pe un picior, cu bătaie puternică, ca la aruncarea din săritură.', s: { obiecte: SARITURI } },
  { c: 'B', q: { text: 'La săritura cu elan, de pe ce ne desprindem de obicei?', var: ['de pe un picior', 'de pe ambele mâini', 'de pe genunchi'], corect: 'de pe un picior', bine: 'Bravo! Bătaia pe un picior ne ridică după alergare.', rau: 'După câțiva pași de elan, ne desprindem de pe un picior.' } },
  { c: 'B', poza: 'arata', t: 'Ne oprim în două feluri. Oprirea într-un timp: aterizăm pe ambele picioare deodată. Oprirea în doi timpi: punem un picior, apoi pe celălalt. În ambele, genunchii se îndoaie și corpul rămâne în echilibru.', s: { obiecte: cu(OPRIRI, ['o1', 'o2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pornirea o facem din poziția fundamentală, cu primul pas scurt și rapid. Întoarcerea o facem pe vârful unui picior, ca un compas: piciorul acela rămâne pe loc, iar celălalt ne rotește corpul.', s: { obiecte: cu(OPRIRI, 'o3', { lumina: true }) } },
  { c: 'B', q: { text: 'Aterizezi pe ambele picioare deodată. Ce fel de oprire este?', var: ['oprirea într-un timp', 'oprirea în doi timpi', 'întoarcerea'], corect: 'oprirea într-un timp', bine: 'Corect! Un singur timp, ambele picioare odată.', rau: 'Când punem ambele picioare deodată, facem oprirea într-un timp.' } },
  { c: 'B', q: { text: 'Cum ne întoarcem pe loc, ca un compas?', var: ['pe vârful unui picior, care rămâne pe loc', 'sărind cu ambele picioare', 'târând ambele picioare'], corect: 'pe vârful unui picior, care rămâne pe loc', bine: 'Bravo! Piciorul acela e axul compasului.', rau: 'La întoarcere, un picior rămâne pe loc, pe vârf, iar celălalt rotește corpul.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum stăm și cum ne mișcăm în teren.', s: { obiecte: [], card: { titlu: '⭐ Poziția și mișcarea în teren', randuri: ['Poziția fundamentală: genunchii îndoiți, greutatea în față', 'În atac: poziție înaltă sau medie', 'Schimbare simplă: o dată; dublă: de două ori', 'Săritură cu elan: bătaie pe un picior', 'Oprire într-un timp sau în doi timpi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Poziția fundamentală: picioarele depărtate, genunchii puțin îndoiți, greutatea pe partea din față a tălpii. Schimbarea simplă de direcție se face o dată, cea dublă de două ori. La săritura cu elan ne desprindem de pe un picior. Oprirea într-un timp: ambele picioare deodată.' });
  return [
    e('În poziția fundamentală, picioarele sunt depărtate cam cât...', null, 'umerii', ['o palmă', 'un pas uriaș']),
    e('Din poziția fundamentală putem porni...', null, 'în orice direcție', ['doar înainte', 'doar înapoi']),
    e('🏃 Schimbarea de direcție făcută o singură dată se numește...', 'Cum se numește schimbarea de direcție făcută o singură dată?', 'simplă', ['dublă', 'triplă']),
    e('Oprirea în doi timpi: punem...', null, 'un picior, apoi pe celălalt', ['ambele mâini pe sol', 'ambele picioare deodată']),
    e('🦘 De pe loc sărim, de obicei, de pe...', 'De pe loc, de pe ce sărim de obicei?', 'ambele picioare', ['un deget', 'genunchi']),
    e('La întoarcere, piciorul pe care ne rotim...', null, 'rămâne pe loc', ['sare în sus', 'pleacă primul']),
  ];
}
