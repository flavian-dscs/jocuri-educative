// Comunicare în limba română, clasa a II-a (varianta Completă): personajele, pe larg – cine sunt personajele (cei
// care participă: fac, vorbesc, simt; oameni, animale, plante, obiecte; din viața de zi cu zi sau imaginare; lucrurile
// care nu fac nimic nu sunt personaje); personajul principal (povestea e despre el, apare de la început la sfârșit,
// adesea e în titlu) și personajele secundare; cum arată (doar ce scrie în text); cum este: trei indicii (faptele,
// vorbele, ce spun alții); un personaj are mai multe trăsături; capcane: înfățișarea nu arată purtarea, nu inventăm
// trăsături fără dovadă; aplicăm: o întâmplare nouă și părerea cu dovadă („pentru că”).
// Varianta De bază: cl2-personajele. Text original: „Iepurașul Fulg”, de Bipo. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-personajele-complet', baza: 'cl2-personajele', titlu: 'Textul narativ: personajele', icon: '🐰', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-textul-narativ-personaje'] };
export const CAPITOLE = ['Pornim', 'Cine sunt personajele?', 'Cum arată? Cum este?', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ALBASTRU = '#bfdbfe', ROZ = '#fecdd3';
const TEXT = [
  { k: 'titlu', w: 'Iepurașul Fulg', x: 312, y: 35, m: 28, c: GALBEN },
  ...coloanaCuv([
    ['r0', 'Iepurașul Fulg avea blana albă și urechi lungi.'],
    ['r1', 'Se lăuda mereu: – Eu sunt cel mai iute din pădure!'],
    ['r2', 'La o întrecere, a văzut-o pe broasca Oaca într-o groapă.'],
    ['r3', 'Fulg s-a oprit din alergat și i-a întins o creangă.'],
    ['r4', '– Ai pierdut întrecerea din cauza mea! a oftat Oaca.'],
    ['r5', '– Nu-i nimic! Un prieten e mai prețios, a zis Fulg.'],
    ['r6', 'Ariciul a spus: – Fulg se laudă, dar are suflet bun.'],
  ], 85, { m: 16 }, 44),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: GALBEN });
