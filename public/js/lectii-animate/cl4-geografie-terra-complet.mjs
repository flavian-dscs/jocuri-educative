// Geografie, clasa a IV-a (varianta Completă): Terra – planeta noastră, pe larg. O planetă a Sistemului Solar (a treia de la
// Soare, la cam 150 de milioane de km, cu Luna); forma (aproape o sferă, turtită la poli) și dovezile ei (fotografiile din
// spațiu, corabia care dispare la orizont, prima călătorie în jurul lumii); globul geografic; mărimea (cam 40 000 km la
// Ecuator, raza de cam 6 370 km), apa – peste două treimi; axa, polii, Ecuatorul, emisferele, paralelele (România pe paralela
// de 45°); rotația (cam 24 de ore, de la vest spre est, ziua și noaptea) și revoluția (365 de zile și aproape 6 ore, anul
// bisect, anotimpurile – din cauza axei înclinate). Exersăm: socotim. Capcane: Soarele nu se învârte în jurul Pământului,
// anotimpurile nu vin din apropierea de Soare, liniile sunt închipuite. Aplicăm: câte drumuri în jurul Soarelui ai făcut.
// Varianta De bază: cl4-geografie-terra. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-terra-complet', baza: 'cl4-geografie-terra', titlu: 'Terra: formă, mărime, mișcări', icon: '🌍', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-geografie-terra'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

