// Istorie, clasa a IV-a: Spațiul istoric și sursele istorice. Orice întâmplare are un timp și un loc; spațiul istoric
// (locul întâmplării) și harta: nordul sus, punctele cardinale, legenda; o schiță cu ținuturile istorice (Transilvania,
// Moldova, Țara Românească, Dobrogea) și Alba Iulia, locul Marii Uniri (1 decembrie 1918); harta istorică (Dacia,
// Sarmizegetusa). Sursele istorice: scrise (scrisoarea lui Neacșu din Câmpulung, 1521), nescrise (obiecte, clădiri),
// orale (povestiri), imagini; arheologul și șantierul arheologic; muzeele, arhivele și bibliotecile (Muzeul Național de
// Istorie a României: Columna lui Traian, tezaurul de la Pietroasele); purtarea în muzeu. Harta este o schiță simplificată.
// Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-surse-istorice', titlu: 'Spațiul istoric și sursele istorice', icon: '🗺️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-spatiul-surse-istorice'] };
export const CAPITOLE = ['Pornim', 'Spațiul istoric', 'Sursele istorice', 'Muzee și arhive', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 15, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const pol = (p, fill) => `<polygon points="${p}" fill="${fill}" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"/>`;
const stea = (x, y, nume, dx = 0) => `${txt(x, y + 6, '★', 22, '#dc2626')}${txt(x + dx, y + 24, nume, 13)}`;

// schița hărții: ținuturile istorice, Dunărea, Marea Neagră, nordul; orașele: [x, y, nume, deplasarea etichetei]
const harta = (orase = []) => ({
  k: 'harta', x: 215, y: 200, m: 400, h: 330,
  img: svg(`${pol('70,70 205,45 255,95 245,180 175,210 85,190 45,130', '#fde68a')}${pol('255,35 335,25 365,125 345,205 285,215 245,180 255,95', '#bbf7d0')}${pol('85,190 175,210 245,180 285,215 300,255 200,282 95,262', '#bfdbfe')}${pol('298,215 352,203 358,272 304,276', '#e9d5ff')}${pol('364,198 400,180 400,330 334,330 360,282', '#60a5fa')}<polyline points="95,266 200,288 302,262 304,220 348,210" fill="none" stroke="#2563eb" stroke-width="4"/>${txt(150, 115, 'Transilvania')}${txt(305, 150, 'Moldova')}${txt(160, 232, 'Țara Românească')}${txt(328, 244, 'Dobrogea', 10)}${txt(378, 300, 'Marea', 11, '#ffffff')}${txt(378, 314, 'Neagră', 11, '#ffffff')}${txt(160, 310, 'Dunărea', 12, '#bfdbfe')}${txt(22, 28, 'N', 18, '#ffffff')}<polygon points="22,34 14,58 30,58" fill="#ffffff"/>${orase.map(([x, y, n, dx]) => stea(x, y, n, dx)).join('')}`, 400, 330),
});
const ORASE = [[135, 150, 'Alba Iulia', 0], [320, 70, 'Iași', 0], [245, 240, 'București', 0]];
const LEGENDA = [et('lg0', 'LEGENDA', 520, 70, '#ffffff', 18), et('lg1', '★ oraș important', 520, 120, '#fffbea', 16), et('lg2', 'culorile: ținuturile', 520, 165, '#fffbea', 16), et('lg3', 'linia albastră: un râu', 520, 210, '#fffbea', 16)];
const ROZA = [et('r1', 'N: sus', 520, 260, '#bbf7d0', 16), et('r2', 'S: jos', 520, 295, '#bbf7d0', 16), et('r3', 'E: dreapta · V: stânga', 520, 330, '#bbf7d0', 16)];

const START = [ob('s1', '🔍', '', 150, 150, 100), ob('s2', '🗺️', 'unde?', 312, 150, 100), ob('s3', '📜', 'de unde știm?', 474, 150, 100)];
const DACIA = [ob('d1', '🏰', 'Sarmizegetusa', 200, 140, 100), ob('d2', '⛰️', 'Munții Orăștiei', 430, 140, 100), et('d3', 'hartă istorică: Dacia, pe vremea dacilor', 312, 300, '#fde68a', 19)];
const SCRISE = [ob('w1', '✉️', 'scrisori', 90, 140, 70), ob('w2', '📖', 'cronici', 240, 140, 70), ob('w3', '🪨', 'inscripții', 390, 140, 70), ob('w4', '📰', 'ziare', 540, 140, 70), et('w5', 'SURSE SCRISE', 312, 290, '#fde68a', 24)];
const NEACSU = [ob('n1', '📜', 'Câmpulung, 1521', 170, 140, 110), ob('n2', '🏰', 'judele Brașovului', 450, 140, 90), { k: 'n3', w: '➜', x: 310, y: 140, m: 40, c: '#86efac' }, et('n4', 'cel mai vechi document păstrat, scris în limba română', 312, 300, '#fde68a', 17)];
const NESCRISE = [ob('o1', '🏺', 'vase', 90, 130, 64), ob('o2', '🪙', 'monede', 200, 130, 64), ob('o3', '🪓', 'unelte', 310, 130, 64), ob('o4', '💍', 'podoabe', 420, 130, 64), ob('o5', '🏰', 'cetăți, clădiri', 535, 130, 64), et('o6', 'SURSE NESCRISE: obiecte și construcții', 312, 290, '#bbf7d0', 20)];
const ALTE = [ob('a1', '👵', 'povestea bunicii', 150, 130, 90), ob('a2', '🖼️', 'picturi, fotografii', 450, 130, 90), et('a3', 'SURSE ORALE', 150, 290, '#bfdbfe', 20), et('a4', 'SURSE ÎN IMAGINI', 450, 290, '#fecaca', 20)];
const ARHEOLOG = [ob('h1', '⛏️', 'sapă', 90, 140, 70), ob('h2', '🖌️', 'curăță', 240, 140, 70), ob('h3', '📏', 'măsoară', 390, 140, 70), ob('h4', '📓', 'notează', 540, 140, 70), et('h5', 'ARHEOLOGUL: pe șantierul arheologic', 312, 290, '#fde68a', 20)];
const PASTRARE = [ob('p1', '🏛️', 'muzeul: obiecte', 110, 140, 100), ob('p2', '🗄️', 'arhiva: documente', 312, 140, 100), ob('p3', '📚', 'biblioteca: cărți', 514, 140, 100)];
const MNIR = [ob('m1', '🏛️', 'Columna lui Traian (copie)', 170, 140, 100), ob('m2', '🐔', 'Cloșca cu puii de aur', 450, 140, 100), et('m3', 'Muzeul Național de Istorie a României, București', 312, 300, '#fffbea', 17)];
const REGULI = [ob('g1', '👀', 'privim', 90, 140, 70), ob('g2', '🏷️', 'citim', 240, 140, 70), ob('g3', '🤫', 'vorbim încet', 390, 140, 70), ob('g4', '🚫', 'nu atingem', 540, 140, 70)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi devenim detectivi ai trecutului. Aflăm unde s-au petrecut întâmplările din istorie și din ce indicii le cunoaștem.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Detectivii au indicii și lupe. Dar istoricii ce indicii au?' },
  { c: 'B', poza: 'arata', t: 'Istoricii au sursele istorice: tot ce a rămas de la oamenii din trecut și ne ajută să aflăm cum trăiau. Dar întâi, să ne amintim că orice întâmplare are un timp, adică un când, și un loc, adică un unde.', s: { obiecte: cu(START, 's2', { lumina: true }) } },

  // Spațiul istoric
  { cap: 1, c: 'B', poza: 'arata', t: 'Spațiul istoric este locul în care s-a petrecut o întâmplare din trecut: un sat, un oraș, o cetate, o țară. Ca să-l arătăm, folosim harta. Iată o schiță cu ținuturile istorice ale țării noastre.', s: { obiecte: [harta()] } },
  { c: 'B', poza: 'arata', t: 'Pe hartă, nordul este sus, sudul jos, estul la dreapta și vestul la stânga. Legenda hărții explică semnele: steluța arată un oraș important, culorile arată ținuturile, iar linia albastră, un râu.', s: { obiecte: [harta(ORASE), ...LEGENDA, ...ROZA] } },
  { c: 'B', poza: 'arata', t: 'Primul exemplu: hai să citim harta. Alba Iulia se află în Transilvania. Acolo, la întâi decembrie o mie nouă sute optsprezece, s-a hotărât Marea Unire. De aceea, întâi decembrie este Ziua Națională a României.', s: { obiecte: [harta([ORASE[0]]), et('ai', '1 decembrie 1918: Marea Unire, la Alba Iulia', 470, 80, '#fde68a', 15)] } },
  { c: 'B', q: { text: 'Pe hartă, unde se află nordul?', var: ['sus', 'jos', 'la dreapta'], corect: 'sus', bine: 'Corect! Nordul este sus, sudul jos, estul la dreapta și vestul la stânga.', rau: 'Pe hartă, nordul este mereu sus. Sudul este jos, estul la dreapta, vestul la stânga.' }, s: { obiecte: [harta(ORASE), ...ROZA] } },
  { c: 'B', poza: 'arata', t: 'Unele hărți arată cum era un loc demult. Ele se numesc hărți istorice. O hartă istorică a Daciei ne arată, de exemplu, cetatea Sarmizegetusa, capitala dacilor, în Munții Orăștiei.', s: { obiecte: DACIA } },
  { c: 'B', q: { text: 'Locul în care s-a petrecut o întâmplare din trecut se numește:', var: ['spațiu istoric', 'timp istoric', 'muzeu'], corect: 'spațiu istoric', bine: 'Bravo! Spațiul istoric răspunde la întrebarea unde, iar timpul istoric, la întrebarea când.', rau: 'Locul unei întâmplări din trecut este spațiul istoric. Timpul istoric ne spune când s-a petrecut.' } },

  // Sursele istorice
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, indiciile. Sursele istorice sunt de mai multe feluri. Sursele scrise sunt documentele: scrisori, cronici, cărți vechi, inscripții săpate în piatră, ziare.', s: { obiecte: SCRISE } },
  { c: 'B', poza: 'arata', t: 'Al doilea exemplu: o sursă scrisă celebră este scrisoarea lui Neacșu din Câmpulung, din anul o mie cinci sute douăzeci și unu. Este cel mai vechi document scris în limba română care s-a păstrat. Neacșu îi dădea de veste judelui Brașovului că se apropie o armată turcească.', s: { obiecte: NEACSU } },
  { c: 'B', poza: 'arata', t: 'Sursele nescrise sunt obiectele rămase din trecut: vase, monede, unelte, podoabe, arme, dar și clădirile, cetățile și monumentele. Ele ne arată cum munceau, cum se îmbrăcau și cum locuiau oamenii.', s: { obiecte: NESCRISE } },
  { c: 'B', poza: 'arata', t: 'Mai sunt sursele orale, adică amintirile și povestirile spuse din gură în gură, de la bunici la nepoți. Și sursele în imagini: picturi, fotografii, filme vechi.', s: { obiecte: ALTE } },
  { c: 'B', q: { text: 'Un vas de lut foarte vechi, găsit în pământ, este o sursă:', var: ['nescrisă', 'scrisă', 'orală'], corect: 'nescrisă', bine: 'Corect! Vasul este un obiect, deci o sursă nescrisă. Ne arată cum găteau și cum păstrau hrana oamenii de demult.', rau: 'Pe vas nu este nimic scris și nu e o povestire. Este un obiect, deci o sursă nescrisă.' }, s: { obiecte: cu(NESCRISE, 'o1', { lumina: true }) } },
  { c: 'B', q: { text: 'Povestea bunicului despre școala lui este o sursă:', var: ['orală', 'scrisă', 'nescrisă'], corect: 'orală', bine: 'Bravo! Bunicul ne-o spune cu glas tare, deci este o sursă orală.', rau: 'Bunicul povestește cu glas tare, nu scrie. O astfel de amintire este o sursă orală.' }, s: { obiecte: cu(ALTE, ['a1', 'a3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cine scoate la iveală obiectele îngropate de demult? Arheologul! El sapă cu grijă, curăță obiectele cu pensula și notează exact locul fiecăruia. Locul unde sapă se numește șantier arheologic.', s: { obiecte: ARHEOLOG } },

  // Muzee și arhive
  { cap: 3, c: 'B', poza: 'arata', t: 'Sursele istorice sunt păstrate cu grijă. Obiectele ajung în muzee, unde le putem vedea. Documentele se păstrează în arhive, iar cărțile vechi, în biblioteci.', s: { obiecte: PASTRARE } },
  { c: 'B', poza: 'arata', t: 'La Muzeul Național de Istorie a României, din București, se păstrează tezaurul de la Pietroasele, numit Cloșca cu puii de aur. Tot acolo sunt copii ale scenelor de pe Columna lui Traian, care arată războaiele dintre daci și romani.', s: { obiecte: MNIR } },
  { c: 'B', q: { text: 'Ce arată scenele de pe Columna lui Traian?', var: ['războaiele dacilor cu romanii', 'Marea Unire', 'viața de azi'], corect: 'războaiele dacilor cu romanii', bine: 'Corect! Columna a fost ridicată la Roma, după cucerirea Daciei, și povestește în imagini războaiele lui Traian cu dacii.', rau: 'Columna lui Traian a fost ridicată la Roma, după cucerirea Daciei. Scenele ei arată războaiele dintre daci și romani.' }, s: { obiecte: cu(MNIR, 'm1', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și la muzeu pot să ating obiectele, ca să le simt?' },
  { c: 'B', poza: 'arata', t: 'Nu, obiectele vechi sunt fragile și unice: dacă se strică, nu mai pot fi înlocuite. În muzeu privim atent, citim eticheta fiecărui obiect, vorbim încet și ascultăm ghidul.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'Unde se păstrează, mai ales, documentele vechi?', var: ['în arhive', 'pe șantierul arheologic', 'la stadion'], corect: 'în arhive', bine: 'Bravo! Arhivele păstrează documentele, iar muzeele, mai ales obiectele.', rau: 'Documentele vechi se păstrează în arhive. Pe șantierul arheologic doar se scot obiectele din pământ.' }, s: { obiecte: cu(PASTRARE, 'p2', { lumina: true }) } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum află istoricul unde și cum s-au petrecut întâmplările.', s: { obiecte: [], card: { titlu: '⭐ Spațiul și sursele istorice', randuri: ['Spațiul istoric: locul unde s-a petrecut întâmplarea.', 'Harta: nordul sus; legenda explică semnele.', 'Surse scrise: documente, cronici, inscripții.', 'Surse nescrise: obiecte, clădiri. Surse orale: povestiri.', 'Muzeele păstrează obiecte, iar arhivele, documente.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Sursele istorice sunt urmele trecutului: scrise, nescrise, orale și în imagini.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este o sursă istorică?', null, 'o mărturie despre trecut', ['o poveste inventată azi', 'un râu din apropiere'], 'Sursa istorică este tot ce a rămas din trecut și ne ajută să-l cunoaștem.'),
    e('O scrisoare veche este o sursă:', null, 'scrisă', ['nescrisă', 'orală'], 'Tot ce a fost scris de mână, tipărit sau săpat în piatră este sursă scrisă.'),
    e('Cine scoate din pământ obiectele de demult?', null, 'arheologul', ['astronomul', 'medicul'], 'Arheologul sapă cu grijă pe șantierul arheologic și notează locul fiecărui obiect.'),
    e('Pe hartă, estul este:', null, 'la dreapta', ['la stânga', 'sus'], 'Nordul sus, sudul jos, estul la dreapta, vestul la stânga.'),
    e('Unde s-a hotărât Marea Unire, în 1918?', 'Unde s-a hotărât Marea Unire, în anul o mie nouă sute optsprezece?', 'la Alba Iulia', ['la Iași', 'la Câmpulung'], 'La întâi decembrie o mie nouă sute optsprezece, la Alba Iulia. De aceea este Ziua Națională.'),
    e('Cel mai vechi document păstrat, scris în limba română:', null, 'scrisoarea lui Neacșu', ['Columna lui Traian', 'o monedă dacică'], 'Scrisoarea lui Neacșu din Câmpulung este din anul o mie cinci sute douăzeci și unu.'),
  ];
}
