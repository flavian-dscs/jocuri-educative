// Istorie, clasa a IV-a (varianta Completă): Comunitatea locală și națională, pe larg. Urmele trecutului într-o localitate;
// comunitatea (oameni, reguli, griji și locuri comune); așezările și împărțirea teritoriului: sat, comună (cu primar),
// oraș, municipiu, județ, țară (41 de județe și municipiul București, în jur de 19 milioane de locuitori); de ce s-au
// așezat oamenii acolo (apă, pământ bun, pădure, drumuri); numele locurilor (Târgu Jiu, Târgu Mureș, Baia Mare –
// „baie” = mină, Câmpulung); casa țărănească (prispa, tinda, odaia cu soba, camera bună), materialele locului (lemn și
// șindrilă, stuf, chirpici, bordeiul); exersăm: potrivim casele cu locurile, tabelul „acum o sută de ani / azi”,
// meșteșugarii; capcane (comunitatea = oamenii, nu clădirile; satul nu e comuna; viața nu era la fel peste tot;
// comunitatea națională cuprinde toate etniile); aplicăm: cercetarea propriei localități în patru pași, muzeele satului
// (București, 1936; Dumbrava Sibiului). Varianta De bază: cl4-comunitatea-locala. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-comunitatea-locala-complet', baza: 'cl4-comunitatea-locala', titlu: 'Comunitatea locală și națională: teritoriu, locuințe și viața de zi cu zi', icon: '🏘️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-comunitatea-locala'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, fill = '#1f2937', g = 700) => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="${g}" fill="${fill}" text-anchor="middle">${t}</text>`;

// o casă țărănească veche: acoperiș înalt, pereți albi, prispă cu stâlpi de lemn
const casa = (x = 180, y = 170) => ({ k: 'casa', img: svg('<polygon points="20,80 160,10 300,80" fill="#92400e"/><rect x="40" y="80" width="240" height="100" fill="#f8fafc"/><rect x="70" y="105" width="40" height="40" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/><rect x="210" y="105" width="40" height="40" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/><rect x="140" y="110" width="40" height="70" fill="#a16207"/><rect x="30" y="172" width="260" height="14" fill="#b45309"/>' + [40, 110, 210, 280].map((x) => `<rect x="${x - 4}" y="80" width="8" height="92" fill="#78350f"/>`).join(''), 320, 190), x, y, m: 320, h: 190 });

// tabelul: acum o sută de ani, la sat, și azi
const tabel = (randuri, lum = -1) => {
  const CW = [150, 225, 225], RH = 40;
  let s = '', y = 0;
  const rand = (cel, fill, g) => {
    let x = 0;
    cel.forEach((c, i) => { s += `<rect x="${x + 1}" y="${y + 1}" width="${CW[i] - 2}" height="${RH - 2}" fill="${fill}" stroke="#94a3b8" stroke-width="1.5"/>${txt(x + CW[i] / 2, y + 26, c, 16, '#1f2937', g)}`; x += CW[i]; });
    y += RH;
  };
  rand(['', 'acum o sută de ani, la sat', 'azi'], '#fde68a', 700);
  randuri.forEach((r, i) => rand(r, i === lum ? '#fcd34d' : '#ffffff', 400));
  return { k: 'tab', img: svg(s, 600, y + 2), x: 312, y: 30 + (y + 2) / 2, m: 600, h: y + 2 };
};
const IERI = [
  ['lumina', 'lampa cu gaz', 'becul electric'], ['apa', 'de la fântână', 'de la robinet'], ['căldura', 'soba cu lemne', 'calorifere, sobe'],
  ['drumul', 'cu căruța, pe jos', 'cu mașina, autobuzul'], ['cumpărăturile', 'la târg', 'la magazin, la piață'],
];

