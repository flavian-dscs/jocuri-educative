// Educație fizică, clasa a III-a (varianta Completă): Roluri în lecție – rolurile de conducere (căpitanul de echipă,
// conducătorul exercițiilor, responsabilul de grup, arbitrul, starterul) și rolul de subordonare (componentul grupei);
// cum conduci o încălzire: locul în fața grupei, numărarea timpilor, demonstrația în oglindă; responsabilul de grup și
// materialele; tragerea la sorți la fotbal (poarta sau lovitura de începere); cronometrorul; cum formăm echipele corect
// (numărătoare, tragere la sorți, împărțire echilibrată); capcanele rolurilor; ce face conducătorul când nu e ascultat;
// aplicăm: rotirea rolurilor într-o grupă de cinci și progresul personal măsurat de cronometror. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-roluri-lectie-complet', baza: 'cl3-sport-roluri-lectie', titlu: 'Căpitan, arbitru, starter, coechipier', icon: '🧢', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-roluri-in-echipa'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ROLURI = rand([['cap', '🧢', 'căpitan'], ['co', '🤝', 'coechipier'], ['st', '🏁', 'starter'], ['arb', '🧑‍⚖️', 'arbitru'], ['cr', '⏱️', 'cronometror']], 160, { m: 70 });
const DOUA = [
  et('tc', 'Roluri de conducere', 175, 60, '#fde68a', 22),
  ...coloanaCuv([['c1', 'căpitanul de echipă'], ['c2', 'conducătorul exercițiilor'], ['c3', 'responsabilul de grup'], ['c4', 'arbitrul și starterul']], 130, { m: 20, bg: '#fef9c3' }, 64, 175),
  et('ts', 'Rol de subordonare', 465, 60, '#bfdbfe', 22),
  ...coloanaCuv([['s1', 'componentul grupei'], ['s2', 'ascultă și execută'], ['s3', 'își spune părerea calm']], 130, { m: 20, bg: '#e0f2fe' }, 64, 465),
];
const GRUPA = [
  { k: 'lid', e: '🧑', m: 70, x: 312, y: 80, l: 'conducătorul, în față' },
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ k: `g${i}`, e: '🧍', m: 50, x: 162 + (i % 3) * 150, y: i > 2 ? 320 : 230 })),
];
const MATERIALE = rand([['min', '⚽', 'aduce mingile'], ['jal', '🔺', 'pune jaloanele'], ['num', '🔢', 'le numără'], ['aj', '🩹', 'anunță accidentele']], 170, { m: 70 });
const ECHIPE = coloanaCuv([['e1', 'Numărătoarea: unu, doi, unu, doi'], ['e2', 'Tragerea la sorți: bilețele colorate'], ['e3', 'Profesorul împarte echipe echilibrate']], 110, { m: 22, bg: '#dcfce7' }, 85);
const GRESELI = coloanaCuv([['x1', '❌ conducătorul strigă și jignește'], ['x2', '❌ căpitanul joacă de unul singur'], ['x3', '❌ arbitrul ține cu prietenii'], ['x4', '❌ componentul vrea să dea comenzi']], 80, { m: 22, bg: '#fee2e2' }, 72);
const ROTIRE = coloanaCuv([['o1', 'Căpitan'], ['o2', 'Conducătorul încălzirii'], ['o3', 'Responsabil de grup'], ['o4', 'Starter'], ['o5', 'Cronometror']], 70, { m: 22, bg: '#f1f5f9' }, 64);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja ce fac căpitanul, coechipierul, starterul, arbitrul și cronometrorul. Azi aflăm ce sunt rolurile de conducere și de subordonare, cum conduci tu o încălzire, ce face responsabilul de grup și cum facem echipele corect.', s: { obiecte: ROLURI } },
  { c: 'C', poza: 'gandeste', t: 'Rolul de conducere e cel mai important, nu-i așa?' },
  { c: 'B', poza: 'arata', t: 'Toate rolurile sunt importante. Un căpitan fără coechipieri nu are pe cine conduce, iar o echipă fără căpitan se ceartă ușor. La ora de sport, fiecare învață pe rând și să conducă, și să urmeze.' },
  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Rolurile de conducere sunt cele în care organizăm și luăm decizii: căpitanul de echipă, conducătorul exercițiilor, responsabilul de grup, arbitrul și starterul. Le primim de la profesor, pentru o oră sau pentru un joc.', s: { obiecte: cu(DOUA, ['tc', 'c1', 'c2', 'c3', 'c4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Rolul de subordonare este cel de component al grupei sau al echipei. Componentul ascultă comenzile, execută cu grijă și își spune părerea politicos. A asculta bine este și ea o pricepere de sportiv.', s: { obiecte: cu(DOUA, ['ts', 's1', 's2', 's3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre acestea este un rol de conducere?', var: ['conducătorul exercițiilor', 'componentul grupei', 'spectatorul'], corect: 'conducătorul exercițiilor', bine: 'Corect! Conducătorul exercițiilor organizează grupa și dă comenzile.', rau: 'Componentul grupei are un rol de subordonare: ascultă și execută. Conducătorul exercițiilor are un rol de conducere.' } },
  { c: 'B', poza: 'arata', t: 'Conducătorul exercițiilor stă în fața grupei, la câțiva pași, ca toți să-l vadă. Anunță exercițiul, dă comanda și numără timpii cu voce tare și clară: unu, doi, trei, patru.', s: { obiecte: GRUPA } },
  { c: 'B', poza: 'arata', t: 'El demonstrează ca într-o oglindă. Când grupa lucrează cu brațul drept, conducătorul, care stă cu fața spre ea, lucrează cu brațul stâng. Așa, toți văd mișcarea pe aceeași parte cu ei.', s: { obiecte: cu(GRUPA, 'lid', { lumina: true }) } },
  { c: 'B', q: { text: 'Grupa ridică brațul drept. Ce braț ridică conducătorul aflat față în față cu ea?', var: ['brațul stâng', 'brațul drept'], corect: 'brațul stâng', bine: 'Corect! Față în față, stânga conducătorului se vede în aceeași parte cu dreapta copiilor, ca într-o oglindă.', rau: 'Conducătorul stă față în față cu grupa, așa că lucrează ca o oglindă: ridică brațul stâng.' } },
  { c: 'B', poza: 'arata', t: 'Responsabilul de grup are grijă de materiale și de ordine. Aduce mingile sau jaloanele, le numără la început și la sfârșit și verifică să nu rămână nimic pe jos. Dacă un coleg se lovește, anunță imediat profesorul.', s: { obiecte: MATERIALE } },
  { c: 'B', poza: 'arata', t: 'Căpitanul are și el sarcini noi. La fotbal, înainte de meci, arbitrul aruncă o monedă. Căpitanul care câștigă tragerea la sorți alege fie poarta spre care atacă, fie lovitura de începere. Apoi căpitanii își strâng mâna.', s: { obiecte: [{ k: 'ban', e: '🪙', m: 100, x: 312, y: 160, l: 'tragerea la sorți' }] } },
  { c: 'B', q: { text: 'La fotbal, ce alege căpitanul care câștigă tragerea la sorți?', var: ['poarta sau începerea', 'arbitrul', 'mingea de joc'], corect: 'poarta sau începerea', bine: 'Corect! Alege poarta spre care atacă sau lovitura de începere, iar cealaltă echipă primește ce a rămas.', rau: 'Arbitrul și mingea nu se aleg. Căpitanul câștigător alege poarta spre care atacă sau lovitura de începere.' } },
  { c: 'B', poza: 'arata', t: 'Cronometrorul pornește cronometrul exact la semnalul starterului și îl oprește când alergătorul trece linia de sosire. Citește timpul și îl spune corect, chiar și atunci când aleargă un prieten.', s: { obiecte: [{ k: 'cr', e: '⏱️', m: 100, x: 312, y: 160, l: 'pornește la start, oprește la sosire' }] } },
  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, cum formăm echipele. Moduri corecte sunt numărătoarea pe unu și doi, tragerea la sorți cu bilețele colorate sau împărțirea făcută de profesor, ca echipele să fie echilibrate.', s: { obiecte: ECHIPE } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă doi căpitani își aleg pe rând coechipierii?' },
  { c: 'B', poza: 'arata', t: 'Se poate, dar cei aleși la urmă se pot simți triști. Dacă folosim totuși acest mod, căpitanii aleg cu respect, iar data viitoare sunt căpitani alți copii. Tragerea la sorți e cea mai dreaptă: nimeni nu e ales ultimul.', s: { obiecte: cu(ECHIPE, 'e2', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este cel mai drept mod de a face echipele?', var: ['tragerea la sorți', 'doar prietenii împreună', 'cei rapizi împreună'], corect: 'tragerea la sorți', bine: 'Corect! La tragerea la sorți hotărăște norocul, nu preferințele, iar nimeni nu e ales ultimul.', rau: 'Dacă stau doar prietenii sau doar cei rapizi împreună, echipele nu sunt echilibrate. Tragerea la sorți e cea mai dreaptă.' } },
  { c: 'B', poza: 'arata', t: 'Acum încearcă tu. Azi conduci încălzirea grupei. Ce faci mai întâi?', s: { obiecte: cu(GRUPA, 'lid', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Mă așez în fața grupei, verific că avem loc liber și spun: Începem cu rotiri de umeri!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Apoi numeri tare și urmărești dacă toți reușesc. Dacă un coleg greșește, îi arăți din nou mișcarea, fără să râzi. Alegi doar exerciții pe care grupa le cunoaște deja.' },
  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele rolurilor. Conducătorul care strigă și jignește nu mai e ascultat. Căpitanul care joacă de unul singur și nu pasează uită de echipă.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Arbitrul care ține cu prietenii strică jocul pentru toți. Iar componentul care vrea să dea el comenzi încurcă grupa. Fiecare își face rolul primit.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Echipa a pierdut meciul. Ce face un căpitan bun?', var: ['încurajează echipa', 'caută un vinovat', 'pleacă supărat'], corect: 'încurajează echipa', bine: 'Bravo! Căpitanul bun îi încurajează pe toți și se gândește cu echipa ce pot face mai bine.', rau: 'Un căpitan bun nu caută vinovați. Încurajează echipa și se gândește cu ea ce pot face mai bine data viitoare.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un coleg nu vrea să mă asculte când conduc?' },
  { c: 'B', poza: 'arata', t: 'Rămâi calm și repeți clar comanda. Dacă nu ajută, chemi profesorul. Conducătorul nu pedepsește pe nimeni: deciziile importante le ia profesorul.', s: { obiecte: [{ k: 'calm', e: '🧘', m: 100, x: 312, y: 160, l: 'calm, apoi profesorul' }] } },
  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să organizăm o oră cu roluri. O grupă are cinci copii și cinci roluri: căpitan, conducătorul încălzirii, responsabil de grup, starter și cronometror. La fiecare oră, fiecare copil trece la rolul următor.', s: { obiecte: ROTIRE } },
  { c: 'B', q: { text: 'După câte ore a încercat fiecare copil toate cele cinci roluri?', var: [5, 1, 10], corect: 5, bine: 'Corect! Cinci roluri, câte unul pe oră: după cinci ore, fiecare copil le-a încercat pe toate.', rau: 'Fiecare copil trece la rolul următor la fiecare oră. Sunt cinci roluri, deci după cinci ore le-a încercat pe toate.' } },
  { c: 'B', poza: 'arata', t: 'Cronometrorul notează timpii unei colege la parcurs. Prima tură: treizeci și două de secunde. A doua tură: douăzeci și nouă de secunde. Comparăm timpul ei cu propriul ei timp de dinainte, nu cu al altora.', s: { obiecte: [], creta: ['tura 1: 32 de secunde', 'tura 2: 29 de secunde', '32 − 29 = ?'], cretaY: 130 } },
  { c: 'B', q: { text: 'Cu câte secunde s-a îmbunătățit timpul ei?', var: [3, 4, 61], corect: 3, bine: 'Corect! Treizeci și două minus douăzeci și nouă fac trei secunde. Este un progres frumos față de ea însăși.', rau: 'Scădem: treizeci și două minus douăzeci și nouă fac trei secunde. Un timp mai mic înseamnă progres.' } },
  { c: 'B', poza: 'bucuros', t: 'Acasă poți conduce o încălzire de familie: trei exerciții sigure, de exemplu rotiri de umeri, mers pe loc și întinderi ușoare. Alegeți un loc liber, numărați împreună, apoi schimbați rolurile.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧‍👦', m: 110, x: 312, y: 160, l: 'încălzire de familie' }], creta: [] } },
  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte rolurile, cum le îndeplinim și cum facem echipele.', s: { obiecte: [], card: { titlu: '⭐ Rolurile în lecție', randuri: ['Conducere: căpitan, conducătorul exercițiilor, responsabil de grup, arbitru', 'Subordonare: componentul grupei ascultă și execută cu grijă', 'Conducătorul stă în față, numără tare și lucrează ca o oglindă', 'Echipele: numărătoare sau tragere la sorți, nimeni ales ultimul', 'Rolurile se rotesc, ca toți să învețe'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Căpitanul, conducătorul exercițiilor, responsabilul de grup și arbitrul au roluri de conducere. Componentul grupei ascultă și execută. Conducătorul lucrează ca o oglindă, iar echipele se fac drept, prin tragere la sorți.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Căpitanul, arbitrul și conducătorul exercițiilor au roluri de...', null, 'conducere', ['subordonare']),
    b('Cine aduce, numără și strânge materialele?', null, 'responsabilul de grup', ['starterul', 'arbitrul'], 'Responsabilul de grup are grijă de materiale: le aduce, le numără și le strânge.'),
    b('Cel mai drept mod de a face echipele este...', null, 'tragerea la sorți', ['doar prietenii', 'cei rapizi împreună']),
    // mediu
    e('Grupa lucrează cu brațul drept. Conducătorul din fața ei lucrează cu...', null, 'brațul stâng', ['brațul drept'], 'Conducătorul stă față în față cu grupa și lucrează ca o oglindă.'),
    e('Un coleg nu ascultă comanda. Conducătorul...', null, 'cheamă profesorul', ['îl pedepsește', 'țipă la el'], 'Conducătorul rămâne calm, repetă comanda și, dacă nu ajută, cheamă profesorul.'),
    e('La fotbal, tragerea la sorți se face cu...', null, 'o monedă', ['un fluier', 'un cartonaș'], 'Înainte de meci, arbitrul aruncă o monedă, iar căpitanul câștigător alege.'),
    // de gândire
    e('5 copii, 5 roluri, se schimbă la fiecare oră. După câte ore a încercat fiecare toate rolurile?', 'Cinci copii, cinci roluri, care se schimbă la fiecare oră. După câte ore a încercat fiecare toate rolurile?', 5, [1, 25], 'Câte un rol nou pe oră: cinci roluri se încearcă în cinci ore.'),
    e('Prima tură: 32 de secunde. A doua: 29 de secunde. Cu câte secunde ai progresat?', 'Prima tură: treizeci și două de secunde. A doua: douăzeci și nouă de secunde. Cu câte secunde ai progresat?', 3, [4, 61], 'Scădem: treizeci și două minus douăzeci și nouă fac trei secunde.'),
  ];
}
