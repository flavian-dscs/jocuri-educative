// Geografie, clasa a IV-a (varianta Integrală): Modificări observabile și repere de timp — toată lecția, spusă concis.
// Ce știm deja: ceasul (ora, minutul), zilele săptămânii. Schimbări care se repetă și schimbări care nu se repetă (în
// natură și făcute de oameni). Ziua și ora: rotația Pământului, ziua și noaptea, 24 de ore, părțile zilei, ceasul de
// 24 de ore, umbra (lungă dimineața și seara, scurtă la amiază). Săptămâna (7 zile; zilele lucrătoare și sfârșitul
// săptămânii) și luna (28–31 de zile; fazele Lunii). Anul: ocolul Soarelui, 365 de zile, anul bisect, anotimpurile cu
// lunile lor, zilele lungi și scurte (21 iunie, 21 decembrie, ziua egală cu noaptea în martie și septembrie); deceniul,
// secolul, mileniul. Calendarul: ordinea lunilor, câte zile are fiecare (metoda pumnului), data, Ziua Națională.
// Exersăm pe pagina de calendar a unei luni; capcane (ziua întreagă și ziua-lumină, luna și Luna, anul școlar);
// jurnalul de observații. Varianta De bază: cl4-geografie-repere-de-timp. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-repere-de-timp-integral', baza: 'cl4-geografie-repere-de-timp', titlu: 'Repere de timp: ora, ziua, săptămâna, anul, calendarul', icon: '🗓️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-geografie-repere-de-timp'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Schimbări în jurul nostru', 'Ziua și ora', 'Săptămâna și luna', 'Anul și anotimpurile', 'Calendarul', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;

