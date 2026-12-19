// Limba și literatura română, clasa a IV-a: deducții și concluzii simple – deducția (aflăm ce textul nu spune
// direct, din indiciile din text și din ce știm noi: cine a făcut, ce este un personaj, ce simte); dovada din text;
// concluzia (ideea care reiese din tot textul, începută cu „deci”, „așadar”), la un text literar și la unul
// informativ; spus direct, dedus sau inventat. Texte originale: „Biscuiții dispăruți” și „Cămila”, de Bipo.
// Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-deductii-concluzii', titlu: 'Deducții și concluzii simple din text', icon: '🕵️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-deductii-concluzii'] };
export const CAPITOLE = ['Pornim', 'Deducția', 'Concluzia', 'Spus, dedus sau inventat?', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Biscuiții dispăruți', x: 312, y: 36, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['x0', 'Mama a lăsat pe masă o farfurie cu biscuiți și a ieșit.'],
    ['x1', 'Când s-a întors, farfuria era goală.'],
    ['x2', 'Pe covor, o dâră de firimituri ducea până sub canapea.'],
    ['x3', 'De sub canapea se vedeau două labe albe, pline de firimituri.'],
    ['x4', 'Când mama l-a strigat, Rex a ieșit cu urechile lăsate,'],
    ['x5', 'fără să dea din coadă și fără să se uite la ea.'],
  ], 85, { m: 17 }, 52),
];
const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const FORMULA = [
  { k: 'g1', w: 'Textul spune: firimituri până sub canapea, labe albe.', box: true, bg: '#bfdbfe', m: 17, x: 312, y: 60 },
  { k: 'j1', e: '➕', x: 312, y: 115, m: 34 },
  { k: 'g2', w: 'Eu știu: câinii au labe și le plac biscuiții.', box: true, bg: '#e0f2fe', m: 17, x: 312, y: 170 },
  { k: 'j2', e: '⬇️', x: 312, y: 230, m: 40 },
  { k: 'g3', w: 'Deduc: Rex a mâncat biscuiții.', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 300 },
  { k: 'cine', e: '🐶', x: 560, y: 300, m: 50 },
];
const CONC_DEF = [
  { k: 'cd', w: 'Concluzia: ideea care reiese din tot textul.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 150 },
  { k: 'cd2', w: 'Deci… Așadar…', box: true, bg: '#fde68a', m: 26, x: 312, y: 250 },
];
const CAMILA = [
  { k: 'titlu', w: 'Cămila', x: 312, y: 36, m: 26, c: '#fde68a' },
  { k: 'cam', e: '🐪', x: 150, y: 330, m: 70 }, { k: 'des', e: '🏜️', x: 470, y: 330, m: 70 },
  ...coloanaCuv([
    ['k0', 'Cămila poate merge multe zile fără să bea apă.'],
    ['k1', 'Are tălpi late, care nu se afundă în nisip.'],
    ['k2', 'Genele ei lungi îi apără ochii de vântul plin de nisip.'],
  ], 95, { m: 17 }, 60),
];
const TREI = [
  { k: 's1', w: 'spus direct', l: 'scrie în text', box: true, bg: '#bfdbfe', m: 22, x: 110, y: 100 },
  { k: 's2', w: 'dedus', l: 'din indicii', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 100 },
  { k: 's3', w: 'inventat', l: 'fără sprijin în text', box: true, bg: '#fecdd3', m: 22, x: 514, y: 100 },
  { k: 'se1', e: '📖', x: 110, y: 240, m: 70 }, { k: 'se2', e: '🔍', x: 312, y: 240, m: 70 }, { k: 'se3', e: '💭', x: 514, y: 240, m: 70 },
];
const exemplu = (w) => [...TREI, { k: 'ex', w, box: true, bg: '#fde68a', m: 22, x: 312, y: 345 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi citim ca detectivii. Aflăm din text și lucruri pe care el nu le spune direct.' },
  { c: 'C', poza: 'gandeste', t: 'Cum să aflu ceva ce nu scrie în text?' },
  { c: 'B', poza: 'arata', t: 'Din indicii! Ascultă întâmplarea Biscuiții dispăruți. Mama a lăsat pe masă o farfurie cu biscuiți și a ieșit. Când s-a întors, farfuria era goală.', s: { obiecte: lumina(TEXT, ['x0', 'x1']) } },
  { c: 'B', poza: 'arata', t: 'Pe covor, o dâră de firimituri ducea până sub canapea. De sub canapea se vedeau două labe albe, pline de firimituri. Când mama l-a strigat, Rex a ieșit cu urechile lăsate, fără să dea din coadă și fără să se uite la ea.', s: { obiecte: lumina(TEXT, ['x2', 'x3', 'x4', 'x5']) } },

  // Deducția
  { cap: 1, c: 'B', q: { text: 'Cine a mâncat biscuiții?', rostit: null, var: ['Rex', 'mama', 'nu se poate afla'], corect: 'Rex', bine: 'Bravo! Textul nu spune asta direct. Dar firimiturile duc sub canapea, iar de acolo iese Rex, cu labele pline de firimituri.', rau: 'Urmărește indiciile: dâra de firimituri duce sub canapea, iar de acolo iese Rex, cu labele pline de firimituri.' }, s: { obiecte: lumina(TEXT, ['x2', 'x3']) } },
  { c: 'B', poza: 'arata', t: 'Ce ai făcut tu se numește deducție. Deducția este un lucru pe care îl aflăm singuri, punând laolaltă indiciile din text și ce știm noi din viață.', s: { obiecte: FORMULA } },
  { c: 'C', poza: 'bucuros', t: 'Am mai dedus ceva: Rex e un câine! Textul spune că nu a dat din coadă, iar câinii dau din coadă când sunt veseli.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai pus laolaltă ce spune textul și ce știi tu despre câini. Textul nu scrie nicăieri cuvântul câine, dar tu l-ai descoperit.' },
  { c: 'B', q: { text: 'Cum se simte Rex când îl strigă mama?', rostit: null, var: ['rușinat', 'vesel', 'flămând'], corect: 'rușinat', bine: 'Corect! Urechile lăsate, coada nemișcată și privirea ferită arată că Rex știe că a greșit.', rau: 'Uită-te la indicii: urechile lăsate, coada nemișcată, nu se uită la mama. Așa arată un cățel rușinat.' }, s: { obiecte: lumina(TEXT, ['x4', 'x5']) } },
  { c: 'B', poza: 'arata', t: 'O deducție bună se poate dovedi. Dacă cineva te întreabă de unde știi, arăți rândurile din text. Dacă nu găsești niciun rând, înseamnă că ai inventat.', s: { obiecte: lumina(TEXT, ['x3', 'x4', 'x5']) } },

  // Concluzia
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum un cuvânt nou: concluzia. Concluzia este ideea la care ajungem după ce punem cap la cap tot ce am citit. De obicei o începem cu deci sau așadar.', s: { obiecte: CONC_DEF } },
  { c: 'B', poza: 'arata', t: 'Ascultă un text informativ. Cămila poate merge multe zile fără să bea apă. Are tălpi late, care nu se afundă în nisip. Genele ei lungi îi apără ochii de vântul plin de nisip.', s: { obiecte: CAMILA } },
  { c: 'B', q: { text: 'Ce concluzie tragem din text?', rostit: null, var: ['cămila e potrivită pentru deșert', 'cămila trăiește în apă', 'cămila nu are nevoie de ochi'], corect: 'cămila e potrivită pentru deșert', bine: 'Bravo! Fiecare fapt arată un ajutor în deșert: puțină apă, nisip moale, vânt cu nisip. Deci cămila e potrivită pentru viața în deșert.', rau: 'Adună faptele: rezistă fără apă, nu se afundă în nisip, ochii îi sunt apărați de nisip. Deci cămila e potrivită pentru deșert.' }, s: { obiecte: cu(CAMILA, ['k0', 'k1', 'k2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci concluzia nu stă scrisă într-un rând anume, ci reiese din toate rândurile.' },
  { c: 'B', poza: 'arata', t: 'Exact! Și o poveste are o concluzie. Din Biscuiții dispăruți putem spune: deci Rex a mâncat biscuiții și știe că nu avea voie.', s: { obiecte: lumina(TEXT, ['x1', 'x3', 'x5']) } },

  // Spus, dedus sau inventat?
  { cap: 3, c: 'B', poza: 'arata', t: 'Când răspundem la întrebări despre un text, întâlnim trei situații. Unele lucruri sunt spuse direct. Altele sunt deduse din indicii. Iar altele sunt inventate, fără niciun sprijin în text.', s: { obiecte: TREI } },
  { c: 'B', q: { text: '„Farfuria era goală.” Cum aflăm asta?', rostit: 'Farfuria era goală. Cum aflăm asta?', var: ['e spus direct', 'e dedus', 'e inventat'], corect: 'e spus direct', bine: 'Corect! Chiar așa scrie în text, în al doilea rând.', rau: 'Textul spune chiar cuvintele acestea: farfuria era goală. Este spus direct.' }, s: { obiecte: exemplu('Farfuria era goală.') } },
  { c: 'B', q: { text: '„Rex a stat ascuns sub canapea.” Cum aflăm asta?', rostit: 'Rex a stat ascuns sub canapea. Cum aflăm asta?', var: ['e dedus', 'e spus direct', 'e inventat'], corect: 'e dedus', bine: 'Bravo! Textul nu spune că Rex s-a ascuns. Dar labele de sub canapea și ieșirea lui la strigare ne arată asta.', rau: 'Nu scrie că Rex s-a ascuns. Îl deducem din indicii: labele albe de sub canapea și faptul că de acolo a ieșit.' }, s: { obiecte: exemplu('Rex a stat ascuns sub canapea.') } },
  { c: 'B', q: { text: '„Rex vrea o minge nouă.” Ce este?', rostit: 'Rex vrea o minge nouă. Ce este?', var: ['inventat', 'spus direct', 'dedus'], corect: 'inventat', bine: 'Corect! Nimic din text nu vorbește despre o minge. Este inventat.', rau: 'Caută în text vreun indiciu despre o minge. Nu există niciunul, deci este inventat.' }, s: { obiecte: exemplu('Rex vrea o minge nouă.') } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum citim ca detectivii.', s: { obiecte: [], card: { titlu: '⭐ Deducții și concluzii', randuri: ['Deducția: aflu ce textul nu spune direct.', 'Pun laolaltă indiciile din text și ce știu.', 'Concluzia: ideea care reiese din tot textul.', 'O încep cu deci sau așadar.', 'Pot arăta în text pe ce mă sprijin.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Deducem din indiciile din text și din ce știm noi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este o deducție?', null, 'ce aflu din indicii', ['ce scrie direct', 'ce inventez eu']),
    e('Cu ce cuvânt începem des o concluzie?', null, 'deci', ['poate', 'odată'], 'Concluzia începe des cu deci sau așadar.'),
    e('Ion a intrat ud leoarcă, cu umbrela întoarsă pe dos. Ce deduci?', null, 'afară plouă și bate vântul', ['afară e soare', 'Ion a fost la piscină'], 'Hainele ude și umbrela întoarsă sunt indiciile.'),
    e('Maria căsca și abia își ținea ochii deschiși. Cum se simte?', null, 'obosită', ['furioasă', 'speriată'], 'Căscatul și ochii care se închid sunt indicii de oboseală.'),
    e('Ursul polar are blana deasă și un strat gros de grăsime. Ce concluzie tragi?', null, 'e pregătit pentru frig', ['îi place căldura', 'trăiește în deșert'], 'Adunăm faptele și vedem ce reiese din toate.'),
    e('Textul spune: Pisica doarme pe pervaz. Ce este inventat?', null, 'pisica visează un șoarece', ['pisica e pe pervaz', 'pisica doarme'], 'Inventat este ce nu are niciun sprijin în text.'),
  ];
}
