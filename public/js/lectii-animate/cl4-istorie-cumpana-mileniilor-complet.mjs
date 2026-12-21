// Istorie, clasa a IV-a (varianta Completă): România la cumpăna dintre milenii, pe larg. Cumpăna = trecerea de la un
// mileniu la altul (2000 încheie mileniul al II-lea, 2001 îl începe pe al III-lea); regimul comunist (aproape o jumătate de
// secol): un singur partid, fără libertatea cuvântului și a călătoriilor, anii grei de dinainte de 1989 (cozi, frig,
// curent oprit, televizor câteva ore); decembrie 1989: Timișoara, apoi București, oamenii cer libertate, regimul cade;
// democrația: alegerile libere din mai 1990, Constituția din 1991, presa liberă, 1 Decembrie devine Ziua Națională;
// calculatoare, telefoane mobile, internet; NATO (2004), Uniunea Europeană (1 ianuarie 2007), steagul cu 12 stele, Sibiu –
// capitală culturală europeană (2007); exersăm: axa 1985 – 2010, intervale; capcane: anul 2000 nu începe mileniul,
// NATO ≠ UE, UE nu e o singură țară; aplicăm: interviul cu părinții și bunicii (sursă orală). Fără descrierea violențelor
// și fără nume de oameni politici în viață. Varianta De bază: cl4-istorie-cumpana-mileniilor. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-cumpana-mileniilor-complet', baza: 'cl4-istorie-cumpana-mileniilor', titlu: 'România la cumpăna dintre milenii', icon: '🇪🇺', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-cumpana-mileniilor'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim
const START = [ob('s1', '⏳', 'mileniul al II-lea', 170, 140, 90), { k: 's2', w: '➜', x: 312, y: 140, m: 40, c: '#86efac' }, ob('s3', '🚀', 'mileniul al III-lea', 460, 140, 90), et('s4', '2000 încheie un mileniu, 2001 începe altul', 312, 290, '#fde68a', 19)];

// Descoperim
const COMUNISM = [ob('c1', '🤐', 'nu puteai spune liber ce gândești', 112, 130, 80), ob('c2', '🚫', 'nu puteai călători liber', 312, 130, 80), ob('c3', '📰', 'ziarele scriau doar ce voia partidul', 512, 130, 80), et('c4', 'regimul comunist: un singur partid conducea totul', 312, 290, '#fecaca', 18)];
const BUNICI = [ob('b1', '🛒', 'cozi la alimente', 112, 130, 80), ob('b2', '🥶', 'frig în case iarna', 312, 130, 80), ob('b3', '📺', 'televizor: câteva ore pe zi', 512, 130, 80), et('b4', 'anii grei de dinainte de 1989', 312, 290, '#fffbea', 20)];
const DEC89 = [ob('d1', '🏙️', 'Timișoara, apoi București', 170, 130, 90), ob('d2', '🗣️', 'oamenii cer libertate', 460, 130, 90), et('d3', 'decembrie 1989: cade regimul comunist', 312, 290, '#fde68a', 20)];
const DEMOCRATIE = [ob('l1', '🗳️', 'alegeri libere, mai 1990', 112, 130, 80), ob('l2', '📜', 'Constituția, 1991', 312, 130, 80), ob('l3', '📰', 'presă liberă', 512, 130, 80), et('l4', 'DEMOCRAȚIE: oamenii își aleg conducătorii', 312, 290, '#bbf7d0', 19)];
const ZIUA = [ob('z1', '🇷🇴', '1 Decembrie: Ziua Națională', 312, 140, 110), et('z2', 'aleasă în 1990, în amintirea Marii Uniri', 312, 290, '#fde68a', 20)];
const NOU = [ob('t1', '📱', 'telefoane mobile', 112, 130, 80), ob('t2', '💻', 'calculatoare', 312, 130, 80), ob('t3', '🌐', 'internet', 512, 130, 80), et('t4', 'lucruri noi la cumpăna mileniilor', 312, 290, '#fffbea', 20)];
const NATO = [ob('n1', '🛡️', 'NATO', 170, 130, 100), ob('n2', '🤝', 'țările se apără una pe alta', 460, 130, 90), et('n3', '2004: România intră în NATO', 312, 290, '#bfdbfe', 21)];
const UE = [ob('u1', '🇪🇺', 'steagul: 12 stele galbene pe albastru', 170, 130, 100), ob('u2', '🎒', 'călătorim, învățăm, lucrăm împreună', 460, 130, 90), et('u3', '1 ianuarie 2007: România intră în UE', 312, 290, '#bfdbfe', 20)];
const SIBIU = [ob('i1', '🏛️', 'Sibiu', 170, 130, 100), ob('i2', '🎭', 'capitală culturală europeană', 460, 130, 90), et('i3', '2007: Europa vine la Sibiu', 312, 290, '#fffbea', 21)];

