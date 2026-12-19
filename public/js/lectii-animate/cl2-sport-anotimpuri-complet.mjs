// Educație fizică, clasa a II-a (varianta Completă): Sporturile anotimpurilor – sporturile fiecărui anotimp și cele trei
// reguli de aur (echipament, loc amenajat, un adult) plus încălzirea; iarna: pârtia sigură, echipamentul, prioritatea celui
// din față, sania (așezați, cu picioarele înainte, coborâm pe rând, urcăm pe margine), semnalele frigului; patinajul pe
// gheață doar pe patinoar, cu un adult (niciodată pe lacuri înghețate), sensul comun și căderea; anotimpul cald: bicicleta
// și rolele cu protecții, înotul doar cu un adult, steagurile salvamarului, apa necunoscută, colacul, apa de băut și
// umbra; cum cerem ajutor când cineva e în pericol în apă; șahul: tabla și așezarea ei, pionii (numărare în grupe de
// câte cinci), cum mută piesele, regula piesei atinse, șah-mat; capcane; aplicăm: protecțiile pentru role. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-anotimpuri-complet', baza: 'cl2-sport-anotimpuri', titlu: 'Sporturile anotimpurilor și regulile lor', icon: '⛷️', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['2-educatie-fizica-sporturile-anotimpurilor'] };
export const CAPITOLE = ['Pornim', 'Iarna', 'Anotimpul cald', 'Șahul', 'Capcane și aplicații', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
// obiecte de numărat, în grupe de câte 5: după al cincilea lăsăm un spațiu mai mare
const grupe = (p, e, n, y, m = 40) => {
  const pas = m + 10, gol = 30;
  const lat = n * pas - 10 + Math.floor((n - 1) / 5) * gol;
  return Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m, y, x: Math.round(312 - lat / 2 + m / 2 + i * pas + Math.floor(i / 5) * gol) }));
};

