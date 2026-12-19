// Comunicare în limba română, clasa a II-a (varianta Completă): cuvintele care leagă propozițiile (fără terminologie
// gramaticală): și (adaugă, de obicei fără virgulă), atunci (ce urmează, poate începe o propoziție nouă), însă
// (ceva neașteptat, ca dar; virgulă înainte), deoarece (motivul, de ce; ca pentru că), dacă (o condiție; virgulă
// după condiție când începem cu dacă); capcane: și sau însă, motivul pus invers, virgula, același pod repetat;
// aplicăm: completăm o povestire. Text original: „La cireșe”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-cuvinte-de-legatura-complet', baza: 'cl2-cuvinte-de-legatura', titlu: 'Cuvinte care leagă propozițiile', icon: '🌉', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-cuvinte-de-legatura'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', ALBASTRU = '#bfdbfe';
// două propoziții, una sub alta, legate de cuvântul-pod din mijloc
const leg = (a, pod, b, ascuns = false) => [
  { k: 'pa', w: a, box: true, m: 26, x: 312, y: 110 },
  { k: 'pod', w: ascuns ? '?' : pod, box: true, bg: GALBEN, m: 30, x: 312, y: 200, lumina: !ascuns },
  { k: 'pb', w: b, box: true, m: 26, x: 312, y: 290 },
];
// un desen sus, podul la mijloc, propoziția jos (pentru dacă, la începutul propoziției)
const conditie = (e, pod, rest) => [
  { k: 'pa', e, x: 312, y: 100, m: 80 },
  { k: 'pod', w: pod, box: true, bg: GALBEN, m: 30, x: 312, y: 200, lumina: pod !== '?' },
  { k: 'pb', w: rest, box: true, m: 26, x: 312, y: 290 },
];
// povestirea de la început, fără poduri și apoi cu poduri
const FARA = [{ k: 'ploaie', e: '🌧️', x: 312, y: 60, m: 70 }, ...coloanaCuv([['f0', 'Am mers în parc.'], ['f1', 'A început să plouă.'], ['f2', 'Ne-am adăpostit sub un copac.']], 160, { m: 24, bg: ROSU }, 80)];
const CU = [{ k: 'ploaie', e: '🌧️', x: 312, y: 60, m: 70 }, ...coloanaCuv([['f0', 'Am mers în parc, însă a început să plouă.'], ['f1', 'Atunci ne-am adăpostit sub un copac.']], 180, { m: 24, bg: VERDE }, 90)];
// cele cinci poduri și ce aduce fiecare
const TABEL = [['și', 'adaugă'], ['atunci', 'Ce urmează?'], ['însă', 'ceva neașteptat'], ['deoarece', 'De ce?'], ['dacă', 'Cu ce condiție?']].flatMap(([w, m], i) => [
  { k: `w${i}`, w, box: true, bg: GALBEN, m: 26, x: 180, y: 60 + i * 70 },
  { k: `m${i}`, w: m, m: 24, c: '#fff', x: 430, y: 60 + i * 70 },
]);
// povestirea „La cireșe”, cu locuri goale pentru poduri
const POV = [
  { k: 'titlu', w: 'La cireșe', x: 312, y: 36, m: 26, c: GALBEN },
  ...coloanaCuv([
    ['c0', 'Duminică am mers la bunici.'],
    ['c1', 'Voiam să culeg cireșe, ___ pomul era prea înalt.'],
    ['c2', '___ bunicul a adus o scară.'],
    ['c3', 'Eu am cules cireșele ___ bunica a făcut o plăcintă.'],
    ['c4', 'Toți au mâncat cu poftă, ___ plăcinta era caldă.'],
    ['c5', '___ vin și la vară, culegem caise.'],
  ], 95, { m: 19 }, 54),
];
const POV2 = cu(cu(cu(POV, 'c1', { w: 'Voiam să culeg cireșe, însă pomul era prea înalt.', bg: VERDE }), 'c2', { w: 'Atunci bunicul a adus o scară.', bg: VERDE }), 'c3', { w: 'Eu am cules cireșele și bunica a făcut o plăcintă.', bg: VERDE });
const POV3 = cu(cu(POV2, 'c4', { w: 'Toți au mâncat cu poftă, deoarece plăcinta era caldă.', bg: VERDE }), 'c5', { w: 'Dacă vin și la vară, culegem caise.', bg: VERDE });
const desen = (k, e) => [{ k, e, x: 312, y: 150, m: 120 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ne întoarcem la cuvintele-pod, care leagă propozițiile. Aflăm ce înseamnă fiecare, unde punem virgula și cum facem o poveste să curgă.' },
  { c: 'C', poza: 'gandeste', t: 'Le știu: și, atunci, însă, deoarece, dacă! Ce mai putem afla?' },
  { c: 'B', poza: 'arata', t: 'Ascultă o povestire fără poduri. Am mers în parc. A început să plouă. Ne-am adăpostit sub un copac. Sună ca niște bucățele rupte, nu-i așa?', s: { obiecte: FARA } },
  { c: 'B', poza: 'bucuros', t: 'Acum, cu poduri: Am mers în parc, însă a început să plouă. Atunci ne-am adăpostit sub un copac. Povestea curge, iar noi înțelegem legătura dintre întâmplări.', s: { obiecte: CU } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cuvintele de legătură unesc două propoziții. Fiecare aduce alt înțeles: adaugă ceva, arată ce urmează, ceva neașteptat, motivul sau o condiție.', s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'Și adaugă ceva: Mama gătește și tata spală vasele. Se întâmplă amândouă lucrurile. Înainte de și, de obicei, nu punem virgulă.', s: { obiecte: leg('Mama gătește', 'și', 'tata spală vasele.') } },
  { c: 'B', poza: 'arata', t: 'Atunci arată ce s-a întâmplat după aceea. Semaforul s-a făcut verde. Atunci am traversat strada. Cu atunci putem începe o propoziție nouă, după punct, cu literă mare.', s: { obiecte: leg('Semaforul s-a făcut verde.', 'Atunci', 'am traversat strada.') } },
  { c: 'B', poza: 'arata', t: 'Însă arată că urmează ceva neașteptat, altfel decât ne gândeam. Înseamnă cam același lucru ca dar. Înainte de însă punem virgulă: Soarele strălucea, însă vântul era rece.', s: { obiecte: leg('Soarele strălucea,', 'însă', 'vântul era rece.') } },
  { c: 'B', poza: 'arata', t: 'Deoarece spune motivul și răspunde la întrebarea de ce. Seamănă cu pentru că. Mi-am luat fularul, deoarece afară era frig. De ce mi-am luat fularul? Deoarece era frig.', s: { obiecte: leg('Mi-am luat fularul,', 'deoarece', 'afară era frig.') } },
  { c: 'B', poza: 'arata', t: 'Dacă pune o condiție: ceva se întâmplă doar dacă mai întâi se întâmplă altceva. Dacă ninge, facem un om de zăpadă. Când începem cu dacă, după condiție punem virgulă.', s: { obiecte: conditie('☃️', 'Dacă', 'ninge, facem un om de zăpadă.') } },
  { c: 'B', q: { text: 'Care cuvânt are un înțeles asemănător cu „dar”?', rostit: 'Care cuvânt are un înțeles asemănător cu dar?', var: ['însă', 'și', 'dacă'], corect: 'însă', bine: 'Bravo! Însă și dar arată amândouă ceva neașteptat. Voiam să ies, dar ploua. Voiam să ies, însă ploua.', rau: 'Însă înseamnă cam același lucru ca dar: Voiam să ies, însă ploua. Și doar adaugă, iar dacă pune o condiție.' }, s: { obiecte: cu(TABEL, ['w2', 'm2'], { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Îți dau două propoziții, iar tu alegi podul. Mihai aleargă spre școală. A întârziat.', s: { obiecte: leg('Mihai aleargă spre școală', 'deoarece', 'a întârziat.', true) } },
  { c: 'C', poza: 'gandeste', t: 'Pun și? Mihai aleargă spre școală și a întârziat.' },
  { c: 'B', poza: 'arata', t: 'Se poate spune, dar nu arată legătura. Întreabă-te: de ce aleargă Mihai? Pentru că a întârziat. Deci podul potrivit este deoarece.', s: { obiecte: leg('Mihai aleargă spre școală,', 'deoarece', 'a întârziat.') } },
  { c: 'B', q: { text: 'Ana udă florile ___ Dan hrănește pisica.', rostit: 'Ce cuvânt potrivim între propozițiile: Ana udă florile. Dan hrănește pisica.', var: ['și', 'deoarece', 'dacă'], corect: 'și', bine: 'Bravo! Ana udă florile și Dan hrănește pisica. Și adaugă: se întâmplă amândouă. Înainte de și nu punem virgulă.', rau: 'Aici doar adăugăm încă un lucru care se întâmplă. Punem și: Ana udă florile și Dan hrănește pisica.' }, s: { obiecte: leg('Ana udă florile', 'și', 'Dan hrănește pisica.', true) } },
  { c: 'B', q: { text: '___ citești în fiecare zi, vei citi tot mai repede.', rostit: 'Ce cuvânt punem la începutul propoziției: citești în fiecare zi, vei citi tot mai repede.', var: ['Dacă', 'Însă', 'Atunci'], corect: 'Dacă', bine: 'Corect! Dacă citești în fiecare zi, vei citi tot mai repede. Cititul zilnic este condiția.', rau: 'Vei citi mai repede doar cu o condiție: să citești în fiecare zi. Punem dacă.' }, s: { obiecte: conditie('📚', '?', 'citești în fiecare zi, vei citi tot mai repede.') } },
  { c: 'C', poza: 'bucuros', t: 'Am prins secretul: îmi pun o întrebare și găsesc podul potrivit!' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: și sau însă? Am alergat și am prins autobuzul. Totul a ieșit cum voiam. Am alergat, însă am pierdut autobuzul. Asta e ceva neașteptat!', s: { obiecte: [{ k: 'bus', e: '🚌', x: 312, y: 80, m: 80 }, { k: 'c1', w: 'Am alergat și am prins autobuzul.', box: true, bg: VERDE, m: 24, x: 312, y: 200, l: 'cum voiam' }, { k: 'c2', w: 'Am alergat, însă am pierdut autobuzul.', box: true, bg: GALBEN, m: 24, x: 312, y: 300, l: 'neașteptat' }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: după deoarece vine motivul. Am luat umbrela, deoarece ploua. Dacă le încurcăm, iese o propoziție fără sens: Ploua, deoarece am luat umbrela!', s: { obiecte: [{ k: 'bus', e: '☂️', x: 312, y: 80, m: 80 }, { k: 'c1', w: 'Am luat umbrela, deoarece ploua.', box: true, bg: VERDE, m: 24, x: 312, y: 200 }, { k: 'c2', w: 'Ploua, deoarece am luat umbrela.', box: true, bg: ROSU, m: 24, x: 312, y: 300, tai: true }] } },
  { c: 'B', q: { text: 'Care propoziție are sens?', rostit: null, var: ['Beau apă, deoarece mi-e sete.', 'Mi-e sete, deoarece beau apă.'], corect: 'Beau apă, deoarece mi-e sete.', bine: 'Bravo! De ce beau apă? Deoarece mi-e sete. Setea este motivul.', rau: 'Motivul vine după deoarece. Beau apă, deoarece mi-e sete. Nu mi se face sete pentru că beau apă!' }, s: { obiecte: desen('apa', '🥤') } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: virgula. Înainte de însă punem virgulă. Înainte de și, de obicei, nu. Când începem cu dacă, punem virgulă după condiție: Dacă vine primăvara, înfloresc pomii.', s: { obiecte: coloanaCuv([['v0', 'Soarele strălucea, însă vântul era rece.'], ['v1', 'Mama gătește și tata spală vasele.'], ['v2', 'Dacă vine primăvara, înfloresc pomii.']], 100, { m: 24, bg: ALBASTRU }, 100) } },
  { c: 'B', q: { text: 'Unde punem virgula? Dacă ai timp vino la mine.', rostit: 'Unde punem virgula în propoziția: dacă ai timp vino la mine?', var: ['după timp', 'după dacă', 'după vino'], corect: 'după timp', bine: 'Corect! Dacă ai timp, vino la mine. Virgula vine după condiție.', rau: 'Condiția este: dacă ai timp. După ea punem virgulă: Dacă ai timp, vino la mine.' }, s: { obiecte: desen('timp', '⏰') } },
  { c: 'B', poza: 'arata', t: 'Ultima capcană: același pod, repetat de prea multe ori. Am mâncat și m-am îmbrăcat și am plecat și am ajuns. Urechea obosește! Mai bine: Am mâncat și m-am îmbrăcat. Atunci am plecat.', s: { obiecte: [{ k: 'r1', w: 'Am mâncat și m-am îmbrăcat și am plecat și am ajuns.', box: true, bg: ROSU, m: 20, x: 312, y: 130, tai: true }, { k: 'r2', w: 'Am mâncat și m-am îmbrăcat. Atunci am plecat.', box: true, bg: VERDE, m: 22, x: 312, y: 260 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, o povestire scrisă de mine: La cireșe. Lipsesc podurile. Le punem împreună, pe rând.', s: { obiecte: POV } },
  { c: 'B', q: { text: 'Voiam să culeg cireșe, ___ pomul era prea înalt.', rostit: 'Ce cuvânt potrivim între propozițiile: Voiam să culeg cireșe. Pomul era prea înalt.', var: ['însă', 'deoarece', 'dacă'], corect: 'însă', bine: 'Bravo! Voiam să culeg cireșe, însă pomul era prea înalt. A apărut o piedică neașteptată.', rau: 'Voiam ceva, dar a apărut o piedică. Punem însă: Voiam să culeg cireșe, însă pomul era prea înalt.' }, s: { obiecte: cu(POV, 'c1', { lumina: true, bg: GALBEN }) } },
  { c: 'B', poza: 'arata', t: 'Mai departe: Atunci bunicul a adus o scară. Eu am cules cireșele și bunica a făcut o plăcintă. Atunci arată ce a urmat, iar și adaugă.', s: { obiecte: POV2 } },
  { c: 'B', q: { text: 'Toți au mâncat cu poftă, ___ plăcinta era caldă.', rostit: 'Ce cuvânt potrivim între propozițiile: Toți au mâncat cu poftă. Plăcinta era caldă.', var: ['deoarece', 'dacă', 'atunci'], corect: 'deoarece', bine: 'Corect! De ce au mâncat toți cu poftă? Deoarece plăcinta era caldă.', rau: 'Aici aflăm motivul. De ce au mâncat toți cu poftă? Deoarece plăcinta era caldă.' }, s: { obiecte: cu(POV2, 'c4', { lumina: true, bg: GALBEN }) } },
  { c: 'B', poza: 'bucuros', t: 'Și ultimul pod: Dacă vin și la vară, culegem caise. Acum toate podurile sunt la locul lor.', s: { obiecte: POV3 } },
  { c: 'C', poza: 'bucuros', t: 'Acum povestea curge ca un râu!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cuvintele care leagă propozițiile.', s: { obiecte: [], card: { titlu: '⭐ Cuvintele care leagă', randuri: ['Și adaugă, fără virgulă: Ana citește și Dan desenează.', 'Atunci arată ce urmează: Atunci am traversat.', 'Însă arată ceva neașteptat. Înainte de însă punem virgulă.', 'Deoarece spune motivul, de ce. Dacă pune o condiție.', 'Când începem cu dacă, punem virgulă după condiție.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întreabă-te: adaugă, urmează, e neașteptat, spune de ce sau pune o condiție?') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Am terminat temele ___ am ieșit la joacă.', 'Ce cuvânt potrivim între propozițiile: Am terminat temele. Am ieșit la joacă.', 'și', ['însă', 'deoarece']),
    b('___ e soare, mergem la plajă.', 'Ce cuvânt punem la începutul propoziției: e soare, mergem la plajă.', 'Dacă', ['Însă', 'Deoarece']),
    b('Semaforul s-a făcut verde. ___ am traversat strada.', 'Ce cuvânt potrivim între propozițiile: Semaforul s-a făcut verde. Am traversat strada.', 'Atunci', ['Însă', 'Dacă']),
    // mediu
    e('Am căutat mingea peste tot, ___ nu am găsit-o.', 'Ce cuvânt potrivim între propozițiile: Am căutat mingea peste tot. Nu am găsit-o.', 'însă', ['deoarece', 'dacă']),
    e('Câinele latră, ___ a auzit un zgomot.', 'Ce cuvânt potrivim între propozițiile: Câinele latră. A auzit un zgomot.', 'deoarece', ['însă', 'dacă']),
    e('Unde punem virgula? Dacă plouă stăm în casă.', 'Unde punem virgula în propoziția: dacă plouă stăm în casă?', 'după plouă', ['după dacă', 'după stăm'], 'Când începem cu dacă, virgula vine după condiție.'),
    // de gândire
    e('Care propoziție are sens?', null, 'Mănânc, deoarece mi-e foame.', ['Mi-e foame, deoarece mănânc.'], 'După deoarece vine motivul, adică de ce se întâmplă ceva.'),
    e('Ce cuvânt poate înlocui „deoarece”?', 'Ce cuvânt poate înlocui cuvântul deoarece?', 'pentru că', ['însă', 'dacă'], 'Deoarece spune motivul. Caută cuvintele care spun tot de ce.'),
  ];
}
