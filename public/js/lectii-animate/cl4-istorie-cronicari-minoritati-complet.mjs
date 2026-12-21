// Istorie, clasa a IV-a (varianta Completă): Istorici și cronicari despre personalități ale minorităților, pe larg.
// Minoritatea națională; cronicarul și istoricul; cronicarii Moldovei (Grigore Ureche – letopisețul, Miron Costin, Ion
// Neculce – „O samă de cuvinte”), Dimitrie Cantemir („Descrierea Moldovei”, scrisă în latină, descrie și neamurile din
// țară); personalități: Matia Corvin (Cluj, 1443; fiul lui Iancu; rege al Ungariei; corbul din stemă, „Matia cel Drept”,
// biblioteca, istoricul Antonio Bonfini), Johannes Honterus (sas din Brașov; școala, tipografia, harta Transilvaniei din
// 1532), Samuel von Brukenthal (sas; guvernator al Transilvaniei; muzeul din Sibiu, deschis în 1817); exersăm: axa timpului,
// personalitate – oraș; capcane: cronicarul nu e mereu imparțial, „minoritate” nu înseamnă „mai puțin important”,
// personalitățile minorităților fac parte din istoria tuturor; aplicăm: fișa unei personalități din comunitatea ta.
// Varianta De bază: cl4-istorie-cronicari-minoritati. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-cronicari-minoritati-complet', baza: 'cl4-istorie-cronicari-minoritati', titlu: 'Istorici și cronicari despre personalități ale minorităților', icon: '📜', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-cronicari-minoritati'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim
const START = [ob('s1', '📜', 'cronici vechi', 200, 140, 100), ob('s2', '🤝', 'oameni din mai multe popoare', 430, 140, 100), et('s3', 'o istorie scrisă de toți și despre toți', 312, 290, '#fde68a', 20)];
const MINORITATE = [ob('m0', '🇷🇴', 'cetățeni români', 170, 130, 90), ob('m01', '🗣️', 'cu altă limbă maternă și alte tradiții', 460, 130, 90), et('m02', 'MINORITATE NAȚIONALĂ', 312, 290, '#bbf7d0', 22)];

// Descoperim
const CRON_IST = [ob('c1', '✍️', 'CRONICARUL: scrie întâmplările, an după an', 170, 130, 90), ob('c2', '🔎', 'ISTORICUL: cercetează și compară sursele', 460, 130, 90), et('c3', 'amândoi ne ajută să cunoaștem trecutul', 312, 290, '#bbf7d0', 19)];
const CRONICARI = [ob('r1', '📖', 'Grigore Ureche: letopisețul', 112, 130, 80), ob('r2', '📖', 'Miron Costin', 312, 130, 80), ob('r3', '📖', 'Ion Neculce: „O samă de cuvinte”', 512, 130, 80), et('r4', 'cronicari ai Moldovei, în limba română', 312, 290, '#fde68a', 19)];
const CANTEMIR = [ob('d1', '📚', 'Dimitrie Cantemir', 112, 130, 80), ob('d2', '🗺️', '„Descrierea Moldovei”, 1716', 312, 130, 80), ob('d3', '🤝', 'greci, armeni, evrei, unguri...', 512, 130, 80), et('d4', 'scrisă în latină, ca s-o citească învățații Europei', 312, 290, '#fffbea', 17)];
const MATIA = [ob('m1', '🏠', 'născut la Cluj, 1443', 112, 130, 80), ob('m2', '🛡️', 'fiul lui Iancu de Hunedoara', 312, 130, 80), ob('m3', '👑', 'rege al Ungariei', 512, 130, 80), et('m4', 'Matia Corvin', 312, 290, '#fde68a', 22)];
const CORB = [ob('k1', '🐦', 'corbul cu un inel în cioc', 170, 130, 90), ob('k2', '📜', 'corvus = corb, în latină', 460, 130, 90), et('k3', 'de aici numele: Corvin', 312, 290, '#bbf7d0', 22)];
const MATIA2 = [ob('n1', '🧥', '„Matia cel Drept”, în haine simple', 112, 130, 80), ob('n2', '📚', 'o bibliotecă vestită', 312, 130, 80), ob('n3', '📜', 'Antonio Bonfini, istoric', 512, 130, 80), et('n4', 'cinstit mai ales de maghiari, dar și de români', 312, 290, '#bbf7d0', 18)];
const HONTERUS = [ob('h1', '🏫', 'o școală', 112, 130, 80), ob('h2', '🖨️', 'o tipografie', 312, 130, 80), ob('h3', '🗺️', 'harta Transilvaniei, 1532', 512, 130, 80), et('h4', 'Johannes Honterus, sas din Brașov', 312, 290, '#fde68a', 21)];
const BRUK = [ob('b1', '🖼️', 'tablouri', 112, 130, 80), ob('b2', '📚', 'cărți', 312, 130, 80), ob('b3', '🪙', 'monede', 512, 130, 80), et('b4', 'Muzeul Brukenthal, Sibiu: deschis în 1817', 312, 290, '#bbf7d0', 20)];

