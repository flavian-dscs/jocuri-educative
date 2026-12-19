// Educație fizică, clasa a II-a (varianta Completă): igiena în sport, pe larg – ce este igiena; înainte de oră
// (echipamentul, adidașii cu șiretul legat, fără ceas și brățări, unghiile scurte, sticla proprie cu apă); în timpul
// orei (apa în înghițituri mici, ne oprim la durere sau amețeală și spunem profesorului); după oră, în ordine
// (revenirea, mâinile cu săpun, fața, prosopul propriu, tricoul uscat; acasă, dușul); obiectele personale nu se
// împrumută; ajutorul reciproc (întrebăm, ajutăm doar cum arată profesorul; sprijinul la bancă, gleznele la abdomene,
// cuvântul Stop); capcane (împinsul, ajutorul la elementele grele, colegul căzut nu se mută, râsul); aplicăm: o
// căzătură în curte (anunțăm imediat un adult; 112 îl sună adultul, copilul doar la o urgență adevărată) și sticlele
// de apă ale echipei (numărare pe grupe de câte cinci, scădere). Fără sfaturi de tratament. Profesor: Iepu.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-igiena-ajutor-complet', baza: 'cl2-sport-igiena-ajutor', titlu: 'Igiena în sport și ajutorul dat colegului', icon: '🧼', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['2-educatie-fizica-igiena-ajutor-reciproc'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
// obiecte de numărat, în grupe de câte 5: după al cincilea lăsăm un spațiu mai mare
const grupe = (p, e, n, y, m = 40) => {
  const pas = m + 10, gol = 30;
  const lat = n * pas - 10 + Math.floor((n - 1) / 5) * gol;
  return Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m, y, x: Math.round(312 - lat / 2 + m / 2 + i * pas + Math.floor(i / 5) * gol) }));
};

