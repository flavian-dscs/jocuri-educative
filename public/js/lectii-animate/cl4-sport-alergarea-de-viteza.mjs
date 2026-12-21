// Educație fizică, clasa a IV-a: alergarea de viteză. Pasul alergător (sprijinul și zborul), legătura cu școala
// alergării, startul din picioare cu comenzile „Pe locuri”, „Gata” și semnalul, pasul alergător de accelerare
// (trunchiul se ridică treptat), pasul alergător lansat de viteză (pingea, genunchiul sus, brațele) și sosirea.
// Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-alergarea-de-viteza', titlu: 'Alergarea de viteză: startul din picioare, pasul de accelerare, pasul lansat', icon: '🏁', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-alergarea-de-viteza'] };
export const CAPITOLE = ['Pornim', 'Pasul alergător', 'Startul din picioare', 'Accelerare și pas lansat', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const FAZE = [['f1', 'startul'], ['f2', 'accelerarea'], ['f3', 'pasul lansat'], ['f4', 'sosirea']].map(([k, w], i) => et(k, w, 85 + i * 152, 70, '#bfdbfe', 21));
const PORNIM = [...FAZE, ob('om', '🏃', null, 312, 210, 110)];
const SIGUR = [
  ob('g1', '🔥', 'încălzirea întâi', 110, 120, 76), ob('g2', '👟', 'șiretul legat', 312, 120, 76), ob('g3', '🧱', 'loc de oprire', 514, 120, 76),
  et('g4', 'teren uscat, fiecare pe culoarul lui', 312, 290, '#bbf7d0', 21),
];
const PAS = [
  et('m1', 'mersul: mereu un picior pe sol', 312, 60, '#e5e7eb', 22),
  et('m2', 'alergarea: sprijin + zbor', 312, 120, '#fde68a', 22),
  ob('m3', '🦶', 'sprijinul: împing', 200, 240, 80), ob('m4', '🕊️', 'zborul: ambele sus', 430, 240, 80),
];
const START = coloanaCuv([
  ['p1', 'Pe locuri: piciorul puternic în față'],
  ['p2', 'celălalt în spate, la o talpă'],
  ['p3', 'Gata: genunchii îndoiți, trunchiul aplecat'],
  ['p4', 'greutatea pe piciorul din față'],
  ['p5', 'semnalul: împing și pornesc'],
], 60, { m: 20, bg: '#bbf7d0' }, 62);
const ACC = coloanaCuv([['a1', 'primii pași: scurți și foarte repezi'], ['a2', 'apoi tot mai lungi'], ['a3', 'trunchiul se ridică treptat']], 90, { m: 22, bg: '#fde68a' }, 75);
const LANSAT = coloanaCuv([
  ['l1', 'pe pingea'],
  ['l2', 'genunchiul urcă sus'],
  ['l3', 'piciorul din spate se întinde'],
  ['l4', 'brațele îndoite, înainte-înapoi'],
  ['l5', 'umerii relaxați, privirea înainte'],
], 60, { m: 21, bg: '#bfdbfe' }, 62);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, iepurașul cel iute. La clasa a treia ai învățat fazele unei curse de viteză. Azi le învățăm mai bine: startul din picioare, pasul de accelerare și pasul lansat de viteză.', s: { obiecte: PORNIM } },
  { c: 'B', poza: 'arata', t: 'Întâi, siguranța. Alergăm doar după încălzire, pe terenul de sport, cu șiretul legat bine. Terenul e uscat, fiecare stă pe culoarul lui, iar după sosire avem loc liber de oprire.', s: { obiecte: SIGUR } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prin ce se deosebește alergarea de mers? La mers, un picior atinge mereu solul. La alergare există o clipă în care ambele picioare sunt în aer. Aceasta este faza de zbor.', s: { obiecte: PAS } },
  { c: 'B', poza: 'arata', t: 'Pasul alergător are două momente: sprijinul, când piciorul împinge în sol, și zborul. Cu cât împingi mai puternic, cu atât pasul te duce mai departe.', s: { obiecte: cu(PAS, ['m3', 'm4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Prin ce se deosebește alergarea de mers?', var: ['are o fază de zbor', 'se face pe călcâie', 'brațele nu se mișcă'], corect: 'are o fază de zbor', bine: 'Corect! La alergare, o clipă, ambele picioare sunt în aer.', rau: 'La mers un picior atinge mereu solul. La alergare apare faza de zbor, când ambele picioare sunt în aer.' }, s: { obiecte: PAS } },
  { c: 'C', poza: 'gandeste', t: 'Și la ce folosesc exercițiile școlii alergării, ca genunchii sus?' },
  { c: 'B', poza: 'arata', t: 'Fiecare exersează o parte a pasului. Jocul de gleznă învață împingerea pe pingea, genunchii sus pregătesc avântul piciorului, iar pendularea gambei înapoi îl aduce repede înainte. Le facem la începutul orei, după încălzire.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Startul din picioare are comenzi. La comanda Pe locuri, vii la linie. Piciorul mai puternic stă în față, chiar în spatele liniei, fără s-o atingă. Celălalt stă în spate, la o talpă sau o talpă și jumătate.', s: { obiecte: cu(START, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La comanda Gata, îndoi genunchii, apleci trunchiul înainte și treci greutatea pe piciorul din față. Brațul opus piciorului din față stă înainte. Rămâi nemișcat și privești pista, la câțiva metri în față.', s: { obiecte: cu(START, ['p3', 'p4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Urmează semnalul: fluierul, o bătaie din palme sau cuvântul Start. Împingi puternic din ambele picioare, piciorul din spate pornește primul înainte, iar brațele lucrează energic.', s: { obiecte: cu(START, 'p5', { lumina: true }) } },
  { c: 'B', q: { text: 'La comanda „Gata”, unde trece greutatea corpului?', var: ['pe piciorul din față', 'pe piciorul din spate', 'pe călcâie'], corect: 'pe piciorul din față', bine: 'Bravo! Greutatea pe piciorul din față te ajută să pornești înainte, fără întârziere.', rau: 'La „Gata” apleci trunchiul și treci greutatea pe piciorul din față. Așa pornești mai iute.' }, s: { obiecte: START } },
  { c: 'B', q: { text: 'Pornești înainte de semnal. Ce se întâmplă?', var: ['e start greșit și se reia', 'câștig cursa', 'primesc un punct în plus'], corect: 'e start greșit și se reia', bine: 'Corect! Plecarea înainte de semnal e un start greșit, iar cursa se reia.', rau: 'Pornim doar la semnal. Dacă pleci înainte, e start greșit și toată lumea revine la linie.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'După start vine pasul alergător de accelerare. Primii pași sunt scurți și foarte repezi. Apoi devin tot mai lungi, iar trunchiul se ridică treptat. Așa crește viteza, pas cu pas.', s: { obiecte: ACC } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu mă ridic drept imediat după start?' },
  { c: 'B', poza: 'arata', t: 'Trunchiul aplecat te ajută să împingi înainte. Dacă te ridici brusc, frânezi. Te ridici încet, în timp ce prinzi viteză.', s: { obiecte: cu(ACC, 'a3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce se întâmplă cu trunchiul în timpul accelerării?', var: ['se ridică treptat', 'rămâne foarte aplecat', 'se lasă pe spate'], corect: 'se ridică treptat', bine: 'Bravo! Pe măsură ce viteza crește, trunchiul se ridică încet.', rau: 'La start trunchiul e aplecat, apoi se ridică treptat, pe măsură ce prinzi viteză. Nu dintr-odată.' }, s: { obiecte: ACC } },
  { c: 'B', poza: 'arata', t: 'Când ajungi la viteza cea mai mare, alergi cu pasul lansat de viteză. Calci pe pingea, genunchiul urcă sus, iar piciorul din spate se întinde complet când împinge. Trunchiul e aproape drept, ușor aplecat.', s: { obiecte: cu(LANSAT, ['l1', 'l2', 'l3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Brațele sunt îndoite din cot, cam în unghi drept, și se mișcă energic înainte și înapoi, pe lângă corp. Umerii și fața stau relaxate, iar privirea merge spre sosire.', s: { obiecte: cu(LANSAT, ['l4', 'l5'], { lumina: true }) } },
  { c: 'B', q: { text: 'La pasul lansat de viteză, pe ce parte a tălpii calci?', var: ['pe pingea', 'pe călcâi', 'pe marginea tălpii'], corect: 'pe pingea', bine: 'Corect! Pe pingea pasul e elastic și rapid.', rau: 'Călcâiul frânează. La viteză calcăm pe pingea, partea din față a tălpii.' }, s: { obiecte: LANSAT } },
  { c: 'B', poza: 'arata', t: 'La sosire nu încetinești. Treci linia în viteză și apleci pieptul înainte. Încetinești abia după linie, treptat, în câțiva pași.', s: { obiecte: cu(FAZE, 'f4', { lumina: true }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum alergăm de viteză.', s: { obiecte: [], card: { titlu: '⭐ Alergarea de viteză', randuri: ['Pasul alergător: sprijin și zbor.', 'Pe locuri: piciorul puternic în față, lângă linie.', 'Gata: genunchii îndoiți, greutatea în față.', 'Accelerarea: pași tot mai lungi, trunchiul se ridică.', 'Pasul lansat: pe pingea, genunchiul sus, brațele energic.', 'Sosirea: trec linia în viteză, apoi încetinesc.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Startul din picioare: Pe locuri, Gata, semnalul. Apoi accelerarea, cu trunchiul care se ridică treptat, pasul lansat pe pingea și sosirea în viteză.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Clipa în care ambele picioare sunt în aer se numește...', null, 'faza de zbor', ['faza de sprijin', 'faza de start'], 'La alergare, după împingere, corpul zboară o clipă.'),
    e('La comanda „Pe locuri”, piciorul mai puternic stă...', null, 'în față, lângă linie', ['în spate', 'pe linie'], 'Piciorul puternic stă în față, chiar în spatele liniei, fără s-o atingă.'),
    e('La comanda „Gata”, genunchii sunt...', null, 'ușor îndoiți', ['întinși', 'pe sol']),
    e('Ce picior pornește primul înainte, la semnal?', null, 'piciorul din spate', ['piciorul din față', 'amândouă odată'], 'Piciorul din față împinge, iar cel din spate face primul pas.'),
    e('La accelerare, pașii devin...', null, 'tot mai lungi', ['tot mai scurți', 'la fel de mici']),
    e('Brațele, la pasul lansat, sunt...', null, 'îndoite din cot', ['întinse', 'în șolduri'], 'Brațele îndoite, cam în unghi drept, se mișcă înainte și înapoi.'),
    e('Când încetinești la o cursă de viteză?', null, 'după linia de sosire', ['înainte de linie', 'la jumătate'], 'Treci linia în viteză și încetinești abia după ea.'),
  ];
}
