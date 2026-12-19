// Limba și literatura română, clasa a IV-a (varianta Completă): oferim informații despre universul școlii și despre
// activitățile extrașcolare, pe larg – termenii (informația, sursa, universul școlii, activitatea extrașcolară); cele
// patru întrebări de dinainte (cine întreabă, ce vrea să afle, ce știu sigur și de unde, în ce ordine spun); informațiile
// pe categorii (locuri, program, oameni, reguli, activități); de la general la particular; planul școlii, cu repere și
// cuvinte de poziție (lângă, vizavi de, între, la capătul holului); programul exact, cu un mic calcul de timp; vorbim
// potrivit cu cine ascultă (coleg, adult necunoscut, copil de grădiniță); capcane: prea multe informații deodată, zvonul
// neverificat, părerea spusă ca fapt, datele personale, fotografiile și parola, „Nu știu sigur” cu îndrumare; aplicăm:
// ghid la Ziua porților deschise și fișa unui atelier de la biblioteca din cartier. Varianta De bază: cl4-informatii-scoala.
// Situațiile sunt originale. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-informatii-scoala-complet', baza: 'cl4-informatii-scoala', titlu: 'Oferim informații despre școală și activitățile noastre', icon: '🏫', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-informatii-scoala'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const TERMENI = coloanaCuv([
  ['m1', 'informația: un lucru sigur, care se poate verifica'],
  ['m2', 'sursa: de unde o știm (orar, avizier, un adult)'],
  ['m3', 'universul școlii: locuri, program, oameni, reguli, activități'],
], 110, { m: 17, bg: '#e0f2fe' }, 90);
const EXTRA = [
  { k: 'ex', w: 'Activități extrașcolare', box: true, bg: '#fde68a', m: 24, x: 312, y: 60 },
  { k: 'e1', e: '🏀', l: 'clubul sportiv', x: 90, y: 200, m: 64 },
  { k: 'e2', e: '📚', l: 'biblioteca din cartier', x: 240, y: 200, m: 64 },
  { k: 'e3', e: '⛺', l: 'tabăra', x: 384, y: 200, m: 64 },
  { k: 'e4', e: '🏛️', l: 'atelierul de la muzeu', x: 534, y: 200, m: 64 },
  { k: 'e5', w: 'în afara orelor sau în afara școlii', m: 18, x: 312, y: 330 },
];
const PATRU = [
  { k: 'n1', w: 'Cine mă întreabă?', box: true, bg: '#bfdbfe', m: 22, x: 165, y: 110 },
  { k: 'n2', w: 'Ce vrea să afle?', box: true, bg: '#bbf7d0', m: 22, x: 460, y: 110 },
  { k: 'n3', w: 'Ce știu sigur? De unde?', box: true, bg: '#fde68a', m: 22, x: 165, y: 260 },
  { k: 'n4', w: 'În ce ordine spun?', box: true, bg: '#e9d5ff', m: 22, x: 460, y: 260 },
];
const HARTA = [
  { k: 'hc', w: 'Școala noastră', box: true, bg: '#fde68a', m: 26, x: 312, y: 200 },
  { k: 'h1', w: 'locurile', box: true, bg: '#bfdbfe', m: 21, x: 312, y: 60 },
  { k: 'h2', w: 'programul', box: true, bg: '#bbf7d0', m: 21, x: 520, y: 130 },
  { k: 'h3', w: 'oamenii', box: true, bg: '#fecdd3', m: 21, x: 520, y: 300 },
  { k: 'h4', w: 'regulile', box: true, bg: '#e9d5ff', m: 21, x: 104, y: 300 },
  { k: 'h5', w: 'activitățile', box: true, bg: '#fed7aa', m: 21, x: 104, y: 130 },
];
const ETAJE = [
  { k: 'et', w: 'Școala: parter și două etaje', x: 312, y: 40, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['et2', 'Etajul 2: clasele III–IV, laboratorul'],
    ['et1', 'Etajul 1: clasele I–II, biblioteca'],
    ['et0', 'Parter: secretariat, cabinet medical, cantină, sală de sport'],
  ], 120, { m: 17, bg: '#e0f2fe' }, 85),
  { k: 'sc', e: '🏫', x: 312, y: 360, m: 50 },
];
const PARTER = [
  { k: 'et', w: 'Parterul', x: 312, y: 40, m: 24, c: '#fde68a' },
  { k: 'pa1', w: 'secretariatul', box: true, bg: '#bfdbfe', m: 19, x: 115, y: 160 },
  { k: 'pa2', w: 'cabinetul medical', box: true, bg: '#bfdbfe', m: 19, x: 312, y: 160 },
  { k: 'pa3', w: 'cantina', box: true, bg: '#bfdbfe', m: 19, x: 509, y: 160 },
  { k: 'pa4', e: '🚪', l: 'intrarea', x: 115, y: 290, m: 56 },
  { k: 'pa5', w: 'sala de sport', l: 'la capătul holului', box: true, bg: '#bbf7d0', m: 19, x: 509, y: 290 },
  { k: 'pa6', w: '← hol →', m: 18, x: 312, y: 230, c: '#e0f2fe' },
];
const PROGRAM = [
  { k: 'pr', w: 'Programul', x: 312, y: 40, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['pr1', 'Ora 1: 8:00 – 8:50'],
    ['pr2', 'Pauză: 10 minute'],
    ['pr3', 'Ora 2: începe la … ?'],
  ], 120, { m: 22, bg: '#e0f2fe' }, 80),
];
const ASCULT = [
  { k: 'as1', e: '👦', l: 'un coleg', x: 110, y: 100, m: 70 },
  { k: 'as2', e: '👩', l: 'un adult necunoscut', x: 312, y: 100, m: 70 },
  { k: 'as3', e: '🧒', l: 'un copil de grădiniță', x: 514, y: 100, m: 70 },
  { k: 'aw1', w: 'prietenos', box: true, bg: '#bbf7d0', m: 20, x: 110, y: 260 },
  { k: 'aw2', w: 'politicos: dumneavoastră', box: true, bg: '#bfdbfe', m: 18, x: 312, y: 260 },
  { k: 'aw3', w: 'simplu și pe scurt', box: true, bg: '#fde68a', m: 18, x: 514, y: 260 },
];
const capcana = (e, w, alt = {}) => [{ k: 'cpe', e, x: 312, y: 110, m: 90 }, { k: 'cpw', w, box: true, bg: '#fecdd3', m: 20, x: 312, y: 270, ...alt }];
const PLAN = [
  { k: 'pl', w: 'Planul ghidului', x: 312, y: 36, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['g1', '1. Salutul și cine sunt'],
    ['g2', '2. Școala, pe scurt'],
    ['g3', '3. Locurile, cu repere'],
    ['g4', '4. Programul'],
    ['g5', '5. O activitate'],
    ['g6', '6. Aveți întrebări?'],
  ], 85, { m: 19, bg: '#e0f2fe' }, 55),
];
const FISA = [
  { k: 'fb', w: '📚 Biblioteca din cartier', x: 312, y: 40, m: 24, c: '#fde68a' },
  ...coloanaCuv([
    ['b1', 'Atelier de benzi desenate'],
    ['b2', 'Sâmbăta, 10:00 – 12:00'],
    ['b3', 'Pentru copii de 8–11 ani • Gratuit'],
    ['b4', 'Înscrierea: împreună cu un părinte'],
  ], 110, { m: 20, bg: '#e0f2fe' }, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Săptămâna viitoare, școala ta are Ziua porților deschise. Vin în vizită copiii care vor începe școala și părinții lor, iar clasa ta îi va ghida. Azi învățăm pe larg să oferim informații despre școală și despre activitățile noastre.' },
  { c: 'C', poza: 'gandeste', t: 'Școala o știu pe de rost. Dar de unde încep, când sunt atâtea de spus?' },
  { c: 'B', poza: 'arata', t: 'Câțiva termeni ne ajută. Informația este un lucru sigur, care se poate verifica. Sursa este locul de unde o știm. Universul școlii cuprinde locurile, programul, oamenii, regulile și activitățile ei.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Activitățile extrașcolare se petrec în afara orelor sau în afara școlii: clubul sportiv, biblioteca din cartier, tabăra, atelierele de la muzeu. Și despre ele putem oferi informații.', s: { obiecte: EXTRA } },
  { c: 'B', q: { text: 'Care dintre acestea este o activitate extrașcolară?', rostit: null, var: ['atelierul de la muzeu', 'ora de matematică', 'ora de română'], corect: 'atelierul de la muzeu', bine: 'Corect! Atelierul de la muzeu are loc în afara școlii. Orele de curs fac parte din programul școlii.', rau: 'Orele de matematică și de română sunt în programul școlii. Atelierul de la muzeu este o activitate extrașcolară.' }, s: { obiecte: cu(EXTRA, 'e4', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Înainte să oferim o informație, ne punem patru întrebări. Cine mă întreabă? Ce vrea să afle? Ce știu sigur și de unde știu? În ce ordine spun?', s: { obiecte: PATRU } },
  { c: 'B', poza: 'arata', t: 'Ca să nu amestecăm totul, așezăm informațiile pe categorii. Locurile: unde sunt sălile. Programul: când încep și când se termină orele. Apoi oamenii care ne ajută, regulile și activitățile.', s: { obiecte: HARTA } },
  { c: 'B', q: { text: 'Orele încep la ora opt. În ce categorie așezi această informație?', rostit: null, var: ['programul', 'locurile', 'oamenii'], corect: 'programul', bine: 'Corect! Ora la care încep cursurile ține de program, adică de timp.', rau: 'Locurile spun unde, oamenii spun cine. Ora la care încep cursurile ține de program.' }, s: { obiecte: cu(HARTA, 'h2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când prezentăm școala, mergem de la general la particular. Întâi spunem pe scurt ce este: o clădire cu parter și două etaje. Apoi dăm amănuntele, nivel cu nivel.', s: { obiecte: ETAJE } },
  { c: 'B', poza: 'arata', t: 'Ca să arătăm un loc, folosim repere și cuvinte de poziție: lângă, vizavi de, între, la capătul holului. De exemplu: sala de sport este la parter, la capătul holului.', s: { obiecte: PARTER } },
  { c: 'B', q: { text: 'Uită-te la plan. Ce se află între secretariat și cantină?', rostit: null, var: ['cabinetul medical', 'sala de sport', 'biblioteca'], corect: 'cabinetul medical', bine: 'Bravo! Cuvântul între ne-a ajutat să găsim exact locul, între două repere cunoscute.', rau: 'Pe plan, în mijloc, între secretariat și cantină, este cabinetul medical.' }, s: { obiecte: lumina(PARTER, ['pa1', 'pa3']) } },
  { c: 'B', poza: 'arata', t: 'Programul îl dăm exact. Prima oră începe la ora opt și durează cincizeci de minute. Apoi urmează o pauză de zece minute. Socotește tu când începe a doua oră.', s: { obiecte: PROGRAM } },
  { c: 'B', q: { text: 'La ce oră începe a doua oră?', rostit: null, var: ['la ora nouă', 'la opt și cincizeci', 'la ora zece'], corect: 'la ora nouă', bine: 'Corect! Prima oră se termină la opt și cincizeci, iar după zece minute de pauză e ora nouă. Un mic calcul face informația exactă.', rau: 'Prima oră se termină la opt și cincizeci. Adăugăm zece minute de pauză și ajungem la ora nouă.' }, s: { obiecte: lumina(PROGRAM, 'pr3') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Aceeași informație o spunem altfel, după cine ascultă. Unui coleg îi vorbim prietenos. Unui adult necunoscut, politicos, cu dumneavoastră. Unui copil mic, cu cuvinte simple și puține.', s: { obiecte: ASCULT } },
  { c: 'B', poza: 'arata', t: 'Un părinte te întreabă la intrare: Unde este secretariatul? Încearcă tu să răspunzi.', s: { obiecte: lumina(ASCULT, 'as2') } },
  { c: 'C', poza: 'gandeste', t: 'E acolo, în stânga. Du-te pe hol și îl vezi.' },
  { c: 'B', poza: 'arata', t: 'Informația e bună, dar ai vorbit ca unui coleg. Unui adult necunoscut îi spunem: Bună ziua! Secretariatul este la parter, prima ușă pe stânga, lângă intrare. Vă pot conduce, dacă doriți.', s: { obiecte: lumina(PARTER, ['pa1', 'pa4']) } },
  { c: 'B', q: { text: 'Un bunic care vizitează școala caută cantina. Cum îi răspunzi?', rostit: null, var: ['Vă arăt eu drumul, poftiți!', 'Hai, vino după mine!', 'Caută singur.'], corect: 'Vă arăt eu drumul, poftiți!', bine: 'Bravo! Îi vorbești cu dumneavoastră și îl ajuți politicos. Așa vorbim cu un adult pe care nu-l cunoaștem.', rau: 'Unui adult necunoscut îi vorbim politicos, cu dumneavoastră: Vă arăt eu drumul, poftiți!' } },
  { c: 'B', poza: 'arata', t: 'Acum, un copil de la grădiniță întreabă: Ce faceți voi la școală? Pentru el alegem puține lucruri, spuse simplu. De exemplu: Învățăm să citim povești, socotim și ne jucăm în curte, în pauze.', s: { obiecte: lumina(ASCULT, 'as3') } },
  { c: 'C', poza: 'bucuros', t: 'Și cântăm la muzică, desenăm la arte și avem o bibliotecă plină de cărți cu poze!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte potrivit! Ai folosit cuvinte simple și ai ales lucruri care îl bucură pe un copil mic. Nu i-ai vorbit despre orar sau despre teste.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: prea multe informații deodată. Dacă vizitatorul întreabă doar unde e cantina, nu îi povestim istoria școlii. Răspundem la întrebare, apoi întrebăm: Vă mai pot ajuta cu ceva?', s: { obiecte: capcana('🌊', 'Școala a fost construită… are 30 de săli… iar cantina…', { m: 17 }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zvonul. Am auzit pe hol că mâine nu avem ore! O informație auzită de la cineva, care a auzit-o de la altcineva, nu e sigură. O verificăm la sursă: la doamna învățătoare sau pe avizier.', s: { obiecte: capcana('👂', 'Am auzit că mâine nu avem ore!') } },
  { c: 'B', q: { text: 'Un coleg spune că excursia s-a amânat. Ce faci înainte să le spui altora?', rostit: null, var: ['verific la doamna învățătoare', 'trimit vestea tuturor', 'mai adaug și eu ceva'], corect: 'verific la doamna învățătoare', bine: 'Corect! Doamna învățătoare este sursa sigură. Așa nu răspândim un zvon.', rau: 'Un zvon nu e o informație sigură. Întâi verificăm la sursă, la doamna învățătoare.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: părerea spusă ca fapt. Propoziția Cantina are cea mai bună mâncare din oraș este o părere. O spunem cinstit, ca părere: Mie îmi place mult mâncarea de la cantină.', s: { obiecte: capcana('🍲', 'Cea mai bună mâncare din oraș!', { tai: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: informațiile pe care nu le dăm. Nu punem pe internet fotografii cu colegii fără acordul lor și al părinților. Nu spunem nimănui parola platformei școlii, adresa sau telefonul cuiva.', s: { obiecte: capcana('🔒', 'fotografii cu colegii • parola • adresa • telefonul') } },
  { c: 'B', poza: 'arata', t: 'Și când nu știm? Spunem sincer: Nu știu sigur. Apoi îndrumăm spre cine știe: Vă poate răspunde doamna de la secretariat. Și asta este o informație utilă.' },
  { c: 'B', q: { text: 'Un vizitator întreabă dacă școala are bazin de înot, iar tu nu știi. Ce spui?', rostit: null, var: ['Nu știu, întrebați la secretariat.', 'Da, sigur are.', 'Nu are, cred.'], corect: 'Nu știu, întrebați la secretariat.', bine: 'Bravo! Spui adevărul și îl îndrumi pe vizitator spre cineva care știe sigur.', rau: 'Nu ghicim. Spunem sincer că nu știm și îndrumăm spre secretariat, unde se află răspunsul sigur.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum ești ghid la Ziua porților deschise. Iată planul: salutul și cine ești, școala pe scurt, locurile cu repere, programul, o activitate. La final, întrebi dacă vizitatorii vor să afle ceva în plus.', s: { obiecte: PLAN } },
  { c: 'C', poza: 'bucuros', t: 'Bună ziua! Sunt în clasa a patra și astăzi vă sunt ghid. Școala noastră are parter și două etaje. Clasele mici sunt la etajul întâi, lângă bibliotecă. Orele încep la ora opt.', s: { obiecte: lumina(PLAN, ['g1', 'g2', 'g3', 'g4']) } },
  { c: 'C', poza: 'gandeste', t: 'După ore, puteți alege cercul de șah, de lectură sau de robotică. Mie îmi place cel mai mult cercul de lectură. Aveți întrebări?', s: { obiecte: lumina(PLAN, ['g5', 'g6']) } },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai mers de la general la particular și ai dat repere și ore exacte. Ți-ai spus părerea, dar ai anunțat-o: Mie îmi place. Și ai încheiat cu o întrebare pentru vizitatori.' },
  { c: 'B', poza: 'arata', t: 'O mamă întreabă despre o activitate extrașcolară. Pe fișa bibliotecii din cartier scrie: atelier de benzi desenate, sâmbăta, de la ora zece la ora douăsprezece, pentru copii de opt până la unsprezece ani. Este gratuit, iar înscrierea se face împreună cu un părinte.', s: { obiecte: FISA } },
  { c: 'B', q: { text: 'Ce informație îi dai mamei despre înscriere?', rostit: null, var: ['se face împreună cu un părinte', 'copilul vine singur', 'costă zece lei'], corect: 'se face împreună cu un părinte', bine: 'Corect! Ai luat informația exact de pe fișă. Atelierul este gratuit, deci nu costă nimic.', rau: 'Citește ultimul rând al fișei: înscrierea se face împreună cu un părinte. Și atelierul este gratuit.' }, s: { obiecte: lumina(FISA, 'b4') } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum oferim informații despre școală și despre activitățile noastre.', s: { obiecte: [], card: { titlu: '⭐ Oferim informații', randuri: ['Mă întreb: cine întreabă și ce vrea să afle.', 'Ordonez: de la general la particular, pe categorii.', 'Dau informații exacte, din surse sigure, cu repere.', 'Vorbesc potrivit: coleg, adult necunoscut, copil mic.', 'Nu dau datele altora; când nu știu, îndrum spre cine știe.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O informație bună este utilă, exactă, ordonată și potrivită pentru cine ascultă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce este sursa unei informații?', null, 'locul de unde o știm', ['o părere', 'o întrebare'], 'Sursa poate fi orarul, avizierul sau un adult care știe.'),
    b('Care informație ține de programul școlii?', null, 'Orele încep la ora opt.', ['Biblioteca e la etajul întâi.', 'Doamna asistentă e la cabinet.'], 'Programul spune când.'),
    b('Cum îi vorbești unui adult necunoscut?', null, 'politicos, cu dumneavoastră', ['ca unui frate', 'cu glume']),
    // mediu
    e('Ce înseamnă să mergi de la general la particular?', null, 'întâi pe scurt, apoi amănuntele', ['întâi amănuntele', 'doar amănuntele'], 'Spunem întâi ce este, apoi dăm amănuntele.'),
    e('Ai auzit pe hol că mâine nu sunt ore. Ce faci?', null, 'verific la învățătoare', ['spun tuturor', 'nu mai vin la școală'], 'Un zvon se verifică la sursă.'),
    e('Ora începe la 10:00 și durează 50 de minute. Când se termină?', 'Ora începe la ora zece și durează cincizeci de minute. Când se termină?', 'la zece și cincizeci', ['la ora unsprezece', 'la zece și jumătate'], 'Adunăm cincizeci de minute la ora zece.'),
    // de gândire
    e('Un copil de la grădiniță întreabă ce faceți la școală. Ce răspuns i se potrivește?', null, 'Citim povești și ne jucăm.', ['Avem cinci ore pe zi.', 'Dăm teste la matematică.'], 'Unui copil mic îi vorbim simplu, despre lucruri care îl bucură.'),
    e('Cineva necunoscut îți scrie pe internet și îți cere parola platformei școlii. Ce faci?', null, 'nu o dau și spun unui adult', ['o dau, dacă e politicos', 'îi dau doar o parte'], 'Parola nu o dăm nimănui; spunem unui adult de încredere.'),
  ];
}
