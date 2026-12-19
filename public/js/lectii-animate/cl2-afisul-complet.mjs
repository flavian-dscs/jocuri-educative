// Comunicare în limba română, clasa a II-a (varianta Completă): afișul, pe larg – ce este afișul și prin ce se
// deosebește de invitație (e pentru toată lumea, se lipește la vedere, se citește din mers); părțile lui: titlul mare și
// scurt, ce se întâmplă, unde, când, cine organizează, desenul și îndemnul de la final; citim un afiș: pentru cine este,
// cât costă biletul, ce înseamnă „intrarea este liberă”; capcane: titlul mic sau lung, prea mult text, informația care
// lipsește, datele personale; aplicăm: facem împreună un afiș pentru o curățenie în parc.
// Varianta De bază: cl2-afisul. Afișe originale. Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-afisul-complet', baza: 'cl2-afisul', titlu: 'Afișul', icon: '📢', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-afisul'] };
export const CAPITOLE = ['Pornim', 'Părțile afișului', 'Citim un afiș', 'Capcane', 'Facem un afiș', 'Regula'];

const ALBASTRU = '#e0f2fe', VERDE = '#bbf7d0', ROSU = '#fecaca', GALBEN = '#fef9c3';
// un afiș pe tablă: titlul mare sus, desenul în stânga, rândurile cu informații în dreapta; cheile din `lumina` pulsează
const afis = (titlu, bgTitlu, desen, randuri, lumina = []) => [
  { k: 'at', w: titlu, box: true, bg: bgTitlu, m: 32, x: 312, y: 45, lumina: lumina.includes('titlu') },
  { k: 'ad', e: desen, x: 95, y: 235, m: 110, lumina: lumina.includes('des') },
  ...randuri.map(([k, w, bg = GALBEN], i) => ({ k, w, box: true, bg, m: 20, x: 385, y: 115 + i * 62, lumina: lumina.includes(k) })),
];
const TARG = ['TÂRGUL DE TOAMNĂ', '#fed7aa', '🍎', [
  ['ce', 'Prăjituri, mere și jucării'],
  ['unde', 'Unde: holul școlii', ALBASTRU],
  ['cand', 'Când: joi, 15 octombrie, ora 12', ALBASTRU],
  ['cine', 'Organizează: clasa a II-a A'],
  ['fin', 'Intrarea este liberă! Vă așteptăm!', VERDE],
]];
const targ = (lumina) => afis(...TARG, lumina);
const ATELIER = ['ATELIER DE POVEȘTI', '#ddd6fe', '📚', [
  ['ce', 'Pentru copii de 7–9 ani'],
  ['unde', 'Unde: biblioteca orașului', ALBASTRU],
  ['cand', 'Când: sâmbătă, ora 10', ALBASTRU],
  ['pret', 'Bilet: 5 lei', '#fde68a'],
  ['cine', 'Organizează: biblioteca'],
]];
const atelier = (lumina) => afis(...ATELIER, lumina);
const CONCERT = afis('CONCERT DE COLINDE', '#fecdd3', '🎶', [
  ['ce', 'Cântăm colinde vechi'],
  ['cand', 'Când: vineri, ora 17', ALBASTRU],
  ['unde', 'Unde: …?', ROSU],
  ['cine', 'Organizează: corul școlii'],
], ['unde']);
const PARC = afis('CURĂȚENIE ÎN PARC!', VERDE, '🌳', [
  ['ce', 'Strângem hârtiile și plantăm flori'],
  ['unde', 'Unde: parcul școlii', ALBASTRU],
  ['cand', 'Când: sâmbătă, ora 9', ALBASTRU],
  ['cine', 'Organizează: clasa a II-a A'],
  ['fin', 'Vino să ajuți!', VERDE],
], ['titlu', 'fin']);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg despre afiș: ce scriem pe el, cum îl citim și cum facem noi unul frumos.', s: { obiecte: [{ k: 'afs', e: '📢', x: 312, y: 170, m: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut afișe pe stâlpi și la intrarea în școală. Toate sunt la fel?' },
  { c: 'B', poza: 'arata', t: 'Nu, dar toate au același rost: anunță ceva pentru toată lumea. Invitația e pentru o persoană anume, scrisă pe numele ei. Afișul e pentru oricine trece pe lângă el.', s: { obiecte: rand([['inv', '💌', 'invitația: pentru o persoană'], ['afs', '📢', 'afișul: pentru toată lumea']], 170, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Afișul se lipește la vedere: pe avizier, pe ușa clasei, la intrarea în bibliotecă. Oamenii îl privesc din mers, doar câteva clipe. De aceea trebuie să se înțeleagă repede.', s: { obiecte: rand([['loc1', '📌', 'pe avizier'], ['loc2', '🚪', 'pe ușa clasei'], ['loc3', '🏛️', 'la bibliotecă']], 170, { m: 90 }) } },
  { c: 'B', q: { text: 'Vrei să anunți toată școala despre un târg de cărți. Ce faci?', rostit: null, var: ['un afiș', 'o invitație', 'un bilet'], corect: 'un afiș', bine: 'Bravo! Un afiș lipit la vedere îl citește toată școala deodată.', rau: 'Invitația și biletul sunt pentru o singură persoană. Pentru toată școala facem un afiș.' } },

  // Părțile afișului
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite afișul făcut de o clasă a doua. Sus, cel mai mare, stă titlul: Târgul de toamnă. Titlul e scurt, ca să-l citești dintr-o privire, chiar de departe.', s: { obiecte: targ(['titlu']) } },
  { c: 'B', poza: 'arata', t: 'Sub titlu aflăm ce se va întâmpla acolo. Copiii vor vinde prăjituri, mere și jucării făcute de ei.', s: { obiecte: targ(['ce']) } },
  { c: 'B', poza: 'arata', t: 'Urmează cele mai importante informații: unde și când. Locul este holul școlii. Ziua și ora: joi, cincisprezece octombrie, la ora douăsprezece.', s: { obiecte: targ(['unde', 'cand']) } },
  { c: 'B', q: { text: 'Ce afli din rândul care începe cu Când?', rostit: null, var: ['ziua și ora', 'locul', 'cine vine'], corect: 'ziua și ora', bine: 'Corect! Când ne spune ziua și ora. Fără ele, nimeni nu știe când să vină.', rau: 'Rândul Când ne spune ziua și ora. Locul îl aflăm din rândul Unde.' } },
  { c: 'B', poza: 'arata', t: 'Afișul spune și cine organizează, adică cine pregătește totul: clasa a doua A. Așa știi pe cine poți întreba, dacă ai nevoie.', s: { obiecte: targ(['cine']) } },
  { c: 'B', poza: 'arata', t: 'Desenul arată dintr-o privire despre ce e vorba: un măr, pentru toamnă. La sfârșit, un îndemn scurt și vesel: Intrarea este liberă! Vă așteptăm!', s: { obiecte: targ(['des', 'fin']) } },
  { c: 'B', q: { text: 'Ce înseamnă: Intrarea este liberă?', rostit: null, var: ['nu se plătește', 'ușa e deschisă', 'nu e voie'], corect: 'nu se plătește', bine: 'Bravo! Intrare liberă înseamnă că intri fără bilet și fără să plătești.', rau: 'Intrarea este liberă înseamnă că oricine poate intra, fără să plătească bilet.' } },

  // Citim un afiș
  { cap: 2, c: 'B', poza: 'arata', t: 'Un afiș trebuie și citit cu atenție. Iată un afiș de la biblioteca orașului. Căutăm împreună informațiile.', s: { obiecte: atelier(['titlu']) } },
  { c: 'C', poza: 'gandeste', t: 'Atelier de povești! Pot să merg și eu? Am opt ani.' },
  { c: 'B', poza: 'bucuros', t: 'Da! Afișul spune: pentru copii între șapte și nouă ani. Uneori, afișul ne spune și pentru cine este evenimentul și cât costă biletul.', s: { obiecte: atelier(['ce', 'pret']) } },
  { c: 'B', q: { text: 'Cât costă biletul la atelier?', rostit: null, var: ['cinci lei', 'e gratuit', 'zece lei'], corect: 'cinci lei', bine: 'Corect! Pe afiș scrie: Bilet, cinci lei.', rau: 'Caută rândul Bilet. Acolo scrie: cinci lei.' }, s: { obiecte: atelier(['pret']) } },
  { c: 'B', q: { text: 'La ce oră începe atelierul?', rostit: null, var: ['la ora zece', 'la ora cinci', 'seara'], corect: 'la ora zece', bine: 'Bravo! Rândul Când spune: sâmbătă, la ora zece.', rau: 'Ora o găsim în rândul Când: sâmbătă, la ora zece.' }, s: { obiecte: atelier(['cand']) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum câteva capcane. Prima: titlul scris mic sau prea lung. De la câțiva pași, nimeni nu-l mai poate citi. Titlul bun e mare și are doar câteva cuvinte.', s: { obiecte: [
    { k: 'b1', w: 'vă anunțăm că în curând va avea loc la noi un târg', box: true, bg: ROSU, m: 14, x: 312, y: 110, tai: true, l: 'prea mic și prea lung' },
    { k: 'b2', w: 'TÂRG DE CĂRȚI', box: true, bg: VERDE, m: 40, x: 312, y: 270, l: 'mare și scurt' },
  ] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: prea mult text. Afișul nu este o poveste. Păstrăm doar informațiile de care e nevoie, scrise pe scurt.', s: { obiecte: [{ k: 'scurt', e: '📢', x: 200, y: 180, m: 100, l: 'puțin text' }, { k: 'lung', e: '📜', x: 430, y: 180, m: 100, l: 'prea mult text', tai: true }] } },
  { c: 'B', q: { text: 'Ce lipsește de pe acest afiș?', rostit: null, var: ['locul', 'ziua', 'titlul'], corect: 'locul', bine: 'Corect! Știm ce, când și cine organizează, dar nu știm unde să mergem.', rau: 'Titlul și ziua sunt scrise. Lipsește locul: unde are loc concertul.' }, s: { obiecte: CONCERT } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: datele personale. Pe un afiș lipit la vedere nu scriem niciodată adresa casei sau telefonul cuiva. Scriem doar locul evenimentului: școala, biblioteca, parcul.', s: { obiecte: rand([['adr', '🏠', 'adresa cuiva'], ['tel', '📞', 'telefonul cuiva'], ['sc', '🏫', 'locul evenimentului']], 170, { m: 90 }).map((o) => ({ ...o, tai: o.k !== 'sc' })) } },
  { c: 'B', q: { text: 'Ce putem scrie pe un afiș al clasei?', rostit: null, var: ['holul școlii', 'adresa unui coleg', 'telefonul mamei'], corect: 'holul școlii', bine: 'Bravo! Locul evenimentului îl scriem. Adresele și telefoanele rămân private.', rau: 'Adresa și telefonul sunt date private. Pe afiș scriem doar locul evenimentului, de exemplu holul școlii.' } },

  // Facem un afiș
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem împreună un afiș. Clasa noastră face curățenie în parcul școlii și vrem să vină și alți copii să ajute. Începem cu titlul.', s: { obiecte: [{ k: 'pc', e: '🌳', x: 312, y: 170, m: 150 }] } },
  { c: 'C', poza: 'bucuros', t: 'Titlul: Curățenie în parc! E scurt și se vede bine.', s: { obiecte: [], creta: ['!CURĂȚENIE ÎN PARC!'], cretaY: 40 } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Acum scriem ce facem, unde și când. Strângem hârtiile și plantăm flori, în parcul școlii, sâmbătă, la ora nouă.', s: { creta: ['!CURĂȚENIE ÎN PARC!', 'Strângem hârtiile și plantăm flori.', 'Unde: parcul școlii', 'Când: sâmbătă, ora 9'] } },
  { c: 'B', q: { text: 'Ce îndemn punem la sfârșitul afișului?', rostit: null, var: ['Vino să ajuți!', 'Stai acasă!', 'Am terminat.'], corect: 'Vino să ajuți!', bine: 'Perfect! Un îndemn scurt și vesel îi cheamă pe toți să vină.', rau: 'La sfârșit punem un îndemn care cheamă oamenii: Vino să ajuți!' } },
  { c: 'B', poza: 'bucuros', t: 'Adăugăm îndemnul și cine organizează. Apoi desenăm un copac, cu culori vii, și recitim: titlu, ce, unde, când, cine. Afișul e gata de lipit pe avizier!', s: { obiecte: PARC, creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum arată un afiș bun.', s: { obiecte: [], card: { titlu: '⭐ Afișul', randuri: ['Afișul anunță ceva pentru toată lumea și se lipește la vedere.', 'Titlul e mare și scurt, sus, să se vadă de departe.', 'Scriem ce, unde, când, cine organizează; uneori și cât costă.', 'Un desen potrivit, culori vii, puțin text și un îndemn la final.', 'Nu scriem adrese sau telefoane ale oamenilor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Afișul are titlu mare, ce, unde, când, cine organizează, un desen și puțin text.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Pentru cine este un afiș?', null, 'pentru toată lumea', ['pentru o persoană', 'doar pentru mine'], 'Invitația e pentru o persoană, afișul pentru toți.'),
    b('Unde lipim un afiș?', null, 'la vedere', ['în sertar', 'în ghiozdan'], 'Afișul trebuie să-l vadă cât mai mulți oameni.'),
    b('Cum scriem titlul afișului?', null, 'mare și scurt', ['mic și lung', 'într-un colț'], 'Titlul se citește de departe, dintr-o privire.'),
    // mediu
    e('Ce înseamnă intrarea este liberă?', null, 'nu plătim bilet', ['ușa e deschisă', 'intră doar adulții'], 'Liberă înseamnă fără bilet, fără bani.'),
    e('Un afiș are titlu, desen, ziua și ora. Ce mai trebuie scris?', null, 'locul', ['adresa ta', 'o poveste'], 'Gândește-te: știm când, dar unde mergem?'),
    e('Care titlu e cel mai bun pentru un afiș?', null, 'Concurs de șah', ['Ceva', 'Vino și vezi'], 'Titlul bun spune clar ce va fi acolo.'),
    // de gândire
    e('Pe afiș scrie: Bilet: 3 lei. Ce aflăm?', 'Pe afiș scrie: bilet, trei lei. Ce aflăm?', 'cât costă', ['cât durează', 'unde este'], 'Rândul Bilet ne spune prețul.'),
    e('Un afiș are zece rânduri lungi, scrise mărunt. Ce e greșit?', null, 'prea mult text', ['titlul e mare', 'are un desen'], 'Afișul se citește din mers, în câteva clipe.'),
  ];
}
