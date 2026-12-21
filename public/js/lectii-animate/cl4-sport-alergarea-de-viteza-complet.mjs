// Educație fizică, clasa a IV-a (varianta Aprofundată): alergarea de viteză. Ce știm deja (fazele cursei); pasul
// alergător (sprijin și zbor); școala alergării cu alergarea accelerată și alergarea lansată; startul din picioare pe
// comenzi („Pe locuri”, „Gata”, semnalul) și startul greșit; pasul de accelerare; pasul lansat de viteză (picioarele,
// trunchiul, brațele, privirea); sosirea; cronometrul. Exersăm: corectăm un start; capcane; aplicăm: proba de viteză
// la școală, ștafeta și o mișcare sigură pe loc. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-alergarea-de-viteza-complet', baza: 'cl4-sport-alergarea-de-viteza', titlu: 'Alergarea de viteză: startul din picioare, pasul de accelerare, pasul lansat', icon: '🏁', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-alergarea-de-viteza'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
const SCOALA = [
  et('s1', 'alergarea accelerată', 170, 70, '#fde68a', 22), et('s2', 'pornesc încet, ajung la maximum', 170, 130, '#ffffff', 17),
  et('s3', 'alergarea lansată', 454, 70, '#bfdbfe', 22), et('s4', 'iau viteză, apoi alerg la maximum', 454, 130, '#ffffff', 17),
  ob('s5', '📈', 'viteza crește', 170, 250, 80), ob('s6', '⚡', 'viteza cea mai mare', 454, 250, 80),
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
const GRESELI = coloanaCuv([
  ['x1', '❌ pornesc înainte de semnal'],
  ['x2', '❌ mă ridic drept imediat după start'],
  ['x3', '❌ alerg pe călcâie'],
  ['x4', '❌ umerii încordați, pumnii strânși'],
  ['x5', '❌ mă uit în spate, după colegi'],
  ['x6', '❌ încetinesc înainte de linie'],
], 45, { m: 20, bg: '#fee2e2' }, 54);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, iepurașul cel iute. La clasa a treia ai învățat fazele unei curse de viteză: startul, accelerarea, viteza maximă și sosirea. Azi învățăm tehnica fiecăreia, pas cu pas.', s: { obiecte: PORNIM } },
  { c: 'C', poza: 'gandeste', t: 'Eu alerg deja repede. Ce mai am de învățat?' },
  { c: 'B', poza: 'arata', t: 'Mulți copii aleargă repede, dar pierd timp la start, se ridică prea devreme sau încetinesc înainte de linie. Cu o tehnică bună, aceeași putere te duce mai repede la sosire.' },
  { c: 'B', poza: 'arata', t: 'Întâi, siguranța. Alergăm doar după încălzire, pe terenul de sport, cu șiretul legat bine. Terenul e uscat, fiecare stă pe culoarul lui, iar după sosire avem loc liber de oprire.', s: { obiecte: SIGUR } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Să începem cu pasul alergător. La mers, un picior atinge mereu solul. La alergare există o clipă în care ambele picioare sunt în aer: faza de zbor.', s: { obiecte: PAS } },
  { c: 'B', poza: 'arata', t: 'Pasul are deci două momente: sprijinul, când piciorul calcă și împinge în sol, și zborul. Cu cât împingi mai puternic, cu atât pasul te duce mai departe.', s: { obiecte: cu(PAS, ['m3', 'm4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Prin ce se deosebește alergarea de mers?', var: ['are o fază de zbor', 'se face pe călcâie', 'brațele nu se mișcă'], corect: 'are o fază de zbor', bine: 'Corect! La alergare, o clipă, ambele picioare sunt în aer.', rau: 'La mers un picior atinge mereu solul. La alergare apare faza de zbor, când ambele picioare sunt în aer.' }, s: { obiecte: PAS } },
  { c: 'B', poza: 'arata', t: 'Școala alergării are, la clasa a patra, două exerciții noi. La alergarea accelerată pornești încet și crești viteza treptat, până la maximum. La alergarea lansată iei viteză pe câțiva metri, apoi alergi la maximum pe o porțiune marcată.', s: { obiecte: SCOALA } },
  { c: 'B', poza: 'arata', t: 'Le facem după exercițiile cunoscute: jocul de gleznă, genunchii sus, pendularea gambei înapoi și pasul săltat. Fiecare pregătește o parte a pasului de viteză.', s: { obiecte: cu(SCOALA, ['s1', 's3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum, startul din picioare. La comanda Pe locuri, vii la linie. Piciorul mai puternic stă în față, chiar în spatele liniei, fără s-o atingă. Celălalt stă în spate, la o talpă sau o talpă și jumătate.', s: { obiecte: cu(START, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La comanda Gata, îndoi genunchii, apleci trunchiul înainte și treci greutatea pe piciorul din față. Brațul opus piciorului din față stă înainte, celălalt înapoi. Rămâi nemișcat și privești pista, la câțiva metri în față.', s: { obiecte: cu(START, ['p3', 'p4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Urmează semnalul: fluierul, o bătaie din palme sau cuvântul Start. Împingi puternic din ambele picioare, piciorul din spate pornește primul înainte, iar brațele lucrează energic.', s: { obiecte: cu(START, 'p5', { lumina: true }) } },
  { c: 'B', q: { text: 'La comanda „Gata”, unde trece greutatea corpului?', var: ['pe piciorul din față', 'pe piciorul din spate', 'pe călcâie'], corect: 'pe piciorul din față', bine: 'Bravo! Greutatea pe piciorul din față te ajută să pornești înainte, fără întârziere.', rau: 'La „Gata” apleci trunchiul și treci greutatea pe piciorul din față. Așa pornești mai iute.' }, s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'După start vine pasul alergător de accelerare. Primii pași sunt scurți și foarte repezi. Apoi devin tot mai lungi, iar trunchiul se ridică treptat. Așa crește viteza, pas cu pas.', s: { obiecte: ACC } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu mă ridic drept imediat după start?' },
  { c: 'B', poza: 'arata', t: 'Trunchiul aplecat te ajută să împingi înainte. Dacă te ridici brusc, frânezi. Te ridici încet, în timp ce prinzi viteză.', s: { obiecte: cu(ACC, 'a3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când ajungi la viteza cea mai mare, alergi cu pasul lansat de viteză. Calci pe pingea, genunchiul urcă sus, iar piciorul din spate se întinde complet când împinge. Trunchiul e aproape drept, ușor aplecat.', s: { obiecte: cu(LANSAT, ['l1', 'l2', 'l3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Brațele sunt îndoite din cot, cam în unghi drept, și se mișcă energic înainte și înapoi, pe lângă corp, opus picioarelor. Umerii și fața stau relaxate, iar privirea merge spre sosire.', s: { obiecte: cu(LANSAT, ['l4', 'l5'], { lumina: true }) } },
  { c: 'B', q: { text: 'La pasul lansat de viteză, pe ce parte a tălpii calci?', var: ['pe pingea', 'pe călcâi', 'pe marginea tălpii'], corect: 'pe pingea', bine: 'Corect! Pe pingea pasul e elastic și rapid.', rau: 'Călcâiul frânează. La viteză calcăm pe pingea, partea din față a tălpii.' }, s: { obiecte: LANSAT } },
  { c: 'B', poza: 'arata', t: 'La sosire nu încetinești. Treci linia în viteză și apleci pieptul înainte. Încetinești abia după linie, treptat, în câțiva pași.', s: { obiecte: cu(FAZE, 'f4', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum treci linia de sosire?', var: ['în viteză, cu pieptul înainte', 'încetinind dinainte', 'sărind peste ea'], corect: 'în viteză, cu pieptul înainte', bine: 'Bravo! Pieptul aplecat atinge primul linia, iar viteza rămâne până după ea.', rau: 'Dacă încetinești sau sari, pierzi timp. Treci linia în viteză, cu pieptul înainte.' }, s: { obiecte: FAZE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Colegul tău ne spune cum pornește la o cursă de viteză. Ascultă cu atenție.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'La Pe locuri pun piciorul puternic pe linie. La Gata stau drept, ca să văd mai bine. La fluier mă ridic și fug.' },
  { c: 'B', poza: 'arata', t: 'Două lucruri de corectat. Piciorul stă în spatele liniei, nu pe ea. Iar la Gata nu stai drept: îndoi genunchii, apleci trunchiul și treci greutatea în față. Așa ești gata să împingi.', s: { obiecte: cu(START, ['p1', 'p3', 'p4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La școală alergăm adesea o distanță scurtă, de exemplu cincizeci de metri, iar profesorul ne măsoară timpul cu cronometrul. Cu cât timpul e mai mic, cu atât am alergat mai repede.', s: { obiecte: [ob('c1', '⏱️', 'cronometrul', 200, 140, 90), ob('c2', '🏁', 'sosirea', 430, 140, 90)], creta: ['exemplu: 50 m, timpul cel mai mic câștigă'], cretaY: 290 } },
  { c: 'B', q: { text: 'Ana aleargă 50 m în 10 secunde, iar Mihai în 9 secunde. Cine a fost mai rapid?', rostit: 'Ana aleargă cincizeci de metri în zece secunde, iar Mihai în nouă secunde. Cine a fost mai rapid?', var: ['Mihai', 'Ana', 'au fost la fel'], corect: 'Mihai', bine: 'Corect! Mihai a avut nevoie de mai puțin timp pentru aceeași distanță.', rau: 'Pe aceeași distanță, cine are timpul mai mic a alergat mai repede. Nouă secunde e mai puțin decât zece.' }, s: { creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată capcanele alergării de viteză. Pe unele le facem fără să ne dăm seama.', s: { obiecte: GRESELI } },
  { c: 'B', poza: 'arata', t: 'Pumnii strânși și umerii ridicați încordează tot corpul, iar pasul devine mai lent. Mâinile stau ușor închise, umerii jos. Iar cine se uită în spate pierde din viteză și poate ieși de pe culoar.', s: { obiecte: cu(GRESELI, ['x4', 'x5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg se ridică drept chiar la primul pas. Ce îi spui?', var: ['să se ridice treptat', 'să rămână aplecat toată cursa', 'e bine așa'], corect: 'să se ridice treptat', bine: 'Bravo! Trunchiul se ridică încet, în timpul accelerării.', rau: 'Dacă se ridică brusc, frânează. Iar aplecat toată cursa nu poate alerga liber. Se ridică treptat.' }, s: { obiecte: cu(GRESELI, 'x2', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe ce calcă cel care face greșeala a treia?', var: ['pe călcâie', 'pe pingea', 'pe vârfuri, sărind'], corect: 'pe călcâie', bine: 'Corect! Călcâiele frânează la fiecare pas. La viteză calcăm pe pingea.', rau: 'Greșeala a treia este alergarea pe călcâie. Ea frânează pasul. Corect alergăm pe pingea.' }, s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și o capcană de siguranță: dacă simți o durere în picior, te oprești imediat și îi spui profesorului. Nu terminăm cursa cu durere.', s: { obiecte: [ob('stop', '✋', 'mă opresc și spun', 312, 150, 100)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Viteza ne ajută și în joc. La ștafetă, primești ștafeta și accelerezi imediat. La Ratele și vânătorii, pornirea rapidă te scapă de minge.', s: { obiecte: [ob('j1', '🏃‍♀️', 'ștafeta', 200, 140, 90), ob('j2', '🦆', 'Ratele și vânătorii', 430, 140, 90)] } },
  { c: 'B', poza: 'arata', t: 'Ridică-te și încearcă, pe loc, fără să alergi. Pune un picior în față, îndoaie genunchii și apleacă trunchiul, ca la Gata. Apoi mișcă brațele ca la pasul lansat, câteva secunde, cu umerii relaxați.', s: { obiecte: [ob('a1', '🧍', 'poziția de Gata', 200, 140, 90), ob('a2', '💪', 'brațele, pe loc', 430, 140, 90)] } },
  { c: 'C', poza: 'bucuros', t: 'Am reușit! Și dacă aș vrea să alerg pe stradă, să mă antrenez?' },
  { c: 'B', poza: 'arata', t: 'Nu pe stradă. Alergările de viteză le facem pe terenul de sport, cu profesorul, sau în parc, cu un adult, pe un loc liber și sigur.' },
  { c: 'B', q: { text: 'La ștafetă primești ștafeta de la coleg. Ce faci?', var: ['accelerez imediat', 'mă opresc s-o privesc', 'merg încet'], corect: 'accelerez imediat', bine: 'Bravo! Accelerezi ca după start, cu pași tot mai lungi.', rau: 'Fiecare clipă contează. Primești ștafeta și accelerezi imediat.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum alergăm de viteză.', s: { obiecte: [], card: { titlu: '⭐ Alergarea de viteză', randuri: ['Pasul alergător: sprijin și zbor.', 'Pe locuri: piciorul puternic în față, lângă linie.', 'Gata: genunchii îndoiți, greutatea în față.', 'Accelerarea: pași tot mai lungi, trunchiul se ridică.', 'Pasul lansat: pe pingea, genunchiul sus, brațele energic.', 'Sosirea: trec linia în viteză, apoi încetinesc.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Startul din picioare: Pe locuri, Gata, semnalul. Apoi accelerarea, cu trunchiul care se ridică treptat, pasul lansat pe pingea și sosirea în viteză.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Clipa în care ambele picioare sunt în aer se numește...', null, 'faza de zbor', ['faza de sprijin', 'faza de start'], 'La alergare, după împingere, corpul zboară o clipă.'),
    b('Ce comandă urmează după „Pe locuri”?', null, '„Gata”', ['„Stop”', '„Repaus”'], 'Comenzile startului din picioare sunt: Pe locuri, Gata, apoi semnalul.'),
    b('La pasul lansat, calci pe...', null, 'pingea', ['călcâi', 'toată talpa, apăsat']),
    // mediu
    e('Ce picior pornește primul înainte, la semnal?', null, 'piciorul din spate', ['piciorul din față', 'amândouă odată'], 'Piciorul din față împinge, iar cel din spate face primul pas.'),
    e('Pornești încet și crești viteza până la maximum. Ce exercițiu e?', null, 'alergarea accelerată', ['alergarea lansată', 'pasul săltat'], 'La alergarea accelerată viteza crește treptat, de la încet la maximum.'),
    e('Iei viteză câțiva metri, apoi alergi la maximum. Ce exercițiu e?', null, 'alergarea lansată', ['alergarea accelerată', 'jocul de gleznă'], 'La alergarea lansată pornești deja în viteză în porțiunea marcată.'),
    e('Brațul stâng merge înainte odată cu piciorul...', null, 'drept', ['stâng', 'niciunul'], 'Brațele lucrează opus picioarelor.'),
    // de gândire
    e('⏱️ Doi copii aleargă 50 m: unul în 11 s, altul în 9 s. Cine a fost mai rapid?', 'Doi copii aleargă cincizeci de metri: unul în unsprezece secunde, altul în nouă secunde. Cine a fost mai rapid?', 'cel cu 9 s', ['cel cu 11 s', 'au fost la fel'], 'Pe aceeași distanță, timpul mai mic înseamnă viteză mai mare.'),
    e('Un coleg strânge tare pumnii și ridică umerii. Ce îi spui?', null, 'să se relaxeze', ['să strângă mai tare', 'să țină brațele jos'], 'Încordarea face pasul mai lent. Mâinile stau ușor închise, umerii jos.'),
    e('Simți o durere în picior în timpul cursei. Ce faci?', null, 'mă opresc și spun profesorului', ['termin cursa', 'alerg mai repede'], 'Nu continuăm cu durere. Ne oprim și anunțăm profesorul.'),
  ];
}
