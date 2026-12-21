// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre calendar și axa timpului – ce știm deja (zilele
// săptămânii, lunile în ordine, anotimpurile); lunile și zilele lor (regula pumnului), anul obișnuit și anul bisect (se
// împarte exact la 4); scrierea datei (15 septembrie 2027, 15.09.2027, 15.IX.2027 – luna cu cifre romane); pagina de
// calendar (coloanele = zilele săptămânii, pe aceeași coloană data crește cu 7; ziua săptămânii în luna următoare);
// intervale între date (data de început, data de sfârșit, durata; în aceeași lună, peste mai multe luni, în luni; înainte în
// timp); secolul și mileniul unui an (regula: tăiem ultimele două cifre și adunăm 1); axa timpului (pasul, anul lipsă,
// ordonarea evenimentelor 1859, 1877, 1918, 2007, anii dintre ele, axa vieții, î.Hr.); capcane (ambele zile incluse, vârsta
// înainte de ziua de naștere, anii terminați în 00). Programa: identificarea unei date sau calcularea unui interval folosind
// un calendar; ordonarea unor evenimente istorice sau personale; completarea unei axe a timpului. Zilele săptămânii verificate
// cu Date (septembrie 2027 începe miercuri). Variantele De bază și Completă: cl4-calendar-axa-timpului(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-calendar-axa-timpului-integral', baza: 'cl4-calendar-axa-timpului', titlu: 'Calendarul și axa timpului', icon: '🗓️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-calendar-axa-timpului'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Lunile și anul', 'Scriem data', 'Pagina de calendar', 'Intervale între date', 'Secolul și mileniul', 'Axa timpului', 'Capcane', 'Fișa lecției'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 18, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), m, x, y });

// lunile anului, cu numărul de zile (februarie: 28 sau 29)
const LUNI = [['ianuarie', 31], ['februarie', 28], ['martie', 31], ['aprilie', 30], ['mai', 31], ['iunie', 30], ['iulie', 31], ['august', 31], ['septembrie', 30], ['octombrie', 31], ['noiembrie', 30], ['decembrie', 31]];
const ROMANE = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const lunile = ({ zile = true, rom = false, lum = [] } = {}) => LUNI.map(([n, z], i) => ({
  k: `l${i}`, w: n, ...(zile ? { l: z === 28 ? '28 sau 29' : `${z} de zile` } : rom ? { l: `${i + 1} · ${ROMANE[i]}` } : {}), box: true,
  bg: !zile ? '#fffbea' : z === 31 ? '#fde68a' : z === 30 ? '#bfdbfe' : '#fecaca', m: 20, x: 92 + (i % 4) * 146, y: 62 + Math.floor(i / 4) * 112, lumina: lum.includes(n),
}));
// anotimpurile, cu lunile lor
const ANOT = [['❄️ iarna', 'decembrie, ianuarie, februarie', '#e0f2fe'], ['🌷 primăvara', 'martie, aprilie, mai', '#bbf7d0'], ['☀️ vara', 'iunie, iulie, august', '#fde68a'], ['🍂 toamna', 'septembrie, octombrie, noiembrie', '#fed7aa']];

// pagina de calendar: start = coloana zilei de 1 (0 = luni); lum = zilele colorate; col = coloana colorată
const ZILE = ['L', 'Ma', 'Mi', 'J', 'V', 'S', 'D'];
const CW = 56, CH = 36, CY = 72;
const pagina = (luna, start, zile, lum = [], col = -1) => {
  const randuri = Math.ceil((start + zile) / 7), W = 7 * CW + 8, H = CY + randuri * CH + 8;
  let s = `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="10" fill="#fffbea" stroke="#94a3b8" stroke-width="2"/>${txt(W / 2, 30, luna, 22)}`;
  ZILE.forEach((z, c) => (s += txt(4 + c * CW + CW / 2, CY - 12, z, 16, c >= 5 ? '#dc2626' : '#475569')));
  for (let i = 0; i < randuri * 7; i++) {
    const d = i - start + 1, r = Math.floor(i / 7), c = i % 7;
    if (d < 1 || d > zile) { s += `<rect x="${4 + c * CW}" y="${CY + r * CH}" width="${CW}" height="${CH}" fill="#e5e7eb" stroke="#cbd5e1" stroke-width="1.5"/>`; continue; }
    const fill = lum.includes(d) ? '#fbbf24' : c === col ? '#bfdbfe' : '#ffffff';
    s += `<rect x="${4 + c * CW}" y="${CY + r * CH}" width="${CW}" height="${CH}" fill="${fill}" stroke="#cbd5e1" stroke-width="1.5"/>${txt(4 + c * CW + CW / 2, CY + r * CH + 25, d, 18, c >= 5 ? '#dc2626' : '#1f2937')}`;
  }
  return { img: svg(s, W, H), W, H };
};
// septembrie 2027 începe miercuri (coloana 2) și are 30 de zile
const septembrie = (lum = [], col = -1) => {
  const p = pagina('SEPTEMBRIE 2027', 2, 30, lum, col), m = 360;
  return { k: 'cal', img: p.img, x: 200, y: 160, m, h: Math.round((m * p.H) / p.W) };
};

