// Arte vizuale și abilități practice, clasa a III-a (varianta Completă): culorile calde și reci – de unde le vine
// numele; roata culorilor (primare, binare), jumătatea caldă și cea rece; temperatura relativă (verde gălbui și verde
// albăstrui, roșu aprins și roșu vișiniu); neutrele (nonculorile); contrastul cald-rece și culorile complementare;
// dominanta caldă sau rece și starea tabloului; centrul de interes; perspectiva aeriană (excepția: soarele, luminile);
// capcane: galbenul pe alb, amestecul complementarelor dă maro cenușiu, prea multe culori aprinse; aplicăm: Monet
// (Impresie, răsărit de soare), Van Gogh (Noaptea înstelată), Ion Andreescu (peisaje de iarnă) – toate din domeniul
// public, doar descrise; proiectul „aceeași casă, cald și rece”, cu culori netoxice. Varianta De bază: cl3-arte-calde-reci.
// Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-calde-reci-complet', baza: 'cl3-arte-calde-reci', titlu: 'Culori calde și culori reci', icon: '🌗', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-culori-calde-reci'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
// o pată de culoare: un cartonaș colorat, cu numele scris pe el
const pata = (k, w, bg, x, y, c = '#ffffff', m = 22) => ({ k, w, box: true, bg, c, m, x, y });
const eticheta = (k, w, x, y, m = 20, bg = '#fef3c7') => ({ k, w, box: true, bg, c: INCHIS, m, x, y });

// roata culorilor: jumătatea caldă în dreapta (galben, portocaliu, roșu), cea rece în stânga (violet, albastru, verde);
// complementarele stau față în față: galben–violet, portocaliu–albastru, roșu–verde
const FELII = [['#facc15', -60], ['#f97316', 0], ['#dc2626', 60], ['#7c3aed', 120], ['#2563eb', 180], ['#16a34a', 240]];
const punct = (a) => `${(100 + 92 * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(100 + 92 * Math.sin((a * Math.PI) / 180)).toFixed(1)}`;
const felie = ([cul, u]) => `<path d="M100 100 L${punct(u - 30)} A92 92 0 0 1 ${punct(u + 30)} Z" fill="${cul}" stroke="#fff" stroke-width="3"/>`;
const roata = (linie) => svg(
  FELII.map(felie).join('') + (linie ? '<line x1="100" y1="2" x2="100" y2="198" stroke="#fff" stroke-width="5" stroke-dasharray="10 7"/>' : ''),
  200, 200,
);
const ROATA = (linie = false) => ({ k: 'roata', img: roata(linie), m: 250, x: 170, y: 200 });

