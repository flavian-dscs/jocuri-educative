// Educație fizică, clasa a III-a: Pozițiile Drepți și Pe loc repaus, raportul de la începutul orei,
// întoarcerile pe loc (la dreapta, la stânga, stânga-mprejur) și coloana de gimnastică. Profesor: Iepu.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-comenzi-drepti-repaus', titlu: 'Drepți, repaus, raportul și întoarcerile', icon: '🫡', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-comenzi-drepti-repaus'] };
export const CAPITOLE = ['Pornim', 'Drepți, repaus și raportul', 'Întoarcerile', 'Coloana de gimnastică', 'Regula'];

const om = (alt = {}) => ({ k: 'om', e: '🧍', m: 130, x: 120, y: 190, ...alt });
const DREPTI = coloanaCuv([['d1', 'călcâiele lipite, vârfurile depărtate'], ['d2', 'genunchii întinși'], ['d3', 'palmele lipite de coapse'], ['d4', 'bărbia dreaptă, privim înainte']], 80, { m: 20, bg: '#bbf7d0' }, 72, 400);
const REPAUS = coloanaCuv([['r1', 'piciorul stâng puțin înainte'], ['r2', 'greutatea pe ambele picioare'], ['r3', 'ne relaxăm, dar rămânem pe loc'], ['r4', 'nu vorbim, ascultăm']], 80, { m: 20, bg: '#bfdbfe' }, 72, 400);
const RAPORT = coloanaCuv([['ra1', 'Doamna profesoară,'], ['ra2', 'clasa a III-a A este pregătită pentru oră.'], ['ra3', 'Prezenți: 24. Absenți: 2.'], ['ra4', 'A raportat elevul de serviciu.']], 90, { m: 22, bg: '#fef9c3' }, 66);
const intoarcere = (w, l, sageata) => [om({ x: 200, m: 120 }), { k: 'sag', e: sageata, m: 80, x: 330, y: 190 }, { k: 'cmd', w, box: true, m: 26, bg: '#fde68a', l, x: 470, y: 190 }];
// coloana de gimnastică: trei rânduri, așezate în șah
const SAH = [0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((i) => ({ k: `g${r}${i}`, e: '🧍', m: 40, x: 120 + i * 130 + (r % 2 ? 65 : 0), y: 140 + r * 90 })));
const PROF = { k: 'prof', e: '🧑‍🏫', l: 'profesorul', m: 50, x: 312, y: 50 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja că o comandă are o parte de pregătire și una de execuție. Azi învățăm pozițiile Drepți și Pe loc repaus, raportul de la începutul orei, întoarcerile și coloana de gimnastică.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'La comanda Drepți, călcâiele sunt lipite, iar vârfurile tălpilor puțin depărtate. Genunchii sunt întinși, palmele lipite de coapse, iar privirea merge înainte.', s: { obiecte: [om(), ...DREPTI] } },
  { c: 'C', poza: 'gandeste', t: 'Și cât timp stăm în poziția Drepți?' },
  { c: 'B', poza: 'arata', t: 'Doar cât e nevoie: la raport, la aliniere sau înainte de o comandă nouă. Apoi primim comanda Pe loc repaus. Ducem piciorul stâng puțin înainte și ne relaxăm, dar nu plecăm din loc.', s: { obiecte: [om(), ...REPAUS] } },
  { c: 'B', q: { text: 'La comanda „Pe loc repaus!”, ce facem?', rostit: 'La comanda Pe loc repaus, ce facem?', var: ['ne relaxăm pe loc', 'plecăm la joacă', 'ne așezăm jos'], corect: 'ne relaxăm pe loc', bine: 'Corect! Ne odihnim puțin, dar rămânem la locul nostru și ascultăm.', rau: 'La Pe loc repaus ne relaxăm, dar rămânem pe loc. Nu plecăm și nu ne așezăm.' } },
  { c: 'B', poza: 'arata', t: 'După adunare urmează raportul. Elevul de serviciu iese în fața clasei, dă comanda Drepți și îi spune profesorului câți elevi sunt prezenți și câți lipsesc.', s: { obiecte: RAPORT } },
  { c: 'B', poza: 'arata', t: 'În timpul raportului, toată clasa stă nemișcată, în poziția Drepți. Profesorul salută clasa, copiii răspund la salut, apoi vine comanda Pe loc repaus.', s: { obiecte: [...RAPORT.map((o) => ({ ...o, y: o.y - 40 })), { k: 'salut', w: 'Bună ziua, copii!   Bună ziua!', box: true, m: 22, bg: '#bbf7d0', x: 312, y: 350 }] } },
  { c: 'B', q: { text: 'Ce poziție are clasa în timpul raportului?', var: ['drepți', 'pe loc repaus', 'șezând'], corect: 'drepți', bine: 'Bravo! Raportul se ascultă stând drepți.', rau: 'În timpul raportului toată clasa stă în poziția drepți.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Întoarcerile pe loc se fac în doi timpi. La comanda La dreapta, ne rotim spre dreapta pe călcâiul drept și pe vârful stâng. Apoi alipim piciorul stâng.', s: { obiecte: intoarcere('La dreapta!', 'un sfert de cerc', '↩️'), creta: ['timpul 1: ne rotim    timpul 2: alipim'], cretaY: 340 } },
  { c: 'B', poza: 'arata', t: 'La stânga e la fel, dar în oglindă: ne rotim pe călcâiul stâng și pe vârful drept, apoi alipim piciorul drept. Și de data aceasta facem un sfert de cerc.', s: { obiecte: intoarcere('La stânga!', 'un sfert de cerc', '↪️'), creta: ['timpul 1: ne rotim    timpul 2: alipim'], cretaY: 340 } },
  { c: 'B', poza: 'arata', t: 'La comanda Stânga împrejur, ne rotim spre stânga o jumătate de cerc. Ajungem cu spatele spre locul în care priveam înainte.', s: { obiecte: intoarcere('Stânga-mprejur!', 'o jumătate de cerc', '🔄'), creta: ['timpul 1: ne rotim    timpul 2: alipim'], cretaY: 340 } },
  { c: 'C', poza: 'gandeste', t: 'Deci dacă priveam spre tablă, după Stânga împrejur privesc spre ușă?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Și ține minte: brațele rămân lipite de corp în timpul întoarcerii, ca să nu atingem colegii.' },
  { c: 'B', q: { text: 'Pe ce călcâi ne rotim la comanda „La dreapta!”?', rostit: 'La comanda La dreapta, pe ce călcâi ne rotim?', var: ['pe călcâiul drept', 'pe călcâiul stâng', 'pe amândouă'], corect: 'pe călcâiul drept', bine: 'Corect! La dreapta, pe călcâiul drept și pe vârful stâng.', rau: 'La dreapta ne rotim pe călcâiul drept și pe vârful stâng, apoi alipim stângul.' } },
  { c: 'B', q: { text: 'Cât ne rotim la comanda „Stânga-mprejur!”?', rostit: 'Cât ne rotim la comanda Stânga împrejur?', var: ['o jumătate de cerc', 'un sfert de cerc', 'un cerc întreg'], corect: 'o jumătate de cerc', bine: 'Bravo! Ne întoarcem cu spatele, o jumătate de cerc.', rau: 'La Stânga împrejur facem o jumătate de cerc și ajungem cu spatele spre locul de dinainte.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pentru încălzire, clasa se așază în coloana de gimnastică: pe mai multe rânduri, cu spațiu mare între copii. Fiecare trebuie să poată întinde brațele în toate părțile fără să atingă pe cineva.', s: { creta: [], obiecte: [PROF, ...SAH] } },
  { c: 'B', poza: 'arata', t: 'Rândurile stau în șah: fiecare copil se așază în dreptul golului dintre doi colegi din rândul din față. Așa toți îl văd pe profesor.', s: { obiecte: [PROF, ...SAH.map((o) => (o.k.startsWith('g1') ? { ...o, lumina: true } : o))] } },
  { c: 'B', q: { text: 'De ce stăm departe unul de altul în coloana de gimnastică?', var: ['ca să nu ne lovim', 'ca să vorbim', 'ca să ne ascundem'], corect: 'ca să nu ne lovim', bine: 'Corect! Avem loc pentru brațe și picioare și nu ne lovim.', rau: 'Stăm depărtați ca să avem loc pentru exerciții și să nu ne lovim.' } },
  { c: 'C', poza: 'bucuros', t: 'Acasă pot exersa întoarcerile, iar fratele meu dă comenzile!' },
  { c: 'B', poza: 'bucuros', t: 'Da! Alegeți un loc liber, cu podea netedă, fără covor care alunecă. Cine dă comanda o spune clar, în două părți, ca un profesor adevărat.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la Drepți stăm nemișcați, la Pe loc repaus ne relaxăm fără să plecăm, iar întoarcerile le facem în doi timpi.', s: { obiecte: [], card: { titlu: '⭐ Comenzile lecției', randuri: ['Drepți: călcâiele lipite, palmele pe coapse, privim înainte', 'Pe loc repaus: stângul puțin înainte, ne relaxăm pe loc', 'La dreapta: pe călcâiul drept. La stânga: pe călcâiul stâng', 'Stânga-mprejur: o jumătate de cerc, spre stânga'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La Drepți avem călcâiele lipite și palmele pe coapse. La Pe loc repaus ducem stângul înainte și ne relaxăm. La dreapta ne rotim pe călcâiul drept, la stânga pe cel stâng, iar la Stânga-mprejur facem o jumătate de cerc.' });
  return [
    e('La „Drepți!”, palmele stau...', 'La comanda Drepți, unde stau palmele?', 'lipite de coapse', ['pe șolduri', 'la spate']),
    e('La „Pe loc repaus!” ducem înainte piciorul...', 'La comanda Pe loc repaus, ce picior ducem înainte?', 'stâng', ['drept', 'niciunul']),
    e('Cine prezintă raportul la începutul orei?', null, 'elevul de serviciu', ['profesorul', 'un părinte']),
    e('La „La stânga!”, după rotire alipim piciorul...', 'La comanda La stânga, după rotire, ce picior alipim?', 'drept', ['stâng', 'niciunul']),
    e('Privești spre tablă. După „Stânga-mprejur!” privești spre...', 'Privești spre tablă. După comanda Stânga împrejur, încotro privești?', 'partea opusă', ['tablă', 'tavan']),
    e('În coloana de gimnastică, rândurile stau...', null, 'în șah', ['lipite', 'unul peste altul']),
  ];
}
