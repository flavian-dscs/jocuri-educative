// Comunicare în limba română, clasa a II-a (varianta Completă): ne prezentăm și prezentăm pe cineva, pe larg – ce înseamnă
// a prezenta; salutul potrivit (colegilor: Bună! Eu sunt…; unui adult: Bună ziua! Mă numesc…); prezentarea în trei părți și
// cuvintele care ne ajută (știu să, îmi place, mă pricep la, aș vrea să învăț); cum vorbim (privim, tare și rar); prezentarea
// unui coleg (el/ea, cine este pentru noi, un lucru frumos și adevărat, cu acordul lui); cine pe cine: pe cel tânăr celui
// mai în vârstă, pe cel nou grupului; răspunsul (mă bucur să te/vă cunosc, mâna o întinde cel mai mare); capcane: adresa,
// școala și parola nu le spunem necunoscuților, nici pe internet; lucrul care îl face pe coleg de râs; prezentarea prea
// lungă; aplicăm: prima zi la cercul de pictură. Varianta De bază: cl2-ne-prezentam. Dialoguri originale. Profesor: Bipo.
import { FINAL, coloanaCuv, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-ne-prezentam-complet', baza: 'cl2-ne-prezentam', titlu: 'Mă prezint și îl prezint pe colegul meu', icon: '🙋', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-ne-prezentam-prezentam-pe-cineva'] };
export const CAPITOLE = ['Pornim', 'Mă prezint', 'Prezint pe cineva', 'Capcane', 'Aplicăm', 'Regula'];

