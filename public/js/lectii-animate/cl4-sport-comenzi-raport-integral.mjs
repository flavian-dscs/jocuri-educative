// Educație fizică, clasa a IV-a (varianta Completă / Integrală): toată lecția despre comenzile lecției, spusă concis.
// Ce știm deja (comanda în două părți, Drepți, Pe loc repaus, raportul scurt). Trei poziții: Drepți, Pe loc repaus și
// poziția nouă Depărtat-repaus, cu revenirea în Drepți. Raportul complet: când se dă, cum se apropie elevul de serviciu,
// ce cuprinde (clasa, efectivul, prezenți, absenți, scutiți, cine raportează), efectivul = prezenți + absenți, scutiții,
// salutul. Întoarcerile pe loc din Drepți, în doi timpi (La dreapta, La stânga, Stânga-mprejur). Pornirea și oprirea din
// mers, în doi timpi. Conducerea unei secvențe de lecție de către elev (CS 1.1). Capcane. Aplicăm: primele minute ale
// orei. Variantele: cl4-sport-comenzi-raport (De bază) și -complet (Aprofundată). Programa:
// 4-educatie-fizica-comenzi-raport-complet. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-comenzi-raport-integral', baza: 'cl4-sport-comenzi-raport', titlu: 'Depărtat-repaus, raportul complet, pornirea și oprirea', icon: '📣', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-educatie-fizica-comenzi-raport-complet'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Trei poziții', 'Raportul complet', 'Întoarcerile pe loc', 'Pornirea și oprirea', 'Eu conduc o secvență', 'Capcane', 'Aplicăm', 'Fișa lecției'];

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
const TIMPI = ['timpul 1: ne rotim · timpul 2: alipim'];
const MERS = [{ k: 'mers', e: '🚶', m: 110, x: 312, y: 130 }];
const PORNIRE = ['Înainte... marș!', 'timpul 1: greutatea pe dreptul', 'timpul 2: pornim cu stângul'];
const OPRIRE = ['Clasa... stai!', 'timpul 1: un pas cu dreptul', 'timpul 2: alipim stângul'];
const CONDUC = coloanaCuv([['k1', '👀 stau unde mă văd toți'], ['k2', '📣 pregătirea tare, apoi o pauză'], ['k3', '⚡ execuția scurtă și hotărâtă'], ['k4', '✅ verific, apoi dau comanda următoare']], 70, { m: 21, bg: '#e0f2fe' }, 72);
const SECVENTA = coloanaCuv([['q1', 'Clasa, în linie pe un rând... adunarea!'], ['q2', 'La dreapta... aliniați!'], ['q3', 'Drepți!'], ['q4', 'raportul complet']], 70, { m: 21, bg: '#fef9c3' }, 72);
const GRESELI = coloanaCuv([['x1', '❌ pornim cu dreptul'], ['x2', '❌ ne oprim dintr-odată'], ['x3', '❌ confundăm efectivul cu prezenții'], ['x4', '❌ comanda spusă în grabă, fără pauză'], ['x5', '❌ ne rotim pe vârf, nu pe călcâi']], 60, { m: 20, bg: '#fee2e2' }, 62);
const ORDINE = coloanaCuv([['o1', '1. Adunarea și alinierea'], ['o2', '2. Raportul complet'], ['o3', '3. Salutul'], ['o4', '4. Pe loc repaus și anunțarea temei'], ['o5', '5. Pornirea în mers, încălzirea']], 50, { m: 20, bg: '#e0f2fe' }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi parcurgem toată lecția despre comenzile orei de sport: trei poziții, raportul complet, întoarcerile, pornirea și oprirea din mers. Și vei învăța să conduci tu o parte din oră.', s: { obiecte: [{ k: 'meg', e: '📣', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și eu pot să dau comenzi clasei?' },
  { c: 'B', poza: 'arata', t: 'Da! Când ești elev de serviciu, conduci adunarea, alinierea și raportul. Ca să dai o comandă bine, trebuie să știi exact ce face clasa la ea.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Să ne amintim. Orice comandă are două părți. Partea de pregătire ne atrage atenția, de exemplu Clasa. Partea de execuție ne spune ce facem, de exemplu Drepți. Ne mișcăm abia la execuție.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Știm și raportul scurt: elevul de serviciu spune ce clasă este și câți elevi sunt prezenți. Azi îl facem complet.', s: { obiecte: cu(RAPORT, ['r1', 'r2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Profesorul spune „Clasa...” și face o pauză. Ce faci?', rostit: 'Profesorul spune Clasa și face o pauză. Ce faci?', var: ['aștept partea de execuție', 'iau poziția drepți', 'ies din rând'], corect: 'aștept partea de execuție', bine: 'Corect! Clasa este doar partea de pregătire. Ne mișcăm la execuție.', rau: 'Clasa este doar partea de pregătire. Așteptăm nemișcați partea de execuție.' }, s: { obiecte: PARTI } },
  { c: 'B', q: { text: 'În poziția Drepți, călcâiele sunt...', rostit: 'În poziția Drepți, cum sunt călcâiele?', var: ['lipite', 'depărtate cât umerii', 'ridicate'], corect: 'lipite', bine: 'Bravo! Călcâiele lipite, vârfurile puțin depărtate.', rau: 'La Drepți, călcâiele sunt lipite, iar vârfurile tălpilor sunt puțin depărtate.' } },

  // Trei poziții
  { cap: 2, c: 'B', poza: 'arata', t: 'Drepți: călcâiele lipite, genunchii întinși, palmele la coapse, privirea înainte. Pe loc repaus: stângul puțin înainte, ne odihnim, dar rămânem pe loc.', s: { obiecte: cu(POZITII, ['t1', 't2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Poziția nouă este Depărtat repaus. Ducem piciorul stâng lateral, cât lățimea umerilor. Greutatea stă egal pe ambele picioare, mâinile se prind la spate, iar spatele rămâne drept.', s: { obiecte: cu(POZITII, ['t3', 'd3', 'e3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La comanda Drepți, din orice repaus, alipim repede stângul de dreptul. Din Depărtat repaus ducem și brațele de la spate lângă corp.', s: { obiecte: POZITII } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă, în repaus, mi se dezleagă șiretul?' },
  { c: 'B', poza: 'bucuros', t: 'Ridici mâna și ceri voie profesorului. Repausul e o odihnă pe loc, nu o pauză în care facem ce vrem. Așa clasa rămâne gata pentru comanda următoare.' },
  { c: 'B', q: { text: 'Unde duci piciorul stâng la „Depărtat-repaus!”?', rostit: 'Unde duci piciorul stâng la comanda Depărtat repaus?', var: ['lateral, cât umerii', 'puțin înainte', 'în spate'], corect: 'lateral, cât umerii', bine: 'Corect! La Depărtat repaus stângul merge lateral. Puțin înainte merge la Pe loc repaus.', rau: 'Puțin înainte ducem stângul la Pe loc repaus. La Depărtat repaus îl ducem lateral, cât lățimea umerilor.' } },
  { c: 'B', q: { text: 'Stai Depărtat repaus și auzi „Drepți!”. Ce faci?', rostit: 'Stai Depărtat repaus și auzi comanda Drepți. Ce faci?', var: ['alipesc stângul, brațele lângă corp', 'rămân cu picioarele depărtate', 'duc stângul înainte'], corect: 'alipesc stângul, brațele lângă corp', bine: 'Bravo! Alipim stângul și ducem brațele de la spate lângă corp.', rau: 'La Drepți revenim complet: alipim stângul de dreptul și ducem brațele lângă corp.' } },

  // Raportul complet
  { cap: 3, c: 'B', poza: 'arata', t: 'Raportul complet se dă la începutul orei, după adunare și aliniere. Elevul de serviciu dă comanda Clasa, drepți, merge cu pas hotărât în fața profesorului și se oprește la câțiva pași de el.', s: { obiecte: cu(RAPORT, ['r1', 'r2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Raportează tare și clar, privindu-l pe profesor. Spune, în ordine: ce clasă este, efectivul, câți sunt prezenți, câți absenți, câți scutiți și cine a raportat.', s: { obiecte: RAPORT } },
  { c: 'B', poza: 'arata', t: 'Efectivul înseamnă toți elevii clasei. Prezenții plus absenții fac efectivul. De exemplu, efectiv douăzeci și cinci, absenți doi: prezenți sunt douăzeci și trei.', s: { obiecte: cu(RAPORT, ['r3', 'r4'], { lumina: true }), creta: ['25 = 23 + 2'], cretaY: 345 } },
  { c: 'B', poza: 'arata', t: 'Scutiții sunt prezenți, dar o vreme nu au voie să facă efort, de exemplu după o boală. Ei stau pe bancă, urmăresc ora și pot ajuta la numărat sau la ținut scorul.', s: { obiecte: [BANCA], creta: [] } },
  { c: 'B', poza: 'arata', t: 'După raport, profesorul salută clasa, iar copiii răspund toți odată. Elevul de serviciu revine în linie, iar profesorul dă comanda Pe loc repaus.', s: { obiecte: SALUT } },
  { c: 'B', q: { text: 'Efectiv: 26. Absenți: 3. Câți elevi sunt prezenți?', rostit: 'Efectivul este douăzeci și șase, iar absenți sunt trei. Câți elevi sunt prezenți?', var: ['23', '29', '26'], corect: '23', bine: 'Corect! Douăzeci și șase minus trei fac douăzeci și trei.', rau: 'Din efectiv scădem absenții: douăzeci și șase minus trei fac douăzeci și trei.' } },
  { c: 'B', q: { text: 'Un elev scutit este la oră, pe bancă. Unde îl treci în raport?', var: ['la prezenți și la scutiți', 'la absenți', 'nicăieri'], corect: 'la prezenți și la scutiți', bine: 'Bravo! E prezent la oră, dar nu face efort, așa că îl spunem și la scutiți.', rau: 'Elevul scutit e de față, deci e prezent. În plus, îl spunem la scutiți, pentru că nu face efort.' }, s: { obiecte: [BANCA] } },
  { c: 'B', q: { text: 'Cu ce se încheie raportul complet?', var: ['cu cine a raportat', 'cu efectivul', 'cu numărul scutiților'], corect: 'cu cine a raportat', bine: 'Corect! La sfârșit, elevul spune cine a raportat.', rau: 'Ultima parte a raportului spune cine a raportat, de exemplu: A raportat elevul de serviciu, Ioana.' }, s: { obiecte: cu(RAPORT, 'r5', { lumina: true }) } },

  // Întoarcerile pe loc
  { cap: 4, c: 'B', poza: 'arata', t: 'Întoarcerile pe loc se fac din Drepți, în doi timpi. Timpul unu: ne rotim. Timpul doi: alipim piciorul rămas în urmă. Brațele rămân lipite de corp, ca să nu atingem colegii.', s: { obiecte: INT, creta: TIMPI, cretaY: 345 } },
  { c: 'B', poza: 'arata', t: 'La dreapta: ne rotim un sfert de cerc pe călcâiul drept și pe vârful stâng, apoi alipim stângul. La stânga: în oglindă, pe călcâiul stâng și pe vârful drept, apoi alipim dreptul.', s: { obiecte: cu(INT, ['i1', 'i2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Stânga împrejur: ne rotim o jumătate de cerc, mereu spre stânga, pe călcâiul stâng și pe vârful drept, apoi alipim dreptul. Comanda e mereu Stânga împrejur, ca toată clasa să se rotească la fel.', s: { obiecte: cu(INT, 'i3', { lumina: true }) } },
  { c: 'B', q: { text: 'La „La stânga!”, pe ce te rotești?', rostit: 'La comanda La stânga, pe ce te rotești?', var: ['călcâiul stâng și vârful drept', 'călcâiul drept și vârful stâng', 'ambele vârfuri'], corect: 'călcâiul stâng și vârful drept', bine: 'Bravo! Spre stânga ne rotim pe călcâiul stâng, iar vârful drept împinge ușor.', rau: 'Spre stânga ne rotim pe călcâiul stâng și pe vârful drept. Apoi alipim dreptul.' } },
  { c: 'B', q: { text: 'Privești spre fereastră. Execuți „La stânga!”, apoi „Stânga-mprejur!”. Spre ce privești?', rostit: 'Privești spre fereastră. Execuți La stânga, apoi Stânga împrejur. Spre ce privești?', var: ['spre partea care era în dreapta ta', 'tot spre fereastră', 'spre partea care era în stânga ta'], corect: 'spre partea care era în dreapta ta', bine: 'Corect! După La stânga privești spre stânga, iar Stânga împrejur te întoarce în partea opusă, adică spre dreapta de la început.', rau: 'După La stânga privești spre stânga. Stânga împrejur te întoarce în partea opusă, adică spre dreapta de la început.' } },

  // Pornirea și oprirea
  { cap: 5, c: 'B', poza: 'arata', t: 'Pornirea din loc se face în doi timpi. La comanda Înainte, ducem greutatea corpului pe piciorul drept. La comanda Marș, pornim cu piciorul stâng, iar brațele se mișcă natural, pe rând.', s: { obiecte: MERS, creta: PORNIRE, cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Oprirea din mers, tot în doi timpi. Comanda Stai se dă când piciorul stâng atinge solul. Timpul unu: mai facem un pas cu dreptul. Timpul doi: alipim stângul și rămânem în Drepți.', s: { obiecte: MERS, creta: OPRIRE, cretaY: 220 } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu ne oprim pe loc, imediat ce auzim Stai?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că cel din spate încă vine spre noi. Când toți fac același pas și apoi alipesc, coloana se oprește odată, fără ciocniri.' },
  { c: 'B', q: { text: 'De ce ducem greutatea pe dreptul la comanda „Înainte”?', rostit: 'De ce ducem greutatea pe dreptul la comanda Înainte?', var: ['ca stângul să fie liber să pornească', 'ca să stăm mai drept', 'ca să ne odihnim'], corect: 'ca stângul să fie liber să pornească', bine: 'Bravo! Stângul e liber, așa că toți pornesc odată, cu stângul.', rau: 'Greutatea pe dreptul lasă stângul liber. Așa toată clasa pornește odată, cu stângul.' }, s: { obiecte: MERS, creta: PORNIRE } },
  { c: 'B', q: { text: 'La oprire, ce facem în timpul doi?', var: ['alipim piciorul rămas în urmă', 'mai facem trei pași', 'sărim pe loc'], corect: 'alipim piciorul rămas în urmă', bine: 'Corect! Alipim stângul și rămânem în poziția Drepți.', rau: 'În timpul unu mai facem un pas, iar în timpul doi alipim piciorul rămas în urmă.' }, s: { obiecte: MERS, creta: OPRIRE } },

  // Eu conduc o secvență
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum ești tu la comandă. Stai într-un loc de unde te văd toți. Spui tare partea de pregătire, faci o mică pauză, apoi spui scurt și hotărât partea de execuție.', s: { obiecte: CONDUC, creta: [] } },
  { c: 'B', poza: 'arata', t: 'După fiecare comandă, verifici dacă toți au executat. Abia apoi dai comanda următoare. Iată o secvență pe care o poate conduce elevul de serviciu.', s: { obiecte: SECVENTA } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un coleg greșește?' },
  { c: 'B', poza: 'bucuros', t: 'Îi spui politicos ce să corecteze sau repeți comanda. Nu râzi de el și nu strigi. Un conducător bun ajută clasa, nu o ceartă.' },
  { c: 'B', q: { text: 'Ești elevul de serviciu. Unii colegi încă se aliniază. Ce faci?', var: ['aștept, apoi dau comanda următoare', 'dau repede comanda următoare', 'strig la ei'], corect: 'aștept, apoi dau comanda următoare', bine: 'Corect! Verifici că toți au executat și abia apoi mergi mai departe.', rau: 'Un conducător bun verifică întâi că toți au executat. Abia apoi dă comanda următoare, fără să strige.' }, s: { obiecte: CONDUC } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum capcanele. Unii pornesc cu dreptul și se încurcă în pași. Alții, la Stai, se opresc dintr-odată, iar colegul din spate dă peste ei.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În raport, unii confundă efectivul cu prezenții. Unii elevi de serviciu spun comanda în grabă, fără pauză. Iar la întoarceri, unii se rotesc pe vârf și se clatină.', s: { obiecte: cu(GRESELI, ['x3', 'x4', 'x5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Mergi în coloană și auzi „Stai!”. Ce faci?', rostit: 'Mergi în coloană și auzi comanda Stai. Ce faci?', var: ['un pas, apoi alipesc', 'mă opresc brusc', 'mai merg puțin'], corect: 'un pas, apoi alipesc', bine: 'Bravo! În doi timpi: un pas, apoi alipim. Toată coloana se oprește odată.', rau: 'Oprirea bruscă îl face pe cel din spate să dea peste noi. Facem un pas, apoi alipim piciorul rămas în urmă.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată primele minute ale unei ore de sport. Fiecare moment are comanda lui, iar multe le poate conduce elevul de serviciu.', s: { obiecte: ORDINE } },
  { c: 'B', poza: 'arata', t: 'La începutul încălzirii, elevul de serviciu poate porni clasa în mers: Clasa, înainte, marș. Ca să spună Stai pe stângul, privește picioarele colegilor și numără în gând: stâng, drept, stâng.', s: { obiecte: cu(ORDINE, 'o5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce urmează imediat după raport?', var: ['salutul', 'încălzirea', 'jocul'], corect: 'salutul', bine: 'Corect! După raport, profesorul salută clasa, iar copiii răspund.', rau: 'Întâi vine salutul. Încălzirea vine după ce profesorul anunță tema orei.' }, s: { obiecte: cu(ORDINE, ['o2', 'o3'], { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, joacă-te de-a ora de sport cu familia, pe o podea care nu alunecă. Fii tu elevul de serviciu: dă comenzile și fă un raport complet, cu toți cei din casă.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧‍👦', l: 'raportul familiei', m: 110, x: 312, y: 170 }] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată, ca să ții minte tot.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Comanda: pregătirea, o pauză, apoi execuția. Ne mișcăm la execuție.', 'Depărtat-repaus: stângul lateral, cât umerii; mâinile prinse la spate.', 'Raportul complet: clasa, efectivul, prezenți, absenți, scutiți, cine raportează.', 'Efectivul: prezenții plus absenții. Scutiții sunt prezenți, dar nu fac efort.', 'Întoarcerile, din Drepți, în doi timpi; Stânga-mprejur: o jumătate de cerc.', 'Pornirea: Înainte, greutatea pe dreptul; Marș, pornim cu stângul.', 'Oprirea: Stai pe stângul; un pas cu dreptul, apoi alipim stângul.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele de ținut minte.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['raportul complet: prezentarea clasei la începutul orei', 'efectivul: toți elevii clasei', 'scutit: elev prezent care nu face efort o vreme', 'elevul de serviciu: elevul care raportează și conduce', 'timp: o parte a unei mișcări, numărată'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Orice comandă are partea de pregătire și partea de execuție. Ne mișcăm abia la execuție.',
    'Depărtat-repaus: piciorul stâng lateral, cât lățimea umerilor; mâinile prinse la spate. La „Drepți!” alipim stângul.',
    'Raportul complet cuprinde: clasa, efectivul, prezenții, absenții, scutiții și cine a raportat.',
    'Efectivul = prezenți + absenți. Scutiții sunt prezenți, dar nu fac efort.',
    'Întoarcerile pe loc se fac din Drepți, în 2 timpi. La „Stânga-mprejur!” ne rotim o jumătate de cerc, spre stânga.',
    'Pornirea: la „Înainte” greutatea pe dreptul; la „Marș!” pornim cu stângul.',
    'Oprirea: „Stai!” se dă pe stângul; un pas cu dreptul, apoi alipim stângul.',
    'Când conducem: stăm unde ne văd toți, spunem comanda clar, cu pauză, și verificăm înainte de comanda următoare.',
  ],
  cuvinte: [
    { cuvant: 'raport complet', sens: 'prezentarea clasei la începutul orei de sport' },
    { cuvant: 'efectiv', sens: 'numărul tuturor elevilor clasei (prezenți și absenți)' },
    { cuvant: 'scutit', sens: 'elev prezent care, o vreme, nu are voie să facă efort' },
    { cuvant: 'elev de serviciu', sens: 'elevul care raportează și conduce unele momente ale orei' },
  ],
  intrebari: [
    { q: 'Ce cuprinde raportul complet?', r: 'Clasa, efectivul, prezenții, absenții, scutiții și cine a raportat.' },
    { q: 'Efectiv 25, absenți 3. Câți sunt prezenți?', r: '22 de elevi (25 − 3 = 22).' },
    { q: 'Cum se face oprirea din mers?', r: 'În 2 timpi: un pas cu dreptul, apoi alipim stângul.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La Depărtat-repaus ducem stângul lateral și prindem mâinile la spate. Raportul complet spune efectivul, prezenții, absenții, scutiții și cine raportează. Pornim cu stângul. La oprire facem un pas, apoi alipim piciorul rămas în urmă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce parte a comenzii ne spune ce facem?', null, 'partea de execuție', ['partea de pregătire', 'pauza'], 'Partea de pregătire ne atrage atenția, iar partea de execuție ne spune ce facem.'),
    b('La „Depărtat-repaus!” mâinile stau...', 'La comanda Depărtat repaus, unde stau mâinile?', 'prinse la spate', ['pe șolduri', 'lipite de coapse']),
    b('Cine prezintă raportul la începutul orei?', null, 'elevul de serviciu', ['profesorul', 'un părinte']),
    b('Cu ce picior pornim în mers?', null, 'cu stângul', ['cu dreptul', 'cu oricare']),
    // mediu
    e('Efectivul înseamnă...', null, 'toți elevii clasei', ['doar cei prezenți', 'doar cei absenți']),
    e('Elevii scutiți sunt...', null, 'prezenți, dar nu fac efort', ['absenți', 'cei care conduc ora']),
    e('Întoarcerile pe loc pornesc din poziția...', null, 'drepți', ['depărtat-repaus', 'pe loc repaus'], 'Întoarcerile se fac întotdeauna din poziția Drepți, în doi timpi.'),
    e('La „La dreapta!”, după rotire alipim piciorul...', 'La comanda La dreapta, după rotire, ce picior alipim?', 'stâng', ['drept', 'niciunul'], 'Ne rotim pe călcâiul drept și pe vârful stâng, apoi alipim stângul.'),
    e('Comanda „Stai!” se dă când atinge solul piciorul...', 'Comanda Stai se dă când atinge solul care picior?', 'stâng', ['drept', 'oricare']),
    // de gândire
    e('Efectiv: 24. Prezenți: 21. Câți absenți sunt?', 'Efectivul este douăzeci și patru, iar prezenți sunt douăzeci și unu. Câți absenți sunt?', '3', ['45', '21'], 'Absenții sunt cei din efectiv care nu sunt prezenți: douăzeci și patru minus douăzeci și unu fac trei.'),
    e('Prezenți: 22. Absenți: 4. Care este efectivul?', 'Prezenți sunt douăzeci și doi, iar absenți patru. Care este efectivul?', '26', ['18', '22'], 'Efectivul este suma: prezenți plus absenți. Douăzeci și doi plus patru fac douăzeci și șase.'),
    e('Privești spre ușă. După două comenzi „La dreapta!” privești...', 'Privești spre ușă. După două comenzi La dreapta, încotro privești?', 'în partea opusă ușii', ['tot spre ușă', 'spre dreapta'], 'Două sferturi de cerc fac o jumătate de cerc: ajungi cu spatele la ușă.'),
    e('Ești elevul de serviciu. Cum spui comanda?', null, 'pregătirea tare, o pauză, execuția scurtă', ['totul repede, dintr-o suflare', 'în șoaptă'], 'Pauza dintre cele două părți îi lasă pe colegi să se pregătească. Execuția o spunem scurt și hotărât.'),
  ];
}
