// Limba și literatura română, clasa a IV-a (varianta Integrală): ne prezentăm în scris cuiva necunoscut – toată lecția,
// spusă concis. Ce știm deja (prezentarea orală, biletul, salutul); corespondența (corespondentul, expeditorul,
// destinatarul; de ce e mai grea prezentarea scrisă); părțile scrisorii de prezentare (localitatea și data, formula de
// adresare cu virgulă, introducerea, cuprinsul, încheierea, formula de încheiere, semnătura, post-scriptumul); ce scriem
// despre noi (exemplul concret, întrebările pentru celălalt); tonul (către un copil și către un adult necunoscut);
// plicul și mesajul electronic; siguranța (datele personale, semnalele de alarmă); aplicăm: răspundem unei
// corespondente și recitim cu lista. Programa: CS 4.3. Scrisori originale; toate numele sunt inventate.
// Variantele De bază și Completă: cl4-ne-prezentam-in-scris(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-ne-prezentam-in-scris-integral', baza: 'cl4-ne-prezentam-in-scris', titlu: 'Ne prezentăm în scris cuiva necunoscut', icon: '✉️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-ne-prezentam-in-scris'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Corespondența', 'Părțile scrisorii', 'Ce scriem despre noi', 'Tonul potrivit', 'Plicul și mesajul electronic', 'În siguranță', 'Aplicăm', 'Fișa lecției'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', CER = '#e0f2fe';
const et = (k, w, y, bg = ALB, m = 22, x = 312) => ({ k, w, box: true, bg, m, x, y });
const em = (e, y = 90, m = 80, x = 312) => ({ k: 'em', e, x, y, m });
const ob = (k, e, l, x, y = 130, m = 66) => ({ k, e, l, x, y, m, ...(l.length > 12 ? { cls: 'ingust' } : {}) });
const r = (k, w, y, x = 312, m = 17, bg = ALB) => ({ k, w, box: true, bg, m, x, y });

