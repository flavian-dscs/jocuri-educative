// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția despre alergarea de rezistență. Ce știm
// deja (ritmul egal, proba vorbirii, junghiul); rezistența ca calitate motrică și la ce ne folosește; viteză, semifond și
// fond; startul din picioare la semifond („Pe locuri” și semnalul, poziția înaltă, pornirea liniștită); pasul alergător
// de semifond (pași mai scurți, rularea tălpii, genunchiul mai jos, trunchiul aproape drept, brațele relaxate) comparat
// cu pasul de viteză; împărțirea efortului, alternarea cu mersul, alergarea în grup pe pistă (sensul, depășirea prin
// exterior); respirația ritmică; pulsul la efort și la revenire; apa, echipamentul, junghiul, semnele de oprire,
// revenirea. Capcane; aplicăm: crosul, jurnalul de alergare, măsurarea pulsului; fișa. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-alergarea-de-rezistenta-integral', baza: 'cl4-sport-alergarea-de-rezistenta', titlu: 'Alergarea de rezistență: pasul alergător de semifond', icon: '🫁', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-alergarea-de-rezistenta'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Rezistența și semifondul', 'Startul de semifond', 'Pasul de semifond', 'Ritmul și alergarea în grup', 'Respirația, pulsul și siguranța', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const START0 = [ob('i', '🐇', null, 200, 150, 110), ob('j', '🫁', null, 430, 150, 110)];
const STIUTE = coloanaCuv([['t1', 'ritm egal, pași mai scurți'], ['t2', 'proba vorbirii: pot spune o propoziție'], ['t3', 'junghiul: încetinesc, respir adânc'], ['t4', 'după efort: merg, apoi mă întind ușor']], 80, { m: 21, bg: '#bbf7d0' }, 66);
const CALITATI = [
  et('d1', 'Rezistența: efort mult timp, fără oboseală mare', 312, 50, '#ffffff', 20),
  ob('d2', '❤️', 'inima mai puternică', 200, 170, 80), ob('d3', '🫁', 'plămâni care lucrează bine', 430, 170, 80),
];
const PROBE = [
  ob('v', '⚡', 'viteză: scurt', 110, 120, 80), ob('s', '🫁', 'semifond: mijlociu', 312, 120, 80), ob('f', '🛣️', 'fond: lung', 514, 120, 80),
  et('r', 'semifondul: mai lung decât sprintul', 312, 290, '#bbf7d0', 22),
];
const START = coloanaCuv([['p1', 'Pe locuri: piciorul puternic în față'], ['p2', 'trunchiul puțin aplecat, poziție înaltă'], ['p3', 'semnalul: pornesc liniștit']], 90, { m: 21, bg: '#bbf7d0' }, 72);
const PAS = coloanaCuv([
  ['a1', 'pași mai scurți, în ritm egal'],
  ['a2', 'talpa calcă moale și se rulează'],
  ['a3', 'genunchiul urcă mai puțin'],
  ['a4', 'trunchiul aproape drept'],
  ['a5', 'brațele relaxate, mișcare mică'],
], 60, { m: 21, bg: '#bfdbfe' }, 62);
const COMPARA = [
  et('c1', 'viteză', 170, 60, '#fde68a', 24), et('c2', 'semifond', 454, 60, '#bfdbfe', 24),
  et('c3', 'pe pingea', 170, 130, '#ffffff', 19), et('c4', 'pingea, apoi toată talpa', 454, 130, '#ffffff', 19),
  et('c5', 'genunchiul sus', 170, 190, '#ffffff', 19), et('c6', 'genunchiul mai jos', 454, 190, '#ffffff', 19),
  et('c7', 'brațe ample', 170, 250, '#ffffff', 19), et('c8', 'brațe relaxate', 454, 250, '#ffffff', 19),
];
const RITM = [
  ob('r1', '🐢', 'pornesc liniștit', 110, 110, 76), ob('r2', '⚖️', 'ritm egal', 312, 110, 76), ob('r3', '🏁', 'la final, mai repede', 514, 110, 76),
  et('r4', 'proba vorbirii: pot spune o propoziție', 312, 280, '#bbf7d0', 21),
];
const PISTA = [
  ob('k1', '🔄', 'invers acelor de ceasornic', 160, 120, 80), ob('k2', '↗️', 'depășesc prin exterior', 464, 120, 80),
  et('k3', 'nu împing, nu tai calea', 312, 290, '#fecdd3', 22),
];
const PULS = [ob('h', '❤️', 'pulsul', 200, 140, 100), ob('d', '✌️', 'două degete, la încheietură', 430, 140, 90)];
const SIGUR = [
  ob('g1', '💧', 'apă, înghițituri mici', 110, 110, 76), ob('g2', '🧥', 'haine după vreme', 312, 110, 76), ob('g3', '🍽️', 'nu imediat după masă', 514, 110, 76),
  et('g4', 'durere în piept, amețeală, greață: STOP', 312, 290, '#fecdd3', 21),
];
const GRESELI = coloanaCuv([
  ['x1', '❌ pornesc în sprint'],
  ['x2', '❌ mă iau după cel mai rapid'],
  ['x3', '❌ țin aerul în piept'],
  ['x4', '❌ umerii ridicați, brațe încordate'],
  ['x5', '❌ mă așez brusc la final'],
  ['x6', '❌ alerg mai departe cu durere'],
], 45, { m: 20, bg: '#fee2e2' }, 54);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Iepurii aleargă iute, dar azi facem toată lecția despre altceva: cum alergi mult timp fără să obosești repede. Este alergarea de rezistență.', s: { obiecte: START0 } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce aș alerga mult, dacă pot alerga repede?' },
  { c: 'B', poza: 'arata', t: 'Pentru că multe jocuri și sporturi durează mult: un meci, un cros, o plimbare lungă cu bicicleta. Rezistența te ajută să rămâi în joc până la final.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? La alergarea lungă păstrăm un ritm egal, cu pași mai scurți. Ritmul e potrivit dacă putem spune o propoziție. La junghi încetinim și respirăm adânc, iar după efort mergem.', s: { obiecte: STIUTE } },
  { c: 'B', q: { text: 'După ce îți dai seama că ritmul e potrivit?', var: ['pot spune o propoziție', 'gâfâi foarte tare', 'nu mai pot vorbi'], corect: 'pot spune o propoziție', bine: 'Corect! Aceasta este proba vorbirii.', rau: 'Dacă nu mai poți vorbi, alergi prea repede. Ritmul e bun când poți spune o propoziție scurtă.' }, s: { obiecte: cu(STIUTE, 't2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra învățăm pasul alergător de semifond și startul lui, alergarea în grup pe pistă și cum ne urmărim pulsul.' },
  { c: 'B', poza: 'arata', t: 'Înainte de orice alergare ne încălzim: mers, alergare ușoară, rotiri de glezne, genunchi și brațe.' },

  // Rezistența și semifondul
  { cap: 2, c: 'B', poza: 'arata', t: 'Rezistența este o calitate motrică: puterea corpului de a face un efort mult timp, fără să obosească repede. Când o antrenăm, inima devine mai puternică, iar plămânii lucrează mai bine.', s: { obiecte: CALITATI } },
  { c: 'B', poza: 'arata', t: 'În atletism, alergările pe distanțe scurte sunt de viteză, cele pe distanțe mijlocii se numesc semifond, iar cele pe distanțe lungi, fond. La școală, alergarea de rezistență se face cu pasul de semifond.', s: { obiecte: PROBE } },
  { c: 'B', q: { text: 'Cum se numește alergarea pe distanțe mijlocii?', var: ['semifond', 'sprint', 'ștafetă'], corect: 'semifond', bine: 'Corect! Semifondul e mai lung decât sprintul și mai scurt decât fondul.', rau: 'Distanțele scurte sunt de viteză, cele mijlocii de semifond, iar cele lungi de fond.' }, s: { obiecte: cu(PROBE, 's', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face antrenamentul de rezistență pentru inimă?', var: ['o face mai puternică', 'o obosește pentru totdeauna', 'nimic'], corect: 'o face mai puternică', bine: 'Bravo! Inima antrenată lucrează mai ușor la efort.', rau: 'Alergarea regulată, făcută cu măsură, face inima mai puternică.' }, s: { obiecte: CALITATI } },
  { c: 'B', poza: 'arata', t: 'Distanța la școală o alege profesorul, după vârsta și pregătirea clasei. Uneori alergăm o distanță, alteori un timp, de exemplu câteva minute fără oprire.' },

  // Startul de semifond
  { cap: 3, c: 'B', poza: 'arata', t: 'La semifond, startul e tot din picioare, dar mai simplu. Profesorul spune doar Pe locuri, apoi dă semnalul, fără comanda Gata.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Stai cu piciorul puternic în față, lângă linie, trunchiul puțin aplecat, într-o poziție mai înaltă decât la viteză. La semnal pornești liniștit și îți găsești ritmul.', s: { obiecte: cu(START, ['p2', 'p3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce comandă lipsește la startul de semifond, față de startul de viteză?', var: ['„Gata”', '„Pe locuri”', 'semnalul'], corect: '„Gata”', bine: 'Bravo! La semifond, după Pe locuri urmează direct semnalul.', rau: 'La viteză avem Pe locuri, Gata și semnalul. La semifond lipsește Gata.' }, s: { obiecte: START } },
  { c: 'B', q: { text: 'De ce pornim liniștit la semifond?', var: ['ca să ne ajungă puterea', 'ca să pierdem cursa', 'ca să ne odihnim pe drum'], corect: 'ca să ne ajungă puterea', bine: 'Corect! Cine pleacă în sprint obosește la jumătate.', rau: 'Un start în sprint consumă repede puterea. Pornim liniștit, ca să ajungem bine până la final.' } },

  // Pasul de semifond
  { cap: 4, c: 'B', poza: 'arata', t: 'Pasul alergător de semifond e făcut să economisească puterea. Pașii sunt mai scurți, în ritm egal. Talpa calcă moale, pe partea din față, și se rulează pe toată talpa.', s: { obiecte: cu(PAS, ['a1', 'a2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Genunchiul urcă mai puțin decât la viteză, iar trunchiul stă aproape drept, ușor aplecat. Capul e drept, privirea înainte.', s: { obiecte: cu(PAS, ['a3', 'a4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Brațele sunt îndoite din cot și se mișcă înainte și înapoi, mai puțin decât la sprint. Umerii stau jos, mâinile ușor închise, fără încordare.', s: { obiecte: cu(PAS, 'a5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Uite diferențele dintre cele două alergări. La viteză totul e amplu și puternic. La semifond totul e mai mic și mai relaxat, ca să ne ajungă puterea.', s: { obiecte: COMPARA } },
  { c: 'C', poza: 'gandeste', t: 'De ce rulăm talpa? Nu e mai repede pe vârfuri?' },
  { c: 'B', poza: 'arata', t: 'Pe vârfuri, mult timp, gambele obosesc repede. Rularea tălpii împarte efortul și face pasul moale. Pentru viteză scurtă alergăm pe pingea, pentru distanță mai lungă rulăm talpa.' },
  { c: 'B', q: { text: 'La semifond, după ce talpa atinge solul cu partea din față...', var: ['se rulează pe toată talpa', 'rămâne pe vârfuri', 'lovește cu călcâiul'], corect: 'se rulează pe toată talpa', bine: 'Corect! Rularea tălpii face pasul moale și economic.', rau: 'La semifond talpa calcă moale, pe partea din față, și se rulează pe toată talpa.' }, s: { obiecte: COMPARA } },
  { c: 'B', q: { text: 'Cum se mișcă brațele la semifond?', var: ['relaxat, mai puțin decât la sprint', 'cât mai amplu', 'deloc, lipite de corp'], corect: 'relaxat, mai puțin decât la sprint', bine: 'Bravo! Brațele relaxate economisesc puterea.', rau: 'Brațele lucrează și la semifond, dar mai puțin și relaxat, cu umerii jos.' }, s: { obiecte: cu(PAS, 'a5', { lumina: true }) } },

  // Ritmul și alergarea în grup
  { cap: 5, c: 'B', poza: 'arata', t: 'Secretul rezistenței e împărțirea efortului. Pornim liniștit, păstrăm un ritm egal, iar spre final, dacă mai avem putere, putem grăbi puțin.', s: { obiecte: RITM } },
  { c: 'B', poza: 'arata', t: 'Fiecare are ritmul lui. Proba vorbirii te ajută să-l găsești: dacă poți spune o propoziție scurtă în timp ce alergi, ritmul e potrivit.', s: { obiecte: cu(RITM, 'r4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu pot alerga tot timpul fără oprire?' },
  { c: 'B', poza: 'arata', t: 'La început alternezi: alergi puțin, apoi mergi, apoi alergi iar, fără să te oprești de tot. Rezistența crește puțin câte puțin, dacă alergi regulat, de mai multe ori pe săptămână.' },
  { c: 'B', poza: 'arata', t: 'La semifond alergăm în grup. Pe pistă alergăm în sens invers acelor de ceasornic. Depășim prin exterior, fără să împingem și fără să tăiem calea colegului.', s: { obiecte: PISTA } },
  { c: 'B', q: { text: 'Alergi de câteva minute și nu mai poți spune niciun cuvânt. Ce faci?', var: ['încetinesc', 'accelerez', 'mă opresc brusc și mă așez'], corect: 'încetinesc', bine: 'Corect! Încetinești până poți vorbi din nou.', rau: 'Dacă nu mai poți vorbi, alergi prea repede pentru rezistență. Încetinești, fără să te oprești brusc.' }, s: { obiecte: RITM } },
  { c: 'B', q: { text: 'Vrei să depășești un coleg pe pistă. Pe unde treci?', var: ['prin exterior', 'prin interior, împingându-l', 'prin fața lui, tăindu-i calea'], corect: 'prin exterior', bine: 'Bravo! Depășim prin exterior, fără să atingem colegul.', rau: 'Nu împingem și nu tăiem calea. Depășim prin exterior, lăsând loc colegului.' }, s: { obiecte: PISTA } },

  // Respirația, pulsul și siguranța
  { cap: 6, c: 'B', poza: 'arata', t: 'Respirația are ritmul ei, legat de pași, și e adâncă. Respiri pe nas și pe gură. Nu ții niciodată aerul în piept.' },
  { c: 'B', poza: 'arata', t: 'La efort, inima bate mai repede, ca să ducă mai mult oxigen la mușchi. Bătăile ei se simt ca pulsul, la încheietura mâinii sau pe gât.', s: { obiecte: PULS } },
  { c: 'B', poza: 'arata', t: 'Pulsul îl simți cu două degete, arătătorul și mijlociul, nu cu degetul mare. După alergare, pulsul revine încet la normal, în câteva minute. Cu cât ești mai antrenat, cu atât revine mai repede.', s: { obiecte: cu(PULS, 'd', { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce simți pulsul la încheietura mâinii?', var: ['cu două degete', 'cu degetul mare', 'cu palma întreagă'], corect: 'cu două degete', bine: 'Bravo! Arătătorul și degetul mijlociu simt bine bătăile.', rau: 'Pulsul îl simțim cu arătătorul și cu degetul mijlociu. Degetul mare ne poate încurca.' }, s: { obiecte: PULS } },
  { c: 'B', q: { text: 'Ce se întâmplă cu pulsul după alergare, când stai liniștit?', var: ['revine încet la normal', 'crește tot mai mult', 'se oprește'], corect: 'revine încet la normal', bine: 'Corect! În câteva minute de odihnă, inima se liniștește.', rau: 'La efort pulsul crește, iar după efort revine încet la normal, în câteva minute.' }, s: { obiecte: PULS } },
  { c: 'B', poza: 'arata', t: 'Siguranța: bem apă înainte și după, în înghițituri mici, ne îmbrăcăm potrivit vremii și nu alergăm imediat după masă. Durerea în piept, amețeala sau greața sunt semne de oprire: ne oprim imediat și îi spunem profesorului.', s: { obiecte: SIGUR } },
  { c: 'B', poza: 'arata', t: 'După alergare nu ne așezăm brusc. Mergem câteva minute și respirăm liniștit, până se calmează pulsul. Apoi facem câteva întinderi ușoare.', s: { obiecte: [ob('m1', '🚶', 'merg câteva minute', 200, 140, 90), ob('m2', '🧘', 'apoi întinderi ușoare', 430, 140, 90)] } },
  { c: 'B', q: { text: 'Ai terminat alergarea de semifond. Ce faci imediat după?', var: ['merg câteva minute', 'mă întind pe jos', 'beau multă apă deodată'], corect: 'merg câteva minute', bine: 'Bravo! Mersul ajută inima și respirația să se liniștească treptat.', rau: 'Imediat după efort mergem câteva minute. Apa o bem apoi, în înghițituri mici.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Iată capcanele alergării de rezistență. Pe unele le facem fără să ne dăm seama.', s: { obiecte: GRESELI } },
  { c: 'B', poza: 'arata', t: 'Cine se ia după cel mai rapid aleargă în ritmul altcuiva și obosește repede. Cine ține aerul în piept sau își încordează umerii obosește și mai tare. Iar junghiul trece de obicei dacă încetinești, respiri adânc și apeși ușor locul.', s: { obiecte: cu(GRESELI, ['x2', 'x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg aleargă după cel mai rapid din clasă și obosește repede. Ce îi spui?', var: ['să alerge în ritmul lui', 'să alerge și mai repede', 'să se oprească de tot'], corect: 'să alerge în ritmul lui', bine: 'Corect! Fiecare are ritmul lui, iar proba vorbirii îl ajută să-l găsească.', rau: 'Ritmul altcuiva te obosește. Alergi în ritmul tău, verificat cu proba vorbirii.' }, s: { obiecte: cu(GRESELI, 'x2', { lumina: true }) } },
  { c: 'B', q: { text: 'Te doare genunchiul, dar mai ai puțin până la final. Ce faci?', var: ['mă opresc și spun profesorului', 'termin oricum', 'alerg mai repede, să scap'], corect: 'mă opresc și spun profesorului', bine: 'Bravo! Nu alergăm cu durere. Sănătatea e mai importantă decât cursa.', rau: 'Cu durere nu continuăm. Ne oprim și îi spunem profesorului.' }, s: { obiecte: cu(GRESELI, 'x6', { lumina: true }) } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Poți ține un jurnal de alergare: notezi cât timp ai alergat fără oprire. De exemplu, azi trei minute, peste două săptămâni patru minute. Așa vezi cum crește rezistența.', s: { obiecte: [ob('jr', '📓', 'jurnalul', 312, 130, 90)], creta: ['exemplu: 3 min → 4 min'], cretaY: 270 } },
  { c: 'B', q: { text: 'Ieri ai alergat 4 minute fără oprire, azi 6 minute. Cu cât a crescut?', rostit: 'Ieri ai alergat patru minute fără oprire, azi șase minute. Cu cât a crescut?', var: ['două minute', 'zece minute', 'un minut'], corect: 'două minute', bine: 'Corect! Șase minus patru fac două minute. Rezistența crește.', rau: 'Scădem: șase minus patru fac două minute.' } },
  { c: 'B', poza: 'arata', t: 'Ridică-te și încearcă: pune două degete la încheietura mâinii și simte pulsul. Apoi mergi pe loc, ridicând genunchii, cam jumătate de minut. Simte din nou pulsul: bate mai repede! Stai liniștit și simte cum se calmează.', s: { obiecte: PULS, creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Bate mai repede după mers! Și acum se liniștește.' },
  { c: 'B', poza: 'bucuros', t: 'Pentru alergări mai lungi ieși cu un adult în parc sau pe terenul de sport, niciodată singur pe stradă. Și jocurile cu multă alergare, ca Ratele și vânătorii, îți cresc rezistența.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Rezistența: efort mult timp, fără oboseală mare.', 'Viteză: scurt. Semifond: mijlociu. Fond: lung.', 'Startul de semifond: Pe locuri, apoi semnalul.', 'Pași mai scurți, talpa rulată, brațele relaxate.', 'Pornesc liniștit, ritm egal, proba vorbirii.', 'Pe pistă depășesc prin exterior, fără să împing.', 'Pulsul crește la efort și revine în câteva minute.', 'Durere sau amețeală: mă opresc și spun.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['rezistență: efort mult timp', 'semifond: alergare pe distanțe mijlocii', 'fond: alergare pe distanțe lungi', 'rularea tălpii: din față, pe toată talpa', 'pulsul: bătăile inimii, simțite la încheietură', 'junghi: înțepătură în coastă la alergare'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Rezistența este puterea corpului de a face un efort mult timp, fără să obosească repede.',
    'Alergările: de viteză (distanțe scurte), de semifond (distanțe mijlocii), de fond (distanțe lungi).',
    'La semifond startul e din picioare: „Pe locuri”, apoi semnalul (fără „Gata”). Pornim liniștit.',
    'Pasul de semifond: pași mai scurți, în ritm egal; talpa calcă pe partea din față și se rulează; genunchiul mai jos; trunchiul aproape drept; brațele relaxate.',
    'Împărțim efortul: pornim liniștit, ritm egal, la final putem grăbi. Proba vorbirii arată dacă ritmul e potrivit.',
    'Pe pistă alergăm în sens invers acelor de ceasornic și depășim prin exterior, fără să împingem.',
    'Pulsul crește la efort și revine la normal în câteva minute. Îl simțim cu două degete, la încheietură sau pe gât.',
    'Durerea în piept, amețeala sau greața: ne oprim și anunțăm profesorul. După alergare mergem, apoi ne întindem ușor.',
  ],
  cuvinte: [
    { cuvant: 'rezistență', sens: 'puterea de a face un efort mult timp' },
    { cuvant: 'semifond', sens: 'alergare pe distanțe mijlocii' },
    { cuvant: 'fond', sens: 'alergare pe distanțe lungi' },
    { cuvant: 'rularea tălpii', sens: 'talpa atinge solul cu partea din față, apoi se așază toată' },
    { cuvant: 'puls', sens: 'bătăile inimii, simțite la încheietura mâinii sau pe gât' },
    { cuvant: 'junghi', sens: 'înțepătură în coastă care apare uneori la alergare' },
  ],
  intrebari: [
    { q: 'Prin ce se deosebește startul de semifond de startul de viteză?', r: 'La semifond lipsește comanda „Gata”: după „Pe locuri” urmează semnalul.' },
    { q: 'Cum îți dai seama că alergi într-un ritm potrivit?', r: 'Pot spune o propoziție scurtă în timp ce alerg (proba vorbirii).' },
    { q: 'Ce faci imediat după o alergare de rezistență?', r: 'Merg câteva minute și respir liniștit, apoi beau apă în înghițituri mici și fac întinderi ușoare.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La semifond pornim din picioare, la Pe locuri și semnal. Pașii sunt mai scurți, în ritm egal, brațele relaxate. Ritmul e bun dacă putem spune o propoziție. După efort mergem și respirăm liniștit.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Puterea corpului de a face un efort mult timp se numește...', null, 'rezistență', ['viteză', 'mobilitate'], 'Rezistența ne ajută să alergăm mult fără să obosim repede.'),
    e('Alergarea pe distanțe lungi se numește...', null, 'fond', ['sprint', 'semifond'], 'Scurt: viteză. Mijlociu: semifond. Lung: fond.'),
    e('Cum pornim la o alergare de rezistență?', null, 'liniștit', ['în sprint', 'cu ochii închiși'], 'Cine pleacă în sprint obosește la jumătate.'),
    e('Pulsul îl simți cu...', null, 'două degete', ['degetul mare', 'cotul'], 'Arătătorul și mijlociul, la încheietură sau pe gât.'),
    // mediu
    e('La startul de semifond, profesorul spune...', null, '„Pe locuri”, apoi semnalul', ['„Pe locuri”, „Gata”, „Start”', 'doar „Gata”'], 'La semifond nu există comanda Gata.'),
    e('La semifond, genunchiul urcă...', null, 'mai puțin decât la viteză', ['mai mult decât la viteză', 'până la piept'], 'Pasul de semifond e mai mic și mai relaxat.'),
    e('La semifond, talpa...', null, 'se rulează pe toată talpa', ['rămâne pe vârfuri', 'lovește cu călcâiul'], 'Calcă pe partea din față și se rulează pe toată talpa.'),
    e('Pe pistă, depășim...', null, 'prin exterior', ['prin interior', 'împingând'], 'Depășim prin exterior, fără să tăiem calea.'),
    e('În timpul efortului, pulsul...', null, 'crește', ['scade', 'rămâne la fel'], 'Inima bate mai repede ca să ducă mai mult oxigen la mușchi.'),
    // de gândire
    e('Un coleg aleargă după cel mai rapid din clasă și obosește repede. Ce îi spui?', null, 'să alerge în ritmul lui', ['să alerge și mai repede', 'să se oprească de tot'], 'Fiecare are ritmul lui. Proba vorbirii îl ajută să-l găsească.'),
    e('În timpul alergării simți durere în piept. Ce faci?', null, 'mă opresc și spun profesorului', ['alerg mai repede', 'nu spun nimic'], 'Durerea în piept, amețeala sau greața sunt semne de oprire.'),
    e('📓 Luni ai alergat 5 minute, vineri 7 minute. Cu câte minute mai mult?', 'Luni ai alergat cinci minute, vineri șapte minute. Cu câte minute mai mult?', 'două', ['douăsprezece', 'cinci'], 'Scădem: șapte minus cinci fac două.'),
    e('La început nu poți alerga fără oprire. Ce faci?', null, 'alternez alergarea cu mersul', ['renunț', 'alerg în sprint'], 'Alternăm alergarea cu mersul, iar rezistența crește treptat.'),
    e('De ce nu ne așezăm brusc după alergare?', null, 'inima trebuie să revină treptat', ['ca să nu ne murdărim', 'ca să alergăm iar imediat'], 'Mersul ajută pulsul și respirația să revină treptat la normal.'),
  ];
}
