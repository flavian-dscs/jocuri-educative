// Științe ale naturii, clasa a III-a (varianta Completă): Interacțiuni între corpuri – interacțiunea ca acțiune
// reciprocă; prin contact și la distanță; gravitațională (Pământul atrage spre centrul lui, greutatea, Luna);
// magnetică (atracție și respingere între poli); electrică (balonul frecat atrage hârtia, două baloane frecate se
// resping, firul de apă se îndoaie; scânteile puloverului; siguranța: nicio joacă cu prizele); frecarea (căldura,
// suprafețe aspre, apăsare, roți), rezistența aerului și a apei; exersăm: foaia întinsă și foaia mototolită, sania;
// capcanele (magnetul nu atrage toate metalele, frecarea nu e doar rea, gravitația lucrează mereu); aplicăm:
// recunoaștem interacțiunile dintr-o zi obișnuită, cum mărim frecarea pe gheață. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-interactiuni-complet', baza: 'cl3-interactiuni', titlu: 'Interacțiuni: gravitație, magnet, electricitate, frecare', icon: '🎈', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-interactiuni'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['s1', '🍎', 'mărul cade'], ['s2', '🧲', 'magnetul ține'], ['s3', '🛷', 'sania se oprește']], 150, { m: 90 });
const DEGET = [ob('dg', '👆', 'degetul apasă masa', 200, 140, 100), ob('ms', '🪵', 'masa apasă degetul', 424, 140, 100), et('def', 'INTERACȚIUNEA: acțiune reciprocă', 312, 310, '#bfdbfe', 24)];
const FELURI = [
  et('h1', 'PRIN CONTACT', 160, 60, '#fecaca', 24), et('h2', 'LA DISTANȚĂ', 464, 60, '#bbf7d0', 24),
  et('c1', '⚽ lovești mingea', 160, 140, '#f8fafc'), et('c2', '🚪 împingi ușa', 160, 210, '#f8fafc'), et('c3', '🙌 freci palmele', 160, 280, '#f8fafc'),
  et('d1', '🍎 Pământul atrage mărul', 464, 140, '#f8fafc'), et('d2', '🧲 magnetul atrage agrafa', 464, 210, '#f8fafc'), et('d3', '🎈 balonul atrage hârtia', 464, 280, '#f8fafc'),
  et('n', 'corpurile se ating', 160, 355, '#fecaca', 20), et('n2', 'corpurile nu se ating', 464, 355, '#bbf7d0', 20),
];
const GRAV = [ob('pm', '🌍', 'Pământul', 312, 130, 120), ob('om', '🧍', '', 312, 40, 40), ob('lu', '🌙', 'Luna', 540, 60, 50), et('gr', 'GRAVITAȚIONALĂ: atrage spre centrul Pământului', 312, 320, '#bbf7d0', 20)];
const CARTE = [ob('cr', '📕', '', 312, 110, 90), { k: 'ms', w: '▬▬▬▬▬▬', x: 312, y: 170, m: 40, c: '#92400e' }, et('g1', 'greutatea cărții apasă masa ⬇', 312, 260, '#fde68a', 22), et('g2', 'masa o împinge în sus ⬆', 312, 330, '#bbf7d0', 22)];
const pol = (k, w, x, y) => ({ k, w, box: true, m: 28, x, y, bg: w === 'N' ? '#fca5a5' : '#93c5fd' });
const MAGNET = [
  pol('ma', 'N', 80, 90), pol('mb', 'S', 130, 90), pol('mc', 'N', 190, 90), pol('md', 'S', 240, 90),
  et('at', 'poli diferiți: se atrag', 450, 90, '#bbf7d0', 20),
  pol('me', 'N', 80, 200), pol('mf', 'S', 130, 200), pol('mg', 'S', 210, 200), pol('mh', 'N', 260, 200),
  et('rs', 'poli la fel: se resping', 450, 200, '#fecaca', 20),
  et('mgt', 'MAGNETICĂ: fier, oțel, nichel, cobalt', 312, 320, '#bbf7d0', 22),
];
const BALOANE = [ob('b1', '🎈', 'balon frecat', 160, 130, 100), ob('hr', '📄', 'hârtia sare spre el', 330, 150, 50), ob('b2', '🎈', '', 440, 130, 90), ob('b3', '🎈', '', 560, 130, 90), et('rs', 'două baloane frecate: se resping', 312, 250, '#fecaca', 20), et('el', 'ELECTRICĂ', 160, 330, '#bbf7d0', 24)];
const APA = [ob('rb', '🚰', 'un fir subțire de apă', 220, 130, 110), ob('bl', '🎈', 'balonul frecat', 440, 150, 90), et('ap', 'firul de apă se îndoaie spre balon', 312, 310, '#bfdbfe', 22)];
const PRIZA = [ob('pu', '🧶', 'scântei mici: nepericuloase', 170, 140, 90), ob('pr', '🔌', 'priza: PERICOL', 454, 140, 90), et('nu', 'Nu facem experimente cu prize, cabluri și aparate.', 312, 310, '#fecaca', 20)];
const FRECARE = [ob('pa', '🙌', 'palmele se încălzesc', 160, 130, 90), ob('cu', '📦', 'cutia plină: greu', 330, 130, 80), ob('ro', '🛞', 'pe roți: ușor', 500, 130, 80), et('fr', 'FRECAREA: prin contact, se opune mișcării', 312, 300, '#fecaca', 22)];
const AER = [ob('pa', '🪂', 'parașuta', 160, 130, 100), ob('in', '🏊', 'în apă', 464, 130, 100), et('ra', 'rezistența aerului și a apei frânează', 312, 300, '#fde68a', 22)];
const FOI = [ob('fo', '📄', 'foaia întinsă', 160, 100, 80), ob('mi', '⚾', 'mingea', 312, 100, 60), et('in', 'le lăsăm deodată, de la aceeași înălțime', 312, 300, '#f8fafc', 20)];
const FOI2 = [ob('fo', '📄', 'întinsă: coboară încet', 140, 200, 80), ob('mi', '⚾', 'mingea', 312, 330, 60), ob('gh', '🗞️', 'mototolită: odată cu mingea', 480, 330, 60), et('in', 'Aerul frânează foaia întinsă.', 312, 60, '#bbf7d0', 22)];
const SANIA = [ob('sa', '🛷', '', 200, 110, 100), { k: 'pa', w: '⟍', x: 330, y: 200, m: 120, c: '#94a3b8' }, et('g', 'gravitația: o trage la vale', 444, 90, '#bbf7d0', 20), et('f', 'frecarea și aerul: o frânează', 444, 300, '#fecaca', 20)];
const METALE = [ob('dz', '🥫', 'doza de aluminiu: NU', 140, 140, 80), ob('cu', '🧵', 'sârma de cupru: NU', 312, 140, 80), ob('ci', '🔩', 'șurubul de oțel: DA', 484, 140, 80), et('mg', 'Magnetul nu atrage toate metalele.', 312, 300, '#fde68a', 22)];
const UTIL = [ob('u1', '🚶', 'talpa nu alunecă', 140, 130, 80), ob('u2', '🪢', 'nodurile țin', 312, 130, 80), ob('u3', '👟', 'tălpile se tocesc', 484, 130, 80), et('fr', 'Frecarea ne ajută, dar uneori ne încurcă.', 312, 300, '#fde68a', 22)];
const MEREU = [ob('sc', '🪑', '', 312, 120, 110), et('g', 'Pământul te atrage și când stai pe scaun.', 312, 260, '#bbf7d0', 22), et('g2', 'Gravitația nu se oprește niciodată.', 312, 330, '#fde68a', 22)];
const ZI = [
  et('z1', '🍂 frunza cade din copac', 312, 60, '#f8fafc', 22),
  et('z2', '🖼️ desenul stă prins pe frigider', 312, 135, '#f8fafc', 22),
  et('z3', '🚲 frânele opresc bicicleta', 312, 210, '#f8fafc', 22),
  et('z4', '🪮 părul se ridică după pieptene', 312, 285, '#f8fafc', 22),
];
const ZI_REZ = [
  et('z1', '🍂 frunza cade: gravitațională', 312, 60, '#bbf7d0', 22),
  et('z2', '🖼️ desenul pe frigider: magnetică', 312, 135, '#bbf7d0', 22),
  et('z3', '🚲 frânele: frecarea', 312, 210, '#bbf7d0', 22),
  et('z4', '🪮 părul după pieptene: electrică', 312, 285, '#bbf7d0', 22),
];
const GHEATA = rand([['g1', '🪣', 'nisip pe trotuar'], ['g2', '🥾', 'tălpi zimțate'], ['g3', '🚗', 'anvelope de iarnă']], 150, { m: 84 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Mărul cade, magnetul ține desenul pe frigider, iar sania se oprește în zăpadă: peste tot lucrează interacțiunile. Azi le cercetăm pe larg, cu experimente pe care le poți face acasă.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Știu că interacțiunea înseamnă că un corp acționează asupra altuia. Dar de ce se spune că merge în ambele sensuri?' },
  { c: 'B', poza: 'arata', t: 'Fă o probă: apasă cu degetul pe muchia mesei. Degetul apasă masa, dar și masa apasă degetul, de aceea îți rămâne o urmă pe piele. Interacțiunea este o acțiune reciprocă, adică dinspre amândouă corpurile.', s: { obiecte: DEGET } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Interacțiunile au loc în două feluri. Prin contact, când corpurile se ating: lovești mingea, împingi ușa, freci palmele. La distanță, când corpurile nu se ating: Pământul atrage mărul, magnetul atrage agrafa.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Împingi ușa ca s-o deschizi. Cum are loc interacțiunea?', var: ['prin contact', 'la distanță'], corect: 'prin contact', bine: 'Bravo! Mâna atinge ușa, deci interacțiunea are loc prin contact.', rau: 'Ca să împingi ușa, trebuie s-o atingi. Interacțiunea are loc prin contact.' }, s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Interacțiunea gravitațională este atracția dintre Pământ și corpuri. Pământul atrage spre centrul lui tot ce se află pe el sau lângă el: oameni, ape, aer, chiar și Luna. Datorită ei, corpurile au greutate și cad.', s: { obiecte: GRAV } },
  { c: 'B', poza: 'arata', t: 'Și când un corp stă pe masă, Pământul îl atrage în continuare. Greutatea cărții apasă masa, iar masa o împinge în sus și o ține pe loc. Fără masă, cartea ar cădea.', s: { obiecte: CARTE } },
  { c: 'B', poza: 'arata', t: 'Interacțiunea magnetică are loc între magneți sau între un magnet și obiectele din fier, oțel, nichel sau cobalt. Doi magneți se atrag când apropiem polii diferiți și se resping când apropiem polii la fel. Forța magnetică trece și prin hârtie.', s: { obiecte: MAGNET } },
  { c: 'B', q: { text: 'Apropii polul nord al unui magnet de polul nord al altuia. Ce se întâmplă?', var: ['se resping', 'se atrag', 'nimic'], corect: 'se resping', bine: 'Corect! Polii la fel se resping, iar polii diferiți se atrag.', rau: 'Doi poli nord sunt poli la fel, iar polii la fel se resping.' }, s: { obiecte: MAGNET } },
  { c: 'B', poza: 'arata', t: 'Interacțiunea electrică apare între corpuri încărcate cu electricitate. Freci un balon de păr: el se încarcă și atrage bucățele de hârtie. Dacă freci două baloane și le apropii, ele se resping, pentru că s-au încărcat la fel.', s: { obiecte: BALOANE } },
  { c: 'B', poza: 'arata', t: 'Un experiment frumos: deschide puțin robinetul, ca să curgă un fir subțire de apă. Apropie balonul frecat, fără să atingă apa. Firul de apă se îndoaie spre balon, prin interacțiune electrică!', s: { obiecte: APA } },
  { c: 'C', poza: 'gandeste', t: 'Și când îmi scot puloverul pe întuneric, se văd scântei mici care pârâie. Tot electricitate e?' },
  { c: 'B', poza: 'arata', t: 'Da, sunt scântei de electricitate statică, nepericuloase. Dar curentul din priză și din fire este foarte periculos. Cu prizele, cablurile și aparatele din priză nu facem niciodată experimente.', s: { obiecte: PRIZA } },
  { c: 'B', q: { text: 'Un balon frecat de pulover se lipește de perete. Ce interacțiune este?', var: ['electrică', 'magnetică', 'gravitațională'], corect: 'electrică', bine: 'Bravo! Frecat de pulover, balonul s-a încărcat cu electricitate și atrage peretele.', rau: 'Peretele nu e de fier, deci nu e magnetism. Balonul frecat s-a încărcat electric: interacțiunea este electrică.' } },
  { c: 'B', poza: 'arata', t: 'Frecarea apare prin contact, când un corp alunecă sau se rostogolește pe altul, și se opune mișcării. Freacă-ți palmele repede: se încălzesc! Frecarea transformă o parte din mișcare în căldură.', s: { obiecte: FRECARE } },
  { c: 'B', poza: 'arata', t: 'Frecarea e mai mare când suprafețele sunt aspre și când corpurile apasă mai tare una pe alta. O cutie plină cu cărți se împinge mult mai greu decât una goală. Pe roți, frecarea e mult mai mică: e mai ușor să rostogolești decât să târăști.', s: { obiecte: FRECARE } },
  { c: 'B', poza: 'arata', t: 'Și aerul frânează corpurile care se mișcă prin el: aceasta este rezistența aerului. Ea face parașuta să coboare încet. În apă, rezistența e și mai mare, de aceea mergem greu prin apa până la brâu.', s: { obiecte: AER } },
  { c: 'B', q: { text: 'Ce face parașuta să coboare încet?', var: ['rezistența aerului', 'un magnet', 'electricitatea'], corect: 'rezistența aerului', bine: 'Corect! Parașuta mare împinge mult aer, iar aerul o frânează.', rau: 'Pământul atrage parașutistul, dar aerul frânează parașuta cea mare. Este rezistența aerului.' }, s: { obiecte: AER } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Facem împreună un experiment cu gravitația. Ții într-o mână o foaie de hârtie întinsă și în cealaltă o minge mică, la aceeași înălțime. Le lași deodată: care ajunge prima jos?', s: { obiecte: FOI } },
  { c: 'C', poza: 'gandeste', t: 'Mingea ajunge prima. Foaia se leagănă prin aer și coboară încet.' },
  { c: 'B', poza: 'arata', t: 'Corect. Acum mototolim foaia într-un ghemotoc și repetăm: ajung aproape deodată! Pământul le atrage pe amândouă, dar foaia întinsă era frânată mai tare de aer.', s: { obiecte: FOI2 } },
  { c: 'B', q: { text: 'De ce coboară încet foaia întinsă?', var: ['o frânează aerul', 'Pământul n-o atrage', 'e prea grea'], corect: 'o frânează aerul', bine: 'Bravo! Pământul atrage și foaia, dar suprafața ei mare împinge mult aer, care o frânează.', rau: 'Pământul atrage toate corpurile. Foaia întinsă cade încet pentru că o frânează aerul.' }, s: { obiecte: FOI2 } },
  { c: 'B', poza: 'arata', t: 'Acum spune tu ce interacțiuni lucrează la o coborâre cu sania. Gândește-te la ce trage sania în jos și la ce o frânează.', s: { obiecte: SANIA } },
  { c: 'C', poza: 'gandeste', t: 'Gravitația trage sania la vale. Frecarea cu zăpada și rezistența aerului o frânează, iar jos, la final, se oprește.' },
  { c: 'B', q: { text: 'Pe ce pârtie alunecă sania mai departe?', var: ['pe zăpadă înghețată', 'pe zăpadă afânată', 'pe iarbă'], corect: 'pe zăpadă înghețată', bine: 'Corect! Zăpada înghețată e netedă și tare, deci frecarea e mică.', rau: 'Zăpada afânată și iarba frânează mult. Pe zăpada înghețată frecarea e mai mică, deci sania merge mai departe.' }, s: { obiecte: SANIA } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: magnetul nu atrage toate metalele. O doză de aluminiu sau o sârmă de cupru nu se lipesc de magnet. Iar balonul frecat atrage hârtia, pe care magnetul n-o atrage: sunt interacțiuni diferite.', s: { obiecte: METALE } },
  { c: 'B', q: { text: 'Care obiect nu este atras de magnet?', var: ['doza de aluminiu', 'cuiul de fier', 'agrafa de oțel'], corect: 'doza de aluminiu', bine: 'Bravo! Aluminiul este metal, dar nu este atras de magnet.', rau: 'Fierul și oțelul sunt atrase de magnet. Aluminiul nu, deși este tot un metal.' }, s: { obiecte: METALE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: frecarea nu e doar rea. Fără ea, talpa ar aluneca la fiecare pas, iar nodurile s-ar desface singure. Ne încurcă doar uneori: tocește tălpile și roțile.', s: { obiecte: UTIL } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: mulți cred că gravitația lucrează doar când ceva cade. Dar Pământul te atrage și acum, când stai pe scaun, de aceea apeși pe el. Gravitația nu se oprește niciodată.', s: { obiecte: MEREU } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Hai să aplicăm. Pe tablă sunt patru întâmplări dintr-o zi obișnuită. Pentru fiecare, găsește interacțiunea care lucrează.', s: { obiecte: ZI } },
  { c: 'C', poza: 'bucuros', t: 'Frunza cade: gravitațională. Desenul pe frigider: magnetică. Frânele: frecarea. Părul după pieptene: electrică!', s: { obiecte: ZI_REZ } },
  { c: 'B', poza: 'arata', t: 'Perfect! Acum o problemă de iarnă: cum mărim frecarea pe trotuarul cu gheață? Presărăm nisip, purtăm ghete cu talpa zimțată, iar mașinile au anvelope de iarnă, cu modele adânci.', s: { obiecte: GHEATA } },
  { c: 'B', q: { text: 'Ce te ajută să nu aluneci pe gheață?', var: ['tălpi zimțate', 'tălpi netede', 'alergatul repede'], corect: 'tălpi zimțate', bine: 'Bravo! Talpa zimțată e aspră și mărește frecarea cu gheața.', rau: 'Talpa netedă și alergatul te fac să aluneci. Tălpile zimțate măresc frecarea.' }, s: { obiecte: GHEATA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat azi despre interacțiuni.', s: { obiecte: [], card: { titlu: '⭐ Interacțiunile', randuri: ['Interacțiunea este acțiunea reciprocă dintre două corpuri.', 'Prin contact: frecarea. La distanță: gravitațională, magnetică, electrică.', 'Pământul atrage toate corpurile spre centrul lui, chiar și Luna.', 'Magneții și corpurile încărcate electric se pot atrage sau respinge.', 'Frecarea frânează. O mărim cu nisip și tălpi zimțate, o micșorăm cu ulei și roți.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pământul atrage corpurile, magnetul atrage fierul, balonul frecat atrage hârtia, iar frecarea frânează.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce interacțiune face mărul să cadă din pom?', null, 'gravitațională', ['magnetică', 'electrică']),
    b('Ce interacțiune are loc doar prin contact?', null, 'frecarea', ['gravitațională', 'magnetică'], 'Frecarea apare doar când corpurile se ating. Celelalte au loc și de la distanță.'),
    b('Doi poli la fel ai unor magneți:', null, 'se resping', ['se atrag'], 'Polii la fel se resping, iar polii diferiți se atrag.'),
    // mediu
    e('Freci două baloane de păr și le apropii. Ce fac?', null, 'se resping', ['se atrag', 'se sparg'], 'Baloanele s-au încărcat la fel cu electricitate, deci se resping.'),
    e('De ce se încălzesc palmele frecate repede?', null, 'din cauza frecării', ['din cauza magnetului', 'din cauza Soarelui'], 'Frecarea transformă o parte din mișcare în căldură.'),
    e('Cum muți mai ușor o cutie grea?', null, 'pe roți', ['târâtă pe covor', 'târâtă pe asfalt'], 'Pe roți frecarea este mult mai mică decât atunci când târâm cutia.'),
    // de gândire
    e('Un balon frecat îndoaie firul de apă fără să-l atingă. Ce arată asta?', null, 'interacțiune electrică la distanță', ['interacțiune magnetică', 'frecare prin contact'], 'Balonul nu atinge apa, deci interacțiunea e la distanță. Balonul frecat s-a încărcat electric.'),
    e('O foaie mototolită cade mai repede decât una întinsă. De ce?', null, 'aerul o frânează puțin', ['e mai grea', 'o atrage un magnet'], 'Foile au aceeași greutate. Foaia întinsă împinge mai mult aer și este frânată mai tare.'),
  ];
}