const TERMENI = coloanaCuv([
  ['t1', 'corespondența: schimbul de scrisori'],
  ['t2', 'corespondentul: cel cu care îți scrii'],
  ['t3', 'expeditorul: cine trimite scrisoarea'],
  ['t4', 'destinatarul: cine primește scrisoarea'],
], 70, { m: 21, bg: CER }, 75);
const SCRISOARE = [
  r('s0', 'Constanța, 12 octombrie', 26, 470, 16, VERDE),
  r('s1', 'Dragă Irina,', 66, 110, 18, GALBEN),
  r('s2', 'Mă numesc Petru, am zece ani și sunt în clasa a IV-a.', 108),
  r('s3', 'Locuiesc lângă mare. Iubesc stelele: am un telescop mic', 150),
  r('s4', 'și le recunosc pe multe. Am și o soră, Ana, de cinci ani.', 186),
  r('s5', 'Ție ce îți place? Cum e la munte iarna?', 228),
  r('s6', 'Aștept cu drag scrisoarea ta!', 264),
  r('s7', 'Cu prietenie,', 300, 470, 17, GALBEN),
  r('s8', 'Petru', 334, 470, 17, GALBEN),
  r('s9', 'P.S. Îți trimit o scoică.', 334, 140, 16, CER),
];
const PARTI = coloanaCuv([
  ['p1', 'sus, în dreapta: localitatea și data'],
  ['p2', 'formula de adresare: Dragă Irina,'],
  ['p3', 'introducerea · cuprinsul · încheierea'],
  ['p4', 'formula de încheiere și semnătura'],
  ['p5', 'P.S.: ce ți-ai amintit după semnătură'],
], 50, { m: 21, bg: ALB }, 62);
const IDEI = [
  ob('i1', '🧒', 'prenumele, vârsta, clasa', 90, 100, 56), ob('i2', '🏙️', 'orașul', 236, 100, 56),
  ob('i3', '👨‍👩‍👧', 'familia, animalele', 388, 100, 56), ob('i4', '⚽', 'ce îmi place', 534, 100, 56),
  ob('i5', '📚', 'materia preferată', 160, 250, 56), ob('i6', '🌠', 'un vis, o dorință', 312, 250, 56), ob('i7', '❓', 'întrebări pentru el', 464, 250, 56),
];
const CONCRET = [
  et('c1', 'Îmi place natura.', 110, ROSU, 26),
  { k: 'c2', w: '↓', m: 30, c: GALBEN, x: 312, y: 170 },
  et('c3', 'Am construit o căsuță pentru păsări,', 230, VERDE, 21),
  et('c4', 'iar iarna le pun semințe.', 280, VERDE, 21),
];
const TON = [
  ob('o1', '🧒', 'unui copil', 160, 90, 70), ob('o2', '🧑‍🏫', 'unui adult necunoscut', 464, 90, 70),
  et('o3', 'Dragă Irina,', 200, VERDE, 21, 160), et('o4', 'Stimată doamnă,', 200, ALB, 21, 464),
  et('o5', 'îți scriu · Cu prietenie,', 270, VERDE, 19, 160), et('o6', 'vă scriu · Cu respect,', 270, ALB, 19, 464),
];
const PLIC = [
  { k: 'pl', e: '✉️', m: 230, x: 312, y: 180 },
  r('px', 'expeditorul', 100, 170, 18, ALB), r('pt', '🟥 timbru', 100, 470, 18, ROSU),
  r('pd', 'destinatarul', 260, 450, 18, VERDE),
];
const DATE_OK = [
  et('d0', 'putem scrie', 40, VERDE, 22, 160), et('d1', 'putem păstra pentru noi', 40, ROSU, 22, 464),
  ...coloanaCuv([['o1', 'prenumele'], ['o2', 'vârsta, clasa'], ['o3', 'orașul'], ['o4', 'ce ne place']], 100, { m: 20, bg: VERDE }, 60, 160),
  ...coloanaCuv([['n1', 'adresa'], ['n2', 'telefonul'], ['n3', 'numele școlii, parolele'], ['n4', 'când suntem singuri acasă']], 100, { m: 20, bg: ROSU }, 60, 464),
];
const IRINA = [
  r('i0', 'Brașov, 20 octombrie', 26, 470, 16, VERDE),
  r('i1', 'Dragă Petru,', 66, 110, 18, GALBEN),
  r('i2', 'Mi-a plăcut mult scrisoarea ta! Am zece ani și eu.', 108),
  r('i3', 'Iarna mergem cu sania pe dealul din spatele blocului.', 150),
  r('i4', 'Îmi place să desenez. Tu ce stele vezi cu telescopul?', 192),
  r('i5', 'Îmi dai și numărul tău de telefon?', 234, 312, 17, ROSU),
  r('i6', 'Cu drag,', 290, 470, 17, GALBEN),
  r('i7', 'Irina', 324, 470, 17, GALBEN),
];
const RASPUNS = [
  r('a0', 'Constanța, 2 noiembrie', 26, 470, 16, VERDE),
  r('a1', 'Dragă Irina,', 66, 110, 18, GALBEN),
  r('a2', 'Ce frumos că te plimbi cu sania! Aici ninge rar.', 108),
  r('a3', 'Cu telescopul văd Luna și Carul Mare.', 150),
  r('a4', 'Am vorbit cu părinții: vom continua să ne scriem scrisori.', 192),
  r('a5', 'Ce desenezi cel mai des? Îmi trimiți un desen?', 234),
  r('a6', 'Cu prietenie,', 290, 470, 17, GALBEN),
  r('a7', 'Petru', 324, 470, 17, GALBEN),
];
const LISTA = coloanaCuv([
  ['l1', 'Am pus localitatea, data și formula de adresare?'],
  ['l2', 'Am spus cine sunt și ce îmi place, cu un exemplu?'],
  ['l3', 'Am pus întrebări pentru celălalt?'],
  ['l4', 'Am încheiat frumos și am semnat?'],
  ['l5', 'Am păstrat datele personale doar pentru mine?'],
], 60, { m: 19, bg: ALB }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre cum ne prezentăm în scris cuiva pe care nu-l cunoaștem: ce părți are scrisoarea, ce scriem despre noi, cum vorbim politicos și cum rămânem în siguranță.', s: { obiecte: [em('✉️', 170, 120)] } },
  { c: 'B', poza: 'arata', t: 'Ne imaginăm că două învățătoare au pus la cale o corespondență între clasele lor, din orașe diferite. Fiecare copil primește un prieten nou, căruia îi va scrie.', s: { obiecte: [ob('a', '🏫', 'clasa ta', 160, 150, 90), ob('b', '🏫', 'o clasă din alt oraș', 464, 150, 90), et('c', '✉️  ⇄  ✉️', 290, GALBEN, 30)] } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Când te prezinți cu voce tare, saluți, spui cum te cheamă, câți ani ai și ce îți place. Ai scris și bilete scurte: cui îi scrii, mesajul și numele tău.', s: { obiecte: [em('👋', 110, 90), et('b1', 'Bună! Eu sunt Maria și am zece ani.', 270, VERDE, 22)] } },
  { c: 'B', q: { text: 'Ce spunem întâi când ne prezentăm cuiva?', var: ['salutul și numele', 'ce am mâncat azi', 'la revedere'], corect: 'salutul și numele', bine: 'Corect! Salutul deschide discuția, iar numele îi spune celuilalt cine ești.', rau: 'O prezentare începe cu salutul și cu numele. Apoi spunem mai multe despre noi.' } },
  { c: 'C', poza: 'gandeste', t: 'Atunci scriu exact ce aș spune, și gata?' },

  // Corespondența
  { cap: 2, c: 'B', poza: 'arata', t: 'Aproape. Întâi, termenii. Corespondența este schimbul de scrisori. Corespondentul este cel cu care îți scrii. Expeditorul este cine trimite scrisoarea, iar destinatarul este cine o primește.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'Tu îi trimiți o scrisoare Irinei. Cine este destinatarul?', var: ['Irina', 'tu', 'poștașul'], corect: 'Irina', bine: 'Corect! Irina primește scrisoarea, deci ea este destinatarul. Tu ești expeditorul.', rau: 'Destinatarul este cine primește scrisoarea: Irina. Tu, care o trimiți, ești expeditorul.' }, s: { obiecte: cu(TERMENI, 't4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O prezentare scrisă e mai grea decât una spusă. Corespondentul nu-ți vede zâmbetul și nu te poate întreba pe loc ce ai vrut să spui. Tot ce contează trebuie să fie clar pe hârtie.' },
  { c: 'B', q: { text: 'De ce e mai grea prezentarea scrisă?', var: ['celălalt nu ne poate întreba pe loc', 'scrisul e mai lent', 'hârtia e mică'], corect: 'celălalt nu ne poate întreba pe loc', bine: 'Bravo! De aceea scriem clar și complet, ca să ne înțeleagă fără să ne vadă.', rau: 'Corespondentul nu ne vede și nu ne poate întreba ce am vrut să spunem. Totul trebuie să fie clar în scris.' } },

  // Părțile scrisorii
  { cap: 3, c: 'B', poza: 'arata', t: 'Uite scrisoarea lui Petru, de la mare, către corespondenta lui de la munte. O scrisoare de prezentare are mai multe părți. Le luăm pe rând.', s: { obiecte: SCRISOARE } },
  { c: 'B', poza: 'arata', t: 'Sus, în dreapta, scriem localitatea și data: Constanța, apoi ziua și luna. Scriem doar orașul, niciodată strada sau numărul casei.', s: { obiecte: cu(SCRISOARE, 's0', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe rândul următor, în stânga, vine formula de adresare: Dragă Irina, urmată de virgulă. Textul începe pe rândul de dedesubt, cu alineat și cu literă mare.', s: { obiecte: cu(SCRISOARE, 's1', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce semn punem după „Dragă Irina”?', rostit: 'Ce semn punem după formula de adresare: dragă Irina?', var: ['virgula', 'punctul', 'semnul întrebării'], corect: 'virgula', bine: 'Corect! După formula de adresare punem virgulă, apoi textul începe pe rând nou.', rau: 'Formula de adresare se încheie cu virgulă: Dragă Irina, apoi scriem pe rândul următor.' }, s: { obiecte: cu(SCRISOARE, 's1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Introducerea începe cu salutul și spune cine ești: prenumele, vârsta și clasa. Cuprinsul spune ce te face să fii tu: ce îți place, cu cine locuiești, ce faci în timpul liber.', s: { obiecte: cu(SCRISOARE, ['s2', 's3', 's4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Încheierea pune întrebări și face o urare. Apoi vine formula de încheiere, Cu prietenie, cu virgulă, iar sub ea semnătura: doar prenumele.', s: { obiecte: cu(SCRISOARE, ['s5', 's6', 's7', 's8'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum semnează Petru scrisoarea?', var: ['doar cu prenumele', 'cu numele și adresa', 'cu numărul de telefon'], corect: 'doar cu prenumele', bine: 'Corect! Prenumele ajunge. Adresa și telefonul nu se scriu în scrisoare.', rau: 'Semnătura este doar prenumele: Petru. Adresa și telefonul sunt date personale.' }, s: { obiecte: cu(SCRISOARE, 's8', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă ți-ai amintit ceva după ce ai semnat, adaugi un post-scriptum. Se scrie prescurtat, P.S., sub semnătură. E ca o ultimă șoaptă la sfârșitul scrisorii.', s: { obiecte: cu(SCRISOARE, 's9', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde se scrie post-scriptumul?', var: ['sub semnătură', 'înainte de adresare', 'lângă dată'], corect: 'sub semnătură', bine: 'Corect! P.S. vine la sfârșit, după semnătură.', rau: 'Post-scriptumul înseamnă după scris. Îl adăugăm la sfârșit, sub semnătură.' }, s: { obiecte: PARTI } },
  { c: 'B', q: { text: 'Ce scriem sus, în dreapta?', var: ['localitatea și data', 'semnătura', 'formula de încheiere'], corect: 'localitatea și data', bine: 'Bravo! Orașul și data, fără stradă și fără număr.', rau: 'Sus, în dreapta, stau localitatea și data. Semnătura și formula de încheiere sunt jos.' }, s: { obiecte: cu(PARTI, 'p1', { lumina: true }) } },

  // Ce scriem despre noi
  { cap: 4, c: 'B', poza: 'arata', t: 'Ce poți scrie despre tine? Prenumele, vârsta, clasa și orașul. Familia sau animalul tău. Ce îți place să faci, materia preferată, un vis. Și întrebări pentru celălalt.', s: { obiecte: IDEI } },
  { c: 'B', poza: 'arata', t: 'Secretul unei scrisori vii este exemplul concret. Îmi place natura poate scrie oricine. Am construit o căsuță pentru păsări, iar iarna le pun semințe te arată pe tine și îl face pe celălalt curios.', s: { obiecte: CONCRET } },
  { c: 'B', q: { text: 'Care propoziție o face pe Irina mai curioasă?', var: ['Am învățat să fac clătite cu bunica.', 'Îmi place mâncarea.', 'Fac multe lucruri.'], corect: 'Am învățat să fac clătite cu bunica.', bine: 'Bravo! Un exemplu concret te arată pe tine, iar Irina poate întreba mai departe.', rau: 'Îmi place mâncarea poate scrie oricine. Un exemplu concret, clătitele făcute cu bunica, te arată pe tine.' }, s: { obiecte: CONCRET } },
  { c: 'C', poza: 'bucuros', t: 'Îmi place să gătesc. Duminica fac clătite cu bunica și am învățat să le întorc în tigaie fără să se rupă!' },
  { c: 'B', poza: 'arata', t: 'Ce exemplu frumos! Nu uita și de întrebări. O scrisoare doar despre tine îl lasă pe celălalt fără idei de răspuns. Două întrebări despre el îl invită să-ți scrie înapoi.', s: { obiecte: cu(IDEI, 'i7', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce punem întrebări în scrisoare?', var: ['ca să-i dăm idei de răspuns', 'ca s-o lungim', 'ca să-l încurcăm'], corect: 'ca să-i dăm idei de răspuns', bine: 'Corect! Întrebările arată că ne interesăm de el, iar corespondența merge mai departe.', rau: 'Întrebările îi arată celuilalt că ne interesăm de el și îi dau idei pentru răspuns.' } },
  { c: 'C', poza: 'gandeste', t: 'Pot să scriu tot ce îmi trece prin cap, într-un singur paragraf lung?' },
  { c: 'B', poza: 'arata', t: 'Mai bine ordonezi ideile pe alineate: unul despre tine și familia ta, unul despre ce îți place, unul cu întrebări. Iar scrisul îngrijit și fără greșeli este și el un semn de respect pentru cel care citește.' },

  // Tonul potrivit
  { cap: 5, c: 'B', poza: 'arata', t: 'Contează și tonul, adică felul în care ne adresăm. Unui copil îi scriem prietenos, cu tu: Dragă Irina, Cu prietenie. Unui adult necunoscut îi scriem politicos, cu dumneavoastră: Stimată doamnă, Cu respect.', s: { obiecte: TON } },
  { c: 'B', poza: 'arata', t: 'De exemplu, pentru un proiect al clasei, Petru i-ar scrie unei bibliotecare dintr-un alt oraș: Stimată doamnă bibliotecară, vă scriu pentru că. Și ar spune că scrie împreună cu învățătoarea lui.', s: { obiecte: cu(TON, ['o4', 'o6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum începe o scrisoare către directoarea unui muzeu?', var: ['Stimată doamnă directoare,', 'Salut, directoareo!', 'Dragă prietenă,'], corect: 'Stimată doamnă directoare,', bine: 'Corect! Unui adult necunoscut îi scriem politicos, cu stimată și cu dumneavoastră.', rau: 'Directoarea este un adult pe care nu-l cunoaștem. Începem politicos: Stimată doamnă directoare.' }, s: { obiecte: TON } },
  { c: 'B', q: { text: 'Ce formă folosești într-o scrisoare către un adult necunoscut?', var: ['vă scriu', 'îți scriu', 'ți-am zis'], corect: 'vă scriu', bine: 'Bravo! Unui adult necunoscut îi vorbim cu dumneavoastră: vă scriu, vă mulțumesc.', rau: 'Îți scriu e pentru prieteni. Unui adult necunoscut îi scriem politicos: vă scriu.' }, s: { obiecte: cu(TON, 'o6', { lumina: true }) } },

  // Plicul și mesajul electronic
  { cap: 6, c: 'B', poza: 'arata', t: 'Scrisoarea pe hârtie călătorește într-un plic. Pe plic, expeditorul se scrie sus, în stânga, iar destinatarul jos, în dreapta. Timbrul se lipește sus, în dreapta. La corespondența dintre clase, plicul îl completează învățătoarea, cu adresa școlii.', s: { obiecte: PLIC } },
  { c: 'B', poza: 'arata', t: 'Azi scriem și mesaje electronice. Au aceleași părți: formula de adresare, textul, formula de încheiere și numele. Data o pune singur calculatorul. Și le trimitem doar cu știrea unui adult.', s: { obiecte: [em('💻', 120, 100), et('m1', 'Bună, Irina! … Cu prietenie, Petru', 280, VERDE, 22)] } },
  { c: 'B', q: { text: 'Unde scriem destinatarul pe plic?', var: ['jos, în dreapta', 'sus, în stânga', 'pe spatele plicului'], corect: 'jos, în dreapta', bine: 'Bravo! Sus, în stânga, stă expeditorul, iar sus, în dreapta, timbrul.', rau: 'Destinatarul se scrie jos, în dreapta. Expeditorul stă sus, în stânga.' }, s: { obiecte: cu(PLIC, 'pd', { lumina: true }) } },

  // În siguranță
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Acum partea cea mai importantă: datele personale. Orașul, prenumele și pasiunile le putem scrie. Adresa, telefonul, numele școlii, parolele și orele când nu e nimeni acasă cu noi le păstrăm pentru noi.', s: { obiecte: DATE_OK } },
  { c: 'B', q: { text: 'Ce poți scrie fără grijă unui corespondent?', var: ['că îți place baschetul', 'adresa ta', 'parola tabletei'], corect: 'că îți place baschetul', bine: 'Corect! Pasiunile tale le poți povesti. Adresa și parolele rămân la tine.', rau: 'Adresa și parola sunt date personale, le păstrăm pentru noi. Putem scrie despre pasiuni, ca baschetul.' }, s: { obiecte: DATE_OK } },
  { c: 'B', poza: 'gandeste', t: 'Ține minte și semnalele de alarmă. Dacă cineva îți cere date sau fotografii, vrea să vă întâlniți sau îți cere să ascunzi ceva de părinți, arăți imediat scrisoarea unui adult. La fel dacă un necunoscut de pe internet vrea să-ți fie corespondent.', s: { obiecte: [em('🚨', 150, 110), et('al', 'Spun imediat unui adult de încredere.', 290, VERDE, 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mi-e rușine să le arăt părinților un astfel de mesaj?' },
  { c: 'B', poza: 'arata', t: 'Nu ai de ce să-ți fie rușine: nu tu ai greșit. Adulții de încredere, părinții sau învățătoarea, sunt acolo ca să te ajute. Ei știu ce e de făcut.' },
  { c: 'B', q: { text: 'Un necunoscut îți scrie pe internet: „Hai să fim corespondenți, dar nu le spune părinților!” Ce faci?', rostit: 'Un necunoscut îți scrie pe internet: hai să fim corespondenți, dar nu le spune părinților! Ce faci?', var: ['le arăt părinților mesajul', 'îi răspund în secret', 'îi dau adresa'], corect: 'le arăt părinților mesajul', bine: 'Bravo! Cine îți cere să ascunzi ceva de părinți nu îți vrea binele. Le arăți imediat mesajul.', rau: 'Un prieten adevărat nu-ți cere secrete față de părinți. Le arăți imediat mesajul părinților.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Irina i-a răspuns lui Petru. Citește scrisoarea ei. Are întrebări noi și, la sfârșit, o rugăminte la care trebuie să ne gândim.', s: { obiecte: IRINA } },
  { c: 'B', q: { text: 'Ce face Petru cu rugămintea despre numărul de telefon?', var: ['întreabă întâi părinții', 'îl scrie imediat', 'nu mai răspunde deloc'], corect: 'întreabă întâi părinții', bine: 'Corect! Telefonul este o dată personală. Părinții hotărăsc, iar Petru îi răspunde Irinei politicos.', rau: 'Telefonul este o dată personală. Petru întreabă întâi părinții și abia apoi îi răspunde Irinei.' }, s: { obiecte: cu(IRINA, 'i5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Iată răspunsul lui Petru. Răspunde la întrebările Irinei, spune politicos ce au hotărât părinții și pune întrebări noi. Așa corespondența merge mai departe.', s: { obiecte: RASPUNS } },
  { c: 'B', q: { text: 'Cu ce începe Petru textul scrisorii, după adresare?', var: ['cu ce i-a scris Irina', 'cu adresa lui', 'cu semnătura'], corect: 'cu ce i-a scris Irina', bine: 'Bravo! Răspunde întâi la ce i-a povestit Irina, ca într-o conversație.', rau: 'Petru începe cu ce i-a scris Irina, despre sanie. Așa arată că i-a citit cu atenție scrisoarea.' }, s: { obiecte: cu(RASPUNS, 'a2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Înainte să predăm scrisoarea, o recitim cu lista. Abia apoi o scriem curat și o dăm învățătoarei.', s: { obiecte: LISTA } },
  { c: 'B', q: { text: 'Ce lipsește dintr-o scrisoare care începe direct cu „Eu am un câine.”?', rostit: 'Ce lipsește dintr-o scrisoare care începe direct cu: eu am un câine?', var: ['data și formula de adresare', 'semnătura de la început', 'P.S.-ul'], corect: 'data și formula de adresare', bine: 'Corect! Sus, localitatea și data, apoi Dragă și numele, cu virgulă.', rau: 'O scrisoare începe cu localitatea și data, apoi cu formula de adresare: Dragă și numele.' }, s: { obiecte: cu(LISTA, 'l1', { lumina: true }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Sus, în dreapta: localitatea și data, fără stradă.', 'Formula de adresare: Dragă Irina, cu virgulă.', 'Introducerea: salutul și cine sunt.', 'Cuprinsul: ce îmi place, cu un exemplu concret.', 'Încheierea: întrebări și o urare; Cu prietenie, semnătura.', 'Copiilor: tu. Adulților: dumneavoastră, Cu respect.', 'Fără adresă, telefon, școală sau parole.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Corespondența: schimbul de scrisori.', 'Corespondentul: cel cu care îți scrii.', 'Expeditorul trimite, destinatarul primește.', 'Post-scriptum, P.S.: adăugat după semnătură.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Corespondența este schimbul de scrisori. Expeditorul trimite scrisoarea, destinatarul o primește.',
    'Sus, în dreapta: localitatea și data (doar orașul, niciodată strada).',
    'Formula de adresare, cu virgulă: „Dragă Irina,”. Textul începe pe rândul următor, cu alineat.',
    'Introducerea: salutul și cine sunt (prenumele, vârsta, clasa). Cuprinsul: ce îmi place, cu un exemplu concret.',
    'Încheierea: întrebări pentru celălalt și o urare; formula de încheiere („Cu prietenie,”) și semnătura. P.S. stă sub semnătură.',
    'Copiilor le scriem prietenos (tu); adulților necunoscuți, politicos (dumneavoastră, „Cu respect,”).',
    'Nu scriem adresa, telefonul, numele școlii sau parolele. Orice cerere ciudată o arătăm unui adult.',
  ],
  cuvinte: [
    { cuvant: 'corespondență', sens: 'schimbul de scrisori între două persoane' },
    { cuvant: 'corespondent', sens: 'persoana cu care îți scrii' },
    { cuvant: 'expeditor', sens: 'cel care trimite scrisoarea' },
    { cuvant: 'destinatar', sens: 'cel care primește scrisoarea' },
    { cuvant: 'post-scriptum (P.S.)', sens: 'ce adaugi la sfârșit, sub semnătură' },
    { cuvant: 'date personale', sens: 'adresa, telefonul, parolele: le păstrăm pentru noi' },
  ],
  intrebari: [
    { q: 'Scrie începutul unei scrisori către corespondentul tău (localitatea, data, adresarea).', r: 'De exemplu: „Iași, 5 martie” și, dedesubt, „Dragă Andrei,”' },
    { q: 'Ce formulă de încheiere folosești pentru un adult necunoscut?', r: '„Cu respect,” și, dedesubt, prenumele.' },
    { q: 'Numește trei lucruri pe care nu le scriem unui corespondent.', r: 'Adresa, numărul de telefon, parolele (și numele școlii).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Scrisoarea: data, adresarea, cine sunt, ce îmi place, întrebări, încheierea, semnătura.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce este corespondența?', null, 'schimbul de scrisori', ['o poezie', 'un joc'], 'Doi corespondenți își scriu unul altuia.'),
    e('Cine primește scrisoarea?', null, 'destinatarul', ['expeditorul', 'moderatorul'], 'Destinatarul primește, expeditorul trimite.'),
    e('Cu ce formulă începi o scrisoare către un copil?', null, 'Dragă Irina,', ['Stimată doamnă,', 'Cu respect,'], 'Unui copil îi scriem prietenos.'),
    e('Cum semnezi o scrisoare către corespondentul tău?', null, 'cu prenumele', ['cu adresa', 'cu numărul de telefon'], 'Semnătura este doar prenumele.'),
    // mediu
    e('Ce scriem sus, în dreapta?', null, 'localitatea și data', ['semnătura', 'P.S.'], 'Doar orașul și data, fără stradă.'),
    e('Ce spunem în introducere?', null, 'cine suntem', ['la revedere', 'ce am uitat'], 'Salutul, prenumele, vârsta, clasa.'),
    e('Ce înseamnă P.S.?', null, 'ceva adăugat după semnătură', ['prima scrisoare', 'politețe specială'], 'Post-scriptum: scris după.'),
    e('Care propoziție are un exemplu concret?', null, 'Am un acvariu cu doi peștișori roșii.', ['Îmi plac animalele.', 'Fac de toate.'], 'Exemplul concret te arată pe tine.'),
    e('Cum încheiem o scrisoare către un adult necunoscut?', null, 'Cu respect,', ['Pa!', 'Te pup,'], 'Adulților le scriem politicos.'),
    // de gândire
    e('Unde se scrie expeditorul pe plic?', null, 'sus, în stânga', ['jos, în dreapta', 'pe timbru'], 'Destinatarul stă jos, în dreapta.'),
    e('Ce poți scrie fără grijă?', null, 'că îți place să desenezi', ['adresa ta', 'parola de la tabletă'], 'Pasiunile da; datele personale, nu.'),
    e('Corespondentul îți cere o fotografie și adresa. Ce faci?', null, 'le spun părinților', ['i le trimit', 'nu spun nimănui'], 'Orice cerere ciudată o arătăm unui adult.'),
    e('De ce punem întrebări în scrisoare?', null, 'ca să-i dăm idei de răspuns', ['ca să fie mai lungă', 'ca să-l certăm'], 'Întrebările țin corespondența vie.'),
    e('Ce lipsește? „Dragă Mara, Sunt Ion. Cu prietenie, Ion”', 'Ce lipsește din scrisoarea: dragă Mara, sunt Ion, cu prietenie, Ion?', 'ce îmi place și întrebările', ['formula de adresare', 'semnătura'], 'Cuprinsul spune ce te face să fii tu și pune întrebări.'),
  ];
}
