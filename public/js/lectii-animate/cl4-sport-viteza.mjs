// Educație fizică, clasa a IV-a: viteza în situații tot mai grele. Viteza de reacție la semnale vizuale, auditive și
// tactile, din poziții de plecare variate; viteza de execuție și de repetiție în acțiuni complexe (întâi corect, apoi
// repede); viteza de deplasare pe distanțe și direcții variate, după repere și cu parteneri de întrecere (schimbarea
// direcției în siguranță); viteza împreună cu forța, îndemânarea și rezistența. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-viteza', titlu: 'Viteza: reacție, execuție, deplasare și viteza combinată cu alte calități', icon: '⚡', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-viteza'] };
export const CAPITOLE = ['Pornim', 'Reacția la semnale', 'Execuție și repetiție', 'Deplasare și combinații', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const FETE = rand([['f1', '👀', 'de reacție'], ['f2', '👏', 'de execuție'], ['f3', '🏃', 'de deplasare']], 140, { m: 80 });
const SEMNALE = [
  ob('s1', '👀', 'vizual: îl vezi', 110, 110, 80), ob('s2', '👂', 'auditiv: îl auzi', 312, 110, 80), ob('s3', '🤚', 'tactil: îl simți', 514, 110, 80),
  et('s4', 'stegulețul · fluierul · atingerea pe umăr', 312, 280, '#fde68a', 21),
];
const POZITII = [
  ob('p1', '🧘', 'din șezând', 110, 120, 80), ob('p2', '🛌', 'din culcat', 312, 120, 80), ob('p3', '↩️', 'cu spatele spre sosire', 514, 120, 80),
  et('p4', 'pornim la semnal, din poziții diferite', 312, 290, '#bfdbfe', 21),
];
const EXEC = [
  et('e1', 'execuție: o mișcare, foarte iute', 312, 50, '#fde68a', 22),
  et('e2', 'repetiție: aceeași mișcare, de multe ori', 312, 110, '#fde68a', 22),
  ...rand([['e3', '🤾', 'prinzi și pasezi'], ['e4', '⛹️', 'dribling printre jaloane'], ['e5', '🦶', 'pași mărunți pe loc']], 230, { m: 70, cls: 'ingust' }),
];
const DIRECTII = [
  ob('d1', '⬆️', 'înainte', 90, 100, 60), ob('d2', '↔️', 'lateral', 240, 100, 60), ob('d3', '〰️', 'în zigzag', 390, 100, 60), ob('d4', '🔁', 'suveica', 530, 100, 60),
  et('d5', 'repere: jaloane, linii, conuri', 312, 240, '#bfdbfe', 22),
  et('d6', 'parteneri: în perechi, „prinde-l”', 312, 300, '#bbf7d0', 22),
];
const SCHIMBARE = coloanaCuv([['c1', '1. frânez cu pași mărunți'], ['c2', '2. cobor puțin, genunchii îndoiți'], ['c3', '3. împing în noua direcție']], 90, { m: 23, bg: '#bbf7d0' }, 72);
const COMBINATII = [
  ob('k1', '💪', 'viteză + forță: săritura, aruncarea', 110, 120, 76),
  ob('k2', '🤹', 'viteză + îndemânare: zigzag cu mingea', 312, 120, 76),
  ob('k3', '🔄', 'viteză + rezistență: ștafete repetate', 514, 120, 76),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, cel mai iute iepuraș! Știi deja cele trei fețe ale vitezei: de reacție, de execuție și de deplasare. Azi le folosim în situații tot mai grele.', s: { obiecte: FETE } },
  { c: 'C', poza: 'gandeste', t: 'Mai grele? Adică?' },
  { c: 'B', poza: 'arata', t: 'Adică nu mai alergi doar drept înainte, la fluier. Pornești din poziții diferite, schimbi direcția, alergi cu mingea sau te întreci cu un coleg.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Viteza de reacție este timpul dintre semnal și prima mișcare. Semnalele pot fi vizuale, pe care le vezi, auditive, pe care le auzi, și tactile, pe care le simți prin atingere.', s: { obiecte: SEMNALE } },
  { c: 'B', q: { text: 'Partenerul te atinge pe umăr și pornești. Ce semnal a fost?', var: ['tactil', 'vizual', 'auditiv'], corect: 'tactil', bine: 'Corect! Atingerea o simți prin piele: e un semnal tactil.', rau: 'Atingerea nu o vezi și nu o auzi, o simți. E un semnal tactil.' }, s: { obiecte: cu(SEMNALE, 's3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pornim și din poziții diferite: din șezând, din culcat sau cu spatele spre direcția de alergare. La semnal ne ridicăm sau ne întoarcem cât mai iute și fugim.', s: { obiecte: POZITII } },
  { c: 'B', poza: 'arata', t: 'Reacția e mai grea când trebuie să alegi: la cartonașul verde fugi spre dreapta, la cel roșu spre stânga. Ochii văd, creierul alege, iar mușchii pornesc.' },
  { c: 'B', q: { text: 'Ce fel de semnal este fluierul?', var: ['auditiv', 'vizual', 'tactil'], corect: 'auditiv', bine: 'Bravo! Fluierul îl auzi, deci e auditiv.', rau: 'Fluierul nu îl vezi și nu îl simți prin atingere, îl auzi. E un semnal auditiv.' }, s: { obiecte: SEMNALE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Viteza de execuție înseamnă să faci o mișcare foarte iute, dar corect. Viteza de repetiție înseamnă să repeți aceeași mișcare cât mai des, într-un timp scurt.', s: { obiecte: EXEC } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra le folosim în acțiuni complexe, din mai multe mișcări legate: prinzi mingea și o pasezi imediat, sau driblezi mingea printre jaloane.', s: { obiecte: cu(EXEC, ['e3', 'e4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mă grăbesc și scap mingea?' },
  { c: 'B', poza: 'arata', t: 'Atunci încetinești puțin. Întâi învățăm mișcarea corect, încet, apoi o facem tot mai repede. Viteza fără o mișcare corectă nu ne ajută.' },
  { c: 'B', q: { text: 'Ce înveți întâi la o mișcare nouă?', var: ['s-o faci corect', 's-o faci cât mai repede'], corect: 's-o faci corect', bine: 'Corect! Mișcarea corectă devine apoi, cu exercițiu, și rapidă.', rau: 'Dacă ne grăbim de la început, greșim. Întâi corect, apoi tot mai repede.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Viteza de deplasare o lucrăm pe distanțe scurte și pe direcții variate: înainte, lateral, în zigzag sau la suveică, adică până la o linie și înapoi. Ne ajută reperele, ca jaloanele și liniile, și partenerii de întrecere.', s: { obiecte: DIRECTII } },
  { c: 'B', poza: 'arata', t: 'Când schimbi direcția, frânezi cu pași mărunți, cobori puțin, cu genunchii îndoiți, apoi împingi în noua direcție. Nu te răsuci pe un singur picior.', s: { obiecte: SCHIMBARE } },
  { c: 'B', q: { text: 'Cum schimbi direcția în siguranță?', var: ['frânez cu pași mărunți', 'mă răsucesc pe un picior', 'mă opresc brusc, drept'], corect: 'frânez cu pași mărunți', bine: 'Bravo! Pașii mărunți și genunchii îndoiți te țin în echilibru.', rau: 'Răsucirea pe un picior și oprirea bruscă pot răni genunchiul sau glezna. Frânăm cu pași mărunți.' }, s: { obiecte: SCHIMBARE } },
  { c: 'B', poza: 'arata', t: 'Viteza se combină cu celelalte calități. Cu forța, la sărituri și aruncări făcute exploziv. Cu îndemânarea, la zigzagul cu mingea. Cu rezistența, la mai multe alergări scurte, ca la ștafete.', s: { obiecte: COMBINATII } },
  { c: 'B', q: { text: 'Alergi în zigzag și driblezi mingea. Viteza se combină cu...', var: ['îndemânarea', 'forța', 'mobilitatea'], corect: 'îndemânarea', bine: 'Corect! Mingea și zigzagul cer îndemânare.', rau: 'Când alergi repede și controlezi mingea printre jaloane, folosești viteza și îndemânarea.' }, s: { obiecte: cu(COMBINATII, 'k2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Siguranța: viteza o lucrăm după încălzire, cât suntem odihniți, cu alergări scurte și pauze. După sosire lăsăm loc de oprire, departe de pereți.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum folosim viteza în situații tot mai grele.', s: { obiecte: [], card: { titlu: '⭐ Viteza', randuri: ['Reacția: la semnale vizuale, auditive, tactile, din poziții diferite.', 'Execuția și repetiția: întâi corect, apoi tot mai repede.', 'Deplasarea: pe direcții variate, după repere, cu parteneri.', 'Schimbarea direcției: pași mărunți, genunchii îndoiți.', 'După încălzire, scurt, cu pauze și loc de oprire.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Semnalele pot fi vizuale, auditive sau tactile. Mișcările le facem întâi corect, apoi repede. Schimbăm direcția cu pași mărunți. Viteza se combină cu forța, îndemânarea și rezistența.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('🚩 Profesorul coboară stegulețul. Semnalul este...', 'Profesorul coboară stegulețul. Ce fel de semnal este?', 'vizual', ['auditiv', 'tactil'], 'Stegulețul îl vedem cu ochii, deci semnalul e vizual.'),
    e('O bătaie din palme este un semnal...', null, 'auditiv', ['vizual', 'tactil'], 'Bătaia din palme o auzim.'),
    e('Pași mărunți pe loc, cât mai mulți în zece secunde, antrenează viteza de...', null, 'repetiție', ['reacție', 'deplasare'], 'Aceeași mișcare, repetată cât mai des, arată viteza de repetiție.'),
    e('Alergarea până la o linie și înapoi se numește...', null, 'suveică', ['zigzag', 'ștafetă'], 'La suveică alergăm până la o linie și ne întoarcem.'),
    e('O săritură făcută exploziv combină viteza cu...', null, 'forța', ['îndemânarea', 'rezistența'], 'Săritura și aruncarea cer viteză și forță, adică putere.'),
    e('Când antrenăm viteza?', null, 'după încălzire, odihniți', ['la final, obosiți', 'fără încălzire'], 'Mușchii încălziți și odihniți sunt rapizi și nu se accidentează.'),
    e('Ce lași după linia de sosire?', null, 'loc de oprire', ['un perete', 'o bancă'], 'După sosire încetinim treptat, deci avem nevoie de loc liber.'),
  ];
}
