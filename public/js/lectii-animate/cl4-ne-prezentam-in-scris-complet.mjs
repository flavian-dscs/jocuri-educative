// Limba și literatura română, clasa a IV-a (varianta Completă): ne prezentăm în scris cuiva necunoscut, pe larg –
// termenii (corespondența, corespondentul, expeditorul, destinatarul); scrisoarea de prezentare pe părți: localitatea
// și data (doar orașul, niciodată strada), formula de adresare, introducerea (salutul și cine sunt), cuprinsul (ce mă
// face să fiu eu, cu un exemplu concret), încheierea (întrebări, urare), formula de încheiere și semnătura;
// post-scriptumul (P.S.); tonul: către un copil (prietenos, tu) și către un adult necunoscut (Bună ziua, dumneavoastră,
// Cu respect); capcane: fișa cu date în locul scrisorii, scrisoarea doar despre mine, datele personale (adresa,
// telefonul, școala exactă, parolele, când suntem singuri acasă), cererea de fotografii, de secrete sau de întâlnire și
// necunoscutul de pe internet (spunem unui adult); aplicăm: răspundem la scrisoarea corespondentei și recitim cu lista.
// Varianta De bază: cl4-ne-prezentam-in-scris. Scrisori originale; toate numele sunt inventate. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-ne-prezentam-in-scris-complet', baza: 'cl4-ne-prezentam-in-scris', titlu: 'Ne prezentăm în scris cuiva necunoscut', icon: '✉️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-ne-prezentam-in-scris'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecdd3', ALB = '#bfdbfe', HARTIE = '#fef9c3';
const foaie = (randuri, aprinse = [], y0 = 26, dy = 40, m = 16) =>
  randuri.map(([k, w, x]) => ({ k, w, box: true, m, bg: [].concat(aprinse).includes(k) ? GALBEN : HARTIE, lumina: [].concat(aprinse).includes(k), x })).map((o, i) => ({ ...o, y: y0 + i * dy }));
