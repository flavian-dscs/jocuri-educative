// Educație fizică, clasa a IV-a (varianta Aprofundată): comanda în două părți; pozițiile Drepți, Pe loc repaus și
// Depărtat-repaus (cum intrăm și cum revenim în Drepți); raportul complet (când se dă, ce cuprinde: clasa, efectivul,
// prezenți, absenți, scutiți, cine raportează; efectivul = prezenți + absenți; scutiții sunt prezenți) și salutul;
// întoarcerile pe loc, în doi timpi (Stânga-mprejur mereu spre stânga); pornirea și oprirea din mers, în doi timpi;
// cum conduce elevul de serviciu o secvență (unde stă, cum rostește comanda, cum verifică); exersăm raportul și
// orientarea; capcane; ordinea primelor minute ale orei și conducerea mersului. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-comenzi-raport-complet', baza: 'cl4-sport-comenzi-raport', titlu: 'Depărtat-repaus, raportul complet, pornirea și oprirea', icon: '📣', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-educatie-fizica-comenzi-raport-complet'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const PARTI = [et('cp', 'Clasa...', 190, 150, '#fde68a', 34), et('ce', 'Drepți!', 450, 150, '#bbf7d0', 34), et('c3', 'pregătire · pauză · execuție', 312, 270, '#f8fafc', 20)];
const POZITII = [
  { k: 'p1', e: '🧍', m: 90, x: 110, y: 100 }, et('t1', 'Drepți', 110, 190, '#bbf7d0', 20), et('d1', 'călcâiele lipite', 110, 245, '#f8fafc', 16), et('e1', 'palmele la coapse', 110, 290, '#f8fafc', 16),
  { k: 'p2', e: '🧍', m: 90, x: 312, y: 100 }, et('t2', 'Pe loc repaus', 312, 190, '#bfdbfe', 20), et('d2', 'stângul înainte', 312, 245, '#f8fafc', 16), et('e2', 'ne odihnim pe loc', 312, 290, '#f8fafc', 16),
  { k: 'p3', e: '🧍', m: 90, x: 514, y: 100 }, et('t3', 'Depărtat-repaus', 514, 190, '#fde68a', 20), et('d3', 'stângul lateral', 514, 245, '#f8fafc', 16), et('e3', 'mâinile la spate', 514, 290, '#f8fafc', 16),
];
const RAPORT = coloanaCuv([['r1', 'Doamna profesoară,'], ['r2', 'clasa a IV-a A este pregătită pentru oră.'], ['r3', 'Efectiv: 25. Prezenți: 23.'], ['r4', 'Absenți: 2. Scutiți: 1.'], ['r5', 'A raportat elevul de serviciu, Ioana.']], 50, { m: 20, bg: '#fef9c3' }, 62);
const SALUT = [et('s1', 'Bună ziua, copii!', 190, 150, '#bbf7d0', 22), et('s2', 'Bună ziua!', 450, 150, '#bfdbfe', 22)];
const BANCA = { k: 'banca', e: '🪑', l: 'scutiții: prezenți, fără efort', m: 70, x: 312, y: 150 };
const INT = [
  { k: 'om', e: '🧍', m: 100, x: 312, y: 110 },
  { k: 'i1', w: 'La dreapta!', l: 'un sfert de cerc', box: true, m: 20, bg: '#fde68a', x: 105, y: 270 },
  { k: 'i2', w: 'La stânga!', l: 'un sfert de cerc', box: true, m: 20, bg: '#fde68a', x: 300, y: 270 },
  { k: 'i3', w: 'Stânga-mprejur!', l: 'o jumătate de cerc', box: true, m: 20, bg: '#fde68a', x: 510, y: 270 },
];
const MERS = [{ k: 'mers', e: '🚶', m: 110, x: 312, y: 130 }];
const PORNIRE = ['Înainte... marș!', 'timpul 1: greutatea pe dreptul', 'timpul 2: pornim cu stângul'];
const OPRIRE = ['Clasa... stai!', 'timpul 1: un pas cu dreptul', 'timpul 2: alipim stângul'];
const CONDUC = coloanaCuv([['k1', '👀 stau unde mă văd toți'], ['k2', '📣 pregătirea tare, apoi o pauză'], ['k3', '⚡ execuția scurtă și hotărâtă'], ['k4', '✅ verific, apoi dau comanda următoare']], 70, { m: 21, bg: '#e0f2fe' }, 72);
const GRESELI = coloanaCuv([['x1', '❌ pornim cu dreptul'], ['x2', '❌ ne oprim dintr-odată'], ['x3', '❌ confundăm efectivul cu prezenții'], ['x4', '❌ comanda spusă în grabă, fără pauză']], 80, { m: 20, bg: '#fee2e2' }, 72);
const ORDINE = coloanaCuv([['o1', '1. Adunarea și alinierea'], ['o2', '2. Raportul complet'], ['o3', '3. Salutul'], ['o4', '4. Pe loc repaus și anunțarea temei'], ['o5', '5. Pornirea în mers, încălzirea']], 50, { m: 20, bg: '#e0f2fe' }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja Drepți, Pe loc repaus, întoarcerile și un raport scurt. Azi învățăm poziția Depărtat repaus, raportul complet, pornirea și oprirea din mers și cum conduci tu o parte din oră.', s: { obiecte: [{ k: 'meg', e: '📣', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce să le știu eu? Comenzile le dă profesorul.' },
  { c: 'B', poza: 'arata', t: 'La clasa a patra, și voi conduceți momente din oră, când sunteți elevi de serviciu. Cine dă o comandă trebuie să știe perfect ce face clasa la ea.' },
  { c: 'B', q: { text: 'Mai ții minte? Ce parte a comenzii ne spune ce facem?', var: ['partea de execuție', 'partea de pregătire', 'pauza'], corect: 'partea de execuție', bine: 'Corect! Pregătirea ne atrage atenția, execuția ne spune ce facem. Ne mișcăm abia la execuție.', rau: 'Partea de pregătire doar ne atrage atenția. Partea de execuție ne spune ce facem.' }, s: { obiecte: PARTI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima poziție, Drepți: călcâiele lipite, vârfurile puțin depărtate, genunchii întinși, palmele la coapse, privirea înainte. A doua, Pe loc repaus: stângul puțin înainte, ne odihnim, dar rămânem pe loc.', s: { obiecte: cu(POZITII, ['t1', 't2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia poziție, cea nouă, este Depărtat repaus. Ducem piciorul stâng lateral, cât lățimea umerilor. Greutatea stă egal pe ambele picioare, iar mâinile se prind la spate. Stăm drept, în liniște.', s: { obiecte: cu(POZITII, ['t3', 'd3', 'e3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La comanda Drepți, din orice repaus, alipim repede stângul de dreptul. Din Depărtat repaus ducem și brațele de la spate lângă corp, cu palmele la coapse.', s: { obiecte: POZITII } },
  { c: 'B', q: { text: 'Unde duci piciorul stâng la „Pe loc repaus!” și unde la „Depărtat-repaus!”?', rostit: 'Unde duci piciorul stâng la Pe loc repaus și unde la Depărtat repaus?', var: ['înainte, apoi lateral', 'lateral, apoi înainte', 'înainte de fiecare dată'], corect: 'înainte, apoi lateral', bine: 'Bravo! La Pe loc repaus stângul merge puțin înainte, iar la Depărtat repaus merge lateral, cât umerii.', rau: 'La Pe loc repaus stângul merge puțin înainte. La Depărtat repaus merge lateral, cât lățimea umerilor.' } },
  { c: 'B', poza: 'arata', t: 'După adunare și aliniere urmează raportul complet. Elevul de serviciu dă comanda Clasa, drepți, merge cu pas hotărât în fața profesorului și se oprește la câțiva pași de el.', s: { obiecte: cu(RAPORT, ['r1', 'r2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Raportează tare și clar, privindu-l pe profesor: ce clasă este, efectivul, câți sunt prezenți, câți absenți, câți scutiți și cine a raportat.', s: { obiecte: RAPORT } },
  { c: 'B', poza: 'arata', t: 'Efectivul înseamnă toți elevii clasei. Prezenții plus absenții fac efectivul. De exemplu, efectiv douăzeci și cinci, absenți doi: prezenți sunt douăzeci și trei.', s: { obiecte: cu(RAPORT, ['r3', 'r4'], { lumina: true }), creta: ['25 = 23 + 2'], cretaY: 345 } },
  { c: 'B', poza: 'arata', t: 'Scutiții sunt prezenți, dar o vreme nu au voie să facă efort, de exemplu după o boală. Ei urmăresc ora și pot ajuta la numărat sau la ținut scorul.', s: { obiecte: [BANCA], creta: [] } },
  { c: 'B', q: { text: 'Efectiv: 27. Absenți: 4. Câți elevi sunt prezenți?', rostit: 'Efectivul este douăzeci și șapte, iar absenți sunt patru. Câți elevi sunt prezenți?', var: ['23', '31', '4'], corect: '23', bine: 'Corect! Douăzeci și șapte minus patru fac douăzeci și trei.', rau: 'Din efectiv scădem absenții: douăzeci și șapte minus patru fac douăzeci și trei.' } },
  { c: 'B', poza: 'arata', t: 'După raport, profesorul salută clasa, iar copiii răspund toți odată. Elevul de serviciu revine în linie, iar profesorul dă comanda Pe loc repaus.', s: { obiecte: SALUT } },
  { c: 'B', poza: 'arata', t: 'Întoarcerile pe loc se fac din Drepți, în doi timpi: ne rotim, apoi alipim piciorul rămas în urmă. La dreapta și La stânga fac un sfert de cerc, iar Stânga împrejur o jumătate de cerc.', s: { obiecte: INT } },
  { c: 'C', poza: 'gandeste', t: 'De ce Stânga împrejur, și nu Dreapta împrejur?' },
  { c: 'B', poza: 'bucuros', t: 'Comanda este mereu Stânga împrejur, ca toată clasa să se rotească în aceeași parte. Ne rotim pe călcâiul stâng și pe vârful drept, apoi alipim dreptul.', s: { obiecte: cu(INT, 'i3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pornirea din loc, în doi timpi. La comanda Înainte, ducem greutatea corpului pe piciorul drept. La comanda Marș, pornim cu piciorul stâng, iar brațele se mișcă natural, pe rând.', s: { obiecte: MERS, creta: PORNIRE, cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Oprirea din mers, tot în doi timpi. Comanda Stai se dă când piciorul stâng atinge solul. Timpul unu: mai facem un pas cu dreptul. Timpul doi: alipim stângul și rămânem în Drepți.', s: { obiecte: MERS, creta: OPRIRE, cretaY: 220 } },
  { c: 'B', q: { text: 'De ce ducem greutatea pe dreptul la comanda „Înainte”?', rostit: 'De ce ducem greutatea pe dreptul la comanda Înainte?', var: ['ca stângul să fie liber să pornească', 'ca să stăm mai drept', 'ca să ne odihnim'], corect: 'ca stângul să fie liber să pornească', bine: 'Bravo! Piciorul stâng e liber, așa că toți pornesc odată, cu stângul.', rau: 'Greutatea pe dreptul lasă stângul liber. Așa toată clasa pornește odată, cu stângul.' } },
  { c: 'B', poza: 'arata', t: 'Când conduci tu, stai într-un loc de unde te văd toți. Spui tare partea de pregătire, faci o mică pauză, apoi spui scurt partea de execuție. Verifici dacă toți au executat și abia apoi dai comanda următoare.', s: { obiecte: CONDUC, creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să exersăm! Ești elevul de serviciu. Clasa e aliniată, iar profesorul a venit în fața ei. Raportează!', s: { obiecte: [{ k: 'prof', e: '🧑‍🏫', l: 'profesorul', m: 70, x: 312, y: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Clasa, drepți! Doamna profesoară, clasa a patra A este pregătită pentru oră. Sunt prezenți douăzeci și doi de elevi.' },
  { c: 'B', poza: 'arata', t: 'Început foarte bun! Dar raportul complet mai cere efectivul, absenții, scutiții și, la sfârșit, cine a raportat.', s: { obiecte: cu(RAPORT, ['r3', 'r4', 'r5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Efectiv: 25. Prezenți: 22. Câți absenți spui în raport?', rostit: 'Efectivul este douăzeci și cinci, iar prezenți sunt douăzeci și doi. Câți absenți spui în raport?', var: ['3', '47', '22'], corect: '3', bine: 'Corect! Douăzeci și cinci minus douăzeci și doi fac trei absenți.', rau: 'Absenții sunt cei din efectiv care nu sunt prezenți: douăzeci și cinci minus douăzeci și doi fac trei.' } },
  { c: 'B', q: { text: 'Privești spre fereastră. Execuți „La stânga!”, apoi „Stânga-mprejur!”. Spre ce privești?', rostit: 'Privești spre fereastră. Execuți La stânga, apoi Stânga împrejur. Spre ce privești?', var: ['spre partea care era în dreapta ta', 'tot spre fereastră', 'spre partea care era în stânga ta'], corect: 'spre partea care era în dreapta ta', bine: 'Bravo! Un sfert spre stânga și o jumătate tot spre stânga fac trei sferturi: ajungi cu fața spre dreapta de la început.', rau: 'După La stânga privești spre stânga. Stânga împrejur te întoarce în partea opusă, adică spre dreapta de la început.' }, s: { obiecte: INT } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: unii pornesc cu dreptul și se încurcă în pași. A doua: la Stai, unii se opresc dintr-odată, iar colegul din spate dă peste ei.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: în raport, unii confundă efectivul cu prezenții. A patra: elevul de serviciu spune comanda în grabă, fără pauză, și clasa nu apucă să se pregătească.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Stai Depărtat repaus. Un coleg te strigă din spate. Ce faci?', var: ['rămân pe loc, în liniște', 'mă întorc să vorbesc', 'mă duc la el'], corect: 'rămân pe loc, în liniște', bine: 'Corect! Repausul e o odihnă pe loc. Ascultăm următoarea comandă.', rau: 'La orice repaus rămânem pe loc și nu vorbim. Așteptăm următoarea comandă.' } },
  { c: 'B', q: { text: 'Mergi în coloană și auzi „Stai!”. Ce faci?', rostit: 'Mergi în coloană și auzi comanda Stai. Ce faci?', var: ['un pas, apoi alipesc', 'mă opresc pe loc, brusc', 'mai merg puțin'], corect: 'un pas, apoi alipesc', bine: 'Bravo! În doi timpi: un pas, apoi alipim. Toată coloana se oprește odată.', rau: 'Oprirea bruscă îl face pe cel din spate să dea peste noi. Facem un pas, apoi alipim piciorul rămas în urmă.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Iată primele minute ale unei ore de sport. Fiecare moment are comanda lui.', s: { obiecte: ORDINE } },
  { c: 'B', poza: 'arata', t: 'Elevul de serviciu poate conduce și mersul de la începutul încălzirii. El spune Clasa, înainte, marș, iar după un tur de sală, Clasa, stai.', s: { obiecte: cu(ORDINE, 'o5', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar de unde știu când pune toată clasa stângul jos?' },
  { c: 'B', poza: 'bucuros', t: 'Privești picioarele colegilor și numeri în gând: stâng, drept, stâng. Spui Stai exact pe stângul. Cu puțin exercițiu, îți iese ușor.' },
  { c: 'B', q: { text: 'Ce urmează imediat după raport?', var: ['salutul', 'încălzirea', 'jocul'], corect: 'salutul', bine: 'Corect! După raport, profesorul salută clasa, iar copiii răspund.', rau: 'Întâi vine salutul. Încălzirea vine după ce profesorul anunță tema orei.' }, s: { obiecte: cu(ORDINE, ['o2', 'o3'], { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, joacă-te de-a ora de sport cu familia, pe o podea care nu alunecă. Fii tu elevul de serviciu: dă comenzile și fă un raport complet, cu toți cei din casă.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧‍👦', l: 'raportul familiei', m: 110, x: 312, y: 170 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte comenzile și raportul complet.', s: { obiecte: [], card: { titlu: '⭐ Comenzile lecției', randuri: ['Depărtat-repaus: stângul lateral, cât umerii; mâinile prinse la spate', 'Raportul complet: clasa, efectivul, prezenți, absenți, scutiți, cine raportează', 'Efectivul: prezenții plus absenții; scutiții sunt prezenți', 'Pornirea: Înainte, greutatea pe dreptul; Marș, pornim cu stângul', 'Oprirea: Stai pe stângul; un pas cu dreptul, apoi alipim stângul', 'Comanda: pregătirea tare, o pauză, execuția scurtă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La Depărtat-repaus ducem stângul lateral și prindem mâinile la spate. Raportul complet spune efectivul, prezenții, absenții, scutiții și cine raportează. Pornim cu stângul. La oprire facem un pas, apoi alipim piciorul rămas în urmă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('La „Depărtat-repaus!” mâinile stau...', 'La comanda Depărtat repaus, unde stau mâinile?', 'prinse la spate', ['pe șolduri', 'lipite de coapse']),
    b('Cine prezintă raportul la începutul orei?', null, 'elevul de serviciu', ['profesorul', 'un părinte']),
    b('Cu ce picior pornim în mers?', null, 'cu stângul', ['cu dreptul', 'cu oricare']),
    // mediu
    e('Efectivul înseamnă...', null, 'toți elevii clasei', ['doar cei prezenți', 'doar cei absenți']),
    e('Elevii scutiți sunt...', null, 'prezenți, dar nu fac efort', ['absenți', 'cei care conduc ora']),
    e('În câți timpi se face oprirea din mers?', null, 'doi', ['unul', 'patru']),
    e('Comanda „Stai!” se dă când atinge solul piciorul...', 'Comanda Stai se dă când atinge solul care picior?', 'stâng', ['drept', 'oricare']),
    // de gândire
    e('Efectiv: 24. Prezenți: 21. Câți absenți sunt?', 'Efectivul este douăzeci și patru, iar prezenți sunt douăzeci și unu. Câți absenți sunt?', '3', ['45', '21'], 'Absenții sunt cei din efectiv care nu sunt prezenți: douăzeci și patru minus douăzeci și unu fac trei.'),
    e('Privești spre ușă. După două comenzi „La dreapta!” privești...', 'Privești spre ușă. După două comenzi La dreapta, încotro privești?', 'în partea opusă ușii', ['tot spre ușă', 'spre dreapta'], 'Două sferturi de cerc fac o jumătate de cerc: ajungi cu spatele la ușă.'),
  ];
}
