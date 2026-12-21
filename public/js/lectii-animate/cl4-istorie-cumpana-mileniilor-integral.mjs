// Istorie, clasa a IV-a (varianta Integrală): România la cumpăna dintre milenii — toată lecția de la școală, spusă concis.
// Ce știm deja: secol, mileniu (2000 încheie mileniul al II-lea, 2001 îl începe pe al III-lea); Marea Unire, regatul; după
// al Doilea Război Mondial (1945), comuniștii vin la putere cu sprijinul Uniunii Sovietice. Regimul comunist (1947–1989):
// regele Mihai obligat să plece, republica, un singur partid, fără alegeri libere, presa controlată, opozanții pedepsiți;
// fabricile luate de stat, pământul țăranilor pus în gospodării colective; călătorii interzise; anii grei '80 (cozi, frig,
// curent oprit, televizor câteva ore). Revoluția din decembrie 1989: Timișoara, apoi București și alte orașe; 22 decembrie;
// eroii Revoluției; Timișoara, primul oraș liber. Democrația: alegerile libere din mai 1990, Constituția din 1991, drepturi
// și libertăți, presa liberă, pământul înapoiat, 1 Decembrie – Ziua Națională (1990). NATO (2004), Uniunea Europeană
// (1 ianuarie 2007), steagul cu 12 stele, cetățeni europeni, Sibiu – capitală culturală europeană (2007). Viața la cumpăna
// mileniilor: calculatoare, telefoane mobile, internet; fabrici închise, români plecați la muncă în alte țări; surse orale.
// Exersăm: axa 1940–2010, intervale, secole. Capcane: 2000 nu începe mileniul; NATO ≠ UE; democrația are reguli.
// Fără descrierea violențelor; fără nume de oameni politici în viață. Varianta De bază: cl4-istorie-cumpana-mileniilor.
// Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-cumpana-mileniilor-integral', baza: 'cl4-istorie-cumpana-mileniilor', titlu: 'România la cumpăna dintre milenii', icon: '🇪🇺', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-cumpana-mileniilor'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Regimul comunist', 'Revoluția din 1989', 'Democrația', 'NATO și Uniunea Europeană', 'Viața la cumpăna mileniilor', 'Exersăm împreună', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim și Ce știm deja
const START = [ob('s1', '⏳', 'mileniul al II-lea', 170, 140, 90), { k: 's2', w: '➜', x: 312, y: 140, m: 40, c: '#86efac' }, ob('s3', '🚀', 'mileniul al III-lea', 460, 140, 90), et('s4', 'cumpănă = hotar, trecere', 312, 290, '#fde68a', 22)];
const MILENIU = [et('m1', 'secol = 100 de ani', 312, 60, '#fffbea', 21), et('m2', 'mileniu = 1 000 de ani = 10 secole', 312, 120, '#fffbea', 21), et('m3', '2000: ultimul an al mileniului al II-lea', 312, 200, '#fecaca', 19), et('m4', '2001: primul an al mileniului al III-lea', 312, 260, '#bbf7d0', 19)];
const INAINTE = [ob('i1', '👑', 'regatul României', 112, 120, 80), ob('i2', '🕊️', '1945: se încheie războiul', 312, 120, 80), ob('i3', '🚩', 'comuniștii vin la putere', 512, 120, 80), et('i4', 'cu sprijinul armatei Uniunii Sovietice', 312, 280, '#fecaca', 19)];

// Regimul comunist
const REPUBLICA = [ob('r1', '👑', 'regele Mihai, obligat să plece', 170, 130, 90), ob('r2', '🚩', 'România devine republică', 460, 130, 90), et('r3', '1947 – 1989: regimul comunist', 312, 290, '#fecaca', 22)];
const COMUNISM = [ob('c1', '🚩', 'un singur partid', 90, 130, 70), ob('c2', '🤐', 'fără libertatea cuvântului', 236, 130, 70), ob('c3', '📰', 'presa spunea ce voia partidul', 388, 130, 70), ob('c4', '⛓️', 'opozanții, pedepsiți', 535, 130, 70), et('c5', 'REGIM = felul în care e condusă o țară', 312, 290, '#fffbea', 19)];
const STATUL = [ob('a1', '🏭', 'fabricile, luate de stat', 112, 130, 80), ob('a2', '🌾', 'pământul, în gospodării colective', 312, 130, 80), ob('a3', '🚫', 'călătorii doar cu aprobare', 512, 130, 80), et('a4', 'totul era condus de stat', 312, 290, '#fecaca', 21)];
const GREI = [ob('b1', '🛒', 'cozi la alimente', 90, 130, 70), ob('b2', '🥶', 'frig în case', 236, 130, 70), ob('b3', '🕯️', 'curentul oprit seara', 388, 130, 70), ob('b4', '📺', 'televizor: câteva ore', 535, 130, 70), et('b5', 'anii grei de dinainte de 1989', 312, 290, '#fffbea', 21)];

