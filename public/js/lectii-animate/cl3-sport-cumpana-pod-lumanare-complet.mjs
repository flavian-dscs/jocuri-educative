// Educație fizică, clasa a III-a (varianta Completă): Gimnastică acrobatică, elemente statice – regula de aur (doar la
// sală, pe saltea, cu profesorul care asigură, niciodată singuri acasă); încălzirea țintită; elementul static și cele
// trei faze ale lui (intrarea, menținerea, ieșirea), față de elementul dinamic; cumpăna pe un picior în detaliu;
// semisfoara pe ambele părți; podul de jos și ieșirea controlată; stând pe omoplați (lumânarea), cu asigurarea de
// glezne; exersăm cu corecturi; capcanele care apasă pe gât și arcuirile; oprim efortul la durere sau amețeală;
// aplicăm: o legare simplă pentru clasă, ce urmărește profesorul, exerciții sigure pentru acasă. Profesor: Iepu.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-cumpana-pod-lumanare-complet', baza: 'cl3-sport-cumpana-pod-lumanare', titlu: 'Acrobatica: cumpăna, semisfoara, podul, lumânarea', icon: '🤸', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-gimnastica-acrobatica'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const ELEM = rand([['e1', '⚖️', 'cumpăna'], ['e2', '🧘', 'semisfoara'], ['e3', '🌉', 'podul'], ['e4', '🕯️', 'lumânarea']], 150, { m: 80 });
const SIGUR = [
  { k: 'saltea', e: '🟦', l: 'pe saltea', x: 140, y: 130, m: 90 },
  { k: 'prof', e: '🧑‍🏫', l: 'profesorul asigură', x: 312, y: 130, m: 90 },
  { k: 'acasa', e: '🏠', l: 'nu acasă', tai: true, x: 484, y: 130, m: 90 },
  et('regula', 'niciodată singuri acasă', 312, 300, '#fecdd3', 24),
];
const INC = coloanaCuv([['c1', 'spatele: aplecări ușoare'], ['c2', 'umerii: rotiri înainte și înapoi'], ['c3', 'încheieturile mâinilor: rotiri'], ['c4', 'picioarele: ridicări, fără smucituri']], 80, { m: 22, bg: '#fde68a' }, 70);
const FAZE = randCuv([['f1', 'intrarea'], ['f2', 'menținerea'], ['f3', 'ieșirea']], 140, { m: 26, bg: '#bfdbfe' });
const CUMP = coloanaCuv([['k1', 'Piciorul de sprijin: întins'], ['k2', 'Trunchiul: aplecat înainte'], ['k3', 'Piciorul liber: întins înapoi'], ['k4', 'Brațele: lateral, ca aripile'], ['k5', 'Privirea: un punct fix în față']], 70, { m: 22 }, 62);
const SEMI = [
  { k: 'semi', e: '🧘', x: 312, y: 100, m: 100, l: 'semisfoara' },
  et('s1', 'piciorul din față: întins', 312, 230, '#fef9c3', 22),
  et('s2', 'piciorul din spate: îndoit, genunchiul jos', 312, 290, '#fef9c3', 22),
  et('s3', 'pe ambele părți: dreptul, apoi stângul', 312, 350, '#fef9c3', 22),
];
const POD = coloanaCuv([['p1', '1. Culcat, tălpile aproape de bazin'], ['p2', '2. Palmele lângă urechi, degetele spre umeri'], ['p3', '3. Împing deodată în palme și tălpi'], ['p4', '4. Capul se desprinde de saltea'], ['p5', '5. Cobor: bărbia în piept, întâi omoplații']], 70, { m: 21 }, 62);
const LUM = coloanaCuv([['l1', '1. Culcat pe spate, brațele pe lângă corp'], ['l2', '2. Ridic picioarele, întâi îndoite'], ['l3', '3. Le întind spre tavan'], ['l4', '4. Palmele la spate, coatele pe saltea'], ['l5', '5. Capul drept, privirea la genunchi']], 70, { m: 21 }, 62);
const GRES = coloanaCuv([
  ['g1', '✖ bazinul răsucit'], ['g2', '✖ genunchiul de sprijin îndoit'], ['g3', '✖ arcuiri ca să cobor mai jos'], ['g4', '✖ un coleg care apasă'],
  ['g5', '✖ sprijin pe creștet la pod'], ['g6', '✖ cădere pe spate la coborâre'], ['g7', '✖ pernă sub cap la lumânare'], ['g8', '✖ capul întors într-o parte'],
], 40, { m: 20, bg: '#fecdd3' }, 46);
const LEGARE = coloanaCuv([['n1', '1. Salut'], ['n2', '2. Cumpăna pe un picior'], ['n3', '3. Semisfoara'], ['n4', '4. Lumânarea'], ['n5', '5. Podul de jos'], ['n6', '6. Salut']], 50, { m: 22, bg: '#e0f2fe' }, 58);
const CRIT = coloanaCuv([['r1', 'linia corpului'], ['r2', 'poziția nemișcată'], ['r3', 'ieșirea controlată']], 110, { m: 26, bg: '#bbf7d0' }, 90);
const ACASA = coloanaCuv([['a1', '🧍 spatele lipit de perete'], ['a2', '🌬️ respirație adâncă'], ['a3', '🦩 într-un picior, mâna pe perete'], ['a4', '🚫 elementele acrobatice: doar la sală']], 80, { m: 22, bg: '#bfdbfe' }, 76);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi lucrăm pe larg patru elemente acrobatice: cumpăna, semisfoara, podul de jos și lumânarea. Pentru fiecare aflăm cum intrăm în poziție, cum o ținem și cum ieșim din ea.', s: { obiecte: ELEM } },
  { c: 'B', poza: 'arata', t: 'Regula de aur: aceste elemente se fac doar la sală, pe saltea, după încălzire, cu profesorul lângă noi. Profesorul ne asigură, adică ne sprijină cu mâinile în momentul greu. Acasă nu le facem singuri, nici pe pat, nici pe covor.', s: { obiecte: SIGUR } },
  { c: 'B', poza: 'arata', t: 'Încălzirea pregătește exact părțile care lucrează azi: spatele, umerii, încheieturile mâinilor și picioarele. Facem aplecări, rotiri de umeri și ridicări ușoare ale picioarelor, fără smucituri. Fără încălzire, mușchii reci se pot întinde prea brusc.', s: { obiecte: INC } },
  { c: 'B', q: { text: 'Ce face profesorul când ne asigură?', var: ['ne sprijină cu mâinile', 'ne cronometrează', 'ne arată un film'], corect: 'ne sprijină cu mâinile', bine: 'Corect! Mâinile profesorului ne țin în momentul greu, ca să nu ne lovim.', rau: 'Asigurarea înseamnă că profesorul ne sprijină cu mâinile, de spate, de umeri sau de picioare.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Toate patru sunt elemente statice. Au trei faze: intrarea în poziție, menținerea ei câteva secunde, fără să ne mișcăm, și ieșirea ușoară. Opusul lor sunt elementele dinamice, ca rostogolirea, în care corpul se mișcă tot timpul.', s: { obiecte: FAZE, creta: ['static: țin poziția 2–3 secunde', 'dinamic: corpul se mișcă tot timpul'], cretaY: 260 } },
  { c: 'B', q: { text: 'Rostogolirea este un element...', var: ['dinamic', 'static'], corect: 'dinamic', bine: 'Bravo! La rostogolire corpul se mișcă tot timpul, deci elementul e dinamic.', rau: 'La rostogolire corpul nu stă pe loc nicio clipă. De aceea e un element dinamic, nu static.' } },
  { c: 'B', poza: 'arata', t: 'Cumpăna pe un picior: piciorul de sprijin e întins, trunchiul se apleacă înainte, iar celălalt picior se ridică întins, înapoi. Trunchiul și piciorul liber ajung pe aceeași linie, iar brațele stau lateral.', s: { obiecte: CUMP, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ce o face frumoasă: vârful piciorului liber e întins, bazinul rămâne drept, fără să se răsucească, iar privirea stă pe un punct fix, puțin în față. Pornim de la cumpăna pe un genunchi și ajungem treptat la cea pe un picior.', s: { obiecte: lum(CUMP, ['k3', 'k5']) } },
  { c: 'B', poza: 'arata', t: 'Semisfoara: un picior e întins înainte, iar celălalt e îndoit înapoi, cu genunchiul pe saltea. Trunchiul stă drept, iar palmele se sprijină pe saltea, de o parte și de alta. Coborâm încet, doar până unde nu doare.', s: { obiecte: lum(SEMI, ['s1', 's2']) } },
  { c: 'B', poza: 'arata', t: 'Lucrul nou: o exersăm pe ambele părți, întâi cu piciorul drept înainte, apoi cu stângul. De obicei, o parte e mai ușoară. Cealaltă primește mai multe repetări, fără grabă.', s: { obiecte: lum(SEMI, 's3') } },
  { c: 'B', q: { text: 'Semisfoara o exersăm...', var: ['pe ambele părți', 'doar pe partea ușoară', 'cu un coleg care apasă'], corect: 'pe ambele părți', bine: 'Corect! Ambele picioare trec, pe rând, în față, ca mușchii să se întindă la fel.', rau: 'O exersăm pe ambele părți. Partea mai grea primește mai multe repetări, iar nimeni nu ne apasă.' } },
  { c: 'B', poza: 'arata', t: 'Podul de jos: culcat pe spate, cu tălpile aproape de bazin, la lățimea umerilor, iar palmele lângă urechi, cu degetele spre umeri. Împingem deodată în palme și în tălpi și ridicăm bazinul și spatele, ca un arc.', s: { obiecte: lum(POD, ['p1', 'p2', 'p3']) } },
  { c: 'B', poza: 'arata', t: 'Capul se desprinde de saltea și stă între brațe. Ieșirea: ducem bărbia în piept și coborâm încet, întâi pe omoplați, apoi pe tot spatele. Profesorul ne asigură cu o mână sub spate.', s: { obiecte: lum(POD, ['p4', 'p5']) } },
  { c: 'B', q: { text: 'Cum ieșim din podul de jos?', var: ['încet, cu bărbia în piept', 'ne lăsăm să cădem', 'ne sprijinim pe creștet'], corect: 'încet, cu bărbia în piept', bine: 'Bravo! Coborâm întâi pe omoplați, apoi pe tot spatele.', rau: 'Coborâm încet, cu bărbia în piept: întâi omoplații, apoi tot spatele. Nu cădem și nu ne sprijinim pe cap.' } },
  { c: 'B', poza: 'arata', t: 'Stând pe omoplați, adică lumânarea: din culcat pe spate, ridicăm picioarele întâi îndoite, apoi le întindem spre tavan. Palmele sprijină spatele, iar coatele stau pe saltea, apropiate.', s: { obiecte: lum(LUM, ['l1', 'l2', 'l3']) } },
  { c: 'B', poza: 'arata', t: 'De la umeri până la vârfurile picioarelor, corpul face o linie, ca o lumânare. Capul stă drept, iar privirea merge spre genunchi. Profesorul ne poate asigura ținându-ne ușor de glezne, ca să găsim linia.', s: { obiecte: lum(LUM, ['l4', 'l5']) } },
  { c: 'B', q: { text: 'Pe ce ne sprijinim la lumânare?', var: ['omoplați și coate', 'cap și gât', 'palme și tălpi'], corect: 'omoplați și coate', bine: 'Corect! Omoplații duc greutatea, iar coatele și palmele țin spatele.', rau: 'La lumânare stăm pe omoplați, iar coatele și palmele sprijină spatele. Capul și gâtul nu duc greutatea.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum spune-mi tu. Cum ții cumpăna pe un picior, ca să nu te clatini?', s: { obiecte: [{ k: 'd', e: '⚖️', x: 312, y: 150, m: 120, l: 'cumpăna pe un picior' }] } },
  { c: 'C', poza: 'gandeste', t: 'Mă uit la piciorul de sprijin și țin brațele lipite de corp.' },
  { c: 'B', poza: 'arata', t: 'Două corecturi. Privirea merge pe un punct fix, puțin în față, nu în jos, pentru că și corpul se apleacă după ea. Iar brațele lateral te ajută să-ți păstrezi echilibrul, ca prăjina unui echilibrist.', s: { obiecte: lum(CUMP, ['k4', 'k5']) } },
  { c: 'C', poza: 'gandeste', t: 'Și la lumânare pot să mă uit într-o parte, la colegul de lângă mine?' },
  { c: 'B', poza: 'arata', t: 'Nu. Când întorci capul, gâtul se răsucește sub greutatea corpului. Privești doar spre genunchi. Dacă vrei să spui ceva, întâi cobori, rulând încet pe spate.', s: { obiecte: [{ k: 'd', e: '🕯️', x: 312, y: 150, m: 120, l: 'capul drept, privirea la genunchi' }] } },
  { c: 'B', q: { text: 'La lumânare, privirea stă...', var: ['spre genunchi', 'spre colegi', 'spre ușă'], corect: 'spre genunchi', bine: 'Bravo! Capul drept ferește gâtul.', rau: 'Privim spre genunchi, cu capul drept. Dacă întoarcem capul, gâtul se răsucește.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Capcanele cumpenei și ale semisfoarei: bazinul răsucit, genunchiul de sprijin îndoit și arcuirile, adică mișcări repezi în sus și în jos, ca să coborâm mai jos. La semisfoară nu ne apasă nimeni pe spate.', s: { obiecte: lum(GRES, ['g1', 'g2', 'g3', 'g4']) } },
  { c: 'B', poza: 'arata', t: 'Capcanele podului și ale lumânării: sprijinul pe creștet, căderea pe spate la coborâre, perna sub cap și capul întors într-o parte. Toate apasă pe gât, iar gâtul trebuie ferit.', s: { obiecte: lum(GRES, ['g5', 'g6', 'g7', 'g8']) } },
  { c: 'B', q: { text: 'Un coleg vrea să te apese pe spate, ca să cobori mai jos în semisfoară. Ce faci?', var: ['refuz politicos', 'îl las să apese', 'fac arcuiri'], corect: 'refuz politicos', bine: 'Corect! În semisfoară coborâm încet, doar cât ne lasă corpul, fără să ne apese nimeni.', rau: 'Apăsarea poate întinde prea tare mușchii, iar asta doare. Refuzăm politicos și coborâm încet, doar până unde nu doare.' } },
  { c: 'B', poza: 'arata', t: 'Dacă simți durere, înțepături sau amețeală, ieși ușor din poziție și spune-i profesorului. Bei apă și faci o pauză. Un element nu se ține cu orice preț.', s: { obiecte: [{ k: 'apa', e: '💧', x: 312, y: 150, m: 110, l: 'pauză, apă, spun profesorului' }] } },
  { c: 'B', q: { text: 'Ai amețit după lumânare. Ce faci?', var: ['mă opresc și spun', 'mai fac una', 'tac și continui'], corect: 'mă opresc și spun', bine: 'Bravo! Te oprești, îi spui profesorului și faci o pauză.', rau: 'La amețeală ne oprim imediat și îi spunem profesorului. Nu continuăm.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La sală, profesorul ne poate cere o legare simplă, potrivită pentru clasă: salut, cumpăna, semisfoara, lumânarea, podul de jos și salut. Între elemente trecem liniștit, fără grabă.', s: { obiecte: LEGARE } },
  { c: 'B', poza: 'arata', t: 'Fiecare element static îl ținem două-trei secunde, numărate în gând. Profesorul urmărește linia corpului, poziția nemișcată și ieșirea controlată. Fiecare copil pornește de unde poate și crește de la o oră la alta.', s: { obiecte: CRIT } },
  { c: 'C', poza: 'gandeste', t: 'Și acasă ce pot exersa?' },
  { c: 'B', poza: 'arata', t: 'Doar exerciții sigure, fără aceste elemente. Stai cu spatele lipit de perete, respiri adânc, iar pentru echilibru stai într-un picior, cu o mână pe perete. Cumpăna, semisfoara, podul și lumânarea rămân pentru sală.', s: { obiecte: ACASA } },
  { c: 'B', q: { text: 'Ce exercițiu e potrivit acasă?', var: ['într-un picior, la perete', 'lumânarea pe pat', 'podul pe covor'], corect: 'într-un picior, la perete', bine: 'Corect! Cu mâna pe perete, echilibrul se antrenează fără niciun risc.', rau: 'Lumânarea și podul se fac doar la sală, pe saltea, cu profesorul. Acasă stăm într-un picior, cu mâna pe perete.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cele patru elemente statice.', s: { obiecte: [], card: { titlu: '⭐ Cumpăna, semisfoara, podul, lumânarea', randuri: ['Doar la sală, pe saltea, cu profesorul care asigură', 'Element static: intru, țin, ies ușor', 'Cumpăna: piciorul liber și trunchiul în linie', 'Semisfoara și podul: încet, fără durere', 'Lumânarea: pe omoplați, capul drept'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Elementele statice se fac doar la sală, pe saltea, cu profesorul care asigură. Intrăm în poziție, o ținem câteva secunde și ieșim ușor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Fazele unui element static sunt intrarea, menținerea și...', null, 'ieșirea', ['săritura', 'alergarea'], 'Intrăm în poziție, o ținem nemișcată câteva secunde și ieșim ușor.'),
    b('La cumpăna pe un picior, brațele stau...', null, 'lateral', ['la spate', 'pe cap'], 'Brațele lateral sunt ca aripile unui avion și ne țin în echilibru.'),
    b('Cine ne asigură la pod și la lumânare?', null, 'profesorul', ['un coleg', 'nimeni']),
    // mediu
    e('La semisfoară, piciorul din spate este...', null, 'îndoit', ['întins în sus', 'ridicat lateral'], 'Piciorul din față e întins, iar cel din spate e îndoit, cu genunchiul pe saltea.'),
    e('La podul de jos, tălpile stau...', null, 'aproape de bazin', ['departe, întinse', 'pe perete'], 'Tălpile stau aproape de bazin, la lățimea umerilor, ca să putem împinge bine.'),
    e('La lumânare, coatele stau...', null, 'pe saltea', ['în aer', 'pe genunchi'], 'Coatele stau pe saltea, apropiate, iar palmele sprijină spatele.'),
    // de gândire
    e('La pod, Maria are capul încă pe saltea. Ce o ajută?', null, 'să împingă în palme', ['să întoarcă capul', 'să ridice un picior'], 'Împingerea deodată în palme și în tălpi desprinde capul de saltea.'),
    e('Un prieten vrea să facă lumânarea pe pat, cu perna sub cap. Ce îi spui?', null, 'doar la sală, fără pernă', ['e bine așa', 'pune două perne'], 'Lumânarea se face doar la sală, pe saltea, cu profesorul. Perna sub cap pune greutatea pe gât.'),
  ];
}
