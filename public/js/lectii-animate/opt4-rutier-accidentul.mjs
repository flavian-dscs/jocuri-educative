// Opțional „Educație pentru prevenirea riscului rutier”, clasa a IV-a: De ce se produc accidentele
// (accidentul – eveniment rutier posibil; cauze; urmările pozitive și negative ale comportamentelor în circulație). Profesor: Semi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-rutier-accidentul', titlu: 'De ce se produc accidentele: urmările nerespectării regulilor', icon: '⚠️', clasa: 4, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-prevenirea-riscului-rutier-accidentul'] };
export const CAPITOLE = ['Pornim', 'Cauzele', 'Urmările', 'Fapte bune, urmări bune', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 22, c = '#333') => ({ k, w, box: true, bg, c, m, x, y });
const PIETONI = [
  et('c1', '🚫 traversez prin loc nepermis', 312, 60, '#fecdd3', 22),
  et('c2', '🔴 trec pe roșu', 312, 125, '#fecdd3', 22),
  et('c3', '🚙 ies dintre mașini parcate', 312, 190, '#fecdd3', 22),
  et('c4', '📱 mă uit în telefon, am căștile pe urechi', 312, 255, '#fecdd3', 22),
  et('c5', '⚽ mă joc lângă stradă', 312, 320, '#fecdd3', 22),
];
const LANT = [et('l1', 'o faptă mică', 110, 160, '#fde68a', 22), et('s1', '➡️', 225, 160, '#ffffff', 26), et('l2', 'o urmare', 330, 160, '#fde68a', 22), et('s2', '➡️', 430, 160, '#ffffff', 26), et('l3', 'altă urmare', 530, 160, '#fde68a', 22)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi ne întrebăm ca niște detectivi: de ce se produc accidentele pe stradă și cum le putem preveni?', s: { obiecte: [{ k: 'lupa', e: '🔍', x: 220, y: 160, m: 120 }, { k: 'sem', e: '🚦', x: 420, y: 160, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce este, de fapt, un accident rutier?' },
  { c: 'B', poza: 'arata', t: 'Un accident rutier este o întâmplare neplăcută pe drum: o mașină lovește altă mașină, un pieton sau un biciclist. Oamenii se pot răni, iar vehiculele se pot strica. De cele mai multe ori, accidentul poate fi evitat dacă respectăm regulile.', s: { obiecte: [et('def', '⚠️ accidentul se poate evita', 312, 110, '#fde68a', 28), et('cum', '✅ respectând regulile', 312, 220, '#bbf7d0', 28)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cele mai multe accidente au o cauză: cineva n-a respectat o regulă sau n-a fost atent. Uite ce greșeli fac uneori pietonii.', s: { obiecte: PIETONI } },
  { c: 'B', poza: 'arata', t: 'Când ieși dintre mașinile parcate, șoferul nu te vede până nu ești chiar în fața lui. Iar cu căștile pe urechi sau cu ochii în telefon, nu auzi și nu vezi mașina care vine.', s: { obiecte: cu(PIETONI, ['c3', 'c4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și șoferii fac greșeli: merg prea repede, vorbesc la telefon în timp ce conduc sau conduc obosiți. De aceea, chiar dacă noi respectăm regulile, rămânem atenți.', s: { obiecte: [et('s1', '🏎️ viteză prea mare', 312, 90, '#fecdd3', 24), et('s2', '📱 telefonul la volan', 312, 170, '#fecdd3', 24), et('s3', '😴 oboseala', 312, 250, '#fecdd3', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă eu am verde la semafor, sunt mereu în siguranță?' },
  { c: 'B', poza: 'arata', t: 'Verdele îți dă voie să treci. Totuși, înainte să pășești, te uiți în ambele părți: poate un șofer n-a oprit la timp. Asta înseamnă să fii prevăzător.', s: { obiecte: [{ k: 'sem', e: '🚦', x: 200, y: 160, m: 120 }, et('uita', '👀 mă uit, chiar și la verde', 430, 160, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'Care este cea mai des întâlnită cauză a accidentelor?', var: ['nerespectarea regulilor și neatenția', 'culoarea mașinilor', 'zilele de luni'], corect: 'nerespectarea regulilor și neatenția', bine: 'Corect! De cele mai multe ori, cineva n-a respectat o regulă sau n-a fost atent.', rau: 'Culoarea mașinii sau ziua nu contează. Accidentele vin, de obicei, din neatenție și din nerespectarea regulilor.' }, s: { obiecte: PIETONI } },
  { c: 'B', q: { text: 'De ce e periculos să ieși pe stradă dintre mașinile parcate?', var: ['șoferul nu te vede la timp', 'mașinile parcate pornesc singure', 'acolo e întotdeauna noroi'], corect: 'șoferul nu te vede la timp', bine: 'Bravo! Mașinile parcate te ascund, iar șoferul te observă prea târziu.', rau: 'Mașinile parcate nu pornesc singure. Ele te ascund, iar șoferul care vine nu te vede la timp.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'O faptă mică poate avea urmări mari, una după alta, ca un lanț. Hai să vedem o poveste care, din fericire, are un final bun.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Mihai se juca cu mingea lângă stradă. Mingea a sărit pe carosabil, iar el a fugit după ea, fără să se uite. O mașină venea. Șoferul a frânat brusc și a oprit la timp. Toți s-au speriat foarte tare.', s: { obiecte: [{ k: 'minge', e: '⚽', x: 120, y: 160, m: 90 }, { k: 'copil', e: '🏃', x: 260, y: 160, m: 90 }, { k: 'masina', e: '🚗', x: 420, y: 160, m: 110 }, et('fr', '🛑 a frânat la timp', 420, 280, '#fde68a', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'A avut noroc! Dar ce s-ar fi putut întâmpla?' },
  { c: 'B', poza: 'arata', t: 'Mihai s-ar fi putut răni și ar fi ajuns la spital. Mașinile din spate ar fi putut să se lovească între ele. Familia lui s-ar fi îngrijorat mult. Iar șoferul s-a speriat și va ține minte asta multă vreme.', s: { obiecte: [et('u1', '🏥 cineva se poate răni', 312, 70, '#fecdd3', 22), et('u2', '🚗💥🚙 alte mașini se pot lovi', 312, 140, '#fecdd3', 22), et('u3', '😟 familia se îngrijorează', 312, 210, '#fecdd3', 22), et('u4', '😨 șoferul se sperie', 312, 280, '#fecdd3', 22)] } },
  { c: 'B', poza: 'arata', t: 'Mai sunt și alte urmări: strada se blochează, oamenii întârzie, polițiștii trebuie să vină. Iar adulții care nu respectă regulile primesc amendă.', s: { obiecte: [{ k: 'coada', e: '🚗🚕🚙', x: 312, y: 120, m: 60 }, et('alt', 'strada blocată, oameni care întârzie', 312, 240, '#fde68a', 22)] } },
  { c: 'B', q: { text: 'Mingea ta sare pe stradă. Ce faci?', var: ['rămân pe trotuar și chem un adult', 'fug repede după ea', 'sar peste bordură'], corect: 'rămân pe trotuar și chem un adult', bine: 'Corect! O minge se recuperează ușor. Tu ești mult mai important.', rau: 'Dacă fugi după minge, nu mai vezi mașinile. Rămâi pe trotuar și cheamă un adult.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Dar și faptele bune au urmări, și sunt urmări bune! Când respectăm regulile, ajungem acasă în siguranță, părinții sunt liniștiți, iar șoferii știu la ce să se aștepte de la noi.', s: { obiecte: [et('b1', '🏠 ajung acasă cu bine', 312, 80, '#bbf7d0', 24), et('b2', '😊 părinții sunt liniștiți', 312, 170, '#bbf7d0', 24), et('b3', '🤝 șoferii știu ce fac', 312, 260, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Mai mult, devenim un exemplu bun. Colegii mai mici se uită la noi și fac la fel. O faptă bună pornește și ea un lanț, unul frumos.', s: { obiecte: cu(LANT, ['l1', 'l2', 'l3'], { bg: '#bbf7d0' }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci și eu pot porni un lanț bun, dacă traversez corect?' },
  { c: 'B', poza: 'arata', t: 'Sigur că da! Fiecare traversare corectă este o faptă bună. Cine te vede, învață de la tine.', s: { obiecte: [{ k: 'zebra', box: true, w: '▮ ▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 312, y: 170, m: 50 }, { k: 'copil', e: '🧒', x: 312, y: 290, m: 70 }] } },
  { c: 'B', q: { text: 'Care este o urmare bună a respectării regulilor?', var: ['ajung acasă în siguranță', 'întârzii mereu', 'strada se blochează'], corect: 'ajung acasă în siguranță', bine: 'Bravo! Regulile ne aduc acasă cu bine, în fiecare zi.', rau: 'Întârzierile și străzile blocate sunt urmări ale accidentelor. Regulile ne aduc acasă în siguranță.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: în caiet, fă un tabel cu două coloane. În stânga scrie fapte din trafic, bune sau greșite. În dreapta scrie urmarea fiecăreia. De exemplu: traversez pe zebră, la verde, și ajung cu bine la școală.', s: { obiecte: [et('t1', 'fapta', 200, 80, '#bfdbfe', 26), et('t2', 'urmarea', 430, 80, '#bfdbfe', 26), et('t3', 'trec pe verde', 200, 170, '#bbf7d0', 22), et('t4', 'ajung cu bine', 430, 170, '#bbf7d0', 22), et('t5', 'fug după minge', 200, 260, '#fecdd3', 22), et('t6', 'șoferul frânează brusc', 430, 260, '#fecdd3', 22)] } },
  { c: 'C', poza: 'bucuros', t: 'În tabelul meu, coloana cu fapte bune o să fie cea mai lungă!' },
  { c: 'B', q: { text: 'Un pieton traversează pe roșu. Ce urmare poate avea?', var: ['un șofer poate să nu mai oprească la timp', 'ajunge mai repede și nu se întâmplă nimic niciodată', 'semaforul se strică'], corect: 'un șofer poate să nu mai oprească la timp', bine: 'Corect! Când pietonul are roșu, mașinile au verde, iar șoferii nu se așteaptă să apară cineva.', rau: 'Când pietonul are roșu, șoferii au verde și nu se așteaptă la el. Unul dintre ei poate să nu mai oprească la timp.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre accidente!', s: { obiecte: [], card: { titlu: '⭐ Accidentul se poate evita', randuri: ['Accidentele vin din neatenție și din nerespectarea regulilor', 'Nu ies dintre mașini parcate și nu trec pe roșu', 'Nu alerg după minge pe stradă', 'Pe stradă las deoparte telefonul și căștile', 'Faptele bune au urmări bune'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Accidentele se pot evita dacă respectăm regulile și suntem atenți.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Accidentele se produc, de obicei, din cauza...', 'neatenției', ['vremii frumoase', 'trotuarelor']),
    e('Un accident rutier se poate...', 'evita', ['ghici dinainte', 'repara cu un buton']),
    e('Ce nu facem pe stradă?', 'nu ne uităm în telefon', ['nu ne uităm la semafor', 'nu mergem pe trotuar']),
    e('De ce e periculos să ieși dintre mașini parcate?', 'șoferul nu te vede', ['mașinile sunt murdare', 'e prea cald']),
    e('Ce greșeală poate face un șofer?', 'merge prea repede', ['oprește la trecere', 'poartă centura']),
    e('Mingea sare pe stradă. Ce faci?', 'chem un adult', ['fug după ea', 'sar pe carosabil']),
    e('Care e o urmare bună a respectării regulilor?', 'părinții sunt liniștiți', ['strada se blochează', 'oamenii întârzie']),
    e('Cine ne copiază când respectăm regulile?', 'colegii mai mici', ['mașinile', 'semafoarele']),
    e('Care este o faptă bună în trafic?', 'traversez pe zebră, la verde', ['traversez pe roșu', 'ies dintre mașini']),
    e('Ce primesc adulții care nu respectă regulile?', 'amendă', ['premiu', 'diplomă']),
  ];
}