// două peisaje mici: același deal, cu dominantă caldă (apus de vară) și cu dominantă rece (noapte de iarnă)
const peisaj = (cer1, cer2, astru, deal1, deal2, casa) => svg(
  `<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cer1}"/><stop offset="1" stop-color="${cer2}"/></linearGradient></defs>` +
    `<rect width="220" height="160" rx="10" fill="url(#c)"/><circle cx="160" cy="48" r="20" fill="${astru}"/>` +
    `<path d="M0 110 Q60 70 120 105 T220 95 V160 H0 Z" fill="${deal2}"/><path d="M0 135 Q80 100 150 130 T220 128 V160 H0 Z" fill="${deal1}"/>` +
    `<rect x="45" y="104" width="34" height="26" fill="${casa}"/><path d="M40 106 L62 88 L84 106 Z" fill="${deal1}"/>`,
  220, 160,
);
const CALD = peisaj('#f97316', '#fde047', '#fff7ed', '#b91c1c', '#c2410c', '#fde68a');
const RECE = peisaj('#1e1b4b', '#3b82f6', '#fef9c3', '#1e3a8a', '#6d28d9', '#e0e7ff');
// farul pe mal, noaptea: o singură pată caldă într-un tablou rece
const FAR = svg(
  '<rect width="300" height="200" rx="10" fill="#1e1b4b"/><rect y="120" width="300" height="80" fill="#1d4ed8"/>' +
    '<path d="M0 150 Q70 140 140 152 T300 148" stroke="#60a5fa" stroke-width="3" fill="none"/>' +
    '<path d="M20 120 Q40 108 70 116 L80 120 Z" fill="#93c5fd" opacity=".7"/>' +
    '<path d="M180 200 L190 130 L250 130 L270 200 Z" fill="#334155"/><rect x="205" y="60" width="26" height="72" fill="#e2e8f0"/>' +
    '<rect x="205" y="80" width="26" height="10" fill="#dc2626"/><rect x="205" y="105" width="26" height="10" fill="#dc2626"/>' +
    '<rect x="203" y="44" width="30" height="18" fill="#facc15"/><path d="M218 52 L60 20 L60 84 Z" fill="#fef08a" opacity=".8"/>',
  300, 200,
);
// trei dealuri unul după altul: cel din față puternic, cel din spate palid și albăstrui
const DEALURI = svg(
  '<rect width="300" height="200" rx="10" fill="#e0f2fe"/>' +
    '<path d="M0 95 Q70 55 150 90 T300 80 V200 H0 Z" fill="#bfd3e6"/>' +
    '<path d="M0 130 Q90 90 180 125 T300 120 V200 H0 Z" fill="#6b9a8b"/>' +
    '<path d="M0 165 Q100 130 200 160 T300 158 V200 H0 Z" fill="#4d7c0f"/><path d="M40 170 l14 -30 l14 30 Z" fill="#7c2d12"/>',
  300, 200,
);
// o schemă simplă, nu o copie: soare portocaliu mic în ceața albastră a unui port
const PORT = svg(
  '<rect width="300" height="200" rx="10" fill="#7b93a8"/><rect y="120" width="300" height="80" fill="#5f7a8f"/>' +
    '<circle cx="170" cy="80" r="14" fill="#f97316"/>' +
    [128, 140, 152, 164].map((y, i) => `<rect x="${158 - i * 2}" y="${y}" width="${24 + i * 4}" height="4" rx="2" fill="#fb923c"/>`).join('') +
    '<path d="M60 160 q20 -10 40 0" stroke="#1e293b" stroke-width="5" fill="none"/><path d="M110 175 q18 -9 36 0" stroke="#1e293b" stroke-width="5" fill="none"/>',
  300, 200,
);
// proiectul: aceeași căsuță, în stânga la amiază de vară, în dreapta într-o noapte de iarnă
const DOUA_CASE = svg(
  '<rect width="150" height="180" fill="#fde047"/><rect x="150" width="150" height="180" fill="#312e81"/>' +
    '<circle cx="40" cy="35" r="18" fill="#f97316"/><circle cx="255" cy="35" r="14" fill="#facc15"/>' +
    '<rect y="140" width="150" height="40" fill="#ea580c"/><rect x="150" y="140" width="150" height="40" fill="#bfdbfe"/>' +
    '<rect x="45" y="95" width="60" height="45" fill="#dc2626"/><path d="M38 97 L75 65 L112 97 Z" fill="#9a3412"/><rect x="65" y="110" width="16" height="16" fill="#fde68a"/>' +
    '<rect x="195" y="95" width="60" height="45" fill="#3b82f6"/><path d="M188 97 L225 65 L262 97 Z" fill="#6d28d9"/><rect x="215" y="110" width="16" height="16" fill="#facc15"/>' +
    '<line x1="150" y1="0" x2="150" y2="180" stroke="#fff" stroke-width="4"/>',
  300, 180,
);

