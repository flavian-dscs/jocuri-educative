// Limba și literatura română, clasa a IV-a (varianta Integrală): scriem un portret după un plan simplu – toată lecția,
// spusă concis. Ce știm deja (descrierea, însușirile, alineatul, introducerea, cuprinsul, încheierea); ce este portretul
// (trăsăturile fizice și trăsăturile morale; portretul și autoportretul); planul simplu (Cine este? Cum arată? Cum este?
// Ce simt eu?; fiecare răspuns devine un alineat); cuvintele potrivite (însușiri precise, comparații cu „ca”, verbe de
// mișcare; de la întreg la detaliu; trăsătura și dovada; cuvintele de legătură); de la plan la text (planul, ciorna,
// textul, revizuirea, titlul); capcane (lista cu „are”, amestecul, trăsătura nedovedită, cuvintele care rănesc);
// aplicăm: revizuim portretul bunicului și trecem prin lista de verificare.
// Programa: CS 4.3. Texte originale: ciorna și portretul Dariei, portretul bunicului Toma, de Bipo.
// Variantele De bază și Completă: cl4-portretul-scris(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-portretul-scris-integral', baza: 'cl4-portretul-scris', titlu: 'Scriem un portret după un plan simplu', icon: '✍️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-portretul-scris'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este portretul', 'Planul simplu', 'Cuvintele potrivite', 'De la plan la text', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', CER = '#e0f2fe';
const et = (k, w, y, bg = ALB, m = 22, x = 312) => ({ k, w, box: true, bg, m, x, y });
const em = (e, y = 90, m = 80, x = 312) => ({ k: 'em', e, x, y, m });
const ob = (k, e, l, x, y = 130, m = 66) => ({ k, e, l, x, y, m, ...(l.length > 12 ? { cls: 'ingust' } : {}) });

