// Istorie, clasa a IV-a (varianta Completă): Spațiul istoric și sursele istorice, pe larg. Când și unde; spațiul istoric
// (de la casă la continent, aproape sau departe); harta: titlu, legendă, punctele cardinale; harta istorică are în titlu un
// an sau o epocă (Țările Române în anul 1600: Transilvania la mijloc, Moldova la est, Țara Românească la sud). Sursele
// istorice: scrise (scrisoarea lui Neacșu din Câmpulung, 1521, cu litere chirilice), nescrise sau materiale (arheologul),
// orale (amintiri, legende, cântece), în imagini (Columna lui Traian); exersăm: sortăm cutia cu amintiri a bunicilor (o
// monedă e obiect, dar are și scris), întrebările puse unei surse (cine, când, unde, de ce); capcane: nu tot ce scrie e
// adevărat (comparăm sursele), legenda nu e dovadă (legenda lui Dragoș), un film de azi nu e sursă din vremea dacilor,
// obiectul scos din pământ fără arheolog își pierde povestea; aplicăm: muzeul, arhiva, biblioteca (Muzeul Național de
// Istorie a României – tezaurul de la Pietroasele; Muzeul Satului), purtarea în muzeu, o mică expoziție a clasei.
// Harta este o schiță simplificată. Varianta De bază: cl4-surse-istorice. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-surse-istorice-complet', baza: 'cl4-surse-istorice', titlu: 'Spațiul istoric și sursele istorice', icon: '🗺️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-spatiul-surse-istorice'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 15, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const pol = (p, fill, lum = false) => `<polygon points="${p}" fill="${fill}" stroke="${lum ? '#dc2626' : '#ffffff'}" stroke-width="${lum ? 5 : 3}" stroke-linejoin="round"/>`;

// schița hărții Țărilor Române în anul 1600 (fără Dobrogea, aflată atunci sub stăpânire otomană); lum = ținutul evidențiat
const harta = (lum = '') => ({
  k: 'harta', x: 215, y: 205, m: 400, h: 330,
  img: svg(`${pol('70,70 205,45 255,95 245,180 175,210 85,190 45,130', '#fde68a', lum === 'T')}${pol('255,35 335,25 365,125 345,205 285,215 245,180 255,95', '#bbf7d0', lum === 'M')}${pol('85,190 175,210 245,180 285,215 300,255 200,282 95,262', '#bfdbfe', lum === 'R')}${pol('364,198 400,180 400,330 334,330 360,282', '#60a5fa')}<polyline points="95,266 200,288 302,262 304,220 348,210" fill="none" stroke="#2563eb" stroke-width="4"/>${txt(150, 125, 'Transilvania')}${txt(305, 130, 'Moldova')}${txt(180, 240, 'Țara Românească')}${txt(380, 300, 'Marea', 11, '#ffffff')}${txt(380, 314, 'Neagră', 11, '#ffffff')}${txt(160, 312, 'Dunărea', 12, '#bfdbfe')}${txt(22, 28, 'N', 18, '#ffffff')}<polygon points="22,34 14,58 30,58" fill="#ffffff"/>`, 400, 330),
});
const TITLU = et('ht', 'Titlu: Țările Române în anul 1600', 470, 40, '#ffffff', 15);
const ELEMENTE = [TITLU, et('he1', 'legenda: culori, semne', 520, 110, '#fffbea', 15), et('he2', 'roza vânturilor: N, S, E, V', 520, 160, '#fffbea', 15), et('he3', 'linia albastră: Dunărea', 520, 210, '#fffbea', 15)];

