// Istorie, clasa a IV-a (varianta Completă): Mihai Viteazul, pe larg. Cele trei țări românești; Mihai, domn al Țării
// Românești din 1593; tributul cerut de Imperiul Otoman; Călugăreni (1595), Mihai în fruntea oștenilor; Alba Iulia (1599),
// Moldova (1600), prima unire, titlul și sigiliul cu trei steme; unirea a durat puțin; amintirea: Nicolae Bălcescu,
// statuia din București, exemplul pentru 1859 și 1918; exersăm: axa celor trei uniri (1600, 1859, 1918), socoteli de ani;
// capcane: anul 1600 e în secolul al XVI-lea, cele trei uniri diferite, unirea lui Mihai nu e România de azi (fără
// Dobrogea); aplicăm: „unirea face puterea” în viața clasei. Fără descrieri de lupte.
// Varianta De bază: cl4-istorie-mihai-viteazul. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-mihai-viteazul-complet', baza: 'cl4-istorie-mihai-viteazul', titlu: 'Mihai Viteazul', icon: '⚔️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-mihai-viteazul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim
const START = [ob('s1', '⚔️', 'Mihai Viteazul', 312, 130, 120), et('s2', 'viteaz = curajos', 312, 290, '#fde68a', 24)];
const TARI = (lum = []) => [
  et('t1', 'Transilvania (Ardealul)', 250, 70, '#fde68a', 20), et('t2', 'Moldova', 500, 110, '#bbf7d0', 20), et('t3', 'Țara Românească', 300, 180, '#bfdbfe', 20),
].map((o) => (lum.includes(o.k) ? { ...o, lumina: true } : o));

// Descoperim
const DOMN = [ob('d1', '👑', 'domn din 1593', 112, 130, 80), ob('d2', '💰', 'tribut tot mai mare', 312, 130, 80), ob('d3', '🏳️', 'dorința de libertate', 512, 130, 80), et('d4', 'TRIBUT: bani ceruți de o țară mai puternică', 312, 290, '#fecaca', 18)];
const CALUGARENI = [ob('c1', '🌉', 'podul de la Călugăreni', 170, 130, 90), ob('c2', '💪', 'Mihai, în fruntea oștenilor', 460, 130, 90), et('c3', 'Călugăreni, 1595: țara apărată cu mult curaj', 312, 290, '#fde68a', 18)];
const ANI = [et('a1', '1593: domn al Țării Românești', 312, 260, '#fffbea', 17), et('a2', '1599: intră în Alba Iulia', 312, 295, '#fffbea', 17), et('a3', '1600: și Moldova', 312, 330, '#fffbea', 17)];
const TITLU = [et('ti', '„domn al Țării Românești, al Ardealului', 312, 120, '#fffbea', 19), et('ti2', 'și a toată Țara Moldovei”', 312, 170, '#fffbea', 19), et('ti3', '1600: prima unire a celor trei țări', 312, 270, '#bbf7d0', 21)];
const SIGILIU = [ob('g1', '🦅', 'Țara Românească', 112, 130, 80), ob('g2', '🐂', 'Moldova', 312, 130, 80), ob('g3', '🏰', 'Transilvania', 512, 130, 80), et('g4', 'sigiliul lui Mihai: trei steme într-unul', 312, 290, '#fde68a', 20)];
const SFARSIT = [ob('f1', '👀', 'vecinii nu voiau o țară mare', 170, 130, 90), ob('f2', '💔', 'țările se despart din nou', 460, 130, 90), et('f3', 'unirea a durat puțin, dar n-a fost uitată', 312, 290, '#fde68a', 19)];
const AMINTIRE = [ob('m1', '📖', 'Nicolae Bălcescu', 170, 130, 90), ob('m2', '🗽', 'statuia din București', 460, 130, 90), et('m3', 'Bălcescu: „Românii supt Mihai-Voievod Viteazul”', 312, 290, '#fffbea', 17)];

