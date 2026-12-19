// Educație fizică, clasa a III-a (varianta Completă): Ne ajutăm – cele trei feluri de ajutor (cu mâinile, cu vorba,
// prin cooperare); sprijinul și asigurarea, poziția asiguratorului și prinderea de braț sau de mijloc; ajutorul cerut
// și acceptat; exercițiile în perechi (fixarea gleznelor, oglinda, pase în doi) și semnalul de oprire; capcanele
// (împinsul, apăsarea la întinderi, colegul căzut nu se ridică în grabă); sfatul în trei părți; jocuri de cooperare
// (Cercul călător, Mingea pe pătură, recordul de pase al echipei). Profesor: Iepu.
import { FINAL, coloanaCuv, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-ajutor-coleg-complet', baza: 'cl3-sport-ajutor-coleg', titlu: 'Ne ajutăm: sprijin și cooperare la exerciții', icon: '🤝', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-ajutor-cooperare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const FELURI = coloanaCuv([['f1', '✋ cu mâinile: sprijin și asigurare'], ['f2', '💬 cu vorba: sfat și încurajare'], ['f3', '🤝 cu jocul: cooperare']], 110, { m: 23, bg: '#e0f2fe' }, 80);
const SPAS = randCuv([['sp', 'SPRIJIN: îl țin ușor'], ['as', 'ASIGURARE: mâinile pregătite']], 90, { m: 21, bg: '#fef9c3' });
const BANCA = [...SPAS, { k: 'banca', w: 'banca de gimnastică', box: true, m: 20, bg: '#d6c4a8', x: 312, y: 300 }, { k: 'ped', e: '🚶', m: 70, x: 312, y: 225 }];
const POZITIE = coloanaCuv([['p1', 'lateral, aproape de coleg'], ['p2', 'picioarele ușor depărtate'], ['p3', 'genunchii puțin îndoiți'], ['p4', 'palmele spre el, privirea pe el']], 90, { m: 22, bg: '#bbf7d0' }, 72);
const PERECHI = [
  { k: 'abd', e: '🧘', m: 76, l: 'abdomene: țin gleznele', x: 110, y: 130 },
  { k: 'ogl', e: '🪞', m: 76, l: 'oglinda: copiez lent', x: 312, y: 130 },
  { k: 'pase', e: '🏐', m: 76, l: 'pase în doi', x: 514, y: 130 },
];
const GRESELI = coloanaCuv([['x1', '❌ îl împing, ca să se grăbească'], ['x2', '❌ apăs pe el la întinderi'], ['x3', '❌ îl ridic repede când cade'], ['x4', '❌ râd când greșește']], 80, { m: 21, bg: '#fee2e2' }, 74);
const SFAT = coloanaCuv([['s1', '1. ce a reușit'], ['s2', '2. un singur lucru de schimbat'], ['s3', '3. o încurajare']], 100, { m: 24, bg: '#bbf7d0' }, 80);
const cerc = (n, cx = 312, cy = 190, rx = 200, ry = 130) =>
  Array.from({ length: n }, (_, i) => ({ k: `c${i}`, e: '🧒', m: 42, x: Math.round(cx + rx * Math.cos((2 * Math.PI * i) / n)), y: Math.round(cy + ry * Math.sin((2 * Math.PI * i) / n)) }));
const CERC = [...cerc(8), { k: 'hoop', e: '⭕', m: 60, x: 512, y: 190, l: 'cercul călător' }];
const PATURA = [
  { k: 'pat', w: 'pătura', box: true, m: 26, bg: '#ddd6fe', x: 312, y: 230 },
  { k: 'mg', e: '⚽', m: 50, x: 312, y: 110 },
  { k: 'u1', e: '🧒', m: 50, x: 170, y: 190 }, { k: 'u2', e: '👧', m: 50, x: 454, y: 190 },
  { k: 'u3', e: '👦', m: 50, x: 170, y: 290 }, { k: 'u4', e: '🧒', m: 50, x: 454, y: 290 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. La ora de sport, uneori reușim mai bine dacă ne ajută un coleg. Azi învățăm pe larg cum ajutăm în siguranță: cu mâinile, cu vorba și în jocurile de echipă.', s: { obiecte: [{ k: 'd', e: '🤝', x: 312, y: 160, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă vreau să ajut și îl încurc pe coleg?' },
  { c: 'B', poza: 'arata', t: 'Se poate întâmpla. Un ajutor dat greșit încurcă sau chiar rănește. De aceea există reguli. Întâi întrebăm: Te ajut? Apoi ajutăm doar cum ne-a arătat profesorul.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'La elementele grele de gimnastică, ca rostogolirile, podul sau lumânarea, ajută doar profesorul. Ele se fac numai pe saltea, la ora de sport. Nu le exersăm cu colegii în curte sau acasă.', s: { obiecte: [{ k: 'prof', e: '🧑‍🏫', m: 90, x: 200, y: 160, l: 'ajută profesorul' }, { k: 'salt', w: 'doar pe saltea', box: true, m: 24, bg: '#bfdbfe', x: 430, y: 160 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul fel de ajutor cu mâinile este sprijinul. Sprijinul înseamnă că ținem ușor colegul, ca să facă un exercițiu mai sigur. De exemplu, îl ținem de mână când merge prima dată pe banca de gimnastică.', s: { obiecte: cu(BANCA, 'sp', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea este asigurarea. Stăm aproape, cu mâinile pregătite, dar nu-l atingem. Intervenim doar dacă se dezechilibrează. Asigurarea e ca o plasă de siguranță pe care sperăm să n-o folosim.', s: { obiecte: cu(BANCA, 'as', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul merge pe bancă pentru prima dată și îți ține mâna la fiecare pas. Ce ajutor îi dai?', var: ['sprijin', 'asigurare', 'împingere'], corect: 'sprijin', bine: 'Corect! Îl ții ușor de mână, deci îi dai sprijin. Când va merge mai sigur, vei trece la asigurare.', rau: 'Când colegul se ține de mâna ta, îi dai sprijin. La asigurare stai aproape, dar nu-l atingi.' } },
  { c: 'B', poza: 'arata', t: 'Asiguratorul are o poziție anume. Stă lateral, aproape de coleg, cu picioarele ușor depărtate și genunchii puțin îndoiți. Palmele sunt îndreptate spre coleg, iar privirea stă doar pe el, nu pe restul sălii.', s: { obiecte: POZITIE } },
  { c: 'B', poza: 'arata', t: 'Mergem odată cu el, pas cu pas, de-a lungul băncii. Dacă se clatină, îl prindem ușor de braț sau de mijloc, niciodată de haine sau de gât. Îi dăm drumul încet, după ce și-a recăpătat echilibrul.', s: { obiecte: cu(POZITIE, ['p1', 'p4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde stai când asiguri un coleg care merge pe bancă?', var: ['lângă el, lateral', 'în fața lui', 'la capătul băncii'], corect: 'lângă el, lateral', bine: 'Bravo! Din lateral îl poți prinde repede și nu-i stai în drum.', rau: 'Asigurăm din lateral, aproape de coleg. În fața lui l-am încurca, iar de departe n-am ajunge la timp.' } },
  { c: 'B', poza: 'arata', t: 'Și cel ajutat are un rol. El spune clar ce îi trebuie: Ține-mă, te rog! sau Mă descurc, rămâi doar aproape. Cel care ajută ascultă și nu face mai mult decât i se cere.', s: { obiecte: randCuv([['r1', 'Ține-mă, te rog!'], ['r2', 'Mă descurc, rămâi aproape.']], 160, { m: 22, bg: '#fef9c3' }) } },
  { c: 'C', poza: 'bucuros', t: 'Deci întâi întreb, apoi ascult ce îmi răspunde colegul!' },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Multe exerciții se fac în perechi. La abdomene, partenerul îți ține gleznele lipite de podea. Apasă ferm, dar fără să strângă, și numără cu voce tare. Apoi schimbați rolurile.', s: { obiecte: cu(PERECHI, 'abd', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La oglinda, unul conduce cu mișcări lente, iar celălalt le copiază, ca în oglindă. Conducătorul alege mișcări pe care partenerul le poate urma. După un minut schimbați rolurile.', s: { obiecte: cu(PERECHI, 'ogl', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La pasele în doi, potrivim distanța și forța după partener. Dacă el prinde greu, ne apropiem un pas și pasăm mai ușor. Scopul e ca mingea să ajungă în mâinile lui, nu să-l învingem.', s: { obiecte: cu(PERECHI, 'pase', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare pereche are un semnal de oprire: cuvântul stop sau două bătăi cu palma în saltea. Când îl auzi, te oprești imediat, fără să mai termini mișcarea.', s: { obiecte: [], creta: ['STOP sau 2 bătăi cu palma', '= mă opresc imediat'], cretaY: 170 } },
  { c: 'C', poza: 'gandeste', t: 'Eu țin gleznele, iar colegul spune că îl doare spatele. Mai țin puțin, ca să terminăm numărătoarea?' },
  { c: 'B', poza: 'arata', t: 'Nu. Te oprești imediat și îl întrebi ce simte. Dacă durerea nu trece, îl chemi pe profesor. Numărătoarea nu e niciodată mai importantă decât colegul.' },
  { c: 'B', q: { text: 'Colegul bate de două ori cu palma în saltea. Ce faci?', var: ['mă opresc imediat', 'număr mai repede', 'termin mișcarea'], corect: 'mă opresc imediat', bine: 'Corect! Două bătăi cu palma înseamnă stop, la fel ca vorba stop.', rau: 'Semnalul de oprire se respectă imediat, chiar dacă mai era puțin de terminat.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele ajutorului. Unele par glume sau grabă nevinovată, dar pot răni un coleg.', s: { obiecte: GRESELI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Nu împingem colegul ca să meargă mai repede pe bancă. Iar la exercițiile de întindere nu apăsăm pe spatele sau pe picioarele lui. Fiecare se întinde doar cât simte o tensiune plăcută, fără durere.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul se apleacă spre vârfurile picioarelor și nu ajunge. Cum îl ajuți?', var: ['îl încurajez', 'îl apăs pe spate', 'râd de el'], corect: 'îl încurajez', bine: 'Bravo! Mobilitatea crește încet, de la o oră la alta. O apăsare îi poate întinde prea tare un mușchi.', rau: 'Nu apăsăm pe coleg la întinderi. Îl încurajăm, iar el ajunge mai departe cu timpul, prin exercițiu.' } },
  { c: 'B', poza: 'arata', t: 'Dacă un coleg cade și se lovește, nu-l ridicăm repede și nu-l tragem de mâini. Îl întrebăm ce îl doare și îl chemăm imediat pe profesor. Ceilalți se opresc și fac loc.', s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg a căzut și se ține de gleznă. Ce faci întâi?', var: ['chem profesorul', 'îl ridic repede', 'continui jocul'], corect: 'chem profesorul', bine: 'Corect! Profesorul știe să vadă dacă glezna e lovită. Ridicat în grabă, colegul se poate lovi mai rău.', rau: 'Întâi îl chemăm pe profesor și rămânem lângă coleg. Nu-l ridicăm în grabă.' } },
  { c: 'B', poza: 'arata', t: 'Ultima capcană e cea a vorbelor: râsul când cineva greșește. Un sfat bun are trei părți: ce i-a ieșit colegului, un singur lucru de schimbat și o încurajare. De exemplu: Ai ținut brațele drepte! Acum privește înainte. Îți iese!', s: { obiecte: SFAT } },
  { c: 'B', q: { text: 'Cu ce începe un sfat bun pentru coleg?', var: ['cu ce a reușit', 'cu ce a greșit', 'cu cine e mai bun'], corect: 'cu ce a reușit', bine: 'Bravo! Când află întâi ce a reușit, colegul ascultă și sfatul cu drag.', rau: 'Începem cu ce i-a ieșit bine, apoi un singur sfat și o încurajare.' }, s: { obiecte: cu(SFAT, 's1', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm totul în jocuri de cooperare, în care echipa reușește doar împreună. Primul este Cercul călător. Stăm în cerc, ne ținem de mâini și trecem un cerc de gimnastică peste corp, de la un copil la altul, fără să ne dăm drumul.', s: { obiecte: CERC } },
  { c: 'B', poza: 'arata', t: 'Al doilea este Mingea pe pătură. Patru copii țin o pătură de colțuri, cu o minge moale pe ea. La numărătoarea trei ridică toți deodată, mingea sare în sus și o prind înapoi pe pătură.', s: { obiecte: PATURA } },
  { c: 'B', q: { text: 'La Mingea pe pătură, mingea fuge mereu într-o parte. De ce?', var: ['nu ridicăm deodată', 'mingea e prea mică', 'pătura e nouă'], corect: 'nu ridicăm deodată', bine: 'Corect! Când toți ridică la fel și în același timp, mingea urcă drept.', rau: 'Dacă unul ridică mai devreme sau mai tare, mingea fuge spre ceilalți. Ridicăm toți deodată, la numărătoare.' } },
  { c: 'B', poza: 'arata', t: 'Al treilea joc: echipa numără pasele fără ca mingea să cadă, iar fiecare copil trebuie s-o primească măcar o dată. La prima încercare am reușit nouă pase, la a doua paisprezece.', s: { obiecte: [{ k: 'mg2', e: '🏐', m: 80, x: 312, y: 110 }], creta: ['încercarea 1: 9 pase', 'încercarea 2: 14 pase', '14 − 9 = ?'], cretaY: 200 } },
  { c: 'B', q: { text: 'Prima încercare: 9 pase. A doua: 14 pase. Cu câte pase a crescut recordul echipei?', rostit: 'Prima încercare: nouă pase. A doua: paisprezece pase. Cu câte pase a crescut recordul echipei?', var: [5, 4, 23], corect: 5, bine: 'Bravo! Paisprezece minus nouă fac cinci. Echipa s-a întrecut pe ea însăși cu cinci pase.', rau: 'Facem diferența: paisprezece minus nouă fac cinci pase în plus.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un coleg prinde mai greu? Să nu-i mai dăm mingea, ca să nu cadă?' },
  { c: 'B', poza: 'bucuros', t: 'Ba da, îi dăm! Îi pasăm mai ușor și de mai aproape. O echipă bună îl cheamă în joc pe fiecare, și pe colegul nou, și pe cel care stă deoparte.', s: { obiecte: [{ k: 'mg2', e: '🤝', m: 100, x: 312, y: 160, l: 'toți în joc' }], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ne ajutăm în siguranță.', s: { obiecte: [], card: { titlu: '⭐ Ne ajutăm în siguranță', randuri: ['Întreb dacă pot ajuta și ascult răspunsul', 'Sprijin: îl țin ușor. Asigurare: stau lateral, cu mâinile pregătite', 'La elementele grele ajută doar profesorul', 'Stop înseamnă stop; la căzătură chem profesorul', 'Sfatul: ce a reușit, un lucru de schimbat, o încurajare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Sprijinul înseamnă să țin ușor colegul, asigurarea să stau lateral, cu mâinile pregătite. La elementele grele ajută profesorul. În perechi ne oprim la semnal, iar în jocurile de cooperare reușim doar împreună.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Stau lângă coleg, cu mâinile pregătite, fără să-l ating. Este...', null, 'asigurarea', ['sprijinul', 'împingerea'], 'La asigurare stăm aproape, cu mâinile pregătite, și intervenim doar dacă colegul se clatină.'),
    b('La rostogoliri și la lumânare ajută doar...', null, 'profesorul', ['colegul de bancă', 'oricine'], 'Elementele grele de gimnastică se fac pe saltea, iar ajutorul îl dă doar profesorul.'),
    b('Colegul spune stop. Eu...', null, 'mă opresc imediat', ['termin mișcarea', 'mă grăbesc'], 'Semnalul de oprire se respectă imediat, de fiecare dată.'),
    // mediu
    e('Colegul se clatină pe bancă. Îl prind ușor de...', null, 'braț sau mijloc', ['haine', 'gât'], 'Prindem colegul ușor de braț sau de mijloc, niciodată de haine sau de gât.'),
    e('La exercițiile de întindere, pe colegul care se apleacă...', null, 'nu-l apăs', ['îl apăs tare', 'îl trag de mâini'], 'Fiecare se întinde doar cât simte o tensiune plăcută. Nu apăsăm pe coleg.'),
    e('Un coleg a căzut și se ține de gleznă. Eu...', null, 'chem profesorul', ['îl ridic repede', 'continui jocul'], 'Nu ridicăm în grabă colegul căzut. Îl chemăm pe profesor și rămânem lângă el.'),
    // de gândire
    e('La Mingea pe pătură, cum ridicăm pătura?', null, 'toți deodată', ['pe rând', 'cât mai tare'], 'Mingea urcă drept doar dacă toți ridică la fel și în același timp.'),
    e('🏐 Prima încercare: 11 pase. A doua: 18 pase. Recordul a crescut cu...', 'Prima încercare: unsprezece pase. A doua: optsprezece pase. Cu câte pase a crescut recordul?', 7, [6, 29], 'Facem diferența: optsprezece minus unsprezece fac șapte pase în plus.'),
  ];
}
