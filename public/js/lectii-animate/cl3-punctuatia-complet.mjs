// Limba și literatura română, clasa a III-a (varianta Completă): semnele de punctuație într-un text – semnele care
// încheie propoziția (punctul, semnul întrebării, semnul exclamării) și propozițiile enunțiative, interogative,
// exclamative; virgula în patru locuri (înșiruire, fără virgulă înainte de „și”; chemare la început, la mijloc, la
// sfârșit; după „da” și „nu”; înainte de „dar” și „iar”); două puncte înainte de vorbire și de o înșiruire anunțată;
// linia de dialog și vorbele povestitorului după replică; capcane: virgula înainte de „și”, virgula care schimbă
// înțelesul (Ana citește / Ana, citește!), întrebarea din gând, punctul după titlu; aplicăm: biletul lui Matei.
// Varianta De bază: cl3-punctuatia. Texte originale. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-punctuatia-complet', baza: 'cl3-punctuatia', titlu: 'Semnele de punctuație într-un text', icon: '❗', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-punctuatia'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca';
const fr = (k, w, y, alt = {}) => ({ k, w, box: true, m: 26, x: 312, y, ...alt });
const DOUA = [
  { k: 'v1', e: '📖', m: 70, x: 120, y: 120 }, fr('f1', 'Ana citește.', 120, { x: 380, m: 32 }),
  { k: 'v2', e: '🙋', m: 70, x: 120, y: 270 }, fr('f2', 'Ana, citește!', 270, { x: 380, m: 32, bg: GALBEN }),
];
const GRUPE = [
  { k: 'g1', w: 'încheie propoziția', box: true, bg: ALB, m: 22, x: 160, y: 60 },
  { k: 'g2', w: 'stau în interior', box: true, bg: GALBEN, m: 22, x: 464, y: 60 },
  ...coloanaCuv([['s1', '.  punctul'], ['s2', '?  semnul întrebării'], ['s3', '!  semnul exclamării']], 150, { m: 22 }, 80, 160),
  ...coloanaCuv([['s4', ',  virgula'], ['s5', ':  două puncte'], ['s6', '—  linia de dialog']], 150, { m: 22 }, 80, 464),
];
const FELURI = [
  ['t1', 'Trenul pleacă la opt.', 'enunțiativă: spune ceva'],
  ['t2', 'Când pleacă trenul?', 'interogativă: întreabă'],
  ['t3', 'Ce tren lung!', 'exclamativă: mirare, bucurie, îndemn'],
].map(([k, w, l], i) => ({ k, w, l, box: true, m: 28, x: 312, y: 75 + i * 115 }));
const VIRGULA = coloanaCuv([['w1', 'la înșiruire'], ['w2', 'la chemare'], ['w3', 'după da și nu'], ['w4', 'înainte de dar și iar']], 80, { m: 26, bg: GALBEN }, 80);
const CHEMARE = coloanaCuv([['c1', 'Ana, vino!'], ['c2', 'Vino, Ana!'], ['c3', 'Vino, Ana, la masă!']], 100, { m: 32, bg: ALB }, 100);
const DIALOG = [
  fr('d1', '— Vin și eu, a spus Ana.', 110, { m: 30 }),
  fr('d2', '— Unde mergi? a întrebat Dan.', 240, { m: 30 }),
];
const FARA = coloanaCuv([['x1', 'Bunico ai nevoie de ajutor?'], ['x2', 'Da adu-mi ouă lapte și făină.'], ['x3', 'Fac clătite dar n-am zahăr.']], 110, { m: 26 }, 90);
const CU = coloanaCuv([['x1', 'Bunico, ai nevoie de ajutor?'], ['x2', 'Da, adu-mi ouă, lapte și făină.'], ['x3', 'Fac clătite, dar n-am zahăr.']], 110, { m: 26, bg: VERDE }, 90);
const BILET = [
  { k: 'bt', w: 'Biletul lui Matei', m: 24, x: 312, y: 36, c: '#fde68a' },
  ...coloanaCuv([
    ['b1', 'Mamă (1) am plecat la Andrei.'],
    ['b2', 'Am luat mingea (2) cartea și un măr.'],
    ['b3', 'Mă întorc la cinci (3) dar te sun înainte.'],
    ['b4', 'Mă lași să rămân și la cină (4)'],
  ], 100, { m: 23 }, 75),
];
const BILET_BUN = [
  { k: 'bt', w: 'Biletul lui Matei', m: 24, x: 312, y: 36, c: '#fde68a' },
  ...coloanaCuv([
    ['b1', 'Mamă, am plecat la Andrei.'],
    ['b2', 'Am luat mingea, cartea și un măr.'],
    ['b3', 'Mă întorc la cinci, dar te sun înainte.'],
    ['b4', 'Mă lași să rămân și la cină?'],
  ], 100, { m: 23, bg: VERDE }, 75),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Cunoști deja semnele de punctuație. Azi aflăm pe larg unde stă fiecare, mai ales virgula, și cum scriem corect un dialog.' },
  { c: 'C', poza: 'gandeste', t: 'Virgula e cea mai grea. Nu știu niciodată unde s-o pun!' },
  { c: 'B', poza: 'arata', t: 'Uite de ce contează. Ana citește: aici spunem doar ce face Ana. Ana, virgulă, citește! Aici o rugăm pe Ana să citească. O singură virgulă schimbă înțelesul.', s: { obiecte: DOUA } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Semnele de punctuație arată pauzele și felul în care rostim. Unele încheie propoziția: punctul, semnul întrebării și semnul exclamării. Altele stau în interiorul ei: virgula, două puncte și linia de dialog.', s: { obiecte: GRUPE } },
  { c: 'B', poza: 'arata', t: 'Propoziția care spune ceva se numește enunțiativă și se încheie cu punct. Cea care întreabă se numește interogativă și are semnul întrebării. Cea care arată bucurie, mirare sau un îndemn este exclamativă.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Ce fel de propoziție este: „Ai văzut curcubeul?”', rostit: 'Ce fel de propoziție este: ai văzut curcubeul?', var: ['interogativă', 'enunțiativă', 'exclamativă'], corect: 'interogativă', bine: 'Bravo! Întrebăm ceva, deci propoziția este interogativă și se încheie cu semnul întrebării.', rau: 'Aici întrebăm pe cineva. Propoziția care întreabă este interogativă.' }, s: { obiecte: [{ k: 'cc', e: '🌈', m: 110, x: 312, y: 130 }, fr('q1', 'Ai văzut curcubeul?', 290, { m: 30 })] } },
  { c: 'B', poza: 'arata', t: 'Virgula face o pauză scurtă în interiorul propoziției. Azi o așezăm în patru locuri: la înșiruire, la chemare, după da și nu, și înainte de dar și iar.', s: { obiecte: VIRGULA } },
  { c: 'B', poza: 'arata', t: 'La înșiruire, virgula desparte cuvintele de același fel: Am cumpărat mere, pere, prune și caise. Atenție! Înainte de și nu punem virgulă: și ține deja locul ei.', s: { obiecte: [{ k: 'fz', e: '🍎🍐🍑', m: 70, x: 312, y: 110 }, fr('i1', 'Am cumpărat mere, pere, prune și caise.', 260, { bg: GALBEN, m: 24 })] } },
  { c: 'B', poza: 'arata', t: 'Când chemăm pe cineva, numele lui se desparte prin virgulă. La început: Ana, vino! La sfârșit: Vino, Ana! Iar în mijloc, numele stă între două virgule: Vino, Ana, la masă!', s: { obiecte: CHEMARE } },
  { c: 'B', q: { text: 'Unde punem virgulele? „Hai Matei la joacă!”', rostit: 'Unde punem virgulele în propoziția: hai Matei la joacă?', var: ['înainte și după Matei', 'doar după hai', 'nicăieri'], corect: 'înainte și după Matei', bine: 'Corect! Hai, Matei, la joacă! Numele celui chemat stă în mijloc, deci între două virgule.', rau: 'Îl chemăm pe Matei, iar numele e la mijloc. Îl punem între două virgule: Hai, Matei, la joacă!' }, s: { obiecte: [fr('q2', 'Hai_ Matei_ la joacă!', 200, { m: 34 })] } },
  { c: 'B', poza: 'arata', t: 'După da și nu, la începutul răspunsului, punem virgulă: Da, am terminat. Nu, încă nu. Iar înainte de dar și iar, care leagă două idei: Afară e soare, dar bate vântul. Eu citesc, iar sora mea desenează.', s: { obiecte: coloanaCuv([['y1', 'Da, am terminat.'], ['y2', 'Afară e soare, dar bate vântul.'], ['y3', 'Eu citesc, iar sora mea desenează.']], 100, { m: 24, bg: ALB }, 100) } },
  { c: 'B', poza: 'arata', t: 'Două puncte anunță ce urmează. Le punem înainte de vorbele cuiva: Mama a spus, două puncte. Și înainte de o înșiruire anunțată: În ghiozdan am trei lucruri, două puncte, un caiet, o carte și un penar.', s: { obiecte: [fr('z1', 'Mama a spus:', 120, { bg: GALBEN, m: 28 }), fr('z2', 'În ghiozdan am trei lucruri:', 230, { m: 24 }), fr('z3', 'un caiet, o carte și un penar.', 300, { m: 24 })] } },
  { c: 'B', poza: 'arata', t: 'În dialog, fiecare replică începe pe rând nou, cu linia de dialog. Uneori, după replică, povestitorul spune cine a vorbit. Atunci punem virgulă după vorbele personajului, iar ale povestitorului încep cu literă mică.', s: { obiecte: cu(DIALOG, 'd1', { lumina: true, bg: GALBEN }) } },
  { c: 'B', poza: 'arata', t: 'Dacă replica este o întrebare sau o exclamație, păstrăm semnul ei și nu mai punem virgulă. Unde mergi? a întrebat Dan. Și aici, a întrebat începe cu literă mică.', s: { obiecte: cu(DIALOG, 'd2', { lumina: true, bg: GALBEN }) } },
  { c: 'B', q: { text: 'Ce semn punem după „foame”? „— Mi-e foame_ a spus Radu.”', rostit: 'Ce semn punem după cuvântul foame, în replica: mi-e foame, a spus Radu?', var: ['virgula', 'punctul', 'niciun semn'], corect: 'virgula', bine: 'Bravo! Replica spune ceva, iar după ea vin vorbele povestitorului. Punem virgulă: Mi-e foame, a spus Radu.', rau: 'După vorbele personajului urmează vorbele povestitorului. Punem virgulă, iar a spus începe cu literă mică.' }, s: { obiecte: [fr('q3', '— Mi-e foame_ a spus Radu.', 200, { m: 30 })] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Pe tablă e un mic text fără nicio virgulă. Citește-l și spune-mi unde le pui.', s: { obiecte: FARA } },
  { c: 'C', poza: 'gandeste', t: 'Bunico, ai nevoie de ajutor? Da, adu-mi ouă, lapte, și făină. Fac clătite, dar n-am zahăr.' },
  { c: 'B', poza: 'arata', t: 'Aproape perfect! Ai pus virgula după bunico, după da și înainte de dar. Dar la înșiruire, înainte de și nu punem virgulă: ouă, lapte și făină.', s: { obiecte: cu(CU, 'x2', { lumina: true, bg: GALBEN }) } },
  { c: 'B', q: { text: 'De ce punem virgulă după „Bunico”?', rostit: 'De ce punem virgulă după cuvântul bunico?', var: ['o chemăm pe bunica', 'e o înșiruire', 'urmează dar'], corect: 'o chemăm pe bunica', bine: 'Corect! Bunico este chemarea, iar numele celui chemat se desparte prin virgulă.', rau: 'Copilul o cheamă pe bunica. Numele celui chemat se desparte prin virgulă.' }, s: { obiecte: cu(CU, 'x1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce semn încheie propoziția: „Ce clătite pufoase a făcut bunica_”', rostit: 'Ce semn încheie propoziția: ce clătite pufoase a făcut bunica?', var: ['semnul exclamării', 'semnul întrebării', 'punctul'], corect: 'semnul exclamării', bine: 'Bravo! Ne minunăm, nu întrebăm. Propoziția este exclamativă.', rau: 'Aici nu întrebăm, ci ne minunăm de clătite. Punem semnul exclamării.' }, s: { obiecte: [{ k: 'cl', e: '🥞', m: 110, x: 312, y: 130 }, fr('q4', 'Ce clătite pufoase a făcut bunica_', 290, { m: 24 })] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: virgula înainte de și, la înșiruire. Scriem mere, pere și prune. Virgula din fața lui și este în plus.', s: { obiecte: [fr('k1', 'mere, pere, și prune', 130, { bg: ROSU, tai: true, m: 32 }), fr('k2', 'mere, pere și prune', 260, { bg: VERDE, m: 32 })] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: virgula dintre cine face și ce face. Copiii aleargă în curte se scrie fără virgulă. Cu virgulă după copii, propoziția ar deveni o chemare: îi rugăm pe copii să alerge.', s: { obiecte: [fr('k1', 'Copiii aleargă în curte.', 130, { bg: VERDE, m: 30 }), fr('k2', 'Copiii, alergați în curte!', 260, { bg: GALBEN, m: 30 })] } },
  { c: 'B', q: { text: 'Care propoziție spune doar ce face Matei?', rostit: null, var: ['Matei desenează.', 'Matei, desenează!'], corect: 'Matei desenează.', bine: 'Corect! Fără virgulă, aflăm ce face Matei. Cu virgulă, l-am ruga să deseneze.', rau: 'Matei, desenează! este o rugăminte. Propoziția care spune doar ce face el este fără virgulă.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: întrebarea din gând. Mă întreb ce e în cutie. Aici nu întrebăm pe nimeni, ci spunem ce facem. De aceea punem punct, nu semnul întrebării.', s: { obiecte: [{ k: 'cu', e: '🎁', m: 100, x: 312, y: 120 }, fr('k3', 'Mă întreb ce e în cutie.', 280, { m: 30, bg: VERDE })] } },
  { c: 'B', q: { text: 'Ce semn punem? „Nu știu unde e mingea_”', rostit: 'Ce semn punem la sfârșit: nu știu unde e mingea?', var: ['punctul', 'semnul întrebării'], corect: 'punctul', bine: 'Bravo! Nu întrebăm pe nimeni, spunem doar ce nu știm. Punem punct.', rau: 'Propoziția spune ce nu știm, nu întreabă pe cineva. Este enunțiativă, deci punem punct.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: titlul. După titlul unui text nu punem punct. Scriem doar: Clătitele bunicii. Semnele încep în text, după titlu.', s: { obiecte: [fr('k4', 'Clătitele bunicii', 200, { m: 36, bg: GALBEN })] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum un bilet adevărat. Matei i-a lăsat un bilet mamei, dar a uitat patru semne. Le-am numerotat. Citește și gândește-te ce semn se potrivește în fiecare loc.', s: { obiecte: BILET } },
  { c: 'B', q: { text: 'Ce semn punem la (1), după „Mamă”?', rostit: 'Ce semn punem la locul unu, după cuvântul mamă?', var: ['virgula', 'punctul', 'două puncte'], corect: 'virgula', bine: 'Corect! Matei o cheamă pe mama, deci punem virgulă după numele ei.', rau: 'Matei se adresează mamei. Cuvântul mamă este o chemare, deci îl despărțim prin virgulă.' }, s: { obiecte: cu(BILET, 'b1', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'La doi și la trei pun virgulă: una la înșiruire, între mingea și cartea, și una înainte de dar!', s: { obiecte: cu(BILET, ['b2', 'b3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce semn punem la (4)?', rostit: 'Ce semn punem la locul patru, la sfârșitul biletului?', var: ['semnul întrebării', 'punctul', 'virgula'], corect: 'semnul întrebării', bine: 'Bravo! Matei o întreabă pe mama dacă poate rămâne. Propoziția este interogativă.', rau: 'Matei cere voie, adică o întreabă pe mama. Punem semnul întrebării.' }, s: { obiecte: cu(BILET, 'b4', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Uite biletul cu toate semnele la locul lor. Acum mama îl citește ușor și știe tot ce a vrut Matei să-i spună.', s: { obiecte: BILET_BUN } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte semnele de punctuație.', s: { obiecte: [], card: { titlu: '⭐ Semnele de punctuație', randuri: ['Punctul, semnul întrebării și semnul exclamării încheie propoziția.', 'Virgula la înșiruire, dar nu înainte de și.', 'Virgula la chemare, după da și nu, înainte de dar și iar.', 'Două puncte anunță vorbirea sau o înșiruire.', 'Replica începe cu linia de dialog; povestitorul continuă cu literă mică.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fiecare semn are locul lui: încheie propoziția, desparte sau anunță.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce semn încheie o propoziție care spune ceva?', null, 'punctul', ['virgula', 'două puncte']),
    b('Unde punem virgula? „Vino Ana!”', 'Unde punem virgula în propoziția: vino Ana?', 'după vino', ['după Ana', 'nicăieri'], 'Numele celui chemat se desparte prin virgulă.'),
    b('Cu ce începe fiecare replică?', null, 'linia de dialog', ['virgula', 'două puncte'], 'Fiecare replică începe pe rând nou, cu linia de dialog.'),
    // mediu
    e('Care înșiruire e scrisă corect?', null, 'mere, pere și prune', ['mere, pere, și prune', 'mere pere și prune'], 'Virgulă între cuvinte, dar nu înainte de și.'),
    e('Ce fel de propoziție este: Ce zi frumoasă!', null, 'exclamativă', ['interogativă', 'enunțiativă'], 'Propoziția care arată mirare sau bucurie este exclamativă.'),
    e('Câte virgule lipsesc? „Ioana adu cretă burete și un creion!”', 'Câte virgule lipsesc în propoziția: Ioana adu cretă burete și un creion?', 2, [1, 3], 'Una la chemare, după Ioana, și una la înșiruire. Înainte de și nu punem.'),
    // de gândire
    e('Care propoziție o roagă pe Maria să cânte?', null, 'Maria, cântă!', ['Maria cântă.', 'Maria cântă?'], 'Când chemăm pe cineva, numele lui se desparte prin virgulă.'),
    e('Ce semn punem? „Mă întreb dacă mâine plouă_”', 'Ce semn punem la sfârșit: mă întreb dacă mâine plouă?', 'punctul', ['semnul întrebării', 'virgula'], 'Nu întrebăm pe nimeni, doar spunem ce ne întrebăm în gând.'),
  ];
}
