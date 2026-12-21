// Educație fizică, clasa a IV-a: Comenzile lecției. Pozițiile Drepți și Pe loc repaus (ce știm) și poziția nouă
// Depărtat-repaus; raportul complet (clasa, efectivul, prezenți, absenți, scutiți, cine raportează) și salutul;
// întoarcerile La dreapta, La stânga, Stânga-mprejur; pornirea (Înainte... marș!) și oprirea din mers (Stai!), în doi
// timpi; elevul de serviciu conduce o secvență a lecției (cum dăm o comandă). Programa: id-ul scurtat
// cl4-sport-comenzi-raport corespunde intrării 4-educatie-fizica-comenzi-raport-complet. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-comenzi-raport', titlu: 'Depărtat-repaus, raportul complet, pornirea și oprirea', icon: '📣', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-educatie-fizica-comenzi-raport-complet'] };
export const CAPITOLE = ['Pornim', 'Trei poziții', 'Raportul complet', 'Întoarceri, pornire, oprire', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const POZITII = [
  { k: 'p1', e: '🧍', m: 90, x: 110, y: 100 }, et('t1', 'Drepți', 110, 190, '#bbf7d0', 20), et('d1', 'călcâiele lipite', 110, 245, '#f8fafc', 16), et('e1', 'palmele la coapse', 110, 290, '#f8fafc', 16),
  { k: 'p2', e: '🧍', m: 90, x: 312, y: 100 }, et('t2', 'Pe loc repaus', 312, 190, '#bfdbfe', 20), et('d2', 'stângul înainte', 312, 245, '#f8fafc', 16), et('e2', 'ne odihnim pe loc', 312, 290, '#f8fafc', 16),
  { k: 'p3', e: '🧍', m: 90, x: 514, y: 100 }, et('t3', 'Depărtat-repaus', 514, 190, '#fde68a', 20), et('d3', 'stângul lateral', 514, 245, '#f8fafc', 16), et('e3', 'mâinile la spate', 514, 290, '#f8fafc', 16),
];
const RAPORT = coloanaCuv([['r1', 'Doamna profesoară,'], ['r2', 'clasa a IV-a A este pregătită pentru oră.'], ['r3', 'Efectiv: 25. Prezenți: 23.'], ['r4', 'Absenți: 2. Scutiți: 1.'], ['r5', 'A raportat elevul de serviciu, Ioana.']], 50, { m: 20, bg: '#fef9c3' }, 62);
const INT = [
  { k: 'om', e: '🧍', m: 100, x: 312, y: 110 },
  { k: 'i1', w: 'La dreapta!', l: 'un sfert de cerc', box: true, m: 20, bg: '#fde68a', x: 105, y: 270 },
  { k: 'i2', w: 'La stânga!', l: 'un sfert de cerc', box: true, m: 20, bg: '#fde68a', x: 300, y: 270 },
  { k: 'i3', w: 'Stânga-mprejur!', l: 'o jumătate de cerc', box: true, m: 20, bg: '#fde68a', x: 510, y: 270 },
];
const MERS = [{ k: 'mers', e: '🚶', m: 110, x: 312, y: 130 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja pozițiile Drepți și Pe loc repaus, întoarcerile și un raport scurt. Azi învățăm o poziție nouă, raportul complet, pornirea și oprirea din mers. Și vei afla cum să dai tu comenzile!', s: { obiecte: [{ k: 'meg', e: '📣', m: 110, x: 312, y: 170 }] } },

  // Trei poziții
  { cap: 1, c: 'B', poza: 'arata', t: 'Să ne amintim. La Drepți, călcâiele sunt lipite, palmele stau la coapse și privim înainte. La Pe loc repaus, ducem stângul puțin înainte și ne odihnim, fără să plecăm.', s: { obiecte: cu(POZITII, ['t1', 't2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Poziția nouă este Depărtat repaus. Ducem piciorul stâng într-o parte, cât lățimea umerilor. Greutatea stă pe ambele picioare, iar mâinile se prind la spate.', s: { obiecte: cu(POZITII, ['t3', 'd3', 'e3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și din Depărtat repaus cum revenim?' },
  { c: 'B', poza: 'bucuros', t: 'La comanda Drepți, alipim repede stângul de dreptul și ducem brațele lângă corp. Ca la orice repaus, nu vorbim și nu plecăm din loc.', s: { obiecte: POZITII } },
  { c: 'B', q: { text: 'La „Depărtat-repaus!”, unde stau mâinile?', rostit: 'La comanda Depărtat repaus, unde stau mâinile?', var: ['prinse la spate', 'pe șolduri', 'lipite de coapse'], corect: 'prinse la spate', bine: 'Corect! Picioarele sunt depărtate, iar mâinile se prind la spate.', rau: 'Palmele la coapse sunt la Drepți. La Depărtat repaus, mâinile se prind la spate.' } },

  // Raportul complet
  { cap: 2, c: 'B', poza: 'arata', t: 'Raportul complet spune totul despre clasă: ce clasă este, efectivul, câți sunt prezenți, câți absenți, câți scutiți și cine raportează.', s: { obiecte: RAPORT } },
  { c: 'B', poza: 'arata', t: 'Elevul de serviciu dă comanda Clasa, drepți. Merge cu pas hotărât în fața profesorului, se oprește la câțiva pași de el și raportează tare și clar, privindu-l în ochi.', s: { obiecte: cu(RAPORT, ['r1', 'r2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Efectivul e totuna cu prezenții?' },
  { c: 'B', poza: 'arata', t: 'Nu! Efectivul înseamnă toți elevii clasei. Prezenții plus absenții fac efectivul. De exemplu, dacă efectivul este douăzeci și cinci și lipsesc doi, sunt prezenți douăzeci și trei. Scutiții sunt și ei prezenți, dar nu fac efort.', s: { obiecte: cu(RAPORT, ['r3', 'r4'], { lumina: true }), creta: ['25 − 2 = 23'], cretaY: 340 } },
  { c: 'B', q: { text: 'Efectiv: 26. Absenți: 3. Câți elevi sunt prezenți?', rostit: 'Efectivul este douăzeci și șase, iar absenți sunt trei. Câți elevi sunt prezenți?', var: ['23', '29', '26'], corect: '23', bine: 'Bravo! Douăzeci și șase minus trei fac douăzeci și trei.', rau: 'Din efectiv scădem absenții: douăzeci și șase minus trei fac douăzeci și trei.' } },
  { c: 'B', poza: 'arata', t: 'După raport, profesorul salută clasa, iar copiii răspund toți odată. Elevul de serviciu revine în linie. El poate conduce și alte momente: adunarea, alinierea sau un exercițiu de încălzire.', s: { obiecte: [et('s1', 'Bună ziua, copii!', 190, 150, '#bbf7d0', 22), et('s2', 'Bună ziua!', 450, 150, '#bfdbfe', 22)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când dai tu o comandă, stai unde te văd toți. Spui tare partea de pregătire, faci o mică pauză, apoi spui scurt și hotărât partea de execuție.', s: { obiecte: [et('c1', 'Clasa...', 190, 150, '#fde68a', 34), et('c2', 'Drepți!', 450, 150, '#bbf7d0', 34), et('c3', 'pregătire · pauză · execuție', 312, 270, '#f8fafc', 20)] } },
  { c: 'B', q: { text: 'Ce face elevul de serviciu înainte să raporteze?', var: ['dă comanda Clasa, drepți', 'începe încălzirea', 'pleacă din sală'], corect: 'dă comanda Clasa, drepți', bine: 'Corect! Raportul se dă cu clasa în poziția Drepți.', rau: 'Întâi clasa trebuie să stea nemișcată, așa că elevul de serviciu dă comanda Clasa, drepți.' } },

  // Întoarceri, pornire, oprire
  { cap: 3, c: 'B', poza: 'arata', t: 'Întoarcerile le știi: La dreapta și La stânga fac un sfert de cerc, iar Stânga împrejur face o jumătate de cerc, mereu spre stânga, pe călcâiul stâng și pe vârful drept.', s: { obiecte: INT } },
  { c: 'B', q: { text: 'Privești spre profesor. După „Stânga-mprejur!” privești...', rostit: 'Privești spre profesor. După comanda Stânga împrejur, încotro privești?', var: ['în partea opusă', 'tot spre profesor', 'spre stânga'], corect: 'în partea opusă', bine: 'Bravo! O jumătate de cerc te aduce cu spatele spre locul în care priveai.', rau: 'Stânga împrejur e o jumătate de cerc. Ajungi să privești în partea opusă.' }, s: { obiecte: cu(INT, 'i3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pornirea din loc se face în doi timpi. La comanda Înainte, ducem greutatea corpului pe piciorul drept. La comanda Marș, pornim cu piciorul stâng, iar brațele se mișcă natural, pe rând.', s: { obiecte: MERS, creta: ['Înainte... marș!', 'timpul 1: greutatea pe dreptul', 'timpul 2: pornim cu stângul'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Oprirea se face tot în doi timpi. Comanda Stai se dă când piciorul stâng atinge solul. Timpul unu: mai facem un pas cu dreptul. Timpul doi: alipim stângul și rămânem în Drepți.', s: { obiecte: MERS, creta: ['Clasa... stai!', 'timpul 1: un pas cu dreptul', 'timpul 2: alipim stângul'], cretaY: 220 } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu ne oprim dintr-odată, ca o frână?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Cei doi timpi îi ajută pe toți să se oprească odată, fără să se lovească de cel din față.' },
  { c: 'B', q: { text: 'Cu ce picior pornim la „Înainte... marș!”?', rostit: 'La comanda Înainte, marș, cu ce picior pornim?', var: ['cu stângul', 'cu dreptul', 'cu oricare'], corect: 'cu stângul', bine: 'Corect! Greutatea e pe dreptul, așa că stângul e liber să pornească.', rau: 'La Înainte ducem greutatea pe dreptul. Așa stângul rămâne liber, iar pornirea se face cu stângul.' } },
  { c: 'B', q: { text: 'La oprire, ce facem în timpul doi?', var: ['alipim piciorul rămas în urmă', 'mai facem trei pași', 'sărim pe loc'], corect: 'alipim piciorul rămas în urmă', bine: 'Bravo! Alipim stângul și rămânem în poziția Drepți.', rau: 'În timpul unu mai facem un pas, iar în timpul doi alipim piciorul rămas în urmă.' } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, joacă-te de-a ora de sport cu familia, pe o podea care nu alunecă. Tu dai comenzile: Drepți, Depărtat repaus, Înainte marș, Stai. Ceilalți le execută.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧‍👦', l: 'ora de sport în familie', m: 110, x: 312, y: 170 }], creta: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte comenzile de azi.', s: { obiecte: [], card: { titlu: '⭐ Comenzile lecției', randuri: ['Depărtat-repaus: stângul lateral, cât umerii; mâinile prinse la spate', 'Raportul complet: clasa, efectivul, prezenți, absenți, scutiți, cine raportează', 'Efectivul: prezenții plus absenții', 'Pornirea: Înainte, greutatea pe dreptul; Marș, pornim cu stângul', 'Oprirea: un pas, apoi alipim piciorul rămas în urmă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La Depărtat-repaus ducem stângul lateral și prindem mâinile la spate. Raportul complet spune efectivul, prezenții, absenții, scutiții și cine raportează. Pornim cu stângul. La oprire facem un pas, apoi alipim piciorul rămas în urmă.' });
  return [
    e('La „Depărtat-repaus!” piciorul stâng merge...', 'La comanda Depărtat repaus, unde merge piciorul stâng?', 'lateral, cât umerii', ['înainte', 'în spate']),
    e('Toți elevii clasei, prezenți și absenți, formează...', null, 'efectivul', ['raportul', 'flancul']),
    e('Efectiv: 28. Absenți: 2. Câți sunt prezenți?', 'Efectivul este douăzeci și opt, iar absenți sunt doi. Câți sunt prezenți?', '26', ['30', '2']),
    e('Elevii scutiți sunt...', null, 'prezenți, dar nu fac efort', ['absenți', 'cei care raportează']),
    e('La „Stânga-mprejur!” ne rotim...', 'La comanda Stânga împrejur, cât ne rotim?', 'o jumătate de cerc', ['un sfert de cerc', 'un cerc întreg']),
    e('La comanda „Înainte”, greutatea trece pe piciorul...', 'La comanda Înainte, pe ce picior trece greutatea?', 'drept', ['stâng', 'niciunul']),
    e('Comanda „Stai!” se dă când atinge solul piciorul...', 'Comanda Stai se dă când atinge solul care picior?', 'stâng', ['drept', 'oricare']),
  ];
}
