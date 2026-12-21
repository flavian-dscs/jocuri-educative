// Istorie, clasa a IV-a (varianta Integrală): Spațiul istoric și sursele istorice — toată lecția de la școală, spusă concis.
// Ce știm deja: timpul istoric (când?); acum: unde? și de unde știm? Spațiul istoric (de la casă la continent); harta:
// titlu, legendă, punctele cardinale, scara; harta istorică are în titlu un an sau o epocă (Țările Române în anul 1600);
// atlasul istoric. Sursele istorice: scrise (scrisori, acte domnești, cronici – Grigore Ureche, inscripții, ziare;
// scrisoarea lui Neacșu din Câmpulung, 1521, cu litere chirilice), nescrise sau materiale (obiecte, construcții,
// arheologul și săpăturile), orale (amintiri, legende, cântece), în imagini (picturi, fotografii, Columna lui Traian).
// Cum cercetăm o sursă: cine? când? unde? de ce?; sortăm cutia bunicilor. Unde se păstrează: muzeu, arhivă, bibliotecă
// (Muzeul Național de Istorie a României – tezaurul de la Pietroasele; Muzeul Satului), purtarea în muzeu. Capcane:
// comparăm sursele, legenda nu e dovadă, filmul de azi nu e sursă din trecut, obiectul găsit îl anunțăm.
// Harta este o schiță simplificată. Varianta De bază: cl4-surse-istorice. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-surse-istorice-integral', baza: 'cl4-surse-istorice', titlu: 'Spațiul istoric și sursele istorice', icon: '🗺️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-spatiul-surse-istorice'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Spațiul istoric și harta', 'Sursele scrise', 'Surse nescrise, orale, în imagini', 'Cum cercetăm o sursă', 'Unde se păstrează sursele', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 15, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const pol = (p, fill, lum = false) => `<polygon points="${p}" fill="${fill}" stroke="${lum ? '#dc2626' : '#ffffff'}" stroke-width="${lum ? 5 : 3}" stroke-linejoin="round"/>`;

// schița hărții Țărilor Române în anul 1600 (fără Dobrogea, aflată atunci sub stăpânire otomană); lum = ținutul evidențiat
const harta = (lum = '') => ({
  k: 'harta', x: 215, y: 205, m: 400, h: 330,
  img: svg(`${pol('70,70 205,45 255,95 245,180 175,210 85,190 45,130', '#fde68a', lum === 'T')}${pol('255,35 335,25 365,125 345,205 285,215 245,180 255,95', '#bbf7d0', lum === 'M')}${pol('85,190 175,210 245,180 285,215 300,255 200,282 95,262', '#bfdbfe', lum === 'R')}${pol('364,198 400,180 400,330 334,330 360,282', '#60a5fa')}<polyline points="95,266 200,288 302,262 304,220 348,210" fill="none" stroke="#2563eb" stroke-width="4"/>${txt(150, 125, 'Transilvania')}${txt(305, 130, 'Moldova')}${txt(180, 240, 'Țara Românească')}${txt(380, 300, 'Marea', 11, '#ffffff')}${txt(380, 314, 'Neagră', 11, '#ffffff')}${txt(160, 312, 'Dunărea', 12, '#bfdbfe')}${txt(22, 28, 'N', 18, '#ffffff')}<polygon points="22,34 14,58 30,58" fill="#ffffff"/>`, 400, 330),
});
const TITLU = et('ht', 'Titlu: Țările Române în anul 1600', 470, 40, '#ffffff', 15);
const ELEMENTE = [TITLU, et('he1', 'legenda: culori, semne', 520, 110, '#fffbea', 15), et('he2', 'roza vânturilor: N, S, E, V', 520, 160, '#fffbea', 15), et('he3', 'scara: cât s-a micșorat', 520, 210, '#fffbea', 15), et('he4', 'linia albastră: Dunărea', 520, 260, '#fffbea', 15)];

