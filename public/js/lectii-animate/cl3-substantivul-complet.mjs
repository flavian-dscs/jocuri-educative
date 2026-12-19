// Limba și literatura română, clasa a III-a (varianta Completă): substantivul – definiția (partea de vorbire care
// denumește ființe, lucruri, fenomene ale naturii); îl găsim cu întrebările cine? / ce? și cu proba un / o;
// felul substantivelor: comune și proprii (literă mare, perechea comun – propriu: orașul Brașov); numărul
// (singular, plural); capcane: același cuvânt ca verb (ploaie – plouă), zilele și lunile se scriu cu literă mică,
// numele din mai multe cuvinte (Marea Neagră); aplicăm: biletul fără substantive, adresa de pe plic.
// Genul și numărul pe larg sunt în cl3-genul și cl3-numarul. Text original: „Pe Ceahlău”, de Bipo. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-substantivul-complet', baza: 'cl3-substantivul', titlu: 'Substantivul: numele tuturor lucrurilor', icon: '📛', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, programa: ['3-romana-substantivul'], joc: '/games/academia-cuvintelor/' };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const SCENA = rand([['bc', '🪑', 'banca'], ['gh', '🎒', 'ghiozdanul'], ['co', '🧒', 'colegii'], ['in', '👩‍🏫', 'învățătoarea']], 170, { m: 80 });
const CAT = [
  { k: 'def', w: 'Substantivul denumește:', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 45 },
  { k: 'h1', w: 'ființe', box: true, bg: '#bbf7d0', m: 22, x: 110, y: 115 },
  { k: 'h2', w: 'lucruri', box: true, bg: '#fde68a', m: 22, x: 312, y: 115 },
  { k: 'h3', w: 'fenomene ale naturii', box: true, bg: '#e0f2fe', m: 18, x: 514, y: 115 },
];
const FIINTE = coloanaCuv([['f1', '👩 mama'], ['f2', '🧒 elev'], ['f3', '🐺 lup'], ['f4', '🐝 albină']], 180, { m: 20 }, 54, 110);
const LUCRURI = coloanaCuv([['l1', '📒 caiet'], ['l2', '🚲 bicicletă'], ['l3', '🏠 casă'], ['l4', '✏️ creion']], 180, { m: 20 }, 54, 312);
const FENOMENE = coloanaCuv([['n1', '🌧️ ploaie'], ['n2', '❄️ ninsoare'], ['n3', '⚡ fulger'], ['n4', '🌈 curcubeu']], 180, { m: 20 }, 54, 514);
const TOATE = [...CAT, ...FIINTE, ...LUCRURI, ...FENOMENE];