const PRIMARE_BINARE = coloanaCuv([
  ['r1', 'galben + roșu = portocaliu'],
  ['r2', 'galben + albastru = verde'],
  ['r3', 'roșu + albastru = violet'],
], 120, { m: 19, bg: '#fef3c7', c: INCHIS }, 80, 460);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi intrăm adânc în lumea culorilor calde și reci. Aflăm de unde le vine numele, cum se ajută una pe alta și cum pot face un tablou vesel sau liniștit.' },
  { c: 'C', poza: 'gandeste', t: 'O culoare nu are termometru. De ce spunem că e caldă?' },
  { c: 'B', poza: 'arata', t: 'Așa e, nu are! Le dăm nume după lucrurile pe care ni le amintesc. Galbenul, portocaliul și roșul ne duc cu gândul la soare, la foc și la jar. Albastrul, verdele și violetul ne amintesc de apă, de gheață și de umbra pădurii.', s: { obiecte: rand([['soare', '☀️', 'soare'], ['foc', '🔥', 'foc'], ['gheata', '🧊', 'gheață'], ['val', '🌊', 'apă']], 170, { m: 90 }) } },
  { c: 'B', q: { text: 'La ce te gândești când vezi un portocaliu aprins?', rostit: null, var: ['la foc și la soare', 'la gheață', 'la umbra pădurii'], corect: 'la foc și la soare', bine: 'Corect! De aceea portocaliul este o culoare caldă: ne amintește de lucruri care încălzesc.', rau: 'Portocaliul ne amintește de foc și de soare, care încălzesc. De aceea îl numim culoare caldă.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Așezăm culorile pe roata culorilor. Culorile primare sunt galbenul, roșul și albastrul: nu le putem obține amestecând alte culori. Între ele stau culorile binare, fiecare născută din două primare.', s: { obiecte: [ROATA(), ...PRIMARE_BINARE] } },
  { c: 'B', poza: 'arata', t: 'Acum trasăm o linie prin mijlocul roții. În dreapta stă jumătatea caldă: galben, portocaliu, roșu. În stânga, jumătatea rece: violet, albastru, verde. Fiecare culoare caldă are în fața ei o culoare rece.', s: { obiecte: [ROATA(true), eticheta('lc', 'jumătatea caldă', 450, 140, 24, '#fed7aa'), eticheta('lr', 'jumătatea rece', 450, 260, 24, '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'Un secret de pictor: temperatura unei culori se schimbă puțin după ce are în ea. Verdele gălbui pare mai cald decât verdele albăstrui. Roșul vișiniu, cu o umbră de albastru, e mai rece decât roșul aprins.', s: { obiecte: [pata('vg', 'verde gălbui', '#84cc16', 170, 110, INCHIS), pata('va', 'verde albăstrui', '#0f766e', 454, 110), pata('ra', 'roșu aprins', '#ef4444', 170, 250), pata('rv', 'roșu vișiniu', '#9f1239', 454, 250), { k: 'mc', w: 'mai cald', m: 20, x: 170, y: 175 }, { k: 'mr', w: 'mai rece', m: 20, x: 454, y: 175 }] } },
  { c: 'B', q: { text: 'Care verde pare mai cald?', rostit: null, var: ['verdele gălbui', 'verdele albăstrui'], corect: 'verdele gălbui', bine: 'Bravo! Galbenul din el îl încălzește. Verdele albăstrui are mai mult albastru, deci pare mai rece.', rau: 'Verdele gălbui are în el galben, o culoare caldă. De aceea pare mai cald decât verdele albăstrui.' } },
  { c: 'B', poza: 'arata', t: 'Albul, negrul și griul nu stau pe roată. Le numim culori neutre sau nonculori. Nu încălzesc și nu răcoresc, dar fac culorile de lângă ele să pară mai luminoase sau mai stinse.', s: { obiecte: [pata('alb', 'alb', '#ffffff', 170, 170, INCHIS, 28), pata('gri', 'gri', '#9ca3af', 312, 170, INCHIS, 28), pata('negru', 'negru', '#111827', 454, 170, '#ffffff', 28), { k: 'nn', w: 'nonculori', m: 26, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Culorile aflate față în față pe roată se numesc complementare: roșu cu verde, galben cu violet, albastru cu portocaliu. În fiecare pereche, una e caldă și una e rece. Puse una lângă alta, se aprind reciproc: acesta e cel mai puternic contrast cald-rece.', s: { obiecte: [ROATA(), ...coloanaCuv([['p1', 'roșu și verde'], ['p2', 'galben și violet'], ['p3', 'albastru și portocaliu']], 120, { m: 22, bg: '#fef3c7', c: INCHIS }, 80, 460)] } },
  { c: 'B', q: { text: 'Care este culoarea complementară a albastrului?', rostit: null, var: ['portocaliul', 'violetul', 'verdele'], corect: 'portocaliul', bine: 'Corect! Albastrul și portocaliul stau față în față pe roată: unul e rece, celălalt e cald.', rau: 'Pe roată, în fața albastrului stă portocaliul. Violetul și verdele sunt doar vecinii albastrului.' } },
  { c: 'B', poza: 'arata', t: 'Culorile care se văd cel mai mult într-un tablou formează dominanta lui. Dacă sunt mai ales calde, tabloul are o dominantă caldă și pare vesel, plin de energie. Dacă sunt mai ales reci, are o dominantă rece și pare liniștit, uneori trist.', s: { obiecte: [{ k: 'cald', img: CALD, m: 250, h: 182, x: 165, y: 170 }, { k: 'rece', img: RECE, m: 250, h: 182, x: 459, y: 170 }, eticheta('dc', 'dominantă caldă', 165, 300, 20, '#fed7aa'), eticheta('dr', 'dominantă rece', 459, 300, 20, '#bfdbfe')] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum pictăm împreună, în gând, un far pe malul mării, noaptea. Întâi alegem dominanta. Ce zici, cum va fi tabloul?', s: { obiecte: [{ k: 'far', img: FAR, m: 330, h: 220, x: 312, y: 190 }] } },
  { c: 'C', poza: 'gandeste', t: 'E noapte și e mare... Deci dominanta e rece: cer bleumarin și apă albastră.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Lumina farului o pictăm cu galben și portocaliu. Fiind singura pată caldă dintr-un tablou rece, ea devine centrul de interes: locul unde privirea ajunge prima.', s: { obiecte: [{ k: 'far', img: FAR, m: 330, h: 220, x: 312, y: 190 }, eticheta('ci', 'centrul de interes', 470, 50, 20, '#fde68a')] } },
  { c: 'B', q: { text: 'Pictăm marea din jurul farului. Ce culori alegem?', rostit: null, var: ['albastru și verde', 'roșu și portocaliu', 'galben aprins'], corect: 'albastru și verde', bine: 'Bravo! Marea rece păstrează dominanta rece, iar lumina farului rămâne singura pată caldă.', rau: 'Dacă și marea ar fi caldă, lumina farului nu s-ar mai vedea. Marea o pictăm cu albastru și verde.' } },
  { c: 'B', poza: 'arata', t: 'Acum adăugăm depărtarea. Dealurile din față le pictăm cu culori puternice. Cele din spate devin tot mai palide și mai albăstrui. Pictorii numesc asta perspectivă aeriană: aerul dintre noi și lucrurile îndepărtate le face să pară albăstrui.', s: { obiecte: [{ k: 'dealuri', img: DEALURI, m: 330, h: 220, x: 312, y: 170 }, eticheta('ld', 'departe: reci, palide', 312, 330, 20, '#bfdbfe')] } },
  { c: 'C', poza: 'gandeste', t: 'Dar soarele de la apus e departe și totuși e portocaliu. Cum așa?' },
  { c: 'B', poza: 'bucuros', t: 'Bine ai observat! Soarele și luminile sunt excepția: ele strălucesc și de departe. Regula cu culorile reci și palide în depărtare e pentru dealuri, păduri și munți, pe care aerul îi învăluie.' },
  { c: 'B', q: { text: 'Avem trei dealuri, unul în spatele altuia. Care e cel mai palid și mai albăstrui?', rostit: null, var: ['cel mai îndepărtat', 'cel din față', 'cel din mijloc'], corect: 'cel mai îndepărtat', bine: 'Corect! Cu cât un deal e mai departe, cu atât mai mult aer stă între noi și el, deci pare mai palid și mai albăstrui.', rau: 'Dealul cel mai îndepărtat are cel mai mult aer în fața lui. El e cel mai palid și mai albăstrui.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: credem că o culoare caldă se vede bine oriunde. Un titlu galben pe o foaie albă aproape dispare, pentru că amândouă sunt foarte luminoase. Galbenul are nevoie de un vecin închis, de exemplu violet.', s: { obiecte: [pata('ga', 'VARA', '#ffffff', 170, 170, '#fde047', 54), pata('gv', 'VARA', '#4c1d95', 454, 170, '#fde047', 54), { k: 'g1', w: 'se pierde', m: 20, x: 170, y: 260 }, { k: 'g2', w: 'se citește', m: 20, x: 454, y: 260 }] } },
  { c: 'B', q: { text: 'Scrii un titlu cu galben. Pe ce fond se citește cel mai bine?', rostit: null, var: ['pe violet închis', 'pe alb', 'pe galben pal'], corect: 'pe violet închis', bine: 'Bravo! Violetul închis e și rece, și întunecat, iar galbenul strălucește pe el. Sunt chiar complementare.', rau: 'Pe alb sau pe galben pal, galbenul se pierde. Pe violet închis se vede cel mai bine.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: amestecul complementarelor. Dacă amestecăm pe paletă roșu cu verde, nu iese o culoare vie, ci un maro cenușiu. Complementarele le punem una lângă alta, nu una peste alta, când vrem culori strălucitoare.', s: { obiecte: [pata('cr', 'roșu', '#dc2626', 130, 110), pata('cv', 'verde', '#16a34a', 312, 110), pata('cm', 'maro cenușiu', '#7c6f5b', 494, 110)], creta: ['roșu + verde = maro cenușiu'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: prea multe culori aprinse peste tot. Dacă tot tabloul e roșu și portocaliu, nimic nu mai iese în evidență. Alegem o dominantă și păstrăm culorile puternice pentru centrul de interes.', s: { obiecte: [{ k: 'cald', img: CALD, m: 250, h: 182, x: 165, y: 170 }, { k: 'far', img: FAR, m: 250, h: 167, x: 459, y: 170 }, eticheta('t1', 'totul aprins', 165, 300), eticheta('t2', 'o singură pată caldă', 459, 300)], creta: [] } },
  { c: 'B', q: { text: 'Ce obținem dacă amestecăm pe paletă galben cu violet?', rostit: null, var: ['un maro cenușiu', 'un galben strălucitor', 'un violet aprins'], corect: 'un maro cenușiu', bine: 'Corect! Galbenul și violetul sunt complementare. Amestecate, se sting una pe alta și dau un maro cenușiu.', rau: 'Galbenul și violetul sunt complementare. Amestecate se sting una pe alta și dau un maro cenușiu, nu o culoare vie.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Marii pictori au folosit aceste secrete. Claude Monet a pictat un port în ceața dimineții, cu un soare portocaliu mic deasupra apei albastre. Deși e mic, soarele sare în ochi, datorită contrastului cald-rece.', s: { obiecte: [{ k: 'port', img: PORT, m: 300, h: 200, x: 312, y: 160 }, eticheta('pt', 'Monet, Impresie, răsărit de soare, 1872', 312, 310, 18)] } },
  { c: 'B', poza: 'arata', t: 'Vincent van Gogh, în Noaptea înstelată, a pus stele și o lună galbene, calde, pe un cer albastru care se învârte în spirale. Iar pictorul român Ion Andreescu a pictat ierni cu zăpadă în albastru și gri, reci și liniștite.', s: { obiecte: [{ k: 'vg', e: '🌌', m: 90, x: 100, y: 120 }, eticheta('vgt', 'Van Gogh, Noaptea înstelată, 1889', 370, 120), { k: 'ia', e: '🌨️', m: 90, x: 100, y: 280 }, eticheta('iat', 'Ion Andreescu, peisaje de iarnă', 370, 280)] } },
  { c: 'B', poza: 'arata', t: 'Acum, proiectul tău. Împarte o foaie în două. În stânga pictezi o căsuță la amiază, vara, cu dominantă caldă. În dreapta, aceeași căsuță într-o noapte de iarnă, cu dominantă rece.', s: { obiecte: [{ k: 'case', img: DOUA_CASE, m: 330, h: 198, x: 312, y: 170 }, eticheta('cv', 'vara: caldă', 230, 310, 20, '#fed7aa'), eticheta('ci', 'iarna: rece', 394, 310, 20, '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'Lucrăm cu guașă sau acuarelă netoxică, cu un pahar de apă curată și un șervețel. Spălăm pensula între culori, nu o ducem la gură, iar la sfârșit ne spălăm pe mâini. Dacă vrei să decupezi tabloul, folosește o foarfecă cu vârful rotunjit.', s: { obiecte: rand([['pens', '🖌️', 'pensulă curată'], ['pahar', '🥛', 'apă curată'], ['foarf', '✂️', 'vârf rotunjit']], 170, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'În stânga am făcut un soare portocaliu și un acoperiș roșu. În dreapta, o lună galbenă pe un cer violet. Parcă sunt două case diferite!', s: { obiecte: [{ k: 'case', img: DOUA_CASE, m: 330, h: 198, x: 312, y: 170 }] } },
  { c: 'B', q: { text: 'Luna galbenă pe cerul violet: ce fel de contrast ai folosit?', rostit: 'Ai pictat o lună galbenă pe cerul violet. Ce fel de contrast ai folosit?', var: ['cald-rece', 'cald-cald', 'numai neutre'], corect: 'cald-rece', bine: 'Bravo! Galbenul e cald, violetul e rece, ba chiar sunt complementare. De aceea luna strălucește.', rau: 'Galbenul e o culoare caldă, iar violetul una rece. Împreună fac un contrast cald-rece.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum lucrăm cu temperatura culorilor.', s: { obiecte: [], card: { titlu: '⭐ Culori calde și reci', randuri: ['Calde: galben, portocaliu, roșu', 'Reci: verde, albastru, violet', 'Complementarele stau față în față', 'Dominanta dă starea tabloului', 'Departe: culori reci și palide'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Calde: galben, portocaliu, roșu. Reci: verde, albastru, violet. Complementarele stau față în față pe roata culorilor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care sunt culorile primare?', null, 'galben, roșu, albastru', ['verde, violet, portocaliu', 'alb, negru, gri'], 'Culorile primare nu se obțin din amestec.'),
    b('Care dintre aceste culori este rece?', null, 'violetul', ['roșul', 'portocaliul']),
    b('Cum se mai numesc albul, negrul și griul?', null, 'nonculori', ['culori calde', 'culori primare'], 'Albul, negrul și griul nu stau pe roata culorilor.'),
    // mediu
    e('Care este culoarea complementară a roșului?', null, 'verdele', ['portocaliul', 'violetul'], 'Complementara stă în fața culorii, pe roată.'),
    e('Un tablou pictat mai ales cu albastru și violet are o dominantă...', null, 'rece', ['caldă', 'neutră'], 'Dominanta o dau culorile care se văd cel mai mult.'),
    e('Amesteci pe paletă roșu cu verde. Ce obții?', null, 'un maro cenușiu', ['un roșu aprins', 'un verde viu'], 'Complementarele amestecate se sting una pe alta.'),
    // de gândire
    e('⛵ Vrei ca o barcă să iasă în evidență pe o mare albastră. Cu ce o pictezi?', 'Vrei ca o barcă să iasă în evidență pe o mare albastră. Cu ce culoare o pictezi?', 'portocaliu', ['albastru deschis', 'verde albăstrui'], 'Pe un fond rece, o pată caldă devine centrul de interes.'),
    e('⛰️ De ce pictăm munții din depărtare albăstrui și palizi?', 'De ce pictăm munții din depărtare albăstrui și palizi?', 'ca să pară departe', ['ca să pară aproape', 'ca să pară fierbinți'], 'Perspectiva aeriană: aerul face depărtarea palidă și albăstruie.'),
  ];
}
