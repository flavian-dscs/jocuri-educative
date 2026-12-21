// Arte vizuale și abilități practice, clasa a IV-a (varianta Completă): compoziția și dominanta cromatică – dominanta
// (culorile care se văd cel mai mult și dau starea tabloului); recapitulăm culorile: primare, binare, calde, reci,
// nuanțe, tonuri, griul colorat; ziua însorită și ziua ploioasă; pata de altă culoare ca centru de interes; dominanta
// luminoasă sau întunecată; exersăm: regulile stabilite înainte (dominanta, orizontul, centrul de interes, planurile),
// orizontul jos pentru un cer mare, compoziții pornind de la cuvinte-cheie, compoziția pe calculator sau tabletă;
// capcane: jumătate cald, jumătate rece (fără dominantă), culorile „noroioase”, umbrele negre, ploaia pictată gros;
// aplicăm: Claude Monet (căpițele de fân, în lumini diferite), Gustave Caillebotte (o stradă din Paris într-o zi
// ploioasă), Nicolae Grigorescu (care cu boi în lumina verii) – din domeniul public, doar descriși; proiectul „Strada mea
// pe soare și pe ploaie”, cu guașă netoxică; expoziția în perechi. Varianta De bază: cl4-arte-dominanta-cromatica.
// Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-dominanta-cromatica-complet', baza: 'cl4-arte-dominanta-cromatica', titlu: 'Compoziția și dominanta cromatică: zi însorită, zi ploioasă', icon: '🌦️', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-dominanta-cromatica'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
// tabloul împărțit: jumătate caldă, jumătate rece, fără nicio dominantă
const JUMATATE = svg(
  '<rect width="150" height="200" fill="#fb923c"/><rect x="150" width="150" height="200" fill="#1d4ed8"/>' +
    '<circle cx="75" cy="60" r="24" fill="#facc15"/><ellipse cx="225" cy="55" rx="50" ry="18" fill="#1e293b"/>' +
    '<rect y="140" width="150" height="60" fill="#dc2626"/><rect x="150" y="140" width="150" height="60" fill="#14532d"/>' +
    '<rect x="110" y="100" width="80" height="50" fill="#fde68a"/><polygon points="102,100 198,100 150,70" fill="#7c3aed"/>',
  300, 200,
);
const pataPaleta = (k, w, bg, x, y, c = '#ffffff') => ({ k, w, box: true, bg, c, m: 18, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi pictăm vremea. Aflăm cum aceleași case, aceiași copaci și aceeași alee pot părea vesele sau triste, după culorile care domină tabloul.', s: { obiecte: rand([['s', '☀️', 'zi însorită'], ['p', '🌧️', 'zi ploioasă']], 150, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Vremea are culori? Eu credeam că are doar temperaturi!' },
  { c: 'B', poza: 'arata', t: 'Vremea schimbă culorile a tot ce e în jur. Soarele le aprinde, ploaia le stinge. În pictură, culoarea sau grupul de culori care se vede cel mai mult se numește dominantă cromatică. Ea dă starea tabloului.', s: { obiecte: [], creta: ['dominanta cromatică =', 'culorile care se văd cel mai mult', 'și dau starea tabloului'], cretaY: 130 } },
  { c: 'B', q: { text: 'Ce este dominanta cromatică?', var: ['culorile care se văd cel mai mult', 'cea mai mică pată', 'rama tabloului'], corect: 'culorile care se văd cel mai mult', bine: 'Corect! Ele acoperă cea mai mare parte a tabloului și îi dau starea.', rau: 'Dominanta nu e o pată mică și nici rama. Sunt culorile care se văd cel mai mult în tablou.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Repetăm culorile. Primarele sunt galbenul, roșul și albastrul. Binarele se nasc din câte două primare: galben cu roșu dau portocaliu, galben cu albastru dau verde, roșu cu albastru dau violet.', s: { creta: [], obiecte: [pata('g', 'galben', '#facc15', 130, 90, INCHIS), pata('r', 'roșu', '#dc2626', 312, 90), pata('a', 'albastru', '#2563eb', 494, 90), pata('p', 'portocaliu', '#f97316', 221, 200), pata('v', 'verde', '#16a34a', 403, 200), pata('vi', 'violet', '#7c3aed', 312, 290)] } },
  { c: 'B', poza: 'arata', t: 'Galbenul, portocaliul și roșul sunt calde, ca soarele și focul. Albastrul, verdele și violetul sunt reci, ca apa și umbra. O nuanță este o culoare înclinată spre vecina ei: verdele gălbui e mai cald, verdele albăstrui e mai rece.', s: { obiecte: [pata('n1', 'verde gălbui', '#84cc16', 200, 150, INCHIS), pata('n2', 'verde albăstrui', '#0f766e', 424, 150)] } },
  { c: 'B', poza: 'arata', t: 'Un ton este o culoare deschisă cu alb sau închisă cu negru. Iar dacă amestecăm albastru cu puțin negru și alb, obținem un gri albăstrui, un gri colorat. E culoarea perfectă pentru cerul de ploaie.', s: { obiecte: [pata('t1', 'albastru + alb', '#93c5fd', 130, 120, INCHIS), pata('t2', 'albastru', '#2563eb', 312, 120), pata('t3', 'albastru + negru', '#1e3a8a', 494, 120), pata('t4', 'albastru + puțin negru + alb = gri albăstrui', '#64748b', 312, 240)] } },
  { c: 'B', q: { text: 'Cum obții un ton mai închis de verde?', var: ['adaugi puțin negru', 'adaugi alb', 'adaugi galben'], corect: 'adaugi puțin negru', bine: 'Bravo! Negrul închide tonul. Îl punem câte puțin, că e foarte puternic.', rau: 'Albul deschide culoarea, iar galbenul o face gălbuie. Tonul mai închis îl obținem cu puțin negru.' } },
  { c: 'B', poza: 'arata', t: 'Acum parcul într-o zi însorită. Domină culorile calde și tonurile deschise: soare galben, iarbă verde gălbui, casă galbenă cu acoperiș portocaliu. Umbrele sunt scurte și clare. Tabloul pare vesel, plin de energie.', s: { obiecte: [IMG('soare', SOARE, 312, 170, 390)] } },
  { c: 'B', poza: 'arata', t: 'Același parc într-o zi ploioasă. Domină culorile reci și tonurile închise: cer gri albăstrui, nori grei, copac verde închis. Ploaia cade în linii oblice, iar pe alee strălucesc bălți. Tabloul pare liniștit, puțin melancolic.', s: { obiecte: [IMG('ploaie', PLOAIE, 312, 170, 390)] } },
  { c: 'B', poza: 'arata', t: 'Ai observat umbrela roșie? Este o pată mică de culoare caldă într-un tablou rece. Fiind altfel decât dominanta, atrage privirea și devine centrul de interes.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'De ce sare în ochi umbrela roșie din tabloul ploios?', var: ['e altfel decât dominanta rece', 'e cea mai mare formă', 'e pictată cu negru'], corect: 'e altfel decât dominanta rece', bine: 'Corect! O pată caldă într-un tablou rece devine centrul de interes.', rau: 'Umbrela e mică, dar e caldă într-un tablou rece. Contrastul cu dominanta o face să sară în ochi.' } },
  { c: 'B', poza: 'arata', t: 'Dominanta poate fi și luminoasă sau întunecată. Când în tablou sunt multe tonuri deschise, el pare aerian și blând, ca o dimineață cu ceață. Când sunt multe tonuri închise, pare greu și misterios, ca înainte de furtună.', s: { obiecte: [pata('l1', 'dominantă luminoasă', '#e0f2fe', 180, 150, INCHIS, 22), pata('l2', 'dominantă întunecată', '#1e293b', 444, 150, '#ffffff', 22)] } },
  { c: 'B', q: { text: 'Pictezi o dimineață cu ceață deasupra lacului. Ce dominantă alegi?', var: ['rece, cu tonuri deschise, palide', 'caldă, cu roșu aprins', 'închisă, aproape neagră'], corect: 'rece, cu tonuri deschise, palide', bine: 'Bravo! Ceața face culorile palide și reci, cu mult alb în ele.', rau: 'Ceața stinge culorile și le deschide. Alegem culori reci, cu tonuri deschise și palide.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Înainte să pictăm, stabilim regulile compoziției. Alegem dominanta. Hotărâm unde e orizontul. Alegem centrul de interes și unde îl așezăm, nu fix în mijloc. Apoi așezăm planurile: ce e aproape, mare și în față, ce e departe, mic și în spate.', s: { obiecte: [], creta: ['1. dominanta: caldă sau rece? luminoasă sau întunecată?', '2. orizontul: mai sus sau mai jos', '3. centrul de interes, nu fix în mijloc', '4. aproape: mare · departe: mic'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Orizontul nu stă bine exact la mijloc, pentru că taie tabloul în două părți egale. Când e sus, tabloul arată mult pământ. Când e jos, arată mult cer.', s: { creta: [], obiecte: [IMG('o1', orizont(60), 165, 160, 280), IMG('o2', orizont(160), 459, 160, 280), et('ob1', 'orizont sus: mult pământ', 165, 280, 17), et('ob2', 'orizont jos: mult cer', 459, 280, 17)] } },
  { c: 'C', poza: 'gandeste', t: 'Pentru ziua ploioasă pun orizontul jos. Așa am mult cer, plin de nori grei!' },
  { c: 'B', q: { text: 'Vrei să arăți un cer de furtună impresionant. Unde pui orizontul?', var: ['jos, ca cerul să fie mare', 'exact la mijloc', 'sus de tot'], corect: 'jos, ca cerul să fie mare', bine: 'Corect! Cu orizontul jos, cerul ocupă cea mai mare parte a tabloului.', rau: 'Dacă vrei un cer impresionant, îi dai cât mai mult loc: pui orizontul jos.' } },
  { c: 'B', poza: 'arata', t: 'Acum compunem pornind de la cuvinte-cheie. Primești trei cuvinte: foc de tabără, seară, prieteni. Ce vreme e? Ce dominantă alegi? Ce pui în față și ce pui în spate?', s: { obiecte: [pata('k1', 'foc de tabără', '#fed7aa', 140, 120, INCHIS, 22), pata('k2', 'seară', '#c7d2fe', 312, 120, INCHIS, 22), pata('k3', 'prieteni', '#bbf7d0', 484, 120, INCHIS, 22), { k: 'k4', e: '🏕️', x: 312, y: 240, m: 90 }] } },
  { c: 'B', q: { text: 'Foc de tabără, seară, prieteni. Ce alegi?', var: ['focul portocaliu pe un fond albastru închis', 'totul galben deschis', 'totul gri'], corect: 'focul portocaliu pe un fond albastru închis', bine: 'Bravo! Seara dă o dominantă rece și închisă, iar focul cald devine centrul de interes.', rau: 'Seara cerul e albastru închis. Focul portocaliu, cald, strălucește pe el și devine centrul de interes.' } },
  { c: 'B', poza: 'arata', t: 'Putem compune și pe calculator sau pe tabletă. Umplem întâi fundalul cu găleata, în culoarea dominantei. Adăugăm formele: casa, copacul. Cu pensula subțire tragem ploaia. Dacă greșim, anulăm ultimul pas. La final salvăm lucrarea cu un nume. Lucrăm cu un adult și facem pauze pentru ochi.', s: { obiecte: rand([['gal', '🪣', '1. fundalul'], ['forme', '🔷', '2. formele'], ['pen', '🖌️', '3. detaliile'], ['sal', '💾', '4. salvăm']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Ai tras greșit o linie în programul de desenat. Ce faci?', var: ['anulez ultimul pas', 'închid fără să salvez', 'încep un desen nou'], corect: 'anulez ultimul pas', bine: 'Corect! Anularea șterge doar ultima mișcare, iar restul lucrării rămâne.', rau: 'Nu e nevoie să pierzi toată lucrarea. Anulezi doar ultimul pas.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: jumătate din tablou caldă, jumătate rece. Atunci nu mai există nicio dominantă, iar tabloul pare tăiat în două. Dominanta trebuie să ocupe cea mai mare parte.', s: { obiecte: [IMG('jum', JUMATATE, 312, 160, 330), et('j', '✗ nicio dominantă', 312, 300, 18, '#fecaca')] } },
  { c: 'B', q: { text: 'Ai pictat jumătate cald, jumătate rece. Ce lipsește?', var: ['o dominantă clară', 'mai multe culori', 'o ramă'], corect: 'o dominantă clară', bine: 'Bravo! Alege o dominantă și las-o să ocupe cea mai mare parte a tabloului.', rau: 'Culorile nu lipsesc. Lipsește o dominantă: un grup de culori care să se vadă cel mai mult.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: culorile noroioase. Când amestecăm prea multe culori pe paletă sau pictăm cu apă murdară, iese un maro cenușiu. Amestecăm doar două sau trei culori odată și schimbăm des apa.', s: { obiecte: [pataPaleta('c1', 'roșu', '#dc2626', 120, 130), pataPaleta('c2', 'verde', '#16a34a', 230, 130), pataPaleta('c3', 'violet', '#7c3aed', 340, 130), pataPaleta('c4', 'galben', '#facc15', 450, 130, INCHIS), pataPaleta('c5', 'toate = noroi', '#78716c', 312, 240)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: umbrele negre. Într-o zi însorită, umbrele nu sunt negre. Le pictăm cu verde închis, cu albastru sau cu violet. Negrul curat ar stinge lumina tabloului.' },
  { c: 'B', q: { text: 'Cu ce pictezi umbra copacului pe iarbă, într-o zi însorită?', var: ['cu verde închis sau albastru-violet', 'cu negru curat', 'cu alb'], corect: 'cu verde închis sau albastru-violet', bine: 'Corect! Umbrele colorate păstrează tabloul luminos.', rau: 'Negrul curat stinge lumina, iar albul nu e umbră. Umbra pe iarbă e verde închis sau albastru-violet.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: ploaia pictată gros, cu albastru închis, peste tot. Ea acoperă tabloul ca o perdea. Ploaia se pictează la final, când fondul s-a uscat, cu linii oblice subțiri și deschise.', s: { obiecte: [IMG('ploaie', PLOAIE, 312, 170, 390)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Pictorul Claude Monet a pictat aceleași căpițe de fân de multe ori: dimineața și seara, vara și iarna, pe soare și pe ceață. Subiectul era același, dar dominanta se schimba de fiecare dată.', s: { obiecte: [{ k: 'c', e: '🌾', x: 312, y: 130, m: 100 }, et('ct', 'Monet: căpițele de fân, în lumini diferite', 312, 260, 19)] } },
  { c: 'B', poza: 'arata', t: 'Gustave Caillebotte a pictat o stradă din Paris într-o zi ploioasă: cer cenușiu, pavaj ud și lucios, oameni sub umbrele. Iar Nicolae Grigorescu a pictat care cu boi pe drumuri de țară, în lumina caldă a verii.', s: { obiecte: [{ k: 'u', e: '☂️', x: 160, y: 130, m: 90 }, et('ut', 'Caillebotte: ploaie la Paris', 160, 240, 18), { k: 'b', e: '🐂', x: 464, y: 130, m: 90 }, et('bt', 'Grigorescu: lumina verii', 464, 240, 18)] } },
  { c: 'B', poza: 'arata', t: 'Proiectul tău: Strada mea pe soare și pe ploaie. Pe două foi desenezi ușor aceeași stradă. Pentru fiecare foaie stabilești regulile: dominanta, orizontul, centrul de interes. Apoi pictezi fondul, formele mari și, la final, detaliile.', s: { obiecte: [], creta: ['1. aceeași stradă, pe două foi', '2. regulile: dominantă, orizont, centru de interes', '3. fondul, apoi formele mari', '4. detaliile; ploaia la final, pe fond uscat'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Lucrăm cu guașă netoxică. Acoperim masa cu ziar, spălăm pensula între culori și nu o ducem la gură. Schimbăm apa când se murdărește, iar la sfârșit ne spălăm pe mâini.', s: { creta: [], obiecte: rand([['g', '🎨', 'guașă netoxică'], ['a', '🥛', 'apă curată'], ['z', '📰', 'masa acoperită'], ['m', '🧼', 'mâini curate']], 150, { m: 80 }) } },
  { c: 'C', poza: 'bucuros', t: 'Pe strada mea însorită, florile din balcoane strălucesc. Pe strada ploioasă am pus un singur copil cu o pelerină galbenă. Toată lumea se uită la el!', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'La final facem o expoziție în perechi. Colegii privesc tablourile tale fără să le citească titlul și ghicesc vremea. Apoi spun ce dominantă văd și unde e centrul de interes.' },
  { c: 'B', q: { text: 'Colegii văd un tablou cu cer cenușiu, bălți și ploaie oblică. Ce dominantă recunosc?', var: ['rece și întunecată', 'caldă și luminoasă', 'nicio dominantă'], corect: 'rece și întunecată', bine: 'Bravo! Cerul cenușiu și bălțile arată o zi ploioasă, cu dominantă rece și întunecată.', rau: 'Cerul cenușiu, bălțile și ploaia arată o zi ploioasă. Dominanta e rece și întunecată.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum construim o compoziție cu dominantă.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Dominanta cromatică', randuri: ['Dominanta: culorile care se văd cel mai mult', 'Soare: calde, luminoase · ploaie: reci, întunecate', 'O pată de altă culoare: centrul de interes', 'Regulile întâi: dominantă, orizont, planuri', 'Umbre colorate, nu negre; apă curată'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Dominanta e grupul de culori care se vede cel mai mult. Zi însorită: calde și luminoase. Zi ploioasă: reci și întunecate.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('☀️ O zi însorită are o dominantă...', 'Ce dominantă are o zi însorită?', 'caldă și luminoasă', ['rece și întunecată', 'numai gri']),
    b('Galben cu albastru dau...', null, 'verde', ['portocaliu', 'violet'], 'Binarele se nasc din câte două primare.'),
    b('Ca să deschizi tonul unei culori, adaugi...', null, 'alb', ['negru', 'maro'], 'Albul deschide, negrul închide.'),
    // mediu
    e('Albastru cu puțin negru și alb dau...', null, 'un gri albăstrui', ['un galben', 'un roșu aprins'], 'Este un gri colorat, bun pentru cerul de ploaie.'),
    e('O pată caldă într-un tablou rece devine...', null, 'centrul de interes', ['dominanta', 'fundalul']),
    e('🌫️ O dimineață cu ceață are o dominantă...', 'Ce dominantă are o dimineață cu ceață?', 'luminoasă și palidă', ['întunecată și aprinsă', 'caldă și roșie'], 'Ceața deschide și stinge culorile.'),
    // de gândire
    e('Vrei un cer mare, plin de nori. Unde pui orizontul?', null, 'jos', ['exact la mijloc', 'sus de tot'], 'Orizontul jos lasă mult loc pentru cer.'),
    e('Umbra copacului pe iarbă, într-o zi însorită, o pictezi cu...', null, 'verde închis sau albastru', ['negru curat', 'alb'], 'Umbrele colorate păstrează lumina tabloului.'),
    e('🎨 Pe paleta ta a ieșit un maro cenușiu, ca noroiul. De ce?', 'Pe paleta ta a ieșit un maro cenușiu, ca noroiul. De ce?', 'am amestecat prea multe culori', ['am folosit o singură culoare', 'am pictat prea încet'], 'Amestecă doar două-trei culori și schimbă apa.'),
  ];
}
