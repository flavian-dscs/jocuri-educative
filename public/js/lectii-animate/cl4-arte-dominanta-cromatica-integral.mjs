// Arte vizuale și abilități practice, clasa a IV-a (varianta Integrală): compoziția și dominanta cromatică — toată lecția
// de la școală, spusă concis. Ce știm deja: culorile primare și binare. Culorile: calde, reci, nuanțe, tonuri, griul
// colorat. Dominanta cromatică: definiția, ziua însorită și ziua ploioasă, pata de altă culoare (centrul de interes),
// dominanta luminoasă sau întunecată. Regulile compoziției, stabilite înainte: formatul foii, dominanta, orizontul (sus
// sau jos, nu la mijloc), centrul de interes, planurile (aproape: mare, viu; departe: mic, palid). Compoziții pornind de
// la cuvinte-cheie; compoziția pe calculator (găleata, pensula, formele, anularea, salvarea). Exersăm și capcane (fără
// dominantă, culori noroioase, umbre negre, ploaia groasă). Aplicăm: Monet, Caillebotte, Grigorescu (doar descriși),
// „Strada mea pe soare și pe ploaie”. Varianta De bază: cl4-arte-dominanta-cromatica. Profesor: Penso.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-dominanta-cromatica-integral', baza: 'cl4-arte-dominanta-cromatica', titlu: 'Compoziția și dominanta cromatică: zi însorită, zi ploioasă', icon: '🌦️', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-dominanta-cromatica'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Calde, reci, nuanțe, tonuri', 'Dominanta cromatică', 'Regulile compoziției', 'Cuvinte-cheie și calculator', 'Exersăm și capcane', 'Aplicăm', 'Fișa lecției'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
const et = (k, w, x, y, m = 20, bg = '#fef3c7') => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
const pata = (k, w, bg, x, y, c = '#ffffff', m = 20) => ({ k, w, box: true, bg, c, m, x, y });
const IMG = (k, img, x, y, m) => ({ k, img, x, y, m, h: Math.round((m * 200) / 300) });

// același parc, în două feluri de vreme
const VREME = {
  soare: { cer: '#7dd3fc', cer2: '#e0f2fe', iarba: '#a3e635', coroana: '#65a30d', perete: '#fde68a', acoperis: '#f97316', haina: '#facc15' },
  ploaie: { cer: '#475569', cer2: '#94a3b8', iarba: '#3f6212', coroana: '#14532d', perete: '#94a3b8', acoperis: '#334155', haina: '#1e3a8a' },
};
const parc = (v) => {
  const p = VREME[v];
  return svg(
    `<defs><linearGradient id="c${v}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.cer}"/><stop offset="1" stop-color="${p.cer2}"/></linearGradient></defs>` +
      `<rect width="300" height="200" rx="10" fill="url(#c${v})"/><rect y="130" width="300" height="70" fill="${p.iarba}"/>` +
      (v === 'soare'
        ? '<circle cx="250" cy="40" r="20" fill="#facc15"/>' + Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `<line x1="${(250 + 26 * Math.cos(a)).toFixed(1)}" y1="${(40 + 26 * Math.sin(a)).toFixed(1)}" x2="${(250 + 36 * Math.cos(a)).toFixed(1)}" y2="${(40 + 36 * Math.sin(a)).toFixed(1)}" stroke="#f59e0b" stroke-width="4"/>`; }).join('')
        : '<ellipse cx="90" cy="34" rx="60" ry="20" fill="#334155"/><ellipse cx="210" cy="30" rx="70" ry="22" fill="#1e293b"/>') +
      `<rect x="30" y="86" width="70" height="50" fill="${p.perete}"/><polygon points="22,88 108,88 65,56" fill="${p.acoperis}"/><rect x="56" y="108" width="18" height="28" fill="#78350f"/>` +
      `<rect x="196" y="100" width="10" height="44" fill="#78350f"/><circle cx="201" cy="88" r="28" fill="${p.coroana}"/>` +
      (v === 'soare' ? '<ellipse cx="214" cy="146" rx="22" ry="4" fill="#4d7c0f"/>' : '<ellipse cx="150" cy="176" rx="36" ry="7" fill="#94a3b8"/><ellipse cx="250" cy="160" rx="24" ry="5" fill="#94a3b8"/>') +
      `<circle cx="140" cy="128" r="7" fill="#f6c79f"/><rect x="133" y="135" width="14" height="20" rx="3" fill="${p.haina}"/><path d="M136 155 v14 M144 155 v14" stroke="${INCHIS}" stroke-width="3"/>` +
      (v === 'ploaie'
        ? '<path d="M118 120 A22 18 0 0 1 162 120 Z" fill="#dc2626"/><line x1="149" y1="104" x2="149" y2="142" stroke="#111827" stroke-width="2"/>' + Array.from({ length: 30 }, (_, i) => `<line x1="${10 + (i % 10) * 30 + Math.floor(i / 10) * 9}" y1="${50 + Math.floor(i / 10) * 40}" x2="${2 + (i % 10) * 30 + Math.floor(i / 10) * 9}" y2="${66 + Math.floor(i / 10) * 40}" stroke="#e2e8f0" stroke-width="2"/>`).join('')
        : ''),
    300, 200,
  );
};
const SOARE = parc('soare'), PLOAIE = parc('ploaie');
const DOUA = [IMG('soare', SOARE, 165, 160, 290), IMG('ploaie', PLOAIE, 459, 160, 290), et('d1', 'dominantă caldă, luminoasă', 165, 280, 17, '#fed7aa'), et('d2', 'dominantă rece, întunecată', 459, 280, 17, '#bfdbfe')];