const glob = ({ axa = false, ecuator = true, emisfere = false, paralele = false, inclinat = false } = {}) => svg(`<g transform="rotate(${inclinat ? 23 : 0} 150 150)"><circle cx="150" cy="150" r="120" fill="#3b82f6"/>
${emisfere ? '<path d="M30 150 A120 120 0 0 1 270 150 Z" fill="#93c5fd" opacity="0.7"/>' : ''}
<path d="M95 70 q30 -20 55 0 q10 30 -15 45 q-25 10 -40 -15 z" fill="#4ade80"/><path d="M165 95 q40 -10 60 20 q-5 35 -35 30 q-30 -10 -25 -50 z" fill="#4ade80"/><path d="M120 180 q25 -5 35 25 q-5 40 -25 45 q-20 -25 -10 -70 z" fill="#4ade80"/>
${paralele ? '<ellipse cx="150" cy="65" rx="85" ry="10" fill="none" stroke="#fde68a" stroke-width="3"/><ellipse cx="150" cy="235" rx="85" ry="10" fill="none" stroke="#fde68a" stroke-width="3"/>' : ''}
${ecuator ? '<ellipse cx="150" cy="150" rx="120" ry="14" fill="none" stroke="#ef4444" stroke-width="4"/>' : ''}
${axa ? '<line x1="150" y1="5" x2="150" y2="295" stroke="#fff8dc" stroke-width="4" stroke-dasharray="10 7"/>' : ''}</g>`, 300, 300);
const GLOB = (o, x = 312, y = 180, m = 260) => ({ k: 'glob', img: glob(o), x, y, m, h: m });
const DOVEZI = [ob('d1', '📸', 'fotografii din spațiu', 110, 120, 66), ob('d2', '⛵', 'corabia dispare încet la orizont', 312, 120, 66), ob('d3', '🧭', 'prima călătorie în jurul lumii', 514, 120, 66), et('d4', 'toate arată: Terra este rotundă', 312, 270, '#fde68a', 22)];
// trei poziții ale aceleiași corăbii: cu cât e mai departe, cu atât se ascunde mai mult după curbura apei (apa e desenată peste ele)
const CORABIA = '<path d="M-30 0 L30 0 L20 14 L-20 14 Z" fill="#92400e"/><line x1="0" y1="0" x2="0" y2="-50" stroke="#fff8dc" stroke-width="3"/><path d="M2 -48 L28 -8 L2 -8 Z" fill="#fff8dc"/>';
const CORABIE = svg(`<g transform="translate(150 194) rotate(-10)">${CORABIA}</g><g transform="translate(380 212) rotate(6)">${CORABIA}</g><g transform="translate(520 262) rotate(15)">${CORABIA}</g>
<path d="M0 260 Q300 150 600 260 L600 300 L0 300 Z" fill="#1d4ed8"/>`, 600, 300);
const VAPOR = [{ k: 'cor', img: CORABIE, x: 312, y: 170, m: 560, h: 280 }, et('v1', 'întâi dispare corpul corabiei, la urmă vârful catargului', 312, 330, '#fde68a', 16)];
const MARIME = [GLOB({}, 160, 180, 220), et('m1', '≈ 40 000 km la Ecuator', 450, 80, '#fde68a', 18), et('m2', 'raza: ≈ 6 370 km', 450, 140, '#fef3c7', 18), et('m3', 'peste 2/3: apă 💧', 450, 200, '#bfdbfe', 18), et('m4', '≈ 150 milioane km până la Soare', 450, 260, '#fef3c7', 15)];
const POLI = [GLOB({ axa: true }), et('pn', 'Polul Nord', 312, 30, '#e0f2fe', 17), et('ps', 'Polul Sud', 312, 330, '#e0f2fe', 17), et('ax', '┆ axa', 470, 90, '#fff8dc', 16), et('ec', 'Ecuatorul: 0°', 530, 180, '#fecaca', 17)];
const EMISFERE = [GLOB({ emisfere: true }), et('en', 'emisfera nordică 🇷🇴', 520, 110, '#bfdbfe', 17), et('es', 'emisfera sudică', 520, 250, '#e0f2fe', 17), et('ec', 'Ecuatorul', 100, 180, '#fecaca', 17)];
const PARALELE = [GLOB({ paralele: true }), et('p1', 'paralele: cercuri paralele cu Ecuatorul', 312, 25, '#fde68a', 17), et('p2', 'România: paralela de 45°', 520, 100, '#bfdbfe', 16), et('ec', 'Ecuatorul: 0°', 530, 180, '#fecaca', 17), et('p3', 'polii: 90°', 100, 60, '#e0f2fe', 16)];
const ROTATIE = [GLOB({ axa: true }, 200, 180, 220), ob('r1', '🔄', 'rotația: în jurul axei', 470, 90, 60), et('r2', 'cam 24 de ore = o zi', 470, 180, '#fde68a', 19), et('r3', 'de la vest spre est', 470, 230, '#fef3c7', 19), et('r4', 'ziua și noaptea', 470, 280, '#fef3c7', 19)];
const REVOLUTIE = [ob('soare', '☀️', 'Soarele', 312, 180, 90), { k: 'orb', w: '◯', x: 312, y: 180, m: 300, c: '#fef9c3' }, ob('pam', '🌍', '', 470, 120, 44), et('v1', 'revoluția: 365 de zile și aproape 6 ore = un an', 312, 330, '#fde68a', 17)];
const INCLINAT = [GLOB({ axa: true, inclinat: true }, 200, 180, 240), et('i1', 'axa este înclinată', 470, 110, '#fde68a', 19), et('i2', '→ anotimpurile', 470, 170, '#fef3c7', 19), et('i3', '🌸 ☀️ 🍂 ❄️', 470, 240, '#fef3c7', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc, modelul micșorat al planetei noastre, Terra. Azi o cercetăm ca un geograf: ce formă are, cât e de mare, ce linii închipuite are și cum se mișcă.', s: { obiecte: [GLOB({ ecuator: false })] } },
  { c: 'C', poza: 'gandeste', t: 'La științe am aflat că Pământul e a treia planetă de la Soare și că Luna e satelitul lui. Dar de unde știm că e rotund, dacă noi îl vedem plat?' },
  { c: 'B', poza: 'arata', t: 'Bună întrebare! Terra este o planetă a Sistemului Solar, la cam o sută cincizeci de milioane de kilometri de Soare. E atât de mare, încât, de pe ea, ni se pare plată. Dar avem dovezi că este rotundă.', s: { obiecte: DOVEZI } },
  { c: 'B', q: { text: 'A câta planetă de la Soare este Terra?', var: ['a treia', 'prima', 'a opta'], corect: 'a treia', bine: 'Corect! Mercur, Venus, apoi Terra, a treia.', rau: 'Înaintea Terrei sunt Mercur și Venus. Terra este a treia planetă de la Soare.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima dovadă: fotografiile făcute din spațiu, în care Terra apare rotundă. A doua: o corabie care pleacă în larg nu se micșorează doar, ci dispare treptat după curbura apei. Întâi nu se mai vede corpul ei, iar la urmă, vârful catargului.', s: { obiecte: VAPOR } },
  { c: 'B', poza: 'arata', t: 'A treia dovadă: acum cinci sute de ani, o expediție a pornit cu corăbiile spre vest și, mergând mereu înainte, s-a întors acasă venind dinspre est. A fost prima călătorie în jurul lumii.', s: { obiecte: DOVEZI } },
  { c: 'B', poza: 'arata', t: 'Terra nu este o sferă perfectă: este puțin turtită la poli și puțin mai umflată la Ecuator. Globul geografic este modelul ei micșorat, pe care vedem continentele, oceanele și liniile închipuite.', s: { obiecte: [GLOB({}), et('f1', 'aproape o sferă, puțin turtită la poli', 312, 330, '#fde68a', 19)] } },
  { c: 'B', q: { text: 'Corabia care pleacă în larg dispare întâi cu corpul, apoi cu vârful catargului. Ce ne arată asta?', var: ['că suprafața Terrei e curbată', 'că apa e foarte adâncă', 'că se lasă ceața'], corect: 'că suprafața Terrei e curbată', bine: 'Bravo! Dacă Terra ar fi plată, corabia doar s-ar micșora, toată deodată.', rau: 'Corabia „coboară” după curbura apei. Asta arată că suprafața Terrei e curbată, adică rotundă.' }, s: { obiecte: VAPOR } },
  { c: 'B', poza: 'arata', t: 'Mărimea: drumul în jurul Terrei, pe la Ecuator, are cam patruzeci de mii de kilometri. De la suprafață până în centrul ei sunt cam șase mii trei sute șaptezeci de kilometri. Mai mult de două treimi din suprafață sunt acoperite de apă: Terra este planeta albastră.', s: { obiecte: MARIME } },
  { c: 'B', poza: 'arata', t: 'Terra se învârte în jurul unei linii închipuite, numită axă. Capetele axei sunt Polul Nord și Polul Sud. La jumătatea drumului dintre ei este Ecuatorul, care împarte Terra în emisfera nordică și emisfera sudică.', s: { obiecte: POLI } },
  { c: 'B', poza: 'arata', t: 'Paralel cu Ecuatorul, pe glob sunt desenate alte cercuri, numite paralele. Ecuatorul are zero grade, iar polii, nouăzeci. România este străbătută de paralela de patruzeci și cinci de grade, în emisfera nordică.', s: { obiecte: PARALELE } },
  { c: 'B', q: { text: 'Ce linie închipuită are 0°?', rostit: 'Ce linie închipuită are zero grade?', var: ['Ecuatorul', 'paralela României', 'axa'], corect: 'Ecuatorul', bine: 'Corect! Ecuatorul are zero grade, iar polii, nouăzeci.', rau: 'Paralela României are patruzeci și cinci de grade. Ecuatorul este paralela de zero grade.' }, s: { obiecte: PARALELE } },
  { c: 'B', poza: 'arata', t: 'Terra face două mișcări. Rotația: se învârte în jurul axei, de la vest spre est, în cam douăzeci și patru de ore. Așa avem ziua și noaptea: partea întoarsă spre Soare are zi, cealaltă, noapte.', s: { obiecte: ROTATIE } },
  { c: 'B', poza: 'arata', t: 'Revoluția: Terra se mișcă în jurul Soarelui, pe un drum numit orbită. Un drum întreg durează trei sute șaizeci și cinci de zile și aproape șase ore, adică un an.', s: { obiecte: REVOLUTIE } },
  { c: 'B', poza: 'arata', t: 'Axa Terrei este înclinată. De aceea, în timpul anului, razele Soarelui cad mai drept când pe o emisferă, când pe cealaltă. Așa apar anotimpurile. Când la noi, în emisfera nordică, e vară, în emisfera sudică e iarnă.', s: { obiecte: INCLINAT } },
  { c: 'C', poza: 'bucuros', t: 'Deci, când noi facem om de zăpadă de Crăciun, copiii din Australia merg la plajă!' },
  { c: 'B', q: { text: 'Ce mișcare a Terrei ne dă anul?', var: ['revoluția în jurul Soarelui', 'rotația în jurul axei', 'mișcarea Lunii'], corect: 'revoluția în jurul Soarelui', bine: 'Bravo! Un drum în jurul Soarelui durează un an.', rau: 'Rotația ne dă ziua și noaptea. Anul vine din revoluția în jurul Soarelui.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum socotim împreună. Cele aproape șase ore în plus din fiecare an se adună. În câți ani se face o zi întreagă, de douăzeci și patru de ore?', s: { obiecte: [et('e1', '6 + 6 + 6 + 6 = 24 de ore', 312, 110, '#fde68a', 24), et('e2', 'în 4 ani: o zi întreagă', 312, 200, '#fef3c7', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Șase plus șase plus șase plus șase fac douăzeci și patru. Deci în patru ani! Atunci adăugăm o zi: douăzeci și nouă februarie, în anul bisect.' },
  { c: 'B', q: { text: 'Anul 2024 a fost bisect. Care este următorul an bisect?', rostit: 'Anul două mii douăzeci și patru a fost bisect. Care este următorul an bisect?', var: [2028, 2025, 2030], corect: 2028, bine: 'Corect! Două mii douăzeci și patru plus patru fac două mii douăzeci și opt.', rau: 'Anii bisecți vin o dată la patru ani. Două mii douăzeci și patru plus patru fac două mii douăzeci și opt.' } },
  { c: 'B', q: { text: 'O mașină ar merge zi și noapte cu 100 km pe oră în jurul Terrei, pe la Ecuator (40 000 km). Câte ore i-ar trebui?', rostit: 'O mașină ar merge zi și noapte cu o sută de kilometri pe oră în jurul Terrei, pe la Ecuator, adică patruzeci de mii de kilometri. Câte ore i-ar trebui?', var: [400, 40, 4000], corect: 400, bine: 'Bravo! Patruzeci de mii împărțit la o sută fac patru sute de ore, adică mai mult de două săptămâni fără oprire.', rau: 'Împărțim: patruzeci de mii de kilometri la o sută de kilometri pe oră fac patru sute de ore.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: Soarele nu se învârte în jurul Pământului. Nouă ni se pare că el răsare, urcă pe cer și apune. De fapt, Pământul se rotește, iar noi ne rotim odată cu el, ca într-un carusel.', s: { obiecte: [ob('k1', '🎠', 'ca într-un carusel', 200, 150, 90), ob('k2', '☀️', 'Soarele pare că se mișcă', 424, 150, 90)] } },
  { c: 'B', q: { text: 'De ce pare că Soarele răsare și apune?', var: ['pentru că Pământul se rotește', 'pentru că Soarele se învârte în jurul Pământului', 'pentru că se mișcă norii'], corect: 'pentru că Pământul se rotește', bine: 'Corect! Rotația Pământului face ca Soarele să pară că se mișcă pe cer.', rau: 'Soarele nu ocolește Pământul. Pământul se rotește, iar nouă ni se pare că Soarele se mișcă.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: anotimpurile nu apar pentru că Terra se apropie sau se depărtează de Soare. Ele apar pentru că axa ei este înclinată. Dovada: când la noi e vară, în emisfera sudică e iarnă, deși e aceeași planetă, la aceeași depărtare.', s: { obiecte: INCLINAT } },
  { c: 'B', q: { text: 'De ce avem anotimpuri?', var: ['axa Terrei este înclinată', 'Terra se apropie vara de Soare', 'Luna acoperă Soarele iarna'], corect: 'axa Terrei este înclinată', bine: 'Bravo! Din cauza axei înclinate, razele cad când mai drept, când mai oblic.', rau: 'Dacă apropierea de Soare ar aduce vara, ar fi vară peste tot deodată. Dar nu e așa: anotimpurile vin din înclinarea axei.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: axa, Ecuatorul și paralelele sunt linii închipuite. Nu sunt desenate pe pământ și nu le poți vedea dacă treci peste ele. Le desenăm pe glob și pe hartă ca să ne orientăm.', s: { obiecte: PARALELE } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm totul la tine. De fiecare dată când împlinești un an, Terra a făcut un drum întreg în jurul Soarelui. Deci, câți ani ai, atâtea drumuri în jurul Soarelui ai făcut împreună cu ea!', s: { obiecte: REVOLUTIE } },
  { c: 'C', poza: 'bucuros', t: 'Eu am zece ani. Deci am făcut zece drumuri în jurul Soarelui, fără să plec de acasă!' },
  { c: 'B', q: { text: 'Câte rotații face Terra într-o săptămână?', var: [7, 1, 52], corect: 7, bine: 'Corect! O rotație durează o zi, deci într-o săptămână sunt șapte rotații.', rau: 'O rotație durează o zi. Săptămâna are șapte zile, deci șapte rotații.' } },
  { c: 'B', poza: 'arata', t: 'Ia acum un glob, dacă ai acasă sau în clasă. Găsește Polul Nord, Polul Sud și Ecuatorul. Apoi găsește România: este în emisfera nordică, cam la jumătatea drumului dintre Ecuator și Polul Nord.', s: { obiecte: EMISFERE } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat.', s: { obiecte: [], card: { titlu: '⭐ Terra', randuri: ['A treia planetă de la Soare; aproape o sferă, turtită la poli.', 'Cam 40 000 km la Ecuator; peste două treimi: apă.', 'Axa, polii, Ecuatorul (0°), emisferele, paralelele; România: 45°.', 'Rotația: cam 24 de ore, de la vest spre est: ziua și noaptea.', 'Revoluția: 365 de zile și aproape 6 ore; axa înclinată: anotimpurile.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Rotația: o zi, ziua și noaptea. Revoluția: un an. Axa înclinată: anotimpurile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce formă are Terra?', null, 'aproape o sferă', ['un cub', 'un disc plat']),
    b('Câte zile are un an obișnuit?', null, 365, [366, 300]),
    b('Unde se află România?', null, 'în emisfera nordică', ['în emisfera sudică', 'la Polul Sud']),
    // mediu
    e('În ce sens se rotește Terra?', null, 'de la vest spre est', ['de la est spre vest', 'de la nord spre sud'], 'De aceea, Soarele pare că răsare la est.'),
    e('Cum se numesc cercurile paralele cu Ecuatorul?', null, 'paralele', ['poli', 'axe'], 'Paralelele sunt cercuri închipuite, paralele cu Ecuatorul.'),
    e('Ce paralelă trece prin România?', null, 'de 45°', ['de 0°', 'de 90°'], 'Paralela de patruzeci și cinci de grade.'),
    // de gândire
    e('Când în România e vară, în emisfera sudică este:', null, 'iarnă', ['tot vară', 'primăvară'], 'Anotimpurile sunt pe dos în cele două emisfere.'),
    e('Anul 2028 este bisect. Ce zi are în plus?', 'Anul două mii douăzeci și opt este bisect. Ce zi are în plus?', '29 februarie', ['31 aprilie', '32 decembrie'], 'În anul bisect, februarie are douăzeci și nouă de zile.'),
    e('Dacă ai 9 ani, câte drumuri în jurul Soarelui ai făcut?', 'Dacă ai nouă ani, câte drumuri în jurul Soarelui ai făcut?', 9, [365, 1], 'Un drum în jurul Soarelui durează un an.'),
  ];
}
