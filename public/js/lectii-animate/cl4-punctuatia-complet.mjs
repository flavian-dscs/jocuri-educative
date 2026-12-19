// Limba și literatura română, clasa a IV-a (varianta Completă): găsim și corectăm greșelile de punctuație, pe larg –
// termenii (corectorul, a corecta, autocorectarea, corectarea textului unui coleg); cele trei feluri de greșeli și
// semnele corectorului (încercuim, tăiem, scriem deasupra); recitim de trei ori, cu altă întrebare de fiecare dată;
// virgula după cuvintele care arată o simțire („Vai, ce frig!”, „Ura, am câștigat!”); virgula înainte de „dar”,
// „ci”, „iar”; dialogul cu vorbele povestitorului înainte (două puncte) și după replică (virgulă sau semnul
// replicii, apoi literă mică); ghilimelele „…” (titluri, cuvinte copiate exact; punctul după ghilimelele de
// închidere); capcane: virgula între cine face și ce face, virgula pusă la fiecare respirație, punctul și litera
// mare după replică, ghilimelele scrise ca în engleză; aplicăm: corectăm cu blândețe compunerea unui coleg.
// Varianta De bază: cl4-punctuatia. Texte originale: jurnalul Sarei și compunerea lui Tudor, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-punctuatia-complet', baza: 'cl4-punctuatia', titlu: 'Găsim și corectăm greșelile de punctuație', icon: '✏️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-punctuatia'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca';
const fr = (k, w, y, alt = {}) => ({ k, w, box: true, m: 26, x: 312, y, ...alt });
const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: GALBEN });

