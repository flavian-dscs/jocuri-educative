// Matematică, clasa a III-a (varianta Completă): Unitățile de timp pentru perioade lungi – ziua (24 de ore), săptămâna,
// luna (câte zile are fiecare, trucul cu pumnii), anul obișnuit și anul bisect, scrierea datei cu cifre (ziua, luna,
// anul), deceniul, secolul (numerotat cu cifre romane) și mileniul; calcule de durate (date după câteva săptămâni,
// vârste, luni în ani), capcanele (numărarea zilelor, lunile de 30 de zile, ordinea din dată), linia timpului cu
// decenii (ordonăm întâmplări, aflăm câți ani au trecut). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-timpul-complet', baza: 'cl3-timpul', titlu: 'Linia timpului: zile, săptămâni, ani', icon: '📅', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-zi-saptamana-an'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 26) => ({ k, w, box: true, bg, m, x, y });

// lunile anului, cu numărul de zile (februarie: 28 sau 29)
const LUNI = [['ianuarie', 31], ['februarie', 28], ['martie', 31], ['aprilie', 30], ['mai', 31], ['iunie', 30], ['iulie', 31], ['august', 31], ['septembrie', 30], ['octombrie', 31], ['noiembrie', 30], ['decembrie', 31]];
const lunile = (lum = []) => LUNI.map(([n, z], i) => ({
  k: `l${i}`, w: n, l: z === 28 ? '28 sau 29' : `${z} de zile`, box: true, bg: z === 31 ? '#fde68a' : z === 30 ? '#bfdbfe' : '#fecaca',
  m: 20, x: 92 + (i % 4) * 146, y: 62 + Math.floor(i / 4) * 112, lumina: lum.includes(n),
}));

