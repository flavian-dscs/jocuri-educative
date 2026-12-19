// Matematică, clasa a IV-a (varianta Completă): Calendarul și axa timpului – lunile și zilele lor, anul obișnuit și anul
// bisect (se împarte exact la 4; excepția anilor terminați în 00), pagina de calendar a unei luni care nu începe luni,
// ziua săptămânii pentru o dată (pe coloană, +7) și pentru luna următoare (30 de zile = 4 săptămâni + 2 zile),
// termenii intervalului (data de început, data de sfârșit, durata), durate pe mai multe luni, înainte și înapoi în timp
// (cu februarie bisect), durate în luni; capcane: zilele cu ambele capete incluse (+1), vârsta înainte de ziua de
// naștere, anii terminați în 00; secolul unui an (1918 → al XX-lea, 1600 → al XVI-lea), mileniul; axa timpului cu pas
// de 50 de ani: completarea anului lipsă, ordonarea evenimentelor (1859, 1877, 1918, 2007); axa vieții unui copil.
// Datele verificate cu Date (septembrie 2027 începe miercuri). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-calendar-axa-timpului-complet', baza: 'cl4-calendar-axa-timpului', titlu: 'Calendarul și axa timpului', icon: '🗓️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-calendar-axa-timpului'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 18, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });

