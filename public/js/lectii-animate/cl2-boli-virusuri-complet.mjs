// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Bolile provocate de virusuri, pe larg: apărarea corpului
// („paznicii”), cum intră virusul și se înmulțește, răceala și gripa (prin ce se deosebesc), febra și termometrul (îl folosește un
// adult); exersăm: obiceiuri care ne apără și obiceiuri care ne îmbolnăvesc, sticla și tacâmurile proprii, somnul și hrana care
// ajută apărarea, vaccinul (îl face medicul, cu acordul părinților); capcanele (răceala nu o aduce frigul, ci virusul; medicamentele
// nu sunt bomboane; nu mergem bolnavi la școală); aplicăm: semnele când spunem imediat unui adult, probleme cu elevii absenți și
// minutele de aerisire. Fără sfaturi de tratament: când suntem bolnavi, spunem unui adult, iar adultul merge cu noi la medic. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-boli-virusuri-complet', baza: 'cl2-boli-virusuri', titlu: 'Virusurile: cum ne ferim și cum ne îngrijim', icon: '🤧', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-boli-virusuri'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });

const PAZNICI = [{ k: 'pz', e: '🛡️', l: 'apărarea corpului', x: 200, y: 150, m: 110 }, { k: 'vi', e: '🦠', l: 'virusul', x: 430, y: 150, m: 90 }];
const BOLI = [
  et('hr', 'RĂCEALA', 160, 60, '#bfdbfe', 26), et('hg', 'GRIPA', 464, 60, '#fecaca', 26),
  et('r1', '🤧 nas care curge, strănut', 160, 140, '#f8fafc'), et('r2', 'puțină durere în gât', 160, 210, '#f8fafc'), et('r3', 'de obicei, mai ușoară', 160, 280, '#f8fafc'),
];
const GRIPA = [
  et('g1', '🤒 febră mare, vine brusc', 464, 140, '#f8fafc'), et('g2', 'dureri de cap și de mușchi', 464, 210, '#f8fafc'), et('g3', 'oboseală mare, stăm în pat', 464, 280, '#f8fafc'),
];
// obiceiuri: întâi toate pe galben, apoi verde (ne apără) și roșu (ne îmbolnăvesc)
const OBICEIURI = [
  ['o1', '🧼 mă spăl pe mâini', 160, 90, true], ['o2', '💪 strănut în cot', 160, 170, true], ['o3', '🪟 aerisim clasa', 160, 250, true],
  ['o4', '🥤 beau din sticla colegului', 464, 90, false], ['o5', '👀 îmi frec ochii cu mâna murdară', 464, 170, false], ['o6', '🛌 dorm bine noaptea', 464, 250, true],
];
const obiceiuri = (colorat) => OBICEIURI.map(([k, w, x, y, bun]) => et(k, w, x, y, colorat ? (bun ? '#bbf7d0' : '#fecaca') : '#fde68a', 20));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm pe larg despre răceală și gripă: cum lucrează virusurile, cum se apără corpul și ce facem ca să ne ferim.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că virusurile trec prin strănut. Dar de ce unii copii se îmbolnăvesc, iar alții nu?' },
  { c: 'B', poza: 'arata', t: 'Bună întrebare! Corpul are o apărare, ca niște paznici. Când intră un virus, paznicii luptă cu el. Dacă paznicii sunt puternici, uneori nici nu ne îmbolnăvim.', s: { obiecte: PAZNICI } },
  { c: 'B', q: { text: 'Pe unde intră virusurile în corp?', var: ['nas, gură, ochi', 'prin unghii', 'prin păr'], corect: 'nas, gură, ochi', bine: 'Bravo! Virusurile intră pe nas, pe gură și prin ochi. De aceea nu ne atingem fața cu mâinile nespălate.', rau: 'Virusurile intră pe nas, pe gură și prin ochi, de pe mâinile murdare sau din picăturile de strănut.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Un virus nu se poate înmulți singur. Are nevoie de un corp. Odată intrat, face foarte repede multe virusuri noi.', s: { obiecte: [{ k: 'vi', e: '🦠', x: 90, y: 150, m: 70 }, { k: 'sg', w: '➜', m: 40, x: 180, y: 150 }, ...rand([['v1', '🦠'], ['v2', '🦠'], ['v3', '🦠'], ['v4', '🦠'], ['v5', '🦠']], 150, { m: 50 }).map((o, i) => ({ ...o, x: 260 + i * 70 }))] } },
  { c: 'B', poza: 'arata', t: 'Atunci apar semnele bolii. La răceală ne curge nasul, strănutăm și ne doare puțin gâtul. Răceala este de obicei mai ușoară și trece în câteva zile.', s: { obiecte: BOLI } },
  { c: 'B', poza: 'arata', t: 'Gripa este mai puternică. Vine brusc, cu febră mare, dureri de cap și de mușchi și oboseală mare. Cu gripă stăm în pat mai multe zile.', s: { obiecte: [...BOLI, ...GRIPA] } },
  { c: 'B', q: { text: 'Care boală vine brusc, cu febră mare și dureri de mușchi?', var: ['gripa', 'răceala'], corect: 'gripa', bine: 'Corect! Gripa vine brusc și e mai puternică decât răceala.', rau: 'Febra mare, durerile de mușchi și oboseala mare sunt semnele gripei. Răceala e de obicei mai ușoară.' } },
  { c: 'B', poza: 'arata', t: 'Ce este febra? Temperatura obișnuită a corpului este cam treizeci și șase, treizeci și șapte de grade. Când trece de treizeci și opt de grade, spunem că avem febră.', s: { obiecte: [{ k: 'te', e: '🌡️', l: 'termometrul', x: 140, y: 150, m: 100 }], creta: ['temperatura obișnuită: cam 36 – 37 de grade', 'febră: peste 38 de grade'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Febra arată că paznicii corpului luptă cu virusul. Temperatura o măsoară un adult, cu termometrul. Dacă ne simțim fierbinți, îi spunem imediat unui adult.' },
  { c: 'B', q: { text: 'Termometrul arată 39 de grade. Ce înseamnă?', rostit: 'Termometrul arată treizeci și nouă de grade. Ce înseamnă?', var: ['avem febră', 'suntem sănătoși'], corect: 'avem febră', bine: 'Bravo! Treizeci și nouă e peste treizeci și opt, deci avem febră. Adultul hotărăște cum mergem mai departe, de obicei la medic.', rau: 'Treizeci și nouă de grade este peste treizeci și opt, deci avem febră. Îi spunem unui adult.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Iată șase obiceiuri. Spune-mi care ne apără de virusuri și care ne îmbolnăvesc.', s: { obiecte: obiceiuri(false), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Spălatul pe mâini, strănutul în cot, aerisirea și somnul bun ne apără. Sticla colegului și ochii frecați cu mâna murdară ne îmbolnăvesc.', s: { obiecte: obiceiuri(true) } },
  { c: 'B', poza: 'bucuros', t: 'Exact! De ce sticla colegului? Pe marginea ei rămân picături de salivă, cu virusuri. Fiecare bea din sticla lui și mănâncă cu tacâmurile lui.' },
  { c: 'B', q: { text: 'Ce îi face mai puternici pe paznicii corpului?', var: ['somn și legume', 'dulciuri și ecrane', 'stat în casă'], corect: 'somn și legume', bine: 'Corect! Somnul bun, fructele și legumele și mișcarea îi ajută pe paznicii corpului.', rau: 'Paznicii corpului sunt mai puternici când dormim bine, mâncăm fructe și legume și ne mișcăm.' } },
  { c: 'B', poza: 'arata', t: 'Și vaccinul îi ajută pe paznici. Le arată dinainte cum arată un virus, ca să-l recunoască repede. Vaccinul îl face doar medicul sau asistenta, cu acordul părinților.', s: { obiecte: [{ k: 'va', e: '💉', l: 'vaccinul', x: 200, y: 150, m: 90 }, { k: 'pz', e: '🛡️', l: 'paznicii învață', x: 424, y: 150, m: 90 }] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: frigul. Mulți spun că răcim de la frig. Dar răceala o provoacă virusurile. Iarna stăm mai mult în camere închise, aproape unii de alții, și virusurile trec mai ușor.', s: { obiecte: [{ k: 'fr', e: '❄️', l: 'frigul', x: 200, y: 150, m: 90 }, { k: 'vi', e: '🦠', l: 'virusul', x: 424, y: 150, m: 90 }] } },
  { c: 'B', q: { text: 'Ce provoacă răceala?', var: ['virusurile', 'zăpada', 'înghețata'], corect: 'virusurile', bine: 'Bravo! Răceala o provoacă virusurile. Iarna ne îmbrăcăm totuși gros, ca să nu ne fie frig.', rau: 'Răceala o provoacă virusurile, care trec de la un om la altul. Zăpada și înghețata nu aduc virusul.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: medicamentele. Unele au gust dulce sau seamănă cu bomboanele. Nu luăm niciodată singuri medicamente, nici pe ale fraților. Doar un adult ni le dă, așa cum a spus medicul.', s: { obiecte: [{ k: 'pi', e: '💊', l: 'nu sunt bomboane', x: 200, y: 150, m: 90 }, et('ad', 'doar de la un adult', 430, 150, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Pe masă e o cutie cu pastile colorate. Ce faci?', var: ['spun unui adult', 'gust una', 'le dau colegilor'], corect: 'spun unui adult', bine: 'Corect! Nu le atingem și îi spunem unui adult.', rau: 'Pastilele nu se gustă și nu se împart. Le lăsăm acolo și îi spunem unui adult.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: mergem bolnavi la școală, ca să nu pierdem lecțiile. Așa îi îmbolnăvim pe colegi! Stăm acasă până ne facem bine, iar părinții și medicul hotărăsc când ne întoarcem.', s: { obiecte: [{ k: 'ca', e: '🏠', l: 'acasă, odihnă', x: 312, y: 150, m: 110 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Unele semne sunt importante. Dacă respirăm greu, dacă avem febră mare sau dacă ne simțim foarte rău, îi spunem imediat unui adult. Adultul hotărăște dacă mergem la medic.', s: { obiecte: [et('s1', 'respir greu', 160, 110, '#fecaca'), et('s2', '🤒 febră mare', 464, 110, '#fecaca'), et('s3', '🗣️ spun imediat unui adult', 312, 230, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'O problemă. În clasa a doua B sunt douăzeci și cinci de elevi. Azi, patru sunt acasă, răciți. Câți elevi sunt la școală?', s: { obiecte: [{ k: 'sc', e: '🏫', l: '25 de elevi', x: 200, y: 120, m: 90 }, { k: 'ca', e: '🏠', l: '4 acasă', x: 424, y: 120, m: 90 }], creta: ['25 − 4 = ?'], cretaY: 270 } },
  { c: 'B', q: { text: '25 − 4 = ?', rostit: 'Douăzeci și cinci minus patru. Câți elevi sunt la școală?', var: [21, 29, 20], corect: 21, bine: 'Bravo! Douăzeci și cinci minus patru egal douăzeci și unu de elevi.', rau: 'Din cei douăzeci și cinci de elevi scădem cei patru de acasă: douăzeci și unu.' } },
  { c: 'B', poza: 'arata', t: 'Doamna învățătoare aerisește clasa în fiecare pauză. Azi au fost patru pauze, iar fereastra a stat deschisă câte cinci minute. Cât timp a stat deschisă în total?', s: { obiecte: rand([['f1', '🪟'], ['f2', '🪟'], ['f3', '🪟'], ['f4', '🪟']], 120, { m: 70 }), creta: ['4 × 5 = ?'], cretaY: 270 } },
  { c: 'B', q: { text: '4 × 5 = ?', rostit: 'Patru pauze, câte cinci minute. Patru ori cinci, cât fac?', var: [20, 9, 25], corect: 20, bine: 'Corect! Patru ori cinci egal douăzeci de minute de aer proaspăt.', rau: 'De patru ori câte cinci minute: cinci, zece, cincisprezece, douăzeci. Douăzeci de minute.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu: îi ajut pe paznicii corpului, strănut în cot și, când mă simt rău, spun unui adult.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ne apărăm de virusuri.', s: { obiecte: [], card: { titlu: '⭐ Ne apărăm de virusuri', randuri: ['Răceala și gripa sunt provocate de virusuri.', 'Gripa: febră mare, dureri, oboseală. Răceala e mai ușoară.', 'Ne apărăm: mâini spălate, strănut în cot, aerisire, somn bun.', 'Fiecare bea din sticla lui și mănâncă cu tacâmurile lui.', 'Bolnavi: spunem unui adult, stăm acasă, medicamente doar de la un adult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Virusurile trec prin picături și mâini murdare. Ne spălăm pe mâini, strănutăm în cot, aerisim, iar când suntem bolnavi spunem unui adult.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce provoacă gripa?', null, 'un virus', ['frigul', 'apa'], 'Gripa și răceala sunt boli provocate de virusuri.'),
    b('Din ce sticlă bem apă?', null, 'din sticla mea', ['din sticla colegului', 'din orice sticlă'], 'Pe marginea sticlei rămân picături de salivă.'),
    b('Cine ne măsoară temperatura?', null, 'un adult', ['un coleg', 'nimeni']),
    // mediu
    e('Care boală vine brusc, cu febră mare?', null, 'gripa', ['răceala ușoară', 'o zgârietură']),
    e('Termometrul arată 36 de grade. Ce înseamnă?', 'Termometrul arată treizeci și șase de grade. Ce înseamnă?', 'temperatură obișnuită', ['febră mare', 'gripă sigur'], 'Avem febră când temperatura trece de treizeci și opt de grade.'),
    e('Ce face vaccinul?', null, 'pregătește apărarea corpului', ['vindecă un genunchi', 'înlocuiește somnul'], 'Vaccinul le arată paznicilor corpului cum arată virusul.'),
    // de gândire
    e('În clasă sunt 24 de elevi. 6 sunt acasă, bolnavi. Câți sunt la școală?', 'În clasă sunt douăzeci și patru de elevi. Șase sunt acasă, bolnavi. Câți sunt la școală?', 18, [30, 16], 'Din toți elevii scădem pe cei de acasă.'),
    e('Fratele mic găsește o sticluță de sirop. Ce faci?', null, 'chem un adult', ['îi dau o lingură', 'gust și eu'], 'Medicamentele le dă doar un adult.'),
  ];
}
