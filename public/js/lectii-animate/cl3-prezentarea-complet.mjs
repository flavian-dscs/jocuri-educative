// Limba și literatura română, clasa a III-a: Prezentarea, pe larg – ce înseamnă a prezenta; cele trei părți ale oricărei
// prezentări (introducerea, cuprinsul, încheierea); planul pentru o persoană (cine este, ce face, cum este, cu o faptă ca
// exemplu, un lucru deosebit, de ce am ales-o; respect și fără date personale), pentru o carte (titlul și autorul, ce fel
// de carte este, despre ce este fără final, personajul preferat, părerea argumentată cu „pentru că”) și pentru o activitate
// făcută în grup sau individual (Ce? Când? Unde? Cine?, pașii în ordine: întâi, apoi, la final; rezultatul, ce am învățat;
// noi față de eu); limbajul trupului și al vocii; capcane: citim de pe foaie, vorbim prea repede, dezvăluim finalul;
// ascultătorii și întrebările; aplicăm: pregătirea acasă. Continuă cl3-prezentarea.
// Cartea prezentată este din domeniul public (basm cules de Petre Ispirescu). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-prezentarea-complet', baza: 'cl3-prezentarea', titlu: 'Prezentăm o persoană, o carte, o activitate', icon: '🎤', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-prezentarea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const PARTI = [
  { k: 'p1', w: 'Introducerea: salut și spun ce prezint', box: true, bg: '#bfdbfe', m: 21, x: 312, y: 90 },
  { k: 'p2', w: 'Cuprinsul: urmez planul', box: true, bg: '#fde68a', m: 21, x: 312, y: 200 },
  { k: 'p3', w: 'Încheierea: concluzia, mulțumesc, întrebări', box: true, bg: '#bbf7d0', m: 21, x: 312, y: 310 },
];
const PLAN_PERS = coloanaCuv([
  ['pp1', 'Cine este?'],
  ['pp2', 'Ce face?'],
  ['pp3', 'Cum este? Cu o faptă ca exemplu'],
  ['pp4', 'Un lucru deosebit'],
  ['pp5', 'De ce am ales-o?'],
], 60, { m: 22, bg: '#fde68a' }, 70);
const VASILE = [
  { k: 'em', e: '👨‍🍳🥖', x: 312, y: 50, m: 60 },
  ...coloanaCuv([
    ['v1', 'Vi-l prezint pe vecinul meu, domnul Vasile.'],
    ['v2', 'Este brutar și începe lucrul la ora 4 dimineața.'],
    ['v3', 'Este răbdător: m-a învățat să împletesc un colac.'],
    ['v4', 'Iarna, duce pâine caldă unei vecine bătrâne.'],
    ['v5', 'L-am ales pentru că este un om generos.'],
  ], 125, { m: 18 }, 57),
];
const lumV = (chei) => cu(VASILE, chei, { lumina: true, bg: '#fde68a' });
const PLAN_CARTE = coloanaCuv([
  ['c1', 'Titlul și autorul'],
  ['c2', 'Ce fel de carte este?'],
  ['c3', 'Despre ce este, fără final'],
  ['c4', 'Personajul preferat și de ce'],
  ['c5', 'Părerea mea și recomandarea'],
], 60, { m: 22, bg: '#bfdbfe' }, 70);
const PRASLEA = [
  { k: 'em', e: '🍎👑', x: 312, y: 45, m: 55 },
  ...coloanaCuv([
    ['k1', 'Prâslea cel voinic și merele de aur'],
    ['k2', 'basm cules de Petre Ispirescu'],
    ['k3', 'Cineva fură merele de aur ale împăratului.'],
    ['k4', 'Preferatul meu: Prâslea, curajos și răbdător.'],
    ['k5', 'Cine e hoțul? Citiți și veți afla!'],
  ], 115, { m: 19 }, 60),
];
const lumK = (chei) => cu(PRASLEA, chei, { lumina: true, bg: '#fde68a' });
const PLAN_ACT = coloanaCuv([
  ['a1', 'Ce? Când? Unde? Cine?'],
  ['a2', 'Cum am lucrat? Întâi, apoi, la final'],
  ['a3', 'Ce am obținut?'],
  ['a4', 'Ce am învățat?'],
], 70, { m: 22, bg: '#bbf7d0' }, 85);
const MACHETA = [
  { k: 'em', e: '🏘️📦', x: 312, y: 50, m: 60 },
  ...coloanaCuv([
    ['m1', 'Întâi am adunat cutii și dopuri.'],
    ['m2', 'Apoi le-am tăiat și le-am lipit.'],
    ['m3', 'La final am pictat casele și școala.'],
    ['m4', 'Fiecare a avut un rol: planul, lipitul, pictura.'],
  ], 135, { m: 19 }, 65),
];
const CORP_VOCE = [
  { k: 'h1', w: '🧍 Corpul', box: true, bg: '#fde68a', m: 24, x: 160, y: 60 },
  { k: 'h2', w: '🗣️ Vocea', box: true, bg: '#bfdbfe', m: 24, x: 464, y: 60 },
  ...[['b1', 'stau drept'], ['b2', 'privesc colegii'], ['b3', 'gesturi potrivite']].map(([k, w], i) => ({ k, w, box: true, m: 20, x: 160, y: 150 + i * 75 })),
  ...[['b4', 'tare, cât să audă toți'], ['b5', 'nu prea repede'], ['b6', 'pauze scurte']].map(([k, w], i) => ({ k, w, box: true, m: 20, x: 464, y: 150 + i * 75 })),
];
const CARTONAS = [
  { k: 'ct', w: 'Cartonașul meu', box: true, bg: '#fde68a', m: 22, x: 312, y: 50 },
  ...coloanaCuv([
    ['w1', 'domnul Vasile, vecinul'],
    ['w2', 'brutar, ora 4'],
    ['w3', 'răbdător: colacul'],
    ['w4', 'pâine caldă iarna'],
    ['w5', 'generos'],
  ], 115, { m: 21, bg: '#f8fafc' }, 58),
];
const ASCULT = [
  { k: 'em', e: '👂✋', x: 312, y: 80, m: 90 },
  ...coloanaCuv([
    ['s1', 'Ascultăm fără să întrerupem.'],
    ['s2', 'La final, ridicăm mâna.'],
    ['s3', 'Întrebăm politicos.'],
  ], 200, { m: 22, bg: '#e0f2fe' }, 65),
];
const PREG = coloanaCuv([
  ['g1', '1. Aleg subiectul.'],
  ['g2', '2. Fac planul pe cartonașe.'],
  ['g3', '3. Exersez cu voce tare.'],
  ['g4', '4. Mă încadrez în 2–3 minute.'],
], 70, { m: 23, bg: '#bbf7d0' }, 85);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să facem o prezentare în fața clasei. A prezenta înseamnă a le face cunoscut altora ceva sau pe cineva, pe scurt și în ordine.', s: { obiecte: [{ k: 'em', e: '🎤', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Mie îmi tremură vocea când vorbesc în fața tuturor.' },
  { c: 'B', poza: 'arata', t: 'E firesc, li se întâmplă și adulților. Te ajută două lucruri: un plan bun și exersarea. Azi le învățăm pe amândouă, pentru o persoană, o carte și o activitate.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice prezentare are trei părți. În introducere saluți și spui ce vei prezenta. În cuprins urmezi planul. În încheiere spui concluzia, mulțumești și întrebi dacă sunt întrebări.', s: { obiecte: PARTI } },
  { c: 'B', q: { text: 'Ce spui în introducere?', rostit: null, var: ['ce vei prezenta', 'finalul cărții', 'întrebările colegilor'], corect: 'ce vei prezenta', bine: 'Bravo! După salut, colegii află despre ce vei vorbi și ascultă mai atent.', rau: 'În introducere saluți și spui ce vei prezenta. Întrebările vin în încheiere.' }, s: { obiecte: cu(PARTI, 'p1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pentru o persoană, planul are cinci puncte. Cine este, ce face, cum este, un lucru deosebit și de ce am ales-o.', s: { obiecte: PLAN_PERS } },
  { c: 'B', poza: 'arata', t: 'Ascultă cum își prezintă Irina vecinul. Vi-l prezint pe vecinul meu, domnul Vasile. Este brutar și începe lucrul la ora patru dimineața.', s: { obiecte: lumV(['v1', 'v2']) } },
  { c: 'B', poza: 'arata', t: 'Este răbdător: m-a învățat să împletesc un colac. Iarna, duce pâine caldă unei vecine bătrâne. L-am ales pentru că este un om generos.', s: { obiecte: lumV(['v3', 'v4', 'v5']) } },
  { c: 'B', poza: 'arata', t: 'Observă: Irina nu spune doar că domnul Vasile e răbdător. Arată asta printr-o faptă: colacul. Și spune numai lucruri adevărate și frumoase, fără adresa sau telefonul lui.', s: { obiecte: lumV(['v3']) } },
  { c: 'B', q: { text: 'Care propoziție arată o trăsătură, cu un exemplu?', rostit: null, var: ['E harnic: lucrează din zori.', 'E un om.', 'Are o mașină.'], corect: 'E harnic: lucrează din zori.', bine: 'Corect! Trăsătura este harnic, iar exemplul o dovedește: lucrează din zori.', rau: 'O trăsătură spune cum este omul, iar exemplul o arată: E harnic, lucrează din zori.' } },
  { c: 'B', poza: 'arata', t: 'Pentru o carte, planul are tot cinci puncte: titlul și autorul, ce fel de carte este, despre ce este fără final, personajul preferat, părerea ta și recomandarea. Cartea poate fi un basm, o poveste sau o carte de poezii.', s: { obiecte: PLAN_CARTE } },
  { c: 'B', poza: 'arata', t: 'Ascultă. Vă prezint basmul Prâslea cel voinic și merele de aur, cules de Petre Ispirescu. Un împărat are un măr care face mere de aur, dar cineva le fură de fiecare dată.', s: { obiecte: lumK(['k1', 'k2', 'k3']) } },
  { c: 'B', poza: 'arata', t: 'Preferatul meu este Prâslea, fiul cel mic, pentru că e curajos și răbdător. Le recomand basmul celor care iubesc aventurile. Cine e hoțul? Citiți și veți afla!', s: { obiecte: lumK(['k4', 'k5']) } },
  { c: 'B', q: { text: 'De ce prezentarea se oprește la întrebarea: Cine e hoțul?', rostit: null, var: ['ca să nu spunem finalul', 'pentru că nu știm', 'ca să fie mai lungă'], corect: 'ca să nu spunem finalul', bine: 'Bravo! Întrebarea îi face curioși pe colegi, iar finalul îl descoperă singuri, citind.', rau: 'Ne oprim la întrebare ca să nu dezvăluim finalul. Așa colegii vor dori să citească basmul.' }, s: { obiecte: lumK(['k5']) } },
  { c: 'B', poza: 'arata', t: 'Părerea ta trebuie argumentată, adică explicată. Nu spui doar mi-a plăcut. Spui de ce, folosind pentru că: mi-a plăcut, pentru că Prâslea nu renunță.' },
  { c: 'B', q: { text: 'Care părere este argumentată?', rostit: null, var: ['E bună, pentru că e amuzantă.', 'E bună.', 'Nu știu.'], corect: 'E bună, pentru că e amuzantă.', bine: 'Corect! Pentru că introduce argumentul, adică motivul părerii tale.', rau: 'O părere argumentată spune și de ce: E bună, pentru că e amuzantă.' } },
  { c: 'B', poza: 'arata', t: 'Pentru o activitate, făcută singur sau în echipă, răspundem la întrebările Ce? Când? Unde? Cine? Apoi spunem pașii în ordine, ce am obținut și ce am învățat.', s: { obiecte: PLAN_ACT } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum pregătim împreună o prezentare. Echipa ta a construit macheta satului, din cutii și dopuri. Cum începi?', s: { obiecte: [{ k: 'em', e: '🏘️📦', x: 312, y: 170, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Bună ziua! Noi suntem echipa Furnicuțelor și vă prezentăm macheta satului nostru.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai salutat, ai spus cine sunteți și ce prezentați. Observă că, la o activitate de echipă, spunem noi: am lucrat, am lipit, am pictat.' },
  { c: 'B', poza: 'arata', t: 'Acum cuprinsul, cu pașii în ordine. Întâi am adunat cutii și dopuri. Apoi le-am tăiat și le-am lipit. La final am pictat casele și școala. Spunem și ce rol a avut fiecare.', s: { obiecte: MACHETA } },
  { c: 'B', q: { text: 'Ce cuvinte arată ultimul pas al activității?', rostit: null, var: ['la final', 'întâi', 'apoi'], corect: 'la final', bine: 'Bravo! Întâi, apoi, la final îi ajută pe colegi să urmărească pașii în ordine.', rau: 'Întâi arată primul pas, apoi pe cel din mijloc. Ultimul pas începe cu la final.' }, s: { obiecte: cu(MACHETA, 'm3', { lumina: true, bg: '#fde68a' }) } },
  { c: 'C', poza: 'gandeste', t: 'Am învățat că din cutii vechi poți face ceva frumos. Vă mulțumim pentru atenție! Aveți întrebări?' },
  { c: 'B', poza: 'bucuros', t: 'O încheiere perfectă: concluzia, mulțumirea și întrebările. Când arăți macheta, ține-o spre colegi și nu le întoarce spatele.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Colegii nu ascultă doar cuvintele. Corpul vorbește și el: stăm drept, privim colegii, facem gesturi potrivite. Iar vocea e tare cât să audă toți, nu prea repede, cu pauze scurte.', s: { obiecte: CORP_VOCE } },
  { c: 'B', q: { text: 'Ce ține de voce?', rostit: null, var: ['volumul și ritmul', 'privirea', 'felul în care stăm'], corect: 'volumul și ritmul', bine: 'Corect! Cât de tare și cât de repede vorbim ține de voce. Privirea și felul în care stăm țin de corp.', rau: 'Privirea și felul în care stăm țin de corp. De voce țin volumul și ritmul.' }, s: { obiecte: cu(CORP_VOCE, ['h2', 'b4', 'b5', 'b6'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Prima capcană: citim totul de pe foaie, cu ochii în jos. Mai bine scriem pe un cartonaș doar cuvintele-cheie. Ele ne amintesc ideile, iar privirea rămâne la colegi.', s: { obiecte: CARTONAS } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: vorbim prea repede, de emoție, sau umplem pauzele cu ăăă. Ne oprim o clipă și respirăm. O pauză scurtă nu e o greșeală: îi ajută pe colegi să înțeleagă.' },
  { c: 'B', q: { text: 'Un coleg povestește toată cartea, cu tot cu final. Ce greșește?', rostit: null, var: ['spune finalul', 'vorbește prea rar', 'salută colegii'], corect: 'spune finalul', bine: 'Bravo! Dacă știu finalul, colegii nu mai au de ce să citească. Și prezentarea devine prea lungă.', rau: 'Salutul e bine-venit. Greșeala este că spune finalul: colegii nu mai au ce descoperi.' } },
  { c: 'B', poza: 'arata', t: 'Și ascultătorii au reguli. Ascultă fără să întrerupă. La final ridică mâna și întreabă politicos. Dacă nu știi un răspuns, poți spune: Nu știu, dar voi afla.', s: { obiecte: ASCULT } },
  { c: 'B', q: { text: 'Când pun colegii întrebări?', rostit: null, var: ['la final', 'oricând vor', 'niciodată'], corect: 'la final', bine: 'Corect! Întâi ascultă toată prezentarea, apoi ridică mâna și întreabă.', rau: 'Întrebările vin la final, după ce prezentatorul spune: Aveți întrebări?' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum pregătești o prezentare acasă. Alegi subiectul, faci planul pe cartonașe, apoi exersezi cu voce tare, în fața familiei. Încearcă să vorbești două sau trei minute.', s: { obiecte: PREG } },
  { c: 'C', poza: 'gandeste', t: 'Voi prezenta cum am crescut o fasole. Am pus o boabă în vată udă. După câteva zile au apărut rădăcinile, apoi o tulpiniță. Am învățat că plantele au nevoie de apă.' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Este o activitate făcută singur, deci spui eu: am pus, am învățat. Mai adaugă un salut la început și o mulțumire la sfârșit. Și adu fasolea, ca s-o vadă toți!', s: { obiecte: [{ k: 'em', e: '🫘🌱', x: 312, y: 170, m: 130 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum facem o prezentare.', s: { obiecte: [], card: { titlu: '⭐ Prezentarea', randuri: ['Are introducere, cuprins și încheiere: salut, planul, mulțumesc și întrebări.', 'O persoană: cine este, ce face, cum este, cu o faptă ca exemplu, de ce am ales-o.', 'O carte: titlul, autorul, despre ce este fără final, preferatul, părerea cu pentru că.', 'O activitate: Ce? Când? Unde? Cine? Pașii în ordine, ce am învățat.', 'Stăm drept, privim colegii, vorbim clar, cu pauze. Folosim cuvinte-cheie.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Prezentăm după un plan: introducere, cuprins, încheiere. Vorbim clar și privim colegii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Câte părți are o prezentare?', null, 'trei', ['două', 'cinci'], 'Introducerea, cuprinsul și încheierea.'),
    b('Ce nu spunem când prezentăm o carte?', null, 'finalul', ['titlul', 'autorul'], 'Finalul rămâne secret, ca ceilalți să citească.'),
    b('Cum încheiem politicos o prezentare?', null, 'Vă mulțumesc pentru atenție!', ['Gata.', 'Am terminat, pa!']),
    // mediu
    e('Ce ține de voce când prezentăm?', null, 'volumul și ritmul', ['privirea', 'felul în care stăm'], 'Vocea: tare cât să audă toți, nu prea repede, cu pauze.'),
    e('Care părere este argumentată?', null, 'Îmi place, pentru că e haioasă.', ['Îmi place.', 'Nu știu.'], 'O părere argumentată spune și de ce, cu pentru că.'),
    e('Cine a cules basmul Prâslea cel voinic și merele de aur?', null, 'Petre Ispirescu', ['Ion Creangă', 'Mihai Eminescu']),
    // de gândire
    e('Matei citește toată prezentarea de pe foaie, fără să ridice ochii. Ce îl poate ajuta?', null, 'cuvinte-cheie pe cartonașe', ['o foaie mai lungă', 'să vorbească mai repede'], 'Cuvintele-cheie îți amintesc ideile, iar privirea rămâne la colegi.'),
    e('Prezinți macheta făcută cu echipa ta. Cum spui?', null, 'Noi am construit macheta.', ['Eu am făcut tot.', 'Ei au construit macheta.'], 'La o activitate de echipă vorbim la persoana noi.'),
  ];
}
