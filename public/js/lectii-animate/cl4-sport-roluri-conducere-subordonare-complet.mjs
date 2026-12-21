// Educație fizică, clasa a IV-a (varianta Aprofundată): Pe rând conducător și coechipier. Toate rolurile sunt importante;
// rolurile de conducere (căpitanul echipei, conducătorul încălzirii, responsabilul cu materialele, arbitrul și ajutoarele
// lui) și de subordonare (coechipierul, componentul grupei, rezerva); căpitanul înainte, în timpul și după meci;
// exersăm: împărțirea posturilor, rezervele, decizia corectă când doi vor același post, părerea spusă la pauză;
// capcanele rolurilor; aplicăm: tabelul de rotație și regulile lucrului în grup. Programa:
// 4-educatie-fizica-roluri-conducere-subordonare. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-roluri-conducere-subordonare-complet', baza: 'cl4-sport-roluri-conducere-subordonare', titlu: 'Pe rând conducător și coechipier', icon: '🎽', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-roluri-conducere-subordonare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ROLURI = rand([['cap', '🧢', 'căpitan'], ['arb', '🧑‍⚖️', 'arbitru'], ['co', '🤝', 'coechipier'], ['rez', '🪑', 'rezervă']], 150, { m: 80 });
const DOUA = [
  et('tc', 'Roluri de conducere', 165, 60, '#fde68a', 22),
  ...coloanaCuv([['c1', '🧢 căpitanul echipei'], ['c2', '📣 conducătorul încălzirii'], ['c3', '⚽ responsabil materiale'], ['c4', '🧑‍⚖️ arbitrul']], 130, { m: 19, bg: '#fef9c3' }, 62, 165),
  et('ts', 'Roluri de subordonare', 460, 60, '#bfdbfe', 22),
  ...coloanaCuv([['s1', '🤝 coechipierul'], ['s2', '🧍 componentul grupei'], ['s3', '🪑 jucătorul de rezervă']], 130, { m: 19, bg: '#e0f2fe' }, 62, 460),
];
const CAPITAN = [
  { k: 'cap', e: '🧢', m: 80, x: 312, y: 60 },
  ...coloanaCuv([['m1', 'Înainte: posturile, ordinea, tragerea la sorți'], ['m2', 'În joc: încurajează, amintește planul'], ['m3', 'După: salutul, ce am învățat']], 160, { m: 21, bg: '#fef9c3' }, 70),
];
const AJUTOARE = rand([['arb', '🧑‍⚖️', 'arbitrul'], ['cr', '⏱️', 'cronometrorul'], ['sc', '📋', 'cine ține scorul'], ['mat', '⚽', 'materialele']], 150, { m: 72, cls: 'ingust' });
const TEREN = [
  { k: 'port', e: '🧤', m: 60, x: 90, y: 180, l: 'portar' },
  { k: 'a1', e: '🛡️', m: 55, x: 210, y: 110, l: 'apărător' },
  { k: 'a2', e: '🛡️', m: 55, x: 210, y: 250, l: 'apărător' },
  { k: 't1', e: '⚡', m: 55, x: 360, y: 110, l: 'atacant' },
  { k: 't2', e: '⚡', m: 55, x: 360, y: 250, l: 'atacant' },
  { k: 'r1', e: '🪑', m: 50, x: 520, y: 110, l: 'rezervă' },
  { k: 'r2', e: '🪑', m: 50, x: 520, y: 250, l: 'rezervă' },
];
const GRESELI = coloanaCuv([['x1', '❌ căpitanul poruncește și jignește'], ['x2', '❌ alege mereu doar prietenii'], ['x3', '❌ coechipierul ignoră planul'], ['x4', '❌ refuză să fie rezervă sau arbitru']], 80, { m: 21, bg: '#fee2e2' }, 70);
const GRUP = coloanaCuv([['g1', '👂 ne ascultăm pe rând'], ['g2', '💡 fiecare idee contează'], ['g3', '🧩 ne împărțim sarcinile'], ['g4', '🤝 ne ajutăm și ne bucurăm împreună']], 80, { m: 22, bg: '#dcfce7' }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja rolurile din lecția de sport: căpitanul, starterul, arbitrul și conducătorul încălzirii. Azi mergem mai departe: rolurile dintr-o întrecere, cum le îndeplinim pe rând, cum respectăm deciziile și cum lucrăm bine în echipă.', s: { obiecte: ROLURI } },
  { c: 'C', poza: 'gandeste', t: 'Rolul de căpitan e cel mai bun. Ceilalți doar ascultă, nu?' },
  { c: 'B', poza: 'arata', t: 'Nu chiar. Un căpitan fără coechipieri nu are pe cine conduce, iar coechipierii fără un plan aleargă fiecare în altă parte. Fiecare rol e important.' },
  { c: 'B', q: { text: 'Care propoziție este adevărată despre rolurile din echipă?', var: ['toate rolurile sunt importante', 'contează doar căpitanul', 'rezervele nu contează'], corect: 'toate rolurile sunt importante', bine: 'Corect! Echipa merge bine doar când fiecare își face rolul.', rau: 'Fără coechipieri și fără rezerve, căpitanul n-ar avea echipă. Toate rolurile sunt importante.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Rolurile de conducere sunt cele în care organizezi și iei decizii: căpitanul echipei, conducătorul încălzirii, responsabilul cu materialele și arbitrul. Le primești de la profesor, pentru o oră sau pentru un joc.', s: { obiecte: cu(DOUA, ['tc', 'c1', 'c2', 'c3', 'c4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Rolurile de subordonare sunt cele în care respecți deciziile celui care conduce: coechipierul, componentul grupei, jucătorul de rezervă. A asculta și a executa bine este și ea o pricepere de sportiv.', s: { obiecte: cu(DOUA, ['ts', 's1', 's2', 's3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Jucătorul de rezervă are un rol de...', rostit: 'Ce fel de rol are jucătorul de rezervă?', var: ['subordonare', 'conducere'], corect: 'subordonare', bine: 'Corect! Rezerva respectă deciziile căpitanului și ale profesorului.', rau: 'Rezerva nu organizează și nu ia decizii pentru alții. Are un rol de subordonare.' } },
  { c: 'B', poza: 'arata', t: 'Căpitanul are sarcini în trei momente. Înainte de meci, împarte posturile cu echipa, ținând cont de ce face bine fiecare. Tot el stabilește ordinea la ștafetă și participă la tragerea la sorți.', s: { obiecte: cu(CAPITAN, 'm1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În timpul meciului, ține echipa calmă, își încurajează colegii și le amintește planul. Dacă ceva nu e clar, întreabă arbitrul, calm și politicos, în numele echipei.', s: { obiecte: cu(CAPITAN, 'm2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După meci, conduce salutul și strângerea mâinilor cu adversarii și îi mulțumește arbitrului. Apoi adună echipa: ce a mers bine și ce exersăm data viitoare.', s: { obiecte: cu(CAPITAN, 'm3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum vorbește căpitanul cu arbitrul?', var: ['calm și politicos', 'strigând', 'cu toată echipa odată'], corect: 'calm și politicos', bine: 'Bravo! Căpitanul întreabă politicos, iar echipa rămâne liniștită.', rau: 'Strigătele și vorbitul în cor strică jocul. Căpitanul vorbește singur, calm și politicos.' } },
  { c: 'B', poza: 'arata', t: 'Arbitrul aplică regulile la fel pentru ambele echipe. Îl pot ajuta cronometrorul, care măsoară timpul, și un coleg care ține scorul. Responsabilul cu materialele aduce mingile și tricourile echipelor și le strânge la final.', s: { obiecte: AJUTOARE } },
  { c: 'B', poza: 'arata', t: 'Și rolurile de subordonare au sarcini. Coechipierul își joacă postul, pasează și se întoarce în apărare. Rezerva urmărește jocul, își încurajează colegii și se încălzește ușor înainte să intre.', s: { obiecte: cu(DOUA, ['s1', 's3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face jucătorul de rezervă înainte să intre pe teren?', var: ['se încălzește ușor', 'stă supărat', 'pleacă din sală'], corect: 'se încălzește ușor', bine: 'Corect! Așa intră în joc pregătit și nu se accidentează.', rau: 'Rezerva trebuie să fie gata oricând. Înainte să intre, se încălzește ușor.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să exersăm. Ești căpitanul unei echipe de minifotbal. Echipa are șapte copii, iar pe teren joacă cinci: un portar, doi apărători și doi atacanți.', s: { obiecte: TEREN } },
  { c: 'B', q: { text: 'Echipa are 7 copii, iar pe teren joacă 5. Câți copii sunt rezerve?', rostit: 'Echipa are șapte copii, iar pe teren joacă cinci. Câți copii sunt rezerve?', var: ['2', '12', '5'], corect: '2', bine: 'Corect! Șapte minus cinci fac două rezerve.', rau: 'Scădem: șapte minus cinci fac doi. Sunt două rezerve.' }, s: { obiecte: cu(TEREN, ['r1', 'r2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe cine pui portar? Nu neapărat pe prietenul cel mai bun, ci pe cine vrea și se descurcă. Întrebi echipa, asculți, apoi hotărăști. La pauză intră rezervele, ca toți să joace.', s: { obiecte: cu(TEREN, 'port', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă doi colegi vor amândoi să fie atacanți?' },
  { c: 'B', poza: 'arata', t: 'Îi asculți pe amândoi. Poți hotărî ca unul să atace în prima repriză, iar celălalt în a doua. Sau trageți la sorți. Important e ca decizia să fie corectă și explicată.' },
  { c: 'B', q: { text: 'Doi colegi vor același post. Care decizie e corectă?', var: ['câte o repriză fiecare', 'îl aleg pe prietenul meu', 'niciunul nu mai joacă'], corect: 'câte o repriză fiecare', bine: 'Bravo! Amândoi joacă pe postul dorit, iar decizia e dreaptă.', rau: 'Alegerea după prietenie sau pedeapsa pentru amândoi nu sunt corecte. Fiecare poate juca o repriză pe acel post.' } },
  { c: 'B', poza: 'arata', t: 'Acum ești coechipier. Ana, căpitanul echipei, te pune în apărare, deși tu voiai în atac. Joci în apărare cu toată puterea. La pauză îi spui calm: Aș vrea să încerc și în atac. Ea hotărăște, iar tu respecți decizia.', s: { obiecte: cu(TEREN, ['a1', 'a2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Când îi spui căpitanului părerea ta despre plan?', var: ['la pauză, calm', 'în timpul fazei, strigând', 'niciodată'], corect: 'la pauză, calm', bine: 'Corect! La pauză, căpitanul are timp să te asculte.', rau: 'În timpul fazei, strigătele încurcă echipa, iar tăcerea nu ajută. Părerea se spune calm, la pauză.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele rolurilor de conducere. Căpitanul care poruncește și jignește nu mai e ascultat. Cel care alege mereu doar prietenii nu e corect cu echipa.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și capcanele rolurilor de subordonare. Coechipierul care ignoră planul lasă un gol în echipă. Iar cel care refuză să fie rezervă sau arbitru uită că rolurile se schimbă pentru toți.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ești arbitru, iar echipa prietenului tău face un fault. Ce faci?', var: ['fluier faultul', 'mă prefac că n-am văzut', 'opresc jocul de tot'], corect: 'fluier faultul', bine: 'Corect! Arbitrul e la fel de drept cu toate echipele.', rau: 'Arbitrul nu ține cu prietenii. Fluieră faultul, exact ca la cealaltă echipă.' } },
  { c: 'C', poza: 'gandeste', t: 'Mie nu-mi place să fiu rezervă. Mi se pare că nu contez.' },
  { c: 'B', poza: 'arata', t: 'Rezerva contează mult. Când un coleg obosește, tu intri cu putere proaspătă. Și data viitoare, prin rotație, vei începe tu meciul.', s: { obiecte: [{ k: 'rez', e: '🪑', m: 100, x: 312, y: 160, l: 'rezerva: gata oricând' }] } },
  { c: 'B', q: { text: 'Echipa a pierdut. Un coleg spune că e vina portarului. Ce face un căpitan bun?', var: ['spune că pierdem și câștigăm împreună', 'îi dă dreptate', 'îl scoate pe portar din echipă'], corect: 'spune că pierdem și câștigăm împreună', bine: 'Bravo! Căpitanul ține echipa unită și caută ce pot face toți mai bine.', rau: 'Căutarea unui vinovat dezbină echipa. Căpitanul bun amintește că pierdem și câștigăm împreună.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să facem un tabel de rotație. Patru copii, patru roluri. La fiecare meci, fiecare copil trece la rolul următor, iar ultimul rol trece din nou la primul.', s: { obiecte: [], creta: ['Meciul 1: Ana căpitan · Dan arbitru', 'Ioana materiale · Mihai coechipier', 'Meciul 2: Ana arbitru · Dan materiale', 'Ioana coechipier · Mihai căpitan'], cretaY: 110 } },
  { c: 'B', q: { text: 'Ana a fost căpitan la meciul 1. Rolurile se mută cu câte unul la fiecare meci. La ce meci va fi Ana din nou căpitan?', rostit: 'Ana a fost căpitan la primul meci. Rolurile se mută cu câte unul la fiecare meci. La al câtelea meci va fi Ana din nou căpitan?', var: ['la meciul 5', 'la meciul 4', 'la meciul 2'], corect: 'la meciul 5', bine: 'Corect! Trece prin patru roluri, la meciurile unu, doi, trei și patru. La meciul cinci e din nou căpitan.', rau: 'Ana trece prin toate cele patru roluri, la meciurile unu, doi, trei și patru. Abia la meciul cinci ajunge din nou căpitan.' } },
  { c: 'B', poza: 'arata', t: 'Ca să lucreze bine, un grup are câteva reguli. Ne ascultăm pe rând. Fiecare idee contează. Ne împărțim sarcinile după ce face bine fiecare. Ne ajutăm și ne bucurăm împreună.', s: { obiecte: GRUP, creta: [] } },
  { c: 'B', q: { text: 'Echipa alege o tactică. Ce înseamnă un lucru bun în grup?', var: ['ne ascultăm pe rând', 'vorbește doar cel mai bun', 'hotărăște cine strigă mai tare'], corect: 'ne ascultăm pe rând', bine: 'Bravo! Când toți sunt ascultați, toți se străduiesc să respecte planul.', rau: 'Dacă hotărăște doar unul sau cine strigă mai tare, ceilalți se simt lăsați deoparte. Ne ascultăm pe rând.' } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, joacă-te cu familia de-a Statuile, într-un loc liber, fără obiecte pe jos. Fiecare devine pe rând conducătorul care dă semnalul, iar ceilalți execută. Vezi cum e să conduci și cum e să asculți.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧‍👦', m: 110, x: 312, y: 160, l: 'pe rând conducător' }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte rolurile, sarcinile lor și cum lucrăm împreună.', s: { obiecte: [], card: { titlu: '⭐ Conducător și coechipier', randuri: ['Conducere: căpitan, conducătorul încălzirii, responsabil materiale, arbitru', 'Subordonare: coechipier, component al grupei, rezervă', 'Căpitanul: înainte (posturile), în joc (încurajează), după (salutul)', 'Respect decizia; părerea o spun calm, la pauză', 'Conducătorul e corect cu toți, nu alege după prietenie', 'Rolurile se schimbă prin rotație'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Căpitanul, conducătorul încălzirii, responsabilul cu materialele și arbitrul au roluri de conducere. Coechipierul, componentul grupei și rezerva respectă deciziile. Rolurile se schimbă prin rotație, iar părerea o spunem calm, la pauză.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Arbitrul și căpitanul au roluri de...', null, 'conducere', ['subordonare']),
    b('Componentul grupei are un rol de...', null, 'subordonare', ['conducere']),
    b('Cine aduce mingile și tricourile echipelor?', null, 'responsabilul cu materialele', ['arbitrul', 'cronometrorul'], 'Responsabilul cu materialele le aduce, le numără și le strânge la final.'),
    // mediu
    e('După meci, căpitanul conduce...', null, 'salutul cu adversarii', ['cearta cu arbitrul', 'plecarea grăbită'], 'După meci, căpitanul conduce salutul, mulțumește arbitrului și adună echipa.'),
    e('Căpitanul te-a pus în apărare. În timpul jocului...', null, 'joci în apărare', ['fugi în atac', 'te oprești'], 'În joc respecți decizia. Părerea o spui calm, la pauză.'),
    e('Ești arbitru. Prietenul tău face un fault. Tu...', null, 'fluieri faultul', ['taci', 'pleci'], 'Arbitrul aplică regulile la fel pentru ambele echipe.'),
    // de gândire
    e('Echipa are 8 copii, pe teren joacă 5. Câte rezerve are?', 'Echipa are opt copii, iar pe teren joacă cinci. Câte rezerve are?', '3', ['13', '5'], 'Scădem: opt minus cinci fac trei rezerve.'),
    e('Doi colegi vor să fie portari. Decizia corectă este...', null, 'câte o repriză fiecare', ['prietenul căpitanului', 'niciunul'], 'Căpitanul îi ascultă pe amândoi și hotărăște corect, de exemplu câte o repriză fiecare.'),
    e('3 copii, 3 roluri, rotație la fiecare meci. La ce meci revine primul copil la rolul de la început?', 'Trei copii, trei roluri, rotație la fiecare meci. La al câtelea meci revine primul copil la rolul de la început?', 'la meciul 4', ['la meciul 3', 'la meciul 6'], 'Copilul trece prin trei roluri, la meciurile unu, doi și trei. La meciul patru revine la primul rol.'),
  ];
}
