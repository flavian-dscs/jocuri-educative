// Istorie, clasa a IV-a (varianta Integrală): Mihai Viteazul — toată lecția de la școală, spusă concis.
// Ce știm deja: cele trei țări locuite de români, domnii (voievozii), Imperiul Otoman și tributul, aliații. Mihai, ban al
// Craiovei, domn al Țării Românești din 1593; Liga Sfântă; ridicarea din 1594. Călugăreni (1595): podul peste Neajlov,
// Mihai în fruntea oștenilor, țara eliberată în toamnă cu ajutorul aliaților. Unirea: Șelimbăr și Alba Iulia (1599),
// Moldova (1600), titlul, sigiliul cu trei steme. Unirea a durat câteva luni; amintirea (1859, 1918, Alba Iulia, 1 Decembrie);
// izvoarele istorice și operele literare (Nicolae Bălcescu, George Coșbuc), statuia din București. Exersăm: axa timpului,
// ordinea faptelor. Capcane: secolul anului 1600, cele trei uniri, țara lui Mihai nu era România de azi, „Viteazul” e un
// supranume. Fără descrieri de lupte, fără moarte. Varianta De bază: cl4-istorie-mihai-viteazul. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-mihai-viteazul-integral', baza: 'cl4-istorie-mihai-viteazul', titlu: 'Mihai Viteazul', icon: '⚔️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-mihai-viteazul'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Domn al Țării Românești', 'Călugăreni, 1595', 'Unirea de la 1600', 'Amintirea și izvoarele', 'Exersăm împreună', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri (obiectele stau la ~150 px)
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim și Ce știm deja
const START = [ob('s1', '⚔️', 'Mihai Viteazul', 312, 130, 120), et('s2', 'viteaz = curajos', 312, 290, '#fde68a', 24)];
const TARI = (lum = []) => [
  et('t1', 'Transilvania (Ardealul)', 250, 70, '#fde68a', 20), et('t2', 'Moldova', 500, 110, '#bbf7d0', 20), et('t3', 'Țara Românească', 300, 180, '#bfdbfe', 20),
].map((o) => (lum.includes(o.k) ? { ...o, lumina: true } : o));
const OTOMAN = [ob('o1', '👑', 'domnul (voievodul)', 112, 120, 76), ob('o2', '🏰', 'Imperiul Otoman', 312, 120, 76), ob('o3', '💰', 'tributul', 512, 120, 76), et('o4', 'TRIBUT: bani ceruți de o țară mai puternică', 312, 260, '#fecaca', 18), et('o5', 'ALIAT: țară prietenă, care ajută', 312, 315, '#bbf7d0', 18)];

// Domn al Țării Românești
const DOMN = [ob('d1', '🛡️', 'ban al Craiovei', 112, 120, 76), ob('d2', '👑', 'domn din 1593', 312, 120, 76), ob('d3', '🤝', 'Liga Sfântă', 512, 120, 76), et('d4', 'BAN: mare dregător, conducea Oltenia', 312, 260, '#fffbea', 18), et('d5', '1594: refuză să mai plătească tributul', 312, 315, '#fde68a', 18)];

// Călugăreni
const CALUGARENI = [ob('c1', '🌉', 'podul peste Neajlov', 160, 120, 90), ob('c2', '💪', 'Mihai, în fruntea oștenilor', 464, 120, 90), et('c3', 'Călugăreni, 1595: țara apărată cu mult curaj', 312, 270, '#fde68a', 18), et('c4', 'oastea lui Sinan Pașa era mult mai mare', 312, 320, '#fecaca', 17)];
const GIURGIU = [ob('g1', '⛰️', 'Mihai așteaptă aliații', 160, 120, 90), ob('g2', '🏞️', 'țara eliberată, toamna', 464, 120, 90), et('g3', 'oastea otomană trece înapoi Dunărea, pe la Giurgiu', 312, 280, '#bbf7d0', 17)];