// Pornim, Ce știm deja
const START = [ob('s1', '📦', 'cutia din pod', 312, 120, 110), ob('s2', '📷', 'fotografii', 140, 260, 70), ob('s3', '✉️', 'o scrisoare', 312, 260, 70), ob('s4', '🪙', 'o monedă', 484, 260, 70)];
const CU = [ob('c1', '⏳', 'CÂND? timpul istoric', 130, 140, 90), ob('c2', '🗺️', 'UNDE? spațiul istoric', 312, 140, 90), ob('c3', '🔎', 'DE UNDE ȘTIM? sursele', 494, 140, 90), et('c4', 'azi: UNDE? și DE UNDE ȘTIM?', 312, 300, '#fde68a', 21)];

// Spațiul istoric
const SPATII = [ob('p1', '🏠', 'casa', 80, 150, 64), ob('p2', '🏘️', 'satul, orașul', 200, 150, 64), ob('p3', '🏰', 'cetatea', 320, 150, 64), ob('p4', '🇷🇴', 'țara', 430, 150, 64), ob('p5', '🌍', 'continentul', 545, 150, 64), et('p6', 'SPAȚIUL ISTORIC: locul în care s-a petrecut întâmplarea', 312, 290, '#bbf7d0', 17)];

// Sursele scrise
const SCRISE = [ob('w1', '✉️', 'scrisori', 90, 120, 64), ob('w2', '📜', 'acte', 200, 120, 64), ob('w3', '📖', 'cronici', 310, 120, 64), ob('w4', '🪨', 'inscripții', 420, 120, 64), ob('w5', '📰', 'ziare', 535, 120, 64), et('w6', 'SURSE SCRISE: scrise de mână, săpate sau tipărite', 312, 280, '#fde68a', 18)];
const NEACSU = [ob('n1', '📜', 'Neacșu, Câmpulung, 1521', 160, 130, 110), { k: 'n2', w: '➜', x: 312, y: 130, m: 40, c: '#86efac' }, ob('n3', '🏰', 'judele Brașovului', 460, 130, 90), et('n4', 'litere chirilice, limba română', 312, 280, '#fde68a', 19)];
const CRONICA = [ob('cr1', '✍️', 'cronicarul', 170, 130, 100), ob('cr2', '📖', 'cronica', 450, 130, 100), et('cr3', 'CRONICA: povestea anilor, scrisă în ordine', 312, 270, '#fde68a', 18), et('cr4', 'Grigore Ureche: Letopisețul Țării Moldovei', 312, 320, '#fffbea', 17)];

// Celelalte surse
const NESCRISE = [ob('o1', '🏺', 'vase', 90, 120, 64), ob('o2', '🪓', 'unelte', 200, 120, 64), ob('o3', '🪙', 'monede', 310, 120, 64), ob('o4', '💍', 'podoabe', 420, 120, 64), ob('o5', '🏰', 'cetăți', 535, 120, 64), et('o6', 'SURSE NESCRISE (materiale): obiecte și construcții', 312, 280, '#bbf7d0', 18)];
const ARHEOLOG = [ob('ar1', '⛏️', 'săpătura arheologică', 170, 130, 100), ob('ar2', '🖌️', 'curăță cu pensula', 450, 130, 100), et('ar3', 'ARHEOLOGUL: cercetează urmele din pământ', 312, 290, '#bbf7d0', 19)];
const ORALE = [ob('a1', '👵', 'amintiri', 110, 120, 72), ob('a2', '🐂', 'legende', 230, 120, 72), ob('a3', '🎶', 'cântece', 350, 120, 72), ob('a4', '🖼️', 'picturi', 460, 120, 72), ob('a5', '📷', 'fotografii', 560, 120, 72), et('a6', 'ORALE', 230, 280, '#bfdbfe', 22), et('a7', 'ÎN IMAGINI', 510, 280, '#fecaca', 22)];
const COLUMNA = [ob('cl1', '🏛️', 'Columna lui Traian, Roma', 170, 140, 110), ob('cl2', '🖼️', 'scene sculptate în piatră', 460, 140, 90), et('cl3', 'daci și romani, acum aproape 2 000 de ani', 312, 300, '#fffbea', 17)];

