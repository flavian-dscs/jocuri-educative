// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția despre alergarea de viteză. Ce știm deja
// (fazele cursei, brațele, încălzirea); pasul alergător: sprijinul (aterizare pe pingea, împingere) și zborul, lungimea
// și frecvența pașilor; școala alergării: exercițiile cunoscute și cele noi (alergarea accelerată, alergarea lansată);
// startul din picioare pe comenzi („Pe locuri”, „Gata”, semnalul), poziția picioarelor, trunchiului, brațelor și
// privirii, startul greșit; pasul alergător de accelerare; pasul alergător lansat de viteză; sosirea, culoarul,
// cronometrul, oprirea treptată; siguranța. Capcane; aplicăm: proba de viteză și ștafeta; fișa. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-alergarea-de-viteza-integral', baza: 'cl4-sport-alergarea-de-viteza', titlu: 'Alergarea de viteză: startul din picioare, pasul de accelerare, pasul lansat', icon: '🏁', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-alergarea-de-viteza'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Pasul alergător', 'Școala alergării', 'Startul din picioare', 'Accelerarea', 'Pasul lansat și sosirea', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const FAZE = [['f1', 'startul'], ['f2', 'accelerarea'], ['f3', 'pasul lansat'], ['f4', 'sosirea']].map(([k, w], i) => et(k, w, 85 + i * 152, 70, '#bfdbfe', 21));
const PORNIM = [...FAZE, ob('om', '🏃', null, 312, 210, 110)];
const STIUTE = [
  ...FAZE,
  et('t1', 'brațele: îndoite, opuse picioarelor', 312, 200, '#bbf7d0', 21),
  et('t2', 'încălzirea: înainte de orice alergare', 312, 270, '#fef9c3', 21),
];
const PAS = [
  et('m1', 'mersul: mereu un picior pe sol', 312, 60, '#e5e7eb', 22),
  et('m2', 'alergarea: sprijin + zbor', 312, 120, '#fde68a', 22),
  ob('m3', '🦶', 'sprijinul: împing', 200, 240, 80), ob('m4', '🕊️', 'zborul: ambele sus', 430, 240, 80),
];
const SPRIJIN = coloanaCuv([['j1', '1. talpa aterizează pe pingea'], ['j2', '2. genunchiul cedează puțin, ca un arc'], ['j3', '3. piciorul împinge și se întinde']], 90, { m: 22, bg: '#bbf7d0' }, 72);
const VITEZA = [
  ob('v1', '📏', 'lungimea pașilor', 200, 120, 80), ob('v2', '🔁', 'frecvența: cât de des', 430, 120, 80),
  et('v3', 'pași lungi + pași repezi = viteză', 312, 280, '#fde68a', 22),
];
const SCOALA = coloanaCuv([
  ['s1', 'jocul de gleznă: împingerea pe pingea'],
  ['s2', 'genunchii sus: avântul piciorului'],
  ['s3', 'pendularea gambei: revenirea piciorului'],
  ['s4', 'pasul săltat: desprinderea'],
], 80, { m: 20, bg: '#bfdbfe' }, 64);
const NOI = [
  et('n1', 'alergarea accelerată', 170, 70, '#fde68a', 22), et('n2', 'pornesc încet, ajung la maximum', 170, 130, '#ffffff', 17),
  et('n3', 'alergarea lansată', 454, 70, '#bfdbfe', 22), et('n4', 'iau viteză, apoi alerg la maximum', 454, 130, '#ffffff', 17),
  ob('n5', '📈', 'viteza crește', 170, 250, 80), ob('n6', '⚡', 'viteza cea mai mare', 454, 250, 80),
];
const START = coloanaCuv([
  ['p1', 'Pe locuri: piciorul puternic în față'],
  ['p2', 'celălalt în spate, la o talpă'],
  ['p3', 'Gata: genunchii îndoiți, trunchiul aplecat'],
  ['p4', 'greutatea pe piciorul din față'],
  ['p5', 'semnalul: împing și pornesc'],
], 60, { m: 20, bg: '#bbf7d0' }, 62);
const ACC = coloanaCuv([['a1', 'primii pași: scurți și foarte repezi'], ['a2', 'apoi tot mai lungi'], ['a3', 'trunchiul se ridică treptat'], ['a4', 'brațele: ample și energice']], 80, { m: 22, bg: '#fde68a' }, 68);
const LANSAT = coloanaCuv([
  ['l1', 'pe pingea, aproape sub corp'],
  ['l2', 'genunchiul urcă sus'],
  ['l3', 'piciorul din spate se întinde'],
  ['l4', 'brațele îndoite, înainte-înapoi'],
  ['l5', 'umerii relaxați, privirea înainte'],
], 60, { m: 21, bg: '#bfdbfe' }, 62);
const SOSIRE = [
  et('o1', 'trec linia în viteză', 312, 60, '#bbf7d0', 22),
  et('o2', 'pieptul aplecat înainte', 312, 120, '#bbf7d0', 22),
  et('o3', 'apoi încetinesc treptat', 312, 180, '#bbf7d0', 22),
  ob('o4', '⏱️', 'cronometrul', 200, 280, 70), ob('o5', '🛤️', 'fiecare pe culoarul lui', 430, 280, 70),
];
const SIGUR = [
  ob('g1', '🔥', 'încălzirea întâi', 110, 120, 76), ob('g2', '👟', 'șiretul legat', 312, 120, 76), ob('g3', '🧱', 'loc de oprire', 514, 120, 76),
  et('g4', 'teren uscat, pauze cu mers', 312, 290, '#bbf7d0', 21),
];
const GRESELI = coloanaCuv([
  ['x1', '❌ pornesc înainte de semnal'],
  ['x2', '❌ mă ridic drept imediat după start'],
  ['x3', '❌ alerg pe călcâie'],
  ['x4', '❌ umerii încordați, pumnii strânși'],
  ['x5', '❌ mă uit în spate, după colegi'],
  ['x6', '❌ încetinesc sau sar la linie'],
], 45, { m: 20, bg: '#fee2e2' }, 54);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, iepurașul cel iute. Azi facem toată lecția despre alergarea de viteză: cum arată pasul alergător, cum pornim din picioare, cum accelerăm, cum alergăm cu viteza cea mai mare și cum trecem linia de sosire.', s: { obiecte: PORNIM } },
  { c: 'C', poza: 'gandeste', t: 'Alergarea de viteză e o probă de atletism?' },
  { c: 'B', poza: 'arata', t: 'Da. Atletismul are probe de alergare, de sărituri și de aruncări. Alergarea de viteză, numită și sprint, se face pe distanțe scurte, cu toată puterea.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? O cursă de viteză are patru faze: startul, accelerarea, alergarea cu viteza cea mai mare și sosirea. Brațele sunt îndoite și lucrează opus picioarelor. Și înainte de orice alergare ne încălzim.', s: { obiecte: STIUTE } },
  { c: 'B', q: { text: 'Care este prima fază a unei curse de viteză?', var: ['startul', 'sosirea', 'accelerarea'], corect: 'startul', bine: 'Corect! Cursa începe cu startul, apoi urmează accelerarea.', rau: 'Ordinea este: startul, accelerarea, viteza cea mai mare și sosirea.' }, s: { obiecte: STIUTE } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra învățăm tehnica fiecărei faze: startul din picioare pe comenzi, pasul alergător de accelerare și pasul alergător lansat de viteză.' },

  // Pasul alergător
  { cap: 2, c: 'B', poza: 'arata', t: 'Prin ce se deosebește alergarea de mers? La mers, un picior atinge mereu solul. La alergare există o clipă în care ambele picioare sunt în aer. Aceasta este faza de zbor.', s: { obiecte: PAS } },
  { c: 'B', poza: 'arata', t: 'Pasul alergător are două momente: sprijinul și zborul. La sprijin, talpa aterizează pe pingea, genunchiul cedează puțin, ca un arc, apoi piciorul împinge și se întinde.', s: { obiecte: SPRIJIN } },
  { c: 'B', q: { text: 'Prin ce se deosebește alergarea de mers?', var: ['are o fază de zbor', 'se face pe călcâie', 'brațele nu se mișcă'], corect: 'are o fază de zbor', bine: 'Corect! La alergare, o clipă, ambele picioare sunt în aer.', rau: 'La mers un picior atinge mereu solul. La alergare apare faza de zbor, când ambele picioare sunt în aer.' }, s: { obiecte: PAS } },
  { c: 'C', poza: 'gandeste', t: 'Și cum alerg mai repede: cu pași mai lungi sau cu pași mai deși?' },
  { c: 'B', poza: 'arata', t: 'Cu amândouă! Viteza depinde de lungimea pașilor și de frecvența lor, adică de cât de des pășești. Dar pașii prea lungi frânează. Pasul bun e lung din împingere, nu din întinderea piciorului departe în față.', s: { obiecte: VITEZA } },
  { c: 'B', q: { text: 'Ce înseamnă frecvența pașilor?', var: ['cât de des pășesc', 'cât de lung e pasul', 'cât de sus sar'], corect: 'cât de des pășesc', bine: 'Bravo! Frecvența arată câți pași faci într-un timp scurt.', rau: 'Frecvența arată cât de des pășești. Lungimea arată cât de departe ajunge fiecare pas.' }, s: { obiecte: VITEZA } },

  // Școala alergării
  { cap: 3, c: 'B', poza: 'arata', t: 'Școala alergării pregătește fiecare parte a pasului. Jocul de gleznă învață împingerea pe pingea. Genunchii sus pregătesc avântul piciorului. Pendularea gambei înapoi aduce repede piciorul înainte. Pasul săltat învață desprinderea.', s: { obiecte: SCOALA } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra adăugăm două exerciții noi. La alergarea accelerată pornești încet și crești viteza treptat, până la maximum.', s: { obiecte: cu(NOI, ['n1', 'n2', 'n5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La alergarea lansată iei viteză pe câțiva metri, apoi alergi la maximum pe o porțiune marcată, de exemplu între două jaloane. Așa exersăm pasul lansat de viteză.', s: { obiecte: cu(NOI, ['n3', 'n4', 'n6'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Exercițiile le facem după încălzire, pe distanțe scurte, cu pauză cu mers între ele. Le facem întâi corect, apoi tot mai repede.' },
  { c: 'B', q: { text: 'La genunchii sus, ce pregătim?', var: ['avântul piciorului', 'aterizarea pe călcâie', 'respirația'], corect: 'avântul piciorului', bine: 'Corect! Genunchiul urcă înainte și sus, ca la pasul de viteză.', rau: 'Genunchii sus pregătesc avântul piciorului: genunchiul urcă înainte și sus.' }, s: { obiecte: cu(SCOALA, 's2', { lumina: true }) } },
  { c: 'B', q: { text: 'Iei viteză câțiva metri, apoi alergi la maximum între jaloane. Ce exercițiu e?', var: ['alergarea lansată', 'alergarea accelerată', 'jocul de gleznă'], corect: 'alergarea lansată', bine: 'Bravo! Intri lansat, adică deja în viteză, în porțiunea marcată.', rau: 'La alergarea accelerată pornești încet. La cea lansată intri deja în viteză în porțiunea marcată.' }, s: { obiecte: NOI } },

  // Startul din picioare
  { cap: 4, c: 'B', poza: 'arata', t: 'La viteză, startul din picioare se dă pe comenzi. La comanda Pe locuri, vii la linie. Piciorul mai puternic stă în față, chiar în spatele liniei, fără s-o atingă. Celălalt stă în spate, la o talpă sau o talpă și jumătate.', s: { obiecte: cu(START, ['p1', 'p2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce piciorul mai puternic în față?' },
  { c: 'B', poza: 'arata', t: 'Pentru că el împinge primul și cel mai mult. Ca să-l afli, gândește-te cu ce picior urci primul o treaptă înaltă sau cu ce picior sari peste o baltă.' },
  { c: 'B', poza: 'arata', t: 'La comanda Gata, îndoi genunchii, apleci trunchiul înainte și treci greutatea pe piciorul din față. Brațul opus piciorului din față stă înainte, celălalt înapoi. Rămâi nemișcat și privești pista, la câțiva metri în față.', s: { obiecte: cu(START, ['p3', 'p4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Urmează semnalul: fluierul, o bătaie din palme sau cuvântul Start. Împingi puternic din ambele picioare, piciorul din spate pornește primul înainte, iar brațele lucrează energic.', s: { obiecte: cu(START, 'p5', { lumina: true }) } },
  { c: 'B', q: { text: 'La comanda „Gata”, unde trece greutatea corpului?', var: ['pe piciorul din față', 'pe piciorul din spate', 'pe călcâie'], corect: 'pe piciorul din față', bine: 'Bravo! Greutatea pe piciorul din față te ajută să pornești înainte, fără întârziere.', rau: 'La „Gata” apleci trunchiul și treci greutatea pe piciorul din față. Așa pornești mai iute.' }, s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Cine pornește înainte de semnal face un start greșit. Toți revin la linie, iar startul se reia. Ascultăm semnalul, nu încercăm să-l ghicim.', s: { obiecte: [ob('sg', '🚫', 'start greșit: se reia', 312, 150, 100)] } },
  { c: 'B', q: { text: 'Care e ordinea corectă a startului?', var: ['Pe locuri, Gata, semnalul', 'Gata, Pe locuri, semnalul', 'semnalul, Pe locuri, Gata'], corect: 'Pe locuri, Gata, semnalul', bine: 'Corect! Întâi vii la linie, apoi te pregătești, apoi pornești la semnal.', rau: 'Întâi Pe locuri, când vii la linie. Apoi Gata, când te apleci. Abia apoi semnalul.' }, s: { obiecte: START } },

  // Accelerarea
  { cap: 5, c: 'B', poza: 'arata', t: 'După start vine pasul alergător de accelerare. Primii pași sunt scurți și foarte repezi. Apoi devin tot mai lungi, iar trunchiul se ridică treptat. Brațele lucrează amplu și energic.', s: { obiecte: ACC } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu mă ridic drept imediat după start?' },
  { c: 'B', poza: 'arata', t: 'Trunchiul aplecat te ajută să împingi înainte. Dacă te ridici brusc, frânezi. Te ridici încet, în timp ce prinzi viteză. Accelerarea ține pe primii metri ai cursei, până ajungi la viteza cea mai mare.', s: { obiecte: cu(ACC, 'a3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce se întâmplă cu trunchiul în timpul accelerării?', var: ['se ridică treptat', 'rămâne foarte aplecat', 'se lasă pe spate'], corect: 'se ridică treptat', bine: 'Bravo! Pe măsură ce viteza crește, trunchiul se ridică încet.', rau: 'La start trunchiul e aplecat, apoi se ridică treptat, pe măsură ce prinzi viteză. Nu dintr-odată.' }, s: { obiecte: ACC } },
  { c: 'B', q: { text: 'Cum sunt pașii la începutul accelerării?', var: ['scurți și foarte repezi', 'cât mai lungi', 'lenți și apăsați'], corect: 'scurți și foarte repezi', bine: 'Corect! Pașii scurți și repezi te scot rapid de pe loc, apoi se lungesc.', rau: 'La început pașii sunt scurți și foarte repezi. Se lungesc treptat, pe măsură ce crește viteza.' }, s: { obiecte: cu(ACC, 'a1', { lumina: true }) } },

  // Pasul lansat și sosirea
  { cap: 6, c: 'B', poza: 'arata', t: 'Când ajungi la viteza cea mai mare, alergi cu pasul lansat de viteză. Talpa calcă pe pingea, aproape sub corp. Genunchiul urcă sus, iar piciorul din spate se întinde complet când împinge. Trunchiul e aproape drept, ușor aplecat.', s: { obiecte: cu(LANSAT, ['l1', 'l2', 'l3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Brațele sunt îndoite din cot, cam în unghi drept, și se mișcă energic înainte și înapoi, pe lângă corp, opus picioarelor. Mâinile stau ușor închise, umerii și fața relaxate, iar privirea merge spre sosire.', s: { obiecte: cu(LANSAT, ['l4', 'l5'], { lumina: true }) } },
  { c: 'B', q: { text: 'La pasul lansat de viteză, pe ce parte a tălpii calci?', var: ['pe pingea', 'pe călcâi', 'pe marginea tălpii'], corect: 'pe pingea', bine: 'Corect! Pe pingea pasul e elastic și rapid.', rau: 'Călcâiul frânează. La viteză calcăm pe pingea, partea din față a tălpii.' }, s: { obiecte: LANSAT } },
  { c: 'B', poza: 'arata', t: 'La sosire nu încetinești. Treci linia în viteză și apleci pieptul înainte. Încetinești abia după linie, treptat, în câțiva pași. De la start până după sosire, fiecare rămâne pe culoarul lui.', s: { obiecte: SOSIRE } },
  { c: 'B', poza: 'arata', t: 'La școală alergăm adesea o distanță scurtă, de exemplu cincizeci de metri. Profesorul pornește cronometrul la semnal și îl oprește când pieptul tău trece linia. Cu cât timpul e mai mic, cu atât ai alergat mai repede.', s: { obiecte: [ob('c1', '⏱️', 'cronometrul', 200, 140, 90), ob('c2', '🏁', 'sosirea', 430, 140, 90)], creta: ['exemplu: 50 m, timpul cel mai mic câștigă'], cretaY: 290 } },
  { c: 'B', q: { text: 'Ana aleargă 50 m în 10 secunde, iar Mihai în 9 secunde. Cine a fost mai rapid?', rostit: 'Ana aleargă cincizeci de metri în zece secunde, iar Mihai în nouă secunde. Cine a fost mai rapid?', var: ['Mihai', 'Ana', 'au fost la fel'], corect: 'Mihai', bine: 'Corect! Mihai a avut nevoie de mai puțin timp pentru aceeași distanță.', rau: 'Pe aceeași distanță, cine are timpul mai mic a alergat mai repede. Nouă secunde e mai puțin decât zece.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'Siguranța la viteză: ne încălzim întâi, alergăm cu șiretul legat, pe teren uscat, și facem pauze cu mers între alergări. După sosire avem loc liber de oprire, departe de pereți. Dacă ceva doare, ne oprim și spunem profesorului.', s: { obiecte: SIGUR } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Iată capcanele alergării de viteză. Pe unele le facem fără să ne dăm seama.', s: { obiecte: GRESELI } },
  { c: 'B', poza: 'arata', t: 'Pumnii strânși și umerii ridicați încordează corpul, iar pasul devine mai lent. Cine se uită în spate pierde din viteză și poate ieși de pe culoar. Iar cine sare la linie pierde timp: pieptul aplecat ajunge mai repede.', s: { obiecte: cu(GRESELI, ['x4', 'x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg se ridică drept chiar la primul pas. Ce îi spui?', var: ['să se ridice treptat', 'să rămână aplecat toată cursa', 'e bine așa'], corect: 'să se ridice treptat', bine: 'Bravo! Trunchiul se ridică încet, în timpul accelerării.', rau: 'Dacă se ridică brusc, frânează. Iar aplecat toată cursa nu poate alerga liber. Se ridică treptat.' }, s: { obiecte: cu(GRESELI, 'x2', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg calcă apăsat pe călcâie la sprint. Ce îi spui?', var: ['să calce pe pingea', 'să facă pași mai lungi', 'să alerge pe vârfuri, sărind'], corect: 'să calce pe pingea', bine: 'Corect! Călcâiele frânează la fiecare pas. Pe pingea pasul e elastic.', rau: 'Alergarea pe călcâie frânează. Corect alergăm pe pingea, cu talpa aproape sub corp.' }, s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Viteza ne ajută și în joc. La ștafetă primești ștafeta și accelerezi imediat. La Ratele și vânătorii, pornirea rapidă te scapă de minge.', s: { obiecte: [ob('j1', '🏃‍♀️', 'ștafeta', 200, 140, 90), ob('j2', '🦆', 'Ratele și vânătorii', 430, 140, 90)] } },
  { c: 'B', poza: 'arata', t: 'Ridică-te și încearcă, pe loc, fără să alergi. Pune piciorul puternic în față, îndoaie genunchii și apleacă trunchiul, ca la Gata. Apoi mișcă brațele ca la pasul lansat, câteva secunde, cu umerii relaxați.', s: { obiecte: [ob('a1', '🧍', 'poziția de Gata', 200, 140, 90), ob('a2', '💪', 'brațele, pe loc', 430, 140, 90)] } },
  { c: 'C', poza: 'bucuros', t: 'Am reușit! Pot să mă antrenez și pe stradă?' },
  { c: 'B', poza: 'arata', t: 'Nu pe stradă. Alergările de viteză le facem pe terenul de sport, cu profesorul, sau în parc, cu un adult, pe un loc liber și sigur.' },
  { c: 'B', q: { text: 'La ștafetă primești ștafeta de la coleg. Ce faci?', var: ['accelerez imediat', 'mă opresc s-o privesc', 'merg încet'], corect: 'accelerez imediat', bine: 'Bravo! Accelerezi ca după start, cu pași tot mai lungi.', rau: 'Fiecare clipă contează. Primești ștafeta și accelerezi imediat.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Pasul alergător: sprijin și zbor; pe pingea.', 'Viteza: pași lungi din împingere și deși.', 'Pe locuri: piciorul puternic în față, lângă linie.', 'Gata: genunchii îndoiți, greutatea în față.', 'Semnalul: împing, piciorul din spate pornește.', 'Accelerarea: pași tot mai lungi, trunchiul se ridică.', 'Pasul lansat: genunchiul sus, brațele energic.', 'Sosirea: în viteză, pieptul înainte.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['faza de zbor: ambele picioare în aer', 'frecvența pașilor: cât de des pășim', 'start greșit: plecare înainte de semnal', 'pasul de accelerare: viteza crește', 'pasul lansat: viteza cea mai mare', 'sprint: alergare de viteză'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Pasul alergător are sprijin (piciorul împinge în sol) și zbor (ambele picioare în aer). La mers nu există zbor.',
    'Viteza depinde de lungimea și de frecvența pașilor. Pasul e lung din împingere, nu din întinderea piciorului în față.',
    'Școala alergării: jocul de gleznă, genunchii sus, pendularea gambei, pasul săltat, alergarea accelerată și alergarea lansată.',
    'Startul din picioare: „Pe locuri” (piciorul puternic în față, lângă linie), „Gata” (genunchii îndoiți, greutatea în față), semnalul.',
    'Plecarea înainte de semnal este start greșit: startul se reia.',
    'Accelerarea: primii pași scurți și repezi, apoi tot mai lungi; trunchiul se ridică treptat.',
    'Pasul lansat: pe pingea, genunchiul sus, piciorul din spate întins, brațele îndoite înainte-înapoi, umerii relaxați.',
    'Sosirea: trecem linia în viteză, cu pieptul înainte, apoi încetinim treptat. Fiecare rămâne pe culoarul lui.',
  ],
  cuvinte: [
    { cuvant: 'faza de zbor', sens: 'clipa în care ambele picioare sunt în aer' },
    { cuvant: 'frecvența pașilor', sens: 'cât de des pășim' },
    { cuvant: 'start greșit', sens: 'plecare înainte de semnal; startul se reia' },
    { cuvant: 'pas de accelerare', sens: 'pasul cu care viteza crește după start' },
    { cuvant: 'pas lansat', sens: 'pasul cu care alergăm la viteza cea mai mare' },
    { cuvant: 'sprint', sens: 'alergare de viteză, pe distanță scurtă' },
  ],
  intrebari: [
    { q: 'Care sunt comenzile startului din picioare?', r: '„Pe locuri”, „Gata”, apoi semnalul (fluier, bătaie din palme sau „Start”).' },
    { q: 'Cum se mișcă trunchiul în timpul accelerării?', r: 'Pornește aplecat și se ridică treptat, pe măsură ce crește viteza.' },
    { q: 'Cum treci linia de sosire?', r: 'În viteză, cu pieptul aplecat înainte; încetinesc abia după linie, treptat.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Startul din picioare: Pe locuri, Gata, semnalul. Apoi accelerarea, cu trunchiul care se ridică treptat, pasul lansat pe pingea și sosirea în viteză.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Alergarea de viteză se mai numește...', null, 'sprint', ['cros', 'maraton'], 'Sprintul este alergarea de viteză, pe distanță scurtă.'),
    e('Clipa în care ambele picioare sunt în aer se numește...', null, 'faza de zbor', ['faza de sprijin', 'faza de start'], 'La alergare, după împingere, corpul zboară o clipă.'),
    e('Ce comandă urmează după „Pe locuri”?', null, '„Gata”', ['„Stop”', '„Repaus”'], 'Comenzile startului din picioare sunt: Pe locuri, Gata, apoi semnalul.'),
    e('La pasul lansat, calci pe...', null, 'pingea', ['călcâi', 'marginea tălpii'], 'Pe pingea pasul e elastic și rapid.'),
    // mediu
    e('La „Pe locuri”, piciorul mai puternic stă...', null, 'în față, lângă linie', ['în spate', 'pe linie'], 'Piciorul puternic stă în față, chiar în spatele liniei, fără s-o atingă.'),
    e('Ce picior pornește primul înainte, la semnal?', null, 'piciorul din spate', ['piciorul din față', 'amândouă odată'], 'Piciorul din față împinge, iar cel din spate face primul pas.'),
    e('Pornești încet și crești viteza până la maximum. Ce exercițiu e?', null, 'alergarea accelerată', ['alergarea lansată', 'pasul săltat'], 'La alergarea accelerată viteza crește treptat.'),
    e('Exercițiul care învață împingerea pe pingea este...', null, 'jocul de gleznă', ['genunchii sus', 'pendularea gambei'], 'La jocul de gleznă, glezna lucrează ca un arc.'),
    e('La accelerare, pașii devin...', null, 'tot mai lungi', ['tot mai scurți', 'la fel de mici'], 'Primii pași sunt scurți și repezi, apoi se lungesc.'),
    // de gândire
    e('Un coleg pornește la „Gata”, înainte de fluier. Ce se întâmplă?', null, 'startul se reia', ['a câștigat', 'continuă singur'], 'Plecarea înainte de semnal e start greșit.'),
    e('⏱️ Doi copii aleargă 50 m: unul în 11 s, altul în 9 s. Cine a fost mai rapid?', 'Doi copii aleargă cincizeci de metri: unul în unsprezece secunde, altul în nouă secunde. Cine a fost mai rapid?', 'cel cu 9 s', ['cel cu 11 s', 'au fost la fel'], 'Pe aceeași distanță, timpul mai mic înseamnă viteză mai mare.'),
    e('Un coleg își întinde piciorul foarte departe în față, ca să facă pași lungi. Ce se întâmplă?', null, 'frânează', ['aleargă mai repede', 'nu contează'], 'Piciorul pus departe în față frânează. Pasul e lung din împingere.'),
    e('De ce aplecăm pieptul înainte la sosire?', null, 'atinge mai repede linia', ['ca să ne oprim', 'ca să vedem colegii'], 'Pieptul aplecat trece primul linia, fără să încetinim.'),
    e('Simți o durere în picior în timpul cursei. Ce faci?', null, 'mă opresc și spun profesorului', ['termin cursa', 'alerg mai repede'], 'Nu continuăm cu durere. Ne oprim și anunțăm profesorul.'),
  ];
}