// Exersăm: axa 1400 – 1900, pas de un secol
const X1 = 50, P1 = 110, x1 = (an) => Math.round(X1 + ((an - 1400) / 100) * P1);
const AXA = { k: 'axa', img: axaImg(['1400', '1500', '1600', '1700', '1800', '1900'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const MA = (l = false) => pe('ma', '👑', '1443', x1(1443), l), HO = (l = false) => pe('ho', '🗺️', '1532', x1(1532), l), CA = (l = false) => pe('ca', '📚', '1716', x1(1716), l), BR = (l = false) => pe('br', '🖼️', '1817', x1(1817), l);
const LEG = [et('l1', '1443: se naște Matia, la Cluj', 312, 36, '#fffbea', 16), et('l2', '1532: harta lui Honterus', 312, 72, '#fffbea', 16), et('l3', '1716: Cantemir, „Descrierea Moldovei”', 312, 108, '#fffbea', 16), et('l4', '1817: se deschide Muzeul Brukenthal', 312, 144, '#fffbea', 16)];
const ORASE = [et('o1', 'Matia', 140, 70, '#ffffff', 20), et('o2', 'Honterus', 140, 150, '#ffffff', 20), et('o3', 'Brukenthal', 140, 230, '#ffffff', 20), et('o4', 'Sibiu', 470, 70, '#bbf7d0', 20), et('o5', 'Cluj', 470, 150, '#bbf7d0', 20), et('o6', 'Brașov', 470, 230, '#bbf7d0', 20)];

// Capcane și Aplicăm
const PARERE = [ob('p1', '✍️', 'cronicarul: de partea cuiva?', 170, 130, 90), ob('p2', '⚖️', 'istoricul compară mai multe surse', 460, 130, 90), et('p3', 'o singură sursă nu spune tot adevărul', 312, 290, '#fecaca', 19)];
const FISA = [ob('f1', '👤', 'numele', 90, 130, 70), ob('f2', '📅', 'când a trăit', 200, 130, 70), ob('f3', '🏙️', 'unde', 312, 130, 70), ob('f4', '⭐', 'ce a făcut', 424, 130, 70), ob('f5', '📚', 'de unde am aflat', 535, 130, 70), et('f6', 'fișa unei personalități', 312, 290, '#bbf7d0', 21)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi deschidem cărți vechi și aflăm despre oameni importanți din minoritățile țării noastre, dar și despre cei care au scris despre ei.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Îți amintești: o minoritate națională înseamnă cetățeni români care au altă limbă maternă și alte tradiții, cum sunt maghiarii, germanii, turcii sau evreii. Istoria lor face parte din istoria țării.', s: { obiecte: MINORITATE } },
  { c: 'C', poza: 'gandeste', t: 'Și cine a scris despre oamenii lor importanți?' },
  { c: 'B', q: { text: 'Ce este o minoritate națională?', var: ['cetățeni români cu altă limbă maternă', 'turiști veniți în vacanță', 'oameni care nu au cetățenie'], corect: 'cetățeni români cu altă limbă maternă', bine: 'Corect! Ei sunt cetățeni români, dar au altă limbă maternă și alte tradiții.', rau: 'Minoritățile naționale nu sunt turiști. Sunt cetățeni români, cu altă limbă maternă și alte tradiții.' }, s: { obiecte: MINORITATE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi, cine scrie istoria? Cronicarul nota întâmplările importante, an după an, adesea pe cele din vremea lui. Istoricul cercetează trecutul: citește multe surse, le compară și caută adevărul.', s: { obiecte: CRON_IST } },
  { c: 'B', poza: 'arata', t: 'În Moldova au scris cronicari vestiți: Grigore Ureche, Miron Costin și Ion Neculce. Neculce a adunat și legende, într-o carte numită O samă de cuvinte, adică niște povestiri.', s: { obiecte: CRONICARI } },
  { c: 'B', poza: 'arata', t: 'Dimitrie Cantemir, domn al Moldovei și mare învățat, a scris Descrierea Moldovei, în limba latină, ca s-o poată citi învățații din toată Europa. Acolo descrie și celelalte neamuri care trăiau în Moldova: greci, armeni, evrei, unguri și alții.', s: { obiecte: CANTEMIR } },
  { c: 'B', q: { text: 'În ce limbă a scris Cantemir „Descrierea Moldovei”?', var: ['în latină', 'în engleză', 'în chineză'], corect: 'în latină', bine: 'Bravo! Latina era atunci limba învățaților din toată Europa.', rau: 'Cantemir a scris în latină, limba pe care o citeau atunci învățații din toată Europa.' }, s: { obiecte: CANTEMIR } },
  { c: 'B', poza: 'arata', t: 'Prima personalitate: Matia Corvin. S-a născut la Cluj, în o mie patru sute patruzeci și trei, și era fiul lui Iancu de Hunedoara. A ajuns rege al Ungariei și a domnit mai bine de treizeci de ani.', s: { obiecte: MATIA } },
  { c: 'B', poza: 'arata', t: 'Pe stema familiei era un corb cu un inel în cioc. Corb se spune în latină corvus, de aici și numele Corvin. Despre corb și inel circulă și o legendă frumoasă.', s: { obiecte: CORB } },
  { c: 'B', poza: 'arata', t: 'În poveștile populare maghiare, el este Matia cel Drept, regele care umbla printre oameni în haine simple, ca să vadă dacă sunt tratați cinstit. A strâns o bibliotecă vestită, iar istoricul italian Antonio Bonfini, de la curtea lui, a scris despre viața lui.', s: { obiecte: MATIA2 } },
  { c: 'B', q: { text: 'De unde vine numele „Corvin”?', var: ['de la corbul din stemă', 'de la un râu', 'de la o cetate'], corect: 'de la corbul din stemă', bine: 'Corect! Corvus înseamnă corb, în latină, iar corbul era pe stema familiei.', rau: 'Pe stema familiei era un corb. Corb se spune corvus, în latină: de aici vine numele Corvin.' }, s: { obiecte: CORB } },
  { c: 'B', poza: 'arata', t: 'Johannes Honterus a fost un sas din Brașov, în secolul al șaisprezecelea. A deschis o școală și o tipografie, ca să se tipărească acolo cărți pentru elevi. În o mie cinci sute treizeci și doi a desenat o hartă a Transilvaniei, cu orașele și râurile ei.', s: { obiecte: HONTERUS } },
  { c: 'B', poza: 'arata', t: 'Samuel von Brukenthal, tot sas, a fost guvernator al Transilvaniei, în secolul al optsprezecelea. A strâns în palatul lui din Sibiu tablouri, cărți și monede. Colecțiile au devenit muzeu, deschis pentru public în o mie opt sute șaptesprezece.', s: { obiecte: BRUK } },
  { c: 'B', q: { text: 'Ce a desenat Honterus în 1532?', rostit: 'Ce a desenat Honterus în o mie cinci sute treizeci și doi?', var: ['o hartă a Transilvaniei', 'stema Moldovei', 'o corabie'], corect: 'o hartă a Transilvaniei', bine: 'Bravo! Harta lui Honterus arăta orașele și râurile Transilvaniei.', rau: 'Honterus a desenat o hartă a Transilvaniei, cu orașele și râurile ei.' }, s: { obiecte: cu(HONTERUS, 'h3', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Așezăm pe axa timpului, cu pasul de un secol: nașterea lui Matia, în o mie patru sute patruzeci și trei, și harta lui Honterus, din o mie cinci sute treizeci și doi.', s: { obiecte: [AXA, ...MA(true), ...HO(true), ...LEG.slice(0, 2)] } },
  { c: 'C', poza: 'gandeste', t: 'Adaug cartea lui Cantemir, din o mie șapte sute șaisprezece, și Muzeul Brukenthal, din o mie opt sute șaptesprezece.', s: { obiecte: [AXA, ...MA(), ...HO(), ...CA(true), ...BR(true), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la „Descrierea Moldovei” (1716) până la deschiderea Muzeului Brukenthal (1817)?', rostit: 'Câți ani au trecut de la Descrierea Moldovei, din o mie șapte sute șaisprezece, până la deschiderea Muzeului Brukenthal, din o mie opt sute șaptesprezece?', var: [101, 111, 91], corect: 101, bine: 'Corect! O mie opt sute șaptesprezece minus o mie șapte sute șaisprezece fac o sută unu ani: puțin peste un secol.', rau: 'Scădem: o mie opt sute șaptesprezece minus o mie șapte sute șaisprezece fac o sută unu ani.' }, s: { obiecte: [AXA, ...MA(), ...HO(), ...CA(true), ...BR(true), ...LEG] } },
  { c: 'B', poza: 'arata', t: 'Acum potrivim fiecare personalitate cu orașul ei: Matia, Honterus și Brukenthal, cu Sibiu, Cluj și Brașov.', s: { obiecte: ORASE } },
  { c: 'B', q: { text: 'Ce oraș se potrivește cu Brukenthal?', var: ['Sibiu', 'Cluj', 'Brașov'], corect: 'Sibiu', bine: 'Bravo! Matia: Cluj. Honterus: Brașov. Brukenthal: Sibiu.', rau: 'Cluj e orașul lui Matia, iar Brașov al lui Honterus. Brukenthal e legat de Sibiu.' }, s: { obiecte: cu(ORASE, ['o3', 'o4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre ei a trăit primul?', var: ['Matia Corvin', 'Honterus', 'Brukenthal'], corect: 'Matia Corvin', bine: 'Corect! Matia, în secolul al cincisprezecelea, stă cel mai la stânga pe axă.', rau: 'Pe axă, cel mai la stânga stă Matia, născut în o mie patru sute patruzeci și trei.' }, s: { obiecte: [AXA, ...MA(true), ...HO(), ...CA(), ...BR(), ...LEG] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cronicarul nu e mereu imparțial. Uneori scria din auzite sau era de partea unui domn ori a unui neam. De aceea istoricul nu se bazează pe o singură sursă, ci le compară.', s: { obiecte: PARERE } },
  { c: 'B', q: { text: 'Un istoric găsește două cronici care spun lucruri diferite. Ce face?', var: ['le compară și caută alte surse', 'o alege pe cea mai frumoasă', 'le aruncă pe amândouă'], corect: 'le compară și caută alte surse', bine: 'Bravo! Așa lucrează istoricul: compară și caută dovezi.', rau: 'Istoricul nu alege după frumusețe. Compară sursele și caută și altele, ca să afle adevărul.' }, s: { obiecte: PARERE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: minoritate înseamnă doar că sunt mai puțini oameni, nu că sunt mai puțin importanți. Vezi cât au dat Honterus și Brukenthal tuturor celor care învață și vizitează azi Brașovul și Sibiul.', s: { obiecte: [...HONTERUS.slice(0, 3), ...BRUK.slice(0, 1)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: personalitățile minorităților nu sunt doar ale lor. Matia, fiul lui Iancu, e cinstit și de maghiari, și de români. Muzeul lui Brukenthal e al tuturor. Ele fac parte din istoria noastră, a tuturor.', s: { obiecte: MATIA2 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum e rândul tău să fii istoric. Alege o personalitate din orașul sau din județul tău, poate chiar din altă etnie. Fă-i o fișă: numele, când a trăit, unde, ce a făcut și de unde ai aflat.', s: { obiecte: FISA } },
  { c: 'C', poza: 'bucuros', t: 'Eu o să scriu despre Honterus! Am fost la Brașov și i-am văzut statuia lângă Biserica Neagră.' },
  { c: 'B', q: { text: 'Pe fișa ta, de ce e important să scrii „de unde am aflat”?', var: ['ca alții să poată verifica', 'ca fișa să fie mai lungă', 'nu e important'], corect: 'ca alții să poată verifica', bine: 'Foarte bine! Și istoricii scriu mereu de unde au luat informațiile.', rau: 'Când scrii sursa, ceilalți pot verifica informația. Așa fac și istoricii.' }, s: { obiecte: cu(FISA, 'f5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Caută informații în cărți, la muzeul orașului sau la bibliotecă și întreabă oamenii mai în vârstă. Apoi prezintă fișa colegilor. Așa scriem, împreună, istoria comunității noastre.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat.', s: { obiecte: [], card: { titlu: '⭐ Personalități ale minorităților', randuri: ['Cronicarul scrie întâmplările; istoricul compară sursele.', 'Cantemir, „Descrierea Moldovei”: și neamurile care trăiau în țară.', 'Matia Corvin: Cluj, 1443; fiul lui Iancu; rege al Ungariei.', 'Honterus, Brașov: școala, tipografia, harta. Brukenthal: muzeul din Sibiu, 1817.', 'Personalitățile minorităților fac parte din istoria tuturor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Matia: Cluj. Honterus: Brașov. Brukenthal: Sibiu. Istoricul compară sursele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce popor erau Honterus și Brukenthal?', null, 'sași', ['secui', 'greci'], 'Amândoi erau sași din Transilvania.'),
    b('Unde se află Muzeul Brukenthal?', null, 'la Sibiu', ['la Iași', 'la Constanța'], 'Muzeul Brukenthal este la Sibiu.'),
    b('Al cui fiu era Matia Corvin?', null, 'al lui Iancu de Hunedoara', ['al lui Vlad Țepeș', 'al lui Mihai Viteazul'], 'Matia era fiul lui Iancu de Hunedoara.'),
    // mediu
    e('Ce pasăre era pe stema familiei Corvinilor?', null, 'corbul', ['vulturul', 'porumbelul'], 'Corbul cu un inel în cioc. Corvus înseamnă corb.'),
    e('Cine a adunat legende în „O samă de cuvinte”?', null, 'Ion Neculce', ['Miron Costin', 'Antonio Bonfini'], 'Ion Neculce a scris O samă de cuvinte.'),
    e('Ce a scris Antonio Bonfini?', null, 'despre viața lui Matia', ['harta Transilvaniei', 'Descrierea Moldovei'], 'Bonfini, istoric italian, era la curtea lui Matia.'),
    // de gândire
    e('De ce compară istoricul mai multe surse?', null, 'o singură sursă poate greși', ['ca să termine repede', 'pentru că așa e frumos'], 'Cronicarul putea scrie din auzite sau putea fi de partea cuiva.'),
    e('„Minoritate” înseamnă:', null, 'mai puțini oameni, la fel de importanți', ['oameni mai puțin importanți', 'oameni fără drepturi'], 'Minoritate înseamnă doar că sunt mai puțini. Toți cetățenii au aceleași drepturi.'),
  ];
}