const START = [ob('g', '🌍', '', 220, 150, 120), ob('c', '🗓️', '', 420, 150, 110), et('s', 'Repere de timp', 312, 290, '#fde68a', 26)];
const CEAS = [ob('c1', '🕒', '', 140, 160, 120), et('c2', 'limba mică: ora', 440, 70, '#fffbea', 20), et('c3', 'limba mare: minutele', 440, 130, '#fffbea', 20), et('c4', '1 oră = 60 de minute', 440, 200, '#fde68a', 20), et('c5', '1 minut = 60 de secunde', 440, 260, '#fde68a', 20)];
const ZILE_SAPT = [et('z1', 'luni', 70, 90, '#bbf7d0', 19), et('z2', 'marți', 160, 90, '#bbf7d0', 19), et('z3', 'miercuri', 265, 90, '#bbf7d0', 19), et('z4', 'joi', 360, 90, '#bbf7d0', 19), et('z5', 'vineri', 445, 90, '#bbf7d0', 19), et('z6', 'sâmbătă', 300, 190, '#fecaca', 19), et('z7', 'duminică', 420, 190, '#fecaca', 19), et('z8', 'zile lucrătoare: de luni până vineri', 312, 270, '#ffffff', 17), et('z9', 'sfârșitul săptămânii: sâmbătă și duminică', 312, 320, '#ffffff', 17)];
const SCHIMBARI = [
  et('r0', 'se repetă', 160, 40, '#bbf7d0', 22), ob('r1', '🌞', 'ziua și noaptea', 90, 140, 54), ob('r2', '🍂', 'anotimpurile', 230, 140, 54), ob('r3', '🌗', 'forma Lunii', 160, 260, 54),
  et('n0', 'nu se repetă', 464, 40, '#fecaca', 22), ob('n1', '🏗️', 'o casă nouă', 394, 140, 54), ob('n2', '🌉', 'un pod nou', 534, 140, 54), ob('n3', '🌳', 'un copac care crește', 464, 260, 54),
];
const ROTATIE = [ob('p1', '☀️', '', 110, 150, 90), ob('p2', '🌍', 'Pământul se rotește', 360, 150, 100), et('p3', 'partea spre Soare: zi; cealaltă: noapte', 312, 270, '#fde68a', 19), et('p4', 'o rotație = o zi = 24 de ore', 312, 320, '#bfdbfe', 19)];
const PARTI = [et('t1', '🌅 dimineața', 312, 45, '#fde68a', 19), et('t2', '☀️ amiaza: ora 12', 312, 100, '#fde68a', 19), et('t3', '🌤️ după-amiaza', 312, 155, '#fde68a', 19), et('t4', '🌇 seara', 312, 210, '#fdba74', 19), et('t5', '🌙 noaptea; miezul nopții: ora 24', 312, 265, '#c7d2fe', 19), et('t6', 'după ora 12: 13, 14, 15 … (15 = trei după-amiaza)', 312, 320, '#ffffff', 16)];
// umbra unui băț: dimineața, la amiază, seara (desen 600 × 230)
const panou = (x0, sx, sy, umbra, titlu) => `<rect x="${x0}" y="10" width="190" height="180" fill="#bae6fd"/><rect x="${x0}" y="150" width="190" height="40" fill="#86efac"/><circle cx="${x0 + sx}" cy="${sy}" r="14" fill="#facc15"/><line x1="${x0 + 95}" y1="150" x2="${x0 + 95}" y2="95" stroke="#78350f" stroke-width="6"/><line x1="${x0 + 95}" y1="152" x2="${x0 + 95 + umbra}" y2="152" stroke="#1f2937" stroke-width="7" opacity="0.7"/>${txt(x0 + 95, 215, titlu, 16, '#fde68a')}`;
const UMBRA = { k: 'umbra', img: svg(panou(5, 22, 125, 85, 'dimineața: umbră lungă') + panou(205, 95, 30, 14, 'la amiază: umbră scurtă') + panou(405, 168, 125, -85, 'seara: umbră lungă'), 600, 230), x: 312, y: 170, m: 600, h: 230 };
const FAZE = [ob('f1', '🌑', 'lună nouă', 90, 130, 64), ob('f2', '🌓', 'primul pătrar', 240, 130, 64), ob('f3', '🌕', 'lună plină', 390, 130, 64), ob('f4', '🌗', 'ultimul pătrar', 540, 130, 64), et('f5', 'Luna își schimbă forma în cam patru săptămâni', 312, 280, '#bfdbfe', 19)];
const AN = [ob('a1', '☀️', '', 200, 140, 80), ob('a2', '🌍', 'ocolul Soarelui: un an', 420, 140, 80), et('a3', '1 an = 12 luni = 365 de zile', 312, 260, '#fde68a', 21), et('a4', 'anul bisect: 366 de zile (29 februarie)', 312, 315, '#bfdbfe', 19)];
const ANOTIMPURI = [et('a1', '🌷 primăvara: martie, aprilie, mai', 312, 60, '#bbf7d0', 20), et('a2', '☀️ vara: iunie, iulie, august', 312, 125, '#fde68a', 20), et('a3', '🍁 toamna: septembrie, octombrie, noiembrie', 312, 190, '#fdba74', 19), et('a4', '❄️ iarna: decembrie, ianuarie, februarie', 312, 255, '#bfdbfe', 20)];
const ZI_LUNGA = [et('l1', 'cea mai lungă zi: în jurul lui 21 iunie', 312, 70, '#fde68a', 19), et('l2', 'cea mai scurtă zi: în jurul lui 21 decembrie', 312, 140, '#bfdbfe', 19), et('l3', 'zi egală cu noaptea: în jurul lui 21 martie', 312, 210, '#bbf7d0', 19), et('l4', 'și în jurul lui 23 septembrie', 312, 270, '#fdba74', 19)];
const LUNGI = [et('d1', 'deceniu = 10 ani', 312, 80, '#fde68a', 24), et('d2', 'secol = 100 de ani', 312, 160, '#fde68a', 24), et('d3', 'mileniu = 1 000 de ani', 312, 240, '#fde68a', 24)];
const LUNI = ['ianuarie, februarie, martie', 'aprilie, mai, iunie', 'iulie, august, septembrie', 'octombrie, noiembrie, decembrie'];
const ZILE_LUNI = [et('z1', '31 de zile: ian., mar., mai, iul., aug., oct., dec.', 312, 70, '#fde68a', 18), et('z2', '30 de zile: apr., iun., sept., nov.', 312, 140, '#bbf7d0', 18), et('z3', 'februarie: 28 de zile (29 în anul bisect)', 312, 210, '#bfdbfe', 18), et('z4', '✊ pe încheieturile pumnului: lunile cu 31 de zile', 312, 285, '#ffffff', 17)];
const DATA = [et('d1', 'data: ziua, luna, anul', 312, 80, '#fde68a', 22), et('d2', '1 Decembrie: Ziua Națională a României', 312, 170, '#fecaca', 20), et('d3', 'pe calendar găsim zilele de sărbătoare', 312, 250, '#ffffff', 18)];
// pagina de calendar a unei luni cu 31 de zile, care începe într-o miercuri (desen 420 × 270)
const ZILE = ['L', 'Ma', 'Mi', 'J', 'V', 'S', 'D'];
const CAL = { k: 'cal', img: svg(`<rect width="420" height="270" rx="10" fill="#fefce8"/>${ZILE.map((z, i) => txt(35 + i * 58, 30, z, 17, i > 4 ? '#dc2626' : '#1f2937')).join('')}${Array.from({ length: 31 }, (_, d) => { const p = d + 2; return txt(35 + (p % 7) * 58, 70 + Math.floor(p / 7) * 42, d + 1, 18, p % 7 > 4 ? '#dc2626' : '#1f2937'); }).join('')}`, 420, 270), x: 225, y: 185, m: 420, h: 270 };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi și mă învârt mereu, ca planeta Pământ. Azi parcurgem toată lecția despre schimbările din jurul nostru și despre reperele de timp: ora, ziua, săptămâna, luna, anul și calendarul.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Oamenii de demult nu aveau ceasuri. Cum știau cât e ceasul?' },
  { c: 'B', poza: 'bucuros', t: 'Se uitau la cer: la Soare, la umbre, la Lună și la stele. Natura are ceasurile ei. Hai să le descoperim!' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi deja să citești ceasul. Limba mică arată ora, iar limba mare arată minutele. O oră are șaizeci de minute, iar un minut are șaizeci de secunde.', s: { obiecte: CEAS } },
  { c: 'B', q: { text: 'Câte minute are o oră?', var: [60, 100, 24], corect: 60, bine: 'Corect! O oră are șaizeci de minute.', rau: 'Douăzeci și patru sunt orele unei zile. O oră are șaizeci de minute.' }, s: { obiecte: CEAS } },
  { c: 'B', poza: 'arata', t: 'Știi și zilele săptămânii, în ordine: luni, marți, miercuri, joi, vineri, sâmbătă și duminică.', s: { obiecte: ZILE_SAPT } },
  { c: 'B', q: { text: 'Ce zi vine după joi?', var: ['vineri', 'miercuri', 'sâmbătă'], corect: 'vineri', bine: 'Bravo! Joi, apoi vineri.', rau: 'Ordinea este: miercuri, joi, vineri, sâmbătă. După joi vine vineri.' }, s: { obiecte: ZILE_SAPT } },

  // Schimbări în jurul nostru
  { cap: 2, c: 'B', poza: 'arata', t: 'În jurul nostru totul se schimbă. Unele schimbări se repetă mereu: ziua și noaptea, anotimpurile, forma Lunii. Altele se petrec o singură dată: se construiește o casă, se face un pod, crește un copac.', s: { obiecte: SCHIMBARI } },
  { c: 'B', poza: 'arata', t: 'Unele schimbări le face natura, altele le fac oamenii. Un geograf le observă și le notează, ca să vadă cum se schimbă locul în timp.', s: { obiecte: SCHIMBARI } },
  { c: 'B', q: { text: 'Care schimbare se repetă în fiecare an?', var: ['anotimpurile', 'construirea unei școli', 'deschiderea unui drum nou'], corect: 'anotimpurile', bine: 'Corect! După iarnă vine iar primăvara, an de an.', rau: 'O școală sau un drum se construiesc o singură dată. Anotimpurile se repetă în fiecare an.' }, s: { obiecte: cu(SCHIMBARI, 'r2', { lumina: true }) } },
  { c: 'B', q: { text: 'Care schimbare NU se repetă?', var: ['construirea unui pod', 'ziua și noaptea', 'forma Lunii'], corect: 'construirea unui pod', bine: 'Bravo! Podul se construiește o singură dată.', rau: 'Ziua, noaptea și forma Lunii se repetă mereu. Construirea podului se petrece o singură dată.' }, s: { obiecte: cu(SCHIMBARI, 'n2', { lumina: true }) } },

  // Ziua și ora
  { cap: 3, c: 'B', poza: 'arata', t: 'Pământul se rotește în jurul axei sale. Partea întoarsă spre Soare are zi, cealaltă are noapte. O rotire întreagă durează o zi, adică douăzeci și patru de ore.', s: { obiecte: ROTATIE } },
  { c: 'B', poza: 'arata', t: 'Ziua are mai multe părți: dimineața, amiaza, adică ora douăsprezece, după-amiaza, seara și noaptea. La miezul nopții începe o zi nouă.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'După amiază, la gară sau la televizor, orele se numără mai departe: treisprezece, paisprezece, cincisprezece. Ora cincisprezece înseamnă trei după-amiaza.', s: { obiecte: cu(PARTI, 't6', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Soarele pare că urcă pe cer, apoi coboară. Dimineața e jos, iar umbrele sunt lungi. La amiază e cel mai sus, iar umbrele sunt cele mai scurte. Seara, umbrele se lungesc din nou.', s: { obiecte: [UMBRA] } },
  { c: 'B', q: { text: 'Câte ore au două zile întregi?', var: [48, 24, 60], corect: 48, bine: 'Bravo! Douăzeci și patru plus douăzeci și patru fac patruzeci și opt.', rau: 'O zi are douăzeci și patru de ore. Două zile au de două ori mai mult: patruzeci și opt.' } },
  { c: 'B', q: { text: 'Ceasul gării arată ora 15. Cum mai spunem?', rostit: 'Ceasul gării arată ora cincisprezece. Cum mai spunem?', var: ['trei după-amiaza', 'cinci după-amiaza', 'trei dimineața'], corect: 'trei după-amiaza', bine: 'Corect! Cincisprezece minus doisprezece fac trei: ora trei după-amiaza.', rau: 'După amiază numărăm mai departe de doisprezece. Cincisprezece înseamnă trei după-amiaza.' }, s: { obiecte: PARTI } },
  { c: 'B', q: { text: 'Când este umbra unui copac cea mai scurtă?', var: ['la amiază', 'dimineața', 'seara'], corect: 'la amiază', bine: 'Bravo! La amiază Soarele e cel mai sus pe cer.', rau: 'Dimineața și seara Soarele e jos, iar umbrele sunt lungi. La amiază e sus, iar umbra e scurtă.' }, s: { obiecte: [UMBRA] } },

  // Săptămâna și luna
  { cap: 4, c: 'B', poza: 'arata', t: 'Șapte zile formează o săptămână. De luni până vineri sunt zilele lucrătoare, când mergem la școală și la muncă. Sâmbăta și duminica formează sfârșitul săptămânii.', s: { obiecte: ZILE_SAPT } },
  { c: 'B', poza: 'arata', t: 'O lună are între douăzeci și opt și treizeci și una de zile. Numele vine de la Luna de pe cer, care își schimbă forma în cam patru săptămâni: lună nouă, primul pătrar, lună plină, ultimul pătrar.', s: { obiecte: FAZE } },
  { c: 'B', q: { text: 'Câte zile lucrătoare are o săptămână?', var: [5, 7, 2], corect: 5, bine: 'Corect! De luni până vineri sunt cinci zile.', rau: 'Șapte sunt toate zilele, iar două formează sfârșitul săptămânii. Zilele lucrătoare sunt cinci.' }, s: { obiecte: cu(ZILE_SAPT, 'z8', { lumina: true }) } },
  { c: 'B', q: { text: 'În cât timp își schimbă Luna toate formele?', var: ['în cam patru săptămâni', 'într-o singură zi', 'într-un an'], corect: 'în cam patru săptămâni', bine: 'Bravo! Cam cât o lună din calendar.', rau: 'Forma Lunii se schimbă puțin câte puțin, în cam patru săptămâni.' }, s: { obiecte: FAZE } },

  // Anul și anotimpurile
  { cap: 5, c: 'B', poza: 'arata', t: 'Pământul ocolește Soarele într-un an. Anul are douăsprezece luni și trei sute șaizeci și cinci de zile.', s: { obiecte: AN } },
  { c: 'B', poza: 'arata', t: 'O dată la patru ani, anul are trei sute șaizeci și șase de zile. Se numește an bisect, iar luna februarie are atunci douăzeci și nouă de zile.', s: { obiecte: cu(AN, 'a4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Anul are patru anotimpuri, a câte trei luni. Primăvara: martie, aprilie, mai. Vara: iunie, iulie, august. Toamna: septembrie, octombrie, noiembrie. Iarna: decembrie, ianuarie, februarie.', s: { obiecte: ANOTIMPURI } },
  { c: 'B', poza: 'arata', t: 'Vara, zilele sunt lungi și calde; iarna, scurte și reci. Cea mai lungă zi e în jurul lui douăzeci și unu iunie, iar cea mai scurtă, în jurul lui douăzeci și unu decembrie. Primăvara și toamna, în jurul lui douăzeci și unu martie și douăzeci și trei septembrie, ziua e egală cu noaptea.', s: { obiecte: ZI_LUNGA } },
  { c: 'B', poza: 'arata', t: 'Pentru perioade lungi folosim alte repere. Zece ani formează un deceniu, o sută de ani formează un secol, iar o mie de ani, un mileniu.', s: { obiecte: LUNGI } },
  { c: 'B', q: { text: 'Câte zile are un an bisect?', var: [366, 365, 360], corect: 366, bine: 'Corect! Anul bisect are o zi în plus: douăzeci și nouă februarie.', rau: 'Anul obișnuit are trei sute șaizeci și cinci de zile. Anul bisect are una în plus: trei sute șaizeci și șase.' }, s: { obiecte: AN } },
  { c: 'B', q: { text: 'În ce anotimp este luna iulie?', var: ['vara', 'primăvara', 'toamna'], corect: 'vara', bine: 'Bravo! Vara: iunie, iulie, august.', rau: 'Vara are lunile iunie, iulie și august. Iulie este vara.' }, s: { obiecte: ANOTIMPURI } },
  { c: 'B', q: { text: 'În ce anotimp sunt zilele cele mai lungi?', var: ['vara', 'iarna', 'toamna'], corect: 'vara', bine: 'Corect! Vara, Soarele răsare devreme și apune târziu.', rau: 'Iarna zilele sunt scurte. Cele mai lungi zile sunt vara, în jurul lui douăzeci și unu iunie.' }, s: { obiecte: ZI_LUNGA } },

  // Calendarul
  { cap: 6, c: 'B', poza: 'arata', t: 'Calendarul arată zilele, săptămânile și lunile anului, în ordine. Lunile anului sunt acestea.', s: { obiecte: [], creta: LUNI, cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Șapte luni au câte treizeci și una de zile, patru au câte treizeci, iar februarie are douăzeci și opt, sau douăzeci și nouă în anul bisect. Un truc: numără lunile pe încheieturile pumnului și pe gropițele dintre ele. Lunile de pe încheieturi au treizeci și una de zile.', s: { obiecte: ZILE_LUNI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Data unei zile are trei părți: ziua, luna și anul. Pe calendar găsim și sărbătorile. Întâi Decembrie este Ziua Națională a României.', s: { obiecte: DATA } },
  { c: 'B', q: { text: 'Câte zile are luna aprilie?', var: [30, 31, 28], corect: 30, bine: 'Corect! Aprilie, iunie, septembrie și noiembrie au câte treizeci de zile.', rau: 'Aprilie e în gropița dintre încheieturi, deci are treizeci de zile.' }, s: { obiecte: ZILE_LUNI } },
  { c: 'B', q: { text: 'Ce lună vine după august?', var: ['septembrie', 'iulie', 'octombrie'], corect: 'septembrie', bine: 'Bravo! Iulie, august, septembrie.', rau: 'Ordinea este: iulie, august, septembrie, octombrie. După august vine septembrie.' }, s: { obiecte: [], creta: LUNI, cretaY: 110 } },
  { c: 'B', q: { text: 'În ce zi este Ziua Națională a României?', var: ['întâi decembrie', 'întâi iunie', 'întâi ianuarie'], corect: 'întâi decembrie', bine: 'Corect! Întâi Decembrie este Ziua Națională.', rau: 'Întâi ianuarie e Anul Nou, iar întâi iunie, Ziua Copilului. Ziua Națională este întâi decembrie.' }, s: { obiecte: DATA, creta: [] } },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Citim împreună o pagină de calendar. Luna are treizeci și una de zile și începe într-o miercuri. Sâmbăta și duminica sunt scrise cu roșu.', s: { obiecte: [CAL, et('t1', 'o lună cu 31 de zile', 530, 120, '#fde68a', 17), et('t2', '1 = miercuri', 530, 180, '#bfdbfe', 17)] } },
  { c: 'B', q: { text: 'Ziua de 1 este miercuri. În ce zi a săptămânii este 8?', rostit: 'Ziua întâi este miercuri. În ce zi a săptămânii este ziua de opt?', var: ['miercuri', 'joi', 'marți'], corect: 'miercuri', bine: 'Bravo! După șapte zile, ziua săptămânii se repetă.', rau: 'O săptămână are șapte zile. Unu plus șapte fac opt, deci ziua de opt e tot miercuri.' } },
  { c: 'B', q: { text: 'Câte duminici are această lună?', var: [4, 5, 3], corect: 4, bine: 'Corect! Duminicile sunt în zilele de cinci, doisprezece, nouăsprezece și douăzeci și șase.', rau: 'Caută coloana D, cu roșu: cinci, doisprezece, nouăsprezece, douăzeci și șase. Sunt patru duminici.' } },
  { c: 'C', poza: 'gandeste', t: 'Luna asta se termină vineri. Deci luna următoare începe sâmbătă!' },
  { c: 'B', poza: 'arata', t: 'Prima capcană: cuvântul zi are două înțelesuri. Ziua întreagă are douăzeci și patru de ore, cu tot cu noaptea. Dar spunem zi și pentru partea luminoasă, de la răsărit la apus, care e mai lungă vara și mai scurtă iarna.', s: { obiecte: [et('z1', 'ziua întreagă = 24 de ore', 312, 120, '#fde68a', 22), et('z2', 'ziua-lumină: de la răsărit la apus', 312, 210, '#bfdbfe', 22)] } },
  { c: 'B', q: { text: 'Iarna, ziua-lumină e scurtă. Câte ore are atunci ziua întreagă?', var: [24, 8, 12], corect: 24, bine: 'Bravo! Ziua întreagă are mereu douăzeci și patru de ore.', rau: 'Iarna e lumină mai puține ore, dar ziua întreagă, cu tot cu noaptea, are tot douăzeci și patru de ore.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: luna din calendar e o perioadă de timp, ca martie sau aprilie; Luna de pe cer e un corp ceresc. Și anul școlar nu e totuna cu anul calendaristic: anul calendaristic începe la întâi ianuarie, iar anul școlar începe toamna, în septembrie.', s: { obiecte: [ob('l1', '🗓️', 'luna din calendar', 200, 110, 70), ob('l2', '🌙', 'Luna de pe cer', 424, 110, 70), et('y1', 'anul calendaristic: 1 ianuarie – 31 decembrie', 312, 250, '#fde68a', 18), et('y2', 'anul școlar: din septembrie până vara', 312, 310, '#bbf7d0', 18)] } },
  { c: 'B', q: { text: 'Cu ce lună începe anul calendaristic?', var: ['ianuarie', 'septembrie', 'martie'], corect: 'ianuarie', bine: 'Corect! Anul calendaristic începe la întâi ianuarie.', rau: 'În septembrie începe anul școlar, iar în martie, primăvara. Anul calendaristic începe cu ianuarie.' } },
  { c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Ține o săptămână un jurnal de observații: notează ora la care se întunecă, cum e vremea și ce se schimbă în natură. Poți face și un ceas cu umbră: un băț înfipt în pământ și pietricele la vârful umbrei, din oră în oră.', s: { obiecte: [et('j0', 'Jurnalul meu de observații', 312, 40, '#e0f2fe', 22), et('j1', 'Ziua: …   Ora apusului: …', 312, 110, '#ffffff', 19), et('j2', 'Vremea: …', 312, 170, '#ffffff', 19), et('j3', 'Ce s-a schimbat în natură: …', 312, 230, '#ffffff', 19)] } },
  { c: 'B', q: { text: 'Toamna, de la o săptămână la alta, se întunecă:', var: ['tot mai devreme', 'tot mai târziu', 'la aceeași oră'], corect: 'tot mai devreme', bine: 'Bravo! Toamna zilele se scurtează, până la cea mai scurtă zi, în decembrie.', rau: 'Toamna zilele devin tot mai scurte, deci se întunecă tot mai devreme.' } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre reperele de timp.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Schimbări care se repetă (zi și noapte, anotimpuri) și care nu se repetă.', '1 zi = 24 de ore (o rotație a Pământului). 1 oră = 60 de minute.', '1 săptămână = 7 zile. 1 lună = 28–31 de zile.', '1 an = 12 luni = 365 de zile; anul bisect are 366.', 'Anotimpurile: câte trei luni; vara zile lungi, iarna zile scurte.', 'Umbra: lungă dimineața și seara, scurtă la amiază.', 'Deceniu = 10 ani, secol = 100 de ani, mileniu = 1 000 de ani.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['rotație: învârtirea Pământului în jurul axei sale', 'an bisect: an cu 366 de zile', 'zile lucrătoare: de luni până vineri', 'calendar: arată zilele, săptămânile și lunile anului', 'deceniu, secol, mileniu: 10, 100, 1 000 de ani'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Unele schimbări se repetă (ziua și noaptea, anotimpurile, forma Lunii); altele se petrec o singură dată (o casă nouă, un pod).',
    'Pământul se rotește în jurul axei sale: o rotație = o zi = 24 de ore. O oră are 60 de minute; un minut, 60 de secunde.',
    'O săptămână are 7 zile (luni–vineri zile lucrătoare; sâmbătă și duminică). O lună are 28–31 de zile.',
    'Pământul ocolește Soarele într-un an: 12 luni, 365 de zile. Anul bisect (o dată la 4 ani) are 366 de zile; februarie are atunci 29.',
    'Anotimpurile: primăvara (martie–mai), vara (iunie–august), toamna (septembrie–noiembrie), iarna (decembrie–februarie).',
    'Cea mai lungă zi: în jurul lui 21 iunie; cea mai scurtă: în jurul lui 21 decembrie. Umbra e cea mai scurtă la amiază.',
    'Deceniu = 10 ani, secol = 100 de ani, mileniu = 1 000 de ani. 1 Decembrie este Ziua Națională a României.',
  ],
  cuvinte: [
    { cuvant: 'rotație', sens: 'învârtirea Pământului în jurul axei sale (o zi)' },
    { cuvant: 'an bisect', sens: 'an cu 366 de zile, o dată la patru ani' },
    { cuvant: 'zile lucrătoare', sens: 'zilele de luni până vineri' },
    { cuvant: 'calendar', sens: 'arată în ordine zilele, săptămânile și lunile anului' },
    { cuvant: 'deceniu / secol / mileniu', sens: '10 / 100 / 1 000 de ani' },
  ],
  intrebari: [
    { q: 'Câte zile are anul obișnuit și câte are anul bisect?', r: 'Anul obișnuit are 365 de zile, anul bisect 366.' },
    { q: 'De ce avem zi și noapte?', r: 'Pentru că Pământul se rotește: partea întoarsă spre Soare are zi, cealaltă noapte.' },
    { q: 'Ce luni au câte 30 de zile?', r: 'Aprilie, iunie, septembrie și noiembrie.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Oră: 60 de minute. Zi: 24 de ore. Săptămână: 7 zile. An: 12 luni, 365 de zile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Câte zile are o săptămână?', null, 7, [5, 12], 'Luni, marți, miercuri, joi, vineri, sâmbătă, duminică.'),
    e('Ce lună vine după aprilie?', null, 'mai', ['martie', 'iunie'], 'Ordinea: martie, aprilie, mai, iunie.'),
    e('Pământul ocolește Soarele într-un:', null, 'an', ['zi', 'oră'], 'Ocolul Soarelui durează un an.'),
    e('Câte luni are un an?', null, 12, [10, 7], 'De la ianuarie la decembrie sunt douăsprezece luni.'),
    // mediu
    e('Câte minute au două ore?', null, 120, [60, 200], 'O oră are șaizeci de minute.'),
    e('Ziua de 3 e luni. În ce zi a săptămânii e 10?', 'Ziua de trei este luni. În ce zi a săptămânii este ziua de zece?', 'luni', ['marți', 'duminică'], 'După șapte zile, ziua săptămânii se repetă.'),
    e('Când e umbra cea mai lungă?', null, 'dimineața devreme', ['la amiază', 'la ora prânzului'], 'Când Soarele e jos, umbrele sunt lungi.'),
    e('Luna octombrie este în anotimpul:', null, 'toamna', ['vara', 'iarna'], 'Toamna: septembrie, octombrie, noiembrie.'),
    e('Câte zile are februarie într-un an obișnuit?', null, 28, [30, 31], 'Februarie are douăzeci și opt de zile, iar în anul bisect, douăzeci și nouă.'),
    e('Câți ani are un secol?', null, 100, [10, 1000], 'Deceniu: zece ani. Secol: o sută. Mileniu: o mie.'),
    // de gândire
    e('În ce lună e cea mai scurtă zi-lumină a anului?', null, 'decembrie', ['iunie', 'martie'], 'Cea mai scurtă zi e în jurul lui douăzeci și unu decembrie.'),
    e('Anul școlar începe în:', null, 'septembrie', ['ianuarie', 'iunie'], 'Anul calendaristic începe în ianuarie, anul școlar, toamna.'),
    e('Ora 18 înseamnă:', 'Ora optsprezece înseamnă:', 'șase seara', ['opt seara', 'șase dimineața'], 'Optsprezece minus doisprezece fac șase: ora șase seara.'),
    e('Ce schimbare se repetă în fiecare zi?', null, 'ziua și noaptea', ['construirea unei case', 'deschiderea unui drum'], 'Ziua și noaptea se repetă mereu, pentru că Pământul se rotește.'),
  ];
}
