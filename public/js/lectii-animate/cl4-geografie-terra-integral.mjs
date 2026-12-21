// Geografie, clasa a IV-a (varianta Integrală): Terra – planeta noastră: formă, mărime, mișcări. O planetă a Sistemului
// Solar — toată lecția de la școală, spusă concis. Ce știm deja (Soarele – o stea; Pământul, Luna). Sistemul Solar (Soarele,
// cele 8 planete în ordine, Terra a treia, la cam 150 de milioane de km; lumina Soarelui ajunge în cam 8 minute; Luna –
// satelitul natural; Terra – singura planetă cunoscută cu viață: apă, aer, căldură potrivită). Forma (aproape o sferă,
// turtită la poli – geoid; dovezi: fotografiile din spațiu, corabia la orizont, prima călătorie în jurul lumii; globul
// geografic). Mărimea (cam 40 000 km la Ecuator, raza cam 6 370 km; peste două treimi apă). Liniile închipuite (axa, polii,
// Ecuatorul, emisferele, paralelele 0°–90°, meridianele și meridianul de 0°; România: 45° N, 25° E). Rotația (cam 24 de ore,
// de la vest spre est; ziua și noaptea; Soarele răsare la est; ore diferite pe glob). Revoluția (orbita, 365 de zile și
// aproape 6 ore, anul bisect; axa înclinată → anotimpurile, zilele lungi și scurte, emisferele cu anotimpuri inverse;
// zonele de căldură). Exersăm și capcane. Varianta De bază: cl4-geografie-terra. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-terra-integral', baza: 'cl4-geografie-terra', titlu: 'Terra: formă, mărime, mișcări', icon: '🌍', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-geografie-terra'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Terra în Sistemul Solar', 'Forma Terrei', 'Mărimea Terrei', 'Liniile închipuite', 'Rotația: ziua și noaptea', 'Revoluția: anul și anotimpurile', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

const glob = ({ axa = false, ecuator = true, emisfere = false, paralele = false, meridiane = false, inclinat = false } = {}) => svg(`<g transform="rotate(${inclinat ? 23 : 0} 150 150)"><circle cx="150" cy="150" r="120" fill="#3b82f6"/>
${emisfere ? '<path d="M30 150 A120 120 0 0 1 270 150 Z" fill="#93c5fd" opacity="0.7"/>' : ''}
<path d="M95 70 q30 -20 55 0 q10 30 -15 45 q-25 10 -40 -15 z" fill="#4ade80"/><path d="M165 95 q40 -10 60 20 q-5 35 -35 30 q-30 -10 -25 -50 z" fill="#4ade80"/><path d="M120 180 q25 -5 35 25 q-5 40 -25 45 q-20 -25 -10 -70 z" fill="#4ade80"/>
${paralele ? '<ellipse cx="150" cy="65" rx="85" ry="10" fill="none" stroke="#fde68a" stroke-width="3"/><ellipse cx="150" cy="105" rx="112" ry="13" fill="none" stroke="#fde68a" stroke-width="3"/><ellipse cx="150" cy="195" rx="112" ry="13" fill="none" stroke="#fde68a" stroke-width="3"/><ellipse cx="150" cy="235" rx="85" ry="10" fill="none" stroke="#fde68a" stroke-width="3"/>' : ''}
${meridiane ? '<ellipse cx="150" cy="150" rx="60" ry="120" fill="none" stroke="#fde68a" stroke-width="3"/><ellipse cx="150" cy="150" rx="100" ry="120" fill="none" stroke="#fde68a" stroke-width="3"/><line x1="150" y1="30" x2="150" y2="270" stroke="#f97316" stroke-width="4"/>' : ''}
${ecuator ? '<ellipse cx="150" cy="150" rx="120" ry="14" fill="none" stroke="#ef4444" stroke-width="4"/>' : ''}
${axa ? '<line x1="150" y1="5" x2="150" y2="295" stroke="#fff8dc" stroke-width="4" stroke-dasharray="10 7"/>' : ''}</g>`, 300, 300);
const GLOB = (o, x = 312, y = 180, m = 260) => ({ k: 'glob', img: glob(o), x, y, m, h: m });