// o axă a timpului: anii scriși sub liniuțe (un an poate lipsi: „?”)
const axaSvg = (ani, x0, pas) => svg(`<line x1="20" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,20 622,30 604,40" fill="#fff8dc"/>${ani.map((an, i) => `<line x1="${x0 + i * pas}" y1="16" x2="${x0 + i * pas}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(x0 + i * pas, 68, an, 17, an === '?' ? '#fca5a5' : '#fde68a')}`).join('')}`, 624, 80);
// axa istoriei: 1850 – 2050, din 50 în 50 de ani
const IX0 = 70, IPAS = 120;
const axaIst = (lipsa = false) => ({ k: 'axa', img: axaSvg([1850, 1900, lipsa ? '?' : 1950, 2000, 2050], IX0, IPAS), x: 312, y: 300, m: 624, h: 80 });
const xIst = (an) => Math.round(IX0 + ((an - 1850) / 50) * IPAS);
const EV = [['cuza', '🤝', 1859, 'Unirea Principatelor', 215], ['indep', '📜', 1877, 'Independența', 162], ['unire', '🇷🇴', 1918, 'Marea Unire', 215], ['ue', '🇪🇺', 2007, 'Uniunea Europeană', 215]];
const evenimente = (lum = [], legenda = false) => EV.flatMap(([k, e, an, nume, y], i) => [
  { k, e, m: 40, l: String(an), x: xIst(an), y, lumina: lum.includes(k) },
  { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x: xIst(an), y: 266 },
  ...(legenda ? [{ k: `${k}-lg`, w: `${e} ${an} · ${nume}`, box: true, bg: '#fffbea', m: 17, x: i % 2 ? 460 : 165, y: i < 2 ? 40 : 90 }] : []),
]);
// axa vieții unui copil: 2016 – 2026, din an în an
const VX0 = 52, VPAS = 50;
const axaViata = { k: 'axa', img: axaSvg(Array.from({ length: 11 }, (_, i) => 2016 + i), VX0, VPAS), x: 312, y: 300, m: 624, h: 80 };
const xViata = (an) => VX0 + (an - 2016) * VPAS;
const VIATA = [['nastere', '👶', 2016, 'mă nasc'], ['cp', '🎒', 2022, 'clasa pregătitoare'], ['cl4', '🏫', 2026, 'clasa a IV-a']];
const viata = () => VIATA.flatMap(([k, e, an, l]) => [{ k, e, m: 48, l, x: xViata(an), y: 200 }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x: xViata(an), y: 262 }]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre calendar și axa timpului: lunile, anul bisect, cum scriem o dată, cum socotim zilele dintre două date, secolele și ordinea marilor întâmplări.', s: { obiecte: [ob('cal0', '🗓️', '', 230, 160, 110), ob('ceas', '⏳', '', 400, 165, 100)] } },
  { c: 'C', poza: 'gandeste', t: 'Mama spune mereu: mai sunt atâtea zile până la ziua bunicii! Cum le socotește așa repede?' },
  { c: 'B', poza: 'bucuros', t: 'Cu ajutorul calendarului! Iar pentru întâmplări de acum mulți ani folosim axa timpului. Le învățăm pe amândouă.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'O săptămână are șapte zile, mereu în aceeași ordine: luni, marți, miercuri, joi, vineri, sâmbătă, duminică. Sâmbăta și duminica formează sfârșitul săptămânii.', s: { obiecte: ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică'].map((z, i) => et(`z${i}`, z, 60 + i * 84, 150, i > 4 ? '#fecaca' : '#bfdbfe', 16)) } },
  { c: 'B', poza: 'arata', t: 'Anul are douăsprezece luni, de la ianuarie la decembrie, și patru anotimpuri, a câte trei luni. Iarna începe în decembrie, primăvara în martie, vara în iunie, iar toamna în septembrie.', s: { obiecte: ANOT.map(([a, l, bg], i) => et(`a${i}`, `${a}: ${l}`, 312, 70 + i * 66, bg, 20)) } },
  { c: 'B', q: { text: 'Ce zi a săptămânii este la două zile după vineri?', var: ['duminică', 'sâmbătă', 'luni'], corect: 'duminică', bine: 'Corect! După vineri vine sâmbăta, apoi duminica.', rau: 'Numărăm două zile după vineri: sâmbătă, duminică.' }, s: { obiecte: ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică'].map((z, i) => et(`z${i}`, z, 60 + i * 84, 150, i > 4 ? '#fecaca' : '#bfdbfe', 16)) } },
  { c: 'B', q: { text: 'A câta lună a anului este octombrie?', var: ['a zecea', 'a opta', 'a douăsprezecea'], corect: 'a zecea', bine: 'Bravo! Septembrie este a noua lună, deci octombrie este a zecea.', rau: 'Numără: ianuarie e prima, iar septembrie a noua. Octombrie vine după el: a zecea.' }, s: { obiecte: lunile({ zile: false }) } },

  // Lunile și anul
  { cap: 2, c: 'B', poza: 'arata', t: 'Lunile nu au toate același număr de zile. Cele galbene au treizeci și una de zile, cele albastre au treizeci. Februarie are douăzeci și opt de zile, iar în anul bisect, douăzeci și nouă.', s: { obiecte: lunile() } },
  { c: 'B', poza: 'arata', t: 'Un truc: strânge pumnul și numără lunile pe oscioare și pe adânciturile dintre ele. Lunile de pe oscioare au treizeci și una de zile, cele din adâncituri au treizeci, sau sunt februarie. După iulie, de pe ultimul oscior, o iei de la capăt cu august, tot pe un oscior.', s: { obiecte: [ob('pumn', '✊', '', 312, 140, 130)], creta: ['oscior: 31 de zile', 'adâncitură: 30 de zile (sau februarie)'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Un an obișnuit are trei sute șaizeci și cinci de zile. O dată la patru ani vine anul bisect, cu trei sute șaizeci și șase de zile, pentru că februarie are douăzeci și nouă. Un an este bisect când numărul lui se împarte exact la patru.', s: { obiecte: [], creta: ['2028 : 4 = 507 → bisect, 366 de zile', '2027 : 4 = 506 rest 3 → 365 de zile'], cretaY: 140 } },
  { c: 'B', q: { text: 'Câte zile are luna iunie?', var: [30, 31, 28], corect: 30, bine: 'Corect! Iunie are treizeci de zile; în pumn, cade într-o adâncitură.', rau: 'Iunie are treizeci de zile. Iulie și august, care urmează, au câte treizeci și una.' }, s: { obiecte: lunile(), creta: [] } },
  { c: 'B', q: { text: 'Câte zile are anul 2028?', rostit: 'Câte zile are anul două mii douăzeci și opt?', var: [366, 365, 364], corect: 366, bine: 'Bravo! Două mii douăzeci și opt se împarte exact la patru: an bisect, cu trei sute șaizeci și șase de zile.', rau: 'Două mii douăzeci și opt împărțit la patru fac cinci sute șapte, fără rest. Este an bisect: trei sute șaizeci și șase de zile.' }, s: { obiecte: [], creta: ['2028 : 4 = ?'], cretaY: 150 } },

  // Scriem data
  { cap: 3, c: 'B', poza: 'arata', t: 'O dată calendaristică are trei părți: ziua, luna și anul. O putem scrie în mai multe feluri: cu numele lunii, cu luna în cifre sau cu luna în cifre romane. Toate trei înseamnă aceeași zi.', s: { obiecte: [et('d1', '15 septembrie 2027', 312, 80, '#fde68a', 28), et('d2', '15.09.2027', 312, 160, '#bfdbfe', 28), et('d3', '15.IX.2027', 312, 240, '#bbf7d0', 28)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când scriem luna cu cifre romane, nu o încurcăm cu ziua. Ianuarie este luna întâi, februarie a doua, și așa mai departe, până la decembrie, luna a douăsprezecea.', s: { obiecte: lunile({ zile: false, rom: true }) } },
  { c: 'B', q: { text: 'Ce lună se scrie cu cifra romană III?', rostit: 'Ce lună se scrie cu cifra romană trei?', var: ['martie', 'februarie', 'aprilie'], corect: 'martie', bine: 'Corect! Trei linii înseamnă trei: martie este a treia lună.', rau: 'Ianuarie este prima lună, februarie a doua, martie a treia. Cifra romană trei se scrie cu trei linii.' } },
  { c: 'B', q: { text: 'Ce lună este în data 3.V.2027?', rostit: 'În data de pe tablă, luna este scrisă cu cifra romană cinci. Ce lună este?', var: ['mai', 'martie', 'iunie'], corect: 'mai', bine: 'Bravo! Cinci, cu cifre romane, înseamnă a cincea lună: mai.', rau: 'Litera V este cifra romană pentru cinci. A cincea lună a anului este mai.' }, s: { obiecte: [et('d1', '3.V.2027', 312, 150, '#bbf7d0', 36)] } },

  // Pagina de calendar
  { cap: 4, c: 'B', poza: 'arata', t: 'Pe pagina unei luni, fiecare coloană este o zi a săptămânii, iar fiecare rând este o săptămână. Luna nu începe mereu luni. Întâi septembrie, două mii douăzeci și șapte, pică miercuri, așa că primele două căsuțe rămân goale.', s: { obiecte: [septembrie([1]), et('z1', '1 septembrie', 512, 110, '#fde68a', 22), et('z2', '→ miercuri', 512, 190, '#bfdbfe', 22)] } },
  { c: 'B', poza: 'arata', t: 'Pe aceeași coloană, data crește mereu cu șapte, pentru că trece o săptămână. Unu, opt, cincisprezece, douăzeci și doi și douăzeci și nouă septembrie sunt toate zile de miercuri.', s: { obiecte: [septembrie([1, 8, 15, 22, 29], 2), et('z1', '+ 7 pe coloană', 512, 110, '#fde68a', 22), et('z2', 'toate: miercuri', 512, 190, '#bfdbfe', 22)] } },
  { c: 'B', q: { text: 'În ce zi a săptămânii pică 24 septembrie?', rostit: 'Uită-te pe calendar. În ce zi a săptămânii pică douăzeci și patru septembrie?', var: ['vineri', 'joi', 'miercuri'], corect: 'vineri', bine: 'Bravo! Douăzeci și doi este miercuri, iar două zile mai târziu vine vinerea.', rau: 'Caută numărul douăzeci și patru și urcă pe coloană până sus: acolo scrie V, adică vineri.' }, s: { obiecte: [septembrie([24])] } },
  { c: 'B', poza: 'arata', t: 'Ziua săptămânii o aflăm și pentru luna următoare. Septembrie are treizeci de zile, adică patru săptămâni și încă două zile. Întâi octombrie vine cu două zile după miercuri: vineri.', s: { obiecte: [], creta: ['30 de zile = 4 săptămâni + 2 zile', '1 septembrie: miercuri', '1 octombrie: miercuri + 2 zile = vineri'], cretaY: 110 } },
  { c: 'B', q: { text: 'Întâi octombrie pică vineri. Octombrie are 31 de zile. În ce zi pică întâi noiembrie?', rostit: 'Întâi octombrie pică vineri, iar octombrie are treizeci și una de zile. În ce zi a săptămânii pică întâi noiembrie?', var: ['luni', 'duminică', 'sâmbătă'], corect: 'luni', bine: 'Corect! Treizeci și una de zile înseamnă patru săptămâni și încă trei zile: sâmbătă, duminică, luni.', rau: 'Treizeci și unu înseamnă patru săptămâni și încă trei zile. După vineri: sâmbătă, duminică, luni.' }, s: { creta: ['31 de zile = 4 săptămâni + 3 zile', 'vineri + 3 zile = ?'], cretaY: 140 } },

  // Intervale între date
  { cap: 5, c: 'B', poza: 'arata', t: 'Un interval are o dată de început, o dată de sfârșit și o durată. În aceeași lună, durata o aflăm prin scădere. De pe nouă până pe douăzeci și trei noiembrie trec paisprezece zile, adică două săptămâni.', s: { obiecte: [et('d1', 'început: 9 noiembrie', 312, 60, '#bbf7d0', 22), et('d2', 'sfârșit: 23 noiembrie', 312, 115, '#fecaca', 22)], creta: ['23 − 9 = 14 zile'], cretaY: 180 } },
  { c: 'B', poza: 'arata', t: 'Peste mai multe luni socotim pe bucăți, până la sfârșitul fiecărei luni. Proiectul clasei ține de pe cincisprezece septembrie până pe douăzeci noiembrie: cincisprezece zile din septembrie, treizeci și una din octombrie și douăzeci din noiembrie. În total, șaizeci și șase de zile.', s: { obiecte: [et('d1', 'început: 15 septembrie', 312, 50, '#bbf7d0', 22), et('d2', 'sfârșit: 20 noiembrie', 312, 105, '#fecaca', 22)], creta: ['septembrie: 30 − 15 = 15 zile', 'octombrie: 31 de zile', 'noiembrie: 20 de zile', 'durata: 15 + 31 + 20 = 66 de zile'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Când ziua din lună este aceeași, spunem durata în luni. De pe cincisprezece septembrie până pe cincisprezece decembrie sunt exact trei luni.', s: { obiecte: [et('d1', '15 septembrie', 150, 90, '#bbf7d0'), et('d2', '15 decembrie', 474, 90, '#fecaca')], creta: ['15.IX → 15.X → 15.XI → 15.XII', 'durata: 3 luni'], cretaY: 170 } },
  { c: 'B', q: { text: 'Câte zile trec de pe 18 octombrie până pe 7 noiembrie?', rostit: 'Câte zile trec de pe optsprezece octombrie până pe șapte noiembrie?', var: [20, 19, 11], corect: 20, bine: 'Bravo! Treisprezece zile până la sfârșitul lui octombrie și încă șapte: douăzeci.', rau: 'Octombrie are treizeci și una de zile: treizeci și unu minus optsprezece fac treisprezece. Plus șapte zile din noiembrie: douăzeci.' }, s: { obiecte: [], creta: ['octombrie: 31 − 18 = ?', 'noiembrie: 7'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Și înainte în timp? Azi e zece octombrie, iar concursul de șah e peste patruzeci de zile. Până la sfârșitul lui octombrie mai sunt douăzeci și una de zile. Rămân nouăsprezece, deci concursul e pe nouăsprezece noiembrie!', s: { creta: ['31 − 10 = 21', '40 − 21 = 19', 'concursul: 19 noiembrie'], cretaY: 150 } },
  { c: 'B', q: { text: 'Azi este 25 februarie 2028. Ce dată va fi peste 10 zile?', rostit: 'Azi este douăzeci și cinci februarie, două mii douăzeci și opt. Ce dată va fi peste zece zile?', var: ['6 martie', '7 martie', '5 martie'], corect: '6 martie', bine: 'Corect! Anul este bisect: patru zile până pe douăzeci și nouă februarie, apoi încă șase, până pe șase martie.', rau: 'Atenție, anul este bisect, deci februarie are douăzeci și nouă de zile. Patru zile ne duc pe douăzeci și nouă, iar restul de șase, pe șase martie.' }, s: { creta: ['februarie 2028: 29 de zile'], cretaY: 150 } },

  // Secolul și mileniul
  { cap: 6, c: 'B', poza: 'arata', t: 'Un secol are o sută de ani, iar numărul secolului se scrie, de obicei, cu cifre romane. Secolul al douăzecilea a cuprins anii de la o mie nouă sute unu până la două mii. Regula: tăiem ultimele două cifre ale anului și adunăm unu. Dacă anul se termină în două zerouri, doar tăiem.', s: { obiecte: [], creta: ['secolul al XX-lea: anii 1901 – 2000', '1918 → 19 + 1 = 20 → al XX-lea', '2000 → 20 → tot al XX-lea'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Zece secole fac un mileniu, adică o mie de ani. Noi trăim în secolul al douăzeci și unulea și în mileniul al treilea, care au început amândouă în anul două mii unu.', s: { creta: ['1 mileniu = 10 secole = 1 000 de ani', 'secolul al XXI-lea: anii 2001 – 2100', 'mileniul al III-lea: anii 2001 – 3000'], cretaY: 110 } },
  { c: 'B', q: { text: 'În ce secol este anul 1877? Alege numărul secolului.', rostit: 'În ce secol este anul o mie opt sute șaptezeci și șapte? Alege numărul secolului.', var: [19, 18, 20], corect: 19, bine: 'Bravo! Tăiem șaptezeci și șapte și rămâne optsprezece. Plus unu: secolul al nouăsprezecelea.', rau: 'Tăiem ultimele două cifre: rămâne optsprezece. Adunăm unu: secolul al nouăsprezecelea.' }, s: { creta: ['1877 → ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'În ce secol este anul 1600? Alege numărul secolului.', rostit: 'În ce secol este anul o mie șase sute, al unirii lui Mihai Viteazul? Alege numărul secolului.', var: [16, 17, 15], corect: 16, bine: 'Corect! Anul se termină în două zerouri, deci doar tăiem: secolul al șaisprezecelea. Este chiar ultimul lui an.', rau: 'Anul se termină în două zerouri, așa că doar tăiem zerourile: șaisprezece. Secolul al șaisprezecelea s-a încheiat cu anul o mie șase sute.' }, s: { creta: ['1600 → ?'], cretaY: 150 } },

  // Axa timpului
  { cap: 7, c: 'B', poza: 'arata', t: 'Axa timpului este o linie cu săgeată spre viitor. În stânga stau anii mai vechi, în dreapta cei mai noi. Liniuțele sunt la distanțe egale, iar anii cresc mereu cu același număr, numit pas. Aici, un an s-a șters.', s: { obiecte: [axaIst(true)], creta: [] } },
  { c: 'B', q: { text: 'Ce an trebuie scris în locul semnului întrebării?', var: [1950, 1925, 1990], corect: 1950, bine: 'Bravo! Pasul axei este de cincizeci de ani: o mie nouă sute plus cincizeci fac o mie nouă sute cincizeci.', rau: 'De la o mie opt sute cincizeci la o mie nouă sute sunt cincizeci de ani. Adunăm cincizeci la o mie nouă sute: o mie nouă sute cincizeci.' } },
  { c: 'B', poza: 'arata', t: 'Așezăm patru evenimente din istoria României. O mie opt sute cincizeci și nouă: Unirea Principatelor. O mie opt sute șaptezeci și șapte: Independența. O mie nouă sute optsprezece: Marea Unire. Două mii șapte: intrarea în Uniunea Europeană.', s: { obiecte: [axaIst(), ...evenimente([], true)] } },
  { c: 'B', q: { text: 'Care eveniment se află pe axă între Unirea Principatelor și Marea Unire?', var: ['Independența', 'Uniunea Europeană', 'unirea lui Mihai'], corect: 'Independența', bine: 'Corect! O mie opt sute șaptezeci și șapte vine după o mie opt sute cincizeci și nouă și înainte de o mie nouă sute optsprezece.', rau: 'Ordinea pe axă: Unirea Principatelor, Independența, Marea Unire, Uniunea Europeană.' } },
  { c: 'B', poza: 'arata', t: 'Pe axă aflăm și câți ani au trecut între două evenimente: scădem anul mai vechi din anul mai nou. De la Unirea Principatelor până la Marea Unire au trecut cincizeci și nouă de ani.', s: { obiecte: [axaIst(), ...evenimente(['cuza', 'unire'])], creta: ['1918 − 1859 = 59 de ani'], cretaY: 40 } },
  { c: 'B', q: { text: 'Câți ani au trecut de la Marea Unire, în 1918, până la intrarea în Uniunea Europeană, în 2007?', rostit: 'Câți ani au trecut de la Marea Unire, în o mie nouă sute optsprezece, până la intrarea în Uniunea Europeană, în două mii șapte?', var: [89, 99, 79], corect: 89, bine: 'Bravo! Două mii șapte minus o mie nouă sute optsprezece fac optzeci și nouă de ani.', rau: 'Scădem anul mai vechi din cel mai nou: două mii șapte minus o mie nouă sute optsprezece fac optzeci și nouă.' }, s: { obiecte: [axaIst(), ...evenimente(['unire', 'ue'])], creta: ['2007 − 1918 = ?'], cretaY: 40 } },
  { c: 'C', poza: 'gandeste', t: 'Pot să fac și axa vieții mele? M-am născut în două mii șaisprezece, am început școala în două mii douăzeci și doi, iar acum sunt în clasa a patra.', s: { obiecte: [axaViata, ...viata()], creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Pe axa ta, pasul este de un an. La istorie vei vedea că axa merge și înainte de anul unu. Anii aceia se scriu cu literele î.Hr., adică înainte de Hristos, și sunt cu atât mai vechi, cu cât numărul este mai mare.' },

  // Capcane
  { cap: 8, c: 'B', poza: 'gandeste', t: 'Prima capcană: zilele de activitate. Tabăra ține de pe întâi până pe șapte iulie, cu ambele zile incluse. Șapte minus unu fac șase, dar copiii stau în tabără șapte zile! Când numărăm și prima, și ultima zi, adăugăm unu.', s: { obiecte: [ob('cort', '⛺', '', 312, 70, 80)], creta: ['7 − 1 = 6 zile trec', 'zile de tabără: 6 + 1 = 7'], cretaY: 150 } },
  { c: 'B', q: { text: 'Biblioteca este închisă de pe 10 până pe 14 august, cu ambele zile incluse. Câte zile?', rostit: 'Biblioteca este închisă de pe zece până pe paisprezece august, cu ambele zile incluse. Câte zile este închisă?', var: [5, 4, 14], corect: 5, bine: 'Bravo! Paisprezece minus zece fac patru, plus unu: cinci zile.', rau: 'Numără: zece, unsprezece, doisprezece, treisprezece, paisprezece. Sunt cinci zile.' }, s: { obiecte: [ob('cort', '📚', '', 312, 70, 80)], creta: ['14 − 10 = 4', 'cu ambele zile: 4 + 1 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: vârsta. Ioana s-a născut pe zece octombrie, două mii șaisprezece. Pe întâi iunie, două mii douăzeci și șapte, scăderea anilor dă unsprezece. Dar ziua ei vine abia în octombrie, așa că încă are zece ani.', s: { obiecte: [ob('cort', '🎂', '', 312, 70, 80)], creta: ['2027 − 2016 = 11', 'ziua Ioanei: abia pe 10 octombrie', 'pe 1 iunie 2027 are 10 ani'], cretaY: 150 } },
  { c: 'B', q: { text: 'Vlad s-a născut pe 3 martie 2017. Câți ani are pe 20 decembrie 2027?', rostit: 'Vlad s-a născut pe trei martie, două mii șaptesprezece. Câți ani are pe douăzeci decembrie, două mii douăzeci și șapte?', var: [10, 11, 9], corect: 10, bine: 'Corect! Diferența anilor este zece, iar ziua lui, din martie, a trecut deja: are zece ani împliniți.', rau: 'Scădem anii: zece. Ziua lui de naștere, în martie, a trecut deja în acel an, deci are zece ani.' }, s: { creta: ['2027 − 2017 = ?', 'ziua lui Vlad: 3 martie'], cretaY: 150 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: anii terminați în două zerouri. Ei sunt bisecți doar dacă se împart exact și la patru sute. Anul două mii a fost bisect, dar o mie nouă sute nu a fost.', s: { obiecte: [et('a1', '2000: bisect', 200, 140, '#bbf7d0', 28), et('a2', '1900: obișnuit', 424, 140, '#fecaca', 28)], creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Anul are 12 luni. Februarie are 28 sau 29 de zile, celelalte luni 30 sau 31.', 'Anul bisect se împarte exact la 4 și are 366 de zile.', 'Data are ziua, luna și anul; luna se poate scrie și cu cifre romane.', 'Pe pagina de calendar, pe aceeași coloană, data crește cu 7.', 'Durata: socotim lună cu lună; cu ambele zile incluse, adunăm 1.', 'Secolul: tăiem ultimele două cifre ale anului și adunăm 1.', 'Pe axa timpului: anii la distanțe egale, de la vechi la nou.'] } } },
  { c: 'B', poza: 'arata', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['An bisect: an cu 366 de zile.', 'Durată: timpul dintre data de început și data de sfârșit.', 'Secol: o sută de ani. Mileniu: o mie de ani.', 'Axa timpului: linie pe care așezăm evenimentele în ordine.', 'Pasul axei: cu cât cresc anii de la o liniuță la alta.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Anul are 12 luni. Au 31 de zile: ianuarie, martie, mai, iulie, august, octombrie, decembrie; au 30: aprilie, iunie, septembrie, noiembrie; februarie are 28 sau 29.',
    'Anul obișnuit are 365 de zile; anul bisect (se împarte exact la 4) are 366 de zile.',
    'Data se poate scrie: 15 septembrie 2027, 15.09.2027 sau 15.IX.2027 (luna cu cifre romane).',
    'Pe pagina de calendar, pe aceeași coloană, data crește cu 7 (aceeași zi a săptămânii).',
    'Durata dintre două date: socotim lună cu lună, până la sfârșitul fiecărei luni. Cu ambele zile incluse, adunăm 1.',
    'Secolul unui an: tăiem ultimele două cifre și adunăm 1 (1918 → secolul al XX-lea); dacă anul se termină în 00, doar tăiem (1600 → al XVI-lea).',
    'Pe axa timpului, anii stau la distanțe egale (pasul), de la cei vechi (stânga) la cei noi (dreapta).',
    'Câți ani au trecut între două evenimente: anul mai nou − anul mai vechi (1918 − 1859 = 59).',
  ],
  cuvinte: [
    { cuvant: 'an bisect', sens: 'an cu 366 de zile (29 februarie)' },
    { cuvant: 'dată calendaristică', sens: 'ziua, luna și anul' },
    { cuvant: 'secol', sens: '100 de ani' },
    { cuvant: 'mileniu', sens: '1 000 de ani' },
    { cuvant: 'axa timpului', sens: 'linie pe care așezăm evenimentele în ordinea în care s-au petrecut' },
    { cuvant: 'pasul axei', sens: 'cu cât cresc anii de la o liniuță la alta' },
  ],
  intrebari: [
    { q: 'Câte zile are anul 2032?', r: '366 (2032 se împarte exact la 4)' },
    { q: 'În ce secol a avut loc Marea Unire, din 1918?', r: 'în secolul al XX-lea' },
    { q: 'Câte zile trec de pe 20 aprilie până pe 5 mai?', r: '15 zile (10 din aprilie + 5 din mai)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Socotește lună cu lună. Ține minte câte zile are fiecare lună.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Câte zile are luna noiembrie?', undefined, 30, [31, 28], 'Folosește trucul pumnului.'),
    e('Câte luni are un an?', undefined, 12, [10, 7], 'De la ianuarie la decembrie.'),
    e('Ce lună este scrisă cu cifre romane VIII?', 'Ce lună este scrisă cu cifrele romane opt?', 'august', ['iulie', 'octombrie'], 'Numără lunile de la ianuarie.'),
    e('Câte zile are anul 2032?', 'Câte zile are anul două mii treizeci și doi?', 366, [365, 364], 'Verifică dacă anul se împarte exact la patru.'),
    // mediu
    e('6 septembrie pică luni. În ce zi pică 20 septembrie?', 'Pe calendar, șase septembrie pică luni. În ce zi a săptămânii pică douăzeci septembrie?', 'luni', ['marți', 'duminică'], 'Douăzeci minus șase fac paisprezece zile, adică două săptămâni.'),
    e('Câte zile trec de pe 9 noiembrie până pe 23 noiembrie?', 'Câte zile trec de pe nouă noiembrie până pe douăzeci și trei noiembrie?', 14, [13, 15], 'În aceeași lună, scădem.'),
    e('Câte zile trec de pe 20 aprilie până pe 5 mai?', 'Câte zile trec de pe douăzeci aprilie până pe cinci mai?', 15, [25, 16], 'Aprilie are treizeci de zile.'),
    e('În ce secol este anul 1859? Alege numărul secolului.', 'În ce secol este anul o mie opt sute cincizeci și nouă? Alege numărul secolului.', 19, [18, 20], 'Taie ultimele două cifre și adună unu.'),
    e('Pe o axă sunt anii 1900, 1920, ?, 1960. Ce an lipsește?', 'Pe o axă a timpului sunt anii o mie nouă sute, o mie nouă sute douăzeci, un an lipsă și o mie nouă sute șaizeci. Ce an lipsește?', 1940, [1930, 1950], 'Află pasul axei: cu cât cresc anii.'),
    e('Expoziția e deschisă de pe 12 până pe 20 mai, cu ambele zile incluse. Câte zile?', 'Expoziția este deschisă de pe doisprezece până pe douăzeci mai, cu ambele zile incluse. Câte zile este deschisă?', 9, [8, 20], 'Când prima și ultima zi sunt incluse, adunăm unu la diferență.'),
    // de gândire
    e('Câți ani au trecut de la Unirea Principatelor (1859) până la Independență (1877)?', 'Câți ani au trecut de la Unirea Principatelor, în o mie opt sute cincizeci și nouă, până la Independență, în o mie opt sute șaptezeci și șapte?', 18, [28, 22], 'Scade anul mai vechi din anul mai nou.'),
    e('Ana s-a născut pe 20 noiembrie 2016. Câți ani are pe 15 noiembrie 2027?', 'Ana s-a născut pe douăzeci noiembrie, două mii șaisprezece. Câți ani are pe cincisprezece noiembrie, două mii douăzeci și șapte?', 10, [11, 9], 'Verifică dacă ziua ei de naștere a trecut deja în acel an.'),
    e('Azi este 10 octombrie. Ce dată va fi peste 30 de zile?', 'Azi este zece octombrie. Ce dată va fi peste treizeci de zile?', '9 noiembrie', ['10 noiembrie', '8 noiembrie'], 'Octombrie are treizeci și una de zile.'),
    e('Care an este cel mai vechi: 1918, 1600, 1877, 1859?', 'Care an este cel mai vechi: o mie nouă sute optsprezece, o mie șase sute, o mie opt sute șaptezeci și șapte sau o mie opt sute cincizeci și nouă?', 1600, [1859, 1918, 1877], 'Cel mai vechi an este cel mai mic număr.'),
  ];
}