// lunile anului, cu numărul de zile (februarie: 28 sau 29)
const LUNI = [['ianuarie', 31], ['februarie', 28], ['martie', 31], ['aprilie', 30], ['mai', 31], ['iunie', 30], ['iulie', 31], ['august', 31], ['septembrie', 30], ['octombrie', 31], ['noiembrie', 30], ['decembrie', 31]];
const lunile = (lum = []) => LUNI.map(([n, z], i) => ({
  k: `l${i}`, w: n, l: z === 28 ? '28 sau 29' : `${z} de zile`, box: true, bg: z === 31 ? '#fde68a' : z === 30 ? '#bfdbfe' : '#fecaca',
  m: 20, x: 92 + (i % 4) * 146, y: 62 + Math.floor(i / 4) * 112, lumina: lum.includes(n),
}));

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
const septembrie = (lum, col) => {
  const p = pagina('SEPTEMBRIE 2027', 2, 30, lum, col), m = 360;
  return { k: 'cal', img: p.img, x: 200, y: 150, m, h: Math.round((m * p.H) / p.W) };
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi lucrăm cu calendarul ca un organizator de evenimente și cu axa timpului ca un istoric. Aflăm zile ale săptămânii, durate, secole și ordinea marilor întâmplări.', s: { obiecte: [{ k: 'cal0', e: '🗓️', m: 110, x: 230, y: 160 }, { k: 'carte', e: '⏳', m: 100, x: 400, y: 165 }] } },
  { c: 'C', poza: 'gandeste', t: 'Mama are o agendă plină de date. Spune mereu: mai sunt atâtea zile până la ziua bunicii! Cum le socotește așa repede?' },
  { c: 'B', poza: 'arata', t: 'Cu ajutorul calendarului! El împarte anul în douăsprezece luni. Lunile au treizeci și una sau treizeci de zile, în afară de februarie, care are douăzeci și opt sau douăzeci și nouă.', s: { obiecte: lunile() } },
  { c: 'B', poza: 'arata', t: 'Anul obișnuit are trei sute șaizeci și cinci de zile, iar anul bisect, trei sute șaizeci și șase. Un an este bisect când numărul lui se împarte exact la patru. Două mii douăzeci și opt este bisect, iar două mii douăzeci și șapte nu este.', s: { obiecte: [], creta: ['2028 : 4 = 507 → bisect', '2027 : 4 = 506 rest 3', '→ an obișnuit'], cretaY: 110 } },
  { c: 'B', q: { text: 'Câte zile are anul 2028?', rostit: 'Câte zile are anul două mii douăzeci și opt?', var: [366, 365, 364], corect: 366, bine: 'Corect! Două mii douăzeci și opt se împarte exact la patru, deci este bisect: are trei sute șaizeci și șase de zile, cu douăzeci și nouă februarie.', rau: 'Două mii douăzeci și opt împărțit la patru fac cinci sute șapte, fără rest. Anul este bisect, deci are trei sute șaizeci și șase de zile.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Aceasta este pagina lunii septembrie, două mii douăzeci și șapte. O lună nu începe mereu într-o zi de luni. Întâi septembrie pică miercuri, așa că primele două căsuțe ale rândului rămân goale.', s: { obiecte: [septembrie([1]), et('z1', '1 septembrie', 512, 110, '#fde68a', 22), et('z2', '→ miercuri', 512, 190, '#bfdbfe', 22)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ziua săptămânii o găsim pe coloană. Cincisprezece septembrie este tot miercuri, la fel ca întâi septembrie. Între ele sunt exact două săptămâni, adică paisprezece zile.', s: { obiecte: [septembrie([1, 15], 2), et('z1', '1 + 14 = 15', 512, 110, '#fde68a', 24), et('z2', 'tot miercuri', 512, 190, '#bfdbfe', 24)] } },
  { c: 'B', q: { text: 'În ce zi a săptămânii pică 24 septembrie?', rostit: 'Uită-te pe calendar. În ce zi a săptămânii pică douăzeci și patru septembrie?', var: ['vineri', 'joi', 'miercuri'], corect: 'vineri', bine: 'Bravo! Douăzeci și patru stă în coloana literei V. Și prin calcul: douăzeci și doi este miercuri, iar două zile mai târziu vine vinerea.', rau: 'Caută numărul douăzeci și patru și urcă pe coloană până sus: acolo scrie V, adică vineri.' }, s: { obiecte: [septembrie([24])] } },
  { c: 'B', poza: 'arata', t: 'Putem afla ziua săptămânii și fără pagina lunii următoare. Septembrie are treizeci de zile, adică patru săptămâni întregi și încă două zile. Dacă întâi septembrie pică miercuri, întâi octombrie vine cu două zile mai târziu: vineri.', s: { obiecte: [], creta: ['30 de zile = 4 săptămâni + 2 zile', '1 septembrie: miercuri', '1 octombrie: miercuri + 2 zile = vineri'], cretaY: 110 } },
  { c: 'B', q: { text: 'Întâi octombrie pică vineri, iar octombrie are 31 de zile. În ce zi a săptămânii pică întâi noiembrie?', rostit: 'Întâi octombrie pică vineri, iar octombrie are treizeci și una de zile. În ce zi a săptămânii pică întâi noiembrie?', var: ['luni', 'duminică', 'sâmbătă'], corect: 'luni', bine: 'Corect! Treizeci și una de zile înseamnă patru săptămâni și încă trei zile. Vineri, plus trei zile: sâmbătă, duminică, luni.', rau: 'Treizeci și unu înseamnă douăzeci și opt, adică patru săptămâni, plus încă trei zile. Numărăm trei zile după vineri: sâmbătă, duminică, luni.' }, s: { creta: ['31 de zile = 4 săptămâni + 3 zile', 'vineri + 3 zile = ?'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Un interval de timp are trei termeni: data de început, data de sfârșit și durata, adică timpul dintre ele. Proiectul clasei începe pe cincisprezece septembrie și se termină pe douăzeci noiembrie. Socotim durata pe bucăți, lună cu lună.', s: { obiecte: [et('d1', 'început: 15 septembrie', 312, 50, '#bbf7d0', 22), et('d2', 'sfârșit: 20 noiembrie', 312, 105, '#fecaca', 22)], creta: ['septembrie: 30 − 15 = 15 zile', 'octombrie: 31 de zile', 'noiembrie: 20 de zile', 'durata: 15 + 31 + 20 = 66 de zile'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Când ziua din lună este aceeași, durata se spune ușor în luni. De pe cincisprezece septembrie până pe cincisprezece decembrie sunt exact trei luni, chiar dacă lunile au un număr diferit de zile.', s: { obiecte: [et('d1', '15 septembrie', 150, 90, '#bbf7d0'), et('d2', '15 decembrie', 474, 90, '#fecaca')], creta: ['15.09 → 15.10 → 15.11 → 15.12', 'durata: 3 luni'], cretaY: 170 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum mergem înainte în timp. Concursul de șah este peste patruzeci de zile, iar azi este zece octombrie. În ce zi va fi concursul? Pornim de la azi și înaintăm lună cu lună.', s: { obiecte: [{ k: 'sah', e: '🏆', m: 90, x: 312, y: 90 }], creta: ['10 octombrie + 40 de zile = ?'], cretaY: 180 } },
  { c: 'C', poza: 'gandeste', t: 'Până pe treizeci și unu octombrie mai sunt douăzeci și una de zile. Patruzeci minus douăzeci și unu fac nouăsprezece. Deci concursul e pe nouăsprezece noiembrie!', s: { creta: ['până la 31 octombrie: 31 − 10 = 21', 'mai rămân: 40 − 21 = 19 zile', 'concursul: 19 noiembrie'], cretaY: 170 } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Putem merge și înapoi în timp. Ce dată era cu zece zile înainte de cinci martie, două mii douăzeci și opt? Atenție: anul acesta este bisect, deci februarie are douăzeci și nouă de zile.', s: { obiecte: [et('d1', '5 martie 2028', 312, 90, '#fde68a', 30)], creta: ['5 martie 2028 − 10 zile = ?', 'februarie 2028: 29 de zile'], cretaY: 170 } },
  { c: 'B', q: { text: 'În ce zi din februarie 2028 este data cu 10 zile înainte de 5 martie?', rostit: 'În ce zi din februarie, două mii douăzeci și opt, este data cu zece zile înainte de cinci martie?', var: [24, 23, 25], corect: 24, bine: 'Corect! Patru zile înapoi ajungem pe întâi martie, încă una pe douăzeci și nouă februarie. Mai sunt cinci zile: douăzeci și nouă minus cinci fac douăzeci și patru februarie.', rau: 'Mergem înapoi: patru zile până pe întâi martie și încă una până pe douăzeci și nouă februarie. Au rămas cinci zile: douăzeci și nouă minus cinci fac douăzeci și patru.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: zilele de activitate. Tabăra ține de pe întâi până pe șapte iulie, cu ambele zile incluse. Șapte minus unu fac șase, dar copiii stau în tabără șapte zile! Când numărăm și prima, și ultima zi, adăugăm unu.', s: { obiecte: [{ k: 'cort', e: '⛺', m: 80, x: 312, y: 70 }], creta: ['7 − 1 = 6 zile trec', 'zile de tabără: 6 + 1 = 7'], cretaY: 150 } },
  { c: 'B', q: { text: 'Biblioteca este închisă de pe 10 până pe 14 august, cu ambele zile incluse. Câte zile este închisă?', rostit: 'Biblioteca este închisă de pe zece până pe paisprezece august, cu ambele zile incluse. Câte zile este închisă?', var: [5, 4, 14], corect: 5, bine: 'Bravo! Paisprezece minus zece fac patru, plus unu, pentru că numărăm și prima zi: cinci zile. Le poți număra: zece, unsprezece, doisprezece, treisprezece, paisprezece.', rau: 'Numără zilele închise: zece, unsprezece, doisprezece, treisprezece, paisprezece august. Sunt cinci zile: diferența, patru, plus unu.' }, s: { obiecte: [{ k: 'cort', e: '📚', m: 80, x: 312, y: 70 }], creta: ['14 − 10 = 4', 'cu ambele zile: 4 + 1 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: vârsta. Ioana s-a născut pe zece octombrie, două mii șaisprezece. Pe întâi iunie, două mii douăzeci și șapte, scăderea anilor dă unsprezece. Dar ziua ei vine abia în octombrie, așa că încă are zece ani!', s: { obiecte: [{ k: 'cort', e: '🎂', m: 80, x: 312, y: 70 }], creta: ['2027 − 2016 = 11', 'ziua Ioanei: abia pe 10 octombrie', 'pe 1 iunie 2027 are 10 ani'], cretaY: 150 } },
  { c: 'B', q: { text: 'Vlad s-a născut pe 3 martie 2017. Câți ani are pe 20 decembrie 2027?', rostit: 'Vlad s-a născut pe trei martie, două mii șaptesprezece. Câți ani are pe douăzeci decembrie, două mii douăzeci și șapte?', var: [10, 11, 9], corect: 10, bine: 'Corect! Două mii douăzeci și șapte minus două mii șaptesprezece fac zece. Ziua lui, din martie, a trecut deja în acel an, deci are zece ani împliniți.', rau: 'Scădem anii: două mii douăzeci și șapte minus două mii șaptesprezece fac zece. Ziua lui de naștere, în martie, a trecut deja, deci are zece ani.' }, s: { creta: ['2027 − 2017 = ?', 'ziua lui Vlad: 3 martie'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: anii terminați în două zerouri. Ei sunt bisecți doar dacă se împart exact și la patru sute. Anul două mii a fost bisect, dar o mie nouă sute nu a fost, iar două mii o sută nu va fi.', s: { obiecte: [et('a1', '2000: bisect', 312, 90, '#bbf7d0', 28), et('a2', '1900: obișnuit', 200, 190, '#fecaca', 26), et('a3', '2100: obișnuit', 424, 190, '#fecaca', 26)], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Pentru istorie avem nevoie de secole. Secolul al douăzecilea a cuprins anii de la o mie nouă sute unu până la două mii. Regula: tăiem ultimele două cifre ale anului și adunăm unu. Dacă anul se termină în două zerouri, doar tăiem.', s: { obiecte: [], creta: ['secolul al XX-lea: anii 1901 – 2000', '1918 → 19 + 1 = 20 → al XX-lea', '2000 → 20 → tot al XX-lea'], cretaY: 110 } },
  { c: 'B', q: { text: 'În ce secol a fost unirea lui Mihai Viteazul, din anul 1600? Alege numărul secolului.', rostit: 'În ce secol a fost unirea lui Mihai Viteazul, din anul o mie șase sute? Alege numărul secolului.', var: [16, 17, 15], corect: 16, bine: 'Bravo! O mie șase sute se termină în două zerouri, deci doar tăiem: șaisprezece. Este ultimul an al secolului al șaisprezecelea, care a ținut de la o mie cinci sute unu până la o mie șase sute.', rau: 'Anul se termină în două zerouri, așa că doar tăiem zerourile: șaisprezece. Secolul al șaisprezecelea s-a încheiat chiar cu anul o mie șase sute.' }, s: { creta: ['1600 → ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Zece secole fac un mileniu, adică o mie de ani. Noi trăim în secolul al douăzeci și unulea și în mileniul al treilea, care a început în anul două mii unu.', s: { creta: ['1 mileniu = 10 secole = 1 000 de ani', 'secolul al XXI-lea: anii 2001 – 2100', 'mileniul al III-lea: anii 2001 – 3000'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Acum completăm o axă a timpului. Pe ea s-a șters un an. Liniuțele stau la distanțe egale, deci anii cresc mereu cu același număr. Uită-te la primii doi: de la o mie opt sute cincizeci la o mie nouă sute.', s: { obiecte: [axaIst(true)], creta: [] } },
  { c: 'B', q: { text: 'Ce an trebuie scris în locul semnului întrebării?', var: [1950, 1925, 1990], corect: 1950, bine: 'Corect! Pasul axei este de cincizeci de ani: o mie nouă sute plus cincizeci fac o mie nouă sute cincizeci. Și verificăm: o mie nouă sute cincizeci plus cincizeci fac două mii.', rau: 'De la o mie opt sute cincizeci la o mie nouă sute sunt cincizeci de ani. Adunăm cincizeci la o mie nouă sute: o mie nouă sute cincizeci.' } },
  { c: 'B', poza: 'arata', t: 'Așezăm patru evenimente. În o mie opt sute cincizeci și nouă, Unirea Principatelor. În o mie opt sute șaptezeci și șapte, România își proclamă Independența. În o mie nouă sute optsprezece, Marea Unire, iar în două mii șapte, intrarea în Uniunea Europeană.', s: { obiecte: [axaIst(), ...evenimente([], true)] } },
  { c: 'B', q: { text: 'Care eveniment se află pe axă între Unirea Principatelor și Marea Unire?', var: ['Independența', 'Uniunea Europeană', 'unirea lui Mihai'], corect: 'Independența', bine: 'Bravo! O mie opt sute șaptezeci și șapte vine după o mie opt sute cincizeci și nouă și înainte de o mie nouă sute optsprezece. De aceea Independența stă între ele.', rau: 'Ordinea pe axă este: Unirea Principatelor, Independența, Marea Unire, Uniunea Europeană. Între primele două uniri stă Independența.' } },
  { c: 'C', poza: 'gandeste', t: 'Pot să fac și axa vieții mele? M-am născut în două mii șaisprezece, am început școala în două mii douăzeci și doi, iar acum sunt în clasa a patra.', s: { obiecte: [axaViata, ...viata()] } },
  { c: 'B', poza: 'bucuros', t: 'Sigur că da! Pe axa ta, pasul este de un an. De la naștere până la clasa a patra sunt zece spații, adică zece ani: un deceniu întreg. Axa timpului poate fi a unei țări, a unei școli sau a unui copil.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum lucrăm cu calendarul și cu axa timpului.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Calendarul și axa timpului', randuri: ['Anul bisect se împarte exact la 4 și are 366 de zile.', 'Durata: socotim lună cu lună, până la sfârșitul fiecărei luni.', 'Cu prima și ultima zi incluse, adunăm 1.', 'Secolul: tăiem ultimele două cifre ale anului și adunăm 1.', 'Pe axă: anii la distanțe egale, de la vechi la nou.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Socotește lună cu lună. Ține minte câte zile are fiecare lună.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte zile are anul 2032?', 'Câte zile are anul două mii treizeci și doi?', 366, [365, 364], 'Verifică dacă anul se împarte exact la patru.'),
    b('Pe calendar, 6 septembrie pică luni. În ce zi a săptămânii pică 20 septembrie?', 'Pe calendar, șase septembrie pică luni. În ce zi a săptămânii pică douăzeci septembrie?', 'luni', ['marți', 'duminică'], 'Douăzeci minus șase fac paisprezece zile, adică două săptămâni întregi.'),
    b('Câte zile trec de pe 9 noiembrie până pe 23 noiembrie?', 'Câte zile trec de pe nouă noiembrie până pe douăzeci și trei noiembrie?', 14, [13, 15], 'În aceeași lună, scădem.'),
    // mediu
    e('Câte zile trec de pe 18 octombrie până pe 7 noiembrie?', 'Câte zile trec de pe optsprezece octombrie până pe șapte noiembrie?', 20, [19, 21], 'Octombrie are treizeci și una de zile. Socotește întâi până la sfârșitul lui octombrie.'),
    e('Expoziția este deschisă de pe 12 până pe 20 mai, cu ambele zile incluse. Câte zile este deschisă?', 'Expoziția este deschisă de pe doisprezece până pe douăzeci mai, cu ambele zile incluse. Câte zile este deschisă?', 9, [8, 20], 'Când prima și ultima zi sunt incluse, adunăm unu la diferență.'),
    e('România și-a proclamat Independența în anul 1877. În ce secol? Alege numărul secolului.', 'România și-a proclamat Independența în anul o mie opt sute șaptezeci și șapte. În ce secol? Alege numărul secolului.', 19, [18, 20], 'Taie ultimele două cifre ale anului și adună unu.'),
    // de gândire
    e('Azi este 25 februarie 2028. În ce zi din martie vom fi peste 5 zile?', 'Azi este douăzeci și cinci februarie, două mii douăzeci și opt. În ce zi din martie vom fi peste cinci zile?', 1, [2, 3], 'Două mii douăzeci și opt este an bisect: februarie are douăzeci și nouă de zile.'),
    e('Ana s-a născut pe 20 noiembrie 2016. Câți ani are pe 15 noiembrie 2027?', 'Ana s-a născut pe douăzeci noiembrie, două mii șaisprezece. Câți ani are pe cincisprezece noiembrie, două mii douăzeci și șapte?', 10, [11, 9], 'Scade anii, apoi verifică dacă ziua ei de naștere a trecut deja în acel an.'),
  ];
}