const SALUT = [
  { k: 'cop', e: '🧒🧒', l: 'colegilor', x: 160, y: 110, m: 80 },
  { k: 'adu', e: '👨‍🏫', l: 'unui adult', x: 464, y: 110, m: 80 },
  { k: 's1', w: 'Bună! Eu sunt Andrei.', box: true, bg: '#bbf7d0', m: 20, x: 160, y: 260 },
  { k: 's2', w: 'Bună ziua! Mă numesc Andrei.', box: true, bg: '#bfdbfe', m: 20, x: 464, y: 260 },
];
const PLAN = coloanaCuv([['p1', '1. Cine sunt?'], ['p2', '2. Ce știu și ce îmi place?'], ['p3', '3. Ce aș vrea să învăț?']], 120, { m: 26, bg: '#fde68a' }, 85);
const TUDOR = [
  { k: 'tud', e: '👦', l: 'Tudor', x: 80, y: 190, m: 90 },
  ...coloanaCuv([
    ['t1', 'Bună! Eu sunt Tudor, din clasa a II-a.'],
    ['t2', 'Știu să joc șah. Îmi plac poveștile cu pirați.'],
    ['t3', 'Aș vrea să învăț să înot.'],
  ], 110, { m: 19, x: 360 }, 80),
];
const AJUTOR = coloanaCuv([['a1', 'Știu să…'], ['a2', 'Îmi place să…'], ['a3', 'Mă pricep la…'], ['a4', 'Aș vrea să învăț…']], 70, { m: 24, bg: '#e0f2fe' }, 70);
const IOANA = [
  { k: 'ioa', e: '👧', l: 'Ioana', x: 130, y: 140, m: 100 },
  { k: 'mag', e: '🎩🐇', x: 130, y: 290, m: 60 },
  ...coloanaCuv([['i1', 'Ea este Ioana,'], ['i2', 'colega mea de bancă.'], ['i3', 'Ioana știe trucuri de magie.']], 110, { m: 20, x: 400 }, 75),
];
const PRIVAT = [
  { k: 'lac', e: '🔒', x: 312, y: 70, m: 70 },
  ...randCuv([['x1', 'adresa'], ['x2', 'școala'], ['x3', 'parola']], 175, { m: 26, bg: '#fecaca' }),
  { k: 'net', e: '🧍❓  💻❓', l: 'pe stradă sau pe internet', x: 312, y: 300, m: 54 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg cum ne prezentăm și cum prezentăm pe altcineva. A prezenta înseamnă a face cunoscut: ceilalți află cine ești.' },
  { c: 'C', poza: 'gandeste', t: 'Eu spun doar cum mă cheamă. Nu e de ajuns?' },
  { c: 'B', poza: 'arata', t: 'E un început bun! Dar o prezentare bogată îi ajută pe ceilalți să te cunoască. Poate află că și lor le place fotbalul sau desenul, ca ție. Așa începe o prietenie.', s: { obiecte: [{ k: 'em', e: '🧒🤝👧', x: 312, y: 160, m: 110 }] } },

  // Mă prezint
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi salutăm, apoi spunem numele. Colegilor le spunem: Bună! Eu sunt Andrei. Unui adult îi spunem mai politicos: Bună ziua! Mă numesc Andrei.', s: { obiecte: SALUT } },
  { c: 'B', q: { text: 'Te prezinți doamnei directoare. Cum începi?', var: ['Bună ziua! Mă numesc…', 'Salut! Eu sunt…', 'Hei!'], corect: 'Bună ziua! Mă numesc…', bine: 'Bravo! Unui adult îi spunem politicos: Bună ziua! Mă numesc…', rau: 'Salut și Hei le spunem prietenilor. Doamnei directoare îi spunem: Bună ziua! Mă numesc…' }, s: { obiecte: cu(SALUT, 's2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O prezentare bogată are trei părți. Întâi spui cine ești. Apoi spui ce știi să faci și ce îți place. La sfârșit, spui ce ai vrea să înveți.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Ascultă cum se prezintă Tudor. Bună! Eu sunt Tudor, din clasa a doua. Știu să joc șah. Îmi plac poveștile cu pirați. Aș vrea să învăț să înot.', s: { obiecte: TUDOR } },
  { c: 'B', poza: 'arata', t: 'Pentru partea a doua și a treia te ajută câteva cuvinte. Știu să, îmi place să, mă pricep la, aș vrea să învăț. Le folosești ca pe niște trepte.', s: { obiecte: AJUTOR } },
  { c: 'B', q: { text: 'Ce propoziție spune ce îi place lui Tudor?', var: ['Îmi plac poveștile cu pirați.', 'Eu sunt Tudor.', 'Aș vrea să învăț să înot.'], corect: 'Îmi plac poveștile cu pirați.', bine: 'Corect! Cuvintele îmi plac ne arată ce îi face bucurie.', rau: 'Ce ne place spunem cu: îmi place sau îmi plac. Îmi plac poveștile cu pirați.' }, s: { obiecte: cu(TUDOR, 't2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Contează și cum vorbim. Ne uităm la cei care ascultă și zâmbim. Vorbim tare și rar, ca să ne audă toți. La sfârșit spunem: Mulțumesc!', s: { obiecte: [{ k: 'em', e: '🙂👀🗣️', x: 312, y: 150, m: 100 }, { k: 'fr', w: 'Privim, zâmbim, vorbim tare și rar.', box: true, m: 22, x: 312, y: 290 }] } },
  { c: 'C', poza: 'bucuros', t: 'Pot să încerc? Bună! Sunt în clasa a doua. Știu să merg cu bicicleta și îmi place să desenez. Aș vrea să învăț să cânt la pian.', s: { obiecte: PLAN.map((o) => ({ ...o, lumina: true })) } },

  // Prezint pe cineva
  { cap: 2, c: 'B', poza: 'arata', t: 'Când prezentăm un coleg, spunem trei lucruri: numele lui, cine este pentru noi și un lucru interesant despre el. Ea este Ioana, colega mea de bancă. Ioana știe trucuri de magie.', s: { obiecte: IOANA } },
  { c: 'B', poza: 'arata', t: 'Înainte, îl întrebăm pe coleg ce vrea să spunem despre el. Așa alegem un lucru adevărat, care îi face plăcere. Pentru un băiat spunem el este, pentru o fată, ea este.', s: { obiecte: cu(IOANA, ['i3', 'mag'], { lumina: true }) } },
  { c: 'B', q: { text: 'Îl prezinți pe Radu. Ce lucru interesant spui despre el?', var: ['Știe multe despre stele.', 'A luat o notă mică.', 'Mănâncă foarte încet.'], corect: 'Știe multe despre stele.', bine: 'Bravo! Este un lucru frumos și adevărat. Cine iubește stelele are deja un subiect de vorbă cu Radu.', rau: 'Alegem un lucru frumos, care îl bucură pe Radu: Știe multe despre stele.' }, s: { obiecte: [{ k: 'em', e: '👦🔭⭐', x: 312, y: 160, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Când două persoane nu se cunosc, îl prezentăm pe cel mai tânăr celui mai în vârstă. Ne uităm întâi la cel mare: Bunico, el este Radu, colegul meu. Apoi: Radu, ea este bunica mea.', s: { obiecte: [{ k: 'tan', e: '👦', l: 'Radu', x: 150, y: 140, m: 100 }, { k: 'sag', e: '➡️', x: 312, y: 140, m: 60 }, { k: 'mare', e: '👵', l: 'bunica', x: 474, y: 140, m: 100 }, { k: 'fr', w: 'Bunico, el este Radu, colegul meu.', box: true, m: 20, x: 312, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'Altă regulă: când vine cineva nou într-un grup, îl prezentăm pe cel nou tuturor. Copii, ea este Maria. De azi este colega noastră!', s: { obiecte: [{ k: 'tan', e: '👧', l: 'Maria', x: 150, y: 140, m: 100 }, { k: 'sag', e: '➡️', x: 312, y: 140, m: 60 }, { k: 'mare', e: '🧒🧒🧒', l: 'clasa', x: 474, y: 140, m: 80 }, { k: 'fr', w: 'Copii, ea este Maria.', box: true, m: 22, x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'Colegul tău Dan și tatăl tău nu se cunosc. Ce spui întâi?', var: ['Tată, el este Dan.', 'Dan, el este tata.'], corect: 'Tată, el este Dan.', bine: 'Corect! Ne adresăm întâi celui mare și îi prezentăm copilul.', rau: 'Pe cel mai tânăr îl prezentăm celui mai în vârstă. Întâi spunem: Tată, el este Dan.' }, s: { obiecte: [{ k: 'tan', e: '👦', l: 'Dan', x: 200, y: 150, m: 110 }, { k: 'mare', e: '👨', l: 'tata', x: 424, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, cei prezentați își spun o vorbă bună. Adultul spune: Mă bucur să te cunosc! Copilul răspunde: Și eu mă bucur să vă cunosc! Mâna o întinde întâi cel mai mare.', s: { obiecte: [{ k: 'tan', e: '👦', x: 150, y: 120, m: 100 }, { k: 'w1', w: '…să vă cunosc!', box: true, m: 24, x: 150, y: 270 }, { k: 'mare', e: '👨', x: 474, y: 120, m: 100 }, { k: 'w2', w: '…să te cunosc!', box: true, m: 24, x: 474, y: 270 }] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: lucrurile private. Unui necunoscut nu îi spunem adresa, școala la care învățăm sau parola. Nici pe internet: în jocuri, în mesaje sau în comentarii.', s: { obiecte: PRIVAT } },
  { c: 'B', poza: 'arata', t: 'Dacă un necunoscut te întreabă unde locuiești sau la ce școală mergi, răspunzi scurt: Nu pot să vă spun. Pe internet, închizi jocul. Apoi povestești totul unui părinte.', s: { obiecte: cu(PRIVAT, ['x1', 'x2', 'x3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Într-un joc pe internet, cineva necunoscut te întreabă la ce școală înveți. Ce faci?', var: ['nu îi spun', 'îi spun școala', 'îi dau și parola'], corect: 'nu îi spun', bine: 'Bravo! Școala, adresa și parola nu le spunem necunoscuților. Închidem jocul și anunțăm un părinte.', rau: 'Pe internet nu știm cine e de fapt celălalt. Nu îi spunem școala și anunțăm un părinte.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: lucrul spus despre coleg nu trebuie să-l facă de râs. Nu spunem: Ioana a căzut ieri în noroi. Spunem ceva frumos și adevărat.', s: { obiecte: [{ k: 'r1', w: 'Ioana a căzut ieri în noroi.', box: true, tai: true, m: 22, x: 312, y: 120 }, { k: 'r2', w: 'Ioana știe trucuri de magie.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 260 }] } },
  { c: 'B', q: { text: 'A treia capcană: prezentarea prea lungă. Ce NU spui când te prezinți?', rostit: 'A treia capcană: prezentarea prea lungă. Ce nu spui când te prezinți?', var: ['ce am mâncat dimineața', 'ce îmi place', 'ce aș vrea să învăț'], corect: 'ce am mâncat dimineața', bine: 'Corect! Alegem doar ce e important: cine suntem, ce ne place, ce vrem să învățăm.', rau: 'Nu înșirăm tot ce am făcut azi. Spunem cine suntem, ce ne place și ce vrem să învățăm.' }, s: { obiecte: PLAN } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o situație adevărată. E prima zi la cercul de pictură. Doamna profesoară îi roagă pe toți să se prezinte, apoi fiecare își prezintă vecinul.', s: { obiecte: [{ k: 'em', e: '🎨🖌️', x: 312, y: 110, m: 100 }, { k: 'fr', w: 'Cercul de pictură', box: true, bg: '#fde68a', m: 28, x: 312, y: 270 }] } },
  { c: 'C', poza: 'bucuros', t: 'Bună ziua tuturor! Sunt în clasa a doua. Îmi place să pictez cu acuarele, mai ales flori. Aș vrea să învăț să pictez animale.', s: { obiecte: [{ k: 'em', e: '🌷🖌️', x: 312, y: 160, m: 110 }] } },
  { c: 'C', poza: 'arata', t: 'Și el este Victor, vecinul meu de șevalet. Victor știe să deseneze dinozauri foarte frumos.', s: { obiecte: [{ k: 'em', e: '👦🦖', x: 312, y: 160, m: 110 }] } },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Ai salutat pe toată lumea, ai spus ce îți place și ce vrei să înveți. Despre Victor ai spus un lucru frumos și adevărat.' },
  { c: 'B', q: { text: 'Doamna profesoară îți spune: Mă bucur să te cunosc! Ce răspunzi?', var: ['Și eu mă bucur să vă cunosc!', 'Și eu mă bucur să te cunosc!', 'Bine.'], corect: 'Și eu mă bucur să vă cunosc!', bine: 'Bravo! Adultul ne spune te, iar noi îi răspundem politicos cu vă.', rau: 'Unui adult îi vorbim politicos: Și eu mă bucur să vă cunosc!' }, s: { obiecte: [{ k: 'em', e: '👩‍🏫', x: 312, y: 160, m: 120 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile prezentării: despre noi și despre altcineva.', s: { obiecte: [], card: { titlu: '⭐ Ne prezentăm', randuri: ['Salut, apoi: cine sunt, ce știu, ce aș vrea să învăț.', 'Colegul: el sau ea, cine este, un lucru frumos.', 'Pe cel tânăr îl prezentăm celui mare, pe cel nou grupului.', 'Unui adult îi spunem: Mă bucur să vă cunosc!', 'Adresa, școala și parola nu le spunem necunoscuților.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne prezentăm în trei părți, iar pe coleg îl prezentăm cu un lucru frumos și adevărat despre el.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum te prezinți unui adult?', null, 'Bună ziua! Mă numesc…', ['Hei, eu!', 'Pa!'], 'Unui adult îi spunem politicos: Bună ziua!'),
    b('Ce spui în ultima parte a prezentării tale?', null, 'ce aș vrea să învăț', ['adresa mea', 'parola mea']),
    b('Cum o prezinți pe Ioana?', null, 'Ea este Ioana.', ['El este Ioana.', 'Tu ești Ioana.'], 'Pentru o fată spunem ea este, pentru un băiat, el este.'),
    // mediu
    e('Ce spui despre colegul pe care îl prezinți?', null, 'un lucru frumos', ['o întâmplare rușinoasă', 'nota lui la test']),
    e('Vine o colegă nouă. Pe cine prezentăm cui?', null, 'pe ea, clasei', ['clasa, doar ei', 'pe nimeni'], 'Pe cel nou îl prezentăm grupului.'),
    e('Pe internet, un necunoscut îți cere parola. Ce faci?', null, 'nu i-o dau', ['i-o dau repede', 'îi spun și adresa'], 'Parola, adresa și școala nu le spunem necunoscuților. Anunțăm un părinte.'),
    // de gândire
    e('Prietena ta și bunicul nu se cunosc. Ce spui întâi?', null, 'Bunicule, ea este Sara.', ['Sara, el e bunicul.'], 'Pe cel mai tânăr îl prezentăm celui mai în vârstă: ne adresăm întâi bunicului.'),
    e('Un adult îți spune: Mă bucur să te cunosc! Cum îi răspunzi politicos?', null, 'Și eu mă bucur să vă cunosc!', ['Și eu mă bucur să te cunosc!', 'Pa!'], 'Adultului îi răspundem politicos, cu vă.'),
  ];
}
