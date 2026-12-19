// Istorie, clasa a IV-a: Comunitatea locală și națională. Ce este o comunitate (oamenii unui loc, cu reguli, griji și
// locuri comune: școala, primăria, piața); teritoriul: hotarul satului, sat – comună – județ; comunitatea națională
// (41 de județe și municipiul București, cetățeni de mai multe etnii, simboluri: tricolorul, imnul, Ziua Națională);
// locuințe de ieri și de azi (lemn și șindrilă la munte, stuf în Deltă, chirpici la câmpie, prispa, soba; cărămidă,
// blocuri; Muzeul Național al Satului, Dumbrava Sibiului); viața de zi cu zi (munca la câmp, meșteșugarii, târgul,
// claca) și ce s-a schimbat azi. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-comunitatea-locala', titlu: 'Comunitatea locală și națională: teritoriu, locuințe și viața de zi cu zi', icon: '🏘️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-comunitatea-locala'] };
export const CAPITOLE = ['Pornim', 'Comunitatea și teritoriul', 'Locuințe de ieri și de azi', 'Viața de zi cu zi', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 30, c: '#fde68a' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

// tricolorul: albastru, galben, roșu, în benzi verticale
const STEAG = { k: 'steag', img: svg('<rect width="40" height="80" fill="#002b7f"/><rect x="40" width="40" height="80" fill="#fcd116"/><rect x="80" width="40" height="80" fill="#ce1126"/>', 120, 80), x: 140, y: 130, m: 150, h: 100 };
// o casă țărănească veche: acoperiș înalt, pereți albi, prispă cu stâlpi de lemn
const CASA = { k: 'casa', img: svg('<polygon points="20,80 160,10 300,80" fill="#92400e"/><rect x="40" y="80" width="240" height="100" fill="#f8fafc"/><rect x="70" y="105" width="40" height="40" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/><rect x="210" y="105" width="40" height="40" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/><rect x="140" y="110" width="40" height="70" fill="#a16207"/><rect x="30" y="172" width="260" height="14" fill="#b45309"/>' + [40, 110, 210, 280].map((x) => `<rect x="${x - 4}" y="80" width="8" height="92" fill="#78350f"/>`).join(''), 320, 190), x: 180, y: 170, m: 320, h: 190 };

const START = [ob('s1', '🏘️', 'localitatea mea', 200, 150, 110), ob('s2', '⏳', 'povestea ei', 430, 150, 100)];
const COMUNITATE = [
  ob('c1', '🏘️', 'casele', 110, 90, 70), ob('c2', '🏫', 'școala', 312, 90, 70), ob('c3', '🏛️', 'primăria', 514, 90, 70),
  ob('c4', '⛪', 'lăcașul de cult', 110, 220, 70), ob('c5', '🛒', 'piața', 312, 220, 70), ob('c6', '🏥', 'dispensarul', 514, 220, 70),
  et('c7', 'oamenii unui loc, care se ajută', 312, 350, '#fde68a', 20),
];
const TREPTE = [
  et('t1', 'sat', 70, 110, '#fef9e7', 22), sag('ts1', 140, 110), et('t2', 'comună', 225, 110, '#f5e6c4', 22), sag('ts2', 315, 110),
  et('t3', 'județ', 395, 110, '#e7cfa4', 22), sag('ts3', 470, 110), et('t4', 'țară', 545, 110, '#d6b48a', 22),
  et('t5', 'hotarul: marginea pământului unui sat', 312, 260, '#bbf7d0', 20),
];
const TARA = [
  ob('n1', '🗺️', 'România', 140, 130, 110),
  et('n2', '41 de județe și municipiul București', 400, 100, '#fde68a', 18), et('n3', 'în jur de 19 000 000 de locuitori', 400, 180, '#fde68a', 18),
  et('n4', 'români, maghiari, romi, germani, ucraineni și alții', 312, 300, '#bbf7d0', 18),
];
const SIMBOLURI = [STEAG, et('y1', 'tricolorul: albastru, galben, roșu', 420, 90, '#ffffff', 18), et('y2', 'imnul: Deșteaptă-te, române!', 420, 170, '#ffffff', 18), et('y3', 'Ziua Națională: 1 Decembrie', 312, 290, '#fde68a', 21)];
const CASE = [
  ob('h1', '🏔️', 'la munte', 110, 90, 80), ob('h2', '🌊', 'în Delta Dunării', 312, 90, 80), ob('h3', '🌾', 'la câmpie', 514, 90, 80),
  et('h4', 'lemn, șindrilă', 110, 230, '#fde68a', 19), et('h5', 'acoperiș de stuf', 312, 230, '#fde68a', 19), et('h6', 'chirpici', 514, 230, '#fde68a', 19),
];
const PRISPA = [CASA, et('p1', 'prispa: sub streașină', 480, 110, '#fde68a', 18), et('p2', 'soba: căldură și gătit', 480, 250, '#fde68a', 18)];
const ORAS = [ob('o1', '🧱', 'cărămidă și piatră', 110, 140, 84), ob('o2', '🏢', 'blocuri', 312, 140, 84), ob('o3', '🚿', 'apă și căldură', 514, 140, 84), et('o4', 'unii locuiesc la casă, alții la bloc', 312, 300, '#bbf7d0', 20)];
const MUZEE = [ob('m1', '🏡', 'Muzeul Satului', 170, 130, 100), ob('m2', '🌳', 'Dumbrava Sibiului', 454, 130, 100), et('m3', 'București, înființat în 1936', 170, 270, '#fde68a', 17), et('m4', 'muzeu în aer liber, Sibiu', 454, 270, '#fde68a', 17)];
const MUNCA = [
  ob('w1', '🌾', 'munca la câmp', 200, 80, 70), ob('w2', '🐑', 'animalele', 430, 80, 70),
  ob('w3', '🔨', 'fierarul', 125, 220, 70), ob('w4', '🏺', 'olarul', 312, 220, 70), ob('w5', '🪚', 'tâmplarul', 499, 220, 70),
  et('w6', 'meșteșugarii lucrau pentru tot satul', 312, 340, '#fde68a', 19),
];
const TARG = [ob('g1', '🐄', 'animale', 125, 120, 80), ob('g2', '🧺', 'coșuri', 312, 120, 80), ob('g3', '🏺', 'oale', 499, 120, 80), et('g4', 'Târgu Jiu, Târgu Mureș: amintiri ale târgurilor', 312, 290, '#fde68a', 18)];
const CLACA = [ob('k1', '🤝', 'claca', 200, 140, 100), ob('k2', '🏠', 'casa unui vecin', 430, 140, 100), et('k3', 'azi: voluntariat, ajutor între vecini', 312, 300, '#bbf7d0', 19)];
const AZI = [ob('a1', '💡', 'curent electric', 125, 100, 76), ob('a2', '🚰', 'apă la robinet', 312, 100, 76), ob('a3', '🚌', 'autobuz', 499, 100, 76), ob('a4', '🌐', 'internet', 200, 240, 76), ob('a5', '🛒', 'magazine', 430, 240, 76)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi, clepsidra care ține minte trecutul. Azi pornim prin satul sau orașul în care trăim, ca să-i aflăm povestea.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Ce poveste să aibă o stradă? Pe a mea sunt doar case, un magazin și o școală.' },
  { c: 'B', poza: 'arata', t: 'Fiecare clădire a fost ridicată de cineva, cândva, iar oamenii care trăiesc acolo formează o comunitate. Azi aflăm ce este o comunitate, unde trăiește și cum s-au schimbat casele și viața de zi cu zi.' },

  // Comunitatea și teritoriul
  { cap: 1, c: 'B', poza: 'arata', t: 'O comunitate este un grup de oameni care trăiesc în același loc, au reguli și griji comune și se ajută unii pe alții. Au și locuri comune: școala, primăria, piața, dispensarul. Satul sau orașul tău formează comunitatea locală.', s: { obiecte: COMUNITATE } },
  { c: 'B', poza: 'arata', t: 'Locul în care trăiește o comunitate se numește teritoriu. Pe vremuri, fiecare sat avea hotarul lui, adică marginea până unde se întindeau câmpurile, pășunile și pădurile satului. Satele formează comune, iar comunele și orașele formează un județ.', s: { obiecte: TREPTE } },
  { c: 'B', q: { text: 'Cum se numea marginea până unde se întindea pământul unui sat?', var: ['hotarul', 'ulița', 'târgul'], corect: 'hotarul', bine: 'Corect! Hotarul arăta până unde ajungeau câmpurile, pășunile și pădurile satului.', rau: 'Marginea pământului unui sat se numea hotar. Ulița este un drum îngust din sat.' }, s: { obiecte: cu(TREPTE, 't5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Toți oamenii țării formează comunitatea națională. România are patruzeci și unu de județe și municipiul București, capitala, și în jur de nouăsprezece milioane de locuitori.', s: { obiecte: TARA.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'În România trăiesc români, dar și maghiari, romi, germani, ucraineni și oameni din alte comunități. Toți sunt cetățeni ai aceleiași țări și fac parte din comunitatea națională.', s: { obiecte: cu(TARA, 'n4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Comunitatea națională are simboluri comune: steagul tricolor, albastru, galben și roșu, imnul Deșteaptă-te, române! și Ziua Națională, sărbătorită pe întâi decembrie.', s: { obiecte: SIMBOLURI } },
  { c: 'B', q: { text: 'Ce formează toți oamenii unei țări, împreună?', var: ['comunitatea națională', 'o comună', 'un sat'], corect: 'comunitatea națională', bine: 'Bravo! Toți cetățenii României formează comunitatea națională.', rau: 'Satul și comuna sunt comunități locale. Toți oamenii țării formează comunitatea națională.' }, s: { obiecte: TARA } },

  // Locuințe de ieri și de azi
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe vremuri, oamenii își făceau casele din ce găseau în jur. La munte, unde sunt multe păduri, casele erau din lemn, acoperite cu șindrilă, adică scândurele subțiri. În Delta Dunării, acoperișurile erau din stuf.', s: { obiecte: CASE.slice(0, 5) } },
  { c: 'B', poza: 'arata', t: 'La câmpie, unde lemnul era puțin, casele se făceau din chirpici, adică cărămizi din pământ amestecat cu paie, uscate la soare.', s: { obiecte: CASE } },
  { c: 'B', q: { text: 'Din ce se făceau casele la munte, unde erau multe păduri?', var: ['din lemn', 'din stuf', 'din sticlă'], corect: 'din lemn', bine: 'Corect! Pădurea era aproape, așa că lemnul era materialul cel mai la îndemână.', rau: 'La munte erau multe păduri, așa că oamenii foloseau lemnul. Stuful creștea în Deltă.' }, s: { obiecte: cu(CASE, ['h1', 'h4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Casele vechi de la sat erau mici, cu una sau două camere. Multe aveau în față o prispă, o terasă îngustă sub streașină. Înăuntru, soba încălzea casa, iar pe ea se gătea.', s: { obiecte: PRISPA } },
  { c: 'B', poza: 'arata', t: 'La oraș, casele se construiau din cărămidă și piatră. Acum cincizeci sau șaizeci de ani s-au ridicat multe blocuri, cu apă curentă și încălzire. Azi, unii oameni locuiesc la casă, alții la bloc.', s: { obiecte: ORAS } },
  { c: 'C', poza: 'gandeste', t: 'Unde pot vedea case adevărate de pe vremuri?' },
  { c: 'B', poza: 'arata', t: 'La muzeele satului! La București, Muzeul Național al Satului, înființat în anul o mie nouă sute treizeci și șase, are case aduse din toată țara. Și lângă Sibiu, în Dumbrava Sibiului, este un mare muzeu în aer liber.', s: { obiecte: MUZEE } },

  // Viața de zi cu zi
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe vremuri, viața de zi cu zi la sat era legată de pământ și de animale. Oamenii arau, semănau, strângeau recolta și creșteau oi, vaci și păsări. Meșteșugarii lucrau pentru tot satul: fierarul, olarul, tâmplarul.', s: { obiecte: MUNCA } },
  { c: 'B', poza: 'arata', t: 'Ca să vândă și să cumpere, oamenii mergeau la târg. Numele unor orașe, ca Târgu Jiu sau Târgu Mureș, păstrează amintirea târgurilor de odinioară.', s: { obiecte: TARG } },
  { c: 'B', poza: 'arata', t: 'La muncile grele, sătenii se ajutau unii pe alții, la clacă: de exemplu, ridicau împreună casa unui vecin. Azi, comunitatea se ajută prin voluntariat, prin strângeri de ajutoare sau curățând împreună un parc.', s: { obiecte: CLACA } },
  { c: 'B', q: { text: 'Cum se numea munca făcută împreună de săteni, ca să ajute pe cineva?', var: ['claca', 'târgul', 'hotarul'], corect: 'claca', bine: 'Bravo! La clacă, vecinii veneau să ajute, iar munca grea se termina mai repede.', rau: 'Ajutorul dat împreună de săteni se numea clacă. Târgul era locul de vânzare.' }, s: { obiecte: cu(CLACA, 'k1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Azi, multe s-au schimbat: avem curent electric, apă la robinet, magazine, autobuze și internet. Dar școala, piața, locurile de joacă și sărbătorile ne adună și acum, ca o comunitate.', s: { obiecte: AZI } },
  { c: 'B', q: { text: 'Care dintre acestea NU exista în sate acum o sută de ani?', rostit: 'Care dintre acestea nu exista în sate acum o sută de ani?', var: ['internetul', 'fântâna', 'târgul'], corect: 'internetul', bine: 'Corect! Fântâna și târgul existau de mult, dar internetul a apărut abia în vremea noastră.', rau: 'Fântâna și târgul sunt foarte vechi. Internetul a apărut abia în vremea noastră.' }, s: { obiecte: cu(AZI, 'a4', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am să caut pe strada mea cea mai veche casă și am să întreb cine a construit-o!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre comunitatea ta.', s: { obiecte: [], card: { titlu: '⭐ Comunitatea', randuri: ['Comunitatea: oamenii unui loc, care se ajută.', 'Comunitatea locală: satul, comuna, orașul.', 'Comunitatea națională: toți cetățenii României.', 'Casele vechi: din lemn, stuf sau chirpici.', 'Viața de zi cu zi s-a schimbat mult în timp.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O comunitate este un grup de oameni care trăiesc în același loc și se ajută unii pe alții.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este o comunitate?', null, 'oamenii unui loc', ['un singur om', 'o clădire mare']),
    e('Satele se grupează în:', null, 'comune', ['blocuri', 'străzi'], 'Unul sau mai multe sate formează o comună, iar comunele și orașele formează un județ.'),
    e('Din ce erau acoperișurile caselor din Delta Dunării?', null, 'din stuf', ['din sticlă', 'din piatră'], 'În Deltă crește mult stuf, așa că oamenii îl foloseau pentru acoperișuri.'),
    e('Ce este chirpiciul?', null, 'pământ cu paie, uscat', ['lemn de brad', 'piatră de munte'], 'Chirpiciul este o cărămidă din pământ amestecat cu paie, uscată la soare.'),
    e('Unde mergeau oamenii să vândă și să cumpere?', null, 'la târg', ['la hotar', 'la clacă'], 'Târgul era locul unde se vindeau și se cumpărau animale, oale, coșuri și altele.'),
    e('Câte județe are România, pe lângă municipiul București?', null, 41, [12, 100], 'România are patruzeci și unu de județe și municipiul București, capitala.'),
  ];
}