const CORECTOR = [
  { k: 'ic1', e: '📰', x: 200, y: 80, m: 70 },
  { k: 'ic2', e: '📚', x: 424, y: 80, m: 70 },
  fr('a1', 'corectorul: găsește și repară greșelile', 200, { m: 22, bg: GALBEN }),
  fr('a2', 'autocorectarea: îmi corectez textul meu', 280, { m: 22, bg: ALB }),
  fr('a3', 'corectez textul unui coleg, cu blândețe', 350, { m: 22, bg: VERDE }),
];
const FELURI = [
  ['f1', 'semn lipsă', 'îl adăugăm'],
  ['f2', 'semn în plus', 'îl tăiem'],
  ['f3', 'semn greșit', 'îl înlocuim'],
].map(([k, w, l], i) => ({ k, w, l, box: true, bg: ALB, m: 28, x: 312, y: 70 + i * 115 }));
const SEMNE_CORECTOR = [
  { k: 's1', e: '⭕', x: 110, y: 110, m: 60 }, fr('s1w', 'încercuim locul greșelii', 110, { x: 380, m: 24 }),
  { k: 's2', e: '➖', x: 110, y: 210, m: 60 }, fr('s2w', 'tăiem semnul în plus', 210, { x: 380, m: 24 }),
  { k: 's3', e: '✍️', x: 110, y: 310, m: 60 }, fr('s3w', 'scriem deasupra semnul bun', 310, { x: 380, m: 24 }),
];
const TREI_CITIRI = coloanaCuv([
  ['c1', 'Citirea 1: unde se termină propozițiile?'],
  ['c2', 'Citirea 2: unde trebuie virgule?'],
  ['c3', 'Citirea 3: e scris corect dialogul?'],
], 90, { m: 24, bg: GALBEN }, 105);
const SIMTIRE = [
  { k: 'sm', e: '😮🎉', x: 312, y: 70, m: 70 },
  fr('v1', 'Vai, ce frig e afară!', 180, { m: 30, bg: ALB }),
  fr('v2', 'Ura, am câștigat!', 260, { m: 30, bg: ALB }),
  fr('v3', 'Of, iar am uitat umbrela!', 340, { m: 30, bg: ALB }),
];
const LEGATURI = coloanaCuv([
  ['l1', 'Am vrut să ies, dar ploua.'],
  ['l2', 'Nu e o pisică, ci o vulpe.'],
  ['l3', 'Eu gătesc, iar tu speli vasele.'],
], 100, { m: 28, bg: ALB }, 100);
const POVESTITOR = [
  fr('p1', 'Matei a strigat:', 60, { m: 26, bg: ALB }),
  fr('p2', '— Am găsit mingea!', 130, { m: 26, bg: ALB }),
  fr('p3', '— Vin și eu, a spus Ana.', 250, { m: 26, bg: VERDE }),
  fr('p4', '— Unde era? a întrebat Dan.', 340, { m: 26, bg: VERDE }),
];
const GHILIMELE = [
  fr('g1', 'Am citit „Punguța cu doi bani”.', 100, { m: 28, bg: VERDE }),
  fr('g2', 'Pe afiș scria: „Intrarea liberă!”', 210, { m: 28, bg: VERDE }),
  fr('g3', '„ jos la început   ” sus la sfârșit', 320, { m: 24, bg: GALBEN }),
];
const titluSara = { k: 'jt', w: 'Jurnalul Sarei', m: 24, x: 312, y: 36, c: '#fde68a' };
const SARA = [titluSara, ...coloanaCuv([
  ['j1', 'Sâmbătă am mers cu Ioana la bibliotecă.'],
  ['j2', 'Am împrumutat Punguța cu doi bani.'],
  ['j3', 'Ioana nu a luat o poveste ci un atlas.'],
  ['j4', 'Vai ce hărți frumoase are!'],
], 110, { m: 23 }, 78)];
const SARA_BUN = [titluSara, ...coloanaCuv([
  ['j1', 'Sâmbătă am mers cu Ioana la bibliotecă.'],
  ['j2', 'Am împrumutat „Punguța cu doi bani”.'],
  ['j3', 'Ioana nu a luat o poveste, ci un atlas.'],
  ['j4', 'Vai, ce hărți frumoase are!'],
], 110, { m: 23, bg: VERDE }, 78)];
const titluTudor = { k: 'tt', w: 'Compunerea lui Tudor', m: 24, x: 312, y: 36, c: '#fde68a' };
const TUDOR = [titluTudor, ...coloanaCuv([
  ['t1', 'Prietenul meu, se numește Dan.'],
  ['t2', 'Are o bicicletă, o minge, și un zmeu.'],
  ['t3', 'Ieri mi-a spus'],
  ['t4', '— Tudor vino să înălțăm zmeul!'],
], 110, { m: 24 }, 78)];
const TUDOR_BUN = [titluTudor, ...coloanaCuv([
  ['t1', 'Prietenul meu se numește Dan.'],
  ['t2', 'Are o bicicletă, o minge și un zmeu.'],
  ['t3', 'Ieri mi-a spus:'],
  ['t4', '— Tudor, vino să înălțăm zmeul!'],
], 110, { m: 24, bg: VERDE }, 78)];
const BLAND = coloanaCuv([
  ['b1', '1. Spun ce i-a ieșit bine.'],
  ['b2', '2. Arăt greșeala.'],
  ['b3', '3. Explic regula.'],
], 110, { m: 28, bg: VERDE }, 95);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi lucrăm ca un corector adevărat. Învățăm pe larg cum găsim greșelile de punctuație dintr-un text și cum le reparăm.' },
  { c: 'C', poza: 'gandeste', t: 'Corector? Este o meserie adevărată?' },
  { c: 'B', poza: 'arata', t: 'Da! La edituri și la ziare, corectorii recitesc textele înainte să fie tipărite. Tu ești corectorul propriilor texte: întâi scrii, apoi recitești și corectezi. Asta se numește autocorectare. Uneori corectezi și textul unui coleg.', s: { obiecte: CORECTOR } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O greșeală de punctuație poate fi de trei feluri. Semnul lipsește, și atunci îl adăugăm. Semnul este în plus, și atunci îl tăiem. Sau în locul semnului bun stă altul, și atunci îl înlocuim.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Corectorul are semnele lui. Încercuim locul greșelii, tăiem cu o linie semnul în plus și scriem deasupra semnul bun. Nu rescriem tot textul, ci reparăm doar ce e greșit.', s: { obiecte: SEMNE_CORECTOR } },
  { c: 'B', poza: 'arata', t: 'Ca să nu scăpăm nimic, recitim de trei ori, cu altă întrebare de fiecare dată. Întâi: unde se termină fiecare propoziție și cu ce semn? Apoi: unde trebuie virgule? La sfârșit: este dialogul scris corect?', s: { obiecte: TREI_CITIRI } },
  { c: 'B', poza: 'arata', t: 'Un loc nou pentru virgulă. Cuvintele care arată o simțire, ca vai, ura sau of, se despart prin virgulă de restul propoziției. Vai, ce frig e afară! Ura, am câștigat!', s: { obiecte: SIMTIRE } },
  { c: 'B', q: { text: 'Unde punem virgula? „Au mă doare genunchiul!”', rostit: 'Unde punem virgula în propoziția: au mă doare genunchiul?', var: ['după au', 'după doare', 'nicăieri'], corect: 'după au', bine: 'Bravo! Au arată durerea, o simțire. Îl despărțim prin virgulă: Au, mă doare genunchiul!', rau: 'Au este un cuvânt care arată durerea. Ca vai sau ura, îl despărțim prin virgulă: Au, mă doare genunchiul!' }, s: { obiecte: [{ k: 'sm', e: '🩹', x: 312, y: 110, m: 90 }, fr('x1', 'Au_ mă doare genunchiul!', 270, { m: 32 })] } },
  { c: 'B', poza: 'arata', t: 'Trei cuvinte cer mereu virgulă înaintea lor: dar, ci și iar. Dar aduce o piedică. Ci îndreaptă ceva, după un nu. Iar pune față în față două lucruri.', s: { obiecte: LEGATURI } },
  { c: 'B', poza: 'arata', t: 'Acum dialogul. Când povestitorul vorbește înaintea replicii, punem două puncte și trecem pe rând nou. Când vorbește după replică, punem virgulă, iar el începe cu literă mică. Dacă replica întreabă sau strigă, păstrăm semnul ei, fără virgulă.', s: { obiecte: POVESTITOR } },
  { c: 'B', q: { text: 'Ce semn punem? „— Ce frumos desenezi_ a spus Irina.”', rostit: 'Ce semn punem după cuvântul desenezi, în replica: ce frumos desenezi, a spus Irina?', var: ['semnul exclamării', 'punctul', 'două puncte'], corect: 'semnul exclamării', bine: 'Corect! Irina se minunează, deci replica are semnul exclamării. După el, a spus începe cu literă mică.', rau: 'Replica arată mirare: Ce frumos desenezi! Păstrăm semnul exclamării, iar vorbele povestitorului încep cu literă mică.' }, s: { obiecte: [{ k: 'sm', e: '🎨', x: 312, y: 110, m: 90 }, fr('x1', '— Ce frumos desenezi_ a spus Irina.', 270, { m: 26 })] } },
  { c: 'B', poza: 'arata', t: 'Ghilimelele încadrează titlul unei cărți și cuvintele copiate exact, de pe un afiș sau dintr-o carte. Cele de deschidere stau jos, iar cele de închidere stau sus. Iar punctul propoziției vine după ghilimelele de închidere.', s: { obiecte: GHILIMELE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Sara și-a scris jurnalul, dar l-a scris în grabă. Citește-l rând cu rând și spune-mi ce ai corecta.', s: { obiecte: SARA } },
  { c: 'C', poza: 'gandeste', t: 'La al doilea rând lipsesc ghilimelele la titlu. La al treilea, virgula înainte de ci. La al patrulea, virgula după vai. Și pun o virgulă după Ioana, la primul rând.' },
  { c: 'B', poza: 'arata', t: 'Aproape perfect! Primul rând era însă corect. Acolo nu o chemăm pe Ioana, ci spunem doar cu cine a mers Sara. Un corector bun nu adaugă semne unde nu e nevoie.', s: { obiecte: lumina(SARA, 'j1') } },
  { c: 'B', q: { text: 'Unde punem punctul? Am împrumutat „Punguța cu doi bani”', rostit: 'Unde punem punctul la sfârșitul propoziției: am împrumutat Punguța cu doi bani?', var: ['după ghilimele', 'înainte de ghilimele'], corect: 'după ghilimele', bine: 'Bravo! Titlul se închide cu ghilimelele, iar punctul încheie propoziția Sarei, deci vine după ele.', rau: 'Ghilimelele închid titlul. Punctul încheie toată propoziția, deci îl punem după ghilimelele de închidere.' }, s: { obiecte: lumina(SARA, 'j2') } },
  { c: 'B', q: { text: 'De ce punem virgulă după „Vai”?', rostit: 'De ce punem virgulă după cuvântul vai?', var: ['arată o simțire', 'o chemăm pe cineva', 'urmează și'], corect: 'arată o simțire', bine: 'Corect! Vai arată mirarea Sarei. Cuvintele care arată o simțire se despart prin virgulă.', rau: 'Sara nu cheamă pe nimeni. Vai arată mirarea ei, iar cuvintele care arată o simțire se despart prin virgulă.' }, s: { obiecte: lumina(SARA, 'j4') } },
  { c: 'B', poza: 'bucuros', t: 'Iată jurnalul corectat. Am adăugat ghilimelele și două virgule, iar primul rând a rămas neatins. Acum Sara îl poate păstra cu mândrie.', s: { obiecte: SARA_BUN } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: virgula dintre cine face și ce face. Fratele meu cel mic, doarme este greșit. Oricât de lung ar fi grupul care spune cine face, nu-l despărțim prin virgulă de ce face.', s: { obiecte: [fr('k1', 'Fratele meu cel mic, doarme.', 130, { m: 30, bg: ROSU, tai: true }), fr('k2', 'Fratele meu cel mic doarme.', 260, { m: 30, bg: VERDE })] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: virgula pusă la fiecare respirație. Nu orice pauză cere virgulă. Vreau, să citesc, o carte are două virgule în plus. Pentru fiecare virgulă ne întrebăm: ce regulă o cere?', s: { obiecte: [fr('k1', 'Vreau, să citesc, o carte.', 130, { m: 32, bg: ROSU, tai: true }), fr('k2', 'Vreau să citesc o carte.', 260, { m: 32, bg: VERDE })] } },
  { c: 'B', q: { text: 'Care propoziție este scrisă corect?', rostit: null, var: ['Colegii mei din clasă cântă.', 'Colegii mei din clasă, cântă.', 'Colegii, mei din clasă cântă.'], corect: 'Colegii mei din clasă cântă.', bine: 'Bravo! Colegii mei din clasă spune cine face, iar cântă spune ce fac. Între ele nu punem virgulă.', rau: 'Nicio regulă nu cere virgulă aici. Între cine face și ce face nu punem virgulă: Colegii mei din clasă cântă.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: după replică, unii pun punct și încep cu literă mare. Vin și eu, punct, A spus Ana este greșit. Vorbele povestitorului continuă propoziția: virgulă și literă mică.', s: { obiecte: [fr('k1', '— Vin și eu. A spus Ana.', 130, { m: 30, bg: ROSU, tai: true }), fr('k2', '— Vin și eu, a spus Ana.', 260, { m: 30, bg: VERDE })] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: ghilimelele scrise amândouă sus, ca în limba engleză. În limba română, ghilimelele de deschidere coboară jos, lângă rând, iar cele de închidere stau sus.', s: { obiecte: [fr('k1', '"Capra cu trei iezi"', 130, { m: 32, bg: ROSU, tai: true }), fr('k2', '„Capra cu trei iezi”', 260, { m: 32, bg: VERDE })] } },
  { c: 'B', q: { text: 'Ce trebuia scris după replică? „— Mi-e sete. A spus Radu.”', rostit: 'Ce trebuia scris după replica: mi-e sete, punct, A spus Radu, cu literă mare?', var: ['virgulă și literă mică', 'lipsesc ghilimelele', 'nu are greșeli'], corect: 'virgulă și literă mică', bine: 'Corect! După replică vin vorbele povestitorului: Mi-e sete, a spus Radu.', rau: 'Vorbele povestitorului continuă propoziția. După replică punem virgulă, iar a spus începe cu literă mică.' }, s: { obiecte: [fr('x1', '— Mi-e sete. A spus Radu.', 200, { m: 32, bg: ROSU })] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum corectezi textul unui coleg. Tudor ți-a dat compunerea lui, să o verifici. În ea sunt patru greșeli de punctuație. Recitește-o de trei ori, ca un corector adevărat.', s: { obiecte: TUDOR } },
  { c: 'B', q: { text: 'Ce greșeală are primul rând?', rostit: null, var: ['o virgulă în plus', 'lipsește o virgulă', 'nu are greșeli'], corect: 'o virgulă în plus', bine: 'Bravo! Prietenul meu spune cine face, iar se numește spune ce face. Virgula dintre ele este în plus.', rau: 'Aici nu chemăm pe nimeni. Între cine face și ce face nu punem virgulă, deci virgula este în plus.' }, s: { obiecte: lumina(TUDOR, 't1') } },
  { c: 'C', poza: 'bucuros', t: 'Pe al doilea rând, virgula dinainte de și e în plus. Pe al treilea lipsesc două puncte. Iar pe ultimul lipsește virgula după Tudor, pentru că Dan îl cheamă.', s: { obiecte: lumina(TUDOR, ['t2', 't3', 't4']) } },
  { c: 'B', poza: 'bucuros', t: 'Exact, ai găsit toate patru! Uite compunerea corectată: am tăiat două virgule, am adăugat două puncte și o virgulă.', s: { obiecte: TUDOR_BUN } },
  { c: 'B', poza: 'arata', t: 'Când îi dai textul înapoi, vorbește cu blândețe. Întâi spune-i ce i-a ieșit bine, apoi arată-i greșeala și explică-i regula. Nu râdem de greșelile nimănui: toți le facem și le reparăm împreună.', s: { obiecte: BLAND } },
  { c: 'B', q: { text: 'Ce îi spui întâi lui Tudor?', rostit: null, var: ['ce i-a ieșit bine', 'câte greșeli are', 'că a scris urât'], corect: 'ce i-a ieșit bine', bine: 'Bravo! Așa Tudor vede că ai citit cu atenție și ascultă mai ușor sfaturile tale.', rau: 'Începem cu ce e bun în text. Apoi arătăm greșelile și explicăm regula, cu blândețe.' }, s: { obiecte: lumina(BLAND, 'b1') } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum corectăm punctuația unui text.', s: { obiecte: [], card: { titlu: '⭐ Corectăm punctuația', randuri: ['Semn lipsă: adăugăm. În plus: tăiem. Greșit: înlocuim.', 'Recitim de trei ori: sfârșitul propozițiilor, virgulele, dialogul.', 'Virgula: la chemare, după vai și ura, înainte de dar, ci, iar.', 'După replică: virgulă sau semnul replicii, apoi literă mică.', 'Ghilimelele: jos la început, sus la sfârșit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Căutăm semnul lipsă, semnul în plus sau semnul greșit.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce facem cu un semn de punctuație pus în plus?', null, 'îl tăiem', ['îl dublăm', 'îl lăsăm'], 'Semnul lipsă îl adăugăm, pe cel în plus îl tăiem.'),
    b('Unde lipsește virgula? „Am sunat la ușă dar nu a deschis nimeni.”', 'Unde lipsește virgula în propoziția: am sunat la ușă dar nu a deschis nimeni?', 'înainte de dar', ['după sunat', 'după nimeni'], 'Înainte de dar, ci și iar punem mereu virgulă.'),
    b('Care titlu este scris corect într-o propoziție?', null, 'Am citit „Ursul păcălit de vulpe”.', ['Am citit "Ursul păcălit de vulpe".', 'Am citit Ursul, păcălit de vulpe.'], 'Ghilimelele de deschidere stau jos, iar cele de închidere sus.'),
    // mediu
    e('Unde punem virgula? „Ura mâine mergem la munte!”', 'Unde punem virgula în propoziția: ura mâine mergem la munte?', 'după ura', ['după mâine', 'după mergem'], 'Cuvintele care arată o simțire se despart prin virgulă.'),
    e('Ce fel de greșeală are: „Ana și Ioana, pictează un tablou.”', 'Ce fel de greșeală are propoziția: Ana și Ioana, cu virgulă, pictează un tablou?', 'semn în plus', ['semn lipsă', 'semn greșit'], 'Între cine face și ce face nu punem virgulă.'),
    e('Care replică este scrisă corect?', null, '— Plec acum, a zis Mara.', ['— Plec acum. A zis Mara.', '— Plec acum, A zis Mara.'], 'După replică: virgulă, iar povestitorul începe cu literă mică.'),
    // de gândire
    e('Câte greșeli are: „Mihai vino aici, și adu-mi cartea!”', 'Câte greșeli de punctuație are propoziția: Mihai vino aici, cu virgulă, și adu-mi cartea?', 2, [1, 3], 'Lipsește virgula după Mihai, iar virgula dinainte de și este în plus.'),
    e('Ce spui întâi când corectezi textul unui coleg?', null, 'ce i-a ieșit bine', ['toate greșelile', 'nimic'], 'Corectăm cu blândețe: lauda, greșeala, regula.'),
  ];
}
