// Științe ale naturii, clasa a IV-a: Omul – menținerea stării de sănătate: dieta echilibrată (ce înseamnă „dietă” în
// științe: felul în care ne hrănim zi de zi, nu un regim), piramida alimentelor pe etaje (ce mâncăm la fiecare masă,
// zilnic, din când în când), apa, mesele zilei și semnalele de foame și de sațietate, eticheta produselor (ingredientele
// în ordine, data, alergenii, rândul cu zaharuri), alergiile (copilul spune adultului). Fără vinovăție: nu există
// „mâncare rea”, ci alimente de din când în când; fără calorii și fără comentarii despre greutate. Profesor: Labo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-dieta-echilibrata', titlu: 'Dieta echilibrată: piramida alimentelor și eticheta produselor', icon: '🍎', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-dieta-echilibrata'] };
export const CAPITOLE = ['Pornim', 'Piramida alimentelor', 'Apa și mesele zilei', 'Eticheta produselor', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '🔺', 'piramida alimentelor', 140, 140, 90), ob('s2', '💧', 'apa', 312, 140, 90), ob('s3', '🏷️', 'eticheta', 484, 140, 90)];
const DIETA = [
  et('d1', 'dieta = tot ce mâncăm și bem, zi de zi', 312, 90, '#bfdbfe', 24),
  et('d2', 'echilibrată = din toate grupele, cât trebuie', 312, 180, '#bbf7d0', 24),
  et('d3', 'nu există mâncare interzisă', 312, 280, '#fde68a', 22),
  et('d4', 'unele des, altele din când în când', 312, 340, '#fde68a', 22),
];
// piramida: etajul de jos e cel mai lat; în dreapta, cât de des
const PIR = [
  et('p4', '🍬 🍟', 190, 70, '#fecdd3', 30),
  et('p3', '🥛 🧀 🍗 🥚', 190, 150, '#bfdbfe', 30),
  et('p2', '🥦 🥕 🍅 🍎 🍌', 190, 230, '#bbf7d0', 30),
  et('p1', '🍞 🥖 🍚 🍝 🥣 🌽', 190, 310, '#fde68a', 30),
];
const FRECV = [
  et('f4', 'din când în când, puțin', 470, 70, '#fff1f2', 18),
  et('f3', 'zilnic, porții mai mici', 470, 150, '#eff6ff', 18),
  et('f2', 'zilnic, de mai multe ori', 470, 230, '#f0fdf4', 18),
  et('f1', 'la fiecare masă', 470, 310, '#fffbea', 18),
];
const PIRAMIDA = [...PIR, ...FRECV];
const APA = [ob('a1', '💧', '', 160, 120, 100), et('a2', 'cea mai bună băutură pentru sete', 400, 90, '#bfdbfe', 20), et('a3', 'mai multe pahare pe zi', 400, 160, '#f8fafc', 20), et('a4', 'mai multă când e cald sau după joacă', 312, 290, '#bbf7d0', 20)];
const MESE = coloanaCuv([['m1', '🌅 micul dejun: energie pentru ore'], ['m2', '🍎 gustarea'], ['m3', '☀️ prânzul'], ['m4', '🥛 gustarea'], ['m5', '🌙 cina']], 60, { m: 22, bg: '#fde68a' }, 70);
const SEMNALE = [ob('g1', '😋', 'mi-e foame: mănânc', 170, 140, 90), ob('g2', '😌', 'sunt sătul: mă opresc', 454, 140, 90), et('g3', 'mâncăm încet și ne ascultăm corpul', 312, 300, '#bbf7d0', 22)];
const ETICHETA = [
  et('e0', 'IAURT CU PIERSICI · 150 g', 312, 45, '#ffffff', 24),
  et('e1', 'Ingrediente: LAPTE, zahăr, piersici 8%, fermenți', 312, 115, '#f8fafc', 19),
  et('e2', 'A se consuma înainte de: 20 mai', 312, 185, '#f8fafc', 20),
  et('e3', 'A se păstra la frigider', 312, 250, '#f8fafc', 20),
  et('e4', 'La 100 g: zaharuri 12 g', 312, 315, '#f8fafc', 20),
];
const CUTII = [ob('c1', '📦', 'cutia A', 170, 110, 90), ob('c2', '📦', 'cutia B', 454, 110, 90), et('c3', 'zaharuri: 25 g la 100 g', 170, 250, '#fecdd3', 20), et('c4', 'zaharuri: 5 g la 100 g', 454, 250, '#bbf7d0', 20)];
const ALERGIE = [ob('l1', '🥜', 'alune', 120, 140, 84), ob('l2', '🥛', 'lapte', 250, 140, 84), ob('l3', '🗣️', 'spun adultului', 450, 140, 90), et('l4', 'Alergia: un aliment obișnuit îi face rău unui anumit copil.', 312, 310, '#fde68a', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm ce înseamnă o dietă echilibrată, cum se citește piramida alimentelor și ce ne spune eticheta unui produs din magazin.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Dietă? Eu credeam că dieta e atunci când cineva mănâncă mai puțin.' },
  { c: 'B', poza: 'arata', t: 'Mulți folosesc cuvântul așa, dar în științe dieta înseamnă tot ce mâncăm și bem, zi de zi. Echilibrată înseamnă că are din toate grupele, cât îi trebuie corpului. Nu există mâncare interzisă: unele alimente le mâncăm des, altele din când în când.', s: { obiecte: DIETA } },

  // Piramida alimentelor
  { cap: 1, c: 'B', poza: 'arata', t: 'Piramida alimentelor arată cât de des mâncăm din fiecare grupă. Jos, unde e cea mai lată, stau alimentele de care avem nevoie cel mai des. Cu cât urcăm, cu atât le mâncăm mai rar.', s: { obiecte: PIR } },
  { c: 'B', poza: 'arata', t: 'La bază stau cerealele și ce se face din ele: pâinea, orezul, pastele, mămăliga, fulgii de ovăz. Ne dau energie pentru joacă și învățat, așa că apar la fiecare masă.', s: { obiecte: cu(PIRAMIDA, ['p1', 'f1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Urmează legumele și fructele. Le mâncăm în fiecare zi, de mai multe ori, și cât mai colorate. Ne dau vitamine și fibre.', s: { obiecte: cu(PIRAMIDA, ['p2', 'f2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai sus: laptele, iaurtul, brânza, dar și carnea, peștele, ouăle și fasolea. Din ele corpul își construiește mușchii și oasele. Le mâncăm zilnic, dar în porții mai mici.', s: { obiecte: cu(PIRAMIDA, ['p3', 'f3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La vârf: dulciurile, chipsurile, prăjelile. Nu sunt interzise! Sunt alimente de din când în când: le mâncăm puțin, ca pe o surpriză, nu în locul mesei.', s: { obiecte: cu(PIRAMIDA, ['p4', 'f4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde stau în piramidă alimentele pe care le mâncăm cel mai des?', var: ['la bază', 'la vârf', 'la mijloc'], corect: 'la bază', bine: 'Bravo! Baza e partea cea mai lată: acolo sunt cerealele, pe care le mâncăm la fiecare masă.', rau: 'Piramida e cea mai lată jos, la bază. Acolo stau alimentele de care avem nevoie cel mai des: cerealele.' }, s: { obiecte: PIRAMIDA } },
  { c: 'B', q: { text: 'De ziua ta mănânci o felie de tort. Pe ce etaj al piramidei stă tortul?', var: ['la vârf', 'la bază', 'la legume'], corect: 'la vârf', bine: 'Corect! Tortul e un aliment de din când în când. O felie la o aniversare e o bucurie, nu o greșeală.', rau: 'Dulciurile stau la vârf: le mâncăm din când în când. O felie de tort la o aniversare e o bucurie, nu o greșeală.' }, s: { obiecte: PIRAMIDA } },

  // Apa și mesele zilei
  { cap: 2, c: 'B', poza: 'arata', t: 'Lângă piramidă stă un prieten care nu e mâncare: apa. Corpul are nevoie de ea în fiecare zi, câteva pahare, iar când e cald sau după joacă, mai multe. Pentru sete, cea mai bună băutură este apa.', s: { obiecte: APA } },
  { c: 'B', q: { text: 'Ce bem cel mai des când ne este sete?', var: ['apă', 'suc acidulat', 'sirop'], corect: 'apă', bine: 'Bravo! Apa potolește setea și nu are zahăr. Sucurile sunt băuturi de din când în când.', rau: 'Sucurile și siropurile au mult zahăr, așa că le bem din când în când. Pentru sete, apa e cea mai bună.' }, s: { obiecte: APA } },
  { c: 'B', poza: 'arata', t: 'Ne hrănim în mai multe mese, la ore cam aceleași: micul dejun, prânzul și cina, plus una sau două gustări. Micul dejun pornește corpul dimineața și ne dă energie pentru ore.', s: { obiecte: MESE } },
  { c: 'C', poza: 'gandeste', t: 'Dimineața de multe ori nu mi-e foame. Ce fac atunci?' },
  { c: 'B', poza: 'arata', t: 'Poate fi ceva mic: un iaurt, o felie de pâine cu brânză, un fruct. Și ascultă-ți corpul: mâncăm când ne e foame, încet, și ne oprim când ne simțim sătui.', s: { obiecte: SEMNALE } },

  // Eticheta produselor
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe ambalajul unui aliment găsim eticheta. Ea e ca o carte de identitate a produsului: ne spune ce conține, cât timp e bun și cum îl păstrăm. Uite eticheta unui iaurt cu piersici.', s: { obiecte: ETICHETA } },
  { c: 'B', poza: 'arata', t: 'Ingredientele sunt scrise în ordine: primul se află în cea mai mare cantitate, ultimul în cea mai mică. Aici primul e laptele, al doilea e zahărul, iar piersicile abia al treilea.', s: { obiecte: cu(ETICHETA, ['e1'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe etichetă, care ingredient se află în cea mai mare cantitate?', var: ['primul scris', 'ultimul scris', 'cel mai scurt'], corect: 'primul scris', bine: 'Corect! Ingredientele se scriu de la cel mai mult la cel mai puțin, deci primul e cel mai mult.', rau: 'Ingredientele se scriu de la cel mai mult la cel mai puțin. Primul scris e în cea mai mare cantitate.' }, s: { obiecte: cu(ETICHETA, ['e1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Data de pe etichetă ne spune până când alimentul e bun de mâncat. După această dată, nu-l mai mâncăm. Tot pe etichetă vedem cum se păstrează: iaurtul stă la frigider.', s: { obiecte: cu(ETICHETA, ['e2', 'e3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum comparăm două cutii de cereale. Pe eticheta primei cutii scrie douăzeci și cinci de grame de zaharuri la o sută de grame, iar pe a doua, cinci grame. Cu cât numărul e mai mic, cu atât produsul are mai puțin zahăr.', s: { obiecte: CUTII } },
  { c: 'B', q: { text: 'Ce cereale alegi pentru micul dejun de zi cu zi?', var: ['cutia B', 'cutia A'], corect: 'cutia B', bine: 'Bravo! Cutia B are de cinci ori mai puțin zahăr. Cerealele din cutia A rămân pentru din când în când.', rau: 'Cutia B are cinci grame de zaharuri, cutia A are douăzeci și cinci. Pentru zi de zi alegem cutia B.' }, s: { obiecte: CUTII } },
  { c: 'B', poza: 'arata', t: 'Unii copii au alergii: un aliment obișnuit, ca alunele sau laptele, le poate face rău. Pe etichetă, alergenii sunt scoși în evidență, cu litere îngroșate sau mari. Dacă ai o alergie, spune-o mereu adultului care îți dă de mâncare.', s: { obiecte: ALERGIE } },
  { c: 'B', q: { text: 'Ai alergie la alune și ești la ziua unui prieten. Ce faci?', var: ['spui unui adult', 'nu spui nimic', 'guști puțin'], corect: 'spui unui adult', bine: 'Bravo! Adultul verifică ce conține mâncarea și te ajută să alegi ceva sigur pentru tine.', rau: 'O alergie nu se ascunde și nu se încearcă. Spui unui adult, iar el verifică ce e sigur pentru tine.' }, s: { obiecte: ALERGIE } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum arată o dietă echilibrată și cum citim o etichetă.', s: { obiecte: [], card: { titlu: '⭐ Dieta echilibrată', randuri: ['Dieta: tot ce mâncăm și bem, zi de zi.', 'Jos în piramidă: des. Sus: din când în când.', 'Pentru sete bem apă; mâncăm la ore regulate.', 'Ingredientele: de la cel mai mult la cel mai puțin.', 'Dacă ai o alergie, spui adultului.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Din alimentele de la baza piramidei mâncăm des, din cele de la vârf, din când în când. Eticheta ne spune ce conține produsul.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce înseamnă o dietă echilibrată?', 'din toate grupele', ['doar fructe', 'mâncăm mai puțin'], 'Dieta echilibrată are din toate grupele de alimente, cât îi trebuie corpului.'),
    e('Ce stă la baza piramidei alimentelor?', 'cerealele', ['dulciurile', 'prăjelile'], 'La bază sunt cerealele: pâinea, orezul, pastele, mămăliga.'),
    e('Cât de des mâncăm dulciuri?', 'din când în când', ['la fiecare masă', 'în loc de prânz'], 'Dulciurile stau la vârful piramidei: le mâncăm din când în când, puțin.'),
    e('Ce băutură alegem cel mai des pentru sete?', 'apa', ['sucul acidulat', 'siropul'], 'Apa potolește setea și nu are zahăr.'),
    e('Pe etichetă, primul ingredient scris este cel care...', 'e cel mai mult', ['e cel mai puțin', 'e cel mai scump'], 'Ingredientele se scriu de la cel mai mult la cel mai puțin.'),
    e('Ai o alergie la lapte. Cui spui?', 'adultului care te îngrijește', ['nimănui', 'doar colegului de bancă'], 'Adultul verifică eticheta și alege pentru tine mâncare sigură.'),
  ];
}