// Revoluția
const DEC89 = [ob('d1', '🏙️', 'Timișoara, apoi București', 170, 130, 90), ob('d2', '🗣️', '„Libertate!”', 460, 130, 90), et('d3', '22 decembrie 1989: cade regimul comunist', 312, 290, '#fde68a', 20)];
const EROI = [ob('e1', '🕯️', 'monumentele eroilor Revoluției', 170, 130, 90), ob('e2', '🏙️', 'Timișoara: primul oraș liber', 460, 130, 90), et('e3', 'REVOLUȚIE: schimbare mare și rapidă', 312, 290, '#bbf7d0', 20)];

// Democrația
const DEMOCRATIE = [ob('l1', '🗳️', 'alegeri libere, mai 1990', 112, 130, 80), ob('l2', '📜', 'Constituția, 1991', 312, 130, 80), ob('l3', '🏛️', 'mai multe partide', 512, 130, 80), et('l4', 'DEMOCRAȚIE: puterea vine de la popor', 312, 290, '#bbf7d0', 20)];
const LIBERTATI = [ob('f1', '🗣️', 'spui ce gândești', 90, 130, 70), ob('f2', '✈️', 'călătorești', 236, 130, 70), ob('f3', '📰', 'presă liberă', 388, 130, 70), ob('f4', '🌾', 'pământul, înapoi', 535, 130, 70), et('f5', 'drepturi și libertăți', 312, 290, '#bbf7d0', 22)];
const ZIUA = [ob('z1', '🇷🇴', '1 Decembrie: Ziua Națională', 312, 140, 110), et('z2', 'aleasă în 1990, în amintirea Marii Uniri', 312, 290, '#fde68a', 20)];

// NATO și UE
const NATO = [ob('n1', '🛡️', 'NATO', 170, 130, 100), ob('n2', '🤝', 'țările se apără una pe alta', 460, 130, 90), et('n3', '2004: România intră în NATO', 312, 290, '#bfdbfe', 21)];
const UE = [ob('u1', '🇪🇺', '12 stele galbene pe albastru', 170, 130, 100), ob('u2', '🎒', 'călătorim, învățăm, lucrăm', 460, 130, 90), et('u3', '1 ianuarie 2007: România intră în UE', 312, 290, '#bfdbfe', 20)];
const EUROPEAN = [ob('g1', '🇷🇴', 'limba română, tricolorul', 112, 130, 80), ob('g2', '🇪🇺', 'cetățeni europeni', 312, 130, 80), ob('g3', '🎭', 'Sibiu: capitală culturală, 2007', 512, 130, 80), et('g4', 'români și, în același timp, europeni', 312, 290, '#fffbea', 20)];

// Viața la cumpăna mileniilor
const NOU = [ob('t1', '📱', 'telefoane mobile', 112, 130, 80), ob('t2', '💻', 'calculatoare', 312, 130, 80), ob('t3', '🌐', 'internet', 512, 130, 80), et('t4', 'viața se schimbă foarte repede', 312, 290, '#fffbea', 20)];
const GREU = [ob('h1', '🏭', 'fabrici vechi închise', 170, 130, 90), ob('h2', '🧳', 'români plecați la muncă în alte țări', 460, 130, 90), et('h3', 'și ani grei, de schimbare', 312, 290, '#fecaca', 21)];
const SURSE = [ob('o1', '📰', 'ziare, documente', 112, 130, 80), ob('o2', '📷', 'fotografii, filme', 312, 130, 80), ob('o3', '👵', 'amintirile bunicilor', 512, 130, 80), et('o4', 'SURSĂ ORALĂ: amintiri povestite', 312, 290, '#bbf7d0', 21)];

