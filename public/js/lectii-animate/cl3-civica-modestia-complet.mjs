// Educație civică, clasa a III-a (varianta Completă): Modestia opusă lipsei de modestie – proverbul spicului (folclor);
// ce este modestia (mă bucur fără să mă laud, recunosc ajutorul, văd meritele altora); fețele lipsei de modestie:
// lăudăroșenia și îngâmfarea; doi câștigători (Bianca la cros, Victor cu robotul echipei); exersăm: spunem altfel
// vorbele lăudăroase, fără să ne micșorăm; felicităm când pierdem; capcanele: modestia nu înseamnă să te micșorezi,
// falsa modestie („nu vreau să mă laud, dar...”), nu ne ascundem talentul, lucrurile nu sunt merite; aplicăm: cum
// primim o laudă, cum câștigăm și cum pierdem, colegul cu nota mică. Situații originale. Profesor: Bali.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-modestia-complet', baza: 'cl3-civica-modestia', titlu: 'Modestia opusă lipsei de modestie', icon: '🌾', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-modestia'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const SPICE = [
  { k: 'sp1', e: '🌾', l: 'spicul plin se apleacă', x: 165, y: 150, m: 120 },
  { k: 'sp2', e: '🌱', l: 'spicul gol stă drept', x: 459, y: 150, m: 120 },
  et('prov', 'Spicul plin stă cu capul plecat.', 312, 320, '#fde68a', 22),
];
const TERMENI = [
  et('mo', 'MODESTIA', 165, 60, '#bbf7d0', 26),
  et('lm', 'LIPSA DE MODESTIE', 459, 60, '#fecaca', 22),
  { k: 'moe', e: '🌾', x: 165, y: 170, m: 80 },
  { k: 'lme', e: '🦚', x: 459, y: 170, m: 80 },
  et('lm1', 'lăudăroșenia', 459, 270, '#fee2e2', 20),
  et('lm2', 'îngâmfarea', 459, 330, '#fee2e2', 20),
];
const MODESTIA = [
  et('md', 'Omul modest:', 312, 50, '#bbf7d0', 26),
  ...coloanaCuv([['m1', '😊 se bucură, dar nu se laudă'], ['m2', '🙏 recunoaște ajutorul primit'], ['m3', '👏 vede meritele altora'], ['m4', '🤝 nu se pune deasupra nimănui']], 125, { m: 20, bg: '#f0fdf4' }, 66),
];
const LIPSA = [
  { k: 'laud', e: '📢', l: 'lăudărosul', x: 165, y: 110, m: 90 },
  { k: 'ingamf', e: '👑', l: 'îngâmfatul', x: 459, y: 110, m: 90 },
  et('lv', 'Eu sunt cel mai tare!', 165, 250, '#fee2e2', 19),
  et('iv', 'Voi nu sunteți ca mine.', 459, 250, '#fee2e2', 19),
  et('lr', 'Amândoi îi fac pe alții să se simtă mici.', 312, 330, '#fecaca', 19),
];
const BIANCA = [
  { k: 'bianca', e: '🏃‍♀️', l: 'Bianca, prima la cros', x: 120, y: 150, m: 110 },
  et('b1', 'Ce melci! V-am lăsat pe toți în urmă!', 420, 110, '#fecaca', 16),
  et('b2', 'A doua zi: nimeni nu vrea în perechea ei.', 420, 230, '#f8fafc', 16),
];
const VICTOR = [
  { k: 'robot', e: '🤖', l: 'robotul echipei', x: 130, y: 150, m: 110 },
  et('v1', 'Eu am avut ideea,', 410, 90, '#bbf7d0', 20),
  et('v2', 'Ilinca a făcut brațul,', 410, 160, '#bbf7d0', 20),
  et('v3', 'iar Radu a scris programul.', 410, 230, '#bbf7d0', 20),
];
const REF1 = [
  et('rl', 'Am luat zece, sunt cel mai deștept din clasă!', 312, 80, '#fecaca', 18),
  { k: 'sag', w: '⬇', m: 40, x: 312, y: 160 },
  et('rm', '?', 312, 250, '#f8fafc', 30),
];
const REF1_GRESIT = [
  et('rl', 'Am luat zece, sunt cel mai deștept din clasă!', 312, 60, '#fecaca', 18),
  et('rm', 'Nu e mare lucru, oricine putea.', 312, 160, '#fde68a', 20),
  et('rb', 'Am luat zece. Am învățat mult și m-am bucurat.', 312, 270, '#bbf7d0', 18),
];
const REF2 = [
  et('rl', 'Am câștigat doar datorită golului meu!', 312, 80, '#fecaca', 20),
  { k: 'sag', w: '⬇', m: 40, x: 312, y: 160 },
  et('rm', 'Am câștigat împreună!', 312, 250, '#bbf7d0', 26),
];
const MICSORARE = [
  et('n1', 'Nu știu nimic. Sunt cel mai slab.', 312, 90, '#fecaca', 20),
  et('n2', 'Asta nu e modestie, ci lipsă de încredere în sine.', 312, 190, '#fde68a', 18),
  et('n3', 'Spun adevărul: știu asta, învăț încă asta.', 312, 290, '#bbf7d0', 19),
];
const FALSA = [
  { k: 'fm', e: '🎭', l: 'falsa modestie', x: 312, y: 100, m: 100 },
  et('f1', 'Vai, desenul meu e urât! (ca să fie lăudat)', 312, 230, '#fecaca', 18),
  et('f2', 'Nu vreau să mă laud, dar...', 312, 310, '#fecaca', 20),
];
const TALENT = [
  { k: 'vioara', e: '🎻', x: 312, y: 120, m: 120 },
  et('ta', 'Îmi folosesc darul pentru ceilalți.', 312, 280, '#bbf7d0', 22),
];
const MERIT = [
  et('me', 'MERITUL = ce realizez prin efortul meu', 312, 60, '#bbf7d0', 20),
  ...randCuv([['me1', 'am învățat'], ['me2', 'am exersat'], ['me3', 'am ajutat']], 140, { m: 22, bg: '#f0fdf4' }),
  ...randCuv([['lu1', 'telefon nou'], ['lu2', 'vacanță scumpă']], 260, { m: 22, bg: '#fee2e2', tai: true }),
  et('lu', 'Lucrurile nu sunt merite.', 312, 340, '#fde68a', 20),
];
const LAUDA = [
  et('l1', 'N-am făcut nimic.', 165, 70, '#fee2e2', 20),
  et('l2', 'Știu, nimeni nu e ca mine.', 459, 70, '#fee2e2', 20),
  et('l3', 'Mulțumesc!', 312, 190, '#fde68a', 40),
  et('l4', 'M-a ajutat și bunicul.', 312, 290, '#bbf7d0', 22),
];
const MECI = [
  { k: 'cupa', e: '🏆', l: 'când câștig', x: 165, y: 120, m: 90 },
  { k: 'mana', e: '🤝', l: 'când pierd', x: 459, y: 120, m: 90 },
  et('c1', 'Ați jucat bine!', 165, 260, '#bbf7d0', 22),
  et('c2', 'Felicitări, meritați!', 459, 260, '#bbf7d0', 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre modestie. Pornim de la un spic de grâu.', s: { obiecte: [{ k: 'sp1', e: '🌾', x: 312, y: 170, m: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Un proverb vechi spune: Spicul plin stă cu capul plecat. Spicul plin de boabe e greu și se apleacă. Cel gol e ușor, stă drept și se vede de departe.', s: { obiecte: SPICE } },
  { c: 'C', poza: 'gandeste', t: 'Deci cine știe mult nu se dă mare? Iar cine se laudă tare poate să știe mai puțin?' },
  { c: 'B', poza: 'bucuros', t: 'Ai prins ideea! Proverbul vorbește despre modestie. Opusul ei este lipsa de modestie, pe care o recunoaștem după lăudăroșenie și îngâmfare.', s: { obiecte: TERMENI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Modestia înseamnă să te bucuri de reușitele tale fără să te lauzi și fără să te pui deasupra altora. Omul modest recunoaște ajutorul primit și vede și meritele celorlalți.', s: { obiecte: MODESTIA } },
  { c: 'B', poza: 'arata', t: 'Lipsa de modestie are două fețe. Lăudărosul vorbește mereu despre cât de bun este. Îngâmfatul se crede mai presus de toți și îi privește pe ceilalți de sus.', s: { obiecte: LIPSA } },
  { c: 'B', poza: 'arata', t: 'Iată o întâmplare. La crosul școlii, Bianca a sosit prima și le-a strigat celorlalți: Ce melci! V-am lăsat pe toți în urmă! A doua zi, nimeni nu voia să alerge în perechea ei.', s: { obiecte: BIANCA } },
  { c: 'B', q: { text: 'Ce a greșit Bianca?', var: ['și-a batjocorit colegii', 'a alergat repede', 'a câștigat crosul'], corect: 'și-a batjocorit colegii', bine: 'Corect. Să câștigi e frumos. Greșeala a fost batjocura, care i-a îndepărtat pe colegi.', rau: 'Să alergi repede și să câștigi nu e o greșeală. Bianca a greșit când și-a batjocorit colegii.' } },
  { c: 'B', poza: 'arata', t: 'Acum Victor. Echipa lui a construit cel mai bun robot la concursul școlii. Când doamna a întrebat a cui a fost ideea, Victor a spus: Eu am avut ideea, Ilinca a făcut brațul, iar Radu a scris programul.', s: { obiecte: VICTOR } },
  { c: 'B', poza: 'arata', t: 'Victor nu își ascunde partea lui. O spune simplu, pentru că e adevărul. Dar nu uită de colegi. Așa arată modestia: spui adevărul despre tine și le dai și altora meritul lor.', s: { obiecte: cu(VICTOR, ['v2', 'v3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face Victor când e întrebat de idee?', var: ['spune și meritele colegilor', 'se laudă doar pe el', 'ascunde că a fost ideea lui'], corect: 'spune și meritele colegilor', bine: 'Exact! Victor spune adevărul despre el și, în același timp, îi pune în lumină pe colegi.', rau: 'Victor nu se laudă și nici nu se ascunde. Spune partea lui și meritele colegilor.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum exersăm. Îți spun o vorbă lăudăroasă, iar tu o spui altfel, cu modestie. Prima: Am luat zece, sunt cel mai deștept din clasă!', s: { obiecte: REF1 } },
  { c: 'C', poza: 'gandeste', t: 'Am luat zece, dar nu e mare lucru, oricine putea.' },
  { c: 'B', poza: 'arata', t: 'Ai scos lauda, dar acum te-ai micșorat prea tare. Ai muncit pentru nota aceea! Mai potrivit este: Am luat zece. Am învățat mult și m-am bucurat.', s: { obiecte: REF1_GRESIT } },
  { c: 'B', q: { text: 'Care vorbă este modestă?', var: ['m-am pregătit și mi-a ieșit', 'sunt cel mai bun din clasă', 'oricine putea, nu contează'], corect: 'm-am pregătit și mi-a ieșit', bine: 'Bravo! Spui adevărul despre efortul tău, fără să te pui deasupra cuiva.', rau: 'Prima laudă e prea mare, cealaltă te micșorează. Modest este: M-am pregătit și mi-a ieșit.' } },
  { c: 'B', poza: 'arata', t: 'A doua vorbă: Echipa a câștigat doar datorită golului meu! Cum o spui tu?', s: { obiecte: cu(REF2, 'rm', { w: '?', bg: '#f8fafc', m: 30 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am câștigat împreună! Golul meu a fost frumos, dar și portarul a apărat foarte bine.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai spus adevărul despre golul tău și ai văzut și munca echipei. Fiecare și-a avut partea lui.', s: { obiecte: REF2 } },
  { c: 'B', q: { text: 'Colega ta a câștigat concursul de desen, iar tu ai luat locul al doilea. Ce îi spui?', var: ['Felicitări, e frumos!', 'Am avut ghinion.', 'Al meu era mai bun.'], corect: 'Felicitări, e frumos!', bine: 'Foarte frumos! Modestia se vede și când pierzi: te bucuri sincer pentru reușita altuia.', rau: 'Ghinionul și comparația îi răpesc colegei bucuria. O feliciți sincer.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: modestia nu înseamnă să te micșorezi. Dacă spui mereu că nu știi nimic, deși știi, nu e modestie. Este lipsă de încredere în tine.', s: { obiecte: MICSORARE } },
  { c: 'B', poza: 'arata', t: 'A doua capcană se numește falsa modestie. E când spui: Vai, desenul meu e urât! doar ca alții să te laude și mai mult. Sau: Nu vreau să mă laud, dar... și urmează o laudă lungă.', s: { obiecte: FALSA } },
  { c: 'B', q: { text: 'Ana spune: Vai, am scris urât! doar ca să audă laude. Cum se numește asta?', var: ['falsă modestie', 'modestie adevărată', 'sinceritate'], corect: 'falsă modestie', bine: 'Corect! Ana se micșorează doar ca să fie lăudată. Asta e falsă modestie.', rau: 'Ana nu crede ce spune: vrea doar laude. Se numește falsă modestie.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: modestia nu înseamnă să-ți ascunzi talentul. Dacă știi să cânți la vioară și clasa are nevoie de tine la serbare, cânți cu bucurie. Să-ți folosești darul pentru alții nu e lăudăroșenie.', s: { obiecte: TALENT } },
  { c: 'B', q: { text: 'Știi să desenezi bine, iar clasa face un afiș. Ce faci?', var: ['mă ofer să ajut', 'ascund că știu', 'spun că doar eu pot'], corect: 'mă ofer să ajut', bine: 'Bravo! Îți folosești talentul pentru ceilalți, fără să te pui deasupra lor.', rau: 'Să ascunzi talentul nu ajută pe nimeni, iar doar eu pot e o laudă. Te oferi să ajuți.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: lauda cu lucrurile. Un merit este ceva ce ai realizat prin efortul tău: ai învățat, ai exersat, ai ajutat. Telefonul nou sau vacanța scumpă nu sunt merite.', s: { obiecte: MERIT } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. Cum primești o laudă? Nu spui: N-am făcut nimic. Nici: Știu, nimeni nu e ca mine. Spui: Mulțumesc! Iar dacă te-a ajutat cineva, spui și asta.', s: { obiecte: LAUDA } },
  { c: 'B', poza: 'arata', t: 'Și cum te porți la final de meci? Când câștigi, le spui celor care au pierdut: Ați jucat bine! Când pierzi, îi feliciți pe câștigători. Așa arată un sportiv modest.', s: { obiecte: MECI } },
  { c: 'B', q: { text: 'Clasa ta a câștigat meciul. Ce le spui celor care au pierdut?', var: ['Ați jucat bine!', 'V-am făcut praf!', 'Sunteți slabi!'], corect: 'Ați jucat bine!', bine: 'Perfect! Te bucuri de victorie și îi respecți pe cei care au jucat împotriva ta.', rau: 'Batjocura strică bucuria meciului. Le spui celorlalți: Ați jucat bine!' }, s: { obiecte: cu(MECI, 'c1', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul de bancă a luat o notă mică și s-a întristat. Tu ai luat zece. Ce faci?', var: ['îl încurajez discret', 'îi arăt nota mea', 'îi spun că e slab'], corect: 'îl încurajez discret', bine: 'Foarte frumos! Bucuria ta poate aștepta puțin. Acum colegul are nevoie de un cuvânt bun, poate și de ajutor la lecție.', rau: 'Să-i arăți nota sau să-l jignești îl doare și mai tare. Îl încurajezi discret.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles: mă bucur de reușitele mele, dar nu mă pun deasupra nimănui.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce înseamnă modestia.', s: { obiecte: [], card: { titlu: '⭐ Modestia', randuri: ['Mă bucur de reușite fără să mă laud și fără să mă micșorez.', 'Recunosc ajutorul primit și meritele altora.', 'La o laudă răspund simplu: Mulțumesc!', 'Când câștig, îi respect pe ceilalți. Când pierd, îi felicit.', 'Lucrurile scumpe nu sunt merite.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Modestia înseamnă să te bucuri de reușite fără să te lauzi și să vezi și meritele altora.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care este opusul modestiei?', null, 'lipsa de modestie', ['bunătatea', 'curajul'], 'Lipsa de modestie se vede în lăudăroșenie și îngâmfare.'),
    b('Ce înseamnă proverbul: Spicul plin stă cu capul plecat?', null, 'cine știe mult nu se laudă', ['grâul crește strâmb', 'spicul gol e mai bun'], 'Spicul plin de boabe se apleacă, la fel cum omul care știe mult rămâne modest.'),
    b('Ai câștigat un concurs cu ajutorul doamnei. Ce spui?', null, 'mulțumesc, m-a ajutat doamna', ['am reușit numai eu', 'a fost ușor pentru mine']),
    // mediu
    e('Cum se numește ceva ce ai realizat prin efortul tău?', null, 'un merit', ['un cadou', 'un noroc'], 'Meritul vine din ce ai învățat, ai exersat sau ai ajutat.'),
    e('Sorin spune: Nu vreau să mă laud, dar sunt cel mai bun. Ce face Sorin?', null, 'se laudă totuși', ['e modest', 'își ascunde talentul'], 'Nu vreau să mă laud, dar... este tot o laudă.'),
    e('Ai pierdut finala la șah. Ce faci?', null, 'îl felicit pe câștigător', ['răstorn tabla', 'spun că a avut noroc'], 'Modestia se vede și când pierzi.'),
    // de gândire
    e('Mara știe să cânte, dar refuză să cânte la serbare ca să nu pară lăudăroasă. Este modestie?', null, 'nu, își ascunde darul', ['da, e modestie', 'da, e curaj'], 'Modestia nu înseamnă să-ți ascunzi talentul. Îl poți folosi pentru ceilalți.'),
    e('Ilie spune mereu că nu știe nimic, deși învață foarte bine. Ce îi lipsește?', null, 'încrederea în sine', ['modestia', 'hărnicia'], 'Să te micșorezi nu e modestie. E lipsă de încredere în tine.'),
  ];
}