const ECHIP = coloanaCuv([['e1', '👕 tricou și pantaloni de sport'], ['e2', '👟 adidași cu șiretul legat'], ['e3', '🎀 părul lung prins'], ['e4', '⌚ fără ceas, brățări, lănțișoare']], 80, { m: 23 }, 75);
const ORA = rand([['un', '✂️', 'unghii scurte'], ['sticla', '🥤', 'sticla mea cu apă'], ['stop', '✋', 'mă opresc dacă doare']], 170, { m: 80 });
const DUPA = coloanaCuv([['d1', '1. mers ușor, respir adânc'], ['d2', '2. mâinile, cu săpun'], ['d3', '3. fața, cu apă'], ['d4', '4. mă șterg cu prosopul meu'], ['d5', '5. tricou uscat']], 60, { m: 23, bg: '#bbf7d0' }, 70);
const PERSONALE = [...randCuv([['p1', 'prosopul'], ['p2', 'sticla de apă'], ['p3', 'tricoul']], 130, { m: 24, bg: '#e0f2fe' }), et('pn', 'obiecte personale: nu le împrumutăm', 312, 270, '#fecdd3', 24)];
const RECIPROC = [{ k: 'k1', e: '🧒', m: 90, x: 190, y: 150 }, { k: 'sag', w: '⇄', m: 50, x: 312, y: 150 }, { k: 'k2', e: '👧', m: 90, x: 434, y: 150 }, et('def', 'reciproc = unul pe altul', 312, 290, '#bbf7d0', 24)];
const BANCA = [et('banca', 'banca de gimnastică', 312, 290, '#d6c4a8', 20), { k: 'ped', e: '🚶', m: 70, x: 280, y: 215 }, { k: 'aj', e: '🧍', m: 70, x: 420, y: 230, l: 'merg pe lângă bancă' }];
const PERECHE = [{ k: 'abd', e: '🧘', m: 100, x: 200, y: 150, l: 'face abdomene' }, { k: 'gl', e: '🤲', m: 90, x: 430, y: 150, l: 'ține gleznele, numără' }];
const GRESELI = coloanaCuv([['x1', '❌ îl împing, ca să se grăbească'], ['x2', '❌ ajut la rostogoliri, fără profesor'], ['x3', '❌ ridic sau mut colegul căzut'], ['x4', '❌ râd când greșește']], 80, { m: 22, bg: '#fee2e2' }, 74);
const VORBE = coloanaCuv([['v1', 'Bravo, ți-a ieșit!'], ['v2', 'Mai încearcă, ești aproape!'], ['v3', 'Vrei să te ajut?']], 110, { m: 26, bg: '#bbf7d0' }, 80);
const CURTE = [{ k: 'radu', e: '🧒', m: 80, x: 140, y: 170, l: 'Radu a căzut' }, { k: 'aj1', e: '🧍', m: 80, x: 312, y: 170, l: 'rămân lângă el' }, { k: 'prof', e: '🧑‍🏫', m: 80, x: 484, y: 170, l: 'anunț un adult' }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aflăm pe larg două lucruri: cum rămânem curați și sănătoși la ora de sport și cum ne ajutăm unii pe alții la exerciții.', s: { obiecte: rand([['ig', '🧼', 'igiena'], ['aj', '🤝', 'ajutorul']], 160, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce e așa de importantă curățenia tocmai la sport?' },
  { c: 'B', poza: 'arata', t: 'Grija pentru curățenia corpului și a lucrurilor noastre se numește igienă. La sport transpirăm, ne murdărim pe mâini și obosim. De aceea, după efort, igiena contează și mai mult.', s: { obiecte: [{ k: 'om', e: '🧼', m: 110, x: 170, y: 170 }, et('def', 'igiena = grija pentru curățenie', 420, 170, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Ce este igiena?', var: ['grija pentru curățenie', 'un joc cu mingea', 'o comandă'], corect: 'grija pentru curățenie', bine: 'Corect! Igiena este grija pentru curățenia corpului și a lucrurilor noastre.', rau: 'Igiena înseamnă grija pentru curățenie: a corpului, a hainelor și a lucrurilor noastre.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Igiena începe înainte de oră. Ne îmbrăcăm cu echipamentul de sport și legăm bine șiretul, ca să nu ne împiedicăm. Prindem părul lung, iar ceasul, brățările și lănțișoarele le lăsăm deoparte.', s: { obiecte: ECHIP } },
  { c: 'B', poza: 'arata', t: 'Unghiile sunt scurte și curate, ca să nu zgâriem pe nimeni. Fiecare are sticla lui cu apă. În pauze bem apă în înghițituri mici, nu deodată toată sticla.', s: { obiecte: ORA } },
  { c: 'B', poza: 'arata', t: 'Dacă ne doare ceva, dacă ni se învârte capul sau ne e rău, ne oprim imediat. Ne așezăm și îi spunem profesorului. Nu continuăm doar ca să terminăm exercițiul.', s: { obiecte: cu(ORA, 'stop', { lumina: true }) } },
  { c: 'B', q: { text: 'Ți se învârte capul la alergare. Ce faci?', var: ['mă opresc și spun', 'alerg mai repede', 'nu spun nimănui'], corect: 'mă opresc și spun', bine: 'Bravo! Te oprești, te așezi și îi spui profesorului. El știe ce e de făcut.', rau: 'Când ți se învârte capul, te oprești imediat și îi spui profesorului. Nu continui.' } },
  { c: 'B', poza: 'arata', t: 'După oră avem o ordine. Întâi nu ne oprim brusc: mergem ușor și respirăm adânc. Apoi ne spălăm mâinile cu săpun și fața cu apă, ne ștergem cu prosopul nostru și punem un tricou uscat.', s: { obiecte: DUPA } },
  { c: 'B', poza: 'arata', t: 'Prosopul, sticla de apă și tricoul sunt obiecte personale. Nu le împrumutăm, pentru că odată cu ele trec microbii de la unul la altul. Acasă facem duș, iar echipamentul îl punem la spălat.', s: { obiecte: PERSONALE } },
  { c: 'B', q: { text: 'Ce facem întâi, imediat după efort?', var: ['mergem ușor', 'bem apă cu gheață', 'ne așezăm pe jos'], corect: 'mergem ușor', bine: 'Corect! Întâi mergem ușor și respirăm adânc, ca inima să se liniștească încet. Apoi ne spălăm.', rau: 'Nu ne oprim brusc. Întâi mergem ușor și respirăm adânc, apoi ne spălăm și ne schimbăm.' }, s: { obiecte: cu(DUPA, 'd1', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, ajutorul. Când ne ajutăm unii pe alții, ajutorul se numește reciproc: azi te ajut eu, mâine mă ajuți tu. Întâi întrebăm: Te ajut? Apoi ascultăm ce ne răspunde colegul.', s: { obiecte: RECIPROC } },
  { c: 'B', poza: 'arata', t: 'La sport ajutăm doar când ne cere profesorul și doar cum ne arată el. La banca de gimnastică, mergem pe lângă bancă și îi ținem colegului mâna, ușor. Acesta este sprijinul.', s: { obiecte: BANCA } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc? Merg pe lângă bancă, pas cu pas, și îi țin mâna ușor.' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Și privești la colegul tău, nu în altă parte. Nu tragi și nu împingi. Când ajunge la capăt, îi dai drumul încet.', s: { obiecte: cu(BANCA, 'aj', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La abdomene lucrăm în perechi. Unul îi ține colegului gleznele lipite de podea și numără cu voce tare, apoi schimbăm rolurile. Perechea are un cuvânt de oprire: Stop. Când îl auzim, ne oprim imediat.', s: { obiecte: PERECHE, creta: ['STOP = mă opresc imediat'], cretaY: 320 } },
  { c: 'B', q: { text: 'Colegul spune Stop! la abdomene. Ce faci?', var: ['mă opresc imediat', 'mai număr puțin', 'termin mișcarea'], corect: 'mă opresc imediat', bine: 'Corect! Stop înseamnă stop, de fiecare dată. Apoi îl întrebi ce s-a întâmplat.', rau: 'La cuvântul Stop ne oprim imediat, chiar dacă mai era puțin de numărat.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele ajutorului. Prima: împingem colegul, ca să meargă mai repede pe bancă. A doua: încercăm să-l ajutăm la rostogoliri sau la cățărare. Acolo ajută doar profesorul, pe saltea.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană e cea mai importantă. Un coleg cade, se lovește și nu se ridică. Nu-l ridicăm și nu-l mutăm, chiar dacă vrem să-l ajutăm. Rămânem lângă el și anunțăm imediat profesorul sau alt adult.', s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce nu-l ridic? Vreau doar să-l ajut.' },
  { c: 'B', poza: 'arata', t: 'Pentru că nu știm unde s-a lovit. Dacă îl mișcăm, îl putem răni și mai tare. Adultul vede ce s-a întâmplat și știe ce trebuie făcut. Ajutorul tău este să-l anunți repede.' },
  { c: 'B', q: { text: 'Un coleg a căzut și nu se ridică. Ce faci întâi?', var: ['anunț un adult', 'îl ridic repede', 'continui jocul'], corect: 'anunț un adult', bine: 'Bravo! Anunți imediat un adult și rămâi lângă coleg, fără să-l miști.', rau: 'Nu-l ridicăm și nu-l mutăm. Anunțăm imediat profesorul sau alt adult și rămânem lângă coleg.' } },
  { c: 'B', poza: 'arata', t: 'Ultima capcană: râdem când cineva greșește. Fiecare învață în ritmul lui. Îi spunem ce i-a ieșit bine și îl încurajăm să mai încerce.', s: { obiecte: VORBE } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. Ora de sport e în curte. La alergare, Radu se împiedică și cade. Se ține de genunchi și plânge. Ce facem, pe rând?', s: { obiecte: CURTE } },
  { c: 'C', poza: 'gandeste', t: 'Mă opresc, rămân lângă el și strig profesorul! Nu-l ridic.' },
  { c: 'B', poza: 'arata', t: 'Exact! Un coleg rămâne lângă Radu, iar altul cheamă profesorul. Ceilalți se opresc și fac loc. Numărul de urgență, unu, unu, doi, îl sună adultul, dacă e nevoie. Un copil îl sună doar la o urgență adevărată, când nu e niciun adult aproape.', s: { obiecte: [...cu(CURTE, ['aj1', 'prof'], { lumina: true }), et('nr', '📞 112: sună adultul', 312, 320, '#fecdd3', 26)] } },
  { c: 'B', q: { text: 'Un coleg s-a lovit la ora de sport. Cine sună de obicei la 112?', rostit: 'Un coleg s-a lovit la ora de sport. Cine sună de obicei la unu, unu, doi?', var: ['profesorul', 'orice copil', 'nimeni, niciodată'], corect: 'profesorul', bine: 'Corect! Profesorul vede cât de grav e și sună dacă trebuie. Un copil sună doar la o urgență adevărată, când nu e niciun adult.', rau: 'Adultul, adică profesorul, sună dacă e nevoie. Un copil sună doar la o urgență adevărată, când nu e niciun adult aproape.' } },
  { c: 'B', poza: 'arata', t: 'Încă o problemă. Echipa are cincisprezece copii. Pe bancă sunt sticlele de apă. Numără-le pe grupe de câte cinci.', s: { obiecte: [...grupe('st', '🥤', 13, 140, 32), et('ec', 'echipa: 15 copii', 312, 280, '#e0f2fe', 26)] } },
  { c: 'B', q: { text: '15 − 13 = ?', rostit: 'Sunt cincisprezece copii și treisprezece sticle. Câți copii nu și-au adus sticla?', var: [2, 3, 28], corect: 2, bine: 'Bravo! Cincisprezece minus treisprezece fac doi. Cei doi nu beau din sticla altuia: îi spun profesorului, care îi duce la apă.', rau: 'Sunt două grupe de câte cinci și încă trei sticle, adică treisprezece. Cincisprezece minus treisprezece fac doi copii fără sticlă.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum rămânem curați și cum ne ajutăm în siguranță.', s: { obiecte: [], card: { titlu: '⭐ Curați și de ajutor', randuri: ['Echipament de sport, unghii scurte, apa mea', 'După efort: mă spăl și îmi schimb tricoul', 'Ajut doar cum arată profesorul', 'Stop înseamnă stop', 'Coleg căzut: nu-l mut, anunț un adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'După sport ne spălăm pe mâini cu săpun și schimbăm tricoul ud. Obiectele personale nu le împrumutăm. Ajutăm doar cum ne arată profesorul, iar la o căzătură anunțăm imediat un adult.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🧼 După ora de sport ne spălăm pe mâini cu...', 'După ora de sport, cu ce ne spălăm pe mâini?', 'săpun', ['nisip', 'cretă']),
    b('Tricoul ud de transpirație îl...', null, 'schimbăm', ['păstrăm', 'împrumutăm'], 'Tricoul ud ne poate răci. Îl schimbăm cu unul uscat.'),
    b('Prosopul și sticla de apă sunt obiecte...', null, 'personale', ['de împrumut', 'ale tuturor'], 'Obiectele personale nu le împrumutăm, ca să nu treacă microbii de la unul la altul.'),
    // mediu
    e('Ajutăm un coleg la exercițiu când...', null, 'ne cere profesorul', ['vrem noi', 'nu vede nimeni'], 'La sport ajutăm doar când ne cere profesorul și doar cum ne arată el.'),
    e('Colegul spune Stop! Eu...', null, 'mă opresc imediat', ['mai număr puțin', 'termin mișcarea'], 'Stop înseamnă stop: ne oprim imediat, de fiecare dată.'),
    e('Ajutorul reciproc înseamnă că...', null, 'ne ajutăm unii pe alții', ['ajut doar eu', 'nu ajută nimeni'], 'Reciproc înseamnă unul pe altul: azi te ajut eu, mâine mă ajuți tu.'),
    // de gândire
    e('🤕 Un coleg a căzut și nu se ridică. Eu...', 'Un coleg a căzut și nu se ridică. Ce faci?', 'anunț un adult', ['îl ridic', 'îl trag de mâini'], 'Nu mutăm colegul căzut. Rămânem lângă el și anunțăm imediat profesorul sau alt adult.'),
    e('👕 Echipa are 14 copii. 9 au adus tricou de schimb. Câți nu au adus?', 'Echipa are paisprezece copii. Nouă au adus tricou de schimb. Câți nu au adus?', 5, [4, 23], 'Scădem: paisprezece minus nouă.'),
  ];
}