const STIM = coloanaCuv([
  ['s1', 'descrierea: arătăm cu vorbe cum este ceva'],
  ['s2', 'însușirile: înalt, harnic, castaniu'],
  ['s3', 'alineatul: rândul nou, puțin mai la dreapta'],
  ['s4', 'introducere · cuprins · încheiere'],
], 70, { m: 20, bg: CER }, 75);
const PORTRET = [
  ob('f1', '👀', 'trăsături fizice: cum arată', 160, 120, 80), ob('f2', '💛', 'trăsături morale: cum este', 464, 120, 80),
  et('f3', 'înalt, ochi verzi, păr creț', 260, ALB, 21, 160), et('f4', 'harnic, glumeț, răbdător', 260, VERDE, 21, 464),
];
const PLAN = coloanaCuv([
  ['p1', '1. Cine este? (introducerea)'],
  ['p2', '2. Cum arată? (cuprinsul)'],
  ['p3', '3. Cum este? (cuprinsul)'],
  ['p4', '4. Ce simt eu pentru el? (încheierea)'],
], 70, { m: 23, bg: GALBEN }, 75);
const PRECIS = [
  et('a1', 'păr frumos', 70, ROSU, 26, 170), et('a2', 'păr creț și castaniu', 70, VERDE, 24, 450),
  et('a3', 'ochi drăguți', 150, ROSU, 26, 170), et('a4', 'ochi verzi ca frunza', 150, VERDE, 24, 450),
  et('a5', 'e mare', 230, ROSU, 26, 170), et('a6', 'e înalt cât ușa', 230, VERDE, 24, 450),
  { k: 'a7', w: 'general  →  precis, cu o comparație', m: 21, c: GALBEN, x: 312, y: 310 },
];
const MISCARE = [
  em('🏃', 80, 70),
  ...coloanaCuv([['m1', 'urcă scările câte două'], ['m2', 'fluieră când e vesel'], ['m3', 'își împinge ochelarii pe nas']], 170, { m: 22, bg: VERDE }, 60),
];
const DOVADA = [
  et('d1', 'trăsătura: Bunica este darnică.', 80, GALBEN, 24),
  { k: 'd2', w: '↓', m: 30, c: GALBEN, x: 312, y: 140 },
  et('d3', 'dovada: Tricotează fulare pentru toți nepoții.', 200, VERDE, 20),
  et('d4', 'trăsătura + o faptă care o dovedește', 300, ALB, 22),
];
const LEGATURA = coloanaCuv([['l1', 'Pe lângă asta, …'], ['l2', 'Mai mult decât atât, …'], ['l3', 'Dar cel mai mult îmi place că …']], 100, { m: 24, bg: ALB }, 80);
const ETAPE = [
  ob('e1', '🗺️', 'planul', 90, 130, 60), ob('e2', '📝', 'ciorna', 236, 130, 60),
  ob('e3', '📄', 'textul', 388, 130, 60), ob('e4', '🔍', 'revizuirea', 534, 130, 60),
  et('e5', 'cele patru etape ale scriitorului', 290, GALBEN, 22),
];
const CIORNA = [
  { k: 'ct', w: 'Ciorna mea: Daria, prietena mea', m: 21, c: GALBEN, x: 312, y: 30 },
  ...coloanaCuv([
    ['c1', 'Cine? Daria, colegă de bancă din clasa întâi'],
    ['c2', 'Cum arată? mică, codițe roșcate, pistrui, ghiozdan verde'],
    ['c3', 'Cum este? curioasă: întreabă de toate; săritoare'],
    ['c4', 'Ce simt? mă bucur că o am prietenă'],
  ], 90, { m: 18, bg: ALB }, 70),
];
const TEXT_DARIA = [
  { k: 'xt', w: 'Fetița cu o mie de întrebări', m: 21, c: GALBEN, x: 312, y: 26 },
  ...coloanaCuv([
    ['x1', 'Daria este colega mea de bancă din clasa întâi.'],
    ['x2', 'E cea mai scundă din clasă. Are codițe roșcate și'],
    ['x3', 'pistrui presărați pe nas ca boabele de mac.'],
    ['x4', 'Daria e foarte curioasă: întreabă de toate.'],
    ['x5', 'Pe lângă asta, e săritoare: îmi dă mereu radiera.'],
    ['x6', 'Mă bucur că o am prietenă. Lângă ea nu mă plictisesc.'],
  ], 72, { m: 17, bg: ALB }, 52),
];
const LISTA_ARE = [et('r1', 'Are păr alb. Are ochelari. Are baston.', 120, ROSU, 22), et('r2', 'Poartă ochelari rotunzi și se sprijină', 230, VERDE, 21), et('r3', 'într-un baston din lemn de nuc.', 280, VERDE, 21)];
const TOMA = [
  { k: 'tt', w: 'Bunicul meu, de Andrei', m: 21, c: GALBEN, x: 312, y: 30 },
  ...coloanaCuv([
    ['t1', 'Bunicul meu se numește Toma.'],
    ['t2', 'Are păr alb. Are ochelari. Are mâini mari.'],
    ['t3', 'Este bun. Este foarte bun.'],
    ['t4', 'Are o grădină.'],
    ['t5', 'Îl iubesc.'],
  ], 90, { m: 21, bg: ALB }, 58),
];
const TOMA_BUN = [
  { k: 'tt', w: 'Bunicul-grădinar', m: 21, c: GALBEN, x: 312, y: 26 },
  ...coloanaCuv([
    ['t1', 'Bunicul meu, Toma, locuiește la țară.'],
    ['t2', 'Părul îi e alb ca neaua, iar ochelarii rotunzi'],
    ['t3', 'îi alunecă pe nas. Are mâini mari și aspre.'],
    ['t4', 'Este răbdător: m-a învățat să altoiesc un măr.'],
    ['t5', 'Mai mult decât atât, e darnic: dă roșii vecinilor.'],
    ['t6', 'Lângă bunicul mă simt liniștit și ocrotit.'],
  ], 72, { m: 17, bg: VERDE }, 52),
];
const VERIFICARE = coloanaCuv([
  ['v1', 'Am urmat planul, pe alineate?'],
  ['v2', 'Am însușiri precise și o comparație?'],
  ['v3', 'Fiecare trăsătură are o faptă?'],
  ['v4', 'Am un titlu potrivit?'],
  ['v5', 'Ortografia și punctuația sunt corecte?'],
], 60, { m: 22, bg: ALB }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre portret: ce este, ce plan are, ce cuvinte alegem și cum scriem pas cu pas portretul unei persoane dragi.', s: { obiecte: [em('🖼️', 170, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Am citit portrete frumoase în cărți. Pot să scriu și eu unul la fel?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Sigur! Întâi, ce știi deja. Descrierea arată cu vorbe cum este ceva. Însușirile spun cum este: înalt, harnic, castaniu. O compunere are introducere, cuprins și încheiere, iar fiecare idee nouă începe cu alineat.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Care cuvânt este o însușire?', var: ['harnic', 'bunica', 'aleargă'], corect: 'harnic', bine: 'Corect! Harnic spune cum este cineva.', rau: 'Însușirea spune cum este cineva sau ceva. Bunica este un nume, aleargă este o acțiune. Harnic este însușirea.' }, s: { obiecte: cu(STIM, 's2', { lumina: true }) } },
  { c: 'B', q: { text: 'De unde știe cititorul că începe o idee nouă?', var: ['de la alineat', 'de la culoarea cernelii', 'de la titlu'], corect: 'de la alineat', bine: 'Bravo! Alineatul, rândul nou început puțin mai la dreapta, anunță o idee nouă.', rau: 'O idee nouă începe pe rând nou, puțin mai la dreapta. Acesta este alineatul.' }, s: { obiecte: cu(STIM, 's3', { lumina: true }) } },

  // Ce este portretul
  { cap: 2, c: 'B', poza: 'arata', t: 'Portretul este descrierea unei persoane. Ca un pictor, desenăm omul, dar cu vorbe. Un portret bun are două părți: trăsăturile fizice, adică cum arată, și trăsăturile morale, adică cum este ca om.', s: { obiecte: PORTRET } },
  { c: 'B', poza: 'arata', t: 'Trăsăturile fizice se văd: statura, fața, ochii, părul, hainele. Trăsăturile morale nu se văd cu ochii. Le cunoaștem din faptele omului, din vorbele și din obiceiurile lui: e harnic, glumeț, răbdător.', s: { obiecte: cu(PORTRET, ['f2', 'f4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este o trăsătură morală?', var: ['răbdător', 'cu ochi verzi', 'înalt'], corect: 'răbdător', bine: 'Corect! Răbdarea nu se vede cu ochii, o cunoaștem din fapte.', rau: 'Ochii verzi și înălțimea se văd: sunt trăsături fizice. Răbdător spune cum este omul: trăsătură morală.' }, s: { obiecte: PORTRET } },
  { c: 'B', q: { text: 'Cum se numește portretul în care te descrii pe tine?', var: ['autoportret', 'scrisoare', 'rezumat'], corect: 'autoportret', bine: 'Bravo! Auto înseamnă singur, despre sine. În autoportret vorbești despre tine, la persoana întâi.', rau: 'Când te descrii pe tine, scrii un autoportret. Auto înseamnă despre sine.' } },
  { c: 'C', poza: 'gandeste', t: 'Și portretul cuiva îl scriu la persoana a treia, cu el și ea?' },
  { c: 'B', poza: 'arata', t: 'Da. Despre persoana descrisă vorbim la persoana a treia: el poartă, ea zâmbește. Doar în încheiere, când spui ce simți, treci la persoana întâi: eu mă bucur. Autoportretul îl scrii tot la persoana întâi.' },

  // Planul simplu
  { cap: 3, c: 'B', poza: 'arata', t: 'Portretul îl scriem după un plan simplu, adică o listă de întrebări. Cine este? Cum arată? Cum este? Ce simt eu pentru el? Fiecare răspuns devine un alineat.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Primul alineat este introducerea: cine este persoana, cum se numește, de unde o cunoști. Cele două din mijloc formează cuprinsul: întâi cum arată, apoi cum este. Ultimul alineat este încheierea: ce simți tu pentru ea.', s: { obiecte: cu(PLAN, ['p2', 'p3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încep cu cum este și apoi să scriu cum arată?' },
  { c: 'B', poza: 'arata', t: 'De obicei, mergem de la ce se vede la ce nu se vede: întâi cum arată, apoi cum este. Important e să nu sărim de la una la alta și înapoi. Fiecare parte are alineatul ei.' },
  { c: 'B', q: { text: 'În ce alineat scriem ce simțim pentru persoana descrisă?', var: ['în încheiere', 'în introducere', 'la cum arată'], corect: 'în încheiere', bine: 'Corect! Încheierea spune ce simți tu pentru acea persoană.', rau: 'Ultima întrebare din plan, Ce simt eu?, devine încheierea.' }, s: { obiecte: cu(PLAN, 'p4', { lumina: true }) } },

  // Cuvintele potrivite
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, cuvintele. Pentru cum arată, alegem însușiri precise. În loc de păr frumos, scriem păr creț și castaniu. O comparație cu ca îl ajută pe cititor să vadă: ochi verzi ca frunza.', s: { obiecte: PRECIS } },
  { c: 'B', poza: 'arata', t: 'Descriem în ordine, de la întreg la detaliu, așa cum privește ochiul. Întâi statura, apoi fața, ochii și părul, la sfârșit hainele sau un lucru care îl deosebește de alții.' },
  { c: 'B', q: { text: 'Care propoziție descrie mai precis?', var: ['Are ochii albaștri ca cerul.', 'Are ochi frumoși.', 'Are niște ochi.'], corect: 'Are ochii albaștri ca cerul.', bine: 'Bravo! Ai o însușire precisă, albaștri, și o comparație, ca cerul.', rau: 'Frumoși nu spune cum sunt ochii. Albaștri ca cerul îl ajută pe cititor să-i vadă.' }, s: { obiecte: PRECIS } },
  { c: 'B', poza: 'arata', t: 'Un portret prinde viață când omul se mișcă. Folosim verbe potrivite: urcă scările câte două, fluieră când e vesel, își împinge ochelarii pe nas. Din mișcări îl vedem ca într-un film.', s: { obiecte: MISCARE } },
  { c: 'B', q: { text: 'Care propoziție arată persoana în mișcare?', var: ['Bunicul pășește rar, sprijinit în baston.', 'Bunicul are un baston.', 'Bunicul e bătrân.'], corect: 'Bunicul pășește rar, sprijinit în baston.', bine: 'Bravo! Verbul pășește ni-l arată pe bunic mergând, ca într-un film.', rau: 'Are și e nu arată nicio mișcare. Pășește rar, sprijinit în baston ni-l arată pe bunic mergând.' }, s: { obiecte: MISCARE } },
  { c: 'B', poza: 'arata', t: 'Pentru cum este, folosim formula: trăsătura, apoi dovada. Bunica este darnică: tricotează fulare pentru toți nepoții. Fără dovadă, cititorul trebuie să ne creadă pe cuvânt.', s: { obiecte: DOVADA } },
  { c: 'B', q: { text: 'Care faptă dovedește că fratele meu e glumeț?', var: ['imită vocile din desene', 'are hanorac galben', 'locuiește la bloc'], corect: 'imită vocile din desene', bine: 'Corect! Imitațiile lui îi fac pe toți să râdă. Asta e o dovadă.', rau: 'Hanoracul și blocul nu spun nimic despre glume. Faptul că imită vocile din desene dovedește că e glumeț.' }, s: { obiecte: DOVADA } },
  { c: 'B', poza: 'arata', t: 'Alineatele se leagă prin cuvinte de legătură: pe lângă asta, mai mult decât atât, dar cel mai mult îmi place că. Ele duc cititorul ușor de la o idee la alta.', s: { obiecte: LEGATURA } },
  { c: 'B', q: { text: 'Ce face o comparație într-un portret?', var: ['îl ajută pe cititor să vadă', 'lungește textul', 'înlocuiește titlul'], corect: 'îl ajută pe cititor să vadă', bine: 'Bravo! Pistrui ca boabele de mac: cititorul vede imediat chipul.', rau: 'Comparația cu ca leagă ce descriem de ceva cunoscut, iar cititorul vede mai ușor.' } },

  // De la plan la text
  { cap: 5, c: 'B', poza: 'arata', t: 'Scriitorii lucrează în patru etape. Fac planul. Notează ideile pe ciornă, repede, fără grija greșelilor. Scriu textul pe alineate. Apoi îl revizuiesc, adică îl recitesc și îl îmbunătățesc.', s: { obiecte: ETAPE } },
  { c: 'B', poza: 'arata', t: 'Uite ciorna mea despre Daria, o fetiță inventată. În dreptul fiecărei întrebări din plan am notat doar cuvinte-cheie, nu propoziții întregi.', s: { obiecte: CIORNA } },
  { c: 'C', poza: 'gandeste', t: 'Încerc eu alineatul despre cum arată. Daria e mică. Are codițe roșcate. Are pistrui. Are un ghiozdan verde.' },
  { c: 'B', poza: 'arata', t: 'Bun început, ai mers de la întreg la detaliu! Dar cuvântul are se repetă de trei ori. Legăm propozițiile și adăugăm o comparație: are codițe roșcate și pistrui presărați pe nas ca boabele de mac.', s: { obiecte: cu(CIORNA, 'c2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Iată textul gata, pe alineate. Are și un titlu care trezește curiozitatea: Fetița cu o mie de întrebări. Observă cuvântul de legătură pe lângă asta și încheierea, care spune ce simt.', s: { obiecte: TEXT_DARIA } },
  { c: 'B', q: { text: 'Ce dovedește că Daria e săritoare?', var: ['îmi dă mereu radiera', 'are codițe roșcate', 'e cea mai scundă'], corect: 'îmi dă mereu radiera', bine: 'Corect! E o faptă, iar fapta dovedește trăsătura.', rau: 'Codițele și înălțimea sunt trăsături fizice. Faptul că îmi dă radiera dovedește că e săritoare.' }, s: { obiecte: cu(TEXT_DARIA, 'x5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce titlu se potrivește cel mai bine unui portret?', var: ['Fetița cu o mie de întrebări', 'Compunere', 'Descrierea mea de azi'], corect: 'Fetița cu o mie de întrebări', bine: 'Bravo! Titlul trezește curiozitatea și spune ceva despre persoană.', rau: 'Compunere nu spune nimic despre persoană. Un titlu bun trezește curiozitatea: Fetița cu o mie de întrebări.' }, s: { obiecte: cu(TEXT_DARIA, 'xt', { lumina: true }) } },

  // Capcane
  { cap: 6, c: 'B', poza: 'gandeste', t: 'Prima capcană: lista cu are. Are păr alb. Are ochelari. Are baston. Sună ca o listă de cumpărături. Legăm propozițiile și schimbăm verbele: poartă, privește, se sprijină.', s: { obiecte: [{ ...LISTA_ARE[0], tai: true }, LISTA_ARE[1], LISTA_ARE[2]] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: amestecul. E înalt. E glumeț. Are ochi verzi. Ne ajută. Sărim de la cum arată la cum este și înapoi, iar cititorul se încurcă. Ținem ordinea planului.' },
  { c: 'B', q: { text: 'În ce alineat mutăm propoziția „Îi place să-și ajute vecinii.”?', rostit: 'În ce alineat mutăm propoziția: îi place să-și ajute vecinii?', var: ['la cum este', 'la cum arată', 'în introducere'], corect: 'la cum este', bine: 'Corect! Ajutorul dat vecinilor arată ce fel de om este, o trăsătură morală.', rau: 'Ajutorul dat vecinilor nu se vede pe chip. Arată cum este omul, deci merge la cum este.' }, s: { obiecte: cu(PLAN, 'p3', { lumina: true }) } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: trăsătura generală, fără dovadă. Propoziții ca: E bun, e foarte bun nu ne spun mare lucru. Alegem un cuvânt mai precis, ca darnic, răbdător sau săritor, și îl dovedim printr-o faptă.' },
  { c: 'B', q: { text: 'Care cuvânt spune mai precis decât „bun”?', rostit: 'Care cuvânt spune mai precis decât cuvântul bun?', var: ['săritor', 'mare', 'frumos'], corect: 'săritor', bine: 'Corect! Săritor spune exact cum e bun: îi ajută pe alții.', rau: 'Mare și frumos sunt tot generale. Săritor spune exact cum e omul: îi ajută pe alții.' } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană: cuvintele care rănesc. Un portret nu este o glumă pe seama cuiva. Scriem adevărul cu blândețe, fără porecle. Iar dacă îl citim altora, îi cerem voie persoanei descrise.' },
  { c: 'B', q: { text: 'Care propoziție descrie cu respect?', var: ['Are obrajii rotunzi și rumeni.', 'Are niște obraji caraghioși.', 'Arată ciudat.'], corect: 'Are obrajii rotunzi și rumeni.', bine: 'Bravo! Ai descris precis, dar cu blândețe.', rau: 'Celelalte jignesc. Putem spune același lucru cu blândețe: are obrajii rotunzi și rumeni.' } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Andrei a scris despre bunicul lui, dar textul are nevoie de revizuire. Citește-l și gândește-te ce i-ai spune.', s: { obiecte: TOMA } },
  { c: 'B', q: { text: 'Ce lipsește cel mai mult din textul lui Andrei?', var: ['faptele care dovedesc', 'numele bunicului', 'semnătura'], corect: 'faptele care dovedesc', bine: 'Exact! Bun, foarte bun nu ne spune ce face bunicul. Avem nevoie de fapte.', rau: 'Numele există. Lipsesc faptele: ce face bunicul, ca să vedem că este bun.' }, s: { obiecte: cu(TOMA, 't3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Pot să ajut? Bunicul are o grădină. Poate scriem ce face în ea și ce ne dă din ea!' },
  { c: 'B', poza: 'bucuros', t: 'Exact așa a făcut Andrei. Uite textul revizuit. Însușirile sunt precise, are o comparație, fiecare trăsătură are o faptă, iar încheierea spune ce simte el lângă bunic.', s: { obiecte: TOMA_BUN } },
  { c: 'B', q: { text: 'Cu ce a înlocuit Andrei „Este bun. Este foarte bun.”?', rostit: 'Cu ce a înlocuit Andrei propozițiile: este bun, este foarte bun?', var: ['răbdător și darnic, cu fapte', 'cu un desen', 'cu o listă cu are'], corect: 'răbdător și darnic, cu fapte', bine: 'Corect! Cuvinte precise, fiecare cu dovada lui: altoitul mărului și roșiile date vecinilor.', rau: 'Andrei a ales cuvinte precise, răbdător și darnic, și a adăugat câte o faptă pentru fiecare.' }, s: { obiecte: cu(TOMA_BUN, ['t4', 't5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, citește-ți textul cu voce tare și treci prin lista de verificare. Nu uita de ortografie și de punctuație: și ele fac parte din revizuire.', s: { obiecte: VERIFICARE } },
  { c: 'B', q: { text: 'Ce faci după ce ai terminat de scris portretul?', var: ['îl recitesc cu lista de verificare', 'îl predau fără să-l citesc', 'îl rup și încep altul'], corect: 'îl recitesc cu lista de verificare', bine: 'Bravo! Revizuirea este ultima etapă a scriitorului.', rau: 'Ultima etapă este revizuirea: recitim textul cu lista de verificare și îl îmbunătățim.' }, s: { obiecte: VERIFICARE } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Portretul: descrierea unei persoane.', 'Trăsături fizice: cum arată. Trăsături morale: cum este.', 'Planul: Cine este? Cum arată? Cum este? Ce simt eu?', 'Fiecare răspuns din plan devine un alineat.', 'Însușiri precise, comparații cu ca, verbe de mișcare.', 'Trăsătura morală are nevoie de o faptă care o dovedește.', 'Etapele: plan, ciornă, text, revizuire.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Portret: descrierea unei persoane.', 'Autoportret: portretul în care te descrii pe tine.', 'Ciornă: foaia pe care notăm ideile, înainte de text.', 'A revizui: a reciti un text și a-l îmbunătăți.', 'Comparație: legăm ce descriem de ceva cunoscut, cu ca.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Portretul este descrierea unei persoane: cum arată (trăsături fizice) și cum este (trăsături morale).',
    'Planul simplu: Cine este? Cum arată? Cum este? Ce simt eu pentru el? Fiecare răspuns devine un alineat.',
    'Introducerea spune cine este persoana; cuprinsul, cum arată și cum este; încheierea, ce simțim noi.',
    'Pentru cum arată: de la întreg la detaliu, însușiri precise, comparații cu „ca”, verbe de mișcare.',
    'Pentru cum este: trăsătura și o faptă care o dovedește („Este darnică: tricotează fulare pentru nepoți.”).',
    'Etapele: planul, ciorna, textul pe alineate, revizuirea (și ortografia, și punctuația).',
    'Scriem cu respect, fără cuvinte care rănesc; alegem un titlu care trezește curiozitatea.',
  ],
  cuvinte: [
    { cuvant: 'portret', sens: 'descrierea unei persoane' },
    { cuvant: 'autoportret', sens: 'portretul în care te descrii pe tine' },
    { cuvant: 'trăsături fizice', sens: 'cum arată o persoană: statura, fața, părul, hainele' },
    { cuvant: 'trăsături morale', sens: 'cum este o persoană ca om: harnică, glumeață, răbdătoare' },
    { cuvant: 'ciornă', sens: 'foaia pe care notăm ideile repede, înainte de text' },
    { cuvant: 'a revizui', sens: 'a reciti un text și a-l îmbunătăți' },
  ],
  intrebari: [
    { q: 'Scrie planul simplu al unui portret.', r: 'Cine este? Cum arată? Cum este? Ce simt eu pentru el?' },
    { q: 'Înlocuiește cu ceva mai precis: „Are păr frumos.”', r: 'De exemplu: „Are părul creț și castaniu, ca alunele.”' },
    { q: 'Dovedește printr-o faptă: „Fratele meu este săritor.”', r: 'De exemplu: „Mă ajută mereu la teme când nu înțeleg ceva.”' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Planul: cine este, cum arată, cum este, ce simt eu. Trăsătura are nevoie de o faptă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce este un portret?', null, 'descrierea unei persoane', ['o poveste cu zâne', 'o scrisoare'], 'Portretul desenează cu vorbe o persoană.'),
    e('Care este o trăsătură fizică?', null, 'păr creț', ['harnic', 'glumeț'], 'Trăsăturile fizice se văd cu ochii.'),
    e('Care este o trăsătură morală?', null, 'darnic', ['înalt', 'cu ochi căprui'], 'Trăsăturile morale spun cum este omul.'),
    e('Cu ce întrebare începe planul portretului?', null, 'Cine este?', ['Ce simt eu?', 'Cum arată?'], 'Introducerea spune cine este persoana.'),
    // mediu
    e('Ce devine fiecare răspuns din plan?', null, 'un alineat', ['un titlu', 'o poezie'], 'Fiecare idee nouă începe cu alineat.'),
    e('Care descriere e mai precisă?', null, 'ochi căprui ca alunele', ['ochi frumoși', 'niște ochi'], 'Alegem o însușire precisă și o comparație.'),
    e('Ce scriem după o trăsătură morală?', null, 'o faptă care o dovedește', ['încă o trăsătură', 'nimic'], 'Bunica este darnică: tricotează fulare pentru nepoți.'),
    e('Ce este ciorna?', null, 'foaia cu ideile, înainte de text', ['textul final', 'titlul compunerii'], 'Pe ciornă notăm repede cuvinte-cheie.'),
    e('Care verb face portretul mai viu?', null, 'urcă scările câte două', ['are', 'este'], 'Verbele de mișcare ne arată omul ca într-un film.'),
    // de gândire
    e('Ce greșeală are: „Are păr alb. Are ochelari. Are baston.”?', 'Ce greșeală are textul: are păr alb, are ochelari, are baston?', 'repetă cuvântul are', ['nu are titlu', 'e prea lung'], 'Legăm propozițiile și schimbăm verbele: poartă, se sprijină.'),
    e('În ce parte a planului scriem: „Îmi dă mereu ultima bomboană.”?', 'În ce parte a planului scriem propoziția: îmi dă mereu ultima bomboană?', 'la cum este', ['la cum arată', 'la cine este'], 'Fapta dovedește o trăsătură morală: e darnic.'),
    e('Care propoziție descrie cu respect?', null, 'Are nasul ușor cârn.', ['Are un nas caraghios.', 'E urât.'], 'Scriem adevărul cu blândețe, fără să jignim.'),
    e('Ce înseamnă a revizui textul?', null, 'a-l reciti și a-l îmbunătăți', ['a-l arunca', 'a-l copia'], 'Revizuim cuvintele, ordinea, dovezile, ortografia.'),
    e('Ce spunem în încheierea portretului?', null, 'ce simțim pentru acea persoană', ['ce culoare are ghiozdanul', 'cum o cheamă'], 'Ultima întrebare din plan: Ce simt eu?'),
  ];
}