const START = [ob('s1', '📦', 'cutia din pod', 312, 120, 110), ob('s2', '📷', 'fotografii', 140, 260, 70), ob('s3', '✉️', 'o scrisoare', 312, 260, 70), ob('s4', '🪙', 'o monedă', 484, 260, 70)];
const CU = [ob('c1', '⏳', 'CÂND? timpul istoric', 200, 150, 100), ob('c2', '🗺️', 'UNDE? spațiul istoric', 430, 150, 100), et('c3', 'și DE UNDE ȘTIM? sursele', 312, 300, '#fde68a', 22)];
const SPATII = [ob('p1', '🏠', 'casa', 80, 150, 64), ob('p2', '🏘️', 'satul, orașul', 200, 150, 64), ob('p3', '🏰', 'cetatea', 320, 150, 64), ob('p4', '🇷🇴', 'țara', 430, 150, 64), ob('p5', '🌍', 'continentul', 545, 150, 64), et('p6', 'spațiul istoric: de aproape până departe', 312, 290, '#bbf7d0', 19)];
const SCRISE = [ob('w1', '✉️', 'scrisori', 90, 120, 64), ob('w2', '📜', 'acte', 200, 120, 64), ob('w3', '📖', 'cronici', 310, 120, 64), ob('w4', '🪨', 'inscripții', 420, 120, 64), ob('w5', '📰', 'ziare', 535, 120, 64), et('w6', 'SURSE SCRISE: scrise de mână, săpate sau tipărite', 312, 280, '#fde68a', 18)];
const NEACSU = [ob('n1', '📜', 'Neacșu, Câmpulung, 1521', 160, 130, 110), { k: 'n2', w: '➜', x: 312, y: 130, m: 40, c: '#86efac' }, ob('n3', '🏰', 'judele Brașovului', 460, 130, 90), et('n4', 'litere chirilice, limba română', 312, 280, '#fde68a', 19)];
const NESCRISE = [ob('o1', '🏺', 'vase', 90, 120, 64), ob('o2', '🪓', 'unelte', 200, 120, 64), ob('o3', '💍', 'podoabe', 310, 120, 64), ob('o4', '🏠', 'case', 420, 120, 64), ob('o5', '⛪', 'biserici', 535, 120, 64), et('o6', 'SURSE NESCRISE (materiale)', 312, 280, '#bbf7d0', 20)];
const ORALE = [ob('a1', '👵', 'amintiri', 110, 120, 72), ob('a2', '🐂', 'legende', 230, 120, 72), ob('a3', '🎶', 'cântece', 350, 120, 72), ob('a4', '🖼️', 'picturi', 460, 120, 72), ob('a5', '📷', 'fotografii', 560, 120, 72), et('a6', 'ORALE', 230, 280, '#bfdbfe', 22), et('a7', 'ÎN IMAGINI', 510, 280, '#fecaca', 22)];
const COLUMNA = [ob('cl1', '🏛️', 'Columna lui Traian, Roma', 170, 140, 110), ob('cl2', '🖼️', 'peste 100 de scene', 460, 140, 90), et('cl3', 'o copie: la Muzeul Național de Istorie, București', 312, 300, '#fffbea', 17)];
const SORTARE = [
  et('so1', 'scrisoarea → scrisă', 170, 80, '#fde68a', 19), et('so2', 'moneda → nescrisă', 450, 80, '#bbf7d0', 19),
  et('so3', 'fotografia → în imagini', 170, 170, '#fecaca', 19), et('so4', 'povestea bunicii → orală', 450, 170, '#bfdbfe', 19),
];
const INTREBARI = [et('i1', 'CINE a făcut-o? Neacșu', 312, 60, '#fffbea', 20), et('i2', 'CÂND? în 1521', 312, 125, '#fffbea', 20), et('i3', 'UNDE? la Câmpulung', 312, 190, '#fffbea', 20), et('i4', 'DE CE? ca să avertizeze Brașovul', 312, 255, '#fffbea', 20)];
const COMPAR = [ob('k1', '📜', 'cronica A', 150, 140, 90), ob('k2', '📜', 'cronica B', 312, 140, 90), ob('k3', '🏺', 'urme pe teren', 474, 140, 90), et('k4', 'comparăm sursele', 312, 290, '#fde68a', 22)];
const LEGENDA = [ob('lg1', '🐂', 'zimbrul din legendă', 200, 140, 100), ob('lg2', '🌲', 'Moldova', 430, 140, 100), et('lg3', 'legenda: ce credeau oamenii, nu o dovadă', 312, 300, '#fecaca', 19)];
const FILM = [ob('f1', '🎬', 'film de azi', 200, 140, 100), ob('f2', '🏺', 'vas dacic', 430, 140, 100), et('f3', 'sursa vine din vremea întâmplării', 312, 300, '#bbf7d0', 19)];
const GASIT = [ob('g1', '🏺', 'obiect găsit', 90, 140, 80), ob('g2', '✋', 'nu-l scot', 240, 140, 80), ob('g3', '🧑‍🏫', 'un adult', 390, 140, 80), ob('g4', '🏛️', 'primăria, muzeul', 540, 140, 80)];
const PASTRARE = [ob('u1', '🏛️', 'muzeul: obiecte', 110, 140, 100), ob('u2', '🗄️', 'arhiva: documente', 312, 140, 100), ob('u3', '📚', 'biblioteca: cărți', 514, 140, 100)];
const MUZEE = [ob('m1', '🐔', 'Cloșca cu puii de aur', 170, 140, 100), ob('m2', '🏡', 'Muzeul Satului', 450, 140, 100), et('m3', 'tezaurul de la Pietroasele, județul Buzău', 312, 300, '#fffbea', 18)];
const REGULI = [ob('r1', '👀', 'privim', 90, 140, 70), ob('r2', '🏷️', 'citim', 240, 140, 70), ob('r3', '🤫', 'vorbim încet', 390, 140, 70), ob('r4', '🚫', 'nu atingem', 540, 140, 70)];
const EXPOZITIE = [ob('x1', '🎤', 'întrebăm', 90, 140, 80), ob('x2', '📷', 'fotografiem', 240, 140, 80), ob('x3', '📝', 'notăm', 390, 140, 80), ob('x4', '🖼️', 'expunem', 540, 140, 80), et('x5', 'expoziția clasei: când? unde? cine?', 312, 290, '#fde68a', 19)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi deschidem cutia cu indicii a istoricului. Aflăm cum găsim pe hartă locul unei întâmplări și cum citim urmele lăsate de oamenii din trecut.' },
  { c: 'C', poza: 'gandeste', t: 'În podul bunicilor e o cutie cu fotografii vechi, o scrisoare îngălbenită și o monedă ciudată. Sunt comori?', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Pentru un istoric, da! Fiecare dintre ele este o sursă istorică, adică o mărturie despre trecut. Din ele aflăm cum arătau oamenii, ce își scriau și ce cumpărau.', s: { obiecte: cu(START, ['s2', 's3', 's4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Despre orice întâmplare, istoricul întreabă: când s-a petrecut, unde s-a petrecut și de unde știm. Când este timpul istoric, unde este spațiul istoric, iar răspunsul la de unde știm îl dau sursele.', s: { obiecte: CU } },
  { c: 'B', q: { text: 'Ce este o sursă istorică?', var: ['o mărturie despre trecut', 'o poveste inventată azi', 'prognoza meteo'], corect: 'o mărturie despre trecut', bine: 'Corect! Tot ce a rămas din trecut și ne ajută să-l cunoaștem este o sursă istorică.', rau: 'O sursă istorică este o mărturie despre trecut: un document, un obiect, o amintire, o fotografie.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Spațiul istoric este locul în care s-au petrecut întâmplările. Poate fi mic, ca o casă sau un sat, ori foarte mare, ca o țară sau un continent. Îl putem căuta aproape, în localitatea noastră, sau departe.', s: { obiecte: SPATII } },
  { c: 'B', poza: 'arata', t: 'Ca să arătăm spațiul istoric, folosim harta. Ea are un titlu, care spune ce arată, o legendă, care explică semnele și culorile, și roza vânturilor, care arată punctele cardinale: nordul sus, sudul jos, estul la dreapta, vestul la stânga.', s: { obiecte: [harta(), ...ELEMENTE] } },
  { c: 'B', poza: 'arata', t: 'Harta istorică arată un loc așa cum era la un moment din trecut. De aceea, titlul ei are aproape mereu un an sau o epocă. Aceasta arată Țările Române în anul o mie șase sute: Transilvania, Moldova și Țara Românească.', s: { obiecte: [harta(), TITLU] } },
  { c: 'B', poza: 'arata', t: 'Primul exemplu: în anul o mie șase sute, Mihai Viteazul a ajuns domn al tuturor celor trei țări. Pe hartă, Transilvania este la mijloc și spre vest, Moldova este la est de ea, iar Țara Românească, la sud, până la Dunăre.', s: { obiecte: [harta('T'), TITLU, et('hm', 'Mihai Viteazul, 1600:', 520, 250, '#fde68a', 15), et('hm2', 'domn al celor trei țări', 520, 290, '#fde68a', 15)] } },
  { c: 'B', q: { text: 'Pe hartă, în ce parte a Transilvaniei se află Moldova?', var: ['la est', 'la vest', 'la sud'], corect: 'la est', bine: 'Corect! Moldova este în dreapta Transilvaniei, iar dreapta, pe hartă, înseamnă est.', rau: 'Pe hartă, dreapta înseamnă est. Moldova este în dreapta Transilvaniei, deci la est de ea.' }, s: { obiecte: [harta('M'), TITLU] } },
  { c: 'B', poza: 'arata', t: 'Acum, sursele. Istoricii le împart în mai multe grupe. Sursele scrise sunt tot ce a fost scris de mână, săpat în piatră sau tipărit: scrisori, acte, cronici, inscripții, ziare.', s: { obiecte: SCRISE } },
  { c: 'B', poza: 'arata', t: 'Al doilea exemplu: cea mai veche sursă scrisă în limba română care s-a păstrat este scrisoarea lui Neacșu din Câmpulung, din anul o mie cinci sute douăzeci și unu. Era scrisă cu litere chirilice, alfabetul folosit atunci la noi. Neacșu îl anunța pe judele Brașovului că se apropie o armată turcească.', s: { obiecte: NEACSU } },
  { c: 'B', poza: 'arata', t: 'Sursele nescrise, numite și materiale, sunt obiectele și construcțiile rămase din trecut: vase, unelte, podoabe, case, biserici, cetăți. Multe dintre ele le scoate la iveală arheologul, pe șantierul arheologic.', s: { obiecte: NESCRISE } },
  { c: 'B', poza: 'arata', t: 'Sursele orale sunt amintirile, legendele și cântecele transmise din gură în gură. Sursele în imagini sunt picturile, fotografiile, filmele vechi și chiar hărțile vechi.', s: { obiecte: ORALE } },
  { c: 'B', q: { text: 'Un ulcior dacic găsit la o săpătură este o sursă:', var: ['nescrisă', 'scrisă', 'orală'], corect: 'nescrisă', bine: 'Bravo! Ulciorul este un obiect, deci o sursă nescrisă, adică materială.', rau: 'Ulciorul nu este un text și nici o povestire, ci un obiect. Obiectele sunt surse nescrise, numite și materiale.' }, s: { obiecte: cu(NESCRISE, 'o1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O sursă în imagini foarte cunoscută este Columna lui Traian, ridicată la Roma după cucerirea Daciei. Pe ea sunt sculptate în piatră peste o sută de scene cu războaiele dintre daci și romani. O copie a scenelor se află la Muzeul Național de Istorie a României, din București.', s: { obiecte: COLUMNA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum sortezi tu indiciile din cutia bunicilor: scrisoarea, moneda, fotografia și povestea bunicii despre școala ei de demult.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Scrisoarea e sursă scrisă, moneda e sursă nescrisă, fotografia e o sursă în imagini, iar povestea bunicii e o sursă orală!', s: { obiecte: SORTARE } },
  { c: 'B', poza: 'bucuros', t: 'Perfect, ca un istoric adevărat! Uită-te însă la monedă: pe multe monede scrie un an sau un nume. Deci un obiect poate purta și scris. Grupele ne ajută să ordonăm sursele, dar nu sunt cutii închise.', s: { obiecte: cu(SORTARE, 'so2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce putem afla dintr-o fotografie a clasei bunicii?', var: ['cum arăta o clasă atunci', 'ce notă va lua bunica', 'cum va arăta școala'], corect: 'cum arăta o clasă atunci', bine: 'Corect! Vedem băncile, hainele elevilor, tabla. Fotografia ne arată trecutul, nu viitorul.', rau: 'O fotografie veche păstrează o clipă din trecut. Din ea aflăm cum arăta o clasă pe vremea bunicii.' } },
  { c: 'B', poza: 'arata', t: 'Unei surse îi punem patru întrebări: cine a făcut-o, când, unde și de ce. La scrisoarea lui Neacșu știm toate răspunsurile. De aceea este o sursă atât de prețioasă.', s: { obiecte: INTREBARI } },
  { c: 'B', q: { text: 'Care întrebare NU ne ajută să cercetăm o sursă?', rostit: 'Care întrebare nu ne ajută să cercetăm o sursă?', var: ['ce culoare îmi place?', 'cine a scris-o?', 'când a fost făcută?'], corect: 'ce culoare îmi place?', bine: 'Bravo! Ce ne place nouă nu spune nimic despre sursă. Întrebăm cine, când, unde și de ce.', rau: 'Întrebările bune sunt despre sursă: cine a făcut-o, când, unde și de ce. Culoarea preferată a noastră nu ne ajută.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu tot ce scrie într-o sursă este adevărat. Cel care a scris putea să greșească, să exagereze sau să-și laude prea mult domnul. De aceea, istoricii compară mai multe surse despre aceeași întâmplare.', s: { obiecte: COMPAR } },
  { c: 'B', q: { text: 'Două cronici povestesc diferit aceeași bătălie. Ce face istoricul?', var: ['caută și alte surse', 'o alege pe cea frumoasă', 'renunță la amândouă'], corect: 'caută și alte surse', bine: 'Corect! Mai citește alte documente, se uită la obiectele găsite pe teren și apoi trage o concluzie.', rau: 'Istoricul nu alege după gust. Caută și alte surse, scrise sau nescrise, și le compară.' }, s: { obiecte: cu(COMPAR, 'k3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: legenda este o sursă orală frumoasă, dar nu este o dovadă. Legenda lui Dragoș, care a urmărit un zimbru până pe pământul Moldovei, ne spune ce credeau oamenii despre începuturile țării, nu exact ce s-a întâmplat.', s: { obiecte: LEGENDA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un film sau un desen animat despre daci nu este o sursă din vremea dacilor. A fost făcut azi, de oameni care au citit sursele. O sursă vine din vremea întâmplării sau de la cineva care a trăit-o.', s: { obiecte: FILM } },
  { c: 'B', q: { text: 'Un desen animat nou despre Decebal este:', var: ['o poveste de azi', 'o sursă din vremea dacilor', 'un document vechi'], corect: 'o poveste de azi', bine: 'Bravo! E făcut în zilele noastre. Poate fi frumos, dar nu e o mărturie din vremea lui Decebal.', rau: 'Desenul animat a fost făcut azi, nu pe vremea dacilor. Este o poveste de azi, nu o sursă din acea vreme.' }, s: { obiecte: cu(FILM, 'f1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: un obiect vechi scos din pământ de oricine își pierde jumătate din poveste. Locul exact, adâncimea și ce era lângă el îi spun arheologului foarte multe. Dacă găsești ceva vechi, nu-l scoți singur: anunți un adult, iar el anunță primăria sau muzeul.', s: { obiecte: GASIT } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Unde se păstrează sursele? Obiectele stau în muzee, documentele în arhive, iar cărțile vechi în biblioteci. Aproape fiecare județ are un muzeu de istorie, iar la București este Muzeul Național de Istorie a României.', s: { obiecte: PASTRARE } },
  { c: 'B', poza: 'arata', t: 'Acolo se păstrează tezaurul de la Pietroasele, găsit în județul Buzău, căruia oamenii îi spun Cloșca cu puii de aur. Iar la Muzeul Satului, tot din București, poți intra în case țărănești adevărate, aduse din toată țara.', s: { obiecte: MUZEE } },
  { c: 'B', q: { text: 'Ce facem într-un muzeu?', var: ['citim etichetele', 'atingem exponatele', 'alergăm printre vitrine'], corect: 'citim etichetele', bine: 'Corect! Eticheta ne spune ce este obiectul, de când este și unde a fost găsit.', rau: 'Exponatele sunt fragile și unice, așa că nu le atingem și nu alergăm. Privim atent și citim etichetele.' }, s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Și tu poți aduna surse din comunitatea ta. Întreabă-i pe bunici cum era în copilăria lor, fotografiază o casă veche sau monumentul eroilor din localitate și notează când și unde ai făcut fotografia. Din toate, clasa poate face o mică expoziție.', s: { obiecte: EXPOZITIE } },
  { c: 'C', poza: 'bucuros', t: 'Atunci și cutia bunicilor poate ajunge în expoziția clasei, cu o etichetă pentru fiecare obiect!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte uneltele istoricului.', s: { obiecte: [], card: { titlu: '⭐ Spațiul istoric și sursele', randuri: ['Spațiul istoric: locul întâmplării; îl găsim pe hartă.', 'Harta: titlu, legendă, punctele cardinale.', 'Surse scrise, nescrise, orale și în imagini.', 'Comparăm sursele; legenda nu este o dovadă.', 'Muzeul păstrează obiecte, arhiva, documente.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Sursele istorice: scrise, nescrise (materiale), orale și în imagini.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('O inscripție săpată în piatră este o sursă:', null, 'scrisă', ['orală', 'nescrisă'], 'Tot ce a fost scris, săpat sau tipărit este sursă scrisă.'),
    b('Unde se păstrează, mai ales, documentele vechi?', null, 'în arhive', ['în grădini', 'în piețe'], 'Arhivele păstrează documentele, muzeele, obiectele.'),
    b('Pe hartă, vestul este:', null, 'la stânga', ['la dreapta', 'jos'], 'Nordul sus, sudul jos, estul la dreapta, vestul la stânga.'),
    // mediu
    e('Ce explică legenda unei hărți?', null, 'semnele și culorile', ['vremea de mâine', 'cine a desenat-o'], 'Legenda hărții spune ce înseamnă fiecare semn și fiecare culoare.'),
    e('Columna lui Traian este, mai ales, o sursă:', null, 'în imagini', ['orală', 'făcută azi'], 'Pe Columnă sunt sculptate scene cu războaiele dintre daci și romani.'),
    e('Cântecele și poveștile spuse din gură în gură sunt surse:', null, 'orale', ['scrise', 'materiale'], 'Ce se transmite prin viu grai este sursă orală.'),
    // de gândire
    e('Un cronicar își laudă mult domnul. Ce facem?', null, 'comparăm cu alte surse', ['credem tot', 'rupem cronica'], 'Un autor poate exagera. Istoricii compară mai multe surse.'),
    e('Găsești în grădină un vas foarte vechi. Ce faci?', null, 'anunț un adult', ['îl scot și îl spăl', 'îl ascund'], 'Locul exact al obiectului contează. Un adult anunță primăria sau muzeul.'),
  ];
}