const SEZOANE = rand([['pr', '🌸', 'primăvara'], ['va', '☀️', 'vara'], ['to', '🍂', 'toamna'], ['ia', '❄️', 'iarna']], 90, { m: 70 });
const SPORT_SEZON = [...rand([['s1', '🚴', 'bicicletă'], ['s2', '🏊', 'înot'], ['s3', '🛼', 'role'], ['s4', '⛷️', 'schi, sanie']], 220, { m: 60 }), et('sah', '♟️ șahul: în orice anotimp', 312, 340, '#e9d5ff', 24)];
const AUR = coloanaCuv([['a1', 'Echipament potrivit'], ['a2', 'Loc amenajat și sigur'], ['a3', 'Un adult lângă noi'], ['a4', 'Încălzire, chiar și iarna']], 90, { m: 26, bg: '#fde68a' }, 70);
const PARTIE = [{ k: 'sanie', e: '🛷', x: 312, y: 80, m: 90 }, ...coloanaCuv([['p1', 'zăpadă bătută, pantă lină'], ['p2', 'departe de drum, apă, copaci'], ['p3', 'loc larg de oprire la capăt']], 190, { m: 24, bg: '#dcfce7' }, 65)];
const ECHIP = rand([['casca', '⛑️', 'cască'], ['manusi', '🧤', 'mănuși'], ['fular', '🧣', 'fular'], ['ochelari', '🥽', 'ochelari'], ['bocanci', '🥾', 'bocanci']], 150, { m: 70 });
const SANIE = [{ k: 'sanie', e: '🛷', x: 312, y: 90, m: 100 }, et('bine', '✅ așezați, cu picioarele înainte', 312, 220, '#dcfce7', 24), et('rau', '❌ pe burtă, cu capul înainte', 312, 300, '#fee2e2', 24)];
const FRIG = [...rand([['f1', '🖐️', 'degete albe, amorțite'], ['f2', '🥶', 'obraji albi, dureri'], ['f3', '🏠', 'intrăm la cald']], 130, { m: 80 }), et('fa', 'și spunem unui adult!', 312, 290, '#bbf7d0', 26)];
const GHEATA = [{ k: 'patine', e: '⛸️', l: 'patinoar, cu un adult', x: 200, y: 130, m: 100 }, { k: 'lac', e: '🧊', l: 'lac înghețat', x: 430, y: 130, m: 100, tai: true }];
const ROLE = rand([['r1', '⛑️', 'cască'], ['r2', '🦵', 'genunchiere'], ['r3', '💪', 'cotiere'], ['r4', '✋', 'apărători încheieturi']], 130, { m: 70 });
const STEAGURI = [...rand([['sv', '🟩', 'verde: se poate intra'], ['sg', '🟨', 'galben: atenție'], ['sr', '🟥', 'roșu: nu intrăm']], 120, { m: 80 }), { k: 'colac', e: '🛟', x: 312, y: 290, m: 70, l: 'salvamarul' }];
const VARA = coloanaCuv([['v1', 'Nu sărim în apă necunoscută'], ['v2', 'Colacul nu înlocuiește adultul'], ['v3', 'Apă de băut, pălărie, umbră']], 110, { m: 26, bg: '#e0f2fe' }, 80);
const PIONI = [...grupe('pion', '♙', 8, 150, 44), et('pl', 'pionii albului', 312, 250, '#e9d5ff', 24)];
const PIESE = rand([['turn', '♖', 'drept'], ['nebun', '♗', 'pe diagonală'], ['regina', '♕', 'în toate direcțiile'], ['rege', '♔', 'câte un pătrățel']], 130, { m: 70 });
const PIESE2 = rand([['cal', '♘', 'în formă de L'], ['pion1', '♙', 'înainte; ia pe diagonală']], 130, { m: 90 });
const CAPCANE = coloanaCuv([['c1', '❌ gheața de pe lac pare groasă'], ['c2', '❌ sania spre drum sau spre apă'], ['c3', '❌ fără cască, pârtia e mică'], ['c4', '❌ intru în apă fără un adult']], 80, { m: 22, bg: '#fee2e2' }, 75);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aflăm pe larg sporturile fiecărui anotimp și regulile lor de siguranță: pe zăpadă, pe gheață, în apă și la tabla de șah.', s: { obiecte: SEZOANE } },
  { c: 'B', poza: 'arata', t: 'Fiecare anotimp are sporturile lui. Primăvara și toamna mergem pe bicicletă și pe role. Vara înotăm. Iarna facem schi, sanie și patinaj. Iar șahul îl jucăm în orice anotimp.', s: { obiecte: [...SEZOANE, ...SPORT_SEZON] } },
  { c: 'B', poza: 'arata', t: 'Oricare ar fi sportul, avem trei reguli de aur: echipament potrivit, loc amenajat și un adult lângă noi. Și ne încălzim înainte, mai ales pe frig, când mușchii sunt reci.', s: { obiecte: AUR } },
  { c: 'B', q: { text: 'Cu cine mergem la sanie, la patinoar sau la ștrand?', var: ['cu un adult', 'singuri', 'cu un coleg mic'], corect: 'cu un adult', bine: 'Corect! Adultul ne supraveghează și ne ajută dacă ceva nu merge bine.', rau: 'La sanie, la patinoar și la ștrand mergem doar cu un adult, care stă lângă noi.' }, s: { obiecte: cu(AUR, 'a3', { lumina: true }) } },

  // Iarna
  { cap: 1, c: 'B', poza: 'arata', t: 'Schiul și sania se fac doar pe o pârtie sigură. O pârtie sigură are zăpadă bătută și o pantă lină. E departe de drum, de apă și de copaci, iar la capăt are loc larg de oprire.', s: { obiecte: PARTIE } },
  { c: 'B', poza: 'arata', t: 'Echipamentul de iarnă: cască, mănuși, fular și haine calde, în mai multe straturi. Bocancii nu lasă apa să intre. La schi purtăm și ochelari speciali, care apără ochii de zăpada strălucitoare.', s: { obiecte: ECHIP } },
  { c: 'B', poza: 'arata', t: 'Pe pârtie, cel din fața ta are prioritate: tu îl vezi, el nu te vede. Îl ocolești de la distanță. Te oprești doar pe marginea pârtiei, unde te văd ceilalți.', s: { obiecte: [{ k: 'sk1', e: '⛷️', l: 'în față: are prioritate', x: 380, y: 110, m: 80 }, { k: 'sk2', e: '⛷️', l: 'tu: îl ocolești', x: 220, y: 250, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Pe sanie stăm așezați, cu picioarele înainte, niciodată pe burtă, cu capul înainte. Coborâm pe rând, doar când pârtia din fața noastră e liberă. Urcăm înapoi pe margine, nu pe mijloc.', s: { obiecte: SANIE } },
  { c: 'B', q: { text: 'Cum stăm pe sanie la coborâre?', var: ['cu picioarele înainte', 'pe burtă', 'în picioare'], corect: 'cu picioarele înainte', bine: 'Bravo! Așezați, cu picioarele înainte, ca să ne putem opri și feri capul.', rau: 'Pe sanie stăm așezați, cu picioarele înainte. Niciodată pe burtă, cu capul înainte.' } },
  { c: 'B', poza: 'arata', t: 'Frigul are și el semnale. Dacă degetele sau obrajii se fac albi, amorțiți ori ne dor, intrăm la cald și spunem imediat unui adult.', s: { obiecte: FRIG } },
  { c: 'B', poza: 'arata', t: 'Patinajul pe gheață îl facem doar pe patinoar, cu un adult. Pe lacurile și râurile înghețate nu călcăm niciodată: gheața poate crăpa, oricât de groasă pare.', s: { obiecte: GHEATA } },
  { c: 'B', poza: 'arata', t: 'Pe patinoar toți merg în același sens. La început purtăm cască și mănuși. Dacă am căzut, ținem degetele strânse în pumn și ne ridicăm repede: întâi în genunchi, apoi pe un picior.', s: { obiecte: [...cu(GHEATA, 'patine', { lumina: true }), et('sens', '➡️ toți în același sens', 312, 290, '#e0f2fe', 26)] } },
  { c: 'B', q: { text: 'Unde patinăm pe gheață?', var: ['pe patinoar', 'pe lacul înghețat', 'pe râul înghețat'], corect: 'pe patinoar', bine: 'Corect! Pe patinoar, cu un adult. Gheața de pe lacuri și râuri poate crăpa.', rau: 'Patinăm doar pe patinoar, cu un adult. Pe lacuri și râuri înghețate nu călcăm niciodată.' } },

  // Anotimpul cald
  { cap: 2, c: 'B', poza: 'arata', t: 'Primăvara și toamna mergem pe bicicletă și pe role. Pe bicicletă purtăm mereu cască. Pe role purtăm cască, genunchiere, cotiere și apărători pentru încheieturi. Mergem pe alei netede, departe de mașini.', s: { obiecte: ROLE } },
  { c: 'B', poza: 'arata', t: 'Vara înotăm doar cu un adult lângă noi, la piscină sau la o plajă cu salvamar. Steagul salvamarului ne spune: verde, se poate intra în apă; galben, atenție; roșu, nu intrăm.', s: { obiecte: STEAGURI } },
  { c: 'B', poza: 'arata', t: 'Nu sărim în apă necunoscută, pentru că nu știm cât e de adâncă. Colacul ajută, dar nu înlocuiește adultul. Iar pe plajă bem apă des, purtăm pălărie și stăm la umbră la amiază.', s: { obiecte: VARA } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un copil strigă după ajutor în apă?' },
  { c: 'B', poza: 'bucuros', t: 'Nu intri după el! Strigi imediat salvamarul sau un adult și arăți unde e copilul. Așa ajuți cu adevărat.', s: { obiecte: [{ k: 'colac', e: '🛟', x: 312, y: 130, m: 100 }, et('aj', 'Strig salvamarul sau un adult!', 312, 270, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Steagul salvamarului e roșu. Ce facem?', var: ['nu intrăm în apă', 'intrăm puțin', 'înotăm repede'], corect: 'nu intrăm în apă', bine: 'Corect! Steagul roșu înseamnă că intrarea în apă e interzisă. Ne jucăm pe plajă.', rau: 'Steagul roșu înseamnă că nu intrăm în apă deloc. Verde înseamnă că putem intra, cu un adult.' }, s: { obiecte: cu(STEAGURI, 'sr', { lumina: true }) } },

  // Șahul
  { cap: 3, c: 'B', poza: 'arata', t: 'Șahul e sportul minții. Tabla are șaizeci și patru de pătrățele, albe și negre. O așezăm așa încât fiecare jucător să aibă un pătrățel alb în colțul din dreapta.', s: { obiecte: [{ k: 'tabla', e: '♟️', x: 312, y: 120, m: 110 }], creta: ['64 de pătrățele', 'pătrățelul alb: în colțul din dreapta'], cretaY: 250 } },
  { c: 'B', q: { text: 'Fiecare jucător are șaisprezece piese. Numără pionii albului pe grupe de câte cinci. Câți sunt?', var: [8, 5, 6], corect: 8, bine: 'Bravo! O grupă de cinci și încă trei: opt pioni. Și negrul are tot opt.', rau: 'Avem o grupă de cinci pioni și încă trei. Cinci și cu trei fac opt.' }, s: { obiecte: PIONI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cum mută piesele: turnul merge drept, nebunul pe diagonală, iar regina și drept, și pe diagonală. Regele merge câte un singur pătrățel, în orice direcție.', s: { obiecte: PIESE } },
  { c: 'B', poza: 'arata', t: 'Calul sare în formă de L și poate sări peste alte piese. Pionul merge doar înainte, dar ia piesa adversarului pe diagonală.', s: { obiecte: PIESE2 } },
  { c: 'B', poza: 'arata', t: 'Albul mută primul, apoi pe rând. Regula piesei atinse: dacă atingi o piesă a ta, trebuie s-o muți. Scopul este șah-mat: regele adversarului nu mai are scăpare. La început și la final strângem mâna.', s: { obiecte: [{ k: 'rege', e: '♔', x: 312, y: 110, m: 100, lumina: true }], creta: ['Albul mută primul', 'Piesa atinsă se mută', 'Scopul: șah-mat'], cretaY: 220 } },
  { c: 'B', q: { text: 'Ce mișcare face calul la șah?', var: ['în formă de L', 'pe diagonală', 'un pătrățel'], corect: 'în formă de L', bine: 'Corect! Calul sare în formă de L și poate trece peste alte piese.', rau: 'Calul sare în formă de L. Pe diagonală merge nebunul, iar câte un pătrățel, regele.' }, s: { obiecte: cu(PIESE2, 'cal', { lumina: true }), creta: [] } },

  // Capcane și aplicații
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, capcanele. Gheața de pe lac pare groasă, dar poate crăpa. Sania îndreptată spre drum sau spre apă e periculoasă. Casca o purtăm și pe pârtia mică. Și nu intrăm niciodată în apă fără un adult.', s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Prietenul tău vrea să patineze pe lacul înghețat din parc. Ce îi spui?', var: ['mergem la patinoar', 'vin și eu', 'mergi tu primul'], corect: 'mergem la patinoar', bine: 'Bravo! Pe patinoar, cu un adult, patinăm în siguranță.', rau: 'Gheața lacului poate crăpa oricând. Îi propunem să mergem la patinoar, cu un adult.' }, s: { obiecte: cu(CAPCANE, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mara merge pe role. Are nevoie de o cască, două genunchiere, două cotiere și două apărători pentru încheieturi.', s: { obiecte: ROLE.map((o) => ({ ...o, l: { r1: '1 cască', r2: '2 genunchiere', r3: '2 cotiere', r4: '2 apărători' }[o.k] })), creta: ['1 + 2 + 2 + 2 = ?'], cretaY: 270 } },
  { c: 'B', q: { text: 'Câte protecții are Mara în total?', rostit: 'O cască, două genunchiere, două cotiere și două apărători. Câte protecții are Mara în total?', var: [7, 4, 6], corect: 7, bine: 'Corect! Unu și cu doi fac trei, și cu doi fac cinci, și cu încă doi fac șapte. Acum Mara e protejată.', rau: 'Adunăm: unu, plus doi, plus doi, plus doi. Unu și cu șase fac șapte.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile sporturilor din fiecare anotimp.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Sporturile anotimpurilor', randuri: ['Pârtie sigură, cu cască și pe rând', 'Gheață: doar pe patinoar, cu un adult', 'Apă: doar cu un adult, la steag verde', 'Vara: apă de băut, pălărie, umbră', 'Șah: mutăm pe rând, strângem mâna'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Schi și sanie pe pârtie sigură, cu cască. Patinăm pe gheață doar pe patinoar, cu un adult. Înotăm doar cu un adult. Vara bem apă și stăm la umbră. La șah mutăm pe rând.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('⛷️ La schi și la sanie purtăm mereu...', 'Ce purtăm mereu la schi și la sanie?', 'cască', ['șapcă', 'pălărie']),
    b('⛸️ Pe gheață patinăm doar...', 'Unde patinăm pe gheață?', 'pe patinoar', ['pe lacul înghețat', 'pe râul înghețat']),
    b('🟥 Steagul salvamarului e roșu. Ce facem?', 'Steagul salvamarului e roșu. Ce facem?', 'nu intrăm în apă', ['intrăm puțin', 'sărim în apă']),
    // mediu
    e('🛷 Pe sanie coborâm...', 'Cum coborâm pe sanie?', 'cu picioarele înainte', ['cu capul înainte', 'în picioare'], 'Pe sanie stăm așezați, cu picioarele înainte, și coborâm pe rând.'),
    e('Pe pârtie, prioritate are...', null, 'cel din față', ['cel mai rapid', 'cel din spate'], 'Cel din fața ta nu te vede. Tu îl vezi și îl ocolești de la distanță.'),
    e('♘ La șah, calul mută...', 'Cum mută calul la șah?', 'în formă de L', ['pe diagonală', 'un pătrățel'], 'Calul sare în formă de L. Nebunul merge pe diagonală, regele câte un pătrățel.'),
    // de gândire
    e('Un copil strigă după ajutor în apă. Ce faci?', null, 'chem salvamarul', ['sar după el', 'plec acasă'], 'Nu intrăm în apă după el. Strigăm salvamarul sau un adult și arătăm unde e copilul.'),
    e('Albul are 8 pioni, negrul tot 8. Câți pioni sunt pe tablă?', 'Albul are opt pioni, iar negrul tot opt. Câți pioni sunt pe tablă?', 16, [8, 18], 'Adunăm: opt și cu opt.'),
  ];
}
