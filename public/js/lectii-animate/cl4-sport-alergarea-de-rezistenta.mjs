// Educație fizică, clasa a IV-a: alergarea de rezistență. Rezistența; viteză, semifond și fond; startul din picioare
// la semifond (doar „Pe locuri” și semnalul); pasul alergător de semifond (pași mai scurți, rularea tălpii, trunchiul
// aproape drept, brațele relaxate); ritmul egal și împărțirea efortului, respirația ritmică, pulsul, semnele de
// oprire și revenirea după efort. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-alergarea-de-rezistenta', titlu: 'Alergarea de rezistență: pasul alergător de semifond', icon: '🫁', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-alergarea-de-rezistenta'] };
export const CAPITOLE = ['Pornim', 'Rezistența și semifondul', 'Pasul de semifond', 'Ritmul și respirația', 'Regula'];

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
const RITM = [
  ob('r1', '🐢', 'pornesc liniștit', 110, 110, 76), ob('r2', '⚖️', 'ritm egal', 312, 110, 76), ob('r3', '🏁', 'la final, mai repede', 514, 110, 76),
  et('r4', 'proba vorbirii: pot spune o propoziție', 312, 280, '#bbf7d0', 21),
];
const PULS = [ob('h', '❤️', 'pulsul', 200, 140, 100), ob('d', '✌️', 'două degete, la încheietură', 430, 140, 90)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Iepurii aleargă iute, dar azi învățăm altceva: cum alergi mult timp fără să obosești repede. Este alergarea de rezistență.', s: { obiecte: [ob('i', '🐇', null, 200, 150, 110), ob('j', '🫁', null, 430, 150, 110)] } },
  { c: 'B', poza: 'arata', t: 'Ca la orice alergare, ne încălzim întâi. Bem apă înainte și după, în înghițituri mici, și nu alergăm imediat după masă.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Rezistența este puterea corpului de a face un efort mult timp. În atletism, alergările pe distanțe scurte sunt de viteză, cele pe distanțe mijlocii se numesc semifond, iar cele pe distanțe lungi, fond.', s: { obiecte: PROBE } },
  { c: 'B', q: { text: 'Cum se numește alergarea pe distanțe mijlocii?', var: ['semifond', 'sprint', 'ștafetă'], corect: 'semifond', bine: 'Corect! Semifondul e mai lung decât sprintul și mai scurt decât fondul.', rau: 'Distanțele scurte sunt de viteză, cele mijlocii de semifond, iar cele lungi de fond.' }, s: { obiecte: cu(PROBE, 's', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Startul e tot din picioare, dar mai simplu. Profesorul spune doar Pe locuri, apoi dă semnalul. Stai cu piciorul puternic în față, trunchiul puțin aplecat, într-o poziție mai înaltă decât la viteză.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Și nu fug cât pot de tare la semnal?' },
  { c: 'B', poza: 'arata', t: 'Nu. Pornești liniștit și îți găsești ritmul. Cine pleacă în sprint obosește la jumătate.', s: { obiecte: cu(START, 'p3', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pasul alergător de semifond e altfel decât cel de viteză. Pașii sunt mai scurți, în ritm egal. Talpa calcă moale, pe partea din față, și se rulează pe toată talpa.', s: { obiecte: cu(PAS, ['a1', 'a2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Genunchiul urcă mai puțin, iar trunchiul stă aproape drept. Brațele sunt îndoite din cot și se mișcă mai puțin, relaxate. Umerii stau jos, iar mâinile ușor închise.', s: { obiecte: cu(PAS, ['a3', 'a4', 'a5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum sunt pașii la alergarea de semifond?', var: ['mai scurți, în ritm egal', 'cât mai lungi', 'foarte repezi, ca la sprint'], corect: 'mai scurți, în ritm egal', bine: 'Bravo! Pașii scurți și egali economisesc puterea.', rau: 'La semifond nu alergăm ca la sprint. Pașii sunt mai scurți, în ritm egal, ca să ajungem până la final.' }, s: { obiecte: PAS } },
  { c: 'B', poza: 'arata', t: 'Uite diferențele dintre cele două alergări. La viteză totul e amplu și puternic. La semifond totul e mai mic și mai relaxat, ca să ne ajungă puterea.', s: { obiecte: COMPARA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Secretul e împărțirea efortului. Pornim liniștit, păstrăm un ritm egal, iar spre final, dacă mai avem putere, putem grăbi puțin.', s: { obiecte: RITM } },
  { c: 'B', poza: 'arata', t: 'Ca să știi dacă ritmul e potrivit, folosește proba vorbirii: dacă poți spune o propoziție scurtă în timp ce alergi, e bine.', s: { obiecte: cu(RITM, 'r4', { lumina: true }) } },
  { c: 'B', q: { text: 'Alergi de câteva minute și nu mai poți spune niciun cuvânt. Ce faci?', var: ['încetinesc', 'accelerez', 'mă opresc brusc și mă așez'], corect: 'încetinesc', bine: 'Corect! Încetinești până poți vorbi din nou. Așa ritmul e potrivit.', rau: 'Dacă nu mai poți vorbi, alergi prea repede pentru rezistență. Încetinești, fără să te oprești brusc.' }, s: { obiecte: RITM } },
  { c: 'B', poza: 'arata', t: 'Respirația are ritmul ei, legat de pași, și e adâncă. Respiri pe nas și pe gură. Nu ții niciodată aerul în piept.' },
  { c: 'B', poza: 'arata', t: 'La efort, inima bate mai repede. Bătăile ei se simt ca pulsul, la încheietura mâinii sau pe gât, cu două degete. După alergare, pulsul revine încet la normal, în câteva minute.', s: { obiecte: PULS } },
  { c: 'B', q: { text: 'Ce se întâmplă cu pulsul după alergare, când stai liniștit?', var: ['revine încet la normal', 'crește tot mai mult', 'se oprește'], corect: 'revine încet la normal', bine: 'Bravo! În câteva minute de odihnă, inima se liniștește.', rau: 'La efort pulsul crește, iar după efort revine încet la normal, în câteva minute.' }, s: { obiecte: PULS } },
  { c: 'B', poza: 'arata', t: 'Dacă simți durere în piept, amețeală sau greață, te oprești imediat și îi spui profesorului. După alergare, nu te așezi brusc: mergi câteva minute și respiri liniștit.', s: { obiecte: [ob('stop', '✋', 'mă opresc și spun', 200, 140, 90), ob('mers', '🚶', 'apoi merg', 430, 140, 90)] } },
  { c: 'B', q: { text: 'Ai terminat alergarea de semifond. Ce faci imediat după?', var: ['merg câteva minute', 'mă întind pe jos', 'beau multă apă deodată'], corect: 'merg câteva minute', bine: 'Corect! Mersul ajută inima și respirația să se liniștească treptat.', rau: 'Imediat după efort mergem câteva minute. Apa o bem apoi, în înghițituri mici.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum alergăm de rezistență.', s: { obiecte: [], card: { titlu: '⭐ Alergarea de rezistență', randuri: ['Semifondul: alergare pe distanțe mijlocii.', 'Startul: Pe locuri, apoi semnalul.', 'Pași mai scurți, talpa rulată, brațele relaxate.', 'Pornesc liniștit și păstrez un ritm egal.', 'Proba vorbirii: pot spune o propoziție.', 'Durere sau amețeală: mă opresc și spun.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La semifond pornim din picioare, la Pe locuri și semnal. Pașii sunt mai scurți, în ritm egal, brațele relaxate. Ritmul e bun dacă putem spune o propoziție. După efort mergem și respirăm liniștit.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Puterea corpului de a face un efort mult timp se numește...', null, 'rezistență', ['viteză', 'mobilitate'], 'Rezistența ne ajută să alergăm mult fără să obosim repede.'),
    e('La startul de semifond, profesorul spune...', null, '„Pe locuri”, apoi semnalul', ['„Pe locuri”, „Gata”, „Start”', 'doar „Gata”'], 'La semifond nu există comanda Gata: după Pe locuri urmează semnalul.'),
    e('La semifond, brațele se mișcă...', null, 'relaxat, mai puțin', ['foarte amplu', 'deloc'], 'Brațele relaxate economisesc puterea.'),
    e('Cum pornim la o alergare de rezistență?', null, 'liniștit', ['în sprint', 'cu ochii închiși'], 'Cine pleacă în sprint obosește la jumătate.'),
    e('Pulsul îl poți simți...', null, 'la încheietura mâinii', ['la cot', 'la genunchi'], 'Pulsul se simte la încheietura mâinii sau pe gât, cu două degete.'),
    e('În timpul alergării simți amețeală. Ce faci?', null, 'mă opresc și spun profesorului', ['alerg mai repede', 'nu spun nimic'], 'Durerea în piept, amețeala sau greața sunt semne de oprire.'),
    e('După alergare, imediat...', null, 'merg câteva minute', ['mă așez brusc', 'fac un sprint'], 'Mersul ajută inima să revină treptat.'),
  ];
}