const START = [GLOB({ ecuator: false }, 312, 160, 230), et('s2', 'Terra, planeta noastră', 312, 315, '#fde68a', 24)];
const STIM = [ob('k1', '☀️', 'Soarele: o stea, ne dă lumină și căldură', 140, 130, 80), ob('k2', '🌍', 'Pământul (Terra): planeta noastră', 312, 130, 80), ob('k3', '🌙', 'Luna: se învârte în jurul Pământului', 484, 130, 80)];
const PLANETE = [
  ob('soare', '☀️', 'Soarele', 50, 160, 76),
  ...[['Mercur', '🪨'], ['Venus', '🟠'], ['Terra', '🌍'], ['Marte', '🔴'], ['Jupiter', '🟤'], ['Saturn', '🪐'], ['Uranus', '🔵'], ['Neptun', '🔷']].map(([n, e], i) => ({ k: `pl${i}`, e, l: n, x: 125 + i * 64, y: i % 2 ? 210 : 120, m: i > 3 ? 46 : 34 })),
  ALB('s1', 'Sistemul Solar: Soarele și cele 8 planete', 312, 320, 18),
];
const DEPARTE = [ob('d1', '☀️', 'Soarele', 90, 150, 90), et('d2', '≈ 150 milioane km', 312, 120, '#fde68a', 22), et('d3', 'lumina ajunge în cam 8 minute', 300, 200, '#fef3c7', 16), ob('d4', '🌍', 'Terra', 514, 150, 60)];
const LUNA = [ob('l1', '🌍', 'Terra', 160, 150, 110), ob('l2', '🌙', 'Luna: satelitul natural', 460, 150, 60), et('l3', '≈ 384 000 km', 300, 150, '#fef3c7', 18), et('l4', 'un ocol al Pământului: cam o lună', 312, 285, '#fde68a', 19)];
const VIATA = [ob('v1', '💧', 'apă', 140, 120, 80), ob('v2', '💨', 'aer', 312, 120, 80), ob('v3', '🌡️', 'căldură potrivită', 484, 120, 80), et('v4', 'singura planetă cunoscută cu viață', 312, 270, '#bbf7d0', 22)];
const DOVEZI = [ob('d1', '📸', 'fotografii din spațiu', 110, 120, 66), ob('d2', '⛵', 'corabia dispare încet la orizont', 312, 120, 66), ob('d3', '🧭', 'prima călătorie în jurul lumii', 514, 120, 66), et('d4', 'toate arată: Terra este rotundă', 312, 270, '#fde68a', 22)];
const CORABIA = '<path d="M-30 0 L30 0 L20 14 L-20 14 Z" fill="#92400e"/><line x1="0" y1="0" x2="0" y2="-50" stroke="#fff8dc" stroke-width="3"/><path d="M2 -48 L28 -8 L2 -8 Z" fill="#fff8dc"/>';
const CORABIE = svg(`<g transform="translate(150 194) rotate(-10)">${CORABIA}</g><g transform="translate(380 212) rotate(6)">${CORABIA}</g><g transform="translate(520 262) rotate(15)">${CORABIA}</g>
<path d="M0 260 Q300 150 600 260 L600 300 L0 300 Z" fill="#1d4ed8"/>`, 600, 300);
const VAPOR = [{ k: 'cor', img: CORABIE, x: 312, y: 170, m: 560, h: 280 }, et('v1', 'întâi dispare corpul corabiei, la urmă vârful catargului', 312, 330, '#fde68a', 16)];
const FORMA = [GLOB({}, 200, 175, 240), et('f1', 'aproape o sferă', 470, 90, '#fde68a', 20), et('f2', 'turtită la poli', 470, 150, '#fef3c7', 20), et('f3', 'umflată la Ecuator', 470, 210, '#fef3c7', 20), et('f4', 'forma ei: GEOID', 470, 280, '#bfdbfe', 20)];
const MARIME = [GLOB({}, 160, 180, 220), et('m1', '≈ 40 000 km la Ecuator', 450, 90, '#fde68a', 18), et('m2', 'raza: ≈ 6 370 km', 450, 160, '#fef3c7', 18), et('m3', 'peste 2/3: apă 💧', 450, 230, '#bfdbfe', 18)];
const POLI = [GLOB({ axa: true }), et('pn', 'Polul Nord', 312, 30, '#e0f2fe', 17), et('ps', 'Polul Sud', 312, 330, '#e0f2fe', 17), et('ax', '┆ axa', 470, 90, '#fff8dc', 16), et('ec', 'Ecuatorul', 530, 180, '#fecaca', 17)];
const EMISFERE = [GLOB({ emisfere: true }), et('en', 'emisfera nordică 🇷🇴', 505, 110, '#bfdbfe', 16), et('es', 'emisfera sudică', 520, 250, '#e0f2fe', 17), et('ec', 'Ecuatorul', 100, 180, '#fecaca', 17)];
const PARALELE = [GLOB({ paralele: true }), et('p1', 'paralele: cercuri paralele cu Ecuatorul', 312, 25, '#fde68a', 17), et('p2', 'România: 45° nord', 525, 105, '#bfdbfe', 16), et('ec', 'Ecuatorul: 0°', 530, 180, '#fecaca', 17), et('p3', 'polii: 90°', 100, 60, '#e0f2fe', 16)];
const MERIDIANE = [GLOB({ meridiane: true, ecuator: false }), et('m1', 'meridiane: de la un pol la altul', 312, 25, '#fde68a', 17), et('m2', 'meridianul de 0°: lângă Londra', 312, 335, '#fed7aa', 15), et('m3', 'România: 25° est', 530, 110, '#bfdbfe', 16), et('m4', 'emisfera vestică', 95, 230, '#f8fafc', 14), et('m5', 'emisfera estică', 530, 230, '#f8fafc', 14)];
const ROTATIE = [GLOB({ axa: true }, 200, 180, 220), ob('r1', '🔄', 'rotația: în jurul axei', 470, 90, 60), et('r2', 'cam 24 de ore = o zi', 470, 180, '#fde68a', 19), et('r3', 'de la vest spre est', 470, 230, '#fef3c7', 19), et('r4', 'ziua și noaptea', 470, 280, '#fef3c7', 19)];
const ZINOAPTE = [ob('z1', '☀️', 'Soarele', 90, 160, 90), GLOB({ axa: true, ecuator: false }, 360, 170, 200), et('z2', '☀ zi', 300, 60, '#fde68a', 18), et('z3', '🌙 noapte', 470, 60, '#c7d2fe', 18), et('z4', 'Soarele răsare la est și apune la vest', 340, 320, '#fef3c7', 17)];
const ORE = [ob('o1', '🇷🇴', 'la noi: amiază', 170, 130, 80), ob('o2', '🌎', 'la New York: ora cinci dimineața', 454, 130, 80), ALB('o3', 'Terra se rotește: în fiecare loc e altă oră', 312, 270, 18)];
const REVOLUTIE = [ob('soare', '☀️', 'Soarele', 312, 180, 90), { k: 'orb', w: '◯', x: 312, y: 180, m: 300, c: '#fef9c3' }, ob('pam', '🌍', '', 470, 120, 44), et('v1', 'revoluția: 365 de zile și aproape 6 ore = un an', 312, 330, '#fde68a', 17)];
const BISECT = [et('b1', '6 + 6 + 6 + 6 = 24 de ore = o zi', 312, 80, '#fde68a', 22), et('b2', 'o dată la 4 ani: anul bisect, 366 de zile', 312, 160, '#fef3c7', 20), et('b3', 'ziua în plus: 29 februarie', 312, 240, '#bbf7d0', 21)];
const INCLINAT = [GLOB({ axa: true, inclinat: true }, 200, 180, 240), et('i1', 'axa este înclinată', 470, 110, '#fde68a', 19), et('i2', '→ anotimpurile', 470, 170, '#fef3c7', 19), et('i3', '🌸 ☀️ 🍂 ❄️', 470, 240, '#fef3c7', 22)];
const ZILE = [et('y1', '☀️ vara: zile lungi, nopți scurte', 312, 60, '#fde68a', 20), et('y2', 'cea mai lungă zi: în jurul lui 21 iunie', 312, 115, '#fef3c7', 18), et('y3', '❄️ iarna: zile scurte, nopți lungi', 312, 180, '#bfdbfe', 20), et('y4', 'cea mai scurtă zi: în jurul lui 21 decembrie', 312, 235, '#e0f2fe', 18), et('y5', '🌸 🍂 primăvara și toamna: ziua cât noaptea', 312, 305, '#bbf7d0', 18)];
const ZONE = [et('z1', '🧊 la poli: frig tot anul', 312, 70, '#e0f2fe', 21), et('z2', '🌤️ zonele temperate: patru anotimpuri (România)', 312, 150, '#bbf7d0', 18), et('z3', '🔥 la Ecuator: cald tot anul', 312, 230, '#fecaca', 21)];
const CAPCANE = [et('c1', '✖ Soarele se învârte în jurul Pământului', 312, 70, '#fecaca', 19), et('c2', '✖ vara: Terra e mai aproape de Soare', 312, 145, '#fecaca', 19), et('c3', '✖ Ecuatorul e desenat pe pământ', 312, 220, '#fecaca', 19), ALB('c4', 'toate trei sunt GREȘITE', 312, 295, 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc, modelul micșorat al planetei noastre, Terra. Azi învățăm toată lecția despre ea: unde se află în Sistemul Solar, ce formă are, cât e de mare, ce linii închipuite are și cum se mișcă.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu stau pe loc, dar am auzit că Pământul se mișcă tot timpul. Cum se poate?' },
  { c: 'B', poza: 'bucuros', t: 'Se mișcă, și chiar în două feluri! Afli la sfârșitul lecției.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne amintim de la științe. Soarele este o stea, o sferă uriașă și fierbinte, care ne dă lumină și căldură. Pământul, numit și Terra, este planeta noastră. Luna se învârte în jurul Pământului.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Ce este Soarele?', var: ['o stea', 'o planetă', 'un satelit'], corect: 'o stea', bine: 'Corect! Soarele este steaua cea mai apropiată de noi.', rau: 'Pământul este o planetă, iar Luna e un satelit. Soarele este o stea.' }, s: { obiecte: STIM } },

  // Terra în Sistemul Solar
  { cap: 2, c: 'B', poza: 'arata', t: 'Soarele, împreună cu planetele care se învârt în jurul lui, formează Sistemul Solar. Sunt opt planete. În ordine, de la Soare: Mercur, Venus, Terra, Marte, apoi cele uriașe, Jupiter, Saturn, Uranus și Neptun.', s: { obiecte: PLANETE } },
  { c: 'B', poza: 'arata', t: 'Terra este a treia planetă de la Soare, la cam o sută cincizeci de milioane de kilometri de el. Lumina Soarelui, care e foarte rapidă, ajunge la noi în cam opt minute.', s: { obiecte: DEPARTE } },
  { c: 'B', poza: 'arata', t: 'Luna este satelitul natural al Terrei. Ea se află la cam trei sute optzeci și patru de mii de kilometri și face un ocol al Pământului în aproape o lună.', s: { obiecte: LUNA } },
  { c: 'B', poza: 'arata', t: 'Terra este singura planetă pe care știm că există viață. Are apă, are aer și nu e nici prea caldă, nici prea rece, pentru că nu e nici prea aproape, nici prea departe de Soare.', s: { obiecte: VIATA } },
  { c: 'B', q: { text: 'A câta planetă de la Soare este Terra?', var: ['a treia', 'prima', 'a opta'], corect: 'a treia', bine: 'Corect! Mercur, Venus, apoi Terra, a treia.', rau: 'Înaintea Terrei sunt Mercur și Venus. Terra este a treia planetă de la Soare.' }, s: { obiecte: cu(PLANETE, 'pl2', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce poate exista viață pe Terra?', var: ['are apă, aer și căldură potrivită', 'este cea mai mare planetă', 'este chiar lângă Soare'], corect: 'are apă, aer și căldură potrivită', bine: 'Bravo! Apa, aerul și căldura potrivită fac posibilă viața.', rau: 'Terra nu e cea mai mare planetă și nici cea mai apropiată de Soare. Are apă, aer și căldură potrivită.' }, s: { obiecte: VIATA } },

  // Forma Terrei
  { cap: 3, c: 'B', poza: 'arata', t: 'Terra este aproape o sferă, dar nu una perfectă: este puțin turtită la poli și puțin umflată la Ecuator. Această formă proprie a Pământului se numește geoid.', s: { obiecte: FORMA } },
  { c: 'B', poza: 'arata', t: 'De unde știm că e rotundă? Prima dovadă: fotografiile făcute din spațiu. A doua: o corabie care pleacă în larg dispare treptat după curbura apei. Întâi nu se mai vede corpul ei, iar la urmă, vârful catargului.', s: { obiecte: VAPOR } },
  { c: 'B', poza: 'arata', t: 'A treia dovadă: acum peste cinci sute de ani, o expediție a plecat cu corăbiile spre vest și, mergând mereu înainte, s-a întors acasă venind dinspre est. A fost prima călătorie în jurul lumii.', s: { obiecte: DOVEZI } },
  { c: 'B', poza: 'arata', t: 'Globul geografic, adică eu, este modelul micșorat al Terrei. Pe mine vezi continentele, oceanele și liniile închipuite, cu formele lor adevărate.', s: { obiecte: [GLOB({ paralele: true })] } },
  { c: 'B', q: { text: 'Corabia care pleacă în larg dispare întâi cu corpul, apoi cu vârful catargului. Ce ne arată asta?', var: ['că suprafața Terrei e curbată', 'că apa e foarte adâncă', 'că se lasă ceața'], corect: 'că suprafața Terrei e curbată', bine: 'Bravo! Dacă Terra ar fi plată, corabia doar s-ar micșora, toată deodată.', rau: 'Corabia „coboară” după curbura apei. Asta arată că suprafața Terrei e curbată, adică rotundă.' }, s: { obiecte: VAPOR } },

  // Mărimea Terrei
  { cap: 4, c: 'B', poza: 'arata', t: 'Terra este foarte mare. Drumul în jurul ei, pe la Ecuator, are cam patruzeci de mii de kilometri. De la suprafață până în centrul ei sunt cam șase mii trei sute șaptezeci de kilometri.', s: { obiecte: cu(MARIME, ['m1', 'm2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Cât mi-ar lua să înconjor Pământul pe jos?' },
  { c: 'B', poza: 'arata', t: 'Mergând cinci kilometri pe oră, zi și noapte, fără oprire, ți-ar lua aproape un an! Și încă ceva: mai mult de două treimi din suprafața Terrei sunt acoperite de apă. De aceea i se spune planeta albastră.', s: { obiecte: cu(MARIME, 'm3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce acoperă cea mai mare parte a suprafeței Terrei?', var: ['apa', 'uscatul', 'gheața'], corect: 'apa', bine: 'Corect! Peste două treimi sunt apă: Terra e planeta albastră.', rau: 'Uscatul e mai puțin de o treime. Cea mai mare parte e acoperită de apă.' }, s: { obiecte: MARIME } },

  // Liniile închipuite
  { cap: 5, c: 'B', poza: 'arata', t: 'Terra se învârte în jurul unei linii închipuite, numită axă. Capetele axei sunt Polul Nord și Polul Sud. La jumătatea drumului dintre poli este Ecuatorul, un cerc care înconjoară Terra.', s: { obiecte: POLI } },
  { c: 'B', poza: 'arata', t: 'Ecuatorul împarte Terra în două jumătăți: emisfera nordică și emisfera sudică. România este în emisfera nordică.', s: { obiecte: EMISFERE } },
  { c: 'B', poza: 'arata', t: 'Paralel cu Ecuatorul sunt alte cercuri, numite paralele, tot mai mici spre poli. Ecuatorul are zero grade, iar polii, nouăzeci de grade. Prin România trece paralela de patruzeci și cinci de grade nord.', s: { obiecte: PARALELE } },
  { c: 'B', poza: 'arata', t: 'Meridianele sunt jumătăți de cerc care unesc Polul Nord cu Polul Sud. Meridianul de zero grade trece pe lângă Londra și împarte Terra în emisfera vestică și emisfera estică. Prin România trece meridianul de douăzeci și cinci de grade est.', s: { obiecte: MERIDIANE } },
  { c: 'B', q: { text: 'Ce linie închipuită are 0° și împarte Terra în emisfera nordică și cea sudică?', rostit: 'Ce linie închipuită are zero grade și împarte Terra în emisfera nordică și cea sudică?', var: ['Ecuatorul', 'axa', 'meridianul României'], corect: 'Ecuatorul', bine: 'Corect! Ecuatorul are zero grade, iar polii, nouăzeci.', rau: 'Axa trece prin poli, iar meridianele merg de la un pol la altul. Ecuatorul împarte Terra în nord și sud.' }, s: { obiecte: PARALELE } },
  { c: 'B', q: { text: 'Cum se numesc liniile închipuite care unesc Polul Nord cu Polul Sud?', var: ['meridiane', 'paralele', 'ecuatoare'], corect: 'meridiane', bine: 'Bravo! Meridianele merg de la un pol la altul.', rau: 'Paralelele sunt cercuri paralele cu Ecuatorul. Cele care unesc polii sunt meridianele.' }, s: { obiecte: MERIDIANE } },

  // Rotația: ziua și noaptea
  { cap: 6, c: 'B', poza: 'arata', t: 'Prima mișcare este rotația. Terra se învârte în jurul axei ei, de la vest spre est. O rotație întreagă durează cam douăzeci și patru de ore, adică o zi.', s: { obiecte: ROTATIE } },
  { c: 'B', poza: 'arata', t: 'Partea Terrei întoarsă spre Soare are zi, iar partea cealaltă are noapte. Pentru că ne rotim spre est, Soarele pare că răsare la est și apune la vest.', s: { obiecte: ZINOAPTE } },
  { c: 'B', poza: 'arata', t: 'Din cauza rotației, în același moment, în locuri diferite de pe Terra e altă oră. Când la noi e amiază, la New York, în America, e abia ora cinci dimineața.', s: { obiecte: ORE } },
  { c: 'B', q: { text: 'Ce mișcare a Terrei ne dă ziua și noaptea?', var: ['rotația în jurul axei', 'revoluția în jurul Soarelui', 'mișcarea Lunii'], corect: 'rotația în jurul axei', bine: 'Corect! Rotația ne dă ziua și noaptea.', rau: 'Revoluția ne dă anul. Ziua și noaptea vin din rotația Terrei în jurul axei.' }, s: { obiecte: ROTATIE } },
  { c: 'B', q: { text: 'În ce parte a cerului răsare Soarele?', var: ['la est', 'la vest', 'la nord'], corect: 'la est', bine: 'Bravo! Răsare la est și apune la vest.', rau: 'Terra se rotește spre est, de aceea Soarele pare că răsare la est.' }, s: { obiecte: ZINOAPTE } },

  // Revoluția: anul și anotimpurile
  { cap: 7, c: 'B', poza: 'arata', t: 'A doua mișcare este revoluția. Terra se mișcă în jurul Soarelui, pe un drum numit orbită. Un drum întreg durează trei sute șaizeci și cinci de zile și aproape șase ore, adică un an.', s: { obiecte: REVOLUTIE } },
  { c: 'B', poza: 'arata', t: 'Cele aproape șase ore în plus se adună: în patru ani fac o zi întreagă. De aceea, o dată la patru ani avem un an bisect, cu trei sute șaizeci și șase de zile. Ziua în plus este douăzeci și nouă februarie.', s: { obiecte: BISECT } },
  { c: 'B', poza: 'arata', t: 'Axa Terrei este înclinată. În timpul anului, razele Soarelui cad mai drept când pe o emisferă, când pe cealaltă. Unde cad drept, e cald: e vară. Unde cad oblic, e frig: e iarnă. Așa apar anotimpurile.', s: { obiecte: INCLINAT } },
  { c: 'B', poza: 'arata', t: 'Vara, la noi, zilele sunt lungi și nopțile scurte. Cea mai lungă zi este în jurul lui douăzeci și unu iunie. Iarna e invers, iar cea mai scurtă zi este în jurul lui douăzeci și unu decembrie. La începutul primăverii și al toamnei, ziua e cam cât noaptea.', s: { obiecte: ZILE } },
  { c: 'B', poza: 'arata', t: 'Când la noi, în emisfera nordică, e vară, în emisfera sudică e iarnă. Iar pe Terra sunt zone de căldură: la Ecuator e cald tot anul, la poli e frig tot anul, iar între ele sunt zonele temperate, cu patru anotimpuri, ca la noi.', s: { obiecte: ZONE } },
  { c: 'C', poza: 'bucuros', t: 'Deci, când noi facem om de zăpadă de Crăciun, copiii din Australia merg la plajă!' },
  { c: 'B', q: { text: 'Ce mișcare a Terrei ne dă anul?', var: ['revoluția în jurul Soarelui', 'rotația în jurul axei', 'mișcarea Lunii'], corect: 'revoluția în jurul Soarelui', bine: 'Bravo! Un drum în jurul Soarelui durează un an.', rau: 'Rotația ne dă ziua și noaptea. Anul vine din revoluția în jurul Soarelui.' }, s: { obiecte: REVOLUTIE } },
  { c: 'B', q: { text: 'De ce avem anotimpuri?', var: ['axa Terrei este înclinată', 'Terra se apropie vara de Soare', 'Luna acoperă Soarele iarna'], corect: 'axa Terrei este înclinată', bine: 'Corect! Din cauza axei înclinate, razele cad când mai drept, când mai oblic.', rau: 'Dacă apropierea de Soare ar aduce vara, ar fi vară peste tot deodată. Anotimpurile vin din înclinarea axei.' }, s: { obiecte: INCLINAT } },

  // Exersăm și capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Exersăm. De fiecare dată când împlinești un an, Terra a făcut un drum întreg în jurul Soarelui. Câte drumuri a făcut cu tine un copil de zece ani?', s: { obiecte: REVOLUTIE } },
  { c: 'C', poza: 'gandeste', t: 'Zece drumuri în jurul Soarelui! Și câte rotații? Trei sute șaizeci și cinci în fiecare an, deci mai mult de trei mii!' },
  { c: 'B', q: { text: 'Anul 2024 a fost bisect. Care este următorul an bisect?', rostit: 'Anul două mii douăzeci și patru a fost bisect. Care este următorul an bisect?', var: [2028, 2025, 2030], corect: 2028, bine: 'Corect! Două mii douăzeci și patru plus patru fac două mii douăzeci și opt.', rau: 'Anii bisecți vin o dată la patru ani. Două mii douăzeci și patru plus patru fac două mii douăzeci și opt.' }, s: { obiecte: BISECT } },
  { c: 'B', poza: 'arata', t: 'Acum capcanele. Soarele nu se învârte în jurul Pământului: noi ne rotim, ca într-un carusel, și ni se pare că el se mișcă. Vara nu vine pentru că Terra e mai aproape de Soare, ci din cauza axei înclinate. Iar Ecuatorul, paralelele și meridianele nu sunt desenate pe pământ: sunt linii închipuite.', s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Care propoziție este adevărată?', var: ['Terra se învârte în jurul Soarelui.', 'Soarele se învârte în jurul Pământului.', 'Ecuatorul este o linie vopsită pe pământ.'], corect: 'Terra se învârte în jurul Soarelui.', bine: 'Bravo! Ai ocolit capcanele.', rau: 'Soarele pare doar că se mișcă, iar Ecuatorul e o linie închipuită. Adevărat: Terra se învârte în jurul Soarelui.' }, s: { obiecte: CAPCANE } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției: tot ce trebuie să știi despre Terra.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Terra: a treia planetă din Sistemul Solar; satelitul ei natural este Luna.', 'Singura planetă cunoscută cu viață: apă, aer, căldură potrivită.', 'Forma: aproape o sferă, turtită la poli (geoid). Modelul ei: globul.', 'Cam 40 000 km la Ecuator; peste două treimi: apă.', 'Axa, polii, Ecuatorul (0°), emisferele, paralelele, meridianele; România: 45° nord, 25° est.', 'Rotația: cam 24 de ore, de la vest spre est: ziua și noaptea.', 'Revoluția: 365 de zile și aproape 6 ore; anul bisect; axa înclinată: anotimpurile.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['axă: linia închipuită în jurul căreia se rotește Terra', 'emisferă: jumătate de Terra', 'paralelă: cerc închipuit, paralel cu Ecuatorul', 'meridian: jumătate de cerc de la un pol la altul', 'orbită: drumul Terrei în jurul Soarelui', 'an bisect: an cu 366 de zile'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Terra este a treia planetă de la Soare, din Sistemul Solar (Soarele și 8 planete); satelitul ei natural este Luna.',
    'Terra este singura planetă cunoscută cu viață: are apă, aer și căldură potrivită.',
    'Forma Terrei: aproape o sferă, turtită la poli (geoid). Dovezi: fotografiile din spațiu, corabia la orizont, prima călătorie în jurul lumii.',
    'Mărimea: cam 40 000 km la Ecuator; peste două treimi din suprafață sunt acoperite de apă.',
    'Linii închipuite: axa, polii, Ecuatorul (0°), paralelele, meridianele. România: 45° nord, 25° est, în emisfera nordică.',
    'Rotația în jurul axei durează cam 24 de ore, de la vest spre est: ziua și noaptea.',
    'Revoluția în jurul Soarelui durează 365 de zile și aproape 6 ore; o dată la 4 ani, anul bisect are 366 de zile.',
    'Anotimpurile apar pentru că axa Terrei este înclinată.',
  ],
  cuvinte: [
    { cuvant: 'axă', sens: 'linia închipuită în jurul căreia se rotește Terra' },
    { cuvant: 'emisferă', sens: 'jumătate din Terra' },
    { cuvant: 'paralelă', sens: 'cerc închipuit, paralel cu Ecuatorul' },
    { cuvant: 'meridian', sens: 'jumătate de cerc închipuit, de la un pol la altul' },
    { cuvant: 'orbită', sens: 'drumul Terrei în jurul Soarelui' },
    { cuvant: 'an bisect', sens: 'an cu 366 de zile, o dată la 4 ani' },
  ],
  intrebari: [
    { q: 'Care sunt cele două mișcări ale Terrei și ce ne dau?', r: 'Rotația (ziua și noaptea) și revoluția (anul și, din cauza axei înclinate, anotimpurile).' },
    { q: 'Ce formă are Terra?', r: 'Aproape o sferă, puțin turtită la poli (geoid).' },
    { q: 'Ce paralelă trece prin România?', r: 'Paralela de 45° nord.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Rotația: o zi, ziua și noaptea. Revoluția: un an. Axa înclinată: anotimpurile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce formă are Terra?', null, 'aproape o sferă', ['un cub', 'un disc plat'], 'Terra este aproape o sferă, puțin turtită la poli.'),
    e('Câte zile are un an obișnuit?', null, 365, [366, 300]),
    e('Care este satelitul natural al Terrei?', null, 'Luna', ['Soarele', 'Marte'], 'Luna se învârte în jurul Pământului.'),
    e('Câte planete are Sistemul Solar?', null, 8, [3, 12], 'Mercur, Venus, Terra, Marte, Jupiter, Saturn, Uranus, Neptun.'),
    // mediu
    e('În ce sens se rotește Terra?', null, 'de la vest spre est', ['de la est spre vest', 'de la nord spre sud'], 'De aceea, Soarele pare că răsare la est.'),
    e('Cum se numesc cercurile paralele cu Ecuatorul?', null, 'paralele', ['meridiane', 'axe'], 'Paralelele sunt cercuri închipuite, paralele cu Ecuatorul.'),
    e('Ce paralelă trece prin România?', null, 'de 45° nord', ['de 0°', 'de 90°'], 'Paralela de patruzeci și cinci de grade nord.'),
    e('Cum se numește drumul Terrei în jurul Soarelui?', null, 'orbită', ['axă', 'Ecuator'], 'Orbita este drumul Terrei în jurul Soarelui.'),
    e('Ce planetă este a patra de la Soare, după Terra?', null, 'Marte', ['Venus', 'Jupiter'], 'Ordinea: Mercur, Venus, Terra, Marte…'),
    e('Cum se numește forma proprie a Terrei, turtită la poli?', null, 'geoid', ['cub', 'con'], 'Forma Terrei se numește geoid.'),
    // de gândire
    e('Când în România e vară, în emisfera sudică este:', null, 'iarnă', ['tot vară', 'primăvară'], 'Anotimpurile sunt pe dos în cele două emisfere.'),
    e('Anul 2028 este bisect. Ce zi are în plus?', 'Anul două mii douăzeci și opt este bisect. Ce zi are în plus?', '29 februarie', ['31 aprilie', '32 decembrie'], 'În anul bisect, februarie are douăzeci și nouă de zile.'),
    e('Câte rotații face Terra într-o săptămână?', null, 7, [1, 52], 'O rotație durează o zi; săptămâna are șapte zile.'),
    e('Unde este cald tot anul?', null, 'la Ecuator', ['la poli', 'în România'], 'La Ecuator razele cad drept tot anul.'),
  ];
}
