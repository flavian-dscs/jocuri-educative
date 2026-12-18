// Muzică și mișcare, clasa a III-a (varianta Completă): Ce simțim când ascultăm muzică – cuvinte mai exacte pentru emoții
// (veselie, entuziasm, liniște, melancolie, dor, încordare); caracterul muzicii (vesel, trist, liniștit, solemn, misterios,
// jucăuș); ingredientele compozitorului (tempo, nuanță, înălțime, instrumente, sunete legate sau desprinse); muzica descriptivă;
// răspunsul complet: emoția și indiciul din muzică; capcane: rapid nu înseamnă mereu vesel, lent nu înseamnă mereu trist,
// muzica tristă nu e urâtă, emoția se poate schimba în aceeași piesă; aplicăm: jurnalul de ascultare cu patru rubrici și
// muzica aleasă pentru o poveste. Piese din domeniul public: Anotimpurile (Antonio Vivaldi), Cântec de leagăn (Johannes Brahms),
// Baletul puișorilor în găoace, din Tablouri dintr-o expoziție (Modest Musorgski), În grota regelui munților (Edvard Grieg),
// Balada pentru vioară și pian (Ciprian Porumbescu), Rapsodia română nr. 1 (George Enescu). Profesor: Noti.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-emotii-muzica-complet', baza: 'cl3-muzica-emotii-muzica', titlu: 'Ce simțim când ascultăm muzică', icon: '💗', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['3-muzica-emotii-muzica'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecaca';
const MOV = '#e9d5ff';
const cart = (k, w, x, y, bg, m = 24) => ({ k, w, box: true, m, x, y, ...(bg ? { bg } : {}) });