const PERSONAJE = rand([['iep', '🐰', 'Fulg'], ['bro', '🐸', 'Oaca'], ['ari', '🦔', 'ariciul']], 170, { m: 100 });
const TIPURI = [
  { k: 'z1', w: 'din viața de zi cu zi', box: true, bg: VERDE, m: 20, x: 170, y: 60 },
  { k: 'z2', e: '🧒', l: 'un copil', x: 170, y: 150, m: 60 },
  { k: 'z3', e: '👵', l: 'o bunică', x: 170, y: 250, m: 60 },
  { k: 'z4', e: '🐕', l: 'un cățel', x: 170, y: 350, m: 50 },
  { k: 'm1', w: 'imaginare', box: true, bg: ROZ, m: 20, x: 454, y: 60 },
  { k: 'm2', e: '🧚', l: 'o zână', x: 454, y: 150, m: 60 },
  { k: 'm3', e: '🐉', l: 'un balaur', x: 454, y: 250, m: 60 },
  { k: 'm4', e: '🐰💬', l: 'un iepure care vorbește', x: 454, y: 350, m: 50 },
];
const PORTRET = [
  { k: 'iep', e: '🐰', l: 'Fulg', x: 312, y: 110, m: 120 },
  { k: 'f1', w: 'blana albă', box: true, bg: ALBASTRU, m: 28, x: 180, y: 280 },
  { k: 'f2', w: 'urechi lungi', box: true, bg: ALBASTRU, m: 28, x: 444, y: 280 },
];
// cum este Fulg: indiciul (stânga) și ce aflăm din el (dreapta)
const indiciu = (i, w, tr) => [
  { k: `i${i}`, w, box: true, bg: GALBEN, m: 19, x: 200, y: 90 + i * 110 },
  { k: `t${i}`, w: tr, box: true, bg: VERDE, m: 24, x: 470, y: 90 + i * 110 },
];
const INDICII = [
  ...indiciu(0, '🎬 faptele: a salvat-o pe Oaca', 'săritor'),
  ...indiciu(1, '💬 vorbele: Eu sunt cel mai iute!', 'lăudăros'),
  ...indiciu(2, '👂 ce spune ariciul', 'are suflet bun'),
];
const PRIMELE = (n) => INDICII.slice(0, n * 2);
const DOVADA = [
  { k: 'iep', e: '🐰', x: 312, y: 90, m: 90 },
  { k: 'd1', w: 'Fulg este săritor,', box: true, bg: VERDE, m: 26, x: 312, y: 220 },
  { k: 'd2', w: 'pentru că a salvat-o pe Oaca.', box: true, bg: GALBEN, m: 26, x: 312, y: 290 },
];
const TOMA = [
  { k: 'tt', e: '🧒👛🏞️', x: 312, y: 80, m: 70 },
  ...coloanaCuv([
    ['m1', 'Toma a găsit un portofel pe o bancă din parc.'],
    ['m2', 'A alergat după doamna care îl pierduse'],
    ['m3', 'și i l-a dat înapoi.'],
  ], 190, { m: 20 }, 55),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cunoaștem pe larg personajele unei povești. Aflăm cine este personajul principal, cum arată, cum este și de unde știm toate acestea.' },
  { c: 'C', poza: 'gandeste', t: 'Personajele sunt cei din poveste, nu?' },
  { c: 'B', poza: 'arata', t: 'Da! Personajele sunt cei care participă la întâmplare: fac ceva, vorbesc, simt. Ascultă povestea Iepurașul Fulg.', s: { obiecte: TEXT } },
  { c: 'B', poza: 'arata', t: 'Iepurașul Fulg avea blana albă și urechi lungi. Se lăuda mereu: Eu sunt cel mai iute din pădure! La o întrecere, a văzut-o pe broasca Oaca într-o groapă. Fulg s-a oprit din alergat și i-a întins o creangă.', s: { obiecte: lumina(['r0', 'r1', 'r2', 'r3']) } },
  { c: 'B', poza: 'arata', t: 'Ai pierdut întrecerea din cauza mea! a oftat Oaca. Nu-i nimic! Un prieten e mai prețios, a zis Fulg. Ariciul a spus: Fulg se laudă, dar are suflet bun.', s: { obiecte: lumina(['r4', 'r5', 'r6']) } },

  // Cine sunt personajele?
  { cap: 1, c: 'B', poza: 'arata', t: 'În poveste sunt trei personaje: iepurașul Fulg, broasca Oaca și ariciul. Sunt animale, dar vorbesc și simt ca oamenii.', s: { obiecte: PERSONAJE } },
  { c: 'B', poza: 'arata', t: 'Personajele pot fi oameni, animale, plante sau obiecte. Unele seamănă cu cei din viața de zi cu zi. Altele sunt imaginare: zâne, balauri, animale care vorbesc.', s: { obiecte: TIPURI } },
  { c: 'B', poza: 'arata', t: 'Atenție! Creanga și groapa nu sunt personaje. Ele nu fac nimic singure, nu vorbesc și nu simt. Sunt doar lucruri din poveste.', s: { obiecte: [{ k: 'cr', e: '🌿', l: 'creanga', x: 200, y: 150, m: 100 }, { k: 'gr', e: '🕳️', l: 'groapa', x: 424, y: 150, m: 100 }, { k: 'nu', w: 'nu sunt personaje', box: true, bg: ROZ, m: 26, x: 312, y: 320 }] } },
  { c: 'B', q: { text: 'Care dintre acestea NU este personaj în poveste?', rostit: 'Care dintre acestea nu este personaj în poveste?', var: ['creanga', 'broasca Oaca', 'ariciul'], corect: 'creanga', bine: 'Bravo! Creanga e doar un lucru. Fulg o folosește, dar ea nu face nimic singură.', rau: 'Oaca și ariciul vorbesc, deci sunt personaje. Creanga e doar un lucru din poveste.' } },
  { c: 'B', poza: 'arata', t: 'Personajul principal este cel despre care e povestea. Apare de la început până la sfârșit și face cele mai multe lucruri. Adesea, numele lui e chiar în titlu.', s: { obiecte: lumina(['titlu', 'r0', 'r3', 'r5']) } },
  { c: 'B', poza: 'arata', t: 'Celelalte personaje apar mai puțin. Le numim personaje secundare. Ele îl ajută pe cel principal sau îi aduc o problemă de rezolvat.', s: { obiecte: cu(PERSONAJE, ['bro', 'ari'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce este Fulg personajul principal?', rostit: null, var: ['povestea e despre el', 'are urechi lungi', 'e un iepure'], corect: 'povestea e despre el', bine: 'Corect! Povestea e despre Fulg, de la început până la sfârșit. Și numele lui e în titlu.', rau: 'Urechile nu fac pe nimeni personaj principal. Fulg este principal pentru că povestea e despre el.' }, s: { obiecte: cu(PERSONAJE, 'iep', { lumina: true, m: 130 }) } },

  // Cum arată? Cum este?
  { cap: 2, c: 'B', poza: 'arata', t: 'Textul ne spune cum arată Fulg: are blana albă și urechi lungi. Acestea se văd cu ochii. După ele, l-am putea desena.', s: { obiecte: PORTRET } },
  { c: 'C', poza: 'bucuros', t: 'Eu l-aș desena cu o coadă pufoasă și cu o fundă roșie!' },
  { c: 'B', poza: 'arata', t: 'Ar fi frumos, dar textul nu spune nimic despre coadă sau fundă. Când spunem cum arată un personaj, folosim doar ce scrie în text.', s: { obiecte: lumina('r0') } },
  { c: 'B', poza: 'arata', t: 'Dar cum este Fulg? Textul nu ne spune direct, așa că adunăm indicii. Primul indiciu sunt faptele: s-a oprit din întrecere ca s-o salveze pe Oaca. Asta arată că e săritor.', s: { obiecte: PRIMELE(1) } },
  { c: 'B', poza: 'arata', t: 'Al doilea indiciu sunt vorbele lui. Fulg spune mereu: Eu sunt cel mai iute din pădure! Cine vorbește așa despre el însuși este lăudăros.', s: { obiecte: PRIMELE(2) } },
  { c: 'B', q: { text: 'Ce vorbe arată că Fulg este lăudăros?', rostit: null, var: ['Eu sunt cel mai iute!', 'Nu-i nimic!', 'Un prieten e mai prețios.'], corect: 'Eu sunt cel mai iute!', bine: 'Bravo! Fulg se laudă că el e cel mai iute. Vorbele lui ne arată că e lăudăros.', rau: 'Nu-i nimic și Un prieten e mai prețios arată un suflet bun. Lauda este: Eu sunt cel mai iute!' }, s: { obiecte: lumina(['r1', 'r5']) } },
  { c: 'B', poza: 'arata', t: 'Al treilea indiciu este ce spun alții despre el. Ariciul zice: Fulg se laudă, dar are suflet bun.', s: { obiecte: INDICII } },
  { c: 'C', poza: 'gandeste', t: 'Deci Fulg e și lăudăros, și bun? Se poate amândouă?' },
  { c: 'B', poza: 'arata', t: 'Se poate! Ca oamenii adevărați, un personaj are mai multe trăsături. Fulg se laudă, dar la nevoie își ajută prietenii. Iar faptele contează cel mai mult.', s: { obiecte: cu(INDICII, ['t0', 't1', 't2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Oaca a oftat: Ai pierdut din cauza mea! Ce simte ea?', rostit: null, var: ['îi pare rău', 'e veselă', 'e furioasă'], corect: 'îi pare rău', bine: 'Corect! Oaca oftează, pentru că îi pare rău că Fulg a pierdut din cauza ei.', rau: 'Cine oftează și spune din cauza mea nu e vesel. Broscuței îi pare rău.' }, s: { obiecte: lumina('r4') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cum arată un personaj nu ne spune cum este. Un personaj frumos se poate purta urât. Unul care nu arată bine poate avea un suflet minunat.', s: { obiecte: [{ k: 'pr', e: '👸', x: 312, y: 90, m: 100 }, { k: 'p1', w: 'era frumoasă', l: 'cum arată', box: true, bg: ALBASTRU, m: 26, x: 170, y: 270 }, { k: 'p2', w: 'nu mulțumea nimănui', l: 'cum este', box: true, bg: ROZ, m: 26, x: 454, y: 270 }] } },
  { c: 'B', q: { text: 'Prințesa era frumoasă, dar nu mulțumea nimănui. Cum era ea?', rostit: null, var: ['nepoliticoasă', 'politicoasă', 'harnică'], corect: 'nepoliticoasă', bine: 'Bravo! Frumusețea ne spune cum arată. Purtarea ei arată că era nepoliticoasă.', rau: 'Cine nu mulțumește nimănui nu e politicos, oricât de frumos ar fi. Prințesa era nepoliticoasă.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu inventăm trăsături. Spunem una doar dacă avem o dovadă în text. Fulg este săritor, pentru că a salvat-o pe Oaca.', s: { obiecte: DOVADA } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, o întâmplare nouă. Toma a găsit un portofel pe o bancă din parc. A alergat după doamna care îl pierduse și i l-a dat înapoi.', s: { obiecte: TOMA } },
  { c: 'B', q: { text: 'Cum este Toma?', rostit: null, var: ['cinstit', 'lacom', 'lăudăros'], corect: 'cinstit', bine: 'Corect! A dat înapoi ce nu era al lui. Fapta lui arată că este cinstit.', rau: 'Toma nu a păstrat portofelul, ci l-a dat înapoi. Fapta arată că este cinstit.' }, s: { obiecte: cu(TOMA, ['m2', 'm3'], { lumina: true, bg: GALBEN }) } },
  { c: 'B', poza: 'arata', t: 'Putem spune și părerea noastră despre un personaj. O spunem cu o dovadă, după cuvintele pentru că. Îmi place Toma, pentru că a dat portofelul înapoi.', s: { obiecte: [{ k: 'tt', e: '🧒👛', x: 312, y: 100, m: 80 }, { k: 'd1', w: 'Îmi place Toma,', box: true, bg: VERDE, m: 26, x: 312, y: 230 }, { k: 'd2', w: 'pentru că a dat portofelul înapoi.', box: true, bg: GALBEN, m: 24, x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'Care părere are o dovadă?', rostit: null, var: ['Îmi place, pentru că ajută.', 'Îmi place și gata.', 'Nu știu ce să zic.'], corect: 'Îmi place, pentru că ajută.', bine: 'Bravo! După pentru că vine dovada: personajul ajută.', rau: 'O părere bună are o dovadă. Ea vine după pentru că: Îmi place, pentru că ajută.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum cunoaștem personajele unei povești.', s: { obiecte: [], card: { titlu: '⭐ Personajele', randuri: ['Personajele: oameni, animale, plante sau obiecte care fac și vorbesc.', 'Personajul principal: povestea e despre el. Celelalte sunt secundare.', 'Cum arată: ce vedem cu ochii, doar ce scrie în text.', 'Cum este: aflăm din fapte, din vorbe și din ce spun alții.', 'Părerea mea are o dovadă, după pentru că.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Faptele, vorbele și ce spun alții ne arată cum este personajul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cine sunt personajele unei povești?', null, 'cei care participă', ['cei care o citesc', 'cei care o desenează'], 'Personajele fac, vorbesc și simt în poveste.'),
    b('Cum se numește personajul despre care e povestea?', null, 'personajul principal', ['personaj secundar', 'autorul'], 'Povestea este mai ales despre el.'),
    b('Ce culoare avea blana lui Fulg?', null, 'albă', ['cenușie', 'maro'], 'Amintește-ți povestea Iepurașul Fulg.'),
    // mediu
    e('Ilinca a udat florile vecinei, cât timp vecina a fost plecată. Cum este Ilinca?', null, 'săritoare', ['leneșă', 'lăudăroasă'], 'Faptele ne arată cum este personajul.'),
    e('Motanul Mustăcilă avea blana dungată și mustăți lungi. Ce aflăm despre el?', null, 'cum arată', ['cum este', 'ce a făcut'], 'Blana și mustățile se văd cu ochii.'),
    e('Cocoșul striga toată ziua: Eu cânt cel mai frumos! Cum este cocoșul?', null, 'lăudăros', ['modest', 'fricos'], 'Vorbele unui personaj ne arată cum este.'),
    // de gândire
    e('Într-o poveste, un balaur vorbește cu un cavaler. Ce fel de personaj este balaurul?', null, 'imaginar', ['din viața reală', 'autorul'], 'Balaurii există doar în povești.'),
    e('Care propoziție spune părerea cu o dovadă?', null, 'Îmi place, pentru că e darnic.', ['Îmi place și gata.', 'Nu-mi place deloc.'], 'Dovada vine după cuvintele pentru că.'),
  ];
}