// orizontul sus sau jos: cât cer și cât pământ intră în tablou
const orizont = (y) => svg(
  `<rect width="300" height="200" rx="10" fill="#64748b"/><ellipse cx="55" cy="${Math.round(Math.max(16, y * 0.35))}" rx="45" ry="${Math.round(Math.min(20, y * 0.22))}" fill="#334155"/><ellipse cx="245" cy="${Math.round(Math.max(18, y * 0.45))}" rx="48" ry="${Math.round(Math.min(22, y * 0.25))}" fill="#1e293b"/>` +
    `<rect y="${y}" width="300" height="${200 - y}" fill="#3f6212"/><rect x="130" y="${y - 30}" width="40" height="30" fill="#94a3b8"/><polygon points="124,${y - 30} 176,${y - 30} 150,${y - 48}" fill="#334155"/>`,
  300, 200,
);
// planurile: un copac mare și viu în față, dealuri și copaci mici, palizi, în spate
const PLANURI = svg(
  '<rect width="300" height="200" rx="10" fill="#e0f2fe"/><path d="M0 110 Q80 70 160 100 Q230 75 300 95 V200 H0 Z" fill="#a5b4c8"/>' +
    [180, 210, 240].map((x) => `<rect x="${x - 2}" y="92" width="4" height="12" fill="#94a3b8"/><circle cx="${x}" cy="88" r="8" fill="#9fb3a5"/>`).join('') +
    '<path d="M0 140 Q120 120 300 145 V200 H0 Z" fill="#65a30d"/>' +
    '<rect x="56" y="110" width="16" height="80" fill="#78350f"/><circle cx="64" cy="90" r="42" fill="#15803d"/><circle cx="50" cy="80" r="6" fill="#dc2626"/><circle cx="80" cy="100" r="6" fill="#dc2626"/>',
  300, 200,
);
// tabloul împărțit: jumătate caldă, jumătate rece, fără nicio dominantă
const JUMATATE = svg(
  '<rect width="150" height="200" fill="#fb923c"/><rect x="150" width="150" height="200" fill="#1d4ed8"/>' +
    '<circle cx="75" cy="60" r="24" fill="#facc15"/><ellipse cx="225" cy="55" rx="50" ry="18" fill="#1e293b"/>' +
    '<rect y="140" width="150" height="60" fill="#dc2626"/><rect x="150" y="140" width="150" height="60" fill="#14532d"/>' +
    '<rect x="110" y="100" width="80" height="50" fill="#fde68a"/><polygon points="102,100 198,100 150,70" fill="#7c3aed"/>',
  300, 200,
);
const PRIMARE = [pata('g', 'galben', '#facc15', 130, 90, INCHIS), pata('r', 'roșu', '#dc2626', 312, 90), pata('a', 'albastru', '#2563eb', 494, 90), pata('p', 'portocaliu', '#f97316', 221, 200), pata('v', 'verde', '#16a34a', 403, 200), pata('vi', 'violet', '#7c3aed', 312, 290)];
const CALDE_RECI = [pata('c1', 'galben', '#facc15', 130, 90, INCHIS), pata('c2', 'portocaliu', '#f97316', 312, 90), pata('c3', 'roșu', '#dc2626', 494, 90), pata('r1', 'albastru', '#2563eb', 130, 200), pata('r2', 'verde', '#16a34a', 312, 200), pata('r3', 'violet', '#7c3aed', 494, 200), et('cr', 'sus: calde · jos: reci', 312, 300, 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi învățăm toată lecția despre compoziție și dominanta cromatică. Pictăm vremea: același parc într-o zi însorită și într-o zi ploioasă. Aflăm și cum ne plănuim tabloul după reguli.', s: { obiecte: rand([['s', '☀️', 'zi însorită'], ['p', '🌧️', 'zi ploioasă']], 150, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Vremea are culori? Eu credeam că are doar temperaturi!' },
  { c: 'B', poza: 'bucuros', t: 'Vremea schimbă culorile a tot ce e în jur. Dar întâi ne amintim ce știi despre culori.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Culorile primare sunt galbenul, roșul și albastrul. Ele nu se pot obține din alte culori. Din amestecul a câte două primare ies culorile binare: galben cu roșu dau portocaliu, galben cu albastru dau verde, roșu cu albastru dau violet.', s: { obiecte: PRIMARE } },
  { c: 'C', poza: 'gandeste', t: 'Deci verdele e o culoare binară: îl fac din galben și albastru!' },
  { c: 'B', q: { text: 'Roșul amestecat cu albastrul dă...', var: ['violet', 'verde', 'portocaliu'], corect: 'violet', bine: 'Corect! Și violetul e o culoare binară.', rau: 'Galben cu albastru dau verde, galben cu roșu dau portocaliu. Roșu cu albastru dau violet.' }, s: { obiecte: cu(PRIMARE, 'vi', { lumina: true }) } },

  // Calde, reci, nuanțe, tonuri
  { cap: 2, c: 'B', poza: 'arata', t: 'Galbenul, portocaliul și roșul sunt culori calde, ca soarele și focul. Ele par apropiate și vesele. Albastrul, verdele și violetul sunt culori reci, ca apa, gheața și umbra. Ele par depărtate și liniștite.', s: { obiecte: CALDE_RECI } },
  { c: 'B', poza: 'arata', t: 'O nuanță este o culoare înclinată spre vecina ei. Verdele gălbui are mai mult galben și e mai cald. Verdele albăstrui are mai mult albastru și e mai rece.', s: { obiecte: [pata('n1', 'verde gălbui', '#84cc16', 200, 150, INCHIS), pata('n2', 'verde albăstrui', '#0f766e', 424, 150)] } },
  { c: 'B', poza: 'arata', t: 'Un ton este o culoare deschisă cu alb sau închisă cu negru. Iar dacă amestecăm albastru cu puțin negru și alb, obținem un gri albăstrui, un gri colorat. E culoarea potrivită pentru cerul de ploaie.', s: { obiecte: [pata('t1', 'albastru + alb', '#93c5fd', 130, 120, INCHIS), pata('t2', 'albastru', '#2563eb', 312, 120), pata('t3', 'albastru + negru', '#1e3a8a', 494, 120), pata('t4', 'albastru + puțin negru + alb = gri albăstrui', '#64748b', 312, 240)] } },
  { c: 'B', q: { text: 'Cum obții un ton mai închis de verde?', var: ['adaugi puțin negru', 'adaugi alb', 'adaugi galben'], corect: 'adaugi puțin negru', bine: 'Bravo! Negrul închide tonul. Îl punem câte puțin, că e foarte puternic.', rau: 'Albul deschide culoarea, iar galbenul o face gălbuie. Tonul mai închis îl obținem cu puțin negru.' } },
  { c: 'B', q: { text: 'Care sunt culori calde?', var: ['galben, portocaliu, roșu', 'albastru, verde, violet', 'alb, gri, negru'], corect: 'galben, portocaliu, roșu', bine: 'Corect! Sunt culorile soarelui și ale focului.', rau: 'Albastrul, verdele și violetul sunt reci. Calde sunt galbenul, portocaliul și roșul.' }, s: { obiecte: CALDE_RECI } },

  // Dominanta cromatică
  { cap: 3, c: 'B', poza: 'arata', t: 'Culoarea sau grupul de culori care se vede cel mai mult într-un tablou se numește dominantă cromatică. Ea ocupă cea mai mare parte a tabloului și îi dă starea: veselă, liniștită, tristă sau misterioasă.', s: { obiecte: [], creta: ['dominanta cromatică =', 'culorile care se văd cel mai mult', 'și dau starea tabloului'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Iată parcul într-o zi însorită. Domină culorile calde și tonurile deschise: soare galben, iarbă verde gălbui, casă galbenă cu acoperiș portocaliu. Umbrele sunt scurte și clare. Tabloul pare vesel, plin de energie.', s: { creta: [], obiecte: [IMG('soare', SOARE, 312, 170, 390)] } },
  { c: 'B', poza: 'arata', t: 'Același parc într-o zi ploioasă. Domină culorile reci și tonurile închise: cer gri albăstrui, nori grei, copac verde închis. Ploaia cade în linii oblice, iar pe alee strălucesc bălți. Tabloul pare liniștit, puțin melancolic.', s: { obiecte: [IMG('ploaie', PLOAIE, 312, 170, 390)] } },
  { c: 'C', poza: 'bucuros', t: 'Dar umbrela roșie sare în ochi! E singura pată caldă din tot tabloul.' },
  { c: 'B', poza: 'arata', t: 'Exact! O pată mică, de altă culoare decât dominanta, atrage privirea. Ea devine centrul de interes al tabloului.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Dominanta poate fi și luminoasă, cu multe tonuri deschise: tabloul pare aerian și blând, ca o dimineață cu ceață. Sau poate fi întunecată, cu multe tonuri închise: tabloul pare greu și misterios, ca înainte de furtună.', s: { obiecte: [pata('l1', 'dominantă luminoasă', '#e0f2fe', 180, 150, INCHIS, 22), pata('l2', 'dominantă întunecată', '#1e293b', 444, 150, '#ffffff', 22)] } },
  { c: 'B', q: { text: 'De ce sare în ochi umbrela roșie din tabloul ploios?', var: ['e altfel decât dominanta rece', 'e cea mai mare formă', 'e pictată cu negru'], corect: 'e altfel decât dominanta rece', bine: 'Corect! O pată caldă într-un tablou rece devine centrul de interes.', rau: 'Umbrela e mică, dar e caldă într-un tablou rece. Deosebirea de dominantă o face să sară în ochi.' }, s: { obiecte: [IMG('ploaie', PLOAIE, 312, 170, 390)] } },
  { c: 'B', q: { text: 'Ce dominantă are un tablou cu o zi însorită?', var: ['caldă și luminoasă', 'rece și întunecată', 'numai gri'], corect: 'caldă și luminoasă', bine: 'Bravo! Soarele aprinde culorile calde și deschise.', rau: 'Ploaia aduce culori reci și închise. Ziua însorită are o dominantă caldă și luminoasă.' }, s: { obiecte: cu(DOUA, 'd1', { lumina: true }) } },
  { c: 'B', q: { text: 'Pictezi o dimineață cu ceață deasupra lacului. Ce dominantă alegi?', var: ['rece, cu tonuri deschise, palide', 'caldă, cu roșu aprins', 'închisă, aproape neagră'], corect: 'rece, cu tonuri deschise, palide', bine: 'Bravo! Ceața face culorile palide și reci, cu mult alb în ele.', rau: 'Ceața stinge culorile și le deschide. Alegem culori reci, cu tonuri deschise și palide.' }, s: { obiecte: [pata('l1', 'dominantă luminoasă', '#e0f2fe', 180, 150, INCHIS, 22), pata('l2', 'dominantă întunecată', '#1e293b', 444, 150, '#ffffff', 22)] } },

  // Regulile compoziției
  { cap: 4, c: 'B', poza: 'arata', t: 'Compoziția înseamnă felul în care așezăm elementele în tablou. Regulile ei le stabilim înainte să pictăm. Întâi alegem formatul foii: așezată pe lat, pentru un peisaj întins, sau în picioare, pentru un copac înalt sau un turn.', s: { obiecte: [et('o1', 'format orizontal', 180, 150, 22, '#fef3c7'), et('o2', 'format vertical', 444, 150, 22, '#fef3c7')] } },
  { c: 'B', poza: 'arata', t: 'Apoi alegem dominanta, caldă sau rece, luminoasă sau întunecată. Hotărâm unde e orizontul. Alegem centrul de interes și îl așezăm puțin mai într-o parte, nu fix în mijloc. La sfârșit așezăm planurile.', s: { obiecte: [], creta: ['1. formatul foii', '2. dominanta', '3. orizontul: sus sau jos', '4. centrul de interes', '5. planurile'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Orizontul nu stă bine exact la mijloc, pentru că taie tabloul în două părți egale. Când e sus, tabloul arată mult pământ. Când e jos, arată mult cer.', s: { creta: [], obiecte: [IMG('o1', orizont(60), 165, 160, 280), IMG('o2', orizont(160), 459, 160, 280), et('ob1', 'orizont sus: mult pământ', 165, 280, 17), et('ob2', 'orizont jos: mult cer', 459, 280, 17)] } },
  { c: 'B', poza: 'arata', t: 'Planurile arată ce e aproape și ce e departe. În primul plan, jos și în față, lucrurile sunt mari, cu detalii și culori vii. În depărtare, ele par mai mici, iar culorile devin mai palide și mai albăstrui.', s: { obiecte: [IMG('pl', PLANURI, 312, 160, 380), et('p1', 'aproape: mare, viu', 160, 320, 17), et('p2', 'departe: mic, palid', 464, 320, 17)] } },
  { c: 'B', q: { text: 'Vrei să arăți un cer de furtună impresionant. Unde pui orizontul?', var: ['jos, ca cerul să fie mare', 'exact la mijloc', 'sus de tot'], corect: 'jos, ca cerul să fie mare', bine: 'Corect! Cu orizontul jos, cerul ocupă cea mai mare parte a tabloului.', rau: 'Dacă vrei un cer impresionant, îi dai cât mai mult loc: pui orizontul jos.' }, s: { obiecte: [IMG('o1', orizont(60), 165, 160, 280), IMG('o2', orizont(160), 459, 160, 280), et('ob1', 'orizont sus: mult pământ', 165, 280, 17), et('ob2', 'orizont jos: mult cer', 459, 280, 17)] } },
  { c: 'B', q: { text: 'Cum pictezi dealurile aflate foarte departe?', var: ['mai mici și cu culori mai palide', 'mai mari și cu culori aprinse', 'cu negru'], corect: 'mai mici și cu culori mai palide', bine: 'Bravo! Așa tabloul pare adânc.', rau: 'Ce e aproape e mare și viu. Ce e departe pare mai mic, cu culori mai palide, albăstrui.' }, s: { obiecte: [IMG('pl', PLANURI, 312, 160, 380)] } },

  // Cuvinte-cheie și calculator
  { cap: 5, c: 'B', poza: 'arata', t: 'Putem compune și pornind de la cuvinte-cheie. Primești trei cuvinte: foc de tabără, seară, prieteni. Ne întrebăm: ce vreme e, ce dominantă alegem, ce punem în față și ce în spate?', s: { obiecte: [pata('k1', 'foc de tabără', '#fed7aa', 140, 120, INCHIS, 22), pata('k2', 'seară', '#c7d2fe', 312, 120, INCHIS, 22), pata('k3', 'prieteni', '#bbf7d0', 484, 120, INCHIS, 22), { k: 'k4', e: '🏕️', x: 312, y: 240, m: 90 }] } },
  { c: 'B', q: { text: 'Foc de tabără, seară, prieteni. Ce alegi?', var: ['focul portocaliu pe un fond albastru închis', 'totul galben deschis', 'totul gri'], corect: 'focul portocaliu pe un fond albastru închis', bine: 'Bravo! Seara dă o dominantă rece și închisă, iar focul cald devine centrul de interes.', rau: 'Seara cerul e albastru închis. Focul portocaliu strălucește pe el și devine centrul de interes.' } },
  { c: 'B', poza: 'arata', t: 'Putem compune și pe calculator sau pe tabletă, într-un program de desenat. Umplem fundalul cu găleata, în culoarea dominantei. Adăugăm formele gata făcute, apoi detaliile cu pensula. Dacă greșim, anulăm ultimul pas. La final salvăm lucrarea. Lucrăm cu un adult și facem pauze pentru ochi.', s: { obiecte: rand([['gal', '🪣', 'fundalul'], ['forme', '🔷', 'formele'], ['pen', '🖌️', 'detaliile'], ['sal', '💾', 'salvăm']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Ai tras greșit o linie în programul de desenat. Ce faci?', var: ['anulez ultimul pas', 'închid fără să salvez', 'încep un desen nou'], corect: 'anulez ultimul pas', bine: 'Corect! Anularea șterge doar ultima mișcare, iar restul lucrării rămâne.', rau: 'Nu e nevoie să pierzi toată lucrarea. Anulezi doar ultimul pas.' } },

  // Exersăm și capcane
  { cap: 6, c: 'B', poza: 'arata', t: 'Prima capcană: jumătate din tablou caldă, jumătate rece. Atunci nu mai există nicio dominantă, iar tabloul pare tăiat în două. Dominanta trebuie să ocupe cea mai mare parte.', s: { obiecte: [IMG('jum', JUMATATE, 312, 160, 330), et('j', '✗ nicio dominantă', 312, 300, 18, '#fecaca')] } },
  { c: 'B', q: { text: 'Ai pictat jumătate cald, jumătate rece. Ce lipsește?', var: ['o dominantă clară', 'mai multe culori', 'o ramă'], corect: 'o dominantă clară', bine: 'Bravo! Alege o dominantă și las-o să ocupe cea mai mare parte a tabloului.', rau: 'Culorile nu lipsesc. Lipsește o dominantă: un grup de culori care să se vadă cel mai mult.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: culorile noroioase. Când amestecăm prea multe culori sau pictăm cu apă murdară, iese un maro cenușiu. Amestecăm doar două sau trei culori odată și schimbăm des apa.', s: { obiecte: [pata('c1', 'roșu', '#dc2626', 120, 130), pata('c2', 'verde', '#16a34a', 230, 130), pata('c3', 'violet', '#7c3aed', 340, 130), pata('c4', 'galben', '#facc15', 450, 130, INCHIS), pata('c5', 'toate = noroi', '#78716c', 312, 240)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: umbrele negre. Într-o zi însorită, umbrele le pictăm cu verde închis, cu albastru sau cu violet; negrul curat ar stinge lumina. A patra: ploaia pictată gros, peste tot. Ploaia se pictează la final, pe fondul uscat, cu linii oblice subțiri și deschise.', s: { obiecte: [IMG('ploaie', PLOAIE, 312, 170, 390)] } },
  { c: 'B', q: { text: 'Cu ce pictezi umbra copacului pe iarbă, într-o zi însorită?', var: ['cu verde închis sau albastru-violet', 'cu negru curat', 'cu alb'], corect: 'cu verde închis sau albastru-violet', bine: 'Corect! Umbrele colorate păstrează tabloul luminos.', rau: 'Negrul curat stinge lumina, iar albul nu e umbră. Umbra pe iarbă e verde închis sau albastru-violet.' }, s: { obiecte: [IMG('soare', SOARE, 312, 170, 390)] } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Pictorul Claude Monet a pictat aceleași căpițe de fân de multe ori: dimineața și seara, vara și iarna, pe soare și pe ceață. Subiectul era același, dar dominanta se schimba de fiecare dată.', s: { obiecte: [{ k: 'c', e: '🌾', x: 312, y: 130, m: 100 }, et('ct', 'Monet: căpițele de fân, în lumini diferite', 312, 260, 19)] } },
  { c: 'B', poza: 'arata', t: 'Gustave Caillebotte a pictat o stradă din Paris într-o zi ploioasă: cer cenușiu, pavaj ud și lucios, oameni sub umbrele. Iar Nicolae Grigorescu a pictat care cu boi pe drumuri de țară, în lumina caldă a verii.', s: { obiecte: [{ k: 'u', e: '☂️', x: 160, y: 130, m: 90 }, et('ut', 'Caillebotte: ploaie la Paris', 160, 240, 18), { k: 'b', e: '🐂', x: 464, y: 130, m: 90 }, et('bt', 'Grigorescu: lumina verii', 464, 240, 18)] } },
  { c: 'B', poza: 'arata', t: 'Proiectul tău: Strada mea pe soare și pe ploaie. Pe două foi desenezi ușor aceeași stradă. Pentru fiecare foaie stabilești regulile: dominanta, orizontul, centrul de interes. Apoi pictezi fondul, formele mari și, la final, detaliile.', s: { obiecte: [], creta: ['1. aceeași stradă, pe două foi', '2. regulile, stabilite înainte', '3. fondul, apoi formele mari', '4. detaliile; ploaia la final'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Lucrăm cu guașă netoxică. Acoperim masa cu ziar, spălăm pensula între culori și nu o ducem la gură. Schimbăm apa când se murdărește, iar la sfârșit ne spălăm pe mâini.', s: { creta: [], obiecte: rand([['g', '🎨', 'guașă netoxică'], ['a', '🥛', 'apă curată'], ['z', '📰', 'masa acoperită'], ['m', '🧼', 'mâini curate']], 150, { m: 80, cls: 'ingust' }) } },
  { c: 'C', poza: 'bucuros', t: 'Pe strada mea însorită, florile din balcoane strălucesc. Pe strada ploioasă am pus un singur copil cu o pelerină galbenă. Toată lumea se uită la el!', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'La final facem o expoziție în perechi. Colegii privesc tablourile fără să le citească titlul și ghicesc vremea. Apoi spun ce dominantă văd și unde e centrul de interes.' },
  { c: 'B', q: { text: 'Colegii văd un tablou cu cer cenușiu, bălți și ploaie oblică. Ce dominantă recunosc?', var: ['rece și întunecată', 'caldă și luminoasă', 'nicio dominantă'], corect: 'rece și întunecată', bine: 'Bravo! Cerul cenușiu și bălțile arată o zi ploioasă.', rau: 'Cerul cenușiu, bălțile și ploaia arată o zi ploioasă. Dominanta e rece și întunecată.' } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre compoziție și dominanta cromatică.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Primare: galben, roșu, albastru. Binare: portocaliu, verde, violet.', 'Calde: galben, portocaliu, roșu. Reci: albastru, verde, violet.', 'Nuanța: culoare înclinată spre vecina ei. Tonul: cu alb sau cu negru.', 'Dominanta: culorile care se văd cel mai mult și dau starea tabloului.', 'Zi însorită: calde, luminoase. Zi ploioasă: reci, întunecate.', 'O pată de altă culoare devine centrul de interes.', 'Regulile întâi: formatul, dominanta, orizontul, centrul de interes, planurile.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['dominantă cromatică: culorile care domină tabloul', 'compoziție: felul în care așezăm elementele', 'centru de interes: locul care atrage privirea', 'nuanță: culoare înclinată spre vecina ei', 'ton: culoare deschisă cu alb sau închisă cu negru', 'orizont: linia unde cerul pare că atinge pământul'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Culorile primare sunt galbenul, roșul și albastrul. Binarele se obțin din câte două primare: portocaliu, verde, violet.',
    'Culorile calde (galben, portocaliu, roșu) par vesele și apropiate; culorile reci (albastru, verde, violet) par liniștite și depărtate.',
    'Nuanța este o culoare înclinată spre vecina ei (verde gălbui). Tonul este o culoare deschisă cu alb sau închisă cu negru.',
    'Dominanta cromatică este culoarea sau grupul de culori care se vede cel mai mult într-un tablou și îi dă starea.',
    'Ziua însorită: dominantă caldă și luminoasă. Ziua ploioasă: dominantă rece și întunecată.',
    'O pată mică de altă culoare decât dominanta atrage privirea și devine centrul de interes.',
    'Regulile compoziției se stabilesc înainte: formatul foii, dominanta, orizontul (nu la mijloc), centrul de interes, planurile (aproape: mare și viu; departe: mic și palid).',
  ],
  cuvinte: [
    { cuvant: 'dominantă cromatică', sens: 'culorile care se văd cel mai mult într-un tablou' },
    { cuvant: 'compoziție', sens: 'felul în care sunt așezate elementele într-un tablou' },
    { cuvant: 'centru de interes', sens: 'locul din tablou care atrage cel mai mult privirea' },
    { cuvant: 'nuanță', sens: 'culoare înclinată spre vecina ei' },
    { cuvant: 'ton', sens: 'culoare deschisă cu alb sau închisă cu negru' },
    { cuvant: 'orizont', sens: 'linia unde cerul pare că atinge pământul' },
  ],
  intrebari: [
    { q: 'Ce este dominanta cromatică?', r: 'Culoarea sau grupul de culori care se vede cel mai mult într-un tablou și îi dă starea.' },
    { q: 'Ce dominantă are un tablou cu o zi ploioasă?', r: 'Rece și întunecată (gri albăstrui, verde închis).' },
    { q: 'Unde pui orizontul dacă vrei un cer mare?', r: 'Jos, ca cerul să ocupe cea mai mare parte a tabloului.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Dominanta e grupul de culori care se vede cel mai mult. Zi însorită: calde și luminoase. Zi ploioasă: reci și întunecate.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Care este o culoare primară?', null, 'albastrul', ['verdele', 'portocaliul'], 'Primarele: galben, roșu, albastru.'),
    e('Galben cu albastru dau...', null, 'verde', ['portocaliu', 'violet'], 'Binarele se nasc din câte două primare.'),
    e('☀️ O zi însorită are o dominantă...', 'Ce dominantă are o zi însorită?', 'caldă și luminoasă', ['rece și întunecată', 'numai gri']),
    e('Ca să deschizi tonul unei culori, adaugi...', null, 'alb', ['negru', 'maro'], 'Albul deschide, negrul închide.'),
    // mediu
    e('Albastrul, verdele și violetul sunt culori...', null, 'reci', ['calde', 'primare']),
    e('Verdele gălbui este...', null, 'o nuanță de verde', ['o culoare primară', 'un gri'], 'Nuanța e o culoare înclinată spre vecina ei.'),
    e('Albastru cu puțin negru și alb dau...', null, 'un gri albăstrui', ['un galben', 'un roșu aprins'], 'Este un gri colorat, bun pentru cerul de ploaie.'),
    e('O pată caldă într-un tablou rece devine...', null, 'centrul de interes', ['dominanta', 'fundalul']),
    e('Lucrurile din depărtare le pictăm...', null, 'mai mici și mai palide', ['mai mari și mai vii', 'cu negru'], 'Ce e departe pare mic și șters.'),
    // de gândire
    e('🌫️ O dimineață cu ceață are o dominantă...', 'Ce dominantă are o dimineață cu ceață?', 'luminoasă și palidă', ['întunecată și aprinsă', 'caldă și roșie'], 'Ceața deschide și stinge culorile.'),
    e('Vrei un cer mare, plin de nori. Unde pui orizontul?', null, 'jos', ['exact la mijloc', 'sus de tot'], 'Orizontul jos lasă mult loc pentru cer.'),
    e('Umbra copacului pe iarbă, într-o zi însorită, o pictezi cu...', null, 'verde închis sau albastru', ['negru curat', 'alb'], 'Umbrele colorate păstrează lumina tabloului.'),
    e('🎨 Pe paleta ta a ieșit un maro cenușiu, ca noroiul. De ce?', 'Pe paleta ta a ieșit un maro cenușiu, ca noroiul. De ce?', 'am amestecat prea multe culori', ['am folosit o singură culoare', 'am pictat prea încet'], 'Amestecă doar două-trei culori și schimbă apa.'),
  ];
}