// Cum cercetăm
const INTREBARI = [et('i1', 'CINE a făcut-o? Neacșu', 312, 60, '#fffbea', 20), et('i2', 'CÂND? în 1521', 312, 125, '#fffbea', 20), et('i3', 'UNDE? la Câmpulung', 312, 190, '#fffbea', 20), et('i4', 'DE CE? ca să anunțe Brașovul', 312, 255, '#fffbea', 20)];
const SORTARE = [
  et('so1', 'scrisoarea → scrisă', 170, 80, '#fde68a', 19), et('so2', 'moneda → nescrisă', 450, 80, '#bbf7d0', 19),
  et('so3', 'fotografia → în imagini', 170, 170, '#fecaca', 19), et('so4', 'povestea bunicii → orală', 450, 170, '#bfdbfe', 19),
  et('so5', 'pe monedă scrie un an: obiect cu scris', 312, 280, '#fffbea', 17),
];

// Unde se păstrează
const PASTRARE = [ob('u1', '🏛️', 'muzeul: obiecte', 110, 140, 100), ob('u2', '🗄️', 'arhiva: documente', 312, 140, 100), ob('u3', '📚', 'biblioteca: cărți', 514, 140, 100)];
const MUZEE = [ob('m1', '🐔', 'Cloșca cu puii de aur', 170, 140, 100), ob('m2', '🏡', 'Muzeul Satului', 450, 140, 100), et('m3', 'tezaurul de la Pietroasele, județul Buzău', 312, 300, '#fffbea', 18)];
const REGULI = [ob('r1', '👀', 'privim', 90, 140, 70), ob('r2', '🏷️', 'citim eticheta', 240, 140, 70), ob('r3', '🤫', 'vorbim încet', 390, 140, 70), ob('r4', '🚫', 'nu atingem', 540, 140, 70)];

