// Educație fizică, clasa a IV-a (varianta Aprofundată): alergarea de rezistență. Rezistența; viteză, semifond, fond;
// startul din picioare la semifond („Pe locuri” și semnalul); pasul alergător de semifond comparat cu pasul de viteză;
// alergarea în grup pe pistă (sensul, depășirea prin exterior); împărțirea efortului, proba vorbirii, alternarea cu
// mersul; respirația ritmică; pulsul la efort și la revenire; junghiul și semnele de oprire; apa și echipamentul.
// Exersăm: corectăm o cursă; capcane; aplicăm: crosul, jurnalul de alergare și măsurarea pulsului. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-alergarea-de-rezistenta-complet', baza: 'cl4-sport-alergarea-de-rezistenta', titlu: 'Alergarea de rezistență: pasul alergător de semifond', icon: '🫁', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-alergarea-de-rezistenta'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const PROBE = [
  ob('v', '⚡', 'viteză: scurt', 110, 120, 80), ob('s', '🫁', 'semifond: mijlociu', 312, 120, 80), ob('f', '🛣️', 'fond: lung', 514, 120, 80),
  et('r', 'rezistența: efort mult timp', 312, 290, '#bbf7d0', 22),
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
const PISTA = [
  ob('k1', '🔄', 'invers acelor de ceasornic', 160, 120, 80), ob('k2', '↗️', 'depășesc prin exterior', 464, 120, 80),
  et('k3', 'nu împing, nu tai calea', 312, 290, '#fecdd3', 22),
];
const RITM = [
  ob('r1', '🐢', 'pornesc liniștit', 110, 110, 76), ob('r2', '⚖️', 'ritm egal', 312, 110, 76), ob('r3', '🏁', 'la final, mai repede', 514, 110, 76),
  et('r4', 'proba vorbirii: pot spune o propoziție', 312, 280, '#bbf7d0', 21),
];
const PULS = [ob('h', '❤️', 'pulsul', 200, 140, 100), ob('d', '✌️', 'două degete, la încheietură', 430, 140, 90)];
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Iepurii aleargă iute, dar azi învățăm altceva: cum alergi mult timp fără să obosești repede. Este alergarea de rezistență.', s: { obiecte: [ob('i', '🐇', null, 200, 150, 110), ob('j', '🫁', null, 430, 150, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'La clasa a treia am alergat deja câteva minute. Ce e nou?' },
  { c: 'B', poza: 'arata', t: 'Atunci ai învățat ritmul egal și proba vorbirii. Acum învățăm pasul alergător de semifond, startul lui, alergarea în grup și cum îți urmărești pulsul.' },
  { c: 'B', poza: 'arata', t: 'Ca la orice alergare, ne încălzim întâi. Bem apă înainte și după, în înghițituri mici, nu alergăm imediat după masă și ne îmbrăcăm potrivit vremii.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Rezistența este puterea corpului de a face un efort mult timp. În atletism, alergările pe distanțe scurte sunt de viteză, cele pe distanțe mijlocii se numesc semifond, iar cele pe distanțe lungi, fond.', s: { obiecte: PROBE } },
  { c: 'B', q: { text: 'Cum se numește alergarea pe distanțe mijlocii?', var: ['semifond', 'sprint', 'ștafetă'], corect: 'semifond', bine: 'Corect! Semifondul e mai lung decât sprintul și mai scurt decât fondul.', rau: 'Distanțele scurte sunt de viteză, cele mijlocii de semifond, iar cele lungi de fond.' }, s: { obiecte: cu(PROBE, 's', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Startul e tot din picioare, dar mai simplu. Profesorul spune doar Pe locuri, apoi dă semnalul, fără comanda Gata. Stai cu piciorul puternic în față, trunchiul puțin aplecat, într-o poziție mai înaltă decât la viteză.', s: { obiecte: START } },
  { c: 'B', q: { text: 'Ce comandă lipsește la startul de semifond, față de startul de viteză?', var: ['„Gata”', '„Pe locuri”', 'semnalul'], corect: '„Gata”', bine: 'Bravo! La semifond, după Pe locuri urmează direct semnalul.', rau: 'La viteză avem Pe locuri, Gata și semnalul. La semifond lipsește Gata.' }, s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Pasul alergător de semifond e altfel decât cel de viteză. Pașii sunt mai scurți, în ritm egal. Talpa calcă moale, pe partea din față, și se rulează pe toată talpa.', s: { obiecte: cu(PAS, ['a1', 'a2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Genunchiul urcă mai puțin, iar trunchiul stă aproape drept. Brațele sunt îndoite din cot și se mișcă mai puțin, relaxate. Umerii stau jos, iar mâinile ușor închise.', s: { obiecte: cu(PAS, ['a3', 'a4', 'a5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Uite diferențele dintre cele două alergări. La viteză totul e amplu și puternic. La semifond totul e mai mic și mai relaxat, ca să ne ajungă puterea.', s: { obiecte: COMPARA } },
  { c: 'B', q: { text: 'La semifond, după ce talpa atinge solul cu partea din față...', var: ['se rulează pe toată talpa', 'rămâne pe vârfuri', 'lovește cu călcâiul'], corect: 'se rulează pe toată talpa', bine: 'Corect! Rularea tălpii face pasul moale și economic.', rau: 'La semifond talpa calcă moale, pe partea din față, și se rulează pe toată talpa.' }, s: { obiecte: COMPARA } },
  { c: 'B', poza: 'arata', t: 'La semifond alergăm în grup. Pe pistă alergăm în sens invers acelor de ceasornic. Depășim prin exterior, fără să împingem și fără să tăiem calea colegului.', s: { obiecte: PISTA } },
  { c: 'B', poza: 'arata', t: 'Secretul e împărțirea efortului. Pornim liniștit, păstrăm un ritm egal, iar spre final, dacă mai avem putere, putem grăbi puțin. Proba vorbirii ne spune dacă ritmul e potrivit.', s: { obiecte: RITM } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu pot alerga tot timpul fără oprire?' },
  { c: 'B', poza: 'arata', t: 'La început alternezi: alergi puțin, apoi mergi, apoi alergi iar, fără să te oprești de tot. Cu timpul, porțiunile de alergare cresc. Rezistența crește puțin câte puțin, dacă alergi regulat.' },
  { c: 'B', poza: 'arata', t: 'Respirația are ritmul ei, legat de pași, și e adâncă. Respiri pe nas și pe gură. Nu ții niciodată aerul în piept.' },
  { c: 'B', poza: 'arata', t: 'La efort, inima bate mai repede. Bătăile ei se simt ca pulsul, la încheietura mâinii sau pe gât, cu două degete, nu cu degetul mare. După alergare, pulsul revine încet la normal, în câteva minute.', s: { obiecte: PULS } },
  { c: 'B', q: { text: 'Cu ce simți pulsul la încheietura mâinii?', var: ['cu două degete', 'cu degetul mare', 'cu palma întreagă'], corect: 'cu două degete', bine: 'Bravo! Arătătorul și degetul mijlociu simt bine bătăile.', rau: 'Pulsul îl simțim cu arătătorul și cu degetul mijlociu. Degetul mare are și el puls și ne poate încurca.' }, s: { obiecte: PULS } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Colegul tău ne povestește cum a alergat la ora de sport. Ascultă cu atenție.' },
  { c: 'C', poza: 'gandeste', t: 'La semnal am fugit cât am putut de tare, ca să fiu primul. După un minut abia mai respiram, așa că m-am oprit și m-am așezat pe pistă.' },
  { c: 'B', poza: 'arata', t: 'Ai făcut două lucruri riscante. Ai pornit în sprint, iar puterea s-a terminat repede. Și te-ai așezat brusc, pe pistă, unde colegii aleargă. Data viitoare pornești liniștit, iar dacă obosești, încetinești sau mergi pe marginea pistei.', s: { obiecte: cu(RITM, 'r1', { lumina: true }) } },
  { c: 'B', q: { text: 'Alergi de câteva minute și nu mai poți spune niciun cuvânt. Ce faci?', var: ['încetinesc', 'accelerez', 'mă opresc brusc și mă așez'], corect: 'încetinesc', bine: 'Corect! Încetinești până poți vorbi din nou. Așa ritmul e potrivit.', rau: 'Dacă nu mai poți vorbi, alergi prea repede pentru rezistență. Încetinești, fără să te oprești brusc.' }, s: { obiecte: RITM } },
  { c: 'B', q: { text: 'Vrei să depășești un coleg pe pistă. Pe unde treci?', var: ['prin exterior', 'prin interior, împingându-l', 'prin fața lui, tăindu-i calea'], corect: 'prin exterior', bine: 'Bravo! Depășim prin exterior, fără să atingem colegul.', rau: 'Nu împingem și nu tăiem calea. Depășim prin exterior, lăsând loc colegului.' }, s: { obiecte: PISTA } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată capcanele alergării de rezistență. Pe unele le facem fără să ne dăm seama.', s: { obiecte: GRESELI } },
  { c: 'B', poza: 'arata', t: 'Cine se ia după cel mai rapid aleargă în ritmul altcuiva și obosește repede. Fiecare își are ritmul lui. Iar cine ține aerul în piept obosește și mai tare.', s: { obiecte: cu(GRESELI, ['x2', 'x3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Junghiul, înțepătura din coastă, trece de obicei dacă încetinești, respiri adânc și apeși ușor locul. Dar durerea în piept, amețeala sau greața sunt semne de oprire: te oprești imediat și îi spui profesorului.', s: { obiecte: cu(GRESELI, 'x6', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai un junghi în coastă. Ce faci mai întâi?', var: ['încetinesc și respir adânc', 'alerg mai repede', 'țin aerul în piept'], corect: 'încetinesc și respir adânc', bine: 'Corect! De obicei junghiul trece repede așa.', rau: 'Încetinim, respirăm adânc și apăsăm ușor locul. Dacă nu trece, spunem profesorului.' } },
  { c: 'B', q: { text: 'Ai terminat alergarea. Ce faci imediat după?', var: ['merg câteva minute', 'mă întind pe jos', 'beau multă apă deodată'], corect: 'merg câteva minute', bine: 'Bravo! Mersul ajută inima și respirația să se liniștească treptat.', rau: 'Imediat după efort mergem câteva minute. Apa o bem apoi, în înghițituri mici.' }, s: { obiecte: cu(GRESELI, 'x5', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Rezistența te ajută peste tot: la un cros în parc, la o plimbare lungă cu bicicleta sau la un meci întreg în care alergi după minge.', s: { obiecte: [ob('j1', '🌳', 'crosul', 110, 140, 80), ob('j2', '🚲', 'bicicleta', 312, 140, 80), ob('j3', '⚽', 'meciul', 514, 140, 80)] } },
  { c: 'B', poza: 'arata', t: 'Poți ține un jurnal de alergare: notezi cât timp ai alergat fără oprire. De exemplu, azi trei minute, peste două săptămâni patru minute. Așa vezi cum crește rezistența.', s: { obiecte: [ob('jr', '📓', 'jurnalul', 312, 130, 90)], creta: ['exemplu: 3 min → 4 min'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Ridică-te și încearcă: pune două degete la încheietura mâinii și simte pulsul. Apoi mergi pe loc, ridicând genunchii, cam jumătate de minut. Simte din nou pulsul: bate mai repede! Stai liniștit și simte cum se calmează.', s: { obiecte: PULS, creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Bate mai repede după mers! Și acum se liniștește.' },
  { c: 'B', q: { text: 'Ieri ai alergat 4 minute fără oprire, azi 6 minute. Cu cât a crescut?', rostit: 'Ieri ai alergat patru minute fără oprire, azi șase minute. Cu cât a crescut?', var: ['două minute', 'zece minute', 'un minut'], corect: 'două minute', bine: 'Corect! Șase minus patru fac două minute. Rezistența crește.', rau: 'Scădem: șase minus patru fac două minute.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum alergăm de rezistență.', s: { obiecte: [], card: { titlu: '⭐ Alergarea de rezistență', randuri: ['Semifondul: alergare pe distanțe mijlocii.', 'Startul: Pe locuri, apoi semnalul.', 'Pași mai scurți, talpa rulată, brațele relaxate.', 'Pornesc liniștit și păstrez un ritm egal.', 'Depășesc prin exterior, fără să împing.', 'Durere sau amețeală: mă opresc și spun.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La semifond pornim din picioare, la Pe locuri și semnal. Pașii sunt mai scurți, în ritm egal, brațele relaxate. Ritmul e bun dacă putem spune o propoziție. După efort mergem și respirăm liniștit.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Puterea corpului de a face un efort mult timp se numește...', null, 'rezistență', ['viteză', 'mobilitate'], 'Rezistența ne ajută să alergăm mult fără să obosim repede.'),
    b('Alergarea pe distanțe lungi se numește...', null, 'fond', ['sprint', 'semifond'], 'Scurt: viteză. Mijlociu: semifond. Lung: fond.'),
    b('Cum pornim la o alergare de rezistență?', null, 'liniștit', ['în sprint', 'cu ochii închiși'], 'Cine pleacă în sprint obosește la jumătate.'),
    // mediu
    e('La startul de semifond, profesorul spune...', null, '„Pe locuri”, apoi semnalul', ['„Pe locuri”, „Gata”, „Start”', 'doar „Gata”'], 'La semifond nu există comanda Gata.'),
    e('La semifond, genunchiul urcă...', null, 'mai puțin decât la viteză', ['mai mult decât la viteză', 'până la piept'], 'Pasul de semifond e mai mic și mai relaxat.'),
    e('Pe pistă, depășim...', null, 'prin exterior', ['prin interior', 'împingând'], 'Depășim prin exterior, fără să tăiem calea.'),
    e('Pulsul îl simți cu...', null, 'două degete', ['degetul mare', 'cotul'], 'Arătătorul și mijlociul, la încheietură sau pe gât.'),
    // de gândire
    e('Un coleg aleargă după cel mai rapid din clasă și obosește repede. Ce îi spui?', null, 'să alerge în ritmul lui', ['să alerge și mai repede', 'să se oprească de tot'], 'Fiecare are ritmul lui. Proba vorbirii îl ajută să-l găsească.'),
    e('În timpul alergării simți durere în piept. Ce faci?', null, 'mă opresc și spun profesorului', ['alerg mai repede', 'nu spun nimic'], 'Durerea în piept, amețeala sau greața sunt semne de oprire.'),
    e('📓 Luni ai alergat 5 minute, vineri 7 minute. Cu câte minute mai mult?', 'Luni ai alergat cinci minute, vineri șapte minute. Cu câte minute mai mult?', 'două', ['douăsprezece', 'cinci'], 'Scădem: șapte minus cinci fac două.'),
  ];
}