// linia timpului școlii: anii 1976–2026, din zece în zece (fiecare spațiu = un deceniu)
const AN0 = 1976, X0 = 72, PAS = 96;
const xAn = (an) => X0 + ((an - AN0) / 10) * PAS;
const LINIA = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 624 80"><line x1="30" y1="30" x2="600" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="600,20 618,30 600,40" fill="#fff8dc"/>${Array.from({ length: 6 }, (_, i) => `<line x1="${X0 + i * PAS}" y1="18" x2="${X0 + i * PAS}" y2="42" stroke="#fff8dc" stroke-width="3"/><text x="${X0 + i * PAS}" y="66" font-size="16" font-family="Arial" font-weight="700" fill="#fde68a" text-anchor="middle">${AN0 + i * 10}</text>`).join('')}</svg>`)}`;
const linia = { k: 'linia', img: LINIA, x: 312, y: 290, m: 624, h: 80 };
const EV = [['deschidere', '🏫', 1976, 'se deschide'], ['sala', '⚽', 1996, 'sala de sport'], ['biblioteca', '📚', 2016, 'biblioteca'], ['azi', '🎂', 2026, 'azi']];
const evenimente = (lista = EV.map((x) => x[0]), lum = []) => EV.filter(([k]) => lista.includes(k)).flatMap(([k, e, an, l]) => [{ k, e, m: 54, x: xAn(an), y: 190, l, lumina: lum.includes(k) }, { k: `${k}-s`, w: '│', m: 28, c: '#fde68a', x: xAn(an), y: 255 }]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi măsurăm timpul lung: zile, săptămâni, luni, ani și chiar secole. Învățăm să socotim durate și să ordonăm întâmplări pe linia timpului.' },
  { c: 'C', poza: 'gandeste', t: 'Orele și minutele le citesc pe ceas. Dar cum măsor o vacanță întreagă?', s: { obiecte: [{ k: 'ceas', e: '⏰', m: 90, x: 200, y: 160 }, { k: 'cal', e: '📅', m: 90, x: 424, y: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Pentru perioade lungi, ceasul nu ne mai ajută. Folosim calendarul. Pe calendar, cea mai mică unitate este ziua, iar o zi are douăzeci și patru de ore.', s: { obiecte: [{ k: 'cal', e: '📅', m: 110, x: 312, y: 130 }], creta: ['1 zi = 24 de ore'], cretaY: 270 } },
  { c: 'B', q: { text: 'Azi este marți. Ce zi va fi poimâine?', var: ['joi', 'miercuri', 'vineri'], corect: 'joi', bine: 'Corect! Mâine este miercuri, iar poimâine, adică peste două zile, este joi.', rau: 'Mâine vine ziua de după marți, adică miercuri. Poimâine vine după mâine: joi.' }, s: { obiecte: [], creta: ['luni · marți · miercuri · joi · vineri · sâmbătă · duminică'], cretaY: 180 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O săptămână are șapte zile, de luni până duminică. O lună are patru săptămâni și încă câteva zile. Un an are douăsprezece luni.', s: { obiecte: [], creta: ['1 săptămână = 7 zile', '1 lună = 4 săptămâni și câteva zile', '1 an = 12 luni'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Lunile nu au toate același număr de zile. Unele au treizeci și una de zile, altele treizeci. Februarie este cea mai scurtă: are douăzeci și opt de zile, iar uneori douăzeci și nouă.', s: { obiecte: lunile(), creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Un truc: strânge pumnii și numără lunile pe oscioare și pe adânciturile dintre ele. Lunile care cad pe oscioare au treizeci și una de zile. Cele din adâncituri au mai puține.', s: { obiecte: [{ k: 'p1', e: '✊', m: 100, x: 220, y: 140 }, { k: 'p2', e: '✊', m: 100, x: 404, y: 140 }], creta: ['oscior: 31 de zile', 'adâncitură: 30 de zile sau mai puțin'], cretaY: 270 } },
  { c: 'B', q: { text: 'Câte zile are luna aprilie?', var: [30, 31, 28], corect: 30, bine: 'Bravo! Aprilie cade într-o adâncitură, după martie: are treizeci de zile.', rau: 'Ianuarie, oscior. Februarie, adâncitură. Martie, oscior. Aprilie, adâncitură: are treizeci de zile.' }, s: { obiecte: lunile(['aprilie']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un an obișnuit are trei sute șaizeci și cinci de zile. O dată la patru ani vine anul bisect, cu trei sute șaizeci și șase de zile: februarie primește o zi în plus. Anul două mii douăzeci și opt va fi bisect.', s: { obiecte: [et('a1', 'an obișnuit: 365 de zile', 312, 120, '#bfdbfe', 28), et('a2', 'an bisect: 366 de zile', 312, 200, '#fecaca', 28), et('a3', '29 februarie: doar în anul bisect', 312, 290, '#fde68a', 22)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Data se scrie în ordinea: ziua, luna, anul. Cu cifre, punem puncte între ele, iar luna se scrie cu numărul ei. Iunie este luna a șasea. Când ziua sau luna are o singură cifră, punem un zero în față.', s: { obiecte: [et('d1', '1 iunie 2027', 312, 120, '#bfdbfe', 34), et('d2', '01.06.2027', 312, 220, '#fde68a', 46), { k: 'd3', w: 'ziua . luna . anul', m: 22, c: '#fde68a', x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'Ce dată este 08.11.2026?', rostit: 'Ce dată este scrisă pe tablă cu cifre?', var: ['8 noiembrie', '11 august', '8 octombrie'], corect: '8 noiembrie', bine: 'Corect! Întâi ziua, opt, apoi luna, unsprezece. A unsprezecea lună a anului este noiembrie.', rau: 'Primul număr e ziua, opt. Al doilea e luna, unsprezece. Numărăm lunile: a unsprezecea este noiembrie.' }, s: { obiecte: [et('d2', '08.11.2026', 312, 170, '#fde68a', 50)] } },
  { c: 'B', poza: 'arata', t: 'Pentru perioade foarte lungi avem unități mari. Zece ani fac un deceniu. O sută de ani fac un secol. O mie de ani fac un mileniu.', s: { obiecte: [], creta: ['1 deceniu = 10 ani', '1 secol = 100 de ani', '1 mileniu = 1000 de ani'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Secolele se numerotează cu cifre romane. Noi trăim în secolul douăzeci și unu, scris cu cifre romane. El a început în anul două mii unu și se va încheia în anul două mii o sută.', s: { obiecte: [et('sec', 'secolul XXI', 312, 130, '#fde68a', 44)], creta: ['XXI = 10 + 10 + 1 = 21', 'anii 2001 – 2100'], cretaY: 240 } },
  { c: 'B', q: { text: 'Câte decenii are un secol?', var: [10, 100, 12], corect: 10, bine: 'Bravo! Un secol are o sută de ani, adică zece decenii de câte zece ani.', rau: 'Un secol are o sută de ani. Câte grupe de zece ani încap în o sută? Zece. Deci zece decenii.' }, s: { obiecte: [], creta: ['1 secol = 100 de ani', '1 deceniu = 10 ani'], cretaY: 140 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum socotim durate. Tabăra Mirelei începe pe trei iulie și ține două săptămâni. Câte zile ține tabăra?', s: { obiecte: [{ k: 'cort', e: '⛺', m: 100, x: 312, y: 110 }], creta: ['începe: 3 iulie', 'durează: 2 săptămâni'], cretaY: 250 } },
  { c: 'C', poza: 'gandeste', t: 'Două săptămâni înseamnă de două ori câte șapte zile. Paisprezece zile!', s: { creta: ['2 × 7 = 14 zile'], cretaY: 250 } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Acum aflăm data întoarcerii. Adunăm la zi: trei plus paisprezece fac șaptesprezece. Mirela se întoarce pe șaptesprezece iulie.', s: { creta: ['2 × 7 = 14 zile', '3 iulie + 14 zile = 17 iulie'], cretaY: 240 } },
  { c: 'B', q: { text: 'Ana pleacă la bunici pe 10 august și stă 3 săptămâni. Când se întoarce?', rostit: 'Ana pleacă la bunici pe zece august și stă acolo trei săptămâni. În ce zi se întoarce?', var: ['31 august', '13 august', '1 septembrie'], corect: '31 august', bine: 'Perfect! Trei ori șapte fac douăzeci și una de zile. Zece plus douăzeci și unu fac treizeci și unu. August are treizeci și una de zile, deci e chiar ultima zi a lunii.', rau: 'Trei săptămâni înseamnă trei ori șapte, adică douăzeci și una de zile. Zece plus douăzeci și unu fac treizeci și unu: treizeci și unu august.' }, s: { obiecte: [{ k: 'cort', e: '🏡', m: 100, x: 312, y: 110 }], creta: ['10 august + 3 săptămâni = ?'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Socotim și cu ani. Bunicul s-a născut în o mie nouă sute cincizeci și șase. Câți ani împlinește în două mii douăzeci și șase? Scădem anul nașterii din anul de acum.', s: { obiecte: [{ k: 'cort', e: '👴', m: 100, x: 312, y: 110 }], creta: ['2026 − 1956 = ?'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Două mii douăzeci și șase minus o mie nouă sute cincizeci și șase fac șaptezeci. Bunicul împlinește șaptezeci de ani, adică șapte decenii!', s: { creta: ['2026 − 1956 = 70 de ani', '70 de ani = 7 decenii'], cretaY: 240 } },
  { c: 'B', q: { text: 'Câte luni au 3 ani?', rostit: 'Câte luni au trei ani?', var: [36, 15, 30], corect: 36, bine: 'Corect! Fiecare an are douăsprezece luni. Trei ori douăsprezece fac treizeci și șase de luni.', rau: 'Un an are douăsprezece luni. Pentru trei ani: douăsprezece plus douăsprezece plus douăsprezece, adică treizeci și șase.' }, s: { obiecte: [], creta: ['1 an = 12 luni', '3 ani = ? luni'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: numărarea zilelor. De luni până miercuri, câte zile trec? Mulți numără luni, marți, miercuri și spun trei. Dar trec doar două zile: din luni în marți și din marți în miercuri.', s: { obiecte: [et('z1', 'luni', 130, 150, '#bfdbfe'), et('z2', 'marți', 312, 150, '#bfdbfe'), et('z3', 'miercuri', 494, 150, '#bfdbfe'), et('s1', '+1 zi', 221, 230, '#bbf7d0', 20), et('s2', '+1 zi', 403, 230, '#bbf7d0', 20)], creta: [] } },
  { c: 'B', q: { text: 'Azi e 5 mai. Concursul e pe 12 mai. Peste câte zile e concursul?', rostit: 'Azi este cinci mai. Concursul este pe doisprezece mai. Peste câte zile este concursul?', var: [7, 8, 17], corect: 7, bine: 'Bravo! Doisprezece minus cinci fac șapte zile, adică exact o săptămână.', rau: 'Scădem: doisprezece minus cinci fac șapte. Ziua de azi nu se mai numără, ea a început deja.' }, s: { obiecte: [], creta: ['12 − 5 = ?'], cretaY: 160 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu toate lunile au treizeci și una de zile. Dacă azi este treizeci aprilie, mâine nu este treizeci și unu aprilie, ci întâi mai! Aprilie are doar treizeci de zile.', s: { obiecte: [et('z1', '30 aprilie', 200, 150, '#bfdbfe', 30), et('z2', '1 mai', 424, 150, '#bbf7d0', 30), { k: 'tai', w: '31 aprilie', m: 28, tai: true, c: '#fca5a5', x: 312, y: 260 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ordinea din dată. La noi, ziua stă mereu prima, iar luna a doua. Data zece, punct, zero cinci înseamnă zece mai, nu cinci octombrie!', s: { obiecte: [et('d2', '10.05.2027', 312, 130, '#fde68a', 46), et('z1', '10 mai', 200, 240, '#bbf7d0', 28), { k: 'tai', w: '5 octombrie', m: 28, tai: true, c: '#fca5a5', x: 440, y: 240 }], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem linia timpului pentru o școală. Pe ea, întâmplările vechi stau în stânga, cele noi în dreapta. Fiecare spațiu dintre două liniuțe înseamnă un deceniu, adică zece ani.', s: { obiecte: [linia], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Școala s-a deschis în o mie nouă sute șaptezeci și șase. Sala de sport s-a construit în o mie nouă sute nouăzeci și șase, iar biblioteca în două mii șaisprezece. În două mii douăzeci și șase, școala își serbează ziua.', s: { obiecte: [linia, ...evenimente()] } },
  { c: 'B', q: { text: 'Ce s-a construit mai întâi: sala de sport sau biblioteca?', var: ['sala de sport', 'biblioteca'], corect: 'sala de sport', bine: 'Corect! Sala de sport e mai la stânga pe linie, deci s-a construit mai devreme, cu două decenii înaintea bibliotecii.', rau: 'Pe linia timpului, ce e mai la stânga s-a întâmplat mai devreme. Sala de sport e la stânga bibliotecii.' }, s: { obiecte: [linia, ...evenimente(undefined, ['sala', 'biblioteca'])] } },
  { c: 'B', q: { text: 'Câți ani împlinește școala în 2026?', rostit: 'Școala s-a deschis în o mie nouă sute șaptezeci și șase. Câți ani împlinește în două mii douăzeci și șase?', var: [50, 40, 5], corect: 50, bine: 'Bravo! Două mii douăzeci și șase minus o mie nouă sute șaptezeci și șase fac cincizeci de ani: cinci decenii, adică o jumătate de secol.', rau: 'Scădem anul deschiderii din anul de acum: cincizeci de ani. Pe linie se văd cinci spații de câte un deceniu.' }, s: { obiecte: [linia, ...evenimente(undefined, ['deschidere', 'azi'])], creta: ['2026 − 1976 = ?'], cretaY: 40 } },
  { c: 'C', poza: 'bucuros', t: 'Pe linie se vede și fără calcul: de la deschidere până azi sunt cinci spații de câte zece ani. Cincizeci de ani!', s: { creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte unitățile de timp și linia timpului.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Timpul', randuri: ['O săptămână = 7 zile. Un an = 12 luni.', 'Februarie: 28 sau 29 de zile. Celelalte luni: 30 sau 31.', 'Anul: 365 de zile. Anul bisect: 366 de zile.', 'Deceniul: 10 ani. Secolul: 100 de ani. Mileniul: 1000 de ani.', 'Pe linia timpului: în stânga ce e vechi, în dreapta ce e nou.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Săptămâna are șapte zile, anul are douăsprezece luni. Deceniul are zece ani, secolul o sută.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte zile are o săptămână?', null, 7, [5, 10], 'Numără de luni până duminică.'),
    b('Câte zile are februarie într-un an bisect?', null, 29, [28, 30], 'În anul bisect, februarie primește o zi în plus.'),
    b('Câți ani are un mileniu?', null, 1000, [100, 10], 'Mileniul este cea mai mare unitate de timp pe care o știm.'),
    // mediu
    e('Câte zile au 4 săptămâni?', 'Câte zile au patru săptămâni?', 28, [11, 24], 'Fiecare săptămână are șapte zile: înmulțește.'),
    e('Data 15.09.2026. Ce lună este?', 'O dată este scrisă cu cifre: cincisprezece, punct, zero nouă, punct, două mii douăzeci și șase. Ce lună este?', 'septembrie', ['mai', 'august'], 'Al doilea număr din dată arată luna.'),
    e('Câte luni au 2 ani?', 'Câte luni au doi ani?', 24, [14, 12], 'Un an are douăsprezece luni.'),
    // de gândire
    e('Azi e 28 februarie 2026. Ce dată e mâine?', 'Azi este douăzeci și opt februarie, două mii douăzeci și șase. Anul nu este bisect. Ce dată este mâine?', '1 martie', ['29 februarie', '30 februarie'], 'În anul obișnuit, februarie are douăzeci și opt de zile.'),
    e('Biblioteca a împlinit 3 decenii în 2026. Când s-a deschis?', 'Biblioteca orașului a împlinit trei decenii în două mii douăzeci și șase. În ce an s-a deschis?', 1996, [2023, 1993], 'Trei decenii înseamnă treizeci de ani. Scade-i din anul de acum.'),
  ];
}