// Capcane
const COMPAR = [ob('k1', '📜', 'cronica A', 150, 140, 90), ob('k2', '📜', 'cronica B', 312, 140, 90), ob('k3', '🏺', 'urme pe teren', 474, 140, 90), et('k4', 'comparăm sursele', 312, 290, '#fde68a', 22)];
const LEGENDA = [ob('lg1', '🐂', 'zimbrul din legendă', 200, 140, 100), ob('lg2', '🌲', 'Moldova', 430, 140, 100), et('lg3', 'legenda: ce credeau oamenii, nu o dovadă', 312, 300, '#fecaca', 19)];
const FILM = [ob('f1', '🎬', 'film de azi', 200, 140, 100), ob('f2', '🏺', 'vas dacic', 430, 140, 100), et('f3', 'sursa vine din vremea întâmplării', 312, 300, '#bbf7d0', 19)];
const GASIT = [ob('g1', '🏺', 'obiect găsit', 90, 140, 80), ob('g2', '✋', 'nu-l scot', 240, 140, 80), ob('g3', '🧑‍🏫', 'un adult', 390, 140, 80), ob('g4', '🏛️', 'primăria, muzeul', 540, 140, 80)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre spațiul istoric și sursele istorice: cum găsim locul unei întâmplări pe hartă și cum citim urmele lăsate de oamenii din trecut.' },
  { c: 'C', poza: 'gandeste', t: 'În podul bunicilor e o cutie cu fotografii vechi, o scrisoare îngălbenită și o monedă ciudată. Sunt comori?', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Pentru un istoric, da! Fiecare dintre ele este o sursă istorică, adică o mărturie despre trecut. Sursele se mai numesc și izvoare istorice. Din ele aflăm cum trăiau oamenii de demult.', s: { obiecte: cu(START, ['s2', 's3', 's4'], { lumina: true }) } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai învățat deja că istoricul întreabă, despre orice întâmplare, când s-a petrecut. Răspunsul ține de timpul istoric. Azi răspundem la celelalte două întrebări: unde s-a petrecut și de unde știm.', s: { obiecte: CU } },
  { c: 'B', q: { text: 'La ce întrebare răspunde spațiul istoric?', var: ['Unde s-a petrecut?', 'Când s-a petrecut?', 'Cât a costat?'], corect: 'Unde s-a petrecut?', bine: 'Corect! Timpul istoric spune când, iar spațiul istoric spune unde.', rau: 'Când ține de timpul istoric. Spațiul istoric răspunde la întrebarea: unde s-a petrecut?' }, s: { obiecte: cu(CU, 'c2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este o sursă istorică?', var: ['o mărturie despre trecut', 'o poveste inventată azi', 'prognoza meteo'], corect: 'o mărturie despre trecut', bine: 'Bravo! Tot ce a rămas din trecut și ne ajută să-l cunoaștem este o sursă istorică.', rau: 'O sursă istorică este o mărturie despre trecut: un document, un obiect, o amintire, o fotografie.' }, s: { obiecte: cu(CU, 'c3', { lumina: true }) } },

  // Spațiul istoric și harta
  { cap: 2, c: 'B', poza: 'arata', t: 'Spațiul istoric este locul în care s-au petrecut întâmplările. Poate fi mic, ca o casă, un sat sau o cetate, ori foarte mare, ca o țară sau un continent. Îl putem găsi aproape, în localitatea noastră, sau departe.', s: { obiecte: SPATII } },
  { c: 'B', poza: 'arata', t: 'Ca să arătăm spațiul istoric, folosim harta. Ea are un titlu, care spune ce arată, și o legendă, care explică semnele și culorile. Roza vânturilor arată punctele cardinale, iar scara arată de câte ori a fost micșorat locul pe hartă.', s: { obiecte: [harta(), ...ELEMENTE] } },
  { c: 'B', poza: 'arata', t: 'Pe hartă, nordul este sus, sudul jos, estul la dreapta, iar vestul la stânga.', s: { obiecte: [harta(), ...cu(ELEMENTE, 'he2', { lumina: true })] } },
  { c: 'B', q: { text: 'Ce explică legenda unei hărți?', var: ['semnele și culorile', 'cine a desenat-o', 'vremea de mâine'], corect: 'semnele și culorile', bine: 'Corect! Fără legendă, n-am ști ce înseamnă fiecare semn și fiecare culoare.', rau: 'Legenda hărții nu e o poveste. Ea explică ce înseamnă semnele și culorile de pe hartă.' }, s: { obiecte: [harta(), ...cu(ELEMENTE, 'he1', { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'Harta istorică arată un loc așa cum era la un moment din trecut. De aceea, titlul ei are aproape mereu un an sau o epocă. Aceasta arată Țările Române în anul o mie șase sute: Transilvania, Moldova și Țara Românească.', s: { obiecte: [harta(), TITLU] } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu seamănă cu harta României de azi?' },
  { c: 'B', poza: 'arata', t: 'Pentru că hotarele se schimbă de-a lungul timpului. Atunci erau trei țări, iar Dobrogea era sub stăpânire otomană. Pe hartă, Transilvania este la mijloc, Moldova la est de ea, iar Țara Românească la sud, până la Dunăre. Hărțile istorice sunt adunate în cărți numite atlase istorice.', s: { obiecte: [harta('T'), TITLU] } },
  { c: 'B', q: { text: 'Pe hartă, în ce parte a Transilvaniei se află Moldova?', var: ['la est', 'la vest', 'la sud'], corect: 'la est', bine: 'Corect! Moldova este în dreapta Transilvaniei, iar dreapta, pe hartă, înseamnă est.', rau: 'Pe hartă, dreapta înseamnă est. Moldova este în dreapta Transilvaniei, deci la est de ea.' }, s: { obiecte: [harta('M'), TITLU] } },

  // Sursele scrise
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, sursele. Istoricii le împart în mai multe grupe. Sursele scrise sunt tot ce a fost scris de mână, săpat în piatră sau tipărit: scrisori, acte ale domnilor, cronici, inscripții, cărți și ziare.', s: { obiecte: SCRISE } },
  { c: 'B', poza: 'arata', t: 'Cea mai veche scrisoare în limba română care s-a păstrat este scrisoarea lui Neacșu din Câmpulung, din anul o mie cinci sute douăzeci și unu. Era scrisă cu litere chirilice, alfabetul folosit atunci la noi. Neacșu îl anunța pe judele Brașovului că se apropie o oaste turcească.', s: { obiecte: NEACSU } },
  { c: 'B', q: { text: 'În ce limbă este scrisă scrisoarea lui Neacșu?', var: ['în limba română', 'în limba latină', 'în limba greacă'], corect: 'în limba română', bine: 'Bravo! De aceea este atât de prețioasă: e cea mai veche scrisoare păstrată în limba română.', rau: 'Scrisoarea lui Neacșu este în limba română, scrisă cu litere chirilice.' }, s: { obiecte: NEACSU } },
  { c: 'B', poza: 'arata', t: 'O altă sursă scrisă este cronica: o carte în care întâmplările unei țări sunt povestite an după an. Cel care o scrie se numește cronicar. Grigore Ureche a scris Letopisețul Țării Moldovei, o cronică despre domnii Moldovei.', s: { obiecte: CRONICA } },
  { c: 'B', q: { text: 'Care dintre acestea este o sursă scrisă?', var: ['o inscripție pe o piatră', 'un vas de lut', 'un cântec bătrânesc'], corect: 'o inscripție pe o piatră', bine: 'Corect! Inscripția are litere săpate în piatră, deci este o sursă scrisă.', rau: 'Vasul este un obiect, iar cântecul este o sursă orală. Inscripția are scris, deci este o sursă scrisă.' }, s: { obiecte: SCRISE } },

  // Surse nescrise, orale, în imagini
  { cap: 4, c: 'B', poza: 'arata', t: 'Sursele nescrise, numite și materiale, sunt obiectele și construcțiile rămase din trecut: vase, unelte, monede, podoabe, case, cetăți și biserici vechi.', s: { obiecte: NESCRISE } },
  { c: 'B', poza: 'arata', t: 'Multe dintre ele stau ascunse în pământ. Arheologul este cercetătorul care le scoate la iveală, cu mare grijă, pe un șantier numit săpătură arheologică. El notează exact unde a găsit fiecare obiect.', s: { obiecte: ARHEOLOG } },
  { c: 'B', q: { text: 'Un ulcior dacic găsit la o săpătură este o sursă:', var: ['nescrisă', 'scrisă', 'orală'], corect: 'nescrisă', bine: 'Bravo! Ulciorul este un obiect, deci o sursă nescrisă, adică materială.', rau: 'Ulciorul nu este un text și nici o povestire, ci un obiect. Obiectele sunt surse nescrise, numite și materiale.' }, s: { obiecte: cu(NESCRISE, 'o1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Sursele orale sunt amintirile, legendele, baladele și cântecele transmise din gură în gură, de la o generație la alta. Sursele în imagini sunt picturile, fotografiile și filmele vechi.', s: { obiecte: ORALE } },
  { c: 'B', poza: 'arata', t: 'O sursă în imagini foarte cunoscută este Columna lui Traian, la Roma. Pe ea sunt sculptate în piatră scene cu războaiele dintre daci și romani. O copie a scenelor se află la Muzeul Național de Istorie a României, din București.', s: { obiecte: COLUMNA } },
  { c: 'B', q: { text: 'Povestea bunicii despre școala ei de demult este o sursă:', var: ['orală', 'scrisă', 'nescrisă'], corect: 'orală', bine: 'Corect! Ce se povestește prin viu grai este o sursă orală.', rau: 'Bunica nu a scris povestea și nu este un obiect. O povestește, deci este o sursă orală.' }, s: { obiecte: cu(ORALE, 'a1', { lumina: true }) } },
  { c: 'B', q: { text: 'Columna lui Traian este, mai ales, o sursă:', var: ['în imagini', 'orală', 'făcută azi'], corect: 'în imagini', bine: 'Bravo! Scenele sculptate ne arată cum arătau dacii și romanii.', rau: 'Columna are scene sculptate în piatră, deci este o sursă în imagini.' }, s: { obiecte: COLUMNA } },

  // Cum cercetăm o sursă
  { cap: 5, c: 'B', poza: 'arata', t: 'Unei surse îi punem patru întrebări: cine a făcut-o, când, unde și de ce. La scrisoarea lui Neacșu știm toate răspunsurile. De aceea este o sursă atât de prețioasă.', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Acum sortezi tu indiciile din cutia bunicilor: scrisoarea, moneda, fotografia și povestea bunicii.', s: { obiecte: START } },
  { c: 'C', poza: 'bucuros', t: 'Scrisoarea e sursă scrisă, moneda e nescrisă, fotografia e în imagini, iar povestea bunicii e orală!', s: { obiecte: SORTARE.slice(0, 4) } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Uită-te însă la monedă: pe multe monede scrie un an sau un nume. Deci un obiect poate purta și scris. Grupele ne ajută să ordonăm sursele, dar nu sunt cutii închise.', s: { obiecte: cu(SORTARE, 'so2', { lumina: true }) } },
  { c: 'B', q: { text: 'Care întrebare NU ne ajută să cercetăm o sursă?', rostit: 'Care întrebare nu ne ajută să cercetăm o sursă?', var: ['ce culoare îmi place?', 'cine a scris-o?', 'când a fost făcută?'], corect: 'ce culoare îmi place?', bine: 'Bravo! Ce ne place nouă nu spune nimic despre sursă.', rau: 'Întrebările bune sunt despre sursă: cine a făcut-o, când, unde și de ce.' }, s: { obiecte: INTREBARI } },

  // Unde se păstrează sursele
  { cap: 6, c: 'B', poza: 'arata', t: 'Sursele se păstrează cu grijă. Obiectele stau în muzee, documentele în arhive, iar cărțile vechi în biblioteci. Aproape fiecare județ are un muzeu de istorie.', s: { obiecte: PASTRARE } },
  { c: 'B', poza: 'arata', t: 'La Muzeul Național de Istorie a României, din București, se află tezaurul de la Pietroasele, găsit în județul Buzău, căruia oamenii îi spun Cloșca cu puii de aur. Iar la Muzeul Satului, tot din București, poți intra în case țărănești adevărate, aduse din toată țara.', s: { obiecte: MUZEE } },
  { c: 'B', q: { text: 'Unde se păstrează, mai ales, documentele vechi?', var: ['în arhive', 'în grădini', 'în piețe'], corect: 'în arhive', bine: 'Corect! Arhiva păstrează documentele, iar muzeul, obiectele.', rau: 'Documentele vechi se păstrează în arhive. Muzeele păstrează mai ales obiecte.' }, s: { obiecte: cu(PASTRARE, 'u2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Într-un muzeu privim cu atenție și citim eticheta, care spune ce este obiectul, de când este și unde a fost găsit. Vorbim încet și nu atingem exponatele: sunt fragile și unice.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'Ce facem într-un muzeu?', var: ['citim etichetele', 'atingem exponatele', 'alergăm printre vitrine'], corect: 'citim etichetele', bine: 'Bravo! Eticheta ne spune povestea obiectului.', rau: 'Exponatele sunt fragile și unice, așa că nu le atingem și nu alergăm. Privim atent și citim etichetele.' }, s: { obiecte: REGULI } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: nu tot ce scrie într-o sursă este adevărat. Cel care a scris putea să greșească, să exagereze sau să-și laude prea mult domnul. De aceea, istoricii compară mai multe surse despre aceeași întâmplare.', s: { obiecte: COMPAR } },
  { c: 'B', q: { text: 'Două cronici povestesc diferit aceeași întâmplare. Ce face istoricul?', var: ['caută și alte surse', 'o alege pe cea mai frumoasă', 'renunță la amândouă'], corect: 'caută și alte surse', bine: 'Corect! Citește și alte documente, se uită la urmele de pe teren și apoi trage o concluzie.', rau: 'Istoricul nu alege după gust. Caută și alte surse, scrise sau nescrise, și le compară.' }, s: { obiecte: cu(COMPAR, 'k3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: legenda este o sursă orală frumoasă, dar nu este o dovadă. Legenda lui Dragoș, care a urmărit un zimbru până pe pământul Moldovei, ne spune ce credeau oamenii despre începuturile țării, nu exact ce s-a întâmplat.', s: { obiecte: LEGENDA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un film despre daci, făcut azi, nu este o sursă din vremea dacilor. O sursă vine din vremea întâmplării sau de la cineva care a trăit-o.', s: { obiecte: FILM } },
  { c: 'B', q: { text: 'Un desen animat nou despre Decebal este:', var: ['o poveste de azi', 'o sursă din vremea dacilor', 'un document vechi'], corect: 'o poveste de azi', bine: 'Bravo! Poate fi frumos, dar nu e o mărturie din vremea lui Decebal.', rau: 'Desenul animat a fost făcut azi, nu pe vremea dacilor. Este o poveste de azi.' }, s: { obiecte: cu(FILM, 'f1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: un obiect vechi scos din pământ de oricine își pierde jumătate din poveste. Locul exact și ce era lângă el îi spun arheologului foarte multe. Dacă găsești ceva vechi, nu-l scoți singur: anunți un adult, iar el anunță primăria sau muzeul.', s: { obiecte: GASIT } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre spațiul istoric și sursele istorice.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Spațiul istoric: locul întâmplării; îl arătăm pe hartă.', 'Harta: titlu, legendă, punctele cardinale, scara.', 'Harta istorică arată un loc așa cum era într-un an din trecut.', 'Surse scrise: scrisori, acte, cronici, inscripții, ziare.', 'Surse nescrise (obiecte), orale (amintiri, legende), în imagini.', 'Întrebăm sursa: cine? când? unde? de ce? Comparăm sursele.', 'Muzeul păstrează obiecte, arhiva documente, biblioteca cărți.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['sursă (izvor) istorică: mărturie despre trecut', 'spațiu istoric: locul unde s-a petrecut întâmplarea', 'legenda hărții: explică semnele și culorile', 'cronică: întâmplările unei țări, povestite an după an', 'arheolog: cercetează urmele din pământ', 'arhivă: locul unde se păstrează documentele'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Spațiul istoric este locul în care s-a petrecut o întâmplare; îl arătăm pe hartă.',
    'Harta are titlu, legendă, punctele cardinale (N sus, S jos, E dreapta, V stânga) și scară.',
    'Harta istorică arată un loc așa cum era în trecut; titlul ei are un an sau o epocă.',
    'Sursele istorice sunt mărturii despre trecut: scrise, nescrise (materiale), orale și în imagini.',
    'Scrisoarea lui Neacșu din Câmpulung (1521) este cea mai veche scrisoare păstrată în limba română.',
    'Unei surse îi punem întrebările: cine? când? unde? de ce? Istoricii compară mai multe surse.',
    'Muzeul păstrează obiecte, arhiva documente, biblioteca cărți vechi.',
  ],
  cuvinte: [
    { cuvant: 'sursă (izvor) istorică', sens: 'mărturie despre trecut' },
    { cuvant: 'legenda hărții', sens: 'explică semnele și culorile hărții' },
    { cuvant: 'cronică', sens: 'carte cu întâmplările unei țări, povestite an după an' },
    { cuvant: 'arheolog', sens: 'cercetătorul care scoate din pământ urmele trecutului' },
    { cuvant: 'arhivă', sens: 'locul unde se păstrează documentele' },
    { cuvant: 'exponat', sens: 'obiect expus într-un muzeu' },
  ],
  intrebari: [
    { q: 'Care sunt cele patru grupe de surse istorice? Dă câte un exemplu.', r: 'Scrise (o scrisoare), nescrise (un vas), orale (o legendă), în imagini (o fotografie).' },
    { q: 'Ce elemente are o hartă?', r: 'Titlu, legendă, punctele cardinale (roza vânturilor) și scară.' },
    { q: 'De ce compară istoricii mai multe surse?', r: 'Pentru că o sursă poate greși sau exagera.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Sursele istorice: scrise, nescrise (materiale), orale și în imagini.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('O scrisoare veche este o sursă:', null, 'scrisă', ['orală', 'nescrisă'], 'Tot ce a fost scris, săpat sau tipărit este sursă scrisă.'),
    e('Pe hartă, nordul este:', null, 'sus', ['jos', 'la dreapta'], 'Nordul sus, sudul jos, estul la dreapta, vestul la stânga.'),
    e('Unde se păstrează, mai ales, obiectele vechi?', null, 'în muzee', ['în arhive', 'în piețe'], 'Muzeele păstrează obiecte, arhivele documente.'),
    e('Cine scoate la iveală urmele din pământ?', null, 'arheologul', ['cronicarul', 'poștașul'], 'Arheologul cercetează urmele trecutului ascunse în pământ.'),
    // mediu
    e('Ce explică legenda unei hărți?', null, 'semnele și culorile', ['vremea de mâine', 'cine a desenat-o'], 'Legenda hărții spune ce înseamnă fiecare semn și fiecare culoare.'),
    e('Cântecele și poveștile spuse din gură în gură sunt surse:', null, 'orale', ['scrise', 'materiale'], 'Ce se transmite prin viu grai este sursă orală.'),
    e('Ce are aproape mereu în titlu o hartă istorică?', null, 'un an sau o epocă', ['numele desenatorului', 'prețul ei'], 'Harta istorică arată un loc așa cum era la un moment din trecut.'),
    e('În ce oraș a fost scrisă scrisoarea lui Neacșu?', null, 'Câmpulung', ['Iași', 'Craiova'], 'Neacșu din Câmpulung i-a scris judelui Brașovului.'),
    e('Grigore Ureche a fost:', null, 'cronicar', ['arheolog', 'pictor'], 'Grigore Ureche a scris Letopisețul Țării Moldovei, o cronică.'),
    e('Columna lui Traian este, mai ales, o sursă:', null, 'în imagini', ['orală', 'scrisă'], 'Pe Columnă sunt sculptate scene cu războaiele dintre daci și romani.'),
    // de gândire
    e('Un cronicar își laudă mult domnul. Ce facem?', null, 'comparăm cu alte surse', ['credem tot', 'aruncăm cronica'], 'Un autor poate exagera. Istoricii compară mai multe surse.'),
    e('Găsești în grădină un vas foarte vechi. Ce faci?', null, 'anunț un adult', ['îl scot și îl spăl', 'îl ascund'], 'Locul exact al obiectului contează. Un adult anunță primăria sau muzeul.'),
    e('Legenda lui Dragoș și a zimbrului este:', null, 'o sursă orală, nu o dovadă', ['un document oficial', 'o sursă materială'], 'Legenda arată ce credeau oamenii, nu exact ce s-a întâmplat.'),
    e('Pe o monedă veche scrie un an. Ce fel de sursă este moneda?', null, 'un obiect care are și scris', ['doar o sursă orală', 'o sursă din viitor'], 'Moneda este un obiect, dar poate purta și scris. Grupele nu sunt cutii închise.'),
  ];
}