// Exersăm: axa 1985 – 2010, pas de cinci ani
const X1 = 40, P1 = 110, x1 = (an) => Math.round(X1 + ((an - 1985) / 5) * P1);
const AXA = { k: 'axa', img: axaImg(['1985', '1990', '1995', '2000', '2005', '2010'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const A89 = (l = false) => pe('a89', '🗣️', '1989', x1(1989) - 6, l), A90 = (l = false) => pe('a90', '🗳️', '1990', x1(1990) + 14, l, 150), A01 = (l = false) => pe('a01', '🚀', '2001', x1(2001), l), A04 = (l = false) => pe('a04', '🛡️', '2004', x1(2004) - 6, l), A07 = (l = false) => pe('a07', '🇪🇺', '2007', x1(2007) + 8, l, 150);
const LEG = [et('l5', '1989: libertatea', 470, 36, '#fffbea', 15), et('l6', '1990: primele alegeri libere', 470, 70, '#fffbea', 15), et('l7', '2001: începe mileniul al III-lea', 170, 36, '#fffbea', 15), et('l8', '2004: NATO; 2007: UE', 170, 70, '#fffbea', 15)];

// Capcane și Aplicăm
const DOUA = [et('o1', 'NATO: țările se apără împreună', 312, 100, '#bfdbfe', 20), et('o2', 'UE: țările lucrează și trăiesc împreună', 312, 170, '#bbf7d0', 20), et('o3', 'două lucruri diferite', 312, 270, '#fecaca', 22)];
const FIECARE = [ob('f1', '🇷🇴', 'limba română, tricolorul', 170, 130, 90), ob('f2', '🇪🇺', 'și steagul european', 460, 130, 90), et('f3', 'în UE, fiecare țară își păstrează limba și steagul', 312, 290, '#fffbea', 18)];
const INTERVIU = [ob('v1', '🎤', 'Cum era școala ta?', 112, 130, 80), ob('v2', '📺', 'Ce emisiuni erau?', 312, 130, 80), ob('v3', '✈️', 'Unde puteai călători?', 512, 130, 80), et('v4', 'interviu cu părinții și bunicii: o sursă orală', 312, 290, '#bbf7d0', 18)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi ajungem foarte aproape de zilele noastre: la cumpăna dintre milenii. Este vremea în care s-au născut și au crescut părinții tăi, iar bunicii au trăit-o pe deplin.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă cumpănă?' },
  { c: 'B', poza: 'arata', t: 'O cumpănă este un hotar, o trecere. Mileniul al doilea s-a încheiat cu anul două mii, iar al treilea a început în două mii unu. Anii din jurul acestei treceri sunt cumpăna dintre milenii. Pentru România, au fost ani cu schimbări foarte mari.', s: { obiecte: START } },
  { c: 'B', q: { text: 'Cu ce an s-a încheiat mileniul al II-lea?', rostit: 'Cu ce an s-a încheiat mileniul al doilea?', var: [2000, 2001, 1999], corect: 2000, bine: 'Corect! Anul două mii încheie mileniul al doilea, iar două mii unu îl începe pe al treilea.', rau: 'Anii terminați în zerouri încheie un secol sau un mileniu. Mileniul al doilea s-a încheiat cu anul două mii.' }, s: { obiecte: START } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Timp de aproape o jumătate de secol, până în o mie nouă sute optzeci și nouă, România a avut un regim comunist. Un singur partid conducea totul. Oamenii nu puteau spune liber ce gândesc, nu puteau călători liber, iar ziarele scriau doar ce voia partidul.', s: { obiecte: COMUNISM } },
  { c: 'B', poza: 'arata', t: 'În ultimii ani dinainte de o mie nouă sute optzeci și nouă, viața a fost foarte grea. Oamenii stăteau la cozi lungi pentru alimente, iarna era frig în case, seara se oprea des curentul, iar televizorul avea program doar câteva ore pe zi.', s: { obiecte: BUNICI } },
  { c: 'B', q: { text: 'Ce scriau ziarele în regimul comunist?', var: ['doar ce voia partidul', 'tot ce voiau jurnaliștii', 'nimic, nu existau ziare'], corect: 'doar ce voia partidul', bine: 'Corect! Presa nu era liberă: scria doar ce voia partidul.', rau: 'Ziare existau, dar nu erau libere. Scriau doar ce voia partidul.' }, s: { obiecte: COMUNISM } },
  { c: 'B', poza: 'arata', t: 'În decembrie o mie nouă sute optzeci și nouă, oamenii nu au mai suportat. Au ieșit în stradă, întâi la Timișoara, apoi la București și în multe alte orașe, și au cerut libertate, cu mult curaj. Pe douăzeci și doi decembrie, regimul comunist a căzut. Acele zile se numesc Revoluția din decembrie o mie nouă sute optzeci și nouă.', s: { obiecte: DEC89 } },
  { c: 'B', poza: 'arata', t: 'A început vremea democrației. În mai o mie nouă sute nouăzeci au avut loc primele alegeri libere, cu mai multe partide. În o mie nouă sute nouăzeci și unu, oamenii au votat o nouă Constituție, legea cea mai importantă a țării. Presa a devenit liberă.', s: { obiecte: DEMOCRATIE } },
  { c: 'B', poza: 'arata', t: 'Tot în o mie nouă sute nouăzeci, întâi decembrie a fost aleasă Ziua Națională a României, în amintirea Marii Uniri.', s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'Ce este Constituția?', var: ['legea cea mai importantă a țării', 'un ziar', 'o sărbătoare'], corect: 'legea cea mai importantă a țării', bine: 'Bravo! Constituția cuprinde regulile de bază ale țării și drepturile oamenilor.', rau: 'Constituția este legea cea mai importantă a țării, cu regulile de bază și drepturile oamenilor.' }, s: { obiecte: cu(DEMOCRATIE, 'l2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În anii de după o mie nouă sute nouăzeci au intrat în casele oamenilor calculatoarele, telefoanele mobile și internetul. Viața s-a schimbat mai repede ca oricând.', s: { obiecte: NOU } },
  { c: 'B', poza: 'arata', t: 'În două mii patru, România a intrat în NATO, o alianță de apărare. Țările din NATO au promis să se apere una pe alta, dacă una dintre ele este atacată.', s: { obiecte: NATO } },
  { c: 'B', poza: 'arata', t: 'Pe întâi ianuarie două mii șapte, România a intrat în Uniunea Europeană, o mare familie de țări europene care lucrează împreună. Steagul ei este albastru, cu douăsprezece stele galbene așezate în cerc.', s: { obiecte: UE } },
  { c: 'B', poza: 'arata', t: 'Tot în două mii șapte, orașul Sibiu a fost capitală culturală europeană. Oameni din toată Europa au venit la spectacole, concerte și expoziții.', s: { obiecte: SIBIU } },
  { c: 'B', q: { text: 'Câte stele are steagul Uniunii Europene?', var: [12, 27, 5], corect: 12, bine: 'Corect! Douăsprezece stele galbene, așezate în cerc, pe fond albastru.', rau: 'Steagul Uniunii Europene are douăsprezece stele galbene, așezate în cerc.' }, s: { obiecte: cu(UE, 'u1', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Așezăm pe axa timpului, cu pasul de cinci ani. Întâi decembrie o mie nouă sute optzeci și nouă, apoi alegerile libere din o mie nouă sute nouăzeci.', s: { obiecte: [AXA, ...A89(true), ...A90(true), ...LEG.slice(0, 2)] } },
  { c: 'C', poza: 'gandeste', t: 'Adaug începutul mileniului al treilea, în două mii unu, NATO, în două mii patru, și Uniunea Europeană, în două mii șapte.', s: { obiecte: [AXA, ...A89(), ...A90(), ...A01(true), ...A04(true), ...A07(true), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la Revoluție (1989) până la intrarea în UE (2007)?', rostit: 'Câți ani au trecut de la Revoluție, în o mie nouă sute optzeci și nouă, până la intrarea în Uniunea Europeană, în două mii șapte?', var: [18, 8, 28], corect: 18, bine: 'Bravo! Două mii șapte minus o mie nouă sute optzeci și nouă fac optsprezece ani.', rau: 'Scădem: două mii șapte minus o mie nouă sute optzeci și nouă fac optsprezece ani.' }, s: { obiecte: [AXA, ...A89(true), ...A90(), ...A01(), ...A04(), ...A07(true), ...LEG] } },
  { c: 'B', q: { text: 'Ce s-a întâmplat întâi?', var: ['intrarea în NATO', 'intrarea în Uniunea Europeană'], corect: 'intrarea în NATO', bine: 'Corect! NATO în două mii patru, Uniunea Europeană în două mii șapte.', rau: 'Pe axă, NATO stă la stânga: două mii patru. Uniunea Europeană vine în două mii șapte.' }, s: { obiecte: [AXA, ...A89(), ...A90(), ...A01(), ...A04(true), ...A07(), ...LEG] } },
  { c: 'B', q: { text: 'Anul 1989 face parte din secolul:', rostit: 'Anul o mie nouă sute optzeci și nouă face parte din secolul:', var: ['al douăzecilea', 'al douăzeci și unulea', 'al nouăsprezecelea'], corect: 'al douăzecilea', bine: 'Bravo! Secolul al douăzecilea cuprinde anii de la o mie nouă sute unu la două mii.', rau: 'Tăiem ultimele două cifre: rămâne nouăsprezece. Adunăm unu: secolul al douăzecilea.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: mulți au sărbătorit noul mileniu la intrarea în anul două mii. Dar, la socoteală, mileniul al treilea a început în două mii unu. Anul două mii încheie mileniul al doilea.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: NATO și Uniunea Europeană nu sunt același lucru. În NATO, țările se apără împreună. În Uniunea Europeană, țările lucrează și trăiesc împreună: comerț, școli, călătorii.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Organizația în care țările promit să se apere una pe alta este:', var: ['NATO', 'Uniunea Europeană'], corect: 'NATO', bine: 'Corect! NATO este o alianță de apărare.', rau: 'Uniunea Europeană e despre colaborare și viață împreună. Alianța de apărare este NATO.' }, s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Uniunea Europeană nu este o singură țară. Fiecare țară își păstrează limba, tricolorul sau steagul ei și guvernul ei. Noi rămânem români, dar suntem și cetățeni europeni.', s: { obiecte: FIECARE } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Pentru vremea aceasta, cea mai bună sursă stă chiar lângă tine: părinții și bunicii. Fă un interviu! Întreabă-i cum era școala lor, ce emisiuni erau la televizor, unde puteau călători. Notează răspunsurile: aceasta este o sursă orală.', s: { obiecte: INTERVIU } },
  { c: 'C', poza: 'bucuros', t: 'Bunica mi-a povestit că, înainte de o mie nouă sute optzeci și nouă, nu putea pleca nici în excursie în altă țară. Acum vine cu noi peste tot!' },
  { c: 'B', q: { text: 'Care este o întrebare bună pentru interviul cu bunicii?', var: ['Cum era școala pe vremea ta?', 'Câți bani ai?', 'De ce ești bătrân?'], corect: 'Cum era școala pe vremea ta?', bine: 'Foarte bine! O întrebare politicoasă, care te ajută să afli cum era viața atunci.', rau: 'Întrebările despre bani sau vârstă nu sunt politicoase. Întreabă despre viața de atunci, de exemplu despre școală.' }, s: { obiecte: INTERVIU } },
  { c: 'B', poza: 'arata', t: 'Amintește-ți: libertatea pe care o avem azi, de a spune ce gândim și de a călători, nu a existat mereu. De aceea e important să o prețuim și să o păstrăm.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre România la cumpăna dintre milenii.', s: { obiecte: [], card: { titlu: '⭐ România la cumpăna dintre milenii', randuri: ['Înainte de 1989: regimul comunist, fără libertate.', 'Decembrie 1989: oamenii cer libertate; regimul cade.', '1990: alegeri libere; 1991: Constituția; presa liberă.', '2004: NATO. 1 ianuarie 2007: Uniunea Europeană.', 'Mileniul al treilea a început în 2001.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Decembrie o mie nouă sute optzeci și nouă: libertatea. Două mii patru: NATO. Două mii șapte: Uniunea Europeană.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('În ce an a intrat România în Uniunea Europeană?', null, 2007, [2004, 1990], 'Pe întâi ianuarie două mii șapte.'),
    b('În ce oraș au ieșit primii oameni în stradă, în decembrie 1989?', 'În ce oraș au ieșit primii oameni în stradă, în decembrie o mie nouă sute optzeci și nouă?', 'Timișoara', ['Sibiu', 'Iași'], 'Totul a început la Timișoara.'),
    b('Ce culoare are steagul Uniunii Europene?', null, 'albastru, cu stele galbene', ['verde, cu stele albe', 'roșu, cu o cruce'], 'Douăsprezece stele galbene, pe fond albastru.'),
    // mediu
    e('În ce an au avut loc primele alegeri libere?', null, 1990, [2007, 1918], 'Primele alegeri libere au fost în mai o mie nouă sute nouăzeci.'),
    e('Ce oraș a fost capitală culturală europeană în 2007?', 'Ce oraș a fost capitală culturală europeană în două mii șapte?', 'Sibiu', ['Suceava', 'Vaslui'], 'Sibiul a fost capitală culturală europeană în două mii șapte.'),
    e('Ce este NATO?', null, 'o alianță de apărare', ['o monedă', 'un oraș'], 'În NATO, țările promit să se apere una pe alta.'),
    // de gândire
    e('Cine este o sursă orală despre viața dinainte de 1989?', 'Cine este o sursă orală despre viața dinainte de o mie nouă sute optzeci și nouă?', 'bunicii, care au trăit atunci', ['un joc pe calculator', 'un desen animat'], 'Amintirile celor care au trăit atunci sunt surse orale.'),
    e('În Uniunea Europeană, România își păstrează limba și steagul?', null, 'da', ['nu, toate țările au aceeași limbă', 'nu, toate au același steag'], 'Fiecare țară își păstrează limba, steagul și guvernul.'),
  ];
}
