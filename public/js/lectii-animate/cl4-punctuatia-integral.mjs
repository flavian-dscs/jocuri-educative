// Limba și literatura română, clasa a IV-a (varianta Integrală): găsim și corectăm greșelile de punctuație – toată
// lecția, spusă concis. Ce știm deja (punctul, semnul întrebării, semnul exclamării: felul propoziției); virgula
// (la înșiruire, fără virgulă înainte de „și”; la chemare, și de o parte și de alta; după cuvintele care arată o
// simțire; după „da” și „nu” la începutul răspunsului; înainte de „dar”, „ci”, „iar”; niciodată între cine face și ce
// face); două puncte (înaintea unei înșiruiri anunțate și înaintea vorbelor unui personaj); linia de dialog și vorbele
// povestitorului după replică (virgulă sau semnul replicii, apoi literă mică); ghilimelele „…” (titluri, cuvinte
// copiate exact; punctul după ghilimele); corectarea: cele trei feluri de greșeli, semnele corectorului, recitim de trei
// ori, autocorectarea și corectarea textului unui coleg; capcane; aplicăm.
// Programa: CS 4.1. Texte originale: jurnalul Sarei și compunerea lui Tudor, de Bipo.
// Variantele De bază și Completă: cl4-punctuatia(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-punctuatia-integral', baza: 'cl4-punctuatia', titlu: 'Găsim și corectăm greșelile de punctuație', icon: '✏️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-punctuatia'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Virgula', 'Două puncte și dialogul', 'Ghilimelele', 'Cum corectăm', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', CER = '#e0f2fe';
const prop = (k, w, y, alt = {}) => ({ k, w, box: true, m: 22, x: 312, y, ...alt });
const em = (e, y = 90, m = 80, x = 312) => ({ k: 'em', e, x, y, m });
const semn = (k, s, l, x, y = 110) => ({ k, w: s, l, box: true, bg: GALBEN, m: 46, x, y, ...(l.length > 12 ? { cls: 'ingust' } : {}) });
const SFARSIT = [
  semn('s1', '.', 'propoziție enunțiativă', 110), semn('s2', '?', 'propoziție interogativă', 312), semn('s3', '!', 'propoziție exclamativă', 514),
  ...coloanaCuv([['p1', 'Afară ninge.'], ['p2', 'Afară ninge?'], ['p3', 'Ce frumos ninge!']], 220, { m: 19, bg: ALB }, 0).map((o, i) => ({ ...o, x: 110 + i * 202 })),
];
const VIRGULE = coloanaCuv([
  ['v1', 'înșiruire: mere, pere și prune'],
  ['v2', 'chemare: Ioana, vino!'],
  ['v3', 'simțire: Vai, ce frig!'],
  ['v4', 'răspuns: Da, am terminat.'],
  ['v5', 'înainte de dar, ci, iar'],
], 50, { m: 22, bg: ALB }, 62);
const DIALOG = [
  prop('d1', 'Ana a spus:', 70, { bg: ALB, m: 26 }),
  prop('d2', '— Vin și eu la bibliotecă.', 140, { bg: VERDE, m: 26 }),
  prop('d3', '— Vin și eu, a spus Ana.', 240, { bg: VERDE, m: 26 }),
  prop('d4', '— Vii și tu? a întrebat Dan.', 310, { bg: VERDE, m: 26 }),
];
const GHILIMELE = [
  { k: 'g1', w: '„', l: 'jos, la deschidere', box: true, bg: GALBEN, m: 50, x: 180, y: 80, cls: 'ingust' },
  { k: 'g2', w: '”', l: 'sus, la închidere', box: true, bg: GALBEN, m: 50, x: 444, y: 80, cls: 'ingust' },
  prop('e1', 'Am citit „Punguța cu doi bani”.', 210, { bg: ALB }),
  prop('e2', 'Pe afiș scria „Bibliotecă pentru copii”.', 290, { bg: ALB, m: 20 }),
];
const GRESELI = [
  { k: 'f1', e: '➕', l: 'semnul lipsește: îl adăugăm', m: 60, x: 110, y: 110, cls: 'ingust' },
  { k: 'f2', e: '✂️', l: 'semnul e în plus: îl tăiem', m: 60, x: 312, y: 110, cls: 'ingust' },
  { k: 'f3', e: '🔁', l: 'semnul e greșit: îl înlocuim', m: 60, x: 514, y: 110, cls: 'ingust' },
  prop('f4', 'încercuim locul · tăiem · scriem deasupra', 290, { bg: VERDE, m: 20 }),
];
const TREI = coloanaCuv([
  ['r1', '1. Unde se termină propozițiile? Cu ce semn?'],
  ['r2', '2. Unde trebuie virgule? Ce regulă le cere?'],
  ['r3', '3. Este dialogul scris corect?'],
], 100, { m: 20, bg: ALB }, 80);
const tj = { k: 'tt', w: 'Jurnalul Sarei', x: 312, y: 30, m: 22, c: GALBEN };
const JURNAL = ['Duminică am fost cu Ioana la bibliotecă.', 'Am împrumutat Punguța cu doi bani.', 'Vai ce desene frumoase are!', 'N-am citit-o acasă ci în parc.'];
const JURNAL_BUN = ['Duminică am fost cu Ioana la bibliotecă.', 'Am împrumutat „Punguța cu doi bani”.', 'Vai, ce desene frumoase are!', 'N-am citit-o acasă, ci în parc.'];
const jurnal = (r, bg = ALB) => [tj, ...coloanaCuv(r.map((w, i) => [`j${i}`, w]), 95, { m: 21, bg }, 70)];
const tt = { k: 'tt', w: 'La pescuit, de Tudor', x: 312, y: 26, m: 22, c: GALBEN };
const TUDOR = ['Eu, Dan și Mihai am mers la pescuit.', 'Bunicul meu, ne-a arătat cum se pune momeala.', 'Am prins un pește mic dar l-am eliberat.', 'Dan a strigat', '— Tudor, uite o broască!', '— Unde e. A întrebat Mihai.'];
const TUDOR_BUN = ['Eu, Dan și Mihai am mers la pescuit.', 'Bunicul meu ne-a arătat cum se pune momeala.', 'Am prins un pește mic, dar l-am eliberat.', 'Dan a strigat:', '— Tudor, uite o broască!', '— Unde e? a întrebat Mihai.'];
const tudor = (r, bg = ALB) => [tt, ...coloanaCuv(r.map((w, i) => [`t${i}`, w]), 76, { m: 19, bg }, 53)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre semnele de punctuație: unde punem fiecare semn, cum găsim greșelile dintr-un text și cum le reparăm, ca un corector adevărat.', s: { obiecte: [em('✏️', 170, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Corector? Este o meserie adevărată?' },
  { c: 'B', poza: 'arata', t: 'Da! La edituri și la ziare, corectorii recitesc textele înainte să fie tipărite. Tu ești corectorul propriilor texte. Iar semnele de punctuație sunt ca semnele de circulație: arată cititorului unde se oprește, unde respiră și cum citește.', s: { obiecte: [em('🚦', 170, 110)] } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Semnul de la sfârșit arată felul propoziției. Punctul încheie propoziția enunțiativă, care spune ceva. Semnul întrebării încheie propoziția interogativă, adică o întrebare. Semnul exclamării încheie propoziția exclamativă, spusă cu putere: bucurie, mirare, o poruncă.', s: { obiecte: SFARSIT } },
  { c: 'B', q: { text: 'Ce semn punem la sfârșit? „Cine a desenat acest cal”', rostit: 'Ce semn punem la sfârșitul propoziției: cine a desenat acest cal?', var: ['semnul întrebării', 'punctul', 'semnul exclamării'], corect: 'semnul întrebării', bine: 'Corect! Propoziția cere un răspuns, deci este o întrebare.', rau: 'Cine a desenat? așteaptă un răspuns. Întrebarea se încheie cu semnul întrebării.' }, s: { obiecte: [em('🐴', 130, 90), prop('e1', 'Cine a desenat acest cal_', 280, { m: 28 })] } },
  { c: 'B', q: { text: 'Ce semn punem la sfârșit? „Ce frumos ai desenat”', rostit: 'Ce semn punem la sfârșitul propoziției: ce frumos ai desenat?', var: ['semnul exclamării', 'semnul întrebării', 'virgula'], corect: 'semnul exclamării', bine: 'Bravo! Nu întrebăm nimic, ci ne minunăm. Mirarea se încheie cu semnul exclamării.', rau: 'Ce frumos nu cere un răspuns, arată mirare și bucurie. Punem semnul exclamării.' }, s: { obiecte: [em('🎨', 130, 90), prop('e1', 'Ce frumos ai desenat_', 280, { m: 28 })] } },

  // Virgula
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum virgula, semnul cu cele mai multe reguli. Ea marchează o mică pauză. Pe tablă ai cele cinci locuri în care o punem. Le luăm pe rând.', s: { obiecte: VIRGULE } },
  { c: 'B', poza: 'arata', t: 'Primul loc: înșiruirea. Când numim mai multe lucruri la rând, le despărțim prin virgulă: Am cules mere, pere și prune. Atenție: înainte de și nu punem virgulă.', s: { obiecte: [em('🍎🍐🍑', 110, 70), prop('e1', 'Am cules mere, pere și prune.', 250, { bg: VERDE, m: 28 })] } },
  { c: 'B', poza: 'arata', t: 'Al doilea: chemarea. Numele celui pe care îl chemăm se desparte prin virgulă: Ioana, vino aici! Dacă numele stă la mijloc, punem virgulă și înainte, și după: Vino, Ioana, aici!', s: { obiecte: [em('📣', 100, 70), prop('e1', 'Ioana, vino aici!', 220, { bg: VERDE, m: 28 }), prop('e2', 'Vino, Ioana, aici!', 300, { bg: VERDE, m: 28 })] } },
  { c: 'B', q: { text: 'Unde punem virgulele? „Mergi și tu Radu la cerc?”', rostit: 'Unde punem virgulele în propoziția: mergi și tu Radu la cerc?', var: ['înainte și după Radu', 'doar după Radu', 'după mergi'], corect: 'înainte și după Radu', bine: 'Excelent! Radu este chemat, iar numele stă la mijloc. Virgulă înainte și virgulă după.', rau: 'Îl chemăm pe Radu, iar numele lui stă la mijlocul propoziției. Îl despărțim de o parte și de alta: Mergi și tu, Radu, la cerc?' }, s: { obiecte: [em('📣', 120, 80), prop('e1', 'Mergi și tu Radu la cerc?', 280, { m: 28 })] } },
  { c: 'C', poza: 'gandeste', t: 'Contează chiar așa de mult o virgulă?' },
  { c: 'B', poza: 'arata', t: 'Uneori schimbă tot înțelesul. Mănâncă, Ana! înseamnă că o chemăm pe Ana să mănânce. Mănâncă Ana, fără virgulă, spune doar ce face Ana. O singură virgulă, două întâmplări diferite.', s: { obiecte: [em('🍲', 100, 70), prop('e1', 'Mănâncă, Ana!  → o chemăm pe Ana', 220, { bg: VERDE }), prop('e2', 'Mănâncă Ana.  → spunem ce face Ana', 300, { bg: ALB })] } },
  { c: 'B', poza: 'arata', t: 'Al treilea: cuvintele care arată o simțire, ca vai, ura, au sau of. Vai, ce frig e afară! Ura, am câștigat! Al patrulea: da și nu la începutul răspunsului. Da, am terminat tema. Nu, mulțumesc.', s: { obiecte: [prop('e1', 'Vai, ce frig e afară!', 70, { bg: VERDE, m: 26 }), prop('e2', 'Ura, am câștigat!', 140, { bg: VERDE, m: 26 }), prop('e3', 'Da, am terminat tema.', 230, { bg: VERDE, m: 26 }), prop('e4', 'Nu, mulțumesc.', 300, { bg: VERDE, m: 26 })] } },
  { c: 'B', poza: 'arata', t: 'Al cincilea: înainte de dar, ci și iar. Dar aduce o piedică: Am alergat, dar am pierdut autobuzul. Ci îndreaptă ceva, după un nu: Nu e marți, ci miercuri. Iar pune față în față două lucruri: Eu citesc, iar tu desenezi.', s: { obiecte: [prop('e1', 'Am alergat, dar am pierdut autobuzul.', 100, { bg: VERDE }), prop('e2', 'Nu e marți, ci miercuri.', 190, { bg: VERDE, m: 26 }), prop('e3', 'Eu citesc, iar tu desenezi.', 280, { bg: VERDE, m: 26 })] } },
  { c: 'B', q: { text: 'Unde lipsește virgula? „Au mă doare genunchiul!”', rostit: 'Unde lipsește virgula în propoziția: au mă doare genunchiul?', var: ['după au', 'după doare', 'nu lipsește'], corect: 'după au', bine: 'Corect! Au arată o simțire, durerea. Îl despărțim prin virgulă: Au, mă doare genunchiul!', rau: 'Au arată o simțire. Cuvintele de simțire se despart prin virgulă: Au, mă doare genunchiul!' }, s: { obiecte: [em('🩹', 120, 80), prop('e1', 'Au mă doare genunchiul!', 280, { m: 28 })] } },
  { c: 'B', q: { text: 'Care propoziție e scrisă corect?', var: ['Nu am mers la film, ci la teatru.', 'Nu am mers la film ci, la teatru.', 'Nu am mers, la film ci la teatru.'], corect: 'Nu am mers la film, ci la teatru.', bine: 'Bravo! Virgula stă chiar înainte de ci.', rau: 'Virgula stă înainte de ci, nu după el: Nu am mers la film, ci la teatru.' } },

  // Două puncte și dialogul
  { cap: 3, c: 'B', poza: 'arata', t: 'Două puncte anunță ceva ce urmează. Le punem înaintea unei înșiruiri anunțate: În ghiozdan am: caiete, cărți și penar. Și le punem înaintea vorbelor unui personaj.', s: { obiecte: [em('🎒', 110, 80), prop('e1', 'În ghiozdan am: caiete, cărți și penar.', 250, { bg: VERDE })] } },
  { c: 'B', q: { text: 'Ce semn lipsește? „În cutie am găsit_ nasturi, ațe și ace.”', rostit: 'Ce semn lipsește după cuvântul găsit, în propoziția: în cutie am găsit nasturi, ațe și ace?', var: ['două puncte', 'virgula', 'punctul'], corect: 'două puncte', bine: 'Corect! Am găsit anunță o înșiruire, deci punem două puncte.', rau: 'Urmează o înșiruire anunțată: nasturi, ațe și ace. Înaintea ei punem două puncte.' }, s: { obiecte: [em('🧵', 110, 80), prop('e1', 'În cutie am găsit_ nasturi, ațe și ace.', 250, { m: 22 })] } },
  { c: 'B', poza: 'arata', t: 'Dialogul are reguli. Când povestitorul vorbește înaintea replicii, punem două puncte și trecem pe rând nou. Replica începe cu linia de dialog. Când povestitorul vorbește după replică, punem virgulă, iar el începe cu literă mică.', s: { obiecte: DIALOG } },
  { c: 'B', poza: 'arata', t: 'Dacă replica întreabă sau strigă, păstrăm semnul ei, semnul întrebării sau al exclamării, fără virgulă. Și tot cu literă mică merge povestitorul: Vii și tu? a întrebat Dan.', s: { obiecte: cu(DIALOG, 'd4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce semn punem? „— Ce frumos desenezi_ a spus Irina.”', rostit: 'Ce semn punem după cuvântul desenezi, în replica: ce frumos desenezi, a spus Irina?', var: ['semnul exclamării', 'punctul', 'două puncte'], corect: 'semnul exclamării', bine: 'Bravo! Irina se minunează, deci păstrăm semnul exclamării, apoi povestitorul, cu literă mică.', rau: 'Replica arată mirare: Ce frumos desenezi! Păstrăm semnul exclamării, apoi vin vorbele povestitorului.' }, s: { obiecte: [prop('e1', '— Ce frumos desenezi_ a spus Irina.', 200, { m: 26 })] } },
  { c: 'B', q: { text: 'Ce semn lipsește? „Bunica a întrebat_”', rostit: 'Ce semn lipsește după: bunica a întrebat, dacă pe rândul următor vine replica ei?', var: ['două puncte', 'punctul', 'virgula'], corect: 'două puncte', bine: 'Corect! Povestitorul anunță replica, deci punem două puncte, apoi pe rând nou linia de dialog.', rau: 'Povestitorul vorbește înaintea replicii și o anunță. Punem două puncte, apoi replica pe rând nou.' }, s: { obiecte: [prop('e1', 'Bunica a întrebat_', 160, { m: 28 }), prop('e2', '— Cine vrea plăcintă?', 250, { bg: VERDE, m: 28 })] } },

  // Ghilimelele
  { cap: 4, c: 'B', poza: 'arata', t: 'Ghilimelele încadrează titlul unei cărți, al unei poezii sau al unui film și cuvintele copiate exact, de pe un afiș sau dintr-o carte. Cele de deschidere stau jos, iar cele de închidere stau sus. Punctul propoziției vine după ghilimelele de închidere.', s: { obiecte: GHILIMELE } },
  { c: 'B', q: { text: 'Care propoziție e scrisă corect?', var: ['Am învățat poezia „Iarna”.', 'Am învățat poezia Iarna.', 'Am învățat poezia „Iarna.”'], corect: 'Am învățat poezia „Iarna”.', bine: 'Bravo! Titlul stă între ghilimele, iar punctul propoziției vine după ele.', rau: 'Titlul poeziei stă între ghilimele, iar punctul propoziției vine după ghilimelele de închidere.' }, s: { obiecte: GHILIMELE } },
  { c: 'C', poza: 'gandeste', t: 'Pe tastatură, ghilimelele stau amândouă sus. Le pot scrie așa și în caiet?' },
  { c: 'B', poza: 'arata', t: 'Așa se scriu în limba engleză. În limba română, ghilimelele de deschidere coboară jos, lângă rând, iar cele de închidere stau sus. În caiet le scriem mereu așa.', s: { obiecte: cu(GHILIMELE, ['g1', 'g2'], { lumina: true }) } },

  // Cum corectăm
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum, corectarea. O greșeală de punctuație poate fi de trei feluri. Semnul lipsește, și îl adăugăm. Semnul e în plus, și îl tăiem. Sau în locul semnului bun stă altul, și îl înlocuim. Încercuim locul, tăiem cu o linie și scriem deasupra semnul bun.', s: { obiecte: GRESELI } },
  { c: 'B', poza: 'arata', t: 'Ca să nu scăpăm nimic, recitim de trei ori, cu altă întrebare de fiecare dată. Întâi: unde se termină propozițiile și cu ce semn? Apoi: unde trebuie virgule? La sfârșit: este dialogul scris corect?', s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Ce ne întrebăm la a doua recitire?', var: ['Unde trebuie virgule?', 'Câte rânduri am scris?', 'E scrisul frumos?'], corect: 'Unde trebuie virgule?', bine: 'Bravo! Întâi semnele de la sfârșit, apoi virgulele, apoi dialogul.', rau: 'La prima recitire căutăm semnele de la sfârșit, la a doua virgulele, iar la a treia dialogul.' }, s: { obiecte: cu(TREI, 'r2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când îți corectezi singur textul, faci autocorectare. Când corectezi textul unui coleg, îi spui întâi ce i-a ieșit bine, apoi îi arăți greșeala și regula. El își repară singur textul.' },
  { c: 'B', q: { text: 'În „Pisica, doarme pe sobă.” virgula este…', rostit: 'În propoziția: pisica, virgulă, doarme pe sobă, virgula este…', var: ['în plus', 'lipsă', 'la locul ei'], corect: 'în plus', bine: 'Corect! Nicio regulă nu cere virgulă acolo. O tăiem.', rau: 'Nicio regulă nu cere virgulă între pisica și doarme. Virgula e în plus, deci o tăiem.' }, s: { obiecte: cu(GRESELI, 'f2', { lumina: true }) } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Lucrăm împreună. Sara și-a scris jurnalul, dar în grabă. Citește-l rând cu rând și spune-mi ce ai corecta.', s: { obiecte: jurnal(JURNAL) } },
  { c: 'C', poza: 'gandeste', t: 'La al doilea rând lipsesc ghilimelele la titlu. La al treilea, virgula după vai. La al patrulea, virgula înainte de ci. Și pun o virgulă după Ioana, la primul rând.', s: { obiecte: cu(jurnal(JURNAL), ['j1', 'j2', 'j3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Aproape perfect! Primul rând era însă corect. Acolo nu o chemăm pe Ioana, ci spunem doar cu cine a mers Sara. Un corector bun nu adaugă semne unde nu le cere nicio regulă.', s: { obiecte: cu(jurnal(JURNAL), 'j0', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde punem punctul? Am împrumutat „Punguța cu doi bani”', rostit: 'Unde punem punctul la sfârșitul propoziției: am împrumutat Punguța cu doi bani?', var: ['după ghilimele', 'înainte de ghilimele'], corect: 'după ghilimele', bine: 'Bravo! Punctul încheie propoziția întreagă, deci vine după ghilimelele de închidere.', rau: 'Titlul nu are punct. Punctul încheie propoziția, deci stă după ghilimelele de închidere.' }, s: { obiecte: cu(jurnal(JURNAL), 'j1', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Iată jurnalul corectat. Am adăugat ghilimelele și două virgule, iar primul rând a rămas neatins.', s: { obiecte: jurnal(JURNAL_BUN, VERDE) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: virgula dintre cine face și ce face. Dacă scriem: Fratele meu cel mic, virgulă, doarme, greșim. Oricât de lung ar fi grupul care spune cine face, nu-l despărțim prin virgulă de ce face.', s: { obiecte: [prop('e1', 'Fratele meu cel mic, doarme.', 150, { bg: ROSU, m: 28, tai: true }), prop('e2', 'Fratele meu cel mic doarme.', 260, { bg: VERDE, m: 28 })] } },
  { c: 'B', q: { text: 'Care propoziție este scrisă corect?', var: ['Colegii mei din clasă cântă.', 'Colegii mei din clasă, cântă.', 'Colegii, mei din clasă cântă.'], corect: 'Colegii mei din clasă cântă.', bine: 'Corect! Între cine face și ce face nu punem virgulă.', rau: 'Colegii mei din clasă spune cine face, iar cântă spune ce face. Între ele nu punem virgulă.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: virgula înainte de și, la înșiruire. În mere, pere, virgulă, și prune, virgula dinainte de și este în plus. A treia: virgula pusă la fiecare respirație. Pentru fiecare virgulă ne întrebăm: ce regulă o cere?', s: { obiecte: [prop('e1', 'Am cumpărat mere, pere, și prune.', 150, { bg: ROSU, m: 24, tai: true }), prop('e2', 'Am cumpărat mere, pere și prune.', 260, { bg: VERDE, m: 24 })] } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană: după replică, unii pun punct și încep cu literă mare. Dacă scriem: Vin și eu, punct, A spus Ana, cu literă mare, greșim. Vorbele povestitorului continuă propoziția: virgulă și literă mică.', s: { obiecte: [prop('e1', '— Vin și eu. A spus Ana.', 150, { bg: ROSU, m: 28, tai: true }), prop('e2', '— Vin și eu, a spus Ana.', 260, { bg: VERDE, m: 28 })] } },
  { c: 'B', q: { text: 'Ce trebuia scris după replică? „— Mi-e sete. A spus Radu.”', rostit: 'Ce trebuia scris după replica: mi-e sete, punct, A spus Radu, cu literă mare?', var: ['virgulă și literă mică', 'punct și literă mare', 'două puncte'], corect: 'virgulă și literă mică', bine: 'Bravo! Corect este: Mi-e sete, a spus Radu.', rau: 'Vorbele povestitorului continuă propoziția: virgulă și literă mică. Mi-e sete, a spus Radu.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum corectezi textul unui coleg. Tudor ți-a dat compunerea lui. În ea sunt patru greșeli de punctuație. Recitește-o de trei ori, ca un corector adevărat.', s: { obiecte: tudor(TUDOR) } },
  { c: 'B', q: { text: 'Ce greșeală are rândul despre bunic?', var: ['o virgulă în plus', 'lipsește o virgulă', 'nicio greșeală'], corect: 'o virgulă în plus', bine: 'Corect! Bunicul meu spune cine face, iar ne-a arătat spune ce face. Între ele nu punem virgulă.', rau: 'Virgula desparte cine face de ce face. Nicio regulă nu o cere, deci este în plus.' }, s: { obiecte: cu(tudor(TUDOR), 't1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce lipsește în rândul cu peștele?', var: ['virgula înainte de dar', 'virgula după prins', 'semnul întrebării'], corect: 'virgula înainte de dar', bine: 'Bravo! Dar aduce o piedică, iar înaintea lui punem virgulă.', rau: 'Înainte de dar punem mereu virgulă: Am prins un pește mic, dar l-am eliberat.' }, s: { obiecte: cu(tudor(TUDOR), 't2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Și dialogul! După Dan a strigat lipsesc două puncte. Iar la ultima replică, Mihai întreabă, deci semnul întrebării. Apoi a întrebat, cu literă mică.', s: { obiecte: cu(tudor(TUDOR), ['t3', 't5'], { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Exact, toate patru! Primul rând era corect: eu, Dan și Mihai este o înșiruire, fără virgulă înainte de și. Iar Tudor, uite o broască are virgula de chemare. Uite compunerea corectată.', s: { obiecte: tudor(TUDOR_BUN, VERDE) } },
  { c: 'B', q: { text: 'Ce îi spui întâi lui Tudor, când îi dai textul?', var: ['ce i-a ieșit bine', 'câte greșeli are', 'că trebuie rescris tot'], corect: 'ce i-a ieșit bine', bine: 'Bravo! Apoi îi arăți fiecare greșeală și regula. Nu râdem de greșeli: toți le facem.', rau: 'Începem cu ce i-a ieșit bine, de exemplu dialogul viu. Apoi arătăm greșelile, cu blândețe, și regula.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Punct, semnul întrebării, semnul exclamării: la sfârșit.', 'Virgula: înșiruire, chemare, simțire, da și nu.', 'Virgulă înainte de dar, ci, iar; nu înainte de și.', 'Fără virgulă între cine face și ce face.', 'Două puncte anunță o înșiruire sau o replică.', 'După replică: virgulă și literă mică.', 'Ghilimele la titluri; punctul după ghilimele.', 'Greșeala: semn lipsă, în plus sau greșit.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Corector: cel care găsește și repară greșelile.', 'Autocorectarea: îmi corectez singur textul.', 'Linia de dialog: arată începutul unei replici.', 'Ghilimelele: încadrează titluri și cuvinte copiate.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Propoziția se încheie cu punct (spune ceva), cu semnul întrebării (întreabă) sau cu semnul exclamării (bucurie, mirare, poruncă).',
    'Virgula se pune: la înșiruire (fără virgulă înainte de „și”), la chemare („Ioana, vino!”), după cuvintele de simțire („Vai, ce frig!”), după „da” și „nu” la începutul răspunsului.',
    'Virgula se pune înainte de „dar”, „ci”, „iar”. Nu punem virgulă între cine face și ce face.',
    'Două puncte anunță o înșiruire („Am: caiete, cărți și penar.”) sau vorbele unui personaj.',
    'Replica începe cu linia de dialog. După replică: virgulă (sau semnul replicii) și vorbele povestitorului cu literă mică.',
    'Ghilimelele „…” încadrează titluri și cuvinte copiate exact. Punctul vine după ghilimelele de închidere.',
    'O greșeală de punctuație: semnul lipsește, este în plus sau este greșit. Recitim de trei ori, cu altă întrebare de fiecare dată.',
  ],
  cuvinte: [
    { cuvant: 'punctuație', sens: 'semnele care arată pauzele și felul propozițiilor' },
    { cuvant: 'corector', sens: 'persoana care găsește și repară greșelile dintr-un text' },
    { cuvant: 'linia de dialog', sens: 'liniuța care arată începutul unei replici' },
    { cuvant: 'ghilimele', sens: 'semnele „…” care încadrează titluri și cuvinte copiate' },
    { cuvant: 'înșiruire', sens: 'mai multe cuvinte de același fel, numite la rând' },
  ],
  intrebari: [
    { q: 'Pune virgulele: „Andrei adu-mi caietul roșu creionul și rigla.”', r: '„Andrei, adu-mi caietul roșu, creionul și rigla.”' },
    { q: 'Corectează: „— Unde mergi. A întrebat mama.”', r: '„— Unde mergi? a întrebat mama.”' },
    { q: 'Ce greșeală are „Prietenul meu cel bun, locuiește la Cluj.”?', r: 'O virgulă în plus între cine face și ce face.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pentru fiecare semn ne întrebăm: ce regulă îl cere?') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce semn încheie o întrebare?', null, 'semnul întrebării', ['punctul', 'virgula'], 'Întrebarea așteaptă un răspuns.'),
    e('Ce semn punem? „Ura, am câștigat_”', 'Ce semn punem la sfârșitul propoziției: ura, am câștigat?', 'semnul exclamării', ['punctul', 'semnul întrebării'], 'Bucuria se încheie cu semnul exclamării.'),
    e('Unde punem virgula? „Bogdan vino la masă!”', 'Unde punem virgula în propoziția: Bogdan vino la masă?', 'după Bogdan', ['după vino', 'după masă'], 'Numele celui chemat se desparte prin virgulă.'),
    e('Cu ce semn începe o replică în dialog?', null, 'linia de dialog', ['ghilimelele', 'două puncte'], 'Fiecare replică începe pe rând nou, cu linia de dialog.'),
    // mediu
    e('Care înșiruire e scrisă corect?', null, 'lalele, narcise și zambile', ['lalele, narcise, și zambile', 'lalele narcise, și zambile'], 'Înainte de și nu punem virgulă.'),
    e('Unde punem virgula? „Nu e lup ci câine.”', 'Unde punem virgula în propoziția: nu e lup ci câine?', 'înainte de ci', ['după ci', 'după nu'], 'Înainte de ci punem virgulă.'),
    e('Care răspuns e scris corect?', null, 'Da, vin și eu.', ['Da vin, și eu.', 'Da vin și eu.'], 'Da la începutul răspunsului se desparte prin virgulă.'),
    e('Ce semn punem? „Mama a spus_” (urmează replica)', 'Ce semn punem după: mama a spus, dacă urmează replica ei?', 'două puncte', ['virgula', 'punctul'], 'Povestitorul anunță replica cu două puncte.'),
    e('Care titlu e scris corect într-o propoziție?', null, 'Am citit „Capra cu trei iezi”.', ['Am citit "Capra cu trei iezi."', 'Am citit Capra cu trei iezi.'], 'Ghilimelele de deschidere stau jos, iar punctul vine după ele.'),
    // de gândire
    e('Care propoziție e scrisă corect?', null, 'Copiii din satul vecin cântă.', ['Copiii din satul vecin, cântă.', 'Copiii, din satul vecin cântă.'], 'Fără virgulă între cine face și ce face.'),
    e('Care replică e scrisă corect?', null, '— Vin imediat, a spus Ana.', ['— Vin imediat. A spus Ana.', '— Vin imediat, A spus Ana.'], 'După replică: virgulă și literă mică.'),
    e('În „Eu, citesc o carte.” virgula este…', 'În propoziția: eu, virgulă, citesc o carte, virgula este…', 'în plus', ['lipsă', 'corectă'], 'Nicio regulă nu cere virgulă între eu și citesc.'),
    e('Câte virgule lipsesc? „Vai Maria ai uitat penarul!”', 'Citește propoziția de pe ecran. Câte virgule lipsesc?', 2, [1, 3], 'Una după cuvântul de simțire, una după numele celei chemate.'),
    e('Colegul a uitat virgulele într-o compunere. Ce faci întâi?', null, 'îi spun ce e bine', ['râd de el', 'îi rescriu textul'], 'Întâi ce e bine, apoi greșeala și regula.'),
  ];
}