// Exersăm: axa 1940 – 2010, pas de zece ani
const X1 = 30, P1 = 80, x1 = (an) => Math.round(X1 + ((an - 1940) / 10) * P1);
const AXA = { k: 'axa', img: axaImg(['1940', '1950', '1960', '1970', '1980', '1990', '2000', '2010'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const A47 = (l = false) => pe('a47', '🚩', '1947', x1(1947), l), A89 = (l = false) => pe('a89', '🗣️', '1989', x1(1989) - 4, l), A04 = (l = false) => pe('a04', '🛡️', '2004', x1(2004) - 8, l), A07 = (l = false) => pe('a07', '🇪🇺', '2007', x1(2007) + 10, l, 150);
const LEG = [et('l5', '1947: începe regimul comunist', 200, 36, '#fffbea', 15), et('l6', '1989: Revoluția', 200, 72, '#fffbea', 15), et('l7', '2004: NATO', 470, 36, '#fffbea', 15), et('l8', '2007: Uniunea Europeană', 470, 72, '#fffbea', 15)];

// Capcane
const DOUA = [et('o5', 'NATO: țările se apără împreună', 312, 100, '#bfdbfe', 20), et('o6', 'UE: țările lucrează și trăiesc împreună', 312, 170, '#bbf7d0', 20), et('o7', 'două lucruri diferite', 312, 270, '#fecaca', 22)];
const REGULI = [ob('q1', '⚖️', 'legile sunt pentru toți', 170, 130, 90), ob('q2', '🤝', 'libertatea mea, libertatea ta', 460, 130, 90), et('q3', 'democrația are reguli', 312, 290, '#fecaca', 23)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre România la cumpăna dintre milenii: cum se trăia înainte de o mie nouă sute optzeci și nouă, cum au câștigat oamenii libertatea și cum a ajuns România parte a Europei unite.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Cumpăna dintre milenii? Sună ca o fântână cu cumpănă!' },
  { c: 'B', poza: 'arata', t: 'Bună asemănare! Cumpăna fântânii se lasă când într-o parte, când în alta. O cumpănă este un hotar, o trecere de la o vreme la alta. Noi vorbim despre anii din jurul trecerii de la mileniul al doilea la al treilea.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Îți amintești: un secol are o sută de ani, iar un mileniu are o mie de ani, adică zece secole. Anul două mii a încheiat mileniul al doilea, iar mileniul al treilea a început în anul două mii unu.', s: { obiecte: MILENIU } },
  { c: 'B', q: { text: 'Câți ani are un mileniu?', var: [1000, 100, 10], corect: 1000, bine: 'Corect! Un mileniu are o mie de ani, adică zece secole.', rau: 'O sută de ani fac un secol. Un mileniu are o mie de ani.' }, s: { obiecte: MILENIU } },
  { c: 'B', poza: 'arata', t: 'Mai știm că, după Marea Unire, România era un regat, condus de un rege. După al Doilea Război Mondial, încheiat în o mie nouă sute patruzeci și cinci, la putere a venit partidul comunist, sprijinit de armata Uniunii Sovietice.', s: { obiecte: INAINTE } },
  { c: 'B', q: { text: 'Cine conducea România înainte de regimul comunist?', var: ['un rege', 'un împărat roman', 'un voievod dac'], corect: 'un rege', bine: 'Bravo! România era un regat.', rau: 'După Marea Unire, România era un regat, condus de un rege.' }, s: { obiecte: INAINTE } },

  // Regimul comunist
  { cap: 2, c: 'B', poza: 'arata', t: 'La sfârșitul anului o mie nouă sute patruzeci și șapte, regele Mihai a fost obligat să renunțe la tron, iar curând după aceea a trebuit să plece din țară. România a devenit republică. A început regimul comunist, care a durat până în o mie nouă sute optzeci și nouă.', s: { obiecte: REPUBLICA } },
  { c: 'B', poza: 'arata', t: 'Un regim este felul în care e condusă o țară. În regimul comunist, un singur partid conducea totul și nu existau alegeri libere. Ziarele, radioul și televizorul spuneau doar ce voia partidul, iar cei care se împotriveau erau pedepsiți, unii chiar închiși.', s: { obiecte: COMUNISM } },
  { c: 'B', q: { text: 'Câte partide conduceau țara în regimul comunist?', var: ['unul singur', 'două', 'foarte multe'], corect: 'unul singur', bine: 'Corect! Partidul comunist conducea totul, fără alegeri libere.', rau: 'În regimul comunist exista un singur partid, care conducea totul.' }, s: { obiecte: COMUNISM } },
  { c: 'B', poza: 'arata', t: 'Statul a luat fabricile, magazinele și băncile de la proprietarii lor. Țăranilor li s-a luat pământul, care a fost pus laolaltă în gospodării colective, conduse de stat. Iar pentru a călători în altă țară era nevoie de aprobări, pe care cei mai mulți nu le primeau.', s: { obiecte: STATUL } },
  { c: 'C', poza: 'gandeste', t: 'Adică nu puteai nici să ai pământul tău, nici să pleci în excursie unde voiai?' },
  { c: 'B', poza: 'arata', t: 'Exact. Ultimul conducător comunist a fost Nicolae Ceaușescu. În anii de dinainte de o mie nouă sute optzeci și nouă, viața a devenit foarte grea: cozi lungi pentru alimente, frig în case, curentul oprit seara, iar televizorul avea program doar câteva ore pe zi.', s: { obiecte: GREI } },
  { c: 'B', q: { text: 'Ce s-a întâmplat cu pământul țăranilor în regimul comunist?', var: ['a fost pus în gospodării colective', 'a rămas al lor', 'a fost dat școlilor'], corect: 'a fost pus în gospodării colective', bine: 'Bravo! Pământul a fost luat și pus laolaltă, condus de stat.', rau: 'Țăranilor li s-a luat pământul, care a fost pus în gospodării colective, conduse de stat.' }, s: { obiecte: cu(STATUL, 'a2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce lipsea cel mai mult în regimul comunist?', var: ['libertatea', 'școlile', 'orașele'], corect: 'libertatea', bine: 'Corect! Oamenii nu puteau spune liber ce gândesc și nici călători liber.', rau: 'Școli și orașe existau. Ce lipsea era libertatea: de a spune ce gândești, de a vota, de a călători.' }, s: { obiecte: COMUNISM } },

  // Revoluția din 1989
  { cap: 3, c: 'B', poza: 'arata', t: 'În decembrie o mie nouă sute optzeci și nouă, oamenii nu au mai suportat lipsa libertății. Totul a început la Timișoara, la mijlocul lunii decembrie. Apoi oamenii au ieșit în stradă la București și în multe alte orașe și au strigat „Libertate!”.', s: { obiecte: DEC89 } },
  { c: 'B', poza: 'arata', t: 'Au avut foarte mult curaj. Pe douăzeci și doi decembrie, regimul comunist a căzut. Aceste zile se numesc Revoluția din decembrie o mie nouă sute optzeci și nouă. O revoluție este o schimbare mare și rapidă a felului în care e condusă o țară.', s: { obiecte: DEC89 } },
  { c: 'C', poza: 'gandeste', t: 'De aceea sunt în multe orașe monumente cu luna decembrie scrisă pe ele?' },
  { c: 'B', poza: 'arata', t: 'Da. Ele păstrează amintirea celor care au luptat atunci pentru libertate: eroii Revoluției. Timișoara este numită primul oraș liber al României, pentru că acolo a început totul.', s: { obiecte: EROI } },
  { c: 'B', q: { text: 'În ce oraș a început Revoluția din decembrie 1989?', rostit: 'În ce oraș a început Revoluția din decembrie o mie nouă sute optzeci și nouă?', var: ['Timișoara', 'Constanța', 'Suceava'], corect: 'Timișoara', bine: 'Bravo! De aceea Timișoara e numită primul oraș liber.', rau: 'Revoluția a început la Timișoara, apoi s-a răspândit la București și în alte orașe.' }, s: { obiecte: DEC89 } },
  { c: 'B', q: { text: 'Ce este o revoluție?', var: ['o schimbare mare și rapidă a conducerii unei țări', 'o sărbătoare de iarnă', 'o lege nouă'], corect: 'o schimbare mare și rapidă a conducerii unei țări', bine: 'Corect! În decembrie o mie nouă sute optzeci și nouă, regimul comunist a căzut în doar câteva zile.', rau: 'O revoluție este o schimbare mare și rapidă a felului în care e condusă o țară.' }, s: { obiecte: EROI } },

  // Democrația
  { cap: 4, c: 'B', poza: 'arata', t: 'După Revoluție a început democrația. Democrație înseamnă că puterea vine de la popor: oamenii își aleg conducătorii prin vot, în alegeri libere, la care participă mai multe partide. Primele alegeri libere au avut loc în mai o mie nouă sute nouăzeci.', s: { obiecte: DEMOCRATIE } },
  { c: 'B', poza: 'arata', t: 'În o mie nouă sute nouăzeci și unu, oamenii au votat o nouă Constituție. Constituția este legea cea mai importantă a țării: spune cum e condusă țara și care sunt drepturile oamenilor.', s: { obiecte: cu(DEMOCRATIE, 'l2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Oamenii au primit înapoi libertăți importante: să spună ce gândesc, să călătorească, să-și aleagă credința, să aibă o afacere a lor. Presa a devenit liberă, iar țăranii și-au primit înapoi o parte din pământuri.', s: { obiecte: LIBERTATI } },
  { c: 'B', poza: 'arata', t: 'Tot în o mie nouă sute nouăzeci, ziua de întâi decembrie a devenit Ziua Națională a României, în amintirea Marii Uniri.', s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'Ce înseamnă democrație?', var: ['oamenii își aleg liber conducătorii', 'conduce un singur partid', 'nu există legi'], corect: 'oamenii își aleg liber conducătorii', bine: 'Bravo! În democrație, puterea vine de la popor.', rau: 'Un singur partid conducea în comunism. În democrație, oamenii își aleg liber conducătorii, prin vot.' }, s: { obiecte: DEMOCRATIE } },
  { c: 'B', q: { text: 'Ce este Constituția?', var: ['legea cea mai importantă a țării', 'un ziar', 'o sărbătoare'], corect: 'legea cea mai importantă a țării', bine: 'Corect! Ea cuprinde regulile de bază și drepturile oamenilor.', rau: 'Constituția este legea cea mai importantă a țării, cu regulile de bază și drepturile oamenilor.' }, s: { obiecte: cu(DEMOCRATIE, 'l2', { lumina: true }) } },

  // NATO și Uniunea Europeană
  { cap: 5, c: 'B', poza: 'arata', t: 'România a vrut să stea alături de celelalte țări democratice. În două mii patru a intrat în NATO, o alianță de apărare. Alianță înseamnă înțelegere: țările din NATO au promis să se apere una pe alta, dacă una dintre ele este atacată.', s: { obiecte: NATO } },
  { c: 'B', poza: 'arata', t: 'Pe întâi ianuarie două mii șapte, România a intrat în Uniunea Europeană, o mare familie de țări europene care lucrează împreună. Steagul ei este albastru, cu douăsprezece stele galbene, așezate în cerc.', s: { obiecte: UE } },
  { c: 'B', poza: 'arata', t: 'De atunci, românii pot călători, învăța și lucra mai ușor în celelalte țări ale Uniunii. Tot în două mii șapte, orașul Sibiu a fost capitală culturală europeană, cu spectacole și expoziții pentru oameni din toată Europa.', s: { obiecte: EUROPEAN } },
  { c: 'C', poza: 'bucuros', t: 'Deci eu sunt român și, în același timp, cetățean european!' },
  { c: 'B', poza: 'arata', t: 'Exact! România își păstrează limba, tricolorul și imnul. De aceea, la școală vezi steagul european alături de tricolor, nu în locul lui.', s: { obiecte: cu(EUROPEAN, ['g1', 'g2'], { lumina: true }) } },
  { c: 'B', q: { text: 'În ce an a intrat România în Uniunea Europeană?', var: [2007, 2004, 1989], corect: 2007, bine: 'Bravo! Pe întâi ianuarie două mii șapte.', rau: 'În două mii patru, România a intrat în NATO. În Uniunea Europeană a intrat în două mii șapte.' }, s: { obiecte: UE } },
  { c: 'B', q: { text: 'Ce este NATO?', var: ['o alianță în care țările se apără una pe alta', 'un oraș din Europa', 'o monedă'], corect: 'o alianță în care țările se apără una pe alta', bine: 'Corect! NATO este o alianță de apărare.', rau: 'NATO nu e un oraș. Este o alianță în care țările au promis să se apere una pe alta.' }, s: { obiecte: NATO } },

  // Viața la cumpăna mileniilor
  { cap: 6, c: 'B', poza: 'arata', t: 'La cumpăna dintre milenii, viața de zi cu zi s-a schimbat foarte repede. În case au apărut calculatoarele, telefoanele mobile și internetul. Au apărut magazine și firme noi, multe posturi de radio și de televiziune.', s: { obiecte: NOU } },
  { c: 'B', poza: 'arata', t: 'Au fost și ani grei. Multe fabrici vechi s-au închis, iar mulți români au plecat să lucreze în alte țări. Schimbarea a fost mare și nu a fost ușoară pentru toți.', s: { obiecte: GREU } },
  { c: 'B', poza: 'arata', t: 'Despre această vreme aflăm din ziare și documente, din fotografii și filme, dar mai ales din amintirile părinților și bunicilor. Amintirile povestite de oamenii care au trăit atunci sunt surse orale.', s: { obiecte: SURSE } },
  { c: 'B', q: { text: 'Ce lucruri noi au apărut în casele oamenilor la cumpăna mileniilor?', var: ['calculatoare, telefoane mobile, internet', 'lămpi cu gaz și opaițe', 'căruțe cu boi'], corect: 'calculatoare, telefoane mobile, internet', bine: 'Corect! Viața de zi cu zi s-a schimbat foarte repede.', rau: 'Lămpile cu gaz și căruțele sunt mult mai vechi. Atunci au apărut calculatoarele, telefoanele mobile și internetul.' }, s: { obiecte: NOU } },
  { c: 'B', q: { text: 'Bunica îți povestește cum stătea la coadă la lapte. Ce fel de sursă este povestirea ei?', var: ['o sursă orală', 'o sursă scrisă', 'un obiect vechi'], corect: 'o sursă orală', bine: 'Bravo! Amintirile povestite sunt surse orale.', rau: 'Bunica nu scrie, ci povestește. Amintirile spuse cu voce tare sunt surse orale.' }, s: { obiecte: cu(SURSE, 'o3', { lumina: true }) } },

  // Exersăm împreună
  { cap: 7, c: 'B', poza: 'arata', t: 'Așezăm faptele pe axa timpului, cu pasul de zece ani. Întâi o mie nouă sute patruzeci și șapte, când începe regimul comunist, apoi o mie nouă sute optzeci și nouă, Revoluția.', s: { obiecte: [AXA, ...A47(true), ...A89(true), ...LEG.slice(0, 2)] } },
  { c: 'C', poza: 'gandeste', t: 'Adaug intrarea în NATO, în două mii patru, și în Uniunea Europeană, în două mii șapte.', s: { obiecte: [AXA, ...A47(), ...A89(), ...A04(true), ...A07(true), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani a durat regimul comunist (1947 – 1989)?', rostit: 'Câți ani a durat regimul comunist, de la o mie nouă sute patruzeci și șapte până la o mie nouă sute optzeci și nouă?', var: [42, 32, 52], corect: 42, bine: 'Corect! O mie nouă sute optzeci și nouă minus o mie nouă sute patruzeci și șapte fac patruzeci și doi de ani.', rau: 'Scădem: o mie nouă sute optzeci și nouă minus o mie nouă sute patruzeci și șapte fac patruzeci și doi de ani.' }, s: { obiecte: [AXA, ...A47(true), ...A89(true), ...A04(), ...A07(), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la Revoluție (1989) până la intrarea în UE (2007)?', rostit: 'Câți ani au trecut de la Revoluție, în o mie nouă sute optzeci și nouă, până la intrarea în Uniunea Europeană, în două mii șapte?', var: [18, 8, 28], corect: 18, bine: 'Bravo! Două mii șapte minus o mie nouă sute optzeci și nouă fac optsprezece ani.', rau: 'Scădem: două mii șapte minus o mie nouă sute optzeci și nouă fac optsprezece ani.' }, s: { obiecte: [AXA, ...A47(), ...A89(true), ...A04(), ...A07(true), ...LEG] } },
  { c: 'B', q: { text: 'Anul 1989 face parte din secolul:', rostit: 'Anul o mie nouă sute optzeci și nouă face parte din secolul:', var: ['al douăzecilea', 'al douăzeci și unulea', 'al nouăsprezecelea'], corect: 'al douăzecilea', bine: 'Corect! Secolul al douăzecilea cuprinde anii de la o mie nouă sute unu la două mii.', rau: 'Tăiem ultimele două cifre: rămâne nouăsprezece. Adunăm unu: secolul al douăzecilea.' } },

  // Capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Prima capcană: mulți au sărbătorit noul mileniu la intrarea în anul două mii. Dar, la socoteală, mileniul al treilea a început în două mii unu. Anul două mii este ultimul an al mileniului al doilea.', s: { obiecte: MILENIU } },
  { c: 'B', q: { text: 'Cu ce an a început mileniul al III-lea?', rostit: 'Cu ce an a început mileniul al treilea?', var: [2001, 2000, 1989], corect: 2001, bine: 'Bravo! Două mii încheie mileniul al doilea, două mii unu începe mileniul al treilea.', rau: 'Anul două mii este ultimul an al mileniului al doilea. Mileniul al treilea a început în două mii unu.' }, s: { obiecte: cu(MILENIU, 'm4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: NATO și Uniunea Europeană nu sunt același lucru. În NATO, țările se apără împreună. În Uniunea Europeană, țările lucrează și trăiesc împreună. Și Uniunea nu e o singură țară: fiecare își păstrează limba și steagul.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Organizația în care țările promit să se apere una pe alta este:', var: ['NATO', 'Uniunea Europeană'], corect: 'NATO', bine: 'Corect! NATO este o alianță de apărare.', rau: 'Uniunea Europeană e despre colaborare și viață împreună. Alianța de apărare este NATO.' }, s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: democrația nu înseamnă că fiecare face ce vrea. Legile sunt pentru toți, iar libertatea mea se oprește acolo unde începe libertatea celuilalt.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'În democrație, legile sunt:', var: ['pentru toți', 'doar pentru copii', 'doar pentru conducători'], corect: 'pentru toți', bine: 'Bravo! Toți oamenii respectă aceleași legi.', rau: 'În democrație, legile sunt aceleași pentru toți, și pentru conducători.' }, s: { obiecte: REGULI } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre România la cumpăna dintre milenii.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Mileniul al treilea a început în 2001.', '1947–1989: regimul comunist; un singur partid, fără libertate.', 'Fabricile și pământul, luate de stat; călătorii interzise.', 'Decembrie 1989: Revoluția, începută la Timișoara.', '1990: alegeri libere; 1991: Constituția; 1 decembrie, Ziua Națională.', '2004: România intră în NATO.', '1 ianuarie 2007: România intră în Uniunea Europeană.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['cumpănă: hotar, trecere de la o vreme la alta', 'regim: felul în care e condusă o țară', 'revoluție: schimbare mare și rapidă', 'democrație: puterea vine de la popor, prin vot', 'Constituție: legea cea mai importantă a țării', 'alianță: înțelegere între țări'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Cumpăna dintre milenii sunt anii din jurul trecerii de la mileniul al II-lea la al III-lea (care a început în 2001).',
    'Între 1947 și 1989, România a avut un regim comunist: un singur partid, fără alegeri libere și fără libertatea cuvântului.',
    'Statul a luat fabricile, iar pământul țăranilor a fost pus în gospodării colective. Călătoriile în alte țări erau interzise.',
    'În decembrie 1989, oamenii au cerut libertate, întâi la Timișoara, apoi în toată țara. Pe 22 decembrie, regimul comunist a căzut.',
    'A început democrația: alegeri libere (1990), Constituția (1991), presă liberă. 1 Decembrie a devenit Ziua Națională.',
    'România a intrat în NATO în 2004 și în Uniunea Europeană la 1 ianuarie 2007.',
    'Despre această vreme aflăm și din surse orale: amintirile părinților și bunicilor.',
  ],
  cuvinte: [
    { cuvant: 'cumpănă', sens: 'hotar, trecere de la o vreme la alta' },
    { cuvant: 'regim', sens: 'felul în care e condusă o țară' },
    { cuvant: 'revoluție', sens: 'schimbare mare și rapidă a conducerii unei țări' },
    { cuvant: 'democrație', sens: 'puterea vine de la popor, care își alege conducătorii prin vot' },
    { cuvant: 'Constituție', sens: 'legea cea mai importantă a țării' },
    { cuvant: 'alianță', sens: 'înțelegere între mai multe țări' },
  ],
  intrebari: [
    { q: 'Ce s-a întâmplat în decembrie 1989?', r: 'Revoluția: oamenii au cerut libertate, iar regimul comunist a căzut.' },
    { q: 'În ce ani a intrat România în NATO și în Uniunea Europeană?', r: 'În NATO în 2004, în Uniunea Europeană în 2007.' },
    { q: 'Numește două libertăți câștigate după 1989.', r: 'De exemplu: libertatea de a spune ce gândești și de a călători.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Decembrie o mie nouă sute optzeci și nouă: libertatea. Două mii patru: NATO. Două mii șapte: Uniunea Europeană.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('În ce an a intrat România în Uniunea Europeană?', null, 2007, [2004, 1990], 'Pe întâi ianuarie două mii șapte.'),
    e('În ce oraș a început Revoluția din 1989?', 'În ce oraș a început Revoluția din o mie nouă sute optzeci și nouă?', 'Timișoara', ['Sibiu', 'Iași'], 'Totul a început la Timișoara.'),
    e('Ce culoare are steagul Uniunii Europene?', null, 'albastru, cu stele galbene', ['verde, cu stele albe', 'roșu, cu o cruce'], 'Douăsprezece stele galbene, pe fond albastru.'),
    e('Câte partide conduceau țara în regimul comunist?', null, 'unul singur', ['două', 'zece'], 'Partidul comunist conducea totul.'),
    // mediu
    e('În ce an au avut loc primele alegeri libere?', null, 1990, [2007, 1947], 'Primele alegeri libere au fost în mai o mie nouă sute nouăzeci.'),
    e('Ce este Constituția?', null, 'legea cea mai importantă a țării', ['un ziar', 'un monument'], 'Constituția din o mie nouă sute nouăzeci și unu spune cum e condusă țara și care sunt drepturile oamenilor.'),
    e('Ce s-a întâmplat cu regele, la sfârșitul anului 1947?', 'Ce s-a întâmplat cu regele, la sfârșitul anului o mie nouă sute patruzeci și șapte?', 'a fost obligat să renunțe la tron', ['a devenit președinte', 'a unit țara'], 'Regele Mihai a fost obligat să renunțe la tron, iar România a devenit republică.'),
    e('Ce oraș a fost capitală culturală europeană în 2007?', 'Ce oraș a fost capitală culturală europeană în două mii șapte?', 'Sibiu', ['Suceava', 'Vaslui'], 'Sibiul a fost capitală culturală europeană în două mii șapte.'),
    e('Ce zi a devenit, în 1990, Ziua Națională a României?', 'Ce zi a devenit, în o mie nouă sute nouăzeci, Ziua Națională a României?', 'întâi decembrie', ['douăzeci și doi decembrie', 'întâi ianuarie'], 'Întâi decembrie, în amintirea Marii Uniri.'),
    e('Ce este NATO?', null, 'o alianță de apărare', ['o monedă', 'un oraș'], 'În NATO, țările promit să se apere una pe alta.'),
    // de gândire
    e('Cine este o sursă orală despre viața dinainte de 1989?', 'Cine este o sursă orală despre viața dinainte de o mie nouă sute optzeci și nouă?', 'bunicii, care au trăit atunci', ['un joc pe calculator', 'un desen animat'], 'Amintirile celor care au trăit atunci sunt surse orale.'),
    e('În Uniunea Europeană, România își păstrează limba și steagul?', null, 'da', ['nu, toate țările au aceeași limbă', 'nu, toate au același steag'], 'Fiecare țară își păstrează limba, steagul și imnul.'),
    e('Cu ce an a început mileniul al III-lea?', 'Cu ce an a început mileniul al treilea?', 2001, [2000, 1999], 'Anul două mii încheie mileniul al doilea.'),
    e('Câți ani a durat regimul comunist (1947 – 1989)?', 'Câți ani a durat regimul comunist, de la o mie nouă sute patruzeci și șapte până la o mie nouă sute optzeci și nouă?', 42, [24, 100], 'O mie nouă sute optzeci și nouă minus o mie nouă sute patruzeci și șapte fac patruzeci și doi.'),
  ];
}