const TERMENI = coloanaCuv([
  ['t1', 'corespondența: schimbul de scrisori'],
  ['t2', 'corespondentul: cel cu care îți scrii'],
  ['t3', 'expeditorul: cel care trimite scrisoarea'],
  ['t4', 'destinatarul: cel care o primește'],
], 70, { m: 22, bg: '#e0f2fe' }, 85);
const PLAN = coloanaCuv([
  ['p1', 'localitatea și data'],
  ['p2', 'formula de adresare'],
  ['p3', 'introducerea: salutul și cine sunt'],
  ['p4', 'cuprinsul: ce mă face să fiu eu'],
  ['p5', 'încheierea: întrebări și o urare'],
  ['p6', 'formula de încheiere și semnătura'],
], 40, { m: 21, bg: '#e0f2fe' }, 64);
const PETRU = [
  ['r0', 'Constanța, 12 ianuarie 2027', 470],
  ['r1', 'Dragă Irina,', 120],
  ['r2', 'Bună! Mă numesc Petru, am 10 ani și sunt în clasa a IV-a.', 320],
  ['r3', 'Locuiesc lângă mare, așa că vara înot aproape zilnic.', 312],
  ['r4', 'Iubesc astronomia: am un telescop mic și știu multe stele.', 312],
  ['r5', 'Am o soră mai mică, care vrea să facă tot ce fac eu.', 300],
  ['r6', 'Tu ce îți place să faci? Cum e iarna la voi, la munte?', 312],
  ['r7', 'Aștept cu nerăbdare răspunsul tău!', 230],
  ['r8', 'Cu prietenie,', 500],
];
const PETRU_SEMN = [...PETRU, ['r9', 'Petru', 520]];
const PS = [...PETRU_SEMN.filter((r) => r[0] !== 'r5'), ['r10', 'P.S. Vara asta am văzut o stea căzătoare!', 300]];
const GENERAL = [
  { k: 'g1', w: 'Îmi place știința.', box: true, bg: ROSU, m: 24, x: 312, y: 110 },
  { k: 'gs', e: '⬇️', x: 312, y: 185, m: 40 },
  { k: 'g2', w: 'Am un telescop mic și știu multe stele.', box: true, bg: VERDE, m: 22, x: 312, y: 260 },
];
const TON = [
  { k: 'o1', w: 'unui copil', l: 'Dragă Irina, … tu … Cu prietenie,', box: true, bg: GALBEN, m: 26, x: 312, y: 100 },
  { k: 'o2', w: 'unui adult necunoscut', l: 'Stimată doamnă, … dumneavoastră … Cu respect,', box: true, bg: ALB, m: 26, x: 312, y: 260 },
];
const BIBLIO = [
  { k: 'bt', w: 'Unei bibliotecare din alt oraș', m: 22, x: 312, y: 40, c: GALBEN },
  ...coloanaCuv([
    ['b1', 'Stimată doamnă bibliotecară,'],
    ['b2', 'Mă numesc Petru și sunt elev în clasa a IV-a.'],
    ['b3', 'Vă scriu cu ajutorul învățătoarei mele,'],
    ['b4', 'pentru proiectul clasei despre cărțile copiilor.'],
    ['b5', 'Cu respect, Petru'],
  ], 100, { m: 19, bg: HARTIE }, 58),
];
const FISA = [
  { k: 'fe', e: '📋', x: 312, y: 70, m: 70 },
  ...coloanaCuv([['f1', 'Nume: Dan. Vârsta: 10.'], ['f2', 'Hobby: fotbal. Culoare: verde.'], ['f3', 'Animal: pisică. Gata.']], 160, { m: 22, bg: ROSU }, 64),
];
const DATE = [
  { k: 'h1', w: '✅ dăm', box: true, bg: VERDE, m: 22, x: 160, y: 40 },
  { k: 'h2', w: '❌ păstrăm', box: true, bg: ROSU, m: 22, x: 464, y: 40 },
  ...coloanaCuv([['v1', 'prenumele'], ['v2', 'vârsta și clasa'], ['v3', 'orașul'], ['v4', 'pasiunile'], ['v5', 'întrebări']], 110, { m: 20, bg: VERDE }, 62, 160),
  ...coloanaCuv([['x1', 'adresa'], ['x2', 'telefonul'], ['x3', 'școala exactă'], ['x4', 'parolele'], ['x5', 'când nu e nimeni acasă']], 110, { m: 20, bg: ROSU }, 62, 464),
];
const ALARMA = [
  { k: 'al', e: '🚦', x: 312, y: 60, m: 60 },
  ...coloanaCuv([
    ['al1', 'îmi cere date personale sau fotografii'],
    ['al2', 'vrea să ne întâlnim'],
    ['al3', 'îmi cere să țin un secret față de părinți'],
    ['al4', 'un necunoscut de pe internet vrea să-mi scrie'],
  ], 140, { m: 20, bg: ROSU }, 56),
  { k: 'ala', w: '➜ arăt imediat unui adult de încredere', box: true, bg: VERDE, m: 20, x: 312, y: 370 },
];
const IRINA = [
  { k: 'it', w: 'Scrisoarea Irinei', m: 22, x: 312, y: 30, c: GALBEN },
  ...coloanaCuv([
    ['i1', 'Dragă Petru,'],
    ['i2', 'Ce bine că îți plac stelele! Eu cânt la vioară.'],
    ['i3', 'La noi, iarna e zăpadă mare și mergem cu sania.'],
    ['i4', 'Ce carte citești acum? Ai un animal de companie?'],
    ['i5', 'Și îmi dai numărul tău de telefon, ca să vorbim mai repede?'],
    ['i6', 'Cu drag, Irina'],
  ], 80, { m: 17, bg: HARTIE }, 54),
];
const RASPUNS = [
  { k: 'rt', w: 'Răspunsul lui Petru', m: 22, x: 312, y: 30, c: GALBEN },
  ...coloanaCuv([
    ['q1', 'Dragă Irina,'],
    ['q2', 'Ce frumos e cu sania! Eu citesc o carte despre planete.'],
    ['q3', 'Nu am animal, dar îmi doresc un cățel.'],
    ['q4', 'Mama spune să ne scriem mai departe prin învățătoare.'],
    ['q5', 'Ce piese cânți la vioară? Te-ai urcat vreodată pe munte?'],
    ['q6', 'Cu prietenie, Petru'],
  ], 80, { m: 16, bg: HARTIE }, 54),
];
const LISTA = coloanaCuv([
  ['l1', '✔ localitatea, data, Dragă …,'],
  ['l2', '✔ părțile, fiecare cu alineat'],
  ['l3', '✔ am răspuns la întrebări și am pus altele'],
  ['l4', '✔ tonul potrivit, diacritice, semne'],
  ['l5', '✔ fără date personale; am arătat-o unui adult'],
], 60, { m: 20, bg: '#e0f2fe' }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg cum ne prezentăm în scris cuiva necunoscut. Ne imaginăm că două învățătoare au pus la cale o corespondență între clasele lor, din orașe diferite.', s: { obiecte: [{ k: 'm1', e: '🏫', x: 130, y: 140, m: 90 }, { k: 'pl', e: '✉️', x: 312, y: 140, m: 80 }, { k: 'm2', e: '🏫', x: 494, y: 140, m: 90 }, { k: 'mt', w: 'O corespondență între două clase', box: true, bg: ALB, m: 26, x: 312, y: 290 }] } },
  { c: 'C', poza: 'gandeste', t: 'Corespondență? Adică ne scriem scrisori unii altora?' },
  { c: 'B', poza: 'arata', t: 'Da! Corespondența este schimbul de scrisori. Cel cu care îți scrii este corespondentul tău. Cine trimite scrisoarea este expeditorul, iar cine o primește este destinatarul.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Tu îi trimiți o scrisoare Irinei. Cine este destinatarul?', rostit: null, var: ['Irina', 'eu', 'poștașul'], corect: 'Irina', bine: 'Corect! Destinatarul este cel care primește scrisoarea. Tu, care o trimiți, ești expeditorul.', rau: 'Destinatarul primește scrisoarea, deci este Irina. Tu, care o trimiți, ești expeditorul.' }, s: { obiecte: cu(TERMENI, 't4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O prezentare scrisă e mai grea decât una spusă. Corespondentul nu-ți vede zâmbetul și nu te poate întreba pe loc ce ai vrut să spui. Tot ce contează trebuie să fie clar pe hârtie.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Scrisoarea de prezentare are un plan. Sus: localitatea, data și formula de adresare. Apoi trei părți, fiecare cu alineat: introducerea, cuprinsul și încheierea. La sfârșit: formula de încheiere și semnătura.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Uite cum a scris Petru, de la mare, corespondentei lui de la munte. Sus, în dreapta: Constanța și data. Scriem doar orașul, niciodată strada sau numărul casei.', s: { obiecte: foaie(PETRU_SEMN, 'r0') } },
  { c: 'B', poza: 'arata', t: 'Introducerea începe cu un salut și spune cine este: prenumele, vârsta și clasa. Scurt și clar, ca o mână întinsă.', s: { obiecte: foaie(PETRU_SEMN, ['r1', 'r2']) } },
  { c: 'B', poza: 'arata', t: 'Cuprinsul spune ce îl face pe Petru să fie el: marea, astronomia, sora lui. Observă că nu scrie doar îmi place știința. Dă un exemplu: are un telescop și știe multe stele.', s: { obiecte: foaie(PETRU_SEMN, ['r3', 'r4', 'r5']) } },
  { c: 'B', poza: 'arata', t: 'Exemplul concret face scrisoarea vie. O propoziție generală o poate scrie oricine. Una cu un exemplu te arată pe tine și îl face pe celălalt curios.', s: { obiecte: GENERAL } },
  { c: 'B', q: { text: 'Care propoziție o face pe Irina mai curioasă?', rostit: null, var: ['Am construit o căsuță pentru păsări.', 'Îmi plac multe lucruri.', 'Sunt un copil obișnuit.'], corect: 'Am construit o căsuță pentru păsări.', bine: 'Bravo! Un exemplu concret spune ceva adevărat despre tine. Irina poate chiar să te întrebe cum ai construit-o.', rau: 'Propozițiile generale le poate scrie oricine. Exemplul concret, căsuța pentru păsări, te arată pe tine.' } },
  { c: 'B', poza: 'arata', t: 'Încheierea pune întrebări și face o urare. Apoi vine formula de încheiere, Cu prietenie, cu virgulă, iar sub ea semnătura: doar prenumele.', s: { obiecte: foaie(PETRU_SEMN, ['r6', 'r7', 'r8', 'r9']) } },
  { c: 'B', poza: 'bucuros', t: 'Și o surpriză: dacă ți-ai amintit ceva după ce ai semnat, adaugi un post-scriptum. Se scrie prescurtat, P.S., sub semnătură. E ca o ultimă șoaptă la sfârșitul scrisorii.', s: { obiecte: foaie(PS, 'r10') } },
  { c: 'B', q: { text: 'Unde se scrie post-scriptumul?', rostit: null, var: ['sub semnătură', 'înainte de dată', 'în formula de adresare'], corect: 'sub semnătură', bine: 'Corect! Post-scriptumul vine la final, după semnătură. Acolo adăugăm gândul de care ne-am amintit târziu.', rau: 'Post-scriptumul este adăugat la final, sub semnătură. Se scrie prescurtat, P.S.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Contează și tonul, adică felul în care ne adresăm. Unui copil îi scriem prietenos, cu tu: Dragă Irina, Cu prietenie. Unui adult necunoscut îi scriem politicos, cu dumneavoastră: Stimată doamnă, Cu respect.', s: { obiecte: TON } },
  { c: 'B', poza: 'arata', t: 'Uite cum s-ar prezenta Petru unei bibliotecare dintr-un alt oraș, pentru un proiect al clasei. Observă: Vă scriu, nu îți scriu. Și spune că scrie cu ajutorul învățătoarei.', s: { obiecte: BIBLIO } },
  { c: 'B', q: { text: 'Cum începe o scrisoare către directoarea unui muzeu?', rostit: null, var: ['Stimată doamnă directoare,', 'Salut, ce faci?', 'Dragă prietene,'], corect: 'Stimată doamnă directoare,', bine: 'Bravo! Unui adult necunoscut ne adresăm politicos, cu stimată doamnă și cu dumneavoastră.', rau: 'Salut și dragă prietene sunt pentru copii și prieteni. Unui adult necunoscut îi scriem: Stimată doamnă directoare.' }, s: { obiecte: cu(TON, 'o2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum încearcă tu. Scrie în gând cuprinsul pentru corespondentul tău: un lucru care îți place, cu un exemplu concret.' },
  { c: 'C', poza: 'gandeste', t: 'Îmi place să gătesc. Duminica fac clătite cu bunica și am învățat să le întorc în tigaie fără să se rupă!' },
  { c: 'B', poza: 'bucuros', t: 'Ce exemplu frumos! Clătitele întoarse în tigaie te arată pe tine mai bine decât o listă lungă. Poate corespondentul tău îți va cere chiar rețeta.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: fișa cu date în locul scrisorii. Nume, vârsta, hobby, gata. Seamănă cu un formular, nu cu un om. Legăm ideile în propoziții și spunem ceva viu despre noi.', s: { obiecte: FISA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: scrisoarea doar despre mine. Eu, eu și iar eu. Corespondentul nu are de unde începe răspunsul. Punem măcar două întrebări despre el.' },
  { c: 'B', poza: 'arata', t: 'A treia capcană, cea mai importantă: datele personale. Orașul, prenumele și pasiunile le putem da. Adresa, telefonul, numele exact al școlii, parolele și orele când nu e nimeni acasă cu noi le păstrăm pentru noi.', s: { obiecte: DATE } },
  { c: 'B', q: { text: 'Ce poți scrie fără grijă unui corespondent?', rostit: null, var: ['că îți place baschetul', 'strada pe care stai', 'când nu e nimeni acasă'], corect: 'că îți place baschetul', bine: 'Corect! Pasiunile te fac cunoscut fără să spună unde și când te poate găsi cineva.', rau: 'Strada și orele când nu e nimeni acasă rămân secrete. Pasiunea pentru baschet o poți scrie liniștit.' }, s: { obiecte: cu(DATE, 'v4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: semnalele de alarmă. Dacă cineva îți cere date sau fotografii, vrea să vă întâlniți sau îți cere să ascunzi ceva de părinți, arăți imediat unui adult. La fel dacă un necunoscut de pe internet vrea să-ți fie corespondent.', s: { obiecte: ALARMA } },
  { c: 'B', q: { text: 'Un necunoscut îți scrie pe internet: „Hai să fim corespondenți, dar nu le spune părinților!” Ce faci?', rostit: 'Un necunoscut îți scrie pe internet: hai să fim corespondenți, dar nu le spune părinților! Ce faci?', var: ['le arăt părinților mesajul', 'îi răspund în secret', 'îi trimit o poză'], corect: 'le arăt părinților mesajul', bine: 'Exact! O corespondență adevărată nu are nevoie de secrete față de părinți. Cererea de a păstra secretul este un semnal de alarmă.', rau: 'Când cineva cere să ascunzi ceva de părinți, e un semnal de alarmă. Le arăți imediat mesajul părinților.' }, s: { obiecte: cu(ALARMA, 'al3', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Irina i-a răspuns lui Petru. Citește scrisoarea ei. Are întrebări noi și, la sfârșit, o rugăminte la care trebuie să ne gândim.', s: { obiecte: IRINA } },
  { c: 'B', q: { text: 'Ce face Petru cu rugămintea despre numărul de telefon?', rostit: null, var: ['întreabă întâi părinții', 'îl scrie imediat', 'se supără pe Irina'], corect: 'întreabă întâi părinții', bine: 'Bravo! Irina are intenții bune, dar numărul de telefon îl dăm doar cu acordul părinților. Petru nu se supără, ci răspunde frumos.', rau: 'Rugămintea poate fi bună, dar numărul de telefon nu-l dăm fără părinți. Petru îi întreabă întâi pe ei.' }, s: { obiecte: cu(IRINA, 'i5', { lumina: true, bg: GALBEN }) } },
  { c: 'B', poza: 'arata', t: 'Iată răspunsul lui Petru. Răspunde la întrebările Irinei, spune politicos ce au hotărât părinții și pune întrebări noi. Așa corespondența merge mai departe.', s: { obiecte: RASPUNS } },
  { c: 'B', poza: 'arata', t: 'Înainte să predăm scrisoarea, o recitim cu lista. Abia apoi o scriem curat și o dăm învățătoarei.', s: { obiecte: LISTA } },
  { c: 'B', q: { text: 'Ce lipsește dintr-o scrisoare care începe direct cu Eu am un câine?', rostit: null, var: ['data și formula de adresare', 'semnătura de la final', 'nimic'], corect: 'data și formula de adresare', bine: 'Corect! Sus, scrisoarea are localitatea și data, apoi formula de adresare. Abia după ele ne prezentăm.', rau: 'O scrisoare începe cu localitatea și data, apoi cu formula de adresare, de exemplu Dragă Irina.' }, s: { obiecte: cu(LISTA, 'l1', { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ne prezentăm în scris cuiva necunoscut.', s: { obiecte: [], card: { titlu: '⭐ Ne prezentăm în scris', randuri: ['Localitatea, data și formula de adresare.', 'Cine sunt și ce mă face să fiu eu, cu un exemplu.', 'Întrebări, o urare, Cu prietenie și prenumele.', 'Tonul: tu pentru copii, dumneavoastră pentru adulți.', 'Fără date personale; scriu cu știrea unui adult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne prezentăm după plan, cu exemple și întrebări, și păstrăm pentru noi datele personale.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește cel cu care ne scriem scrisori?', null, 'corespondentul', ['expeditorul', 'poștașul'], 'Corespondentul este cel cu care ne scriem.'),
    b('Ce scriem sus, în dreapta?', null, 'localitatea și data', ['semnătura', 'întrebările'], 'Sus, în dreapta, stau localitatea și data.'),
    b('Ce nu scriem unui necunoscut?', null, 'numărul de telefon', ['prenumele', 'pasiunea noastră']),
    // mediu
    e('Cine trimite scrisoarea?', null, 'expeditorul', ['destinatarul', 'corespondența'], 'Expeditorul trimite, destinatarul primește.'),
    e('Cum încheiem o scrisoare către un adult necunoscut?', null, 'Cu respect,', ['Pa, pa!', 'Te pup,'], 'Unui adult necunoscut îi scriem politicos.'),
    e('Unde scriem P.S.?', 'Unde scriem post-scriptumul?', 'sub semnătură', ['lângă dată', 'în titlu'], 'Post-scriptumul este un gând adăugat la final.'),
    // de gândire
    e('Care propoziție spune mai mult despre tine?', null, 'Am construit un robot din cutii.', ['Îmi plac multe lucruri.', 'Sunt un copil ca toți copiii.'], 'Un exemplu concret te arată pe tine.'),
    e('Corespondentul îți cere să nu le spui părinților despre scrisori. Ce faci?', null, 'le spun părinților', ['păstrez secretul', 'îi trimit adresa'], 'Cererea de a ascunde ceva de părinți este un semnal de alarmă.'),
  ];
}
