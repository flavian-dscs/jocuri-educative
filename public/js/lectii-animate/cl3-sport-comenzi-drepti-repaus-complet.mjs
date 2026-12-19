// Educație fizică, clasa a III-a (varianta Completă): comanda în două părți (pregătire și execuție); poziția
// Drepți pe larg și Pe loc repaus (revenirea în Drepți); raportul complet (prezenți, absenți, scutiți, cine
// raportează) și salutul; întoarcerile pe loc din Drepți, în doi timpi (La dreapta, La stânga, Stânga-mprejur),
// cu orientarea după două întoarceri; coloana de gimnastică și verificarea spațiului; capcane; ordinea
// momentelor de la începutul unei ore reale și verificarea echipamentului. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-comenzi-drepti-repaus-complet', baza: 'cl3-sport-comenzi-drepti-repaus', titlu: 'Drepți, repaus, raportul și întoarcerile', icon: '🫡', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-comenzi-drepti-repaus'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const om = (alt = {}) => ({ k: 'om', e: '🧍', m: 110, x: 110, y: 200, ...alt });
const PARTI = [
  { k: 'cp', w: 'Clasa...', box: true, m: 34, bg: '#fde68a', l: 'partea de pregătire', x: 190, y: 180 },
  { k: 'ce', w: 'Drepți!', box: true, m: 34, bg: '#bbf7d0', l: 'partea de execuție', x: 440, y: 180 },
];
const DREPTI = coloanaCuv([['d1', 'călcâiele lipite'], ['d2', 'vârfurile depărtate cât o palmă'], ['d3', 'genunchii întinși, burta strânsă'], ['d4', 'brațele întinse, palmele la coapse'], ['d5', 'capul drept, privirea înainte']], 70, { m: 18, bg: '#bbf7d0' }, 66, 400);
const REPAUS = coloanaCuv([['r1', 'stângul puțin înainte'], ['r2', 'greutatea pe ambele picioare'], ['r3', 'ne odihnim, dar stăm pe loc'], ['r4', 'la Drepți, alipim stângul']], 90, { m: 18, bg: '#bfdbfe' }, 72, 400);
const RAPORT = coloanaCuv([['ra1', 'Doamna profesoară,'], ['ra2', 'clasa a III-a B este gata de oră.'], ['ra3', 'Prezenți: 25. Absenți: 1. Scutiți: 1.'], ['ra4', 'A raportat elevul de serviciu, Ana.']], 70, { m: 20, bg: '#fef9c3' }, 62);
const SALUT = [{ k: 's1', w: 'Bună ziua, copii!', box: true, m: 22, bg: '#bbf7d0', x: 190, y: 340 }, { k: 's2', w: 'Bună ziua!', box: true, m: 22, bg: '#bfdbfe', x: 450, y: 340 }];
const BANCA = { k: 'banca', e: '🪑', l: 'elevii scutiți urmăresc ora', m: 70, x: 312, y: 140 };
const INT = [
  { k: 'i1', w: 'La dreapta!', l: 'un sfert de cerc', box: true, m: 20, bg: '#fde68a', x: 105, y: 270 },
  { k: 'i2', w: 'La stânga!', l: 'un sfert de cerc', box: true, m: 20, bg: '#fde68a', x: 300, y: 270 },
  { k: 'i3', w: 'Stânga-mprejur!', l: 'o jumătate de cerc', box: true, m: 20, bg: '#fde68a', x: 510, y: 270 },
];
const TIMPI = ['timpul 1: ne rotim  ·  timpul 2: alipim'];
const intoarcere = (cheie, e) => [om({ x: 312, y: 110, m: 100 }), { k: 'sag', e, m: 60, x: 430, y: 110 }, ...cu(INT, cheie, { lumina: true, bg: '#bbf7d0' })];
const PROF = { k: 'prof', e: '🧑‍🏫', l: 'profesorul', m: 50, x: 312, y: 50 };
const SAH = [0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((i) => ({ k: `g${r}${i}`, e: '🧍', m: 40, x: 120 + i * 130 + (r % 2 ? 65 : 0), y: 150 + r * 85 })));
const LINIE = [0, 1, 2, 3, 4, 5].map((i) => ({ k: `l${i}`, e: '🧍', m: 46, x: 110 + i * 80, y: 250 }));
const GRESELI = coloanaCuv([['x1', '❌ pornim la partea de pregătire'], ['x2', '❌ ne rotim pe vârf, nu pe călcâi'], ['x3', '❌ brațele zboară la întoarcere'], ['x4', '❌ vorbim sau plecăm la repaus']], 80, { m: 20, bg: '#fee2e2' }, 72);
const ORDINE = coloanaCuv([['o1', '1. Adunarea în linie'], ['o2', '2. Alinierea'], ['o3', '3. Raportul'], ['o4', '4. Salutul'], ['o5', '5. Verificarea echipamentului'], ['o6', '6. Încălzirea']], 45, { m: 20, bg: '#e0f2fe' }, 60);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Fiecare oră de sport începe la fel: ne adunăm, ne aliniem, ascultăm raportul și ne salutăm. Azi învățăm pe larg comenzile acestor prime minute.', s: { obiecte: [{ k: 'fluier', e: '📣', m: 110, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce avem nevoie de comenzi? Nu putem doar să începem jocul?' },
  { c: 'B', poza: 'arata', t: 'Comenzile ne ajută să ne mișcăm toți odată, repede și în siguranță. Când toată clasa ascultă aceeași comandă, nimeni nu se ciocnește și nu pierdem din timpul de joc.' },
  { c: 'B', poza: 'arata', t: 'Orice comandă are două părți. Partea de pregătire ne atrage atenția, de exemplu Clasa. Partea de execuție ne spune ce facem, de exemplu Drepți. Ne mișcăm abia la partea de execuție.', s: { obiecte: PARTI } },
  { c: 'B', q: { text: 'Profesorul spune „Clasa...” și face o pauză. Ce faci?', rostit: 'Profesorul spune Clasa și face o pauză. Ce faci?', var: ['aștept execuția', 'iau poziția drepți', 'ies din rând'], corect: 'aștept execuția', bine: 'Corect! Partea de pregătire doar ne atrage atenția. Ne mișcăm abia când auzim cuvântul de execuție.', rau: 'Clasa este doar partea de pregătire. Așteptăm nemișcați cuvântul de execuție și abia apoi ne mișcăm.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima poziție este Drepți. Călcâiele sunt lipite, iar vârfurile tălpilor stau depărtate cam cât o palmă. Genunchii sunt întinși, iar burta e strânsă.', s: { obiecte: [om(), ...cu(DREPTI, ['d1', 'd2', 'd3'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Brațele stau întinse pe lângă corp, cu degetele apropiate și palmele lângă coapse. Umerii sunt trași ușor înapoi, capul e drept și privim înainte. În Drepți nu vorbim și nu ne mișcăm.', s: { obiecte: [om(), ...cu(DREPTI, ['d4', 'd5'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Din Drepți trecem în Pe loc repaus. Ducem piciorul stâng puțin înainte, ținem greutatea pe ambele picioare și ne odihnim. Dacă vine din nou comanda Drepți, alipim repede stângul.', s: { obiecte: [om(), ...REPAUS] } },
  { c: 'B', q: { text: 'Stai Pe loc repaus și auzi „Drepți!”. Ce picior miști?', rostit: 'Stai Pe loc repaus și auzi comanda Drepți. Ce picior miști?', var: ['stângul, îl alipesc', 'dreptul, îl duc înainte', 'niciunul'], corect: 'stângul, îl alipesc', bine: 'Bravo! Stângul era dus înainte, așa că îl aducem lângă dreptul și lipim călcâiele.', rau: 'La repaus duseserăm stângul înainte. La Drepți îl aducem înapoi și lipim călcâiele.' } },
  { c: 'B', poza: 'arata', t: 'Urmează raportul. Elevul de serviciu dă comanda Clasa, drepți, apoi se apropie de profesor. Spune ce clasă este, câți elevi sunt prezenți, câți lipsesc, câți sunt scutiți și cine raportează.', s: { obiecte: RAPORT } },
  { c: 'B', poza: 'arata', t: 'Elevii scutiți sunt cei care, o vreme, nu au voie să facă efort, de exemplu după o boală. Ei stau pe bancă și urmăresc ora. Pot ajuta la numărat sau la ținut scorul.', s: { obiecte: [BANCA] } },
  { c: 'B', poza: 'arata', t: 'După raport, elevul de serviciu revine la locul lui din linie. Profesorul salută clasa, iar copiii răspund toți odată. Abia apoi vine comanda Pe loc repaus.', s: { obiecte: [...RAPORT.map((o) => ({ ...o, y: o.y - 20 })), ...SALUT] } },
  { c: 'B', q: { text: 'Cine stă pe bancă în timpul orei, dar urmărește tot ce se întâmplă?', var: ['elevii scutiți', 'elevul de serviciu', 'profesorul'], corect: 'elevii scutiți', bine: 'Corect! Elevii scutiți nu fac efort o vreme, dar iau parte la oră privind și ajutând.', rau: 'Pe bancă stau elevii scutiți. Ei urmăresc ora și pot ajuta, de exemplu la numărat.' } },
  { c: 'B', poza: 'arata', t: 'Acum, întoarcerile pe loc. Le facem mereu din poziția Drepți și în doi timpi. În primul timp ne rotim, iar în al doilea alipim piciorul rămas în urmă.', s: { obiecte: [om({ x: 312, y: 110, m: 100 }), ...INT], creta: TIMPI, cretaY: 345 } },
  { c: 'B', poza: 'arata', t: 'La dreapta: ne rotim spre dreapta pe călcâiul drept și pe vârful piciorului stâng. Apoi aducem stângul lângă dreptul. Am făcut un sfert de cerc.', s: { obiecte: intoarcere('i1', '➡️'), creta: TIMPI, cretaY: 345 } },
  { c: 'B', poza: 'arata', t: 'La stânga totul e în oglindă: ne rotim pe călcâiul stâng și pe vârful drept, apoi alipim dreptul. Tot un sfert de cerc, dar spre stânga.', s: { obiecte: intoarcere('i2', '⬅️'), creta: TIMPI, cretaY: 345 } },
  { c: 'B', poza: 'arata', t: 'La Stânga împrejur ne rotim spre stânga o jumătate de cerc, pe călcâiul stâng și pe vârful drept. În timpul doi alipim dreptul. Acum privim în partea opusă.', s: { obiecte: intoarcere('i3', '🔄'), creta: TIMPI, cretaY: 345 } },
  { c: 'B', q: { text: 'La comanda „La stânga!”, pe ce te rotești?', rostit: 'La comanda La stânga, pe ce te rotești?', var: ['călcâiul stâng, vârful drept', 'călcâiul drept, vârful stâng', 'ambele vârfuri'], corect: 'călcâiul stâng, vârful drept', bine: 'Bravo! Spre stânga ne rotim pe călcâiul stâng, iar vârful drept împinge ușor.', rau: 'La stânga ne rotim pe călcâiul stâng și pe vârful drept. Apoi alipim dreptul.' } },
  { c: 'B', poza: 'arata', t: 'Pentru încălzire trecem în coloana de gimnastică: mai multe rânduri, așezate în șah, cu fața spre profesor. Verificăm spațiul cu brațele întinse lateral și înainte. Dacă nu atingem pe nimeni, locul e bun.', s: { obiecte: [PROF, ...SAH], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Ești elevul de serviciu, iar clasa stă aliniată. Profesorul a venit în fața voastră. Ce spui?', s: { obiecte: [{ ...PROF, y: 110 }, ...LINIE] } },
  { c: 'C', poza: 'gandeste', t: 'Clasa, drepți! Doamna profesoară, la ora de sport a clasei a treia B sunt prezenți douăzeci și cinci de elevi.' },
  { c: 'B', poza: 'arata', t: 'Început frumos! Dar raportul nu e complet. Ai uitat să spui câți lipsesc și câți sunt scutiți. Iar la sfârșit spui cine a raportat.', s: { obiecte: cu(RAPORT, ['ra3', 'ra4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Privești spre tablă. Primești de două ori „La dreapta!”. Spre ce privești acum?', rostit: 'Privești spre tablă. Primești de două ori comanda La dreapta. Spre ce privești acum?', var: ['partea opusă tablei', 'tot spre tablă', 'spre dreapta'], corect: 'partea opusă tablei', bine: 'Bravo! Două sferturi de cerc fac o jumătate de cerc, așa că ajungi cu spatele la tablă.', rau: 'Fiecare La dreapta e un sfert de cerc. Două sferturi fac o jumătate, deci ajungi cu spatele la tablă.' }, s: { obiecte: intoarcere('i1', '➡️'), creta: ['¼ + ¼ = ½'], cretaY: 345 } },
  { c: 'C', poza: 'gandeste', t: 'Am încercat Stânga împrejur, dar m-am rotit pe vârful stâng și m-am clătinat.' },
  { c: 'B', poza: 'arata', t: 'Se întâmplă des! Rotirea se face pe călcâiul stâng, nu pe vârf. Călcâiul e ca un ax, iar vârful piciorului drept împinge ușor. Așa corpul rămâne stabil.', s: { obiecte: intoarcere('i3', '🔄'), creta: TIMPI, cretaY: 345 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată greșelile pe care le vedem cel mai des. Dacă le știi dinainte, le eviți mai ușor.', s: { obiecte: GRESELI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cea mai întâlnită: unii copii pornesc deja la partea de pregătire. Uneori profesorul face înadins o pauză mai lungă, ca să vadă cine ascultă până la capăt.', s: { obiecte: cu(GRESELI, 'x1', { lumina: true }) } },
  { c: 'B', q: { text: 'Stai Pe loc repaus. Un coleg îți arată un abțibild nou. Ce faci?', var: ['rămân pe loc, în liniște', 'mă duc la el', 'mă așez jos'], corect: 'rămân pe loc, în liniște', bine: 'Corect! Repausul e o pauză scurtă, dar pe loc. Abțibildul îl vezi în pauza mare.', rau: 'La Pe loc repaus ne odihnim, dar rămânem pe loc și ascultăm următoarea comandă.' }, s: { obiecte: cu(GRESELI, 'x4', { lumina: true }) } },
  { c: 'B', q: { text: 'Spre ce parte ne rotim la „Stânga-mprejur!”?', rostit: 'Spre ce parte ne rotim la comanda Stânga împrejur?', var: ['spre stânga', 'spre dreapta', 'oricum vrem'], corect: 'spre stânga', bine: 'Bravo! Numele comenzii ne spune direcția: spre stânga, o jumătate de cerc.', rau: 'Comanda începe cu Stânga. Ne rotim spre stânga, o jumătate de cerc.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Iată cum începe o oră adevărată de sport, pas cu pas. Fiecare moment are rostul lui.', s: { obiecte: ORDINE } },
  { c: 'B', poza: 'arata', t: 'Înainte de încălzire, profesorul verifică echipamentul: șireturile legate, părul strâns, fără brățări sau ceasuri. Apoi ne spune ce învățăm în ora aceea.', s: { obiecte: cu(ORDINE, 'o5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce urmează imediat după raport?', var: ['salutul', 'încălzirea', 'jocul'], corect: 'salutul', bine: 'Corect! După raport, profesorul salută clasa, iar copiii răspund la salut.', rau: 'Ordinea este: raportul, apoi salutul. Încălzirea vine după verificarea echipamentului.' }, s: { obiecte: cu(ORDINE, ['o3', 'o4'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Acasă pot juca de-a ora de sport: eu dau comenzile, iar familia le execută!' },
  { c: 'B', poza: 'bucuros', t: 'Ce joc frumos! Faceți-l pe o podea care nu alunecă, cu loc liber în jur. Rostește clar ambele părți ale comenzii și lasă o mică pauză între ele.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧‍👦', l: 'ora de sport în familie', m: 110, x: 312, y: 170 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile comenzilor. Ele fac ora de sport ordonată și sigură pentru toți.', s: { obiecte: [], card: { titlu: '⭐ Comenzile de la începutul orei', randuri: ['Comanda: întâi partea de pregătire, apoi cea de execuție', 'Drepți: călcâiele lipite, palmele la coapse, privim înainte', 'Pe loc repaus: stângul înainte, ne odihnim pe loc', 'Raportul: prezenți, absenți, scutiți și cine raportează', 'Întoarcerile, din Drepți, în doi timpi: ne rotim, apoi alipim'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne mișcăm la partea de execuție. La Drepți avem călcâiele lipite, la repaus ducem stângul înainte. Întoarcerile se fac din Drepți, în doi timpi: un sfert de cerc la dreapta sau la stânga, o jumătate la Stânga împrejur.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce parte a comenzii ne spune ce facem?', null, 'partea de execuție', ['partea de pregătire', 'pauza'], 'Partea de pregătire ne atrage atenția, iar partea de execuție ne spune ce facem.'),
    b('În poziția Drepți, călcâiele sunt...', null, 'lipite', ['depărtate', 'ridicate']),
    b('Ce mai spune raportul, pe lângă numărul celor prezenți?', null, 'câți lipsesc', ['ce vreme e', 'ce joc urmează'], 'Raportul spune câți elevi sunt prezenți, câți lipsesc, câți sunt scutiți și cine raportează.'),
    // mediu
    e('Întoarcerile pe loc pornesc din poziția...', null, 'drepți', ['pe loc repaus', 'șezând']),
    e('La Stânga-mprejur, în timpul doi alipim piciorul...', 'La Stânga împrejur, în timpul doi, ce picior alipim?', 'drept', ['stâng', 'niciunul'], 'Ne rotim pe călcâiul stâng și pe vârful drept, apoi alipim dreptul.'),
    e('În coloana de gimnastică, cum verifici că ai destul loc?', null, 'întind brațele', ['mă uit în jos', 'sar pe loc'], 'Întindem brațele lateral și înainte. Dacă nu atingem pe nimeni, locul e bun.'),
    // de gândire
    e('Privești spre ușă și faci de două ori La stânga. Spre ce privești acum?', null, 'partea opusă ușii', ['tot spre ușă', 'spre stânga'], 'Două sferturi de cerc fac o jumătate de cerc, așa că ajungi cu spatele la ușă.'),
    e('Privești spre fereastră, iar ușa e în dreapta ta. După La dreapta, privești spre...', null, 'ușă', ['fereastră', 'perete'], 'La dreapta te rotește un sfert de cerc spre dreapta, adică exact spre ușă.'),
  ];
}