const PROBA = [
  { k: 'pr1', w: 'cine? → ființe', box: true, bg: '#bbf7d0', m: 24, x: 170, y: 70 },
  { k: 'pr2', w: 'ce? → lucruri, fenomene', box: true, bg: '#fde68a', m: 24, x: 454, y: 70 },
  { k: 'pr3', w: 'Proba: putem spune un sau o înainte.', box: true, m: 22, x: 312, y: 180 },
  { k: 'pr4', w: 'un caiet · o albină · o ploaie', box: true, bg: '#e0f2fe', m: 24, x: 312, y: 260 },
  { k: 'pr5', w: 'un frumos? ✗   un aleargă? ✗', m: 22, c: '#fecaca', x: 312, y: 340 },
];
const FULGER = [
  { k: 'p', w: 'Fulgerul a luminat cerul.', box: true, m: 30, x: 312, y: 80 },
  { k: 'a1', w: 'Ce a luminat? fulgerul', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 200 },
  { k: 'a2', w: 'Ce a luminat fulgerul? cerul', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 280 },
];
const PERECHI = [
  { k: 'hc', w: 'comune', box: true, bg: '#fde68a', m: 24, x: 170, y: 45 },
  { k: 'hp', w: 'proprii', box: true, bg: '#bbf7d0', m: 24, x: 454, y: 45 },
  ...coloanaCuv([['c1', 'oraș'], ['c2', 'râu'], ['c3', 'câine'], ['c4', 'munte']], 115, { m: 22 }, 70, 170),
];
const PROPRII = coloanaCuv([['q1', 'Brașov'], ['q2', 'Mureș'], ['q3', 'Grivei'], ['q4', 'Ceahlău']], 115, { m: 22, bg: '#dcfce7' }, 70, 454);
const NUMAR = [
  { k: 'ns', w: 'singular: unul', box: true, bg: '#bfdbfe', m: 24, x: 170, y: 70 },
  { k: 'np', w: 'plural: mai mulți', box: true, bg: '#fbcfe8', m: 24, x: 454, y: 70 },
  ...coloanaCuv([['s1', 'un munte'], ['s2', 'o carte'], ['s3', 'un elev']], 150, { m: 22 }, 70, 170),
  ...coloanaCuv([['p1', 'doi munți'], ['p2', 'două cărți'], ['p3', 'trei elevi']], 150, { m: 22 }, 70, 454),
];
const TEXT = [
  { k: 'titlu', w: 'Pe Ceahlău', x: 312, y: 40, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Irina a urcat cu bunicul pe muntele Ceahlău.'],
    ['r1', 'Pe potecă, au văzut o veveriță roșcată.'],
    ['r2', 'Deodată, a început ploaia, iar tunetul a bubuit.'],
    ['r3', 'S-au adăpostit în cabana Dochia și au băut ceai.'],
  ], 110, { m: 19 }, 66),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const DUBLU = (k1, w1, k2, w2) => [
  { k: 'd1', w: w1, box: true, bg: '#bbf7d0', m: 24, x: 312, y: 110 },
  { k: 'd1l', w: k1, m: 18, c: '#bbf7d0', x: 312, y: 160 },
  { k: 'd2', w: w2, box: true, bg: '#fecaca', m: 24, x: 312, y: 250 },
  { k: 'd2l', w: k2, m: 18, c: '#fecaca', x: 312, y: 300 },
];
const BILET = [
  { k: 'b0', e: '📝', m: 60, x: 312, y: 50 },
  { k: 'b1', w: '▢ a plecat la ▢ cu ▢.', box: true, bg: '#fecaca', m: 26, x: 312, y: 150 },
  { k: 'b2', w: 'Mama a plecat la piață cu Ionel.', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 260 },
];
const PLIC = [
  { k: 'pl', e: '✉️', m: 70, x: 312, y: 55 },
  ...coloanaCuv([['a1', 'Către: Ana Popescu'], ['a2', 'strada Florilor nr. 7'], ['a3', 'orașul Cluj-Napoca']], 150, { m: 24, bg: '#fef9c3' }, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg despre substantiv, cea mai mare familie de cuvinte. Fără substantive, n-am putea numi nimic din jurul nostru.' },
  { c: 'C', poza: 'gandeste', t: 'Adică orice nume este un substantiv?' },
  { c: 'B', poza: 'arata', t: 'Aproape! Gândește-te la clasa ta: banca, ghiozdanul, colegii, învățătoarea. Toate aceste cuvinte sunt nume. Toate sunt substantive.', s: { obiecte: SCENA } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată definiția. Substantivul este partea de vorbire care denumește ființe, lucruri și fenomene ale naturii. Le luăm pe rând.', s: { obiecte: CAT } },
  { c: 'B', poza: 'arata', t: 'Ființele sunt oamenii și animalele: mama, elev, lup, albină. Ele trăiesc, se mișcă, cresc.', s: { obiecte: [...CAT, ...FIINTE] } },
  { c: 'B', poza: 'arata', t: 'Lucrurile sunt obiectele din jurul nostru: caiet, bicicletă, casă, creion. Le putem atinge și folosi.', s: { obiecte: [...CAT, ...FIINTE, ...LUCRURI] } },
  { c: 'B', poza: 'arata', t: 'Fenomenele naturii sunt lucrurile care se petrec în natură: ploaie, ninsoare, fulger, curcubeu.', s: { obiecte: TOATE } },
  { c: 'B', q: { text: 'Ce denumește substantivul grindină?', rostit: null, var: ['un fenomen al naturii', 'o ființă', 'un lucru'], corect: 'un fenomen al naturii', bine: 'Bravo! Grindina cade din cer, ca ploaia și ninsoarea. Este un fenomen al naturii.', rau: 'Grindina se petrece în natură, ca ploaia sau ninsoarea. Deci denumește un fenomen al naturii.' } },
  { c: 'B', poza: 'arata', t: 'Cum recunoaștem un substantiv? Pentru ființe întrebăm cine? Pentru lucruri și fenomene întrebăm ce? Și mai avem o probă: înaintea lui putem spune un sau o.', s: { obiecte: PROBA } },
  { c: 'B', poza: 'arata', t: 'Proba merge doar la substantive. Spunem un caiet, o ploaie. Dar nu putem spune un frumos sau un aleargă: acelea nu sunt substantive.', s: { obiecte: cu(PROBA, 'pr5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum într-o propoziție: Fulgerul a luminat cerul. Ce a luminat? Fulgerul. Ce a luminat fulgerul? Cerul. Avem două substantive.', s: { obiecte: FULGER } },
  { c: 'B', q: { text: 'Care sunt substantivele? Albina zboară peste grădină.', rostit: 'Care sunt substantivele din propoziția: Albina zboară peste grădină?', var: ['albina, grădină', 'zboară, peste', 'albina, zboară'], corect: 'albina, grădină', bine: 'Corect! Cine zboară? Albina. Peste ce? Peste grădină. Zboară arată o acțiune, nu un nume.', rau: 'Întrebăm: cine zboară? Albina. Peste ce zboară? Peste grădină. Albina și grădină sunt substantivele.' }, s: { obiecte: [{ k: 'p', w: 'Albina zboară peste grădină.', box: true, m: 30, x: 312, y: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Substantivele sunt de două feluri. Cele comune denumesc toate ființele sau lucrurile de același fel: oraș, râu, câine, munte. Se scriu cu literă mică, în afară de începutul propoziției.', s: { obiecte: PERECHI } },
  { c: 'B', poza: 'arata', t: 'Cele proprii sunt numele unei singure ființe sau al unui singur lucru, ca să-l deosebim de celelalte: Brașov, Mureș, Grivei, Ceahlău. Se scriu mereu cu literă mare.', s: { obiecte: [...PERECHI, ...PROPRII.map((o) => ({ ...o, lumina: true }))] } },
  { c: 'B', poza: 'arata', t: 'Vezi perechile? Sunt multe orașe, dar unul singur se numește Brașov. Sunt mulți câini, dar al nostru se numește Grivei.', s: { obiecte: [...PERECHI, ...PROPRII] } },
  { c: 'B', q: { text: 'Care substantiv este propriu?', rostit: null, var: ['Dunărea', 'fluviul', 'apa'], corect: 'Dunărea', bine: 'Bravo! Sunt multe fluvii, dar unul singur se numește Dunărea. De aceea îl scriem cu literă mare.', rau: 'Fluviul și apa sunt substantive comune. Dunărea este numele unui singur fluviu, deci este substantiv propriu.' } },
  { c: 'B', poza: 'arata', t: 'Substantivul are și număr. La singular denumește unul singur: un munte. La plural denumește mai mulți: doi munți. Despre număr și gen avem și lecții separate.', s: { obiecte: NUMAR } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum căutăm împreună substantivele într-un text. Se numește Pe Ceahlău. Irina a urcat cu bunicul pe muntele Ceahlău. Pe potecă, au văzut o veveriță roșcată.', s: { obiecte: lumina(['r0', 'r1']) } },
  { c: 'B', poza: 'arata', t: 'Deodată, a început ploaia, iar tunetul a bubuit. S-au adăpostit în cabana Dochia și au băut ceai. Spune-mi tu: care sunt substantivele din primul rând?', s: { obiecte: lumina(['r2', 'r3']) } },
  { c: 'C', poza: 'gandeste', t: 'Irina, muntele și Ceahlău!' },
  { c: 'B', poza: 'arata', t: 'Bine, dar ai uitat unul. Cu cine a urcat Irina? Cu bunicul. Bunicul denumește o ființă, deci și el este substantiv. În primul rând sunt patru substantive.', s: { obiecte: lumina('r0') } },
  { c: 'B', q: { text: 'Care sunt substantivele proprii din tot textul?', rostit: null, var: ['Irina, Ceahlău, Dochia', 'Irina, bunicul, ploaia', 'muntele, cabana, ceai'], corect: 'Irina, Ceahlău, Dochia', bine: 'Perfect! Irina e numele unei fete, Ceahlău al unui munte, Dochia al unei cabane. Toate au literă mare.', rau: 'Căutăm numele scrise cu literă mare: Irina, Ceahlău și Dochia. Ele numesc o singură fată, un singur munte, o singură cabană.' }, s: { obiecte: lumina(['r0', 'r3']) } },
  { c: 'B', q: { text: 'Ce denumește substantivul tunetul?', rostit: null, var: ['un fenomen al naturii', 'o ființă', 'un lucru'], corect: 'un fenomen al naturii', bine: 'Corect! Tunetul se aude în timpul furtunii. Este un fenomen al naturii, ca fulgerul și ploaia.', rau: 'Tunetul se petrece în natură, în timpul furtunii. Este un fenomen al naturii.' }, s: { obiecte: lumina('r2') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cuvintele din aceeași familie pot fi substantive sau verbe. Ploaia a început: ploaia este substantiv. Plouă tare: plouă arată o acțiune, deci este verb.', s: { obiecte: DUBLU('substantiv: ce a început?', 'Ploaia a început.', 'verb: ce face?', 'Plouă tare.') } },
  { c: 'B', q: { text: 'Care cuvânt este substantiv?', rostit: null, var: ['zborul', 'zboară', 'zburăm'], corect: 'zborul', bine: 'Bravo! Putem spune un zbor. Zboară și zburăm arată acțiuni, deci sunt verbe.', rau: 'Facem proba: un zbor, se poate. Un zboară, nu se poate. Zborul este substantivul.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zilele săptămânii și lunile anului sunt substantive comune. În mijlocul propoziției le scriem cu literă mică: Ne vedem marți, în luna mai.', s: { obiecte: [{ k: 'zi', e: '📅', m: 80, x: 312, y: 90 }, { k: 'zz', w: 'Ne vedem marți, în luna mai.', box: true, m: 28, x: 312, y: 230 }, { k: 'zl', w: 'luni · marți · ianuarie · mai', m: 22, c: '#fde68a', x: 312, y: 320 }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: unele nume proprii au mai multe cuvinte. Atunci fiecare cuvânt al numelui are literă mare: Marea Neagră, Piatra Craiului. Dar în muntele Ceahlău, muntele rămâne substantiv comun, cu literă mică.', s: { obiecte: coloanaCuv([['m1', 'Marea Neagră'], ['m2', 'Piatra Craiului'], ['m3', 'muntele Ceahlău']], 90, { m: 28, bg: '#dcfce7' }, 95) } },
  { c: 'B', q: { text: 'Care cuvânt se scrie cu literă mică în mijlocul propoziției?', rostit: null, var: ['ianuarie', 'Brașov', 'Dunărea'], corect: 'ianuarie', bine: 'Corect! Lunile anului sunt substantive comune. Brașov și Dunărea sunt proprii, cu literă mare.', rau: 'Brașov și Dunărea sunt nume proprii. Ianuarie este o lună a anului, substantiv comun, deci cu literă mică.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Substantivele duc cel mai mult înțeles. Uite un bilet din care lipsesc substantivele: a plecat la, cu. Nu înțelegem nimic! Cu ele, totul e clar: Mama a plecat la piață cu Ionel.', s: { obiecte: BILET } },
  { c: 'C', poza: 'bucuros', t: 'Fără substantive nu știi cine a plecat, unde și cu cine!' },
  { c: 'B', poza: 'arata', t: 'Și când scrii o adresă pe plic, folosești substantive proprii, cu literă mare: Ana Popescu, Florilor, Cluj-Napoca. Strada și orașul sunt comune, deci cu literă mică.', s: { obiecte: PLIC } },
  { c: 'B', q: { text: 'Ce fel de substantiv este Cluj-Napoca?', rostit: null, var: ['propriu', 'comun'], corect: 'propriu', bine: 'Bravo! Este numele unui singur oraș. Se scrie cu literă mare, chiar și după cratimă.', rau: 'Cluj-Napoca este numele unui singur oraș, deci este substantiv propriu, scris cu literă mare.' }, s: { obiecte: cu(PLIC, 'a3', { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce este substantivul.', s: { obiecte: [], card: { titlu: '⭐ Substantivul', randuri: ['Denumește ființe, lucruri, fenomene ale naturii.', 'Îl găsim cu întrebările cine? sau ce?', 'Comune: oraș, râu. Proprii: Brașov, Mureș.', 'Substantivele proprii se scriu cu literă mare.', 'Are număr: singular sau plural.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Substantivul este numele unei ființe, al unui lucru sau al unui fenomen al naturii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Care cuvânt este substantiv?', null, 'fereastră', ['deschide', 'larg']),
    b('Ce denumește substantivul ninsoare?', null, 'un fenomen al naturii', ['o ființă', 'un lucru']),
    b('Câte substantive sunt? „Copilul hrănește porumbeii.”', 'Câte substantive sunt în propoziția: Copilul hrănește porumbeii?', 2, [1, 3], 'Cine hrănește? Copilul. Pe cine hrănește? Porumbeii.'),
    // mediu
    e('Care substantiv este propriu?', null, 'Siret', ['râu', 'apă'], 'Substantivul propriu este numele unei singure ființe sau al unui singur lucru.'),
    e('Ce fel de substantiv este oraș?', null, 'comun', ['propriu'], 'Sunt multe orașe: oraș denumește toate orașele.'),
    e('Câte substantive proprii sunt? „Radu și câinele Azor aleargă prin parc.”', 'Câte substantive proprii sunt în propoziția: Radu și câinele Azor aleargă prin parc?', 2, [4, 1], 'Căutăm numele scrise cu literă mare: Radu și Azor.'),
    // de gândire
    e('Care cuvânt NU este substantiv: ploaie, plouă, ploiță?', 'Care cuvânt nu este substantiv: ploaie, plouă sau ploiță?', 'plouă', ['ploaie', 'ploiță'], 'Plouă arată o acțiune. Nu putem spune un plouă.'),
    e('Ce scriem cu literă mică în mijlocul propoziției?', null, 'decembrie', ['Ceahlău', 'Irina'], 'Lunile anului și zilele săptămânii sunt substantive comune.'),
  ];
}