// Unirea
const ANI = [et('a1', '1599: Șelimbăr, apoi Alba Iulia', 312, 260, '#fffbea', 17), et('a2', '1600: și Moldova', 312, 300, '#fffbea', 17)];
const SCAUN = [ob('s1', '🏰', 'Alba Iulia', 312, 110, 100), et('s2', '1 noiembrie 1599: Mihai intră în Alba Iulia', 312, 240, '#fde68a', 19), et('s3', 'CETATE DE SCAUN = orașul de unde se conducea țara', 312, 300, '#fffbea', 17)];
const TITLU = [et('ti', '„domn al Țării Românești, al Ardealului', 312, 110, '#fffbea', 19), et('ti2', 'și a toată Țara Moldovei”', 312, 160, '#fffbea', 19), et('ti3', '1600: prima unire a celor trei țări', 312, 260, '#bbf7d0', 21)];
const SIGILIU = [ob('g1', '🦅', 'acvila: Țara Românească', 112, 130, 76), ob('g2', '🐂', 'capul de bour: Moldova', 312, 130, 76), ob('g3', '🏰', 'stema Transilvaniei', 512, 130, 76), et('g4', 'sigiliul lui Mihai: trei steme împreună', 312, 290, '#fde68a', 20)];

// Amintirea și izvoarele
const SFARSIT = [ob('f1', '👀', 'vecinii nu voiau o țară mare', 160, 130, 90), ob('f2', '💔', 'țările se despart din nou', 464, 130, 90), et('f3', 'unirea a durat doar câteva luni', 312, 290, '#fde68a', 20)];
const AMINTIRE = [et('m1', '1859: Unirea Principatelor (Cuza)', 312, 80, '#fffbea', 19), et('m2', '1918: Marea Unire, la Alba Iulia', 312, 140, '#fffbea', 19), et('m3', '1 Decembrie: Ziua Națională a României', 312, 200, '#bbf7d0', 19), et('m4', 'unirea face puterea', 312, 290, '#fde68a', 24)];
const IZVOARE = [ob('i1', '📜', 'documente cu sigiliul lui', 112, 120, 70), ob('i2', '✉️', 'scrisori', 312, 120, 70), ob('i3', '📖', 'cronici', 512, 120, 70), et('i4', 'IZVOR ISTORIC: urmă din trecut', 312, 260, '#fde68a', 20), et('i5', 'din care aflăm ce s-a întâmplat', 312, 310, '#fffbea', 18)];
const SCRIERI = [ob('w1', '📖', 'Nicolae Bălcescu', 112, 120, 70), ob('w2', '✍️', 'George Coșbuc', 312, 120, 70), ob('w3', '🗽', 'statuia din București', 512, 120, 70), et('w4', '„Românii supt Mihai-Voievod Viteazul”', 312, 250, '#fffbea', 18), et('w5', 'poezia „Pașa Hassan”', 312, 300, '#fffbea', 18)];

