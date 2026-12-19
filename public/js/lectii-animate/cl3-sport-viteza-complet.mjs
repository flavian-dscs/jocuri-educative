// Educație fizică, clasa a III-a (varianta Completă): viteza, calitate motrică; viteza de reacție (lanțul semnal –
// creier – mușchi, reacția simplă și reacția la alegere, jocul Ziua și noaptea, testul riglei cu calcul de progres),
// viteza de execuție și frecvența mișcărilor, viteza de deplasare (lungimea și frecvența pașilor); startul din picioare
// și comenzile, în varianta de clasă; capcane (startul greșit, frânarea înainte de sosire, culoarul, viteza fără
// încălzire, prea multe alergări fără pauză); aplicăm: un mic antrenament de viteză și jurnalul progresului. Profesor: Iepu.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-viteza-complet', baza: 'cl3-sport-viteza', titlu: 'Viteza: de reacție, de execuție și de deplasare', icon: '⚡', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-viteza'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const FETE = randCuv([['f1', 'de reacție'], ['f2', 'de execuție'], ['f3', 'de deplasare']], 70, { m: 26, bg: '#fde68a' });
const PROGRES = [
  { k: 'eu1', e: '🏃', l: 'eu, săptămâna trecută', m: 80, x: 170, y: 200 },
  { k: 'eu2', e: '🏃', l: 'eu, azi: puțin mai iute', m: 80, x: 454, y: 200 },
  et('pr', 'Mă compar cu mine, nu cu alții.', 312, 335, '#bbf7d0', 24),
];
const CALITATI = [
  et('d1', 'Viteza: mișcări făcute cât mai repede', 312, 50, '#ffffff', 22),
  et('d2', 'calitățile motrice', 312, 108, '#fde68a', 24),
  ...coloanaCuv([['q1', 'viteza'], ['q2', 'îndemânarea'], ['q3', 'forța'], ['q4', 'rezistența'], ['q5', 'mobilitatea']], 160, { m: 20, bg: '#bfdbfe' }, 50),
];
const LANT = [
  ...rand([['l1', '👀', 'semnalul'], ['l2', '🧠', 'creierul'], ['l3', '💪', 'mușchii']], 150, { m: 80 }),
  et('l4', 'de la semnal până la prima mișcare', 312, 300, '#fde68a', 22),
];
const REACTII = [
  et('r1', 'reacția simplă', 170, 70, '#bfdbfe', 24),
  et('r2', 'știm dinainte ce facem', 170, 135, '#ffffff', 19),
  et('r3', 'reacția la alegere', 454, 70, '#fde68a', 24),
  et('r4', 'semnalul ne spune ce facem', 454, 135, '#ffffff', 19),
  { k: 'start', e: '🏁', l: 'startul', m: 70, x: 170, y: 270 },
  { k: 'zi', e: '☀️', l: 'Ziua!', m: 70, x: 390, y: 270 },
  { k: 'noapte', e: '🌙', l: 'Noaptea!', m: 70, x: 520, y: 270 },
];
const EXEC = [
  ...rand([['e1', '👏', 'bătaie din palme'], ['e2', '⚽', 'lovitură'], ['e3', '🤾', 'aruncare']], 130, { m: 76 }),
  et('e4', 'frecvența: aceeași mișcare, de multe ori, repede', 312, 300, '#bfdbfe', 20),
];
const DEPL = [
  { k: 'fuga', e: '🏃', m: 100, x: 120, y: 190 },
  et('p1', 'lungimea pasului', 400, 100, '#bfdbfe', 24),
  et('p2', 'frecvența pașilor', 400, 180, '#bfdbfe', 24),
  et('p3', 'pași potriviți, rapizi, pe pingea', 400, 280, '#bbf7d0', 22),
];
const START = [
  { k: 'st', e: '🧍', m: 96, x: 95, y: 200 },
  ...coloanaCuv([
    ['s1', 'piciorul de pornire în față, la linie'],
    ['s2', 'celălalt picior cu o talpă în spate'],
    ['s3', 'genunchii ușor îndoiți'],
    ['s4', 'trunchiul aplecat înainte'],
    ['s5', 'brațul opus piciorului din față, înainte'],
  ], 75, { m: 19, bg: '#fde68a' }, 62, 395),
];
const COMENZI = coloanaCuv([
  ['k1', 'Pe locuri! – ne așezăm la linie'],
  ['k2', 'Gata! – ne aplecăm, nemișcați'],
  ['k3', 'fluierul – pornim'],
], 110, { m: 24, bg: '#fef9c3' }, 85);
const RIGLA = [{ k: 'rigla', e: '📏', m: 90, x: 312, y: 80 }];
const PASII = [{ k: 'ceas', e: '⏱️', m: 80, x: 200, y: 90 }, { k: 'tipa', e: '👣', m: 80, x: 424, y: 90 }];
const ALERGARE = [
  { k: 'fuga', e: '🏃', m: 110, x: 120, y: 200 },
  ...coloanaCuv([['a1', 'pași potriviți, nu uriași'], ['a2', 'pe pingea'], ['a3', 'brațele îndoite, înainte și înapoi'], ['a4', 'privirea spre sosire']], 90, { m: 21, bg: '#bbf7d0' }, 72, 390),
];
const CAPCANE = coloanaCuv([
  ['c1', 'pornim înainte de semnal'],
  ['c2', 'frânăm înainte de sosire'],
  ['c3', 'ieșim de pe culoarul nostru'],
  ['c4', 'viteză fără încălzire, pe teren ud'],
  ['c5', 'multe alergări, fără pauză'],
], 60, { m: 21, bg: '#fecdd3' }, 70);
const PLAN = (n) => [
  et('pl', 'Mic antrenament de viteză', 312, 40, '#ffffff', 22),
  ...coloanaCuv([
    ['a1', '1. încălzirea'],
    ['a2', '2. jocuri de reacție: Ziua și noaptea'],
    ['a3', '3. trei alergări scurte, cu pauză de mers'],
    ['a4', '4. revenirea: mers, respirații'],
  ].slice(0, n), 110, { m: 21, bg: '#fde68a' }, 72),
];
const JURNAL = [
  et('j0', 'Jurnalul meu de viteză', 312, 50, '#ffffff', 22),
  et('j1', 'luni: rigla 14 cm, pași pe loc 18', 312, 130, '#bfdbfe', 21),
  et('j2', 'după o lună: rigla 10 cm, pași pe loc 23', 312, 210, '#bbf7d0', 21),
  et('j3', 'Fiecare îmbunătățire contează!', 312, 310, '#fef9c3', 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja că viteza are trei fețe: de reacție, de execuție și de deplasare. Azi le cunoaștem mai bine, învățăm startul din picioare și aflăm cum ne măsurăm progresul.', s: { obiecte: FETE } },
  { c: 'C', poza: 'gandeste', t: 'Viteza o au doar copiii care s-au născut iuți?' },
  { c: 'B', poza: 'arata', t: 'Nu! Fiecare copil devine mai rapid prin exercițiu și joc. Important e să te compari cu tine, de la o săptămână la alta, nu cu colegii. Așa vezi cât ai progresat.', s: { obiecte: [...FETE, ...PROGRES] } },
  { c: 'B', q: { text: 'Cu cine ne comparăm ca să vedem progresul la viteză?', var: ['cu noi înșine', 'cu cel mai rapid coleg', 'cu un campion'], corect: 'cu noi înșine', bine: 'Corect! Rezultatul tău de azi, pus lângă cel de săptămâna trecută, îți arată progresul.', rau: 'Fiecare crește în ritmul lui. Ne comparăm cu noi înșine, de la o săptămână la alta.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Viteza este o calitate motrică: capacitatea de a face mișcări cât mai repede. Calitățile motrice sunt însușirile corpului pe care le antrenăm la sport. Pe lângă viteză, mai sunt îndemânarea, forța, rezistența și mobilitatea.', s: { obiecte: cu(CALITATI, 'q1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Viteza de reacție este timpul de la semnal până la prima mișcare. Ochii sau urechile primesc semnalul, creierul îl înțelege și trimite comanda mușchilor. Totul se petrece într-o clipă.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'La start avem o reacție simplă: știm dinainte că la fluier pornim. La jocul Ziua și noaptea avem o reacție la alegere. Profesorul strigă Ziua sau Noaptea, iar echipa strigată îi prinde pe ceilalți, care fug spre casa lor.', s: { obiecte: REACTII } },
  { c: 'B', q: { text: 'La Ziua și noaptea afli abia la strigare dacă fugi sau prinzi. Ce reacție antrenezi?', var: ['reacția la alegere', 'reacția simplă'], corect: 'reacția la alegere', bine: 'Bravo! Semnalul îți spune ce mișcare faci, deci alegi pe loc.', rau: 'Când semnalul ne spune ce mișcare facem, avem o reacție la alegere. La start, unde știm dinainte, reacția e simplă.' } },
  { c: 'B', poza: 'arata', t: 'Viteza de execuție înseamnă să faci o singură mișcare foarte iute, ca o lovitură sau o aruncare. Când repetăm aceeași mișcare de multe ori, repede, ca pașii mărunți pe loc, vorbim de frecvența mișcărilor.', s: { obiecte: EXEC } },
  { c: 'B', poza: 'arata', t: 'Viteza de deplasare arată cât de repede parcurgi o distanță. Ea depinde de două lucruri: lungimea pasului și frecvența pașilor, adică câți pași faci într-o secundă.', s: { obiecte: DEPL } },
  { c: 'B', q: { text: 'Ce înseamnă frecvența pașilor?', var: ['câți pași pe secundă', 'cât de lung e pasul', 'cât de tare călcăm'], corect: 'câți pași pe secundă', bine: 'Corect! Pașii rapizi, pe pingea, cresc frecvența.', rau: 'Frecvența arată câți pași faci într-o secundă. Lungimea pasului e altceva.' } },
  { c: 'B', poza: 'arata', t: 'Acum startul din picioare. Piciorul cu care pornești stă în față, chiar înapoia liniei, nu pe ea. Genunchii sunt ușor îndoiți, trunchiul aplecat înainte, iar brațul opus piciorului din față e dus înainte.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'La clasă folosim o variantă simplă de comenzi. La comanda Pe locuri ne așezăm la linie. La comanda Gata ne aplecăm și stăm nemișcați. La fluier pornim cât putem de iute.', s: { obiecte: COMENZI } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să facem testul riglei de trei ori, cu un adult. Adultul dă drumul riglei fără să te anunțe, iar tu o prinzi între două degete. Pe tablă notăm unde ai prins-o.', s: { obiecte: RIGLA, creta: ['încercarea 1: 14 cm', 'încercarea 2: 11 cm', 'încercarea 3: 9 cm'], cretaY: 170 } },
  { c: 'C', poza: 'gandeste', t: 'Cel mai bun rezultat e paisprezece, pentru că e numărul cel mai mare!' },
  { c: 'B', poza: 'arata', t: 'Aproape! La riglă, numărul mai mic e mai bun, pentru că rigla a căzut mai puțin până ai prins-o. Cel mai bun rezultat e nouă centimetri. Față de prima încercare, ai câștigat cinci centimetri.' },
  { c: 'B', q: { text: 'Ai prins rigla la 13 cm, apoi la 10 cm. Cu câți centimetri te-ai îmbunătățit?', rostit: 'Ai prins rigla la treisprezece centimetri, apoi la zece centimetri. Cu câți centimetri te-ai îmbunătățit?', var: [3, 23, 10], corect: 3, bine: 'Corect! Treisprezece minus zece fac trei. Rigla a căzut cu trei centimetri mai puțin.', rau: 'Scădem: treisprezece minus zece fac trei. Te-ai îmbunătățit cu trei centimetri.' } },
  { c: 'B', poza: 'arata', t: 'Acum frecvența: pași mărunți pe loc, pe vârfuri, timp de zece secunde. Un adult numără pașii unui singur picior. Săptămâna trecută ai făcut optsprezece pași, iar azi douăzeci și doi.', s: { obiecte: PASII, creta: ['săptămâna trecută: 18 pași', 'azi: 22 de pași'], cretaY: 190 } },
  { c: 'B', q: { text: 'Cu câți pași mai mult ai făcut azi, în aceleași zece secunde?', var: [4, 3, 40], corect: 4, bine: 'Bravo! Douăzeci și doi minus optsprezece fac patru. Frecvența ta a crescut.', rau: 'Scădem: douăzeci și doi minus optsprezece fac patru pași în plus.' } },
  { c: 'C', poza: 'gandeste', t: 'Dacă alerg cu pași uriași, ajung mai repede?' },
  { c: 'B', poza: 'arata', t: 'Nu neapărat. La pașii uriași, piciorul aterizează mult în fața corpului și te frânează. Mai bine pași de mărime potrivită, rapizi, pe pingea, cu brațele îndoite din cot.', s: { obiecte: ALERGARE, creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: startul greșit. Dacă pornești înainte de semnal, alergarea se reia. Ascultă semnalul și nu te uita la vecin.', s: { obiecte: cu(CAPCANE, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua: frânăm înainte de sosire sau privim în spate. Alergăm prin linia de sosire și încetinim treptat abia după ea. Și rămânem pe culoarul nostru, ca să nu ne ciocnim.', s: { obiecte: cu(CAPCANE, ['c2', 'c3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde începem să încetinim la o alergare de viteză?', var: ['după linia de sosire', 'înainte de sosire', 'la jumătatea cursei'], corect: 'după linia de sosire', bine: 'Corect! Trecem linia în plină viteză și abia apoi încetinim treptat.', rau: 'Dacă frânăm înainte, pierdem timp. Încetinim treptat, după linia de sosire.' } },
  { c: 'B', poza: 'arata', t: 'A treia: viteza fără încălzire sau pe teren ud și alunecos. Mușchii reci se pot întinde prea tare. Dacă simți durere sau amețeală, te oprești și îi spui profesorului.', s: { obiecte: cu(CAPCANE, 'c4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra: prea multe alergări, fără pauză. Obosiți, nu mai suntem rapizi și ne putem accidenta. Alergăm scurt, de câteva ori, cu pauză de mers și câteva guri de apă între alergări.', s: { obiecte: cu(CAPCANE, 'c5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai terminat o alergare de viteză. Ce faci până la următoarea?', var: ['merg liniștit înapoi', 'alerg imediat iar', 'mă trântesc pe jos'], corect: 'merg liniștit înapoi', bine: 'Bravo! Mersul liniștit spre start e chiar pauza care te reface.', rau: 'Între alergări facem o pauză activă: mergem liniștit înapoi la start și respirăm adânc.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! Ești căpitanul unui mic antrenament de viteză, la ora de sport. Spune în ce ordine facem părțile lui.', s: { obiecte: PLAN(0) } },
  { c: 'C', poza: 'bucuros', t: 'Întâi încălzirea. Apoi jocuri de reacție, ca Ziua și noaptea. Apoi trei alergări scurte, cu pauză de mers. La final, revenirea, cu mers și respirații.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Viteza se antrenează după încălzire, cât corpul e încă odihnit. Dacă am lăsa-o la sfârșitul orei, obosiți, n-am mai fi rapizi.', s: { obiecte: PLAN(4) } },
  { c: 'B', q: { text: 'În ce parte a lecției antrenăm viteza?', var: ['după încălzire', 'la final, obosiți', 'înainte de încălzire'], corect: 'după încălzire', bine: 'Corect! După încălzire mușchii sunt pregătiți și încă odihniți.', rau: 'Fără încălzire ne putem accidenta, iar obosiți nu mai suntem rapizi. Viteza vine imediat după încălzire.' } },
  { c: 'B', poza: 'arata', t: 'Ca să vezi progresul, ține un jurnal de viteză. Scrii data și rezultatele la testul riglei și la pașii pe loc. Peste o lună compari rezultatele tale.', s: { obiecte: JURNAL } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce este viteza și cum o antrenăm în siguranță.', s: { obiecte: [], card: { titlu: '⭐ Viteza', randuri: ['Viteza este calitatea motrică de a face mișcări cât mai repede.', 'De reacție: de la semnal la prima mișcare, simplă sau la alegere.', 'De execuție: o mișcare iute. De deplasare: pași potriviți, rapizi, pe pingea.', 'Startul din picioare: piciorul de pornire în față, brațul opus înainte.', 'Doar după încălzire, alergări scurte, cu pauze; ne comparăm cu noi înșine.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Viteza de reacție e cât de repede pornim la semnal. Viteza de execuție e cât de iute facem o mișcare. Viteza de deplasare depinde de lungimea și de frecvența pașilor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Profesorul fluieră și pornești. Semnalul a fost...', null, 'auzit', ['văzut', 'simțit'], 'Fluierul îl auzim. Stegulețul îl vedem, iar atingerea pe umăr o simțim.'),
    b('La testul riglei, care rezultat e mai bun?', null, 'numărul mai mic', ['numărul mai mare', 'oricare'], 'Un număr mic arată că rigla a căzut puțin, deci ai prins-o repede.'),
    b('Pe ce parte a tălpii alergăm la viteză?', null, 'pe pingea', ['pe călcâie', 'pe marginea tălpii'], 'Pingeaua este partea din față a tălpii. Pe ea pașii sunt ușori și iuți.'),
    // mediu
    e('La startul din picioare, piciorul din față stă...', null, 'înapoia liniei', ['pe linie', 'peste linie'], 'Nu călcăm linia de start. Piciorul de pornire stă chiar înapoia ei.'),
    e('Ai pornit înainte de fluier. Cum se numește asta?', null, 'start greșit', ['start reușit', 'reacție bună'], 'Pornirea înainte de semnal e un start greșit, iar alergarea se reia.'),
    e('Profesorul strigă o culoare și fug doar cei cu acea culoare. Ce antrenăm?', null, 'reacția la alegere', ['reacția simplă', 'forța brațelor'], 'Când semnalul ne spune ce facem, alegem pe loc. Asta e reacția la alegere.'),
    // de gândire
    e('Rigla prinsă: luni la 15 cm, vineri la 11 cm. Cu câți centimetri te-ai îmbunătățit?', 'Rigla prinsă: luni la cincisprezece centimetri, vineri la unsprezece centimetri. Cu câți centimetri te-ai îmbunătățit?', 4, [26, 11], 'Scădem rezultatul de vineri din cel de luni: cincisprezece minus unsprezece.'),
    e('Andrei face pași uriași, ca să alerge mai repede. Ce îi spui?', null, 'pași potriviți, rapizi', ['pași și mai mari', 'alergare pe călcâie'], 'Pașii uriași frânează. Viteza vine din pași potriviți și frecvenți, pe pingea.'),
  ];
}
