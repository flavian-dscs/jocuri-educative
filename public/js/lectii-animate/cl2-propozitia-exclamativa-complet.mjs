// Comunicare în limba română, clasa a II-a (varianta Completă): propoziția exclamativă – o comparăm cu propoziția
// care spune ceva (punct) și cu cea care întreabă (semnul întrebării); ce arată (bucurie, mirare, admirație, teamă,
// durere, părere de rău, chemare, îndemn); cuvintele de la început (ura, vai, au, of, bravo, ce, cât de);
// exclamativa dintr-un singur cuvânt (Bravo!); scrierea: virgula după ura, vai, au și după numele celui chemat;
// capcane: ce și cât în întrebări, semnul exclamării nu înseamnă țipăt, emoția se află din context;
// pronunția clară (frământare de limbă populară) și citirea expresivă a unui text original („Prima ninsoare”). Profesor: Bipo.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-propozitia-exclamativa-complet', baza: 'cl2-propozitia-exclamativa', titlu: 'Propoziția exclamativă', icon: '❗', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-intonatia-exclamativa'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Citim cu emoție', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', ALBASTRU = '#bfdbfe';
const fraza = (k, w, y, alt = {}) => ({ k, w, box: true, m: 28, x: 312, y, ...alt });
const desen = (k, e, y = 120, m = 110) => ({ k, e, x: 312, y, m });
// aceleași cuvinte, trei semne diferite
const TORT = [desen('tort', '🎂', 60, 70), fraza('f1', 'Mama a făcut un tort.', 150), fraza('f2', 'Mama a făcut un tort?', 235, { bg: ALBASTRU }), fraza('f3', 'Mama a făcut un tort!', 320, { bg: GALBEN })];
const TORT_ROL = cu(cu(cu(TORT, 'f1', { l: 'spunem ceva' }), 'f2', { l: 'întrebăm' }), 'f3', { l: 'arătăm ce simțim', lumina: true });
// textul „Prima ninsoare”
const TEXT = [
  { k: 'titlu', w: 'Prima ninsoare', x: 312, y: 50, m: 26, c: GALBEN },
  ...coloanaCuv([
    ['n0', 'Dimineața, Ioana a privit pe geam.'],
    ['n1', '– Ura, a nins! a strigat ea.'],
    ['n2', '– Ce alb e totul! s-a mirat Radu.'],
    ['n3', '– Copii, îmbrăcați-vă gros! le-a spus mama.'],
  ], 120, { m: 22 }, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ne întoarcem la propozițiile exclamative. Aflăm cum le recunoaștem, cum le scriem corect și cum le citim cu toată inima.' },
  { c: 'C', poza: 'bucuros', t: 'Le știu! La sfârșit au semnul exclamării.' },
  { c: 'B', poza: 'arata', t: 'Așa e! Ascultă acum trei propoziții despre același tort. Mama a făcut un tort. Mama a făcut un tort? Mama a făcut un tort!', s: { obiecte: TORT } },
  { c: 'B', poza: 'arata', t: 'Prima propoziție ne spune ceva și are punct. A doua întreabă și are semnul întrebării. A treia arată ce simțim, bucurie sau mirare. Ea este propoziția exclamativă.', s: { obiecte: TORT_ROL } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Propoziția exclamativă arată ce simțim: bucurie, mirare, admirație, teamă sau durere. O folosim și când chemăm pe cineva sau îndemnăm la ceva: Hai la joacă!', s: { obiecte: [...rand([['e1', '😃', 'bucurie'], ['e2', '😮', 'mirare'], ['e3', '😍', 'admirație'], ['e4', '😨', 'teamă'], ['e5', '🤕', 'durere']], 110, { m: 56 }), fraza('p1', 'Hai la joacă!', 290, { bg: GALBEN })] } },
  { c: 'B', poza: 'arata', t: 'Multe exclamative încep cu cuvinte mici, pline de emoție: ura, vai, au, of, bravo. Ura, am câștigat! Of, s-a rupt creionul!', s: { obiecte: [...randCuv([['i1', 'ura'], ['i2', 'vai'], ['i3', 'au'], ['i4', 'of'], ['i5', 'bravo']], 80, { bg: GALBEN, m: 26 }), fraza('p1', 'Ura, am câștigat!', 220), fraza('p2', 'Of, s-a rupt creionul!', 310)] } },
  { c: 'B', poza: 'arata', t: 'Altele încep cu ce sau cu cât de. Ce cer senin! Cât de repede aleargă iepurele! Prin ele arătăm admirație sau mirare.', s: { obiecte: [...randCuv([['i1', 'ce'], ['i2', 'cât de']], 80, { bg: GALBEN, m: 26 }), fraza('p1', 'Ce cer senin!', 220), fraza('p2', 'Cât de repede aleargă iepurele!', 310)] } },
  { c: 'B', poza: 'arata', t: 'Uneori, un singur cuvânt formează o propoziție exclamativă: Bravo! Ajutor! Ura! Și după el punem semnul exclamării.', s: { obiecte: randCuv([['p1', 'Bravo!'], ['p2', 'Ajutor!'], ['p3', 'Ura!']], 200, { bg: GALBEN, m: 34 }) } },
  { c: 'B', q: { text: 'Ce arată propoziția: Of, am pierdut mingea!', rostit: 'Ce arată propoziția: of, am pierdut mingea?', var: ['tristețe', 'bucurie', 'admirație'], corect: 'tristețe', bine: 'Bravo! Cuvântul of arată că ne pare rău. Pierderea mingii ne întristează.', rau: 'Of arată părere de rău. Când pierdem mingea, ne întristăm, nu ne bucurăm.' }, s: { obiecte: [desen('minge', '⚽'), fraza('p1', 'Of, am pierdut mingea!', 290, { bg: GALBEN })] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum scriem împreună. După cuvintele ura, vai, au sau of punem de obicei virgulă, apoi spunem restul: Vai, ce pisoi drăgălaș!', s: { obiecte: [desen('pisoi', '🐱')], creta: ['Vai, ce pisoi drăgălaș!'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Când chemăm pe cineva, după numele lui punem virgulă: Ana, vino repede! Mamă, uite un curcubeu!', s: { obiecte: [desen('pisoi', '🌈')], creta: ['Ana, vino repede!', 'Mamă, uite un curcubeu!'], cretaY: 230 } },
  { c: 'C', poza: 'gandeste', t: 'Încerc și eu: Mihai vino la masă!', s: { obiecte: [desen('pisoi', '🍽️')], creta: ['Mihai vino la masă!'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Aproape! Ai uitat virgula după nume. Corect scriem: Mihai, vino la masă! Virgula arată că îl chemăm pe Mihai.', s: { creta: ['Mihai, vino la masă!'] } },
  { c: 'B', q: { text: 'Unde punem virgula? Ura am luat premiul!', rostit: 'Unde punem virgula în propoziția: ura am luat premiul?', var: ['după ura', 'după am', 'după premiul'], corect: 'după ura', bine: 'Corect! Ura, am luat premiul! După ura punem virgulă, apoi spunem vestea.', rau: 'Ura este cuvântul de bucurie. După el punem virgulă: Ura, am luat premiul!' }, s: { obiecte: [desen('pisoi', '🏆'), fraza('p1', 'Ura am luat premiul!', 290)], creta: [] } },
  { c: 'B', q: { text: 'Ce semn punem? Ce cer înstelat_', rostit: 'Ce semn punem la sfârșitul propoziției: Ce cer înstelat', var: ['semnul exclamării', 'semnul întrebării', 'punctul'], corect: 'semnul exclamării', bine: 'Bravo! Admirăm cerul, nu întrebăm nimic. Punem semnul exclamării.', rau: 'Aici ne minunăm de cer, nu cerem un răspuns. Punem semnul exclamării.' }, s: { obiecte: [desen('pisoi', '🌌'), fraza('p1', 'Ce cer înstelat_', 290)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cu ce și cu cât pot începe și întrebările. Cât costă mingea? Aici cerem un răspuns. Cât de mare e mingea! Aici ne minunăm.', s: { obiecte: [desen('minge', '⚽', 90, 80), fraza('p1', 'Cât costă mingea?', 210, { bg: ALBASTRU, l: 'întrebăm' }), fraza('p2', 'Cât de mare e mingea!', 310, { bg: GALBEN, l: 'ne minunăm' })] } },
  { c: 'B', q: { text: 'Care este propoziție exclamativă?', rostit: null, var: ['Ce ploaie mare!', 'Ce ai în ghiozdan?', 'Plouă de dimineață.'], corect: 'Ce ploaie mare!', bine: 'Corect! Ce ploaie mare arată mirare și are semnul exclamării.', rau: 'Ce ai în ghiozdan este o întrebare. Ce ploaie mare arată mirare, deci este exclamativă.' }, s: { obiecte: [desen('minge', '🌧️', 150, 120)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: semnul exclamării nu înseamnă să țipăm. Citim cu emoție, cu vocea mai puternică, dar fără să strigăm. Iar la școală scriem un singur semn al exclamării, nu trei.', s: { obiecte: [{ k: 's1', w: 'Ce frumos!!!', box: true, bg: ROSU, m: 34, x: 312, y: 140, tai: true }, { k: 's2', w: 'Ce frumos!', box: true, bg: VERDE, m: 34, x: 312, y: 270 }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: emoția o aflăm din ce se întâmplă. Vine bunicul! Asta arată bucurie. Vine furtuna! Asta arată teamă. Semnul este același, dar emoția este alta.', s: { obiecte: [{ k: 's1', e: '👴', x: 170, y: 120, m: 90 }, { k: 's2', e: '⛈️', x: 454, y: 120, m: 90 }, { k: 's3', w: 'Vine bunicul!', box: true, bg: VERDE, m: 26, x: 170, y: 270, l: 'bucurie' }, { k: 's4', w: 'Vine furtuna!', box: true, bg: ALBASTRU, m: 26, x: 454, y: 270, l: 'teamă' }] } },
  { c: 'B', q: { text: 'Ce arată propoziția: Vai, un păianjen uriaș!', rostit: 'Ce arată propoziția: vai, un păianjen uriaș?', var: ['teamă', 'bucurie', 'durere'], corect: 'teamă', bine: 'Bravo! Un păianjen uriaș ne sperie. Aici, vai arată teamă.', rau: 'Un păianjen uriaș nu ne bucură și nu ne doare. Ne sperie, deci propoziția arată teamă.' }, s: { obiecte: [desen('pai', '🕷️', 130, 120)] } },

  // Citim cu emoție
  { cap: 4, c: 'B', poza: 'arata', t: 'Ca să ne înțeleagă toți, vorbim clar: deschidem bine gura, rostim fiecare sunet și nu înghițim sfârșitul cuvintelor. Încercăm o frământare de limbă din popor: Șase sași în șase saci.', s: { obiecte: [desen('gura', '🗣️', 120, 110), fraza('p1', 'Șase sași în șase saci.', 290, { bg: GALBEN })] } },
  { c: 'C', poza: 'bucuros', t: 'Șase sași în șase saci! Și încă o dată, mai repede: șase sași în șase saci!' },
  { c: 'B', poza: 'arata', t: 'Bravo! Acum citim un text scris de mine, cu vocea potrivită. Dimineața, Ioana a privit pe geam. Ura, a nins! a strigat ea. Ce alb e totul! s-a mirat Radu. Copii, îmbrăcați-vă gros! le-a spus mama.', s: { obiecte: TEXT } },
  { c: 'B', q: { text: 'Ce simte Radu când spune: Ce alb e totul!', rostit: 'Ce simte Radu când spune: ce alb e totul?', var: ['mirare', 'teamă', 'durere'], corect: 'mirare', bine: 'Corect! Radu se minunează de zăpadă. Citim propoziția cu mirare în glas.', rau: 'Radu nu se teme și nu îl doare nimic. Se minunează cât de albă e zăpada, deci simte mirare.' }, s: { obiecte: cu(TEXT, 'n2', { lumina: true, bg: GALBEN }) } },
  { c: 'B', q: { text: 'Care propoziție din text cheamă pe cineva?', rostit: null, var: ['Copii, îmbrăcați-vă gros!', 'Ura, a nins!', 'Ce alb e totul!'], corect: 'Copii, îmbrăcați-vă gros!', bine: 'Bravo! Mama îi cheamă pe copii și îi îndeamnă să se îmbrace gros. După cuvântul copii punem virgulă.', rau: 'Mama spune: Copii, îmbrăcați-vă gros! Ea îi cheamă pe copii, iar după cuvântul copii punem virgulă.' }, s: { obiecte: cu(TEXT, 'n3', { lumina: true, bg: GALBEN }) } },
  { c: 'C', poza: 'bucuros', t: 'Am citit cu emoție, dar fără să țip!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce știm despre propoziția exclamativă.', s: { obiecte: [], card: { titlu: '⭐ Propoziția exclamativă', randuri: ['Arată ce simțim: bucurie, mirare, admirație, teamă, durere.', 'O folosim și când chemăm sau îndemnăm: Hai la joacă!', 'Poate începe cu ura, vai, au, of, ce sau cât de.', 'Punem virgulă după ura, vai, au și după numele celui chemat.', 'La sfârșit: semnul exclamării. O citim cu emoție, clar, fără să țipăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Propoziția exclamativă arată ce simțim și se termină cu semnul exclamării.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce semn punem? Ce floare frumoasă_', 'Ce semn punem la sfârșitul propoziției: Ce floare frumoasă', 'semnul exclamării', ['semnul întrebării', 'punctul']),
    b('Care este propoziție exclamativă?', null, 'Bravo, ai reușit!', ['Ai reușit tema?', 'Am scris tema.']),
    b('Ce arată propoziția: Ura, vine vacanța!', 'Ce arată propoziția: ura, vine vacanța?', 'bucurie', ['teamă', 'durere']),
    // mediu
    e('Unde punem virgula? Vai ce frig e afară!', 'Unde punem virgula în propoziția: vai ce frig e afară?', 'după vai', ['după frig', 'după ce'], 'După vai, ura, au sau of punem virgulă.'),
    e('Ce punem după numele celui pe care îl chemăm?', null, 'virgulă', ['punct', 'semnul întrebării'], 'Ana, vino aici! După nume vine virgula.'),
    e('Ce semn punem? Cât costă biletul_', 'Ce semn punem la sfârșitul propoziției: Cât costă biletul', 'semnul întrebării', ['semnul exclamării', 'punctul'], 'Aici cerem un răspuns, deci întrebăm.'),
    // de gândire
    e('Care propoziție arată admirație?', null, 'Ce cal frumos!', ['Unde e calul?', 'Calul paște.'], 'Admirația arată că ceva ne place foarte mult.'),
    e('Cum citim o propoziție exclamativă?', null, 'cu emoție, fără țipăt', ['foarte tare, țipând', 'fără glas'], 'Vocea e mai puternică și plină de simțire, dar nu strigăm.'),
  ];
}
