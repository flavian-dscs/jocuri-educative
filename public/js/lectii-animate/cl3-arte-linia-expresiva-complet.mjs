// Arte vizuale și abilități practice, clasa a III-a (varianta Completă): linia expresivă, hașura și schița – ce exprimă
// liniile (orizontală, oblică, în zigzag, ondulată); direcția, grosimea și apăsarea; linia modulată; duritatea creioanelor
// (H tare și deschis, B moale și negru, scara de la doi H la șase B); cum ținem creionul; hașura paralelă, încrucișată,
// curbă și punctarea; gradația; lumina, semiumbra, umbra proprie și umbra purtată; exersăm: schița unei căni (linii de
// construcție, întâi întregul, apoi detaliile, conturul modulat, hașuri după formă, estompa); capcane: conturul apăsat de
// la început, hașurile încâlcite, umbra pusă spre lumină; aplicăm: caietele de schițe ale lui Leonardo da Vinci, gravurile
// lui Albrecht Dürer, desenele cu peniță de trestie ale lui Van Gogh – din domeniul public, doar descrise; proiectul
// „natura statică”, cu siguranță (veioza o mânuiește un adult, ascuțitoarea în loc de cuțit). Varianta De bază:
// cl3-arte-linia-expresiva. Profesor: Penso.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-linia-expresiva-complet', baza: 'cl3-arte-linia-expresiva', titlu: 'Linia expresivă, hașura și schița', icon: '✏️', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-linia-expresiva'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
const GRAFIT = '#374151';
const eticheta = (k, w, x, y, m = 20, bg = '#fef3c7') => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
// o foaie albă cu un desen în grafit
const foaie = (corp, w, h) => svg(`<rect width="${w}" height="${h}" rx="8" fill="#f8fafc"/>${corp}`, w, h);
const tras = (d, g = 4, extra = '') => `<path d="${d}" stroke="${GRAFIT}" stroke-width="${g}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ce exprimă liniile
const LINII = [
  ['lo', 'M12 45 H108', 'orizontală', 'liniște'],
  ['lb', 'M18 75 L102 15', 'oblică', 'mișcare'],
  ['lz', 'M8 65 L28 25 L48 65 L68 25 L88 65 L108 25', 'zigzag', 'agitație'],
  ['lu', 'M8 45 Q23 20 38 45 T68 45 T98 45 T118 45', 'ondulată', 'blândețe'],
].flatMap(([k, d, l, sens], i) => [{ k, img: foaie(tras(d), 120, 90), m: 120, h: 90, l, x: 85 + i * 151, y: 160 }, { k: k + 's', w: sens, box: true, bg: '#fef3c7', c: INCHIS, m: 20, x: 85 + i * 151, y: 270 }]);
// linia modulată: se îngroașă la mijloc și se subțiază la capete
const MODULATA = foaie(`<path d="M15 75 Q150 -5 285 75 Q150 25 15 75 Z" fill="${GRAFIT}"/>`, 300, 100);
// scara de duritate a creioanelor
const CREIOANE = [['2H', '#e5e7eb'], ['H', '#d1d5db'], ['HB', '#9ca3af'], ['B', '#6b7280'], ['2B', '#4b5563'], ['4B', '#1f2937'], ['6B', '#030712']]
  .map(([w, bg], i) => ({ k: 'cr' + i, w, box: true, bg, c: i < 3 ? INCHIS : '#ffffff', m: 28, x: 70 + i * 81, y: 150 }));
// patru feluri de hașură
const linii = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const HASURI = [
  ['hp', linii(9, (i) => tras(`M${10 + i * 11} 100 L${30 + i * 11} 10`, 2.5)), 'paralelă'],
  ['hi', linii(9, (i) => tras(`M${10 + i * 11} 100 L${30 + i * 11} 10`, 2.5)) + linii(9, (i) => tras(`M${10 + i * 11} 10 L${30 + i * 11} 100`, 2.5)), 'încrucișată'],
  ['hc', linii(6, (i) => tras(`M10 ${20 + i * 15} Q55 ${2 + i * 15} 100 ${20 + i * 15}`, 2.5)), 'curbă'],
  ['hd', linii(42, (i) => `<circle cx="${12 + (i % 7) * 14 + (Math.floor(i / 7) % 2) * 7}" cy="${14 + Math.floor(i / 7) * 15}" r="2.6" fill="${GRAFIT}"/>`), 'punctare'],
].map(([k, corp, l], i) => ({ k, img: foaie(corp, 110, 110), m: 110, h: 110, l, x: 85 + i * 151, y: 165 }));
// gradația: liniile se îndesesc de la stânga la dreapta, iar la capăt se încrucișează
const GRADATIE = (() => {
  let x = 10, s = '';
  while (x < 500) { s += tras(`M${x} 70 L${x + 14} 10`, 2); x += Math.max(4, 34 - x / 16); }
  for (let y = 380; y < 500; y += 6) s += tras(`M${y} 10 L${y + 14} 70`, 2);
  return foaie(s, 520, 80);
})();
// sfera luminată din dreapta, cu umbra purtată pe masă, în stânga
const sfera = (dreapta) => foaie(
  `<defs><radialGradient id="g" cx="${dreapta ? '.68' : '.32'}" cy=".32" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#cbd5e1"/><stop offset="1" stop-color="#334155"/></radialGradient></defs>` +
    `<ellipse cx="${dreapta ? 95 : 205}" cy="205" rx="85" ry="14" fill="#475569" opacity=".7"/><circle cx="${dreapta ? 160 : 140}" cy="125" r="85" fill="url(#g)"/>`,
  300, 230,
);
const SFERA = sfera(true); // luminată din dreapta
const SFERA_STANGA = sfera(false); // luminată din stânga
// schița unei căni: liniile de construcție, apoi desenul gata, luminat din dreapta
const CONSTRUCTIE = tras('M150 15 V215', 2, 'stroke-dasharray="6 6" opacity=".6"') + tras('M90 50 H210 V200 H90 Z', 2, 'opacity=".6"') + tras('M90 50 A60 14 0 1 0 210 50 A60 14 0 1 0 90 50', 2, 'opacity=".6"') + tras('M210 80 A35 40 0 0 1 210 160', 2, 'opacity=".6"');
const CANA_SCHITA = foaie(CONSTRUCTIE, 300, 230);
const CANA_GATA = foaie(
  CONSTRUCTIE + '<ellipse cx="80" cy="205" rx="55" ry="10" fill="#475569" opacity=".55"/>' +
    linii(8, (i) => tras(`M${96 + i * 5} ${62 + i * 2} Q${100 + i * 5} 130 ${96 + i * 5} ${196}`, 2)) +
    tras('M90 50 V200', 6) + tras('M210 50 V200', 2.5) + tras('M90 200 Q150 214 210 200', 4) + tras('M90 50 A60 14 0 1 0 210 50 A60 14 0 1 0 90 50', 3) + tras('M210 80 A35 40 0 0 1 210 160', 3),
  300, 230,
);
// hașuri încâlcite și hașuri ordonate
const INCALCITE = foaie(linii(22, (i) => { const a = (i * 47) % 160, b = (i * 83) % 150; return tras(`M${20 + a % 120} ${15 + b % 110} L${30 + (a * 3) % 120} ${20 + (b * 7) % 110}`, 2.5); }), 160, 140);
const ORDONATE = foaie(linii(12, (i) => tras(`M${12 + i * 12} 125 L${32 + i * 12} 15`, 2.5)), 160, 140);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi creionul e unealta noastră principală. Aflăm cum vorbește o linie, cum facem un obiect să pară rotund cu hașuri și cum lucrează un artist la o schiță.' },
  { c: 'C', poza: 'gandeste', t: 'Liniile vorbesc? Și ce spun?' },
  { c: 'B', poza: 'arata', t: 'Spun ce simțim! O linie orizontală pare liniștită, ca un lac. Una oblică pare în mișcare, ca o pârtie de sanie. Linia în zigzag pare agitată, ca un fulger, iar cea ondulată pare blândă, ca un val mic.', s: { obiecte: LINII } },
  { c: 'B', q: { text: 'Desenezi o furtună cu fulgere. Ce linii alegi?', rostit: null, var: ['frânte, în zigzag', 'orizontale, liniștite', 'ondulate, blânde'], corect: 'frânte, în zigzag', bine: 'Corect! Liniile frânte, în zigzag, par agitate, ca fulgerul și vântul puternic.', rau: 'O furtună e agitată. Liniile frânte, în zigzag, exprimă cel mai bine agitația.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Linia expresivă are trei puteri: direcția, grosimea și apăsarea. Când aceeași linie se îngroașă și se subțiază pe drum, o numim linie modulată. Ea pare vie, ca și cum ar respira.', s: { obiecte: [{ k: 'mod', img: MODULATA, m: 420, h: 140, x: 312, y: 150 }, eticheta('lm', 'linie modulată', 312, 280, 24)] } },
  { c: 'B', poza: 'arata', t: 'Pe creioanele de grafit scrie o literă și uneori o cifră. Litera H înseamnă tare, iar litera B înseamnă moale și negru. Cu cât cifra de lângă B e mai mare, cu atât creionul e mai moale: un creion patru B e mai negru decât unul doi B.', s: { obiecte: [...CREIOANE, eticheta('ct', 'tare, deschis', 110, 250), eticheta('cm', 'moale, negru', 514, 250)] } },
  { c: 'B', q: { text: 'Care creion lasă linia cea mai neagră și mai moale?', rostit: null, var: ['șase B', 'HB', 'doi H'], corect: 'șase B', bine: 'Bravo! B înseamnă moale, iar cifra șase arată că e foarte moale. E bun pentru umbrele adânci.', rau: 'Creioanele B sunt moi și negre. Cu cât cifra e mai mare, cu atât sunt mai negre, deci șase B.' } },
  { c: 'B', poza: 'arata', t: 'Și felul în care ținem creionul contează. Aproape de vârf, cu apăsare, desenăm detaliile și conturul. Ținut mai departe de vârf, ușor, trasăm liniile de început, care abia se văd.', s: { obiecte: [{ k: 'mana', e: '✍️', m: 110, x: 312, y: 150 }, eticheta('a1', 'aproape de vârf: detalii', 312, 270), eticheta('a2', 'departe de vârf: linii ușoare', 312, 335)] } },
  { c: 'B', poza: 'arata', t: 'Hașura este un grup de linii dese, care face o suprafață mai închisă. Ea are mai multe feluri: hașura paralelă, hașura încrucișată, hașura curbă, care urmează forma obiectului, și punctarea, făcută din puncte mici.', s: { obiecte: HASURI } },
  { c: 'B', q: { text: 'Cum se numește hașura în care liniile se întretaie?', rostit: null, var: ['hașura încrucișată', 'hașura paralelă', 'punctarea'], corect: 'hașura încrucișată', bine: 'Corect! Liniile se încrucișează și fac suprafața foarte închisă. O folosim în umbra cea mai adâncă.', rau: 'Când liniile se întretaie, avem hașura încrucișată. Punctarea e făcută din puncte, iar hașura paralelă are liniile alături.' } },
  { c: 'B', poza: 'arata', t: 'Cu hașuri obținem o gradație: o trecere treptată de la alb la negru. Unde liniile sunt rare, foaia pare luminoasă. Unde sunt dese și se încrucișează, pare întunecată.', s: { obiecte: [{ k: 'grad', img: GRADATIE, m: 560, h: 86, x: 312, y: 150 }, eticheta('gl', 'lumină', 90, 240), eticheta('gu', 'umbră', 534, 240)] } },
  { c: 'B', poza: 'arata', t: 'Pe un obiect luminat deosebim lumina, semiumbra și umbra proprie, adică partea obiectului ferită de lumină. Pe masă apare și umbra purtată: umbra pe care obiectul o aruncă pe altă suprafață.', s: { obiecte: [{ k: 'sfera', img: SFERA, m: 300, h: 230, x: 300, y: 200 }, { k: 'bec', e: '💡', m: 60, x: 560, y: 70 }, eticheta('s1', 'lumină', 500, 150), eticheta('s2', 'umbră proprie', 100, 220), eticheta('s3', 'umbră purtată', 110, 350), eticheta('s4', 'semiumbră', 510, 250)] } },
  { c: 'B', q: { text: 'Umbra unei mingi, întinsă pe podea, este...', rostit: null, var: ['umbra purtată', 'umbra proprie', 'semiumbra'], corect: 'umbra purtată', bine: 'Bravo! Mingea aruncă umbra pe podea, adică pe altă suprafață. Aceasta e umbra purtată.', rau: 'Umbra proprie stă pe minge. Cea aruncată pe podea se numește umbra purtată.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum desenăm împreună o cană, luminată de o lampă din dreapta. Primul pas al schiței sunt liniile de construcție: linii ușoare, ajutătoare. O axă la mijloc, un dreptunghi pentru corp și un oval pentru gura cănii.', s: { obiecte: [{ k: 'cana', img: CANA_SCHITA, m: 300, h: 230, x: 280, y: 190 }, { k: 'bec', e: '💡', m: 60, x: 540, y: 90 }, eticheta('lc', 'linii de construcție', 280, 340)] } },
  { c: 'C', poza: 'gandeste', t: 'Și toarta? O desenez acum, cu grijă, ca să iasă frumoasă?' },
  { c: 'B', poza: 'arata', t: 'Toarta e tot o formă mare, așa că o schițezi acum, ușor, ca un semicerc. Detaliile, cum ar fi o floricică pe cană, vin abia la sfârșit. Întâi întregul, apoi părțile mici.' },
  { c: 'B', q: { text: 'Lampa luminează cana din dreapta. Unde hașurăm umbra proprie?', rostit: null, var: ['în stânga cănii', 'în dreapta cănii', 'deasupra cănii'], corect: 'în stânga cănii', bine: 'Corect! Umbra proprie stă în partea opusă luminii, deci în stânga.', rau: 'Lumina vine din dreapta, iar umbra stă în partea opusă. Hașurăm partea stângă a cănii.' } },
  { c: 'B', poza: 'arata', t: 'Acum apăsăm conturul bun: mai gros în partea din umbră, mai subțire în lumină. Hașurăm cu linii curbe, după rotunjimea cănii, și punem umbra purtată pe masă, tot în stânga.', s: { obiecte: [{ k: 'cana', img: CANA_GATA, m: 300, h: 230, x: 280, y: 190 }, { k: 'bec', e: '💡', m: 60, x: 540, y: 90 }, eticheta('lc', 'contur modulat și hașuri curbe', 280, 340)] } },
  { c: 'B', poza: 'arata', t: 'Pentru o umbră catifelată, freci ușor hașura cu o estompă, un bețișor din hârtie rulată. Liniile se topesc într-un gri moale. Nu folosi degetul: pielea lasă pete grase pe hârtie.', s: { obiecte: [{ k: 'est', e: '🪄', m: 90, x: 312, y: 140 }, eticheta('le', 'estompa: hârtie rulată', 312, 260, 24)] } },
  { c: 'C', poza: 'bucuros', t: 'Cana mea pare rotundă! Iar umbra de pe masă o face să stea pe ceva.', s: { obiecte: [{ k: 'cana', img: CANA_GATA, m: 300, h: 230, x: 312, y: 190 }] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: conturul gros, la fel peste tot, apăsat chiar de la început. Desenul pare tăiat din carton, iar liniile greșite nu se mai pot șterge. Începe mereu ușor.', s: { obiecte: [{ k: 'x1', w: 'apăsat de la început', box: true, tai: true, bg: '#fecaca', c: INCHIS, m: 24, x: 312, y: 130 }, { k: 'x2', w: 'întâi ușor, apoi apăsat', box: true, bg: '#bbf7d0', c: INCHIS, m: 24, x: 312, y: 250 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: hașuri în toate direcțiile, ca un ghem încâlcit. Hașurile bune merg ordonat, în aceeași direcție sau după forma obiectului.', s: { obiecte: [{ k: 'inc', img: INCALCITE, m: 200, h: 175, x: 170, y: 170, l: 'încâlcite' }, { k: 'ord', img: ORDONATE, m: 200, h: 175, x: 454, y: 170, l: 'ordonate' }] } },
  { c: 'B', q: { text: 'Ce faci la final cu liniile ușoare de construcție?', rostit: null, var: ['le las abia vizibile', 'le apăs tare', 'le hașurez'], corect: 'le las abia vizibile', bine: 'Corect! Le poți lăsa sau le poți atenua ușor cu guma. Ele arată drumul mâinii.', rau: 'Liniile de construcție nu se apasă și nu se hașurează. Le lăsăm abia vizibile sau le atenuăm cu guma.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: umbra pusă în partea luminii. Înainte să hașurezi, desenează o săgeată mică în colțul foii, care arată de unde vine lumina. Umbra proprie și umbra purtată stau mereu în partea opusă.', s: { obiecte: [{ k: 'bec', e: '💡', m: 60, x: 90, y: 80 }, { k: 'sag', w: '↘', m: 60, x: 170, y: 140 }, { k: 'sfera', img: SFERA_STANGA, m: 260, h: 200, x: 400, y: 230 }] } },
  { c: 'B', q: { text: 'Lumina vine de sus, din stânga. Unde cade umbra purtată?', rostit: null, var: ['jos, în dreapta', 'sus, în stânga', 'jos, în stânga'], corect: 'jos, în dreapta', bine: 'Bravo! Umbra fuge de lumină: lumina e sus în stânga, deci umbra cade jos, în dreapta.', rau: 'Umbra purtată stă în partea opusă luminii. Lumina vine de sus, din stânga, deci umbra cade jos, în dreapta.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Marii artiști au umplut caiete întregi cu schițe. Leonardo da Vinci desena păsări în zbor, mâini și mașinării inventate de el. Multe schițe ale lui au doar linii de construcție și câteva hașuri, dar se înțelege totul.', s: { obiecte: [{ k: 'leo', e: '📓', m: 100, x: 170, y: 160 }, { k: 'pas', e: '🕊️', m: 100, x: 454, y: 160 }, eticheta('ll', 'caietele lui Leonardo da Vinci', 312, 300)] } },
  { c: 'B', poza: 'arata', t: 'Albrecht Dürer a făcut gravuri numai din linii: hașuri paralele, încrucișate și curbe, atât de fine încât par desene în tonuri de gri. Iar Vincent van Gogh desena peisaje cu o peniță din trestie, din puncte, liniuțe și spirale.', s: { obiecte: [{ k: 'leo', e: '🖋️', m: 100, x: 170, y: 160 }, { k: 'pas', e: '🌾', m: 100, x: 454, y: 160 }, eticheta('ll', 'gravuri de Dürer · desene de Van Gogh', 312, 300)] } },
  { c: 'B', poza: 'arata', t: 'Proiectul tău: o natură statică, adică un grup de obiecte așezate pe masă. Alege un măr, o cană și o carte. Faci o schiță cu linii de construcție, apoi hașuri pentru umbra proprie și pentru umbra purtată.', s: { obiecte: [{ k: 'ns', e: '🍎☕📕', m: 90, x: 312, y: 160 }, eticheta('ln', 'natură statică', 312, 290, 24)] } },
  { c: 'B', poza: 'arata', t: 'Pentru lumină folosim o veioză, dar pe ea o așază și o aprinde un adult, pentru că becul se încălzește. Ascuțim creionul numai cu ascuțitoarea, niciodată cu un cuțit sau cu o lamă. Nu ducem creionul la gură și nu alergăm cu el în mână.', s: { obiecte: [{ k: 'ns', e: '💡✏️', m: 90, x: 312, y: 160 }, eticheta('ln', 'becul și lama: doar cu un adult', 312, 290, 24)] } },
  { c: 'C', poza: 'bucuros', t: 'Am lăsat mărul aproape alb în dreapta, lângă veioză. Partea stângă am hașurat-o încrucișat, iar umbra purtată se întinde pe masă.' },
  { c: 'B', q: { text: 'În desenul tău, veioza e în dreapta. Unde e partea cea mai albă a mărului?', rostit: null, var: ['în dreapta', 'în stânga', 'jos, pe masă'], corect: 'în dreapta', bine: 'Bravo! Partea cea mai luminată e cea dinspre veioză. Acolo lăsăm hârtia aproape albă.', rau: 'Lumina vine din dreapta, deci partea dreaptă a mărului e cea mai albă. Umbra e în stânga.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce poate face un simplu creion.', s: { obiecte: [], card: { titlu: '⭐ Linia expresivă', randuri: ['Linia modulată: groasă și subțire', 'Creion H: tare. Creion B: moale, negru', 'Hașuri: paralele, încrucișate, curbe', 'Umbra purtată cade opus luminii', 'Schița începe cu linii ușoare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Hașurile dese fac umbra. Umbra stă opus luminii. Schița începe cu linii de construcție, trasate ușor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('O linie în zigzag pare...', null, 'agitată', ['liniștită', 'adormită'], 'Zigzagul seamănă cu un fulger.'),
    b('Ce înseamnă litera B de pe creion?', null, 'moale și negru', ['tare și deschis', 'albastru'], 'H înseamnă tare, B înseamnă moale.'),
    b('Cum se numește hașura făcută din puncte?', null, 'punctare', ['hașură încrucișată', 'contur']),
    // mediu
    e('Umbra pe care o aruncă un obiect pe masă este...', null, 'umbra purtată', ['umbra proprie', 'lumina'], 'Umbra purtată cade pe altă suprafață.'),
    e('Liniile ușoare, ajutătoare, de la începutul schiței sunt...', null, 'linii de construcție', ['linii de contur', 'hașuri']),
    e('O linie care se îngroașă și se subțiază pe drum este...', null, 'linie modulată', ['linie punctată', 'linie frântă']),
    // de gândire
    e('🍎 Lampa e în stânga mărului. Unde hașurezi cel mai des?', 'Lampa e în stânga mărului. Unde hașurezi cel mai des?', 'în dreapta mărului', ['în stânga mărului', 'pe lampă'], 'Umbra stă în partea opusă luminii.'),
    e('Ce creion alegi pentru umbrele foarte negre?', null, 'șase B', ['doi H', 'H'], 'Cu cât cifra de lângă B e mai mare, cu atât creionul e mai negru.'),
  ];
}
