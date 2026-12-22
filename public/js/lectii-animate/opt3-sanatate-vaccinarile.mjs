// Educație pentru sănătate (opțional), clasa a III-a: Vaccinările și importanța lor (cum ne învață vaccinul corpul să se apere, carnetul de vaccinări, curajul la vaccin, protecția tuturor). Profesor: Trusi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-vaccinarile', titlu: 'Vaccinările și de ce sunt importante', icon: '💉', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-vaccinarile'] };
export const CAPITOLE = ['Pornim', 'Apărarea corpului', 'Cum lucrează vaccinul', 'La vaccinare', 'Ne apărăm unii pe alții', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const PASII = [
  et('v1', '1. vaccinul îi arată corpului microbul', 312, 70, '#bfdbfe'),
  et('v2', '2. corpul învață să se apere', 312, 160, '#fde68a'),
  et('v3', '3. corpul ține minte', 312, 250, '#bbf7d0'),
];
const BOLI = coloanaCuv([['b1', 'rujeola (pojarul)'], ['b2', 'oreionul și rubeola'], ['b3', 'tetanosul'], ['b4', 'tusea convulsivă']], 70, { m: 24, bg: '#fecdd3' }, 70);
const CURAJ = rand([['r', '🌬️', 'respir adânc'], ['m', '🤝', 'țin mâna cuiva'], ['p', '👀', 'privesc în altă parte']], 150, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi vorbim despre vaccinuri și despre cum ne apără ele de unele boli.' },
  { c: 'C', poza: 'gandeste', t: 'Mama zice că mergem la medic pentru un vaccin. Mie îmi cam e teamă. De ce trebuie să-l fac?' },
  { c: 'B', poza: 'arata', t: 'E firesc să te întrebi. Când înțelegem cum lucrează vaccinul, teama se face mai mică. Hai să aflăm împreună!', s: { obiecte: [{ k: 'sc', e: '🛡️', x: 312, y: 150, m: 140 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Unele boli sunt aduse de microbi foarte mici. Corpul nostru are o apărare a lui, ca o armată de soldați mici, care luptă cu microbii.', s: { obiecte: rand([['m', '🦠', 'microbii'], ['s', '💂', 'apărarea corpului']], 150, { m: 120 }) } },
  { c: 'B', poza: 'arata', t: 'Când un microb nou intră în corp, apărarea are nevoie de timp ca să-l cunoască. Până atunci, microbul ne poate îmbolnăvi.', s: { obiecte: [{ k: 'm', e: '🦠', x: 200, y: 150, m: 110 }, { k: 'q', e: '❓', x: 420, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Cine luptă cu microbii în corpul nostru?', var: ['apărarea corpului', 'stomacul plin', 'oasele'], corect: 'apărarea corpului', bine: 'Corect! Corpul are o apărare care luptă cu microbii.', rau: 'Corpul are o apărare a lui, ca o armată mică, care luptă cu microbii.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Vaccinul este ca un antrenament pentru apărarea corpului. El îi arată corpului cum arată un microb, dar într-o formă slăbită sau doar o bucățică din el. Așa, nu facem boala.', s: { obiecte: cu(PASII, 'v1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Corpul învață să recunoască microbul și pregătește armele potrivite. Apoi ține minte. Dacă microbul adevărat vine vreodată, apărarea îl recunoaște repede și îl învinge.', s: { obiecte: cu(PASII, ['v2', 'v3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum ne ajută un vaccin?', var: ['învață corpul să se apere de un microb', 'ne vindecă de orice boală', 'ne face mai înalți'], corect: 'învață corpul să se apere de un microb', bine: 'Bravo! Vaccinul este un antrenament pentru apărarea corpului.', rau: 'Vaccinul nu vindecă orice boală. El învață corpul să recunoască un anumit microb și să se apere de el.' }, s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Fiecare vaccin ne apără de o anumită boală. Copiii primesc vaccinuri, de exemplu, împotriva rujeolei, numită și pojar, a oreionului, a tetanosului sau a tusei convulsive.', s: { obiecte: BOLI } },
  { c: 'B', poza: 'arata', t: 'Primul vaccin a fost făcut acum mai bine de două sute de ani, de un medic englez, Edward Jenner. Datorită vaccinării, o boală grea, variola, a dispărut de pe tot Pământul.', s: { obiecte: [{ k: 'g', e: '🌍', x: 312, y: 140, m: 130 }, et('va', 'variola a dispărut', 312, 290, '#bbf7d0', 26)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Medicii au stabilit un calendar al vaccinărilor: ce vaccin se face și la ce vârstă. Unele se fac când suntem bebeluși, altele mai târziu. Unele se repetă, ca apărarea să rămână puternică.', s: { obiecte: [{ k: 'cal', e: '📅', x: 200, y: 150, m: 120 }, { k: 'carnet', e: '📘', x: 420, y: 150, m: 120, l: 'carnetul de vaccinări' }] } },
  { c: 'B', poza: 'arata', t: 'Vaccinul îl face medicul sau asistenta, de obicei printr-o înțepătură scurtă în braț. Apoi brațul poate să te doară puțin o zi sau două. Dacă nu te simți bine, spune-le părinților.', s: { obiecte: rand([['d', '🧑‍⚕️', 'medicul'], ['b', '💪', 'brațul'], ['p', '🗣️', 'spun părinților']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă tot mi-e frică de înțepătură?' },
  { c: 'B', poza: 'arata', t: 'Mulți copii, și chiar adulți, simt teama asta. Te ajută să respiri adânc, să ții de mână un părinte și să privești în altă parte. Înțepătura durează doar o clipă.', s: { obiecte: CURAJ } },
  { c: 'B', q: { text: 'Ce te ajută să ai curaj la vaccin?', var: ['să respiri adânc și să ții mâna cuiva', 'să fugi din cabinet', 'să țipi cât poți de tare'], corect: 'să respiri adânc și să ții mâna cuiva', bine: 'Perfect! Respirația adâncă te liniștește.', rau: 'Fuga și țipetele fac teama mai mare. Respirația adâncă și o mână prietenă te liniștesc.' }, s: { obiecte: CURAJ } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Vaccinul te apără pe tine, dar îi ajută și pe ceilalți. Când mulți oameni sunt vaccinați, microbul nu mai are la cine să treacă și se oprește.', s: { obiecte: [{ k: 'o1', e: '🧒', x: 120, y: 150, m: 80 }, { k: 'o2', e: '👧', x: 245, y: 150, m: 80 }, { k: 'o3', e: '👶', x: 370, y: 150, m: 80, lumina: true }, { k: 'o4', e: '👵', x: 500, y: 150, m: 80 }, et('sc', '🛡️ ne apărăm unii pe alții', 312, 290, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Așa sunt apărați și bebelușii prea mici pentru unele vaccinuri, dar și oamenii care sunt bolnavi și nu pot fi vaccinați.' },
  { c: 'B', q: { text: 'Pe cine apără vaccinul tău?', var: ['pe tine și pe cei din jur', 'doar pe medic', 'pe nimeni'], corect: 'pe tine și pe cei din jur', bine: 'Corect! Vaccinându-ne, ne apărăm unii pe alții.', rau: 'Vaccinul te apără pe tine și oprește microbul să treacă la alții, de exemplu la bebeluși.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: acasă, roagă un părinte să-ți arate carnetul tău de vaccinări. Uitați-vă împreună ce vaccinuri ai primit de când erai bebeluș. Poți întreba și medicul de familie ce urmează.', s: { obiecte: [{ k: 'carnet', e: '📘', x: 312, y: 150, m: 140, l: 'carnetul meu' }] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Vaccinul e un antrenament pentru corpul meu. Acum îmi e mai puțin teamă.' },
  { c: 'B', q: { text: 'Cine stabilește ce vaccinuri primești și când?', var: ['medicii', 'colegii de clasă', 'eu singur'], corect: 'medicii', bine: 'Bravo! Medicii știu ce vaccin e potrivit și la ce vârstă.', rau: 'Calendarul vaccinărilor îl stabilesc medicii. Părinții și medicul de familie au grijă de el.' } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: vaccinul este un scut pentru tine și pentru cei din jur.', s: { obiecte: [], card: { titlu: '⭐ Vaccinările', randuri: ['Vaccinul învață corpul să se apere de un microb', 'Medicii stabilesc ce vaccin facem și când', 'La vaccin: respir adânc, înțepătura trece repede', 'Vaccinați, ne apărăm unii pe alții'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Vaccinul este un antrenament pentru apărarea corpului: corpul învață să recunoască un microb și ține minte.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('💉 Vaccinul este ca...', 'un antrenament pentru apărarea corpului', ['o bomboană', 'un medicament pentru febră']),
    e('După vaccin, corpul...', 'ține minte microbul', ['uită tot', 'se îmbolnăvește grav']),
    e('Vaccinul conține...', 'un microb slăbit sau o bucățică din el', ['zahăr', 'vitamine pentru păr']),
    e('Pojarul se mai numește...', 'rujeolă', ['gripă', 'răceală'], 'Rujeola și pojarul sunt aceeași boală. Ne apără de ea un vaccin.'),
    e('Cine face vaccinul?', 'medicul sau asistenta', ['un coleg', 'vânzătorul'], 'Vaccinul îl face doar medicul sau asistenta.'),
    e('📘 Vaccinurile primite sunt scrise în...', 'carnetul de vaccinări', ['caietul de teme', 'jurnalul clasei']),
    e('După vaccin, brațul poate...', 'să doară puțin o zi sau două', ['să crească mai mare', 'să se coloreze în verde'], 'E normal ca brațul să doară puțin. Dacă nu te simți bine, spune părinților.'),
    e('Când mulți oameni sunt vaccinați...', 'microbul nu mai are la cine să treacă', ['microbul devine mai puternic', 'nu se schimbă nimic']),
    e('Datorită vaccinării, variola...', 'a dispărut de pe Pământ', ['a devenit mai frecventă', 'a ajuns pe Lună'], 'Variola a dispărut de pe tot Pământul datorită vaccinării.'),
    e('Ți-e teamă de înțepătură. Ce faci?', 'respir adânc', ['fug', 'mă ascund sub masă'], 'Respirația adâncă și o mână prietenă te ajută. Înțepătura durează o clipă.'),
  ];
}
