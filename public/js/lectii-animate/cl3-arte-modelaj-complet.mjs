// Arte vizuale și abilități practice, clasa a III-a (varianta Completă): modelajul în volum, în plan și din linii –
// materialele (lutul care se usucă și devine ceramică doar după arderea făcută de adult, plastilina care rămâne moale,
// pasta care se întărește la aer), estecurile, igiena; cele trei dimensiuni; modelajul prin adăugare și sculptura prin
// scoatere de material; basorelieful, altorelieful și relieful adâncit; linia pe plan și linia în spațiu; exersăm
// ariciul în volum, amprenta frunzei și lipirea cu barbotină; capcane (figurina plină crapă, uscarea prea repede,
// detaliile subțiri, lutul uscat); aplicăm: Brâncuși la Târgu Jiu și modulul Coloanei, vasul din suluri. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-modelaj-complet', baza: 'cl3-arte-modelaj', titlu: 'Modelaj: în volum, în relief și din linii', icon: '🏺', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-modelaj-volum-plan'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const MATERIALE = rand([['lut', '🟫', 'lut'], ['plast', '🟩', 'plastilină'], ['pasta', '⬜', 'pastă care se întărește la aer']], 150, { m: 90 });
const LUTUL = coloanaCuv([['l1', 'lut moale: îl modelez'], ['l2', 'lut uscat: se înmoaie în apă'], ['l3', 'lut ars: ceramică, tare pentru totdeauna']], 100, { m: 22 }, 85);
const MASA = rand([['plan', '🪵', 'planșetă'], ['estec', '🥢', 'estecuri'], ['sterv', '🧽', 'șervet umed'], ['punga', '🛍️', 'pungă închisă']], 150, { m: 80 });
const DIM = [
  { k: 'desen', e: '🖼️', l: 'desen: lățime și înălțime', x: 170, y: 140, m: 100 },
  { k: 'statuie', e: '🗿', l: 'volum: și adâncime', x: 454, y: 140, m: 100 },
  { k: 'dimt', w: 'Volumul se privește din toate părțile.', box: true, bg: '#fde68a', m: 22, x: 312, y: 320 },
];
const DOUA = [
  { k: 'ad', w: 'prin adăugare', box: true, bg: '#bbf7d0', m: 24, x: 170, y: 60 },
  { k: 'sc', w: 'prin scoatere', box: true, bg: '#fecaca', m: 24, x: 454, y: 60 },
  { k: 'adE', e: '🟫', l: 'pun lut peste lut', x: 170, y: 190, m: 90 },
  { k: 'scE', e: '🪨', l: 'ciopesc piatra sau lemnul', x: 454, y: 190, m: 90 },
];
const RELIEF = [
  ...coloanaCuv([['r1', 'basorelief: formele ies puțin'], ['r2', 'altorelief: formele ies mult'], ['r3', 'relief adâncit: forma e scobită']], 80, { m: 22 }, 80),
  { k: 'moneda', e: '🪙', l: 'moneda: basorelief', x: 312, y: 330, m: 60 },
];
const LINIA = rand([['sul', '〰️', 'suluri pe o placă'], ['sarma', '🧷', 'sârmă moale în spațiu'], ['vas', '🏺', 'suluri puse în cerc']], 150, { m: 90 });
const ARICI = coloanaCuv([['a1', '1. O bilă pentru corp'], ['a2', '2. Alungesc un capăt: botul'], ['a3', '3. Rotesc și netezesc forma'], ['a4', '4. La sfârșit: țepii și ochii']], 80, { m: 22 }, 72);
const LIPIRE = coloanaCuv([['li1', '1. Zgârii ambele fețe'], ['li2', '2. Pun un strop de barbotină'], ['li3', '3. Apăs ușor'], ['li4', '4. Netezesc îmbinarea']], 80, { m: 24, bg: '#dcfce7' }, 72);
const CAPCANE = coloanaCuv([['cp1', 'figurina plină și groasă crapă'], ['cp2', 'uscarea prea repede crapă lutul'], ['cp3', 'detaliile subțiri se rup'], ['cp4', 'lutul uscat crapă la îndoire']], 80, { m: 22, bg: '#fee2e2' }, 72);
const TARGU = coloanaCuv([['tj1', 'Masa Tăcerii'], ['tj2', 'Poarta Sărutului'], ['tj3', 'Coloana fără sfârșit']], 90, { m: 26, bg: '#fde68a' }, 80);
const VAS = coloanaCuv([['v1', '1. Baza: o placă rotundă'], ['v2', '2. Suluri groase cât un creion'], ['v3', '3. Rând peste rând, în cerc'], ['v4', '4. Unesc și netezesc pe dinăuntru']], 80, { m: 22 }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Ai modelat deja figurine din plastilină, lut și cocă. Azi aflăm pe larg cum lucrează un sculptor: în volum, în relief și din linii.' },
  { c: 'B', poza: 'arata', t: 'Întâi, materialele. Lutul, numit și argilă, vine din pământ. Plastilina are în ea ulei sau ceară, de aceea rămâne mereu moale. Pasta de modelaj se întărește singură, la aer.', s: { obiecte: MATERIALE } },
  { c: 'C', poza: 'gandeste', t: 'Și lutul se întărește când se usucă?' },
  { c: 'B', poza: 'arata', t: 'Se întărește, dar dacă îl pui în apă, se înmoaie din nou. Abia după ce e ars în cuptor, la foc mare, devine ceramică, tare pentru totdeauna. Cuptorul îl folosește doar un adult.', s: { obiecte: LUTUL } },
  { c: 'B', poza: 'arata', t: 'Pregătim masa: o planșetă, un șervet umed și estecurile, adică uneltele de modelaj din lemn sau plastic. Lutul nefolosit stă într-o pungă închisă. Nu ducem lutul la gură, iar la sfârșit ne spălăm pe mâini.', s: { obiecte: MASA } },
  { c: 'B', q: { text: 'Ce sunt estecurile?', var: ['unelte de modelaj', 'feluri de lut', 'culori de pictat'], corect: 'unelte de modelaj', bine: 'Corect! Cu estecurile tăiem, netezim, scobim și facem texturi în lut.', rau: 'Estecurile sunt unelte de modelaj, din lemn sau plastic. Cu ele tăiem, netezim și scobim lutul.' }, s: { obiecte: cu(MASA, 'estec', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Un desen are două dimensiuni: lățime și înălțime. O lucrare în volum are și a treia dimensiune, adâncimea. De aceea o putem ocoli și privi din toate părțile.', s: { obiecte: DIM } },
  { c: 'B', poza: 'arata', t: 'Sculptorii lucrează în două feluri. Prin adăugare, punem material peste material, ca atunci când modelăm lutul. Prin scoatere, cioplim dintr-un bloc de piatră sau de lemn tot ce e în plus.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Un sculptor cioplește o statuie dintr-un bloc de piatră. Cum lucrează?', var: ['prin scoatere', 'prin adăugare', 'prin pictare'], corect: 'prin scoatere', bine: 'Bravo! Din piatră nu poți adăuga, doar scoți bucățile în plus, până apare forma.', rau: 'Când cioplește piatra, sculptorul scoate material. Prin adăugare lucrăm când punem lut peste lut.' }, s: { obiecte: cu(DOUA, ['sc', 'scE'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Relieful este modelajul în plan: formele ies dintr-un fond plat și le privim din față. Când ies doar puțin, ca pe o monedă, avem un basorelief.', s: { obiecte: cu(RELIEF, ['r1', 'moneda'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când formele ies mult, aproape desprinse de fond, avem un altorelief. Iar când forma e scobită în placă, ca o urmă de pas în nisip, avem un relief adâncit.', s: { obiecte: cu(RELIEF, ['r2', 'r3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pe o monedă, desenul iese foarte puțin din fond. Ce fel de relief este?', var: ['basorelief', 'altorelief', 'relief adâncit'], corect: 'basorelief', bine: 'Corect! Formele ies doar puțin, deci este un basorelief.', rau: 'Când formele ies doar puțin din fond, avem un basorelief. Altorelieful iese mult, iar relieful adâncit e scobit.' }, s: { obiecte: RELIEF } },
  { c: 'B', poza: 'arata', t: 'Linia poate sta pe o placă, ca un desen din suluri subțiri. Poate urca și în spațiu, dintr-o sârmă moale. Iar sulurile puse în cerc, unul peste altul, devin chiar un vas.', s: { obiecte: LINIA } },
  { c: 'B', poza: 'arata', t: 'Sârma o alegem moale și îmbrăcată în plastic. Capetele ei le îndoim spre interior, ca să nu zgârie pe nimeni.' },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum modelăm împreună un arici în volum. Facem o bilă pentru corp și alungim un capăt, pentru bot. Rotim des planșeta și netezim forma.', s: { obiecte: ARICI } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încep cu țepii? Sunt partea cea mai frumoasă.' },
  { c: 'B', poza: 'arata', t: 'Țepii vin la sfârșit. Întâi forma mare, apoi detaliile, altfel le strivim când mai modelăm corpul. Țepii îi facem prin ciupire sau prin crestături mici cu estecul.', s: { obiecte: cu(ARICI, 'a4', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'Acum un relief. Întindem o placă de lut între două rigle și apăsăm în ea o frunză adevărată. Când o ridicăm, rămân urmele nervurilor. Am obținut un relief adâncit.', s: { obiecte: [{ k: 'frunza', e: '🍁', l: 'amprenta frunzei', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am pus o ciupercă de lut lângă frunză, dar a căzut de pe placă.' },
  { c: 'B', poza: 'arata', t: 'Lutul nu se lipește doar apăsat. Zgâriem ambele fețe, punem un strop de barbotină, adică lut amestecat cu apă, apăsăm și netezim îmbinarea.', s: { obiecte: LIPIRE } },
  { c: 'B', q: { text: 'Ce facem întâi, ca să lipim două bucăți de lut?', var: ['zgâriem fețele', 'turnăm multă apă', 'uscăm lutul'], corect: 'zgâriem fețele', bine: 'Bravo! Zgârieturile se prind una de alta, iar barbotina le unește.', rau: 'Întâi zgâriem ambele fețe, apoi punem barbotină și apăsăm. Apa multă face din lut noroi.' }, s: { obiecte: cu(LIPIRE, 'li1', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: figurina mare și plină. Se usucă greu și poate crăpa, mai ales în cuptor. De aceea o scobim pe dinăuntru, cu pereți cam cât grosimea unui deget.', s: { obiecte: cu(CAPCANE, 'cp1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: uscarea prea repede. Pe calorifer sau în soare, marginile se usucă înaintea mijlocului și lutul crapă. Lăsăm lucrarea să se usuce încet, la umbră.', s: { obiecte: cu(CAPCANE, 'cp2', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde punem la uscat o figurină de lut?', var: ['la umbră, încet', 'pe calorifer', 'în soare puternic'], corect: 'la umbră, încet', bine: 'Corect! Uscată încet, la umbră, figurina se usucă la fel peste tot și nu crapă.', rau: 'Căldura mare usucă marginile prea repede și lutul crapă. Punem figurina la umbră, să se usuce încet.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: detaliile subțiri, lăsate în aer. O coadă lungă sau picioare subțiri se rup ușor. Le lipim strâns de corp sau le sprijinim pe o armătură de sârmă.', s: { obiecte: cu(CAPCANE, 'cp3', { lumina: true }) } },
  { c: 'B', q: { text: 'Lutul începe să crape la margini în timp ce lucrezi. Ce faci?', var: ['îl umezesc puțin', 'torn multă apă', 'îl pun la soare'], corect: 'îl umezesc puțin', bine: 'Bravo! Câteva picături, cu degetul ud, îl fac din nou moale.', rau: 'Lutul a început să se usuce. Îl umezim puțin, cu degetul ud. Apa multă îl transformă în noroi.' }, s: { obiecte: cu(CAPCANE, 'cp4', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Sculptorul Constantin Brâncuși s-a născut la Hobița, în Gorj. La Târgu Jiu se află ansamblul lui în aer liber: Masa Tăcerii, Poarta Sărutului și Coloana fără sfârșit.', s: { obiecte: TARGU } },
  { c: 'B', poza: 'arata', t: 'Coloana fără sfârșit este făcută din aceeași piesă, repetată de mai multe ori, una peste alta. O piesă care se repetă se numește modul.', s: { obiecte: cu(TARGU, 'tj3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește piesa care se repetă în Coloana fără sfârșit?', var: ['modul', 'tipar', 'sul'], corect: 'modul', bine: 'Corect! Modulul se repetă și dă coloanei ritmul ei, ca un cântec.', rau: 'Piesa care se repetă se numește modul. Coloana e făcută din module puse unul peste altul.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu vreau să fac un vas pentru creioane, din suluri, ca olarii de demult!' },
  { c: 'B', poza: 'arata', t: 'Facem baza dintr-o placă rotundă. Rulăm suluri groase cât un creion și le punem în cerc, rând peste rând. Pe dinăuntru le unim și le netezim cu degetul.', s: { obiecte: VAS } },
  { c: 'B', q: { text: 'Sulurile puse rând peste rând au devenit un vas. Ce fel de lucrare este acum?', var: ['în volum', 'un basorelief', 'un desen'], corect: 'în volum', bine: 'Bravo! Vasul se vede din toate părțile, deci e o lucrare în volum, construită din linii.', rau: 'Vasul se poate ocoli și privi din toate părțile, deci este o lucrare în volum.' }, s: { obiecte: [{ k: 'vasF', e: '🏺', l: 'vasul din suluri', x: 312, y: 160, m: 140 }] } },
  { c: 'B', poza: 'bucuros', t: 'La sfârșit, lutul rămas intră în pungă, iar masa o ștergem cu o cârpă umedă. Nu măturăm praful de lut uscat, ca să nu-l respirăm.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre modelaj.', s: { obiecte: [], card: { titlu: '⭐ Modelajul', randuri: ['Volumul are și adâncime: îl privim din toate părțile.', 'Relieful: basorelief, altorelief sau relief adâncit.', 'Linia: suluri pe o placă sau sârmă moale în spațiu.', 'Lutul se lipește pe fețe zgâriate, cu barbotină.', 'Lucrarea se usucă încet, iar în cuptor o pune doar adultul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Volumul se privește din toate părțile, relieful iese dintr-o placă, linia se face din suluri sau sârmă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('O statuie pe care o putem ocoli este o lucrare în...', null, 'volum', ['relief', 'colaj'], 'Volumul are și adâncime, deci îl ocolim.'),
    b('Lutul amestecat cu apă, folosit ca lipici, se numește...', null, 'barbotină', ['plastilină', 'acuarelă'], 'Barbotina este lut subțiat cu apă.'),
    b('Uneltele de modelaj se numesc...', null, 'estecuri', ['pensule', 'ace'], 'Cu estecurile tăiem, netezim și scobim lutul.'),
    // mediu
    e('🪙 Desenul de pe o monedă, care iese puțin, este un...', 'Desenul de pe o monedă iese puțin din fond. Ce fel de relief este?', 'basorelief', ['altorelief', 'volum'], 'Basorelieful are forme care ies doar puțin.'),
    e('Urma unei frunze apăsate în lut este un relief...', null, 'adâncit', ['ridicat', 'pictat'], 'Forma scobită în placă face un relief adâncit.'),
    e('Lutul devine ceramică după ce este...', null, 'ars în cuptor', ['uscat la soare', 'pus în apă'], 'Doar arderea în cuptor, făcută de un adult, îl face ceramică.'),
    // de gândire
    e('Un sculptor cioplește lemnul. El lucrează prin...', null, 'scoatere', ['adăugare', 'lipire'], 'Din lemn scoatem bucățile în plus, până apare forma.'),
    e('O figurină mare de lut o scobim pe dinăuntru, ca să...', null, 'nu crape', ['fie mai grea', 'se lipească'], 'Figurina plină se usucă greu și crapă. Pereții subțiri se usucă la fel.'),
  ];
}
