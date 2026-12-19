// Limba și literatura română, clasa a III-a (varianta Completă): începem o discuție și vorbim potrivit cu partenerul –
// partenerul de discuție; cele trei părți ale discuției (începutul, continuarea, încheierea); începutul: momentul potrivit,
// salutul și formula de adresare, întrebarea închisă și întrebarea deschisă; limbajul familiar (tu) și limbajul politicos
// (dumneavoastră, verbul la plural); vorbim simplu cu cei mici; un coleg nou: ne prezentăm, căutăm un subiect comun;
// ne alăturăm unui grup; capcane: amestecul tu – dumneavoastră, monologul, interogatoriul, subiectele prea personale;
// aplicăm: convorbirea la telefon și formulele de încheiere.
// Varianta De bază: cl3-discutia. Situațiile sunt originale. Profesor: Bipo.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-discutia-complet', baza: 'cl3-discutia', titlu: 'Începem o discuție și vorbim potrivit cu partenerul', icon: '🗨️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-incepem-o-discutie'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const scena = (e, w, m = 22, bg) => [{ k: 'em', e, x: 312, y: 130, m: 100 }, { k: 'fr', w, box: true, m, x: 312, y: 290, ...(bg ? { bg } : {}) }];
const PARTI = coloanaCuv([['p1', 'Începutul: salut și o întrebare'], ['p2', 'Continuarea: vorbim pe rând'], ['p3', 'Încheierea: o formulă de despărțire']], 110, { m: 24, bg: '#fde68a' }, 95);
const PASII = coloanaCuv([['i1', '1. Aleg momentul potrivit.'], ['i2', '2. Salut și mă adresez potrivit.'], ['i3', '3. Deschid subiectul cu o întrebare.']], 110, { m: 24, bg: '#bfdbfe' }, 95);
const ADRESARE = randCuv([['f1', 'Doamna învățătoare'], ['f2', 'Domnule doctor'], ['f3', 'Bunico']], 200, { m: 22, bg: '#fef3c7' });
const INTREBARI = [
  { k: 'h1', w: 'întrebare închisă', m: 22, c: '#fde68a', x: 160, y: 60 },
  { k: 'h2', w: 'întrebare deschisă', m: 22, c: '#fde68a', x: 454, y: 60 },
  { k: 'h3', w: 'da sau nu', m: 18, c: '#fecdd3', x: 160, y: 100 },
  { k: 'h4', w: 'ce? cum? de ce?', m: 18, c: '#bbf7d0', x: 454, y: 100 },
  { k: 'a1', w: 'Ți-a plăcut excursia?', box: true, m: 20, x: 160, y: 180 },
  { k: 'b1', w: 'Ce ți-a plăcut în excursie?', box: true, bg: '#bbf7d0', m: 20, x: 454, y: 180 },
  { k: 'a2', w: 'Ai un animal?', box: true, m: 20, x: 160, y: 270 },
  { k: 'b2', w: 'Cum este animalul tău?', box: true, bg: '#bbf7d0', m: 20, x: 454, y: 270 },
];
const LIMBAJ = [
  { k: 'l1', w: 'limbaj familiar', m: 22, c: '#fde68a', x: 160, y: 50 },
  { k: 'l2', w: 'limbaj politicos', m: 22, c: '#fde68a', x: 454, y: 50 },
  { k: 'le1', e: '🧒', x: 160, y: 105, m: 50 }, { k: 'le2', e: '👩‍💼', x: 454, y: 105, m: 50 },
  ...[['Salut!', 'Bună ziua!'], ['tu', 'dumneavoastră'], ['Ce faci?', 'Ce mai faceți?'], ['Pa!', 'La revedere!']].flatMap(([a, b], i) => [
    { k: `fa${i}`, w: a, box: true, m: 20, x: 160, y: 170 + i * 60 },
    { k: `po${i}`, w: b, box: true, bg: '#bfdbfe', m: 20, x: 454, y: 170 + i * 60 },
  ]),
];
const TELEFON = coloanaCuv([['t1', 'Salut: Bună ziua!'], ['t2', 'Cine sunt: Sunt Ioana, colega lui Vlad.'], ['t3', 'De ce sun: Vreau să-l întreb tema.'], ['t4', 'Încheiere: Mulțumesc, la revedere!']], 90, { m: 20, bg: '#e0f2fe' }, 75);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm cum pornim o discuție și cum vorbim potrivit cu partenerul. Partenerul de discuție este persoana cu care vorbim.' },
  { c: 'C', poza: 'gandeste', t: 'Mie îmi e greu să încep. Nu știu ce să spun primul.' },
  { c: 'B', poza: 'arata', t: 'Te ajută un plan. Orice discuție are trei părți. Începutul, cu salutul și o întrebare. Continuarea, în care vorbim pe rând. Încheierea, cu o formulă de despărțire.', s: { obiecte: PARTI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Începutul are trei pași. Aleg momentul potrivit, salut și mă adresez potrivit, apoi deschid subiectul cu o întrebare.', s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Momentul potrivit înseamnă că celălalt te poate asculta. Nu vorbește cu altcineva, nu se grăbește și nu e în mijlocul unei treburi.', s: { obiecte: cu(PASII, 'i1', { lumina: true }) } },
  { c: 'B', q: { text: 'Antrenorul explică echipei un exercițiu. Vrei să-l întrebi ceva. Când îl întrebi?', rostit: null, var: ['după ce termină', 'chiar acum', 'în timpul exercițiului'], corect: 'după ce termină', bine: 'Bravo! Când termină explicația, te poate asculta doar pe tine.', rau: 'Acum vorbește cu toată echipa. Așteptăm să termine, apoi întrebăm.' }, s: { obiecte: scena('🧑‍🏫⚽', 'Aștept momentul potrivit.') } },
  { c: 'B', poza: 'arata', t: 'După salut vine formula de adresare, adică felul în care îl numim pe partener: Doamna învățătoare, Domnule doctor, Bunico. Unui adult necunoscut îi spunem doamnă sau domnule.', s: { obiecte: ADRESARE } },
  { c: 'B', poza: 'arata', t: 'Întrebarea de început poate fi închisă sau deschisă. La întrebarea închisă se răspunde doar cu da sau nu. Întrebarea deschisă începe cu ce, cum sau de ce și îl invită pe celălalt să povestească.', s: { obiecte: INTREBARI } },
  { c: 'B', q: { text: 'Care întrebare este deschisă?', rostit: null, var: ['Cum a fost la tabără?', 'Ai fost la tabără?', 'Gata tabăra?'], corect: 'Cum a fost la tabără?', bine: 'Corect! Începe cu cum, iar colegul are multe de povestit.', rau: 'La Ai fost la tabără se răspunde doar da sau nu. Întrebarea deschisă este: Cum a fost la tabără?' }, s: { obiecte: cu(INTREBARI, ['b1', 'b2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Vorbim potrivit cu partenerul. Cu prietenii folosim limbajul familiar: Salut, tu, chiar și o glumă. Cu adulții folosim limbajul politicos: Bună ziua, dumneavoastră, iar verbul la plural: Ce mai faceți?', s: { obiecte: LIMBAJ } },
  { c: 'B', poza: 'arata', t: 'Copiilor mici le vorbim simplu, cu propoziții scurte. Bunicilor le vorbim mai rar și mai clar, privindu-i în față.', s: { obiecte: rand([['cm', '👶', 'simplu, scurt'], ['bb', '👴', 'rar și clar']], 170, { m: 100 }) } },
  { c: 'B', q: { text: 'Ce se potrivește după Bună ziua, doamnă?', rostit: null, var: ['Ce mai faceți?', 'Ce mai faci?', 'Ce faci, măi?'], corect: 'Ce mai faceți?', bine: 'Bravo! Cu doamna folosim limbajul politicos, cu verbul la plural.', rau: 'Ce mai faci se spune prietenilor. Unei doamne îi spunem: Ce mai faceți?' }, s: { obiecte: cu(LIMBAJ, ['po0', 'po2'], { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Exersăm. În clasă a venit o colegă nouă, Mara. În pauză stă deoparte. Cum pornești discuția?', s: { obiecte: scena('👧🏻🎒', 'O colegă nouă: Mara') } },
  { c: 'C', poza: 'gandeste', t: 'Salut! Ai mai fost la altă școală? Îți place aici?' },
  { c: 'B', poza: 'arata', t: 'Ai salutat, bravo! Dar ai pus două întrebări închise, una după alta, iar Mara poate spune doar da și nu. Spune-i întâi cum te cheamă, apoi pune o întrebare deschisă: Ce îți place să faci în pauză?', s: { obiecte: scena('👧🏻🎒', 'Ce îți place să faci în pauză?', 22, '#bbf7d0') } },
  { c: 'B', poza: 'arata', t: 'Apoi căutăm un subiect comun, adică ceva ce vă place amândurora. Mara spune că desenează cai. Dacă și ție îți place să desenezi, ai găsit subiectul!' },
  { c: 'B', q: { text: 'Mara spune: Îmi plac mult caii. Ce răspuns ține discuția vie?', rostit: null, var: ['Ce îți place la cai?', 'Bine.', 'Mie nu.'], corect: 'Ce îți place la cai?', bine: 'Bravo! Ai ascultat-o și ai legat întrebarea de ce ți-a spus. Așa pasezi mingea înapoi.', rau: 'Bine sau Mie nu opresc discuția. O întrebare legată de răspuns o ține vie: Ce îți place la cai?' }, s: { obiecte: [{ k: 'em', e: '🐎', x: 312, y: 170, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Uneori, colegii vorbesc deja între ei. Nu intrăm în mijlocul vorbei. Ascultăm puțin, așteptăm o pauză și întrebăm: Pot să vin și eu? Despre ce vorbiți?', s: { obiecte: scena('🧒👧🧒', 'Pot să vin și eu? Despre ce vorbiți?', 20) } },
  { c: 'B', q: { text: 'Trei colegi vorbesc despre un film. Vrei să participi. Ce faci întâi?', rostit: null, var: ['ascult și aștept o pauză', 'povestesc alt film', 'îi întrerup'], corect: 'ascult și aștept o pauză', bine: 'Corect! Așa afli despre ce vorbesc și intri politicos în discuție.', rau: 'Dacă îi întrerupem sau schimbăm subiectul, îi supărăm. Întâi ascultăm și așteptăm o pauză.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: amestecăm limbajele. Bună ziua, ce faci? nu se potrivește, pentru că bună ziua cere limbajul politicos. Spunem: Bună ziua, ce mai faceți?', s: { obiecte: [{ k: 'x1', w: 'Bună ziua, ce faci?', box: true, tai: true, m: 24, x: 312, y: 130 }, { k: 'x2', w: 'Bună ziua, ce mai faceți?', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 250 }] } },
  { c: 'B', q: { text: 'Îi spui directoarei: Salut! Ce faci? Ce nu e bine?', rostit: null, var: ['limbaj prea familiar', 'nimic', 'prea politicos'], corect: 'limbaj prea familiar', bine: 'Bravo! Cu directoarea folosim limbajul politicos: Bună ziua! Ce mai faceți?', rau: 'Salut și ce faci se spun prietenilor. Directoarei îi spunem: Bună ziua! Ce mai faceți?' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: monologul. Când vorbește doar unul, multă vreme, nu mai e discuție. Celălalt se plictisește. Spunem ceva, apoi îi dăm cuvântul: Tu ce crezi?', s: { obiecte: [{ k: 'em', e: '🧒⚽👧', x: 312, y: 130, m: 100 }, ...randCuv([['m1', 'Și tu?'], ['m2', 'Tu ce crezi?'], ['m3', 'Și apoi?']], 290, { m: 22, bg: '#bfdbfe' })] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: interogatoriul. Întrebări închise, una după alta, fără să asculți răspunsul. Ascultă ce ți se spune și leagă întrebarea următoare de răspuns.', s: { obiecte: [{ k: 'em', e: '❓❓❓', x: 312, y: 170, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: subiectele nepotrivite. Nu întrebăm lucruri prea personale, de exemplu cât costă casa cuiva sau cât câștigă părinții lui. Și nu facem glume care rănesc.', s: { obiecte: [{ k: 'em', e: '🚫💰', x: 312, y: 170, m: 110 }] } },
  { c: 'B', q: { text: 'Ce subiect NU e potrivit cu un coleg nou?', rostit: 'Ce subiect nu este potrivit cu un coleg nou?', var: ['cât costă casa lui', 'ce cărți îi plac', 'ce sport face'], corect: 'cât costă casa lui', bine: 'Corect! Este o întrebare prea personală. Despre cărți și sport putem vorbi oricând.', rau: 'Despre cărți și sport putem vorbi liniștit. Prețul casei lui este un subiect prea personal.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum la telefon. Celălalt nu ne vede, deci avem patru pași: salutăm, spunem cine suntem, spunem de ce sunăm și încheiem cu mulțumesc.', s: { obiecte: TELEFON } },
  { c: 'B', poza: 'arata', t: 'Suni acasă la colegul tău, Vlad, ca să afli tema. Răspunde mama lui. Încearcă tu!', s: { obiecte: scena('📞👩', 'Alo?') } },
  { c: 'C', poza: 'gandeste', t: 'Bună ziua! Sunt din clasa lui Vlad. Pot să vorbesc cu el, vă rog? Vreau să-l întreb tema la română.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte politicos! Ai salutat și ai spus de ce suni. Doar un lucru: spune și cum te cheamă, ca mama lui Vlad să știe cine sună.', s: { obiecte: cu(TELEFON, 't2', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'Orice discuție se încheie cu o formulă de încheiere. Cu prietenii: Pa, ne vedem mâine! Cu adulții: Mulțumesc, la revedere! Iar dacă partenerul se uită des la ceas, încheiem noi, politicos.', s: { obiecte: cu(LIMBAJ, ['fa3', 'po3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce îi spui mamei lui Vlad la sfârșitul convorbirii?', rostit: null, var: ['Mulțumesc, la revedere!', 'Pa, gata!', 'nimic, închid'], corect: 'Mulțumesc, la revedere!', bine: 'Bravo! Mulțumim pentru ajutor și ne luăm rămas-bun politicos.', rau: 'Cu un adult încheiem politicos: Mulțumesc, la revedere!' }, s: { obiecte: cu(TELEFON, 't4', { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum pornim și cum ținem vie o discuție.', s: { obiecte: [], card: { titlu: '⭐ Începem o discuție', randuri: ['Începutul: momentul potrivit, salutul, o întrebare deschisă.', 'Cu prietenii, limbaj familiar. Cu adulții, dumneavoastră și Bună ziua.', 'Vorbim pe rând, ascultăm și legăm întrebarea de răspuns.', 'La telefon spunem întâi cine suntem și de ce sunăm.', 'Încheiem cu o formulă potrivită: Pa sau La revedere.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Alegem momentul, salutăm, punem o întrebare deschisă și vorbim potrivit cu partenerul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cum saluți directorul școlii?', null, 'Bună ziua!', ['Salut!', 'Pa!'], 'Cu adulții folosim limbajul politicos.'),
    b('La ce întrebare se răspunde doar cu da sau nu?', null, 'la întrebarea închisă', ['la întrebarea deschisă', 'la nicio întrebare']),
    b('Cum încheiem o discuție cu un adult?', null, 'Mulțumesc, la revedere!', ['Pa, gata!', 'plec fără vorbă']),
    // mediu
    e('Care întrebare este deschisă?', null, 'Ce ai citit nou?', ['Ai citit ceva?', 'Gata cartea?'], 'Întrebarea deschisă începe cu ce, cum sau de ce.'),
    e('Vrei să intri în discuția colegilor. Ce spui?', null, 'Pot să vin și eu?', ['Gata, acum eu!', 'Taceți!'], 'Așteptăm o pauză și cerem politicos să participăm.'),
    e('Colegul spune: Am un cățel nou! Ce răspuns ține discuția vie?', null, 'Cum îl cheamă?', ['Aha.', 'Și ce?'], 'O întrebare legată de răspuns ține discuția vie.'),
    // de gândire
    e('Bună ziua, ce faci? Ce parte nu se potrivește?', null, 'ce faci', ['bună ziua', 'nimic'], 'Cu bună ziua folosim limbajul politicos: Ce mai faceți?'),
    e('Un copil vorbește singur, fără pauză, mult timp. Cum se numește?', null, 'monolog', ['dialog', 'salut'], 'În dialog vorbim pe rând. Când vorbește doar unul, este monolog.'),
  ];
}
