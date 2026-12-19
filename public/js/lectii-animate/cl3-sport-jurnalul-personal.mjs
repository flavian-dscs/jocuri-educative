// Educație fizică, clasa a III-a: Jurnalul de sănătate: cum măsurăm înălțimea și greutatea, cum luăm pulsul
// (în repaus și după efort, jumătate de minut ori doi), cum numărăm respirațiile și cum ținem jurnalul. Profesor: Iepu.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-jurnalul-personal', titlu: 'Jurnalul meu de sănătate', icon: '📓', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-jurnalul-personal'] };
export const CAPITOLE = ['Pornim', 'Înălțimea și greutatea', 'Pulsul și respirația', 'Jurnalul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const COLX = [0, 1, 2, 3, 4, 5].map((i) => 57 + i * 102);
const CAPT = ['data', 'înălțime', 'greutate', 'puls repaus', 'puls efort', 'respirații'];
const RAND1 = ['1 oct', '134 cm', '30 kg', '84', '132', '22'];
const RAND2 = ['1 ian', '135 cm', '31 kg', '82', '126', '21'];
const tabel = (n, lum) => [
  ...CAPT.map((w, i) => et(`h${i}`, w, COLX[i], 80, '#bfdbfe', 15)),
  ...[RAND1, RAND2].slice(0, n).flatMap((r, j) => r.map((w, i) => ({ ...et(`r${j}${i}`, w, COLX[i], 160 + j * 80, '#ffffff', 18), ...(lum === i ? { lumina: true } : {}) }))),
];
const INALTIME = [{ k: 'om', e: '🧍', m: 150, x: 200, y: 200 }, { k: 'carte', e: '📘', m: 44, x: 210, y: 92 }, ...[['i1', 'dimineața, fără pantofi'], ['i2', 'călcâiele lipite de perete'], ['i3', 'o carte pe creștet, un semn'], ['i4', 'măsurăm cu ruleta']].map(([k, w], i) => et(k, w, 450, 80 + i * 76, '#bbf7d0', 20))];
const PULS = [{ k: 'inima', e: '🫀', m: 90, x: 312, y: 90 }, et('pu1', 'arătătorul și mijlociul, pe încheietură', 312, 200, '#fecdd3', 22), et('pu2', 'numărăm 30 de secunde, apoi × 2', 312, 280, '#fef9c3', 22)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Sportivii adevărați își notează cum cresc și cum le răspunde corpul la efort. Azi îți faci și tu un jurnal de sănătate, pentru înălțime, greutate, puls și respirație.', s: { obiecte: tabel(0) } },
  { c: 'B', poza: 'arata', t: 'Jurnalul e un caiet doar al tău. Îl completezi acasă, cu un părinte, o dată pe lună. Nu te compari cu colegii, pentru că fiecare copil crește în ritmul lui.', s: { obiecte: [{ k: 'caiet', e: '📓', m: 130, x: 312, y: 170 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Înălțimea: dimineața, fără pantofi, stai cu spatele și cu călcâiele lipite de un perete, privind înainte. Adultul pune o carte pe creștetul tău, face un semn mic cu creionul și măsoară cu ruleta de la podea la semn.', s: { obiecte: INALTIME } },
  { c: 'C', poza: 'gandeste', t: 'De ce tocmai dimineața?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că dimineața, după somn, suntem puțin mai înalți decât seara! Peste zi, coloana se strânge un pic. Ca să comparăm corect, măsurăm mereu la aceeași oră.' },
  { c: 'B', poza: 'arata', t: 'Greutatea: punem cântarul pe o podea tare, nu pe covor. Ne cântărim dimineața, înainte de micul dejun, cu aceleași haine ușoare, și notăm numărul de kilograme.', s: { obiecte: rand([['k1', '⚖️', 'pe podea tare'], ['k2', '🌅', 'dimineața'], ['k3', '👕', 'aceleași haine']], 150, { m: 76 }) } },
  { c: 'B', q: { text: 'De ce măsurăm înălțimea mereu la aceeași oră?', var: ['ca să comparăm corect', 'ca să creștem', 'ca să terminăm repede'], corect: 'ca să comparăm corect', bine: 'Corect! Seara suntem puțin mai scunzi, așa că măsurăm mereu dimineața.', rau: 'Înălțimea se schimbă puțin peste zi. Ca să comparăm corect, măsurăm la aceeași oră.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pulsul ne arată cât de repede bate inima. Îl găsim la încheietura mâinii, în partea degetului mare. Punem acolo vârful degetului arătător și al celui mijlociu și apăsăm ușor.', s: { obiecte: PULS.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Nu folosim degetul mare, pentru că bate și el și ne încurcă. Un adult urmărește ceasul, iar noi numărăm bătăile timp de jumătate de minut. Apoi dublăm numărul și aflăm pulsul pe un minut.', s: { obiecte: PULS } },
  { c: 'B', q: { text: 'Ai numărat 45 de bătăi în 30 de secunde. Care e pulsul pe un minut?', rostit: 'Ai numărat patruzeci și cinci de bătăi în jumătate de minut. Care e pulsul pe un minut?', var: [90, 80, 45], corect: 90, bine: 'Bravo! Patruzeci și cinci ori doi fac nouăzeci de bătăi pe minut.', rau: 'Dublăm: patruzeci și cinci ori doi fac nouăzeci.' }, s: { obiecte: PULS, creta: ['45 × 2 = ?'], cretaY: 360 } },
  { c: 'B', poza: 'arata', t: 'În repaus, la vârsta ta, inima bate cam între șaptezeci și o sută zece ori pe minut. După efort, pulsul crește mult. Cu cât revine mai repede la normal, cu atât inima e mai antrenată.', s: { creta: [], obiecte: [et('n1', 'în repaus: cam 70–110 pe minut', 312, 130, '#bbf7d0', 24), et('n2', 'după efort: mult mai mare', 312, 230, '#fecdd3', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să-mi măsor pulsul și după ce fac genuflexiuni?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Așa vezi cât crește. Măsori în repaus, apoi imediat după un minut de genuflexiuni, apoi după două minute de odihnă. Notezi toate cele trei numere.', s: { obiecte: rand([['m1', '🧘', 'în repaus'], ['m2', '🏋️', 'după efort'], ['m3', '⏱️', 'după odihnă']], 150, { m: 76 }) } },
  { c: 'B', q: { text: 'Ce se întâmplă cu pulsul după efort?', var: ['crește', 'scade', 'dispare'], corect: 'crește', bine: 'Corect! În efort, inima bate mai repede ca să ducă sânge mușchilor.', rau: 'După efort, pulsul crește. Apoi, la odihnă, revine încet.' } },
  { c: 'B', poza: 'arata', t: 'Respirațiile le numărăm privind pieptul sau cu palma pe burtă. O inspirație și o expirație fac împreună o respirație. În repaus, la vârsta ta, sunt cam între optsprezece și treizeci pe minut.', s: { obiecte: [{ k: 'resp', e: '😮‍💨', m: 100, x: 312, y: 110 }, et('re1', 'inspir + expir = o respirație', 312, 240, '#bfdbfe', 24)] } },
  { c: 'B', poza: 'arata', t: 'E mai bine să numere un adult, fără să știi exact când. Când ne gândim la respirație, o schimbăm fără să vrem.' },
  { c: 'B', q: { text: 'Ce înseamnă o respirație?', var: ['o inspirație și o expirație', 'doar o inspirație', 'un minut'], corect: 'o inspirație și o expirație', bine: 'Bravo! Aerul intră și iese: asta e o respirație.', rau: 'O respirație înseamnă o inspirație și o expirație, împreună.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Uite cum arată o pagină de jurnal. Pe fiecare rând scrii data și cele cinci măsurători. După câteva luni vezi cum ai crescut și cum s-a antrenat inima.', s: { obiecte: tabel(2) } },
  { c: 'B', q: { text: 'În tabel, cu cât a crescut copilul din octombrie până în ianuarie?', var: ['un centimetru', 'zece centimetri', 'deloc'], corect: 'un centimetru', bine: 'Corect! De la o sută treizeci și patru la o sută treizeci și cinci de centimetri.', rau: 'Citim coloana înălțimii: o sută treizeci și patru, apoi o sută treizeci și cinci. A crescut un centimetru.' }, s: { obiecte: tabel(2, 1) } },
  { c: 'B', poza: 'bucuros', t: 'Jurnalul îl arăți părinților și medicului de familie, la control. Nu e o întrecere cu colegii. E povestea corpului tău, scrisă de tine.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: măsurăm la aceeași oră, pulsul îl luăm cu două degete, iar jurnalul e doar al tău.', s: { obiecte: [], card: { titlu: '⭐ Jurnalul de sănătate', randuri: ['Înălțimea: dimineața, lipit de perete, fără pantofi', 'Greutatea: dimineața, pe podea tare, cu aceleași haine', 'Pulsul: două degete pe încheietură, numărăm o jumătate de minut, apoi dublăm', 'Respirația: o inspirație și o expirație; numără un adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Măsurăm înălțimea și greutatea dimineața, la aceeași oră. Pulsul îl luăm cu arătătorul și mijlociul, numărăm jumătate de minut și dublăm. O respirație e o inspirație și o expirație.' });
  return [
    e('Cu ce degete luăm pulsul?', null, 'arătătorul și mijlociul', ['degetul mare', 'degetul mic']),
    e('Ai numărat 40 de bătăi în 30 de secunde. Pulsul pe minut este...', 'Ai numărat patruzeci de bătăi în jumătate de minut. Cât e pulsul pe un minut?', 80, [70, 40]),
    e('Unde punem cântarul?', null, 'pe podea tare', ['pe covor', 'pe pat']),
    e('Când suntem puțin mai înalți?', null, 'dimineața', ['seara', 'la prânz']),
    e('Cui arătăm jurnalul de sănătate?', null, 'părinților și medicului', ['tuturor colegilor', 'nimănui, niciodată']),
    e('După două minute de odihnă, pulsul...', null, 'scade', ['crește', 'se oprește']),
  ];
}
