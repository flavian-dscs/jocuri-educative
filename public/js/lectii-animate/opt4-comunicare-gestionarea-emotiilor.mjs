// Opțional „Comunicare relațională”, clasa a IV-a: Gestionarea emoțiilor – simbolizarea (dăm emoției o formă,
// o culoare, o imagine); lucrul cu emoțiile (o observ în corp, o numesc, o primesc, o exprim fără să rănesc). Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-comunicare-gestionarea-emotiilor', titlu: 'Mă împrietenesc cu emoțiile mele', icon: '🌈', clasa: 4, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-comunicare-relationala-gestionarea-emotiilor'] };
export const CAPITOLE = ['Pornim', 'Simbolizarea', 'Lucrul cu emoțiile', 'Mă calmez', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const CINCI = rand([['bu', '😄', 'bucuria'], ['tr', '😢', 'tristețea'], ['fr', '😨', 'frica'], ['fu', '😠', 'furia'], ['dz', '🤢', 'dezgustul']], 150, { m: 80 });
const SIMB = rand([['vulcan', '🌋', 'furia'], ['nor', '🌧️', 'tristețea'], ['soarece', '🐭', 'frica'], ['soare', '☀️', 'bucuria']], 150, { m: 90 });
const PATRU = coloanaCuv([['l1', '1. 🔍 O observ în corp'], ['l2', '2. 🏷️ O numesc'], ['l3', '3. 🤗 O primesc'], ['l4', '4. 🎨 O exprim fără să rănesc']], 70, { m: 24, bg: '#bfdbfe' }, 72);
const TERMO = [
  et('t5', '5 – foarte puternic', 312, 50, '#fca5a5', 22),
  et('t4', '4 – puternic', 312, 110, '#fdba74', 22),
  et('t3', '3 – mijlociu', 312, 170, '#fde68a', 22),
  et('t2', '2 – ușor', 312, 230, '#bbf7d0', 22),
  et('t1', '1 – liniștit', 312, 290, '#bfdbfe', 22),
  { k: 'term', e: '🌡️', x: 120, y: 170, m: 100 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Emoțiile sunt ca niște musafiri care vin la noi fără să bată la ușă. Azi învățăm să ne împrietenim cu ele.' },
  { c: 'C', poza: 'gandeste', t: 'Uneori, furia mea e atât de mare încât nu mai știu ce fac.' },
  { c: 'B', poza: 'arata', t: 'Se întâmplă tuturor. Toate emoțiile sunt firești: bucuria, tristețea, frica, furia, dezgustul. Ce putem alege este ce facem cu ele.', s: { obiecte: CINCI } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul instrument este simbolizarea: dăm emoției o formă. O putem desena, îi putem da o culoare, un animal sau o vreme.', s: { obiecte: [{ k: 'pal', e: '🎨', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'De exemplu, furia poate fi un vulcan. Tristețea, un nor cu ploaie. Frica, un șoricel care tremură. Bucuria, un soare.', s: { obiecte: SIMB } },
  { c: 'B', poza: 'arata', t: 'Când o emoție are o formă, o putem privi din afară. Nu mai simt că eu sunt furia. Simt că am în mine un vulcan, de care pot avea grijă.', s: { obiecte: cu(SIMB, 'vulcan', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă să simbolizezi o emoție?', var: ['îi dai o formă, o culoare sau un desen', 'o ascunzi', 'te prefaci că nu există'], corect: 'îi dai o formă, o culoare sau un desen', bine: 'Corect! O emoție cu o formă e mai ușor de înțeles.', rau: 'Emoțiile ascunse nu dispar. Simbolizarea înseamnă să le dai o formă, o culoare sau un desen.' }, s: { obiecte: SIMB } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș desena tristețea ca pe un cățel cu urechile lăsate.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Lucrul cu emoțiile are patru pași. O observ în corp. O numesc. O primesc. O exprim fără să rănesc pe nimeni.', s: { obiecte: PATRU } },
  { c: 'B', poza: 'arata', t: 'Emoțiile se simt în corp. Furia încălzește obrajii și strânge pumnii. Frica face inima să bată repede. Tristețea ne strânge în gât. Corpul ne anunță primul.', s: { obiecte: cu(PATRU, 'l1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi o numesc: Simt furie. Mi-e frică. Simt tristețe. Când pui un nume emoției, ea începe deja să se liniștească.', s: { obiecte: cu(PATRU, 'l2', { lumina: true }) } },
  { c: 'B', q: { text: 'Obrajii îți ard, iar pumnii se strâng. Ce emoție simți, probabil?', var: ['furie', 'bucurie', 'plictiseală'], corect: 'furie', bine: 'Bravo! Ai citit semnele corpului.', rau: 'Obrajii fierbinți și pumnii strânși sunt semne ale furiei.' }, s: { obiecte: PATRU } },
  { c: 'B', poza: 'arata', t: 'A o primi înseamnă că nu mă cert cu ea. Fiecare emoție are un mesaj. Furia spune: ceva nu e corect pentru mine. Frica spune: ai grijă. Tristețea spune: am nevoie de alinare.', s: { obiecte: cu(PATRU, 'l3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și o exprim fără să rănesc: vorbesc cu cineva de încredere, scriu, desenez, alerg sau mă mișc. Nu lovesc, nu stric lucruri și nu jignesc.', s: { obiecte: [et('da', '✅ vorbesc, scriu, desenez, mă mișc', 312, 110, '#bbf7d0', 22), et('nu', '🚫 nu lovesc, nu stric, nu jignesc', 312, 230, '#fecdd3', 22)] } },
  { c: 'B', q: { text: 'Care este un mod bun de a-ți exprima furia?', var: ['spun ce mă supără sau alerg puțin', 'trântesc ușa', 'rup caietul colegului'], corect: 'spun ce mă supără sau alerg puțin', bine: 'Perfect! Furia iese afară fără să rănească pe nimeni.', rau: 'Ușile trântite și lucrurile rupte rănesc. Spun ce mă supără sau mă mișc puțin.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când emoția e foarte mare, folosim termometrul emoțiilor. De la unu, liniștit, până la cinci, foarte puternic. La patru sau cinci, întâi mă calmez și abia apoi vorbesc.', s: { obiecte: TERMO } },
  { c: 'B', poza: 'arata', t: 'Încearcă respirația floare și lumânare. Inspiri încet pe nas, ca și cum ai mirosi o floare. Expiri încet pe gură, ca și cum ai sufla într-o lumânare. Repeți de cinci ori.', s: { obiecte: [{ k: 'fl', e: '🌸', l: 'inspir pe nas', x: 200, y: 150, m: 100 }, { k: 'lu', e: '🕯️', l: 'expir pe gură', x: 424, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Mai poți număra încet până la zece, poți bea un pahar cu apă sau poți merge într-un colț liniștit. Când termometrul coboară, poți vorbi despre ce s-a întâmplat.', s: { obiecte: cu(TERMO, ['t1', 't2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Termometrul tău arată cinci, foarte puternic. Ce faci întâi?', var: ['mă calmez, apoi vorbesc', 'spun repede tot ce gândesc', 'mă răzbun'], corect: 'mă calmez, apoi vorbesc', bine: 'Minunat! Când emoția scade, vorbim mai bine.', rau: 'La cinci, emoția e prea mare ca să vorbim bine. Întâi ne calmăm.' }, s: { obiecte: TERMO } },
  { c: 'C', poza: 'gandeste', t: 'Deci emoția nu e dușmanul meu. E un mesager.' },
  { c: 'B', poza: 'bucuros', t: 'Frumos spus! Iar dacă o emoție grea rămâne multe zile, vorbește cu un adult de încredere. Nimeni nu trebuie să ducă singur o emoție prea grea.' },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează vremea din tine azi. Soare, nori, ploaie sau furtună? Scrie sub desen emoția și ce ai făcut cu ea. Desenul e doar al tău și îl arăți doar dacă vrei.', s: { obiecte: rand([['v1', '☀️', 'soare'], ['v2', '⛅', 'nori'], ['v3', '🌧️', 'ploaie'], ['v4', '⛈️', 'furtună']], 150, { m: 80 }) } },
  { c: 'C', poza: 'bucuros', t: 'Azi la mine e soare cu un norișor: m-am bucurat la sport, dar mi-a fost dor de bunica.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: emoțiile sunt mesageri. Le dăm o formă și avem grijă de ele.', s: { obiecte: [], card: { titlu: '⭐ Prieten cu emoțiile', randuri: ['🎨 Dau emoției o formă: o simbolizez', '🔍 O observ în corp și o numesc', '🤗 O primesc: fiecare emoție are un mesaj', '🌸 Mă calmez și o exprim fără să rănesc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'O simbolizez, o observ în corp, o numesc, o primesc și o exprim fără să rănesc. Când e prea mare, întâi mă calmez.' });
  return [
    e('Toate emoțiile sunt...', 'firești', ['rușinoase', 'interzise']),
    e('Furia ca un vulcan este o...', 'simbolizare', ['pedeapsă', 'glumă']),
    e('Primul pas în lucrul cu emoțiile este să...', 'o observ în corp', ['o ascund', 'o arunc pe altul']),
    e('Mi-e frică. Ce am făcut?', 'am numit emoția', ['am ascuns emoția', 'am uitat emoția']),
    e('Frica ne spune...', 'ai grijă', ['fugi de prieteni', 'râzi']),
    e('Simți furie. Ce NU este bine să faci?', 'să lovești', ['să respiri adânc', 'să spui ce te supără']),
    e('Respirația floare și lumânare ne ajută să...', 'ne calmăm', ['ne enervăm', 'adormim la ore']),
    e('Termometrul arată patru. Ce faci?', 'întâi mă calmez', ['țip', 'mă răzbun']),
    e('O emoție grea durează multe zile. Ce faci?', 'vorbesc cu un adult de încredere', ['o țin doar pentru mine', 'mă cert cu toți']),
  ];
}
