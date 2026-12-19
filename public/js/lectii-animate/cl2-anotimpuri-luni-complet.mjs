// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Anotimpurile și lunile lor, pe larg: 12 luni : 4 anotimpuri = 3 luni,
// roata anului (lunile în ordine, ca cifrele pe ceas), lunile fiecărui anotimp și ziua în care începe, prima lună, luna de mijloc și ultima lună,
// trecerea de la un anotimp la altul, capcanele (iarna trece dintr-un an în altul, anotimpul se schimbă în prima zi a lunii, vremea nu ține
// mereu de calendar), aplicații: câte zile are fiecare anotimp, totalul de 365 de zile, câte luni trec între două date. Profesor: Cifo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-anotimpuri-luni-complet', baza: 'cl2-anotimpuri-luni', titlu: 'Roata anului, pe larg: anotimpuri, luni și zile', icon: '🌍', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-anotimpuri-luni'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// roata anului (SVG): luna n stă unde stă cifra n pe ceas (decembrie sus, martie în dreapta, iunie jos, septembrie în stânga);
// culorile anotimpurilor; lum = lunile scoase în evidență (celelalte devin palide)
const LUNI = ['dec', 'ian', 'feb', 'mar', 'apr', 'mai', 'iun', 'iul', 'aug', 'sep', 'oct', 'noi'];
const CULOARE = ['#93c5fd', '#93c5fd', '#93c5fd', '#86efac', '#86efac', '#86efac', '#fde047', '#fde047', '#fde047', '#fdba74', '#fdba74', '#fdba74'];
const roata = (lum = []) => {
  const R = Math.PI / 180, P = (r, u) => [(150 + r * Math.sin(u * R)).toFixed(1), (150 - r * Math.cos(u * R)).toFixed(1)];
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">';
  LUNI.forEach((nume, n) => {
    const [x1, y1] = P(140, n * 30 - 15), [x2, y2] = P(140, n * 30 + 15), [tx, ty] = P(102, n * 30), pal = lum.length && !lum.includes(n || 12);
    s += `<path d="M150 150 L${x1} ${y1} A140 140 0 0 1 ${x2} ${y2} Z" fill="${CULOARE[n]}" opacity="${pal ? 0.25 : 1}" stroke="#fff" stroke-width="3"/>`;
    s += `<text x="${tx}" y="${(+ty + 6).toFixed(1)}" font-size="18" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b" opacity="${pal ? 0.35 : 1}">${nume}</text>`;
  });
  s += '<circle cx="150" cy="150" r="40" fill="#fff" stroke="#334155" stroke-width="3"/><text x="150" y="146" font-size="16" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">un an</text><text x="150" y="166" font-size="14" font-family="Arial" text-anchor="middle" fill="#475569">12 luni</text>';
  return `data:image/svg+xml,${encodeURIComponent(s + '</svg>')}`;
};
// roata pe tablă, în mijloc, cu semnul fiecărui anotimp lângă lunile lui
const SEMNE = [['ia', '⛄', 'iarna', 1], ['pr', '🌸', 'primăvara', 4], ['va', '☀️', 'vara', 7], ['to', '🍂', 'toamna', 10]];
const ROATA = (lum = []) => [
  { k: 'roata', img: roata(lum), x: 312, y: 200, m: 300, h: 300 },
  ...SEMNE.map(([k, e, l, n]) => ({ k, e, l, m: 46, x: Math.round(312 + 200 * Math.sin(n * 30 * Math.PI / 180)), y: Math.round(200 - 168 * Math.cos(n * 30 * Math.PI / 180)) })),
];
// roata în stânga, cu cartonașe în dreapta
const ROATA_STANGA = (lum, cartonase) => [
  { k: 'roata', img: roata(lum), x: 180, y: 200, m: 300, h: 300 },
  ...cartonase.map((w, i) => ({ k: `cr${i}`, w, box: true, bg: '#fef9c3', m: 26, x: 482, y: 110 + i * 90 })),
];
const PATRU = rand([['pr', '🌸', 'primăvara'], ['va', '☀️', 'vara'], ['to', '🍂', 'toamna'], ['ia', '⛄', 'iarna']], 130, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învârtim pe larg roata anului: cele patru anotimpuri, cele douăsprezece luni și cum se leagă între ele.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că anul are patru anotimpuri. Dar cum își împart ele lunile?', s: { obiecte: PATRU, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Le împart în mod egal. Douăsprezece luni la patru anotimpuri: douăsprezece împărțit la patru egal trei. Fiecare anotimp are câte trei luni.', s: { creta: ['12 : 4 = 3 luni'], cretaY: 270 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată roata anului. Lunile merg în ordine, ca cifrele pe ceas: ianuarie, februarie, martie și tot așa, până la decembrie. După decembrie, roata o ia de la capăt.', s: { obiecte: ROATA(), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Primăvara are lunile martie, aprilie și mai. Începe pe întâi martie, ziua mărțișorului. Înfloresc pomii și se întorc păsările călătoare.', s: { obiecte: ROATA([3, 4, 5]) } },
  { c: 'B', poza: 'arata', t: 'Vara are lunile iunie, iulie și august. Începe pe întâi iunie, de Ziua Copilului. E cald, iar zilele sunt cele mai lungi.', s: { obiecte: ROATA([6, 7, 8]) } },
  { c: 'B', poza: 'arata', t: 'Toamna are lunile septembrie, octombrie și noiembrie. Începe pe întâi septembrie, iar curând începe și școala. Cad frunzele și se culeg fructele.', s: { obiecte: ROATA([9, 10, 11]) } },
  { c: 'B', poza: 'arata', t: 'Iarna are lunile decembrie, ianuarie și februarie. Începe pe întâi decembrie, de Ziua Națională a României. E frig, ninge, iar nopțile sunt cele mai lungi.', s: { obiecte: ROATA([12, 1, 2]) } },
  { c: 'B', q: { text: 'În ce anotimp este luna mai?', var: ['primăvara', 'vara', 'toamna'], corect: 'primăvara', bine: 'Bravo! Mai este ultima lună a primăverii, după martie și aprilie.', rau: 'Primăvara are martie, aprilie și mai. Mai este ultima ei lună, iar vara începe abia pe întâi iunie.' }, s: { obiecte: ROATA() } },
  { c: 'B', poza: 'arata', t: 'Fiecare anotimp are o primă lună, o lună de mijloc și o ultimă lună. Vara începe cu iunie, are la mijloc iulie și se termină cu august.', s: { obiecte: ROATA_STANGA([6, 7, 8], ['prima: iunie', 'mijlocul: iulie', 'ultima: august']) } },
  { c: 'B', q: { text: 'Care este ultima lună a toamnei?', var: ['noiembrie', 'septembrie', 'decembrie'], corect: 'noiembrie', bine: 'Corect! Toamna are septembrie, octombrie și noiembrie. Noiembrie e ultima, apoi vine iarna.', rau: 'Toamna începe cu septembrie, continuă cu octombrie și se termină cu noiembrie. Decembrie este deja iarnă.' }, s: { obiecte: ROATA() } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Eu spun o lună, tu găsești anotimpul ei și luna care vine după ea. Prima: februarie.', s: { obiecte: ROATA([2]) } },
  { c: 'C', poza: 'gandeste', t: 'Februarie e ultima lună a iernii. După ea vine martie, deci începe primăvara!', s: { obiecte: ROATA([2, 3]) } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Când trecem de la ultima lună a unui anotimp la prima lună a celui următor, se schimbă anotimpul. Încă una: ce lună vine înainte de iunie?', s: { obiecte: ROATA([6]) } },
  { c: 'B', q: { text: 'Ce lună vine înainte de iunie?', var: ['mai', 'iulie', 'aprilie'], corect: 'mai', bine: 'Corect! Mai vine chiar înainte de iunie. Mai e încă primăvară, iar iunie e deja vară.', rau: 'În ordine: aprilie, mai, iunie, iulie. Chiar înainte de iunie vine mai.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: iarna trece dintr-un an în altul. Decembrie este la sfârșitul anului, iar ianuarie și februarie sunt la începutul anului următor. Toate trei sunt iarnă.', s: { obiecte: ROATA([12, 1, 2]) } },
  { c: 'B', q: { text: 'Ianuarie este prima lună a anului. În ce anotimp este?', var: ['iarna', 'primăvara', 'toamna'], corect: 'iarna', bine: 'Corect! Ianuarie e prima lună a anului, dar este luna din mijlocul iernii.', rau: 'Anul începe cu ianuarie, dar anotimpul nu se schimbă atunci. Iarna a început pe întâi decembrie și ține până la sfârșitul lui februarie.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: anotimpul se schimbă în prima zi a lunii. Pe treizeci și unu august este încă vară. A doua zi, pe întâi septembrie, începe toamna.', s: { obiecte: [{ k: 'va', e: '☀️', l: '31 august: vara', m: 90, x: 170, y: 150 }, { k: 'sag', w: '→', m: 44, x: 312, y: 150 }, { k: 'to', e: '🍂', l: '1 septembrie: toamna', m: 90, x: 454, y: 150 }], creta: [] } },
  { c: 'B', q: { text: 'Ce anotimp este pe 30 noiembrie?', rostit: 'Ce anotimp este pe treizeci noiembrie?', var: ['toamna', 'iarna', 'vara'], corect: 'toamna', bine: 'Bravo! Noiembrie e ultima lună a toamnei, până în ultima ei zi. Iarna începe a doua zi, pe întâi decembrie.', rau: 'Noiembrie face parte din toamnă, până în ultima zi. Iarna începe abia pe întâi decembrie.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: vremea nu ascultă mereu de calendar. Poate ninge și în martie, iar în octombrie pot fi zile calde. Anotimpul îl aflăm din calendar, după lună.', s: { obiecte: [{ k: 'va', e: '🌨️', l: 'ninge în martie', m: 90, x: 190, y: 150 }, { k: 'to', e: '🌞', l: 'cald în octombrie', m: 90, x: 434, y: 150 }], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum socotim. Lunile nu au toate același număr de zile, deci nici anotimpurile. Primăvara are martie, cu treizeci și una de zile, aprilie, cu treizeci, și mai, cu treizeci și una.', s: { obiecte: [{ k: 'pr', e: '🌸', x: 312, y: 100, m: 100 }], creta: ['primăvara: 31 + 30 + 31 = ?'], cretaY: 220 } },
  { c: 'B', q: { text: 'Câte zile are primăvara?', rostit: 'Treizeci și unu plus treizeci plus treizeci și unu. Câte zile are primăvara?', var: [92, 91, 90], corect: 92, bine: 'Bravo! Treizeci și unu plus treizeci fac șaizeci și unu, plus treizeci și unu fac nouăzeci și doi.', rau: 'Adunăm pe rând: treizeci și unu plus treizeci fac șaizeci și unu. Șaizeci și unu plus treizeci și unu fac nouăzeci și doi.' } },
  { c: 'B', poza: 'arata', t: 'La fel aflăm și celelalte. Vara are nouăzeci și două de zile, toamna nouăzeci și una, iar iarna, de obicei, nouăzeci. Iarna e cel mai scurt anotimp, din cauza lui februarie.', s: { obiecte: [], creta: ['primăvara: 31 + 30 + 31 = 92', 'vara: 30 + 31 + 31 = 92', 'toamna: 30 + 31 + 30 = 91', 'iarna: 31 + 31 + 28 = 90'], cretaY: 70 } },
  { c: 'B', q: { text: 'Câte zile are tot anul? 92 + 92 + 91 + 90 = ?', rostit: 'Adunăm zilele celor patru anotimpuri: nouăzeci și două, plus nouăzeci și două, plus nouăzeci și una, plus nouăzeci. Câte zile are anul?', var: [365, 366, 360], corect: 365, bine: 'Exact! Trei sute șaizeci și cinci de zile, cât are un an obișnuit. Roata anului se închide.', rau: 'Nouăzeci și doi plus nouăzeci și doi fac o sută optzeci și patru. Plus nouăzeci și unu fac două sute șaptezeci și cinci. Plus nouăzeci fac trei sute șaizeci și cinci.' } },
  { c: 'B', q: { text: 'De pe 1 decembrie până pe 1 martie, câte luni trec?', rostit: 'De pe întâi decembrie până pe întâi martie, câte luni trec?', var: [3, 4, 2], corect: 3, bine: 'Corect! Trec decembrie, ianuarie și februarie: trei luni, adică toată iarna.', rau: 'Numărăm lunile: decembrie, ianuarie, februarie. Sunt trei luni, toată iarna.' }, s: { obiecte: ROATA(), creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu unde stă fiecare lună pe roata anului și câte zile are fiecare anotimp!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte roata anului.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Roata anului', randuri: ['Primăvara: martie, aprilie, mai.', 'Vara: iunie, iulie, august.', 'Toamna: septembrie, octombrie, noiembrie.', 'Iarna: decembrie, ianuarie, februarie.', 'Iarna, cu 90 de zile, e cel mai scurt anotimp.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Primăvara: martie, aprilie, mai. Vara: iunie, iulie, august. Toamna: septembrie, octombrie, noiembrie. Iarna: decembrie, ianuarie, februarie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('În ce anotimp este luna iulie?', null, 'vara', ['primăvara', 'iarna']),
    b('Câte luni are un anotimp?', null, 3, [4, 12], 'Douăsprezece luni împărțite la patru anotimpuri.'),
    b('Ce lună vine după februarie?', null, 'martie', ['ianuarie', 'aprilie'], 'Mergi pe roata anului, în ordine.'),
    // mediu
    e('Care este prima lună a iernii?', null, 'decembrie', ['ianuarie', 'noiembrie']),
    e('În ce anotimp este luna octombrie?', null, 'toamna', ['vara', 'iarna']),
    e('Care lună este la mijlocul primăverii?', null, 'aprilie', ['martie', 'mai']),
    // de gândire
    e('Într-un an cu 29 februarie, câte zile are iarna?', 'Într-un an în care februarie are douăzeci și nouă de zile, câte zile are iarna?', 91, [90, 92], 'Adună zilele lui decembrie, ianuarie și februarie.'),
    e('Câte luni trec de pe 1 iunie până pe 1 decembrie?', 'Câte luni trec de pe întâi iunie până pe întâi decembrie?', 6, [5, 3], 'Numără lunile pe roata anului: două anotimpuri au câte trei luni.'),
  ];
}