// Ingredientele compozitorului.
const ING = [['g1', '⏱️ tempoul', GALBEN], ['g2', '🔊 nuanța', ALBASTRU], ['g3', '↕️ înălțimea', VERDE], ['g4', '🎻 instrumentele', ROZ], ['g5', '〰️ sunete legate sau desprinse', MOV]];
const ingrediente = (n = 5, lum) => coloanaCuv(ING.slice(0, n).map(([k, w]) => [k, w]), 60, { m: 24 }, 68).map((o, i) => ({ ...o, bg: ING[i][2], ...(lum === o.k ? { lumina: true } : {}) }));
// Jurnalul de ascultare: patru rubrici.
const jurnal = (v) => coloanaCuv([['j1', `Piesa: ${v[0]}`], ['j2', `Ce am simțit: ${v[1]}`], ['j3', `Indiciul: ${v[2]}`], ['j4', `Culoare, mișcare: ${v[3]}`]], 80, { m: 22, bg: '#fffbea' }, 80);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja că muzica ne trezește emoții. Azi aflăm cum reușește compozitorul să ne bucure sau să ne înfioare și cum povestim exact ce am simțit.', s: { obiecte: [{ k: 'inima', e: '💗', m: 110, x: 220, y: 170 }, { k: 'note', e: '🎶', m: 100, x: 410, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu simt ceva când ascult, dar nu știu niciodată cum să spun.' },
  { c: 'B', poza: 'arata', t: 'Pentru asta avem nevoie de cuvinte potrivite. Bucuria are surori: veselia, entuziasmul, mulțumirea. Tristețea are și ea surori: melancolia, adică o tristețe blândă și visătoare, și dorul. Cu cât știm mai multe cuvinte, cu atât spunem mai exact ce simțim.', s: { obiecte: [cart('b0', '😄 bucurie', 160, 70, GALBEN, 26), ...coloanaCuv([['b1', 'veselie'], ['b2', 'entuziasm'], ['b3', 'mulțumire']], 150, { m: 22, bg: '#fffbea' }, 65, 160), cart('t0', '😢 tristețe', 464, 70, ALBASTRU, 26), ...coloanaCuv([['t1', 'melancolie'], ['t2', 'dor'], ['t3', 'singurătate']], 150, { m: 22, bg: '#eff6ff' }, 65, 464)] } },
  { c: 'B', q: { text: 'O tristețe blândă și visătoare se numește...', var: ['melancolie', 'entuziasm', 'furie'], corect: 'melancolie', bine: 'Corect! Melancolia e o tristețe liniștită, visătoare, deloc furioasă.', rau: 'Entuziasmul e o bucurie mare, furia e mânie. O tristețe blândă și visătoare se numește melancolie.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Felul în care sună o piesă, veselă, tristă, liniștită, solemnă, misterioasă sau jucăușă, se numește caracterul muzicii. Caracterul îl alege compozitorul, iar emoția se naște în noi, când ascultăm.', s: { obiecte: rand([['c1', '😄', 'vesel'], ['c2', '😢', 'trist'], ['c3', '😌', 'liniștit'], ['c4', '🎖️', 'solemn'], ['c5', '🕵️', 'misterios']], 170, { m: 60 }) } },
  { c: 'B', poza: 'arata', t: 'Compozitorul are la îndemână câteva ingrediente: tempoul, nuanța, înălțimea sunetelor și instrumentele. Le amestecă, așa cum bucătarul amestecă gusturile, și obține caracterul dorit.', s: { obiecte: ingrediente(4) } },
  { c: 'B', poza: 'arata', t: 'Mai e un ingredient: felul în care se leagă sunetele. Sunetele legate, care curg unul în altul, sună cald și liniștit. Sunetele scurte și desprinse, care sar ca niște mingiuțe, sună jucăuș sau grăbit.', s: { obiecte: ingrediente(5, 'g5') } },
  { c: 'B', q: { text: 'Sunetele legate, care curg unul în altul, sună de obicei...', var: ['cald și liniștit', 'grăbit', 'jucăuș'], corect: 'cald și liniștit', bine: 'Corect! Sunetele legate curg lin, ca apa, și ne liniștesc.', rau: 'Sunetele scurte și desprinse sună jucăuș sau grăbit. Cele legate, care curg unul în altul, sună cald și liniștit.' } },
  { c: 'B', poza: 'arata', t: 'Unele piese descriu ceva: un anotimp, un animal, o furtună. Le spunem muzică descriptivă. În Iarna, din Anotimpurile lui Vivaldi, viorile repetă sunete scurte și apăsate, ca dinții care clănțăne de frig.', s: { obiecte: [{ k: 'iarna', e: '❄️', m: 100, x: 220, y: 170 }, { k: 'frig', e: '🥶', m: 100, x: 410, y: 170 }, cart('desc', 'muzică descriptivă', 312, 320, MOV, 26)] } },
  { c: 'B', q: { text: 'Cum numim muzica ce descrie un anotimp, un animal sau o furtună?', var: ['descriptivă', 'de leagăn', 'de dans'], corect: 'descriptivă', bine: 'Corect! Muzica descriptivă ne arată ceva doar prin sunete, ca o pictură care se aude.', rau: 'Muzica ce descrie un anotimp, un animal sau o furtună se numește muzică descriptivă.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Exersăm pe piese adevărate. Ascultă Cântecul de leagăn de Johannes Brahms. Tempoul e lent, nuanța piano, sunetele sunt legate, iar melodia se leagănă. Ce simți?', s: { obiecte: [{ k: 'luna', e: '🌙', m: 110, x: 312, y: 150 }, ...rand([['x1', '🐌', 'lent'], ['x2', '🤫', 'piano'], ['x3', '〰️', 'legat']], 300, { m: 50 })] } },
  { c: 'C', poza: 'gandeste', t: 'Simt liniște, ca înainte de somn. Parcă mi se fac ochii grei.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine spus! Și chiar ai găsit și motivul: tempoul lent și nuanța piano ne liniștesc. Un răspuns complet are două părți: emoția și indiciul din muzică care a trezit-o.', s: { obiecte: [cart('r1', 'emoția: liniște', 312, 110, VERDE, 28), cart('r2', 'indiciul: lent, piano, legat', 312, 210, GALBEN, 28), { k: 'r3', w: 'emoție + indiciu = răspuns complet', m: 24, c: '#ffffff', x: 312, y: 310 }] } },
  { c: 'B', poza: 'arata', t: 'Acum ascultă Baletul puișorilor în găoace, de Modest Musorgski. Sunetele sunt înalte, scurte și foarte iuți, ca niște pui care țopăie și ciugulesc. Ce caracter are?', s: { obiecte: [{ k: 'pui', e: '🐣', m: 110, x: 312, y: 150 }, ...rand([['y1', '⬆️', 'înalt'], ['y2', '•••', 'scurt'], ['y3', '🏃', 'iute']], 300, { m: 50 })] } },
  { c: 'B', q: { text: 'Sunete înalte, scurte și iuți, ca niște pui care țopăie. Caracterul este...', var: ['jucăuș', 'solemn', 'melancolic'], corect: 'jucăuș', bine: 'Corect! Sunetele desprinse, înalte și iuți dau un caracter jucăuș, care ne face să zâmbim.', rau: 'Solemnul e rar și apăsat, melancolicul e trist. Sunetele înalte, scurte și iuți dau un caracter jucăuș.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu chiar am râs! Mi s-a părut amuzant, pentru că sunetele sar ca puii.' },
  { c: 'B', poza: 'bucuros', t: 'Acesta e un răspuns complet: ai spus emoția, amuzamentul, și ai dat indiciul, sunetele care sar. Exact așa scrie un ascultător atent în jurnal.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: rapid nu înseamnă mereu vesel. În piesa În grota regelui munților, de Grieg, muzica e tot mai rapidă și mai tare, dar sunetele joase și apăsate ne trezesc încordare și puțină teamă, nu veselie.', s: { obiecte: [{ k: 'munte', e: '⛰️', m: 110, x: 312, y: 130 }, cart('k1', 'rapid ≠ mereu vesel', 312, 290, ROZ, 30)] } },
  { c: 'B', q: { text: 'Muzica e rapidă, cu sunete joase și apăsate, tot mai tare. Ce putem simți?', var: ['încordare', 'liniște', 'plictiseală'], corect: 'încordare', bine: 'Corect! Tempoul rapid, sunetele joase și crescendoul ne țin cu sufletul la gură.', rau: 'Muzica rapidă nu e mereu veselă. Cu sunete joase și apăsate, tot mai tari, ne trezește încordare.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: lent nu înseamnă mereu trist. Cântecul de leagăn e lent și ne liniștește. Un marș rar și solemn ne poate da curaj și mândrie. Contează toate ingredientele, nu doar tempoul.', s: { obiecte: [cart('k2', 'lent ≠ mereu trist', 312, 90, ALBASTRU, 30), ...rand([['l1', '🌙', 'lent: liniște'], ['l2', '🎖️', 'rar, solemn: curaj']], 240, { m: 80 })] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: muzica tristă nu e muzică urâtă. Balada pentru vioară și pian, de Ciprian Porumbescu, e plină de dor și melancolie, și totuși e una dintre cele mai iubite piese românești. Tristețea frumoasă ne ajută să ne înțelegem sentimentele.', s: { obiecte: [{ k: 'vioara', e: '🎻', m: 100, x: 220, y: 170 }, { k: 'pian', e: '🎹', m: 100, x: 410, y: 170 }, cart('bal', 'Balada: dor, melancolie', 312, 310, MOV, 26)] } },
  { c: 'B', q: { text: 'O piesă îți trezește tristețe. Înseamnă că e o piesă urâtă?', var: ['nu, are alt caracter', 'da, mereu', 'da, uneori'], corect: 'nu, are alt caracter', bine: 'Corect! Caracterul trist nu e un defect. Multe piese triste sunt printre cele mai frumoase.', rau: 'Tristețea nu face o piesă urâtă. Piesa are doar alt caracter, iar uneori e chiar foarte frumoasă.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: o piesă nu are mereu o singură emoție. Rapsodia română de George Enescu pornește calm, cu un clarinet, apoi se transformă într-un dans popular tot mai rapid și mai vesel. Ascultăm până la capăt.', s: { obiecte: [cart('rp1', 'calm', 120, 170, VERDE, 28), { k: 'rps', w: '➜', m: 40, c: '#ffffff', x: 240, y: 170 }, cart('rp2', 'tot mai vesel', 400, 170, GALBEN, 28)] } },
  { c: 'B', q: { text: 'Rapsodia română pornește calm și ajunge un dans vijelios. Ce scriem în jurnal?', var: ['emoția se schimbă', 'o singură emoție', 'nimic'], corect: 'emoția se schimbă', bine: 'Corect! Notăm cum se schimbă emoția: întâi liniște, apoi bucurie, tot mai mare.', rau: 'Piesa își schimbă caracterul pe parcurs, deci și emoția se schimbă. Scriem ambele emoții, în ordine.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Jurnalul de ascultare are acum patru rubrici: piesa, ce am simțit, indiciul din muzică și o culoare sau o mișcare potrivită. Uite pagina pentru Iarna, de Vivaldi.', s: { obiecte: jurnal(['Iarna, de Vivaldi', 'frig, încordare', 'sunete scurte, apăsate', 'albastru, tremurăm din umeri']) } },
  { c: 'B', poza: 'arata', t: 'Muzica poate povesti și ea. Alegem muzică pentru o poveste în trei scene: o pisică se furișează noaptea, apoi răsare soarele, iar la final e petrecere în curte. Pentru fiecare scenă alegem tempoul, nuanța și sunetele.', s: { obiecte: rand([['sc1', '🐈', 'pisica'], ['sc2', '🌅', 'răsăritul'], ['sc3', '🎉', 'petrecerea']], 170, { m: 90 }) } },
  { c: 'B', q: { text: 'Pisica se furișează noaptea. Ce muzică alegem?', var: ['încet, jos, sunete scurte', 'tare și rapid', 'un marș solemn'], corect: 'încet, jos, sunete scurte', bine: 'Bravo! Încet și jos pentru noapte, sunete scurte pentru pașii pisicii, pe vârfuri.', rau: 'Pisica se mișcă în liniște, pe întuneric. Alegem nuanța piano, sunete joase și scurte, ca pașii ei pe vârfuri.' }, s: { obiecte: rand([['sc1', '🐈', 'pisica'], ['sc2', '🌅', 'răsăritul'], ['sc3', '🎉', 'petrecerea']], 170, { m: 90 }).map((o) => (o.k === 'sc1' ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Răsare soarele, încet-încet. Ce schimbare de nuanță se potrivește?', var: ['crescendo', 'decrescendo', 'forte tot timpul'], corect: 'crescendo', bine: 'Corect! Lumina crește treptat, iar muzica crește odată cu ea: crescendo.', rau: 'Când lumina crește treptat, și muzica devine treptat tot mai tare. Asta se numește crescendo.' }, s: { obiecte: rand([['sc1', '🐈', 'pisica'], ['sc2', '🌅', 'răsăritul'], ['sc3', '🎉', 'petrecerea']], 170, { m: 90 }).map((o) => (o.k === 'sc2' ? { ...o, lumina: true } : o)) } },
  { c: 'B', poza: 'arata', t: 'Petrecerea primește tempo rapid, nuanța forte și instrumente vesele, cu tobe și viori. Așa lucrează și compozitorii de muzică de film: aleg ingredientele după emoția pe care vor s-o simțim.', s: { obiecte: rand([['sc1', '🐈', 'piano, jos, scurt'], ['sc2', '🌅', 'crescendo'], ['sc3', '🎉', 'rapid, forte']], 170, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un coleg ar alege altă muzică pentru pisică?' },
  { c: 'B', poza: 'bucuros', t: 'Atunci îl ascultăm cu respect și îl întrebăm ce indicii a folosit. Dacă are motive din muzică, alegerea lui e la fel de bună. Despre emoții nu ne certăm, ci povestim.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre muzică și emoții.', s: { obiecte: [], card: { titlu: '⭐ Muzica și emoțiile', randuri: ['Caracterul muzicii: vesel, trist, liniștit, solemn, misterios, jucăuș', 'Ingrediente: tempo, nuanță, înălțime, instrumente, sunete legate sau desprinse', 'Muzica descriptivă povestește: un anotimp, un animal, o furtună', 'Răspunsul complet: emoția și indiciul din muzică', 'Fiecare simte în felul lui: ascultăm cu respect'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor) => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Felul în care sună o piesă, veselă sau tristă, se numește...', null, 'caracter', ['tempo', 'refren'], 'Caracterul poate fi vesel, trist, liniștit, solemn, misterios sau jucăuș.'),
    e('O tristețe blândă și visătoare se numește...', null, 'melancolie', ['entuziasm', 'furie'], 'Entuziasmul e o bucurie mare. Melancolia e o tristețe liniștită.'),
    e('Cântecul de leagăn de Brahms ne trezește mai ales...', null, 'liniște', ['teamă', 'furie'], 'E lent, piano și cu sunete legate.'),
    // mediu
    e('Muzica ce descrie un anotimp sau un animal este...', null, 'descriptivă', ['de dans', 'de leagăn'], 'Muzica descriptivă ne arată ceva doar prin sunete.'),
    e('Sunete înalte, scurte și iuți dau un caracter...', null, 'jucăuș', ['solemn', 'melancolic'], 'Gândește-te la puișorii care țopăie, la Musorgski.'),
    e('Un răspuns complet în jurnal are emoția și...', null, 'indiciul din muzică', ['ora ascultării', 'numele colegului'], 'Spunem ce am simțit și de ce: tempoul, nuanța, sunetele.'),
    // de gândire
    e('Muzica e rapidă, joasă și apăsată. Ne poate trezi...', null, 'încordare', ['liniște', 'somn'], 'Rapid nu înseamnă mereu vesel. Contează și sunetele joase, apăsate.'),
    e('O vulpe se furișează în poveste. Ce muzică alegem?', null, 'încet, cu sunete scurte', ['forte și rapid', 'un marș tare'], 'Furișatul e în liniște, pe vârfuri.'),
  ];
}