// Exersăm: axa 1500 – 2000, pas de un secol
const X1 = 50, P1 = 110, x1 = (an) => Math.round(X1 + ((an - 1500) / 100) * P1);
const AXA = { k: 'axa', img: axaImg(['1500', '1600', '1700', '1800', '1900', '2000'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const U1 = (l = false) => pe('u1', '⚔️', '1600', x1(1600), l), U2 = (l = false) => pe('u2', '🤝', '1859', x1(1859), l), U3 = (l = false) => pe('u3', '🇷🇴', '1918', x1(1918), l);
const LEG = [et('l1', '1600: unirea lui Mihai Viteazul', 312, 36, '#fffbea', 16), et('l2', '1859: Unirea Principatelor (Cuza)', 312, 72, '#fffbea', 16), et('l3', '1918: Marea Unire', 312, 108, '#fffbea', 16)];
const ORDINE = [
  et('r1', 'ban al Craiovei', 312, 50, '#fffbea', 19), et('r2', '1593: domn al Țării Românești', 312, 105, '#fffbea', 19),
  et('r3', '1595: Călugăreni', 312, 160, '#fffbea', 19), et('r4', '1599: Alba Iulia', 312, 215, '#fffbea', 19), et('r5', '1600: Moldova; unirea', 312, 270, '#bbf7d0', 19),
];

// Capcane
const SEC = [et('k1', '1501 – 1600: secolul al XVI-lea', 312, 100, '#fffbea', 21), et('k2', '1600 → ultimul an al secolului', 312, 170, '#fecaca', 21), et('k3', '1601 → începe secolul al XVII-lea', 312, 240, '#bbf7d0', 21)];
const FARA = [...TARI(['t1', 't2', 't3']), et('t4', 'Dobrogea: atunci, sub stăpânire otomană', 430, 260, '#fecaca', 17)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre Mihai Viteazul: cine a fost, cum și-a apărat țara și cum a unit, pentru prima dată, cele trei țări locuite de români.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut statuia lui în București, călare pe un cal. De ce i se spune Viteazul?' },
  { c: 'B', poza: 'arata', t: 'Viteaz înseamnă curajos. Viteazul nu e un nume de familie, ci un supranume, primit pentru curajul lui.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum peste patru sute de ani, românii trăiau în trei țări: Țara Românească, Moldova și Transilvania, numită și Ardeal. Vorbeau aceeași limbă și aveau obiceiuri asemănătoare, dar fiecare țară avea alt conducător.', s: { obiecte: TARI(['t1', 't2', 't3']) } },
  { c: 'B', q: { text: 'Câte țări locuite de români erau în vremea lui Mihai?', var: [3, 2, 5], corect: 3, bine: 'Corect! Țara Românească, Moldova și Transilvania.', rau: 'Erau trei: Țara Românească, Moldova și Transilvania.' } },
  { c: 'B', poza: 'arata', t: 'Conducătorii Țării Românești și ai Moldovei se numeau domni sau voievozi. La sud de Dunăre era Imperiul Otoman, foarte mare și puternic. El cerea țărilor românești tribut, adică bani plătiți în fiecare an.', s: { obiecte: OTOMAN } },
  { c: 'B', q: { text: 'Ce era tributul?', var: ['bani ceruți de o țară mai puternică', 'un fel de cetate', 'o sărbătoare de iarnă'], corect: 'bani ceruți de o țară mai puternică', bine: 'Bravo! Țările românești plăteau tribut Imperiului Otoman.', rau: 'Tributul era o sumă de bani pe care o țară mai puternică o cerea alteia.' }, s: { obiecte: cu(OTOMAN, 'o4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce nu refuzau să plătească?' },
  { c: 'B', poza: 'arata', t: 'O țară mică, singură, cu greu putea să se apere de un imperiu atât de mare. De aceea, domnii căutau aliați: țări prietene, care să-i ajute.', s: { obiecte: cu(OTOMAN, 'o5', { lumina: true }) } },

  // Domn al Țării Românești
  { cap: 2, c: 'B', poza: 'arata', t: 'Înainte să fie domn, Mihai a fost ban al Craiovei, un mare dregător care conducea Oltenia. În toamna anului o mie cinci sute nouăzeci și trei, a devenit domn al Țării Românești.', s: { obiecte: cu(DOMN, ['d1', 'd2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Tributul creștea mereu, iar țara sărăcea. Mihai s-a alăturat Ligii Sfinte, o alianță a mai multor țări creștine din Europa împotriva Imperiului Otoman. În o mie cinci sute nouăzeci și patru, a refuzat să mai plătească tributul.', s: { obiecte: cu(DOMN, ['d3', 'd5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce funcție avea Mihai înainte să devină domn?', var: ['ban al Craiovei', 'domn al Moldovei', 'rege al Transilvaniei'], corect: 'ban al Craiovei', bine: 'Corect! Ca ban al Craiovei, Mihai conducea Oltenia.', rau: 'Înainte de domnie, Mihai a fost ban al Craiovei, un mare dregător al Țării Românești.' }, s: { obiecte: DOMN } },
  { c: 'B', q: { text: 'Ce era Liga Sfântă?', var: ['o alianță împotriva Imperiului Otoman', 'o școală din Craiova', 'un oraș din Moldova'], corect: 'o alianță împotriva Imperiului Otoman', bine: 'Bravo! Mai multe țări s-au unit ca să se apere împreună.', rau: 'Liga Sfântă era o alianță a mai multor țări, care se apărau împreună de Imperiul Otoman.' }, s: { obiecte: DOMN } },

  // Călugăreni, 1595
  { cap: 3, c: 'B', poza: 'arata', t: 'În vara anului o mie cinci sute nouăzeci și cinci, o oaste otomană foarte mare, condusă de Sinan Pașa, a intrat în Țara Românească. Oastea lui Mihai era mult mai mică.', s: { obiecte: CALUGARENI.slice(2) } },
  { c: 'B', poza: 'arata', t: 'Mihai a ales cu grijă locul: la Călugăreni, lângă un pod îngust peste râul Neajlov, cu mlaștini în jur. Acolo, oastea cea mare nu se putea desfășura. Când oștenii au început să șovăie, Mihai a pornit chiar el în fruntea lor și le-a dat curaj.', s: { obiecte: CALUGARENI } },
  { c: 'C', poza: 'gandeste', t: 'Și după aceea, oastea otomană a plecat?' },
  { c: 'B', poza: 'arata', t: 'Nu imediat, fiindcă era încă foarte mare. Mihai s-a retras spre munți și a așteptat ajutorul aliaților. În toamnă, împreună cu oastea venită din Transilvania, a eliberat țara, iar oastea otomană a trecut înapoi Dunărea, pe la Giurgiu.', s: { obiecte: GIURGIU } },
  { c: 'B', q: { text: 'Unde a pornit Mihai chiar el în fruntea oștenilor, în 1595?', rostit: 'Unde a pornit Mihai chiar el în fruntea oștenilor, în o mie cinci sute nouăzeci și cinci?', var: ['la Călugăreni', 'la Vaslui', 'la Rovine'], corect: 'la Călugăreni', bine: 'Bravo! La Călugăreni, lângă podul peste Neajlov.', rau: 'Vasluiul e legat de Ștefan cel Mare, iar Rovine de Mircea cel Bătrân. Mihai a fost la Călugăreni.' }, s: { obiecte: CALUGARENI } },
  { c: 'B', q: { text: 'De ce a ales Mihai locul de lângă podul îngust?', var: ['oastea mare nu se putea desfășura acolo', 'era aproape de mare', 'acolo era cetatea lui de scaun'], corect: 'oastea mare nu se putea desfășura acolo', bine: 'Corect! Între pod și mlaștini, numărul mare de oșteni nu mai ajuta.', rau: 'Locul era îngust și mlăștinos. Acolo, oastea cea mare nu se putea desfășura.' }, s: { obiecte: CALUGARENI } },

  // Unirea de la 1600
  { cap: 4, c: 'B', poza: 'arata', t: 'Mihai visa ca românii din cele trei țări să fie împreună. În o mie cinci sute nouăzeci și nouă a trecut munții în Transilvania. După victoria de la Șelimbăr, lângă Sibiu, a intrat în Alba Iulia, cetatea de scaun a Transilvaniei, la întâi noiembrie.', s: { obiecte: SCAUN } },
  { c: 'B', q: { text: 'Ce înseamnă „cetate de scaun”?', var: ['orașul de unde se conducea țara', 'o cetate făcută din scaune', 'un sat de munte'], corect: 'orașul de unde se conducea țara', bine: 'Bravo! Alba Iulia era orașul de unde se conducea Transilvania.', rau: 'Nu are legătură cu scaunele! Cetatea de scaun era orașul de unde conducătorul își conducea țara.' }, s: { obiecte: SCAUN } },
  { c: 'B', poza: 'arata', t: 'În primăvara anului o mie șase sute a ajuns și în Moldova. Pentru prima dată, cele trei țări aveau același conducător. Mihai se numea domn al Țării Românești, al Ardealului și a toată Țara Moldovei.', s: { obiecte: [...TARI(['t1', 't2', 't3']), ...ANI] } },
  { c: 'B', poza: 'arata', t: 'Pe sigiliul cu care întărea documentele erau stemele celor trei țări, împreună: acvila Țării Românești, capul de bour al Moldovei și stema Transilvaniei.', s: { obiecte: SIGILIU } },
  { c: 'C', poza: 'bucuros', t: 'Deci sigiliul era ca un semn: trei țări, un singur domn!' },
  { c: 'B', q: { text: 'În ce an a unit Mihai Viteazul cele trei țări?', var: [1600, 1859, 1918], corect: 1600, bine: 'Corect! În o mie șase sute, Mihai a fost domn al celor trei țări.', rau: 'O mie opt sute cincizeci și nouă e Unirea Principatelor, iar o mie nouă sute optsprezece e Marea Unire. Mihai a unit cele trei țări în o mie șase sute.' }, s: { obiecte: TITLU } },
  { c: 'B', q: { text: 'Ce stemă reprezenta Moldova pe sigiliul lui Mihai?', var: ['capul de bour', 'acvila', 'un leu cu coroană'], corect: 'capul de bour', bine: 'Bravo! Capul de bour este stema Moldovei. Acvila era a Țării Românești.', rau: 'Acvila reprezenta Țara Românească. Moldova avea capul de bour.' }, s: { obiecte: SIGILIU } },

  // Amintirea și izvoarele
  { cap: 5, c: 'B', poza: 'arata', t: 'Unirea a durat doar câteva luni. Conducătorii țărilor vecine nu voiau o țară românească mare și puternică, iar unii boieri, adică marii stăpâni de pământ, nu-l mai sprijineau pe Mihai. Cele trei țări s-au despărțit din nou.', s: { obiecte: SFARSIT } },
  { c: 'C', poza: 'gandeste', t: 'Atunci a fost totul degeaba?' },
  { c: 'B', poza: 'arata', t: 'Deloc! Mihai a arătat că românii pot fi împreună. În o mie opt sute cincizeci și nouă s-au unit Moldova și Țara Românească. Iar în o mie nouă sute optsprezece, Marea Unire s-a hotărât tot la Alba Iulia, la întâi decembrie, care azi este Ziua Națională a României.', s: { obiecte: AMINTIRE } },
  { c: 'B', q: { text: 'În ce oraș s-a hotărât Marea Unire, același oraș în care intrase Mihai?', var: ['Alba Iulia', 'Suceava', 'Craiova'], corect: 'Alba Iulia', bine: 'Corect! Alba Iulia este numită și orașul unirii.', rau: 'Mihai a intrat în Alba Iulia, iar Marea Unire s-a hotărât tot acolo.' }, s: { obiecte: AMINTIRE } },
  { c: 'B', poza: 'arata', t: 'Cum știm toate acestea? Din izvoare istorice, adică urme rămase din trecut: documente întărite cu sigiliul lui Mihai, scrisori trimise de el și cronici scrise de oamenii acelor vremuri.', s: { obiecte: IZVOARE } },
  { c: 'B', poza: 'arata', t: 'Mai târziu, istoricul Nicolae Bălcescu a scris cartea Românii supt Mihai-Voievod Viteazul. Poetul George Coșbuc a scris poezia Pașa Hassan, despre curajul lui Mihai la Călugăreni. În poezii și în legende, faptele sunt uneori înfrumusețate. Iar în București, Mihai are o statuie în fața Universității.', s: { obiecte: SCRIERI } },
  { c: 'B', q: { text: 'Care dintre acestea este un izvor istoric din vremea lui Mihai?', var: ['un document cu sigiliul lui', 'un desen animat de azi', 'o poveste inventată ieri'], corect: 'un document cu sigiliul lui', bine: 'Bravo! Documentul a rămas chiar din vremea lui Mihai.', rau: 'Un izvor istoric este o urmă rămasă din trecut, cum e un document întărit cu sigiliul lui Mihai.' }, s: { obiecte: IZVOARE } },
  { c: 'B', q: { text: 'Cine a scris cartea „Românii supt Mihai-Voievod Viteazul”?', var: ['Nicolae Bălcescu', 'George Coșbuc', 'Grigore Ureche'], corect: 'Nicolae Bălcescu', bine: 'Corect! Istoricul Nicolae Bălcescu. Coșbuc a scris poezia Pașa Hassan.', rau: 'Coșbuc a scris poezia Pașa Hassan, iar Ureche a fost cronicar al Moldovei. Cartea e scrisă de Nicolae Bălcescu.' }, s: { obiecte: SCRIERI } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Așezăm cele trei uniri pe axa timpului, cu pasul de un secol. Prima este unirea lui Mihai, din o mie șase sute.', s: { obiecte: [AXA, ...U1(true), LEG[0]] } },
  { c: 'C', poza: 'bucuros', t: 'Apoi Unirea Principatelor, din o mie opt sute cincizeci și nouă, și Marea Unire, din o mie nouă sute optsprezece!', s: { obiecte: [AXA, ...U1(), ...U2(true), ...U3(true), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la unirea lui Mihai (1600) până la Unirea Principatelor (1859)?', rostit: 'Câți ani au trecut de la unirea lui Mihai, din o mie șase sute, până la Unirea Principatelor, din o mie opt sute cincizeci și nouă?', var: [259, 159, 359], corect: 259, bine: 'Corect! O mie opt sute cincizeci și nouă minus o mie șase sute fac două sute cincizeci și nouă de ani.', rau: 'Scădem: o mie opt sute cincizeci și nouă minus o mie șase sute fac două sute cincizeci și nouă de ani.' }, s: { obiecte: [AXA, ...U1(true), ...U2(true), ...U3(), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani au trecut de la începutul domniei lui Mihai (1593) până la unirea din 1600?', rostit: 'Câți ani au trecut de la începutul domniei lui Mihai, în o mie cinci sute nouăzeci și trei, până la unirea din o mie șase sute?', var: [7, 17, 70], corect: 7, bine: 'Bravo! Doar șapte ani. Mihai a făcut lucruri mari în puțin timp.', rau: 'Scădem: o mie șase sute minus o mie cinci sute nouăzeci și trei fac șapte ani.' } },
  { c: 'B', poza: 'arata', t: 'Acum punem în ordine faptele lui Mihai: întâi ban al Craiovei, apoi domn, apoi Călugăreni, Alba Iulia și, la sfârșit, Moldova.', s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'Care dintre aceste fapte s-a petrecut prima?', var: ['Mihai devine domn', 'Mihai intră în Alba Iulia', 'Mihai ajunge în Moldova'], corect: 'Mihai devine domn', bine: 'Corect! Întâi a devenit domn, apoi a mers în Transilvania și, la urmă, în Moldova.', rau: 'Ordinea este: domn, Călugăreni, Alba Iulia, Moldova. Primul a fost începutul domniei.' }, s: { obiecte: ORDINE } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: anul o mie șase sute se termină în două zerouri, deci încheie un secol. Este ultimul an al secolului al șaisprezecelea, nu primul al secolului al șaptesprezecelea.', s: { obiecte: SEC } },
  { c: 'B', q: { text: 'Anul 1600 face parte din secolul:', rostit: 'Anul o mie șase sute face parte din secolul:', var: ['al șaisprezecelea', 'al șaptesprezecelea'], corect: 'al șaisprezecelea', bine: 'Corect! Este ultimul an al secolului al șaisprezecelea.', rau: 'Anii terminați în două zerouri încheie un secol. O mie șase sute este ultimul an al secolului al șaisprezecelea.' }, s: { obiecte: cu(SEC, 'k2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu încurcăm unirile. Mihai a unit trei țări, pentru scurt timp. Cuza a unit doar Moldova și Țara Românească. Marea Unire a adus Transilvania, Basarabia și Bucovina alături de România. Iar țara lui Mihai nu era România de azi: Dobrogea, de exemplu, era atunci sub stăpânire otomană.', s: { obiecte: FARA } },
  { c: 'B', q: { text: 'Care unire a durat doar câteva luni?', var: ['unirea lui Mihai Viteazul', 'Marea Unire'], corect: 'unirea lui Mihai Viteazul', bine: 'Bravo! Unirea lui Mihai a durat puțin, dar a rămas un exemplu.', rau: 'Marea Unire a rămas până azi. Unirea lui Mihai a durat doar câteva luni.' }, s: { obiecte: [AXA, ...U1(true), ...U2(), ...U3(), ...LEG] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cuvântul Viteazul nu este numele de familie al lui Mihai. Este un supranume, primit pentru curaj. La fel, Mircea a fost numit cel Bătrân, iar Ștefan, cel Mare.', s: { obiecte: START } },
  { c: 'B', q: { text: 'Ce fel de nume este „Viteazul”?', var: ['un supranume, primit pentru curaj', 'numele tatălui lui', 'numele orașului lui'], corect: 'un supranume, primit pentru curaj', bine: 'Corect! Oamenii l-au numit Viteazul pentru curajul lui.', rau: 'Viteazul este un supranume: Mihai l-a primit pentru curajul lui.' }, s: { obiecte: START } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre Mihai Viteazul.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Trei țări românești: Țara Românească, Moldova, Transilvania (Ardealul).', 'Mihai: ban al Craiovei, apoi domn al Țării Românești din 1593.', 'Liga Sfântă; 1594: refuză tributul cerut de Imperiul Otoman.', 'Călugăreni, 1595: Mihai în fruntea oștenilor; țara a fost apărată.', '1599: Alba Iulia; 1600: Moldova. Prima unire a celor trei țări.', 'Sigiliul cu trei steme. Unirea a durat câteva luni.', 'Exemplu pentru 1859 și 1918. Izvoare: documente, scrisori, cronici.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['tribut: bani ceruți de o țară mai puternică', 'ban: mare dregător, conducătorul Olteniei', 'aliat: țară prietenă, care ajută', 'cetate de scaun: orașul de unde se conducea țara', 'sigiliu: semn cu care se întăreau documentele', 'izvor istoric: urmă din trecut'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'În vremea lui Mihai, românii trăiau în trei țări: Țara Românească, Moldova și Transilvania (Ardealul).',
    'Mihai a fost ban al Craiovei, apoi domn al Țării Românești din 1593.',
    'Țara plătea tribut Imperiului Otoman. Mihai s-a alăturat Ligii Sfinte și, în 1594, a refuzat tributul.',
    'La Călugăreni (1595), lângă podul peste Neajlov, Mihai a pornit chiar el în fruntea oștenilor și a apărat țara.',
    '1599: intră în Alba Iulia; 1600: ajunge în Moldova. Este prima unire a celor trei țări românești.',
    'Titlul: „domn al Țării Românești, al Ardealului și a toată Țara Moldovei”. Sigiliul avea trei steme.',
    'Unirea a durat câteva luni, dar a fost un exemplu pentru Unirea din 1859 și Marea Unire din 1918.',
    'Despre Mihai aflăm din izvoare istorice (documente, scrisori, cronici) și din opere scrise mai târziu (Nicolae Bălcescu, George Coșbuc).',
  ],
  cuvinte: [
    { cuvant: 'tribut', sens: 'bani ceruți de o țară mai puternică' },
    { cuvant: 'ban', sens: 'mare dregător care conducea Oltenia' },
    { cuvant: 'aliat', sens: 'țară prietenă, care ajută' },
    { cuvant: 'cetate de scaun', sens: 'orașul de unde se conducea țara' },
    { cuvant: 'sigiliu', sens: 'semn cu care se întăreau documentele' },
    { cuvant: 'izvor istoric', sens: 'urmă rămasă din trecut, din care aflăm ce s-a întâmplat' },
  ],
  intrebari: [
    { q: 'Ce țări a unit Mihai Viteazul și în ce an?', r: 'Țara Românească, Transilvania și Moldova, în 1600.' },
    { q: 'Unde a fost Mihai în fruntea oștenilor, în 1595?', r: 'La Călugăreni, lângă podul peste râul Neajlov.' },
    { q: 'De ce este important Mihai Viteazul?', r: 'A unit primul cele trei țări românești; unirea lui a fost un exemplu pentru 1859 și 1918.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Mihai Viteazul a unit primul cele trei țări, în o mie șase sute.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce înseamnă „viteaz”?', null, 'curajos', ['înțelept', 'bogat'], 'Mihai a fost numit Viteazul pentru curajul lui.'),
    e('Ce alt nume are Transilvania?', null, 'Ardeal', ['Banat', 'Muntenia'], 'Transilvania se mai numește Ardeal.'),
    e('Ce țară a condus întâi Mihai Viteazul?', null, 'Țara Românească', ['Moldova', 'Transilvania'], 'Mihai a devenit domn al Țării Românești în o mie cinci sute nouăzeci și trei.'),
    e('Câte țări a unit Mihai Viteazul?', null, 3, [2, 5], 'Țara Românească, Transilvania și Moldova.'),
    // mediu
    e('Ce plătea Țara Românească Imperiului Otoman?', null, 'tribut', ['chirie', 'amenzi'], 'Tributul era o sumă mare de bani, care creștea mereu.'),
    e('În ce oraș a intrat Mihai în 1599?', 'În ce oraș a intrat Mihai în o mie cinci sute nouăzeci și nouă?', 'Alba Iulia', ['Suceava', 'Iași'], 'Alba Iulia era cetatea de scaun a Transilvaniei.'),
    e('Peste ce râu era podul de la Călugăreni?', null, 'Neajlov', ['Olt', 'Prut'], 'Lângă podul îngust peste Neajlov, Mihai și-a apărat țara.'),
    e('Ce era pe sigiliul lui Mihai?', null, 'stemele celor trei țări', ['o hartă a lumii', 'un vapor'], 'Sigiliul avea împreună acvila, capul de bour și stema Transilvaniei.'),
    e('Cine a scris o carte despre Mihai Viteazul?', null, 'Nicolae Bălcescu', ['Grigore Ureche', 'Ion Creangă'], 'Istoricul Nicolae Bălcescu: „Românii supt Mihai-Voievod Viteazul”.'),
    e('Ce este un izvor istoric?', null, 'o urmă din trecut', ['un izvor de apă de munte', 'o poveste inventată'], 'Documentele, scrisorile și cronicile sunt izvoare istorice.'),
    // de gândire
    e('Ordinea corectă a unirilor este:', null, 'Mihai, Cuza, Marea Unire', ['Cuza, Mihai, Marea Unire', 'Marea Unire, Mihai, Cuza'], 'O mie șase sute, apoi o mie opt sute cincizeci și nouă, apoi o mie nouă sute optsprezece.'),
    e('Anul 1600 este:', 'Anul o mie șase sute este:', 'ultimul an al secolului al XVI-lea', ['primul an al secolului al XVII-lea', 'în secolul al XV-lea'], 'Anii terminați în două zerouri încheie un secol.'),
    e('De ce domnii țărilor românești căutau aliați?', null, 'o țară mică singură greu se apăra de un imperiu', ['voiau să plătească mai mult tribut', 'nu aveau deloc oaste'], 'Împreună cu țări prietene, se puteau apăra mai bine.'),
    e('De ce este 1 Decembrie Ziua Națională?', 'De ce este întâi decembrie Ziua Națională?', 'atunci s-a hotărât Marea Unire, la Alba Iulia', ['atunci Mihai a devenit domn', 'atunci a fost lupta de la Călugăreni'], 'Marea Unire s-a hotărât la Alba Iulia, în o mie nouă sute optsprezece, la întâi decembrie.'),
  ];
}