// Exersăm: axa 1500 – 2000, pas de un secol
const X1 = 50, P1 = 110, x1 = (an) => Math.round(X1 + ((an - 1500) / 100) * P1);
const AXA = { k: 'axa', img: axaImg(['1500', '1600', '1700', '1800', '1900', '2000'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const U1 = (l = false) => pe('u1', '⚔️', '1600', x1(1600), l), U2 = (l = false) => pe('u2', '🤝', '1859', x1(1859), l), U3 = (l = false) => pe('u3', '🇷🇴', '1918', x1(1918), l);
const LEG = [et('l1', '1600: unirea lui Mihai Viteazul', 312, 36, '#fffbea', 16), et('l2', '1859: Unirea Principatelor (Cuza)', 312, 72, '#fffbea', 16), et('l3', '1918: Marea Unire', 312, 108, '#fffbea', 16)];

// Capcane și Aplicăm
const SEC = [et('k1', '1501 – 1600: secolul al XVI-lea', 312, 100, '#fffbea', 21), et('k2', '1600 → ultimul an al secolului', 312, 170, '#fecaca', 21), et('k3', '1601 → începe secolul al XVII-lea', 312, 240, '#bbf7d0', 21)];
const FARA = [...TARI(['t1', 't2', 't3']), et('t4', 'Dobrogea: atunci, sub stăpânire otomană', 430, 260, '#fecaca', 17)];
const CLASA = [ob('j1', '🧩', 'fiecare aduce o piesă', 112, 130, 80), ob('j2', '🤝', 'lucrăm împreună', 312, 130, 80), ob('j3', '🏆', 'reușim mai mult', 512, 130, 80), et('j4', 'unirea face puterea', 312, 290, '#bbf7d0', 24)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi îl cunoaștem pe Mihai Viteazul, domnul care a reușit, pentru prima dată, să unească cele trei țări locuite de români.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut statuia lui în București, călare pe un cal. De ce e atât de cinstit?' },
  { c: 'B', poza: 'arata', t: 'Pentru că a fost primul care a adus sub aceeași conducere Țara Românească, Transilvania și Moldova. În ele trăiau români care vorbeau aceeași limbă și aveau obiceiuri asemănătoare, dar fiecare țară avea alt conducător.', s: { obiecte: TARI() } },
  { c: 'B', q: { text: 'Câte țări locuite de români erau în vremea lui Mihai?', var: [3, 2, 5], corect: 3, bine: 'Corect! Țara Românească, Transilvania și Moldova.', rau: 'Erau trei: Țara Românească, Transilvania și Moldova.' }, s: { obiecte: TARI(['t1', 't2', 't3']) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Mihai a devenit domn al Țării Românești în o mie cinci sute nouăzeci și trei. Țara trebuia să plătească Imperiului Otoman un tribut, adică o sumă mare de bani, care creștea mereu. Mihai a hotărât să-și elibereze țara.', s: { obiecte: DOMN } },
  { c: 'B', poza: 'arata', t: 'În o mie cinci sute nouăzeci și cinci, o oaste otomană foarte mare a intrat în țară. La Călugăreni, lângă un pod îngust, Mihai a pornit chiar el în fruntea oștenilor și le-a dat curaj. Țara a fost apărată, iar vestea faptei lui s-a dus departe.', s: { obiecte: CALUGARENI } },
  { c: 'B', q: { text: 'Ce era tributul?', var: ['bani ceruți de o țară mai puternică', 'un fel de cetate', 'o sărbătoare de iarnă'], corect: 'bani ceruți de o țară mai puternică', bine: 'Bravo! Țara Românească plătea tribut Imperiului Otoman, iar suma creștea mereu.', rau: 'Tributul era o sumă de bani pe care o țară mai puternică o cerea alteia.' }, s: { obiecte: cu(DOMN, 'd4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mihai visa ca românii din cele trei țări să fie împreună. În o mie cinci sute nouăzeci și nouă, a trecut munții și a intrat în Alba Iulia, cetatea de scaun a Transilvaniei, unde a fost primit cu mare alai.', s: { obiecte: [...TARI(['t1']), ...ANI.slice(0, 2)] } },
  { c: 'B', poza: 'arata', t: 'În o mie șase sute a ajuns și în Moldova. Pentru prima dată, cele trei țări aveau același conducător. Mihai se numea domn al Țării Românești, al Ardealului și a toată Țara Moldovei.', s: { obiecte: [...TARI(['t1', 't2', 't3']), ...ANI] } },
  { c: 'B', poza: 'arata', t: 'Pe sigiliul lui, cu care întărea documentele, erau stemele celor trei țări, împreună: acvila Țării Românești, capul de bour al Moldovei și stema Transilvaniei.', s: { obiecte: SIGILIU } },
  { c: 'B', q: { text: 'Ce arăta sigiliul lui Mihai, cu cele trei steme?', var: ['că cele trei țări erau unite', 'că Mihai iubea animalele', 'că Mihai era negustor'], corect: 'că cele trei țări erau unite', bine: 'Corect! Cele trei steme pe același sigiliu arătau unirea celor trei țări.', rau: 'Stemele erau semnele țărilor. Toate trei pe același sigiliu arătau că țările erau unite sub Mihai.' }, s: { obiecte: SIGILIU } },
  { c: 'B', poza: 'arata', t: 'Unirea nu a durat mult. Conducătorii țărilor vecine nu voiau o țară românească mare și puternică, iar unii boieri nu-l mai sprijineau pe Mihai. Curând, cele trei țări s-au despărțit din nou.', s: { obiecte: SFARSIT } },
  { c: 'B', poza: 'arata', t: 'Fapta lui nu a fost uitată. Peste mai bine de două sute de ani, istoricul Nicolae Bălcescu a scris o carte despre el: Românii supt Mihai-Voievod Viteazul. Iar în București i s-a ridicat o statuie, în fața Universității.', s: { obiecte: AMINTIRE } },
  { c: 'B', q: { text: 'Cine a scris cartea „Românii supt Mihai-Voievod Viteazul”?', var: ['Nicolae Bălcescu', 'Mihai Eminescu', 'Grigore Ureche'], corect: 'Nicolae Bălcescu', bine: 'Bravo! Istoricul Nicolae Bălcescu a scris despre Mihai și despre unirea lui.', rau: 'Eminescu a fost poet, iar Ureche, cronicar al Moldovei. Cartea despre Mihai e scrisă de Nicolae Bălcescu.' }, s: { obiecte: AMINTIRE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'În istoria noastră sunt trei uniri importante. Le așezăm pe axa timpului, cu pasul de un secol. Prima este unirea lui Mihai, din o mie șase sute.', s: { obiecte: [AXA, ...U1(true), LEG[0]] } },
  { c: 'C', poza: 'gandeste', t: 'Pe a doua o știu: Unirea Principatelor, din o mie opt sute cincizeci și nouă. Iar a treia este Marea Unire, din o mie nouă sute optsprezece!', s: { obiecte: [AXA, ...U1(), ...U2(true), ...U3(true), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la unirea lui Mihai (1600) până la Unirea Principatelor (1859)?', rostit: 'Câți ani au trecut de la unirea lui Mihai, din o mie șase sute, până la Unirea Principatelor, din o mie opt sute cincizeci și nouă?', var: [259, 159, 359], corect: 259, bine: 'Corect! O mie opt sute cincizeci și nouă minus o mie șase sute fac două sute cincizeci și nouă de ani: mai bine de două secole și jumătate.', rau: 'Scădem: o mie opt sute cincizeci și nouă minus o mie șase sute fac două sute cincizeci și nouă de ani.' }, s: { obiecte: [AXA, ...U1(true), ...U2(true), ...U3(), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la începutul domniei lui Mihai (1593) până la unirea din 1600?', rostit: 'Câți ani au trecut de la începutul domniei lui Mihai, în o mie cinci sute nouăzeci și trei, până la unirea din o mie șase sute?', var: [7, 17, 70], corect: 7, bine: 'Bravo! O mie șase sute minus o mie cinci sute nouăzeci și trei fac șapte ani. Mihai a făcut lucruri mari în puțin timp.', rau: 'Scădem: o mie șase sute minus o mie cinci sute nouăzeci și trei fac șapte ani.' } },
  { c: 'B', poza: 'arata', t: 'Observă ceva: fiecare unire a pornit de la amintirea celei dinainte. Oamenii din o mie opt sute cincizeci și nouă și din o mie nouă sute optsprezece își aminteau de Mihai.', s: { obiecte: [AXA, ...U1(true), ...U2(), ...U3(), ...LEG] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: în ce secol a fost unirea lui Mihai? Anul o mie șase sute se termină în două zerouri, deci încheie un secol. Este ultimul an al secolului al șaisprezecelea, nu primul al celui de-al șaptesprezecelea.', s: { obiecte: SEC } },
  { c: 'B', q: { text: 'Anul 1600 face parte din secolul:', rostit: 'Anul o mie șase sute face parte din secolul:', var: ['al șaisprezecelea', 'al șaptesprezecelea'], corect: 'al șaisprezecelea', bine: 'Corect! Anul o mie șase sute este ultimul an al secolului al șaisprezecelea.', rau: 'Anii terminați în două zerouri încheie un secol. O mie șase sute este ultimul an al secolului al șaisprezecelea.' }, s: { obiecte: cu(SEC, 'k2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu încurcăm cele trei uniri. Mihai a unit trei țări, pentru scurt timp. Cuza a unit doar Moldova și Țara Românească. Iar Marea Unire le-a adus pe toate împreună, pentru totdeauna.', s: { obiecte: [AXA, ...U1(), ...U2(), ...U3(), ...LEG] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: țara lui Mihai nu era România de azi. De exemplu, Dobrogea era atunci sub stăpânire otomană și nu a făcut parte din unirea lui.', s: { obiecte: FARA } },
  { c: 'B', q: { text: 'Care unire a durat doar puțin timp?', var: ['unirea lui Mihai Viteazul', 'Marea Unire'], corect: 'unirea lui Mihai Viteazul', bine: 'Bravo! Unirea lui Mihai a durat puțin. Marea Unire din o mie nouă sute optsprezece a rămas.', rau: 'Marea Unire a rămas până azi. Unirea lui Mihai a durat doar puțin timp.' }, s: { obiecte: [AXA, ...U1(true), ...U2(), ...U3(), ...LEG] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Românii spun: unirea face puterea. Și în clasă e la fel. La un proiect, fiecare aduce o piesă: unul desenează, altul scrie, altul caută informații. Împreună, reușiți mai mult decât singuri.', s: { obiecte: CLASA } },
  { c: 'B', q: { text: 'Clasa voastră face un afiș despre Mihai Viteazul. Ce e cel mai bine?', var: ['fiecare ajută cu ce știe mai bine', 'face unul singur tot afișul', 'se ceartă cine îl face'], corect: 'fiecare ajută cu ce știe mai bine', bine: 'Foarte bine! Așa lucrează o echipă unită.', rau: 'Un afiș iese cel mai bine când fiecare ajută cu ce știe. Unirea face puterea!' }, s: { obiecte: CLASA } },
  { c: 'C', poza: 'bucuros', t: 'Eu pot desena harta cu cele trei țări și cu stemele lor!' },
  { c: 'B', poza: 'arata', t: 'Minunat! Iar dacă treci prin București, oprește-te la statuia lui Mihai, din fața Universității, și amintește-ți ce ai aflat azi.', s: { obiecte: AMINTIRE } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Mihai Viteazul.', s: { obiecte: [], card: { titlu: '⭐ Mihai Viteazul', randuri: ['Domn al Țării Românești din 1593; Călugăreni, 1595.', '1599: Alba Iulia; 1600: Moldova. Prima unire a celor trei țări.', 'Sigiliul cu trei steme; „domn al Țării Românești, al Ardealului și a toată Țara Moldovei”.', 'Unirea a durat puțin, dar a fost un exemplu pentru 1859 și 1918.', 'Anul 1600 este ultimul an al secolului al șaisprezecelea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Mihai Viteazul: prima unire a celor trei țări, în o mie șase sute.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce înseamnă „viteaz”?', null, 'curajos', ['înțelept', 'bogat'], 'Mihai a fost numit Viteazul pentru curajul lui.'),
    b('Ce alt nume are Transilvania?', null, 'Ardeal', ['Banat', 'Muntenia'], 'Transilvania se mai numește Ardeal.'),
    b('În ce oraș a intrat Mihai în 1599?', 'În ce oraș a intrat Mihai în o mie cinci sute nouăzeci și nouă?', 'Alba Iulia', ['Suceava', 'Iași'], 'Alba Iulia era cetatea de scaun a Transilvaniei.'),
    // mediu
    e('Unde a fost Mihai în fruntea oștenilor, în 1595?', 'Unde a fost Mihai în fruntea oștenilor, în o mie cinci sute nouăzeci și cinci?', 'la Călugăreni', ['la Posada', 'la Vaslui'], 'La Călugăreni, lângă podul îngust.'),
    e('Ce plătea Țara Românească Imperiului Otoman?', null, 'tribut', ['chirie', 'amenzi'], 'Tributul era o sumă mare de bani, care creștea mereu.'),
    e('Unde se află statuia lui Mihai Viteazul din București?', null, 'în fața Universității', ['în Alba Iulia', 'la Suceava'], 'Statuia călare a lui Mihai este în fața Universității din București.'),
    // de gândire
    e('Ordinea corectă a unirilor este:', null, 'Mihai, Cuza, Marea Unire', ['Cuza, Mihai, Marea Unire', 'Marea Unire, Mihai, Cuza'], 'O mie șase sute, apoi o mie opt sute cincizeci și nouă, apoi o mie nouă sute optsprezece.'),
    e('Anul 1600 este:', 'Anul o mie șase sute este:', 'ultimul an al secolului al șaisprezecelea', ['primul an al secolului al șaptesprezecelea', 'în secolul al cincisprezecelea'], 'Anii terminați în două zerouri încheie un secol.'),
  ];
}