const VECHE = [casa(), ob('v1', '❓', 'cine a locuit aici?', 480, 150, 80)];
const DEF = [
  et('d1', 'comunitate: oamenii care trăiesc în același loc', 312, 70, '#fde68a', 19),
  et('d2', 'au reguli, griji și locuri comune', 312, 160, '#bbf7d0', 19),
  et('d3', 'se cunosc și se ajută unii pe alții', 312, 250, '#bfdbfe', 19),
];
const UNITATI = [
  et('u1', 'sat: așezare la țară', 312, 45, '#fef9e7', 18),
  et('u2', 'comună: unul sau mai multe sate, cu primărie', 312, 115, '#f5e6c4', 18),
  et('u3', 'oraș; municipiu: oraș mare și important', 312, 185, '#e7cfa4', 18),
  et('u4', 'județ: comunele și orașele unei zone', 312, 255, '#d6b48a', 18),
  et('u5', 'România: 41 de județe și municipiul București', 312, 325, '#fde68a', 18),
];
const ALES = [
  ob('a1', '💧', 'apă', 125, 120, 80), ob('a2', '🌾', 'pământ bun', 250, 120, 80), ob('a3', '🌲', 'pădure', 374, 120, 80), ob('a4', '🛤️', 'drumuri', 499, 120, 80),
  et('a5', 'aici și-au întemeiat oamenii satele', 312, 290, '#fde68a', 20),
];
const NUME = [
  et('n1', 'Târgu Jiu, Târgu Mureș ➜ târguri vechi', 312, 80, '#fde68a', 20),
  et('n2', 'Baia Mare ➜ baie însemna mină', 312, 170, '#bbf7d0', 20),
  et('n3', 'Câmpulung ➜ un câmp lung', 312, 260, '#bfdbfe', 20),
];
const PARTI = [
  casa(170, 180),
  et('p1', 'prispa: sub streașină', 480, 70, '#fde68a', 16), et('p2', 'tinda: la intrare', 480, 140, '#fde68a', 16),
  et('p3', 'odaia, cu soba sau vatra', 480, 210, '#fde68a', 16), et('p4', 'camera bună: la sărbători', 480, 280, '#fde68a', 16),
];
const CASE = [
  ob('h1', '🏔️', 'la munte', 110, 80, 76), ob('h2', '🌊', 'în Delta Dunării', 312, 80, 76), ob('h3', '🌾', 'la câmpie', 514, 80, 76),
  et('h4', 'lemn, șindrilă', 110, 210, '#fde68a', 19), et('h5', 'acoperiș de stuf', 312, 210, '#fde68a', 19), et('h6', 'chirpici', 514, 210, '#fde68a', 19),
  et('h7', 'bordeiul: casă pe jumătate în pământ', 312, 320, '#bbf7d0', 19),
];
const MESTESUGARI = [
  ob('m1', '🔨', 'fierarul', 90, 120, 74), ob('m2', '🏺', 'olarul', 240, 120, 74), ob('m3', '🪚', 'tâmplarul', 390, 120, 74), ob('m4', '🌾', 'morarul', 540, 120, 74),
  et('m5', 'potcoave, oale de lut, mobilă, făină', 312, 290, '#fde68a', 20),
];
const OAMENI = [ob('o1', '🏚️', 'doar clădiri', 200, 150, 100), ob('o2', '🧑‍🤝‍🧑', 'oamenii fac comunitatea', 430, 150, 100)];
const COMUNA = [
  et('c1', 'COMUNA', 312, 50, '#fde68a', 24), ob('c2', '🏛️', 'primăria', 312, 140, 64),
  et('c3', 'satul 1', 140, 260, '#ffffff', 20), et('c4', 'satul 2', 312, 260, '#ffffff', 20), et('c5', 'satul 3', 484, 260, '#ffffff', 20),
];
const ETNII = [
  et('e1', 'români', 110, 80, '#ffffff', 19), et('e2', 'maghiari', 312, 80, '#ffffff', 19), et('e3', 'romi', 514, 80, '#ffffff', 19),
  et('e4', 'germani', 110, 160, '#ffffff', 19), et('e5', 'ucraineni', 312, 160, '#ffffff', 19), et('e6', 'turci, tătari', 514, 160, '#ffffff', 19),
  et('e7', 'ruși lipoveni', 200, 240, '#ffffff', 19), et('e8', 'și alții', 430, 240, '#ffffff', 19),
  et('e9', 'toți: cetățeni ai României', 312, 330, '#fde68a', 21),
];
const FISA = [
  et('f1', '1. sat, comună, oraș? ce județ?', 312, 50, '#ffffff', 19),
  et('f2', '2. cea mai veche clădire: când? din ce?', 312, 125, '#ffffff', 19),
  et('f3', '3. interviu: cum arăta strada odinioară?', 312, 200, '#ffffff', 19),
  et('f4', '4. tabel: atunci și acum', 312, 275, '#ffffff', 19),
];
const MUZEE = [ob('z1', '🏡', 'Muzeul Satului', 170, 130, 100), ob('z2', '🌳', 'Dumbrava Sibiului', 454, 130, 100), et('z3', 'București, înființat în 1936', 170, 270, '#fde68a', 17), et('z4', 'muzeu în aer liber, Sibiu', 454, 270, '#fde68a', 17)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi, clepsidra care ține minte trecutul. Azi cercetăm un loc pe care îl crezi cunoscut: localitatea în care trăiești. O să vezi că fiecare stradă are o poveste.' },
  { c: 'C', poza: 'gandeste', t: 'Pe drumul spre școală trec pe lângă o casă veche, cu prispă și stâlpi de lemn. Cine o fi locuit acolo?', s: { obiecte: VECHE } },
  { c: 'B', poza: 'arata', t: 'Asta e o întrebare de istoric! Casele, străzile și numele locurilor păstrează urme ale trecutului. Oamenii care au trăit acolo înaintea noastră au format, ca și noi, o comunitate.' },
  { c: 'B', q: { text: 'Ce păstrează urme ale trecutului unei localități?', var: ['casele și numele locurilor', 'norii de pe cer', 'mașinile noi'], corect: 'casele și numele locurilor', bine: 'Bravo! Casele vechi și numele locurilor sunt mărturii despre cei care au trăit acolo.', rau: 'Norii și mașinile noi nu ne spun nimic despre trecut. Casele vechi și numele locurilor, da.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O comunitate este un grup de oameni care trăiesc în același loc, au reguli, griji și locuri comune, se cunosc și se ajută unii pe alții. Satul sau orașul tău este comunitatea ta locală.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Satele și orașele sunt așezări omenești. Unul sau mai multe sate formează o comună, condusă de un primar. Orașele mari și importante se numesc municipii. Comunele, orașele și municipiile dintr-o zonă formează un județ.', s: { obiecte: UNITATI.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'România are patruzeci și unu de județe și municipiul București, capitala. În ea trăiesc în jur de nouăsprezece milioane de oameni: ei formează comunitatea națională.', s: { obiecte: UNITATI } },
  { c: 'B', q: { text: 'Unul sau mai multe sate, cu o primărie, formează:', var: ['o comună', 'un județ', 'o țară'], corect: 'o comună', bine: 'Corect! Comuna cuprinde unul sau mai multe sate și are un primar.', rau: 'Satele, împreună, formează o comună, cu primăria ei. Județul este mult mai mare.' }, s: { obiecte: cu(UNITATI, 'u2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Oamenii nu s-au așezat la întâmplare. Și-au făcut satele lângă ape, unde aveau apă de băut și pește, pe pământ bun de arat, aproape de păduri, de unde luau lemne, și lângă drumuri, pe unde treceau negustorii.', s: { obiecte: ALES } },
  { c: 'B', poza: 'arata', t: 'Numele locurilor ne spun uneori povestea lor. Târgu Jiu și Târgu Mureș amintesc de târgurile de pe malul acestor râuri. Baia Mare amintește de mine, pentru că pe vremuri cuvântul baie însemna mină, iar Câmpulung înseamnă chiar câmp lung.', s: { obiecte: NUME } },
  { c: 'B', q: { text: 'Ce ne spune numele orașului Târgu Mureș?', var: ['acolo era un târg', 'acolo era o mină', 'acolo era o mare'], corect: 'acolo era un târg', bine: 'Bravo! Cuvântul târg din nume amintește de locul unde oamenii veneau să vândă și să cumpere.', rau: 'Numele începe cu cuvântul târg: acolo, pe malul Mureșului, era un târg.' }, s: { obiecte: cu(NUME, 'n1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Casa țărănească tradițională avea, de obicei, o prispă în față. Intrai în tindă, o încăpere mică, apoi în odaia unde se locuia, cu soba sau vatra. Multe case aveau și o cameră bună, păstrată pentru sărbători și oaspeți.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Casele se făceau din materialele locului: din lemn și șindrilă la munte, cu acoperiș de stuf în Deltă, din chirpici la câmpie. În unele zone de câmpie, oamenii locuiau demult în bordeie, case săpate pe jumătate în pământ, calde iarna și răcoroase vara.', s: { obiecte: CASE } },
  { c: 'B', q: { text: 'De ce se făceau multe case din chirpici la câmpie?', var: ['lemnul era puțin', 'era mai frumos', 'nu știau de lemn'], corect: 'lemnul era puțin', bine: 'Corect! La câmpie sunt puține păduri, dar pământ și paie erau din belșug.', rau: 'La câmpie erau puține păduri, așa că oamenii foloseau ce aveau: pământ amestecat cu paie.' }, s: { obiecte: cu(CASE, ['h3', 'h6'], { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum potrivești tu. Am o casă cu acoperiș gros de stuf, fără niciun copac înalt prin jur, doar ape și trestii. În care dintre cele trei locuri crezi că a fost construită?', s: { obiecte: CASE.slice(0, 6) } },
  { c: 'C', poza: 'gandeste', t: 'În Delta Dunării, pentru că acolo crește mult stuf, pe malul apelor.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Iar casa din bârne groase de lemn, cu acoperiș de șindrilă, e de la munte, de lângă păduri. Materialul casei ne spune unde a fost construită.', s: { obiecte: cu(CASE.slice(0, 6), ['h2', 'h5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum compară viața de zi cu zi într-un sat de acum o sută de ani cu cea de azi. Citește tabelul rând cu rând.', s: { obiecte: [tabel(IERI)] } },
  { c: 'B', q: { text: 'Acum o sută de ani, într-un sat, cum se încălzea casa iarna?', var: ['cu soba pe lemne', 'cu calorifere', 'cu aer condiționat'], corect: 'cu soba pe lemne', bine: 'Bravo! Soba încălzea odaia, iar pe ea se și gătea.', rau: 'Caloriferele și aerul condiționat nu existau la sat atunci. Casa se încălzea cu soba pe lemne.' }, s: { obiecte: [tabel(IERI, 2)] } },
  { c: 'B', poza: 'arata', t: 'Mulți oameni lucrau pământul și creșteau animale. Meșteșugarii lucrau pentru tot satul: fierarul potcovea caii și făcea unelte, olarul făcea oale de lut, tâmplarul făcea mobilă, iar morarul măcina grâul și porumbul.', s: { obiecte: MESTESUGARI } },
  { c: 'B', q: { text: 'Cine făcea oale și ulcele de lut?', var: ['olarul', 'fierarul', 'morarul'], corect: 'olarul', bine: 'Corect! Olarul modela lutul pe roata olarului, apoi ardea vasele în cuptor.', rau: 'Fierarul lucra fierul, morarul măcina grâul. Oalele de lut le făcea olarul.' }, s: { obiecte: cu(MESTESUGARI, 'm2', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: comunitatea nu înseamnă clădirile, ci oamenii. Dacă toți oamenii ar pleca dintr-un sat, ar rămâne casele, dar comunitatea n-ar mai fi acolo.', s: { obiecte: OAMENI } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: satul și comuna nu sunt același lucru. Comuna este mai mare: cuprinde unul sau mai multe sate și are o primărie, condusă de un primar.', s: { obiecte: COMUNA } },
  { c: 'B', q: { text: 'Care propoziție este corectă?', var: ['comuna cuprinde sate', 'satul cuprinde comune', 'satul este un județ'], corect: 'comuna cuprinde sate', bine: 'Bravo! Comuna e formată din unul sau mai multe sate.', rau: 'Comuna este mai mare decât satul: cuprinde unul sau mai multe sate.' }, s: { obiecte: cu(COMUNA, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să credem că oamenii de demult trăiau peste tot la fel. Un sat de munte nu semăna cu unul de la câmpie sau din Deltă. Iar casele vechi nu erau făcute la întâmplare: erau potrivite locului și vremii.', s: { obiecte: CASE } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: comunitatea națională nu e formată doar din cei care vorbesc aceeași limbă. În România trăiesc români, maghiari, romi, germani, ucraineni, turci, tătari, ruși lipoveni și alții. Toți sunt cetățeni ai țării.', s: { obiecte: ETNII } },
  { c: 'B', q: { text: 'Cine face parte din comunitatea națională?', var: ['toți cetățenii țării', 'doar cei din capitală', 'doar cei de la sat'], corect: 'toți cetățenii țării', bine: 'Corect! Toți cetățenii, de la sat sau de la oraș, de orice etnie, fac parte din comunitatea națională.', rau: 'Comunitatea națională îi cuprinde pe toți cetățenii țării, oriunde ar locui și orice limbă ar vorbi acasă.' }, s: { obiecte: cu(ETNII, 'e9', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum faci o cercetare despre localitatea ta, în patru pași. Primul: afli dacă locuiești într-un sat, într-o comună, într-un oraș sau într-un municipiu, și în ce județ.', s: { obiecte: FISA.slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'Al doilea: cauți cea mai veche clădire pe care o știi și întrebi când și din ce a fost construită. Al treilea: întrebi o persoană în vârstă cum arăta strada în copilăria ei.', s: { obiecte: FISA.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Al patrulea: faci un tabel cu două coloane, atunci și acum, și scrii ce s-a schimbat și ce a rămas la fel.', s: { obiecte: FISA } },
  { c: 'B', q: { text: 'Afli că pe locul blocului de azi era, acum o sută de ani, o livadă. Ce ai descoperit?', var: ['o schimbare în timp', 'o legendă', 'o greșeală'], corect: 'o schimbare în timp', bine: 'Bravo! Locul a rămas același, dar s-a schimbat felul în care îl folosesc oamenii.', rau: 'Nu e o legendă: este o schimbare în timp. Același loc a fost întâi livadă, apoi loc pentru bloc.' }, s: { obiecte: cu(FISA, 'f4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Poți vizita și un muzeu în aer liber: Muzeul Național al Satului din București, înființat în anul o mie nouă sute treizeci și șase, sau muzeul din Dumbrava Sibiului. Acolo intri chiar în casele de altădată.', s: { obiecte: MUZEE } },
  { c: 'C', poza: 'gandeste', t: 'Un vecin are o casă de peste o sută de ani. Pot să-l rog să ne povestească despre ea?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur, cu un adult alături și cu politețe. Așa ajungi să scrii o mică istorie a comunității tale.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre comunitate.', s: { obiecte: [], card: { titlu: '⭐ Comunitatea locală și națională', randuri: ['Comunitatea: oamenii unui loc, nu clădirile.', 'Satele formează comune; comunele și orașele, județe.', 'România: 41 de județe și municipiul București.', 'Casele vechi: din materialele locului.', 'Comparăm atunci și acum, ca să vedem schimbările.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Comunitatea înseamnă oamenii unui loc, cu reguli, griji și locuri comune.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce este o comunitate?', null, 'oamenii unui loc', ['un singur om', 'o clădire mare']),
    b('Din ce se făceau casele la munte?', null, 'din lemn', ['din stuf', 'din chirpici'], 'La munte sunt multe păduri, așa că oamenii foloseau lemnul.'),
    b('Cine conduce o comună?', null, 'primarul', ['directorul școlii', 'morarul'], 'Comuna are o primărie, condusă de un primar.'),
    // mediu
    e('Câte județe are România, pe lângă municipiul București?', null, 41, [8, 100], 'România are patruzeci și unu de județe și municipiul București, capitala.'),
    e('Ce era chirpiciul?', null, 'pământ cu paie, uscat', ['lemn de brad', 'stuf legat'], 'Chirpiciul este o cărămidă din pământ amestecat cu paie, uscată la soare.'),
    e('Cum se numea încăperea de la intrarea în casa țărănească?', null, 'tinda', ['prispa', 'podul'], 'Prispa era afară, sub streașină. Prin tindă intrai în casă.'),
    // de gândire
    e('Un oraș se numește Târgu Jiu. Ce ne spune numele?', null, 'acolo era un târg', ['acolo era o mină', 'acolo era un munte'], 'Cuvântul târg din nume amintește de locul unde se vindea și se cumpăra.'),
    e('De ce și-au făcut oamenii multe sate lângă râuri?', null, 'aveau apă și pește', ['nu bătea vântul', 'erau mai departe'], 'Lângă râuri aveau apă de băut, pește și pământ bun de arat.'),
  ];
}
