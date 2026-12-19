// Limba și literatura română, clasa a IV-a: mesajul text și emailul – mesajul text (scurt, clar, cu informația
// importantă: ce, când, unde; salut, diacritice, punctuație, fără prescurtări greu de înțeles; emoticoanele doar cu
// prietenii și familia, forma de politețe cu adulții); emailul pentru mesajele mai lungi, oficiale sau cu fișiere;
// cum alegem între ele; siguranța: scriem doar persoanelor cunoscute, cu știrea părinților; nu dăm date personale;
// nu deschidem linkuri necunoscute; ce ne sperie sau ni se cere să ținem secret spunem unui adult.
// Merge mai departe de cl3-emailul. Numele, adresele și mesajele de pe tablă sunt inventate (domeniul „exemplu.ro”).
// Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-mesajul-text-emailul', titlu: 'Mesajul text și emailul', icon: '📱', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-mesajul-text-emailul'] };
export const CAPITOLE = ['Pornim', 'Mesajul text', 'Emailul', 'În siguranță', 'Regula'];

// O conversație pe telefon: antetul cu numele contactului, apoi bulele (trimise: dreapta, verzi; primite: stânga, gri).
const antet = (w, bg = '#e0f2fe') => ({ k: 'hdr', w, box: true, bg, m: 22, x: 312, y: 36 });
const trimis = (k, w, y) => ({ k, w, box: true, bg: '#bbf7d0', m: 17, x: 380, y });
const primit = (k, w, y) => ({ k, w, box: true, bg: '#e5e7eb', m: 17, x: 240, y });

const DOUA = [
  { k: 'tel', e: '📱', x: 190, y: 150, m: 110 }, { k: 'pc', e: '📧', x: 434, y: 150, m: 110 },
  { k: 'tw', w: 'mesajul text', box: true, bg: '#bbf7d0', m: 22, x: 190, y: 290 },
  { k: 'pw', w: 'emailul', box: true, bg: '#e0f2fe', m: 22, x: 434, y: 290 },
];
const CHAT = [
  antet('📱 Mama'),
  trimis('c1', 'Bună, mami! Antrenamentul s-a terminat mai devreme.', 110),
  trimis('c2', 'Mă poți lua acum, de la sala de sport?', 165),
  primit('c3', 'Sigur! Ajung în zece minute. 😊', 225),
  trimis('c4', 'Mulțumesc! Te aștept la intrare.', 285),
];
const CHAT_CE = [
  ...cu(CHAT, ['c1', 'c2', 'c4'], { lumina: true }),
  { k: 'e1', w: 'ce?', box: true, bg: '#fde68a', m: 18, x: 60, y: 110 },
  { k: 'e2', w: 'când?', box: true, bg: '#fde68a', m: 18, x: 60, y: 165 },
  { k: 'e3', w: 'unde?', box: true, bg: '#fde68a', m: 18, x: 60, y: 285 },
];
const PRESC = [
  { k: 'pr1', w: 'sal! vb mai tz, acm n am tmp', box: true, bg: '#fecaca', m: 24, x: 312, y: 120, tai: true },
  { k: 'pr2', w: 'Salut! Vorbim mai târziu, acum nu am timp.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 250 },
];
const FORMAL = [
  antet('📱 Doamna antrenoare'),
  trimis('f1', 'Bună ziua, doamnă antrenoare!', 110),
  trimis('f2', 'Astăzi nu pot veni la antrenament, am febră.', 165),
  trimis('f3', 'Vă mulțumesc! Matei', 220),
  { k: 'fx', w: 'Hei! 😜 azi nu vin', box: true, bg: '#fecaca', m: 20, x: 312, y: 320, tai: true },
];
const TABEL = [
  { k: 'h1', w: '📱 Mesajul text', m: 22, c: '#fde68a', x: 270, y: 40 },
  { k: 'h2', w: '📧 Emailul', m: 22, c: '#fde68a', x: 490, y: 40 },
  ...[
    ['lungimea', 'scurt', 'poate fi mai lung'],
    ['subiect', 'nu are', 'are'],
    ['fișiere', 'rar', 'atașamente'],
    ['îl trimitem la', 'un număr de telefon', 'o adresă de email'],
    ['îl folosim', 'pentru ceva rapid', 'pentru ceva oficial'],
  ].flatMap(([a, b, c], i) => [
    { k: `ta${i}`, w: a, box: true, bg: '#e0f2fe', m: 16, x: 80, y: 100 + i * 64 },
    { k: `tb${i}`, w: b, box: true, bg: '#f0fdf4', m: 16, x: 270, y: 100 + i * 64 },
    { k: `tc${i}`, w: c, box: true, bg: '#eff6ff', m: 16, x: 490, y: 100 + i * 64 },
  ]),
];
const camp = (k, eticheta, w, y) => [
  { k: `${k}e`, w: eticheta, box: true, bg: '#e0f2fe', m: 16, x: 75, y },
  { k, w, box: true, m: 16, x: 360, y },
];
const rd = (k, w, y, x = 312) => ({ k, w, box: true, m: 16, x, y, bg: '#f8fafc' });
const EMAIL = [
  ...camp('cat', 'Către:', 'biblioteca.copiilor@exemplu.ro', 34),
  ...camp('sub', 'Subiect:', 'Întrebare despre o carte', 78),
  rd('m1', 'Stimată doamnă bibliotecară,', 134, 170),
  rd('m2', 'Vă rog să-mi spuneți dacă aveți o carte despre vulcani.', 176),
  rd('m3', 'Aș vrea să o împrumut sâmbătă, împreună cu mama.', 218),
  rd('m4', 'Vă mulțumesc!', 266, 470),
  rd('m5', 'Ilinca', 306, 470),
  { k: 'trim', w: 'Trimite ➤', box: true, bg: '#86efac', m: 20, x: 520, y: 366 },
];
const SIGUR = [
  { k: 'lac', e: '🔒', x: 312, y: 120, m: 110 },
  { k: 'sg1', w: 'Scriem doar celor pe care îi cunoaștem.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 260 },
  { k: 'sg2', w: 'Părinții știu cui scriem.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 320 },
];
const NECUNOSCUT = [
  antet('📱 Număr necunoscut', '#fecaca'),
  primit('n1', 'Salut! Sunt prieten cu tatăl tău.', 100),
  primit('n2', 'Spune-mi unde locuiești și la ce școală înveți.', 150),
  ...coloanaCuv([
    ['d1', '🔒 adresa  🔒 școala  🔒 numărul de telefon'],
    ['d2', '🔒 parola  🔒 fotografiile'],
  ], 250, { m: 18, bg: '#fef3c7' }, 56),
];
const LINK = [
  antet('📱 Număr necunoscut', '#fecaca'),
  primit('l1', 'Felicitări! Ai câștigat o tabletă! 🎁', 110),
  primit('l2', 'Apasă aici: www.premiu-gratis.exemplu', 165),
  { k: 'stop', e: '⛔', x: 312, y: 280, m: 90 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Anul trecut am învățat să scriem un email. Azi îl punem alături de mesajul text, cel pe care îl scriem pe telefon, și aflăm când îl alegem pe fiecare.', s: { obiecte: DOUA } },
  { c: 'C', poza: 'gandeste', t: 'Mesajul text e cel pe care i-l scriu mamei pe telefon, când vreau să-i spun ceva repede?' },
  { c: 'B', poza: 'arata', t: 'Exact. Mesajul text este un mesaj scurt, trimis de pe telefon sau de pe tabletă unei persoane din lista de contacte. Ajunge pe loc, iar celălalt îl poate citi imediat.' },

  // Mesajul text
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite conversația lui Matei cu mama lui. Antrenamentul s-a terminat mai devreme, așa că îi scrie să vină după el.', s: { obiecte: CHAT } },
  { c: 'B', poza: 'arata', t: 'Un mesaj text bun este scurt, dar spune tot ce trebuie. Matei spune ce s-a întâmplat, când să vină mama și unde o așteaptă. Mama nu mai are nimic de întrebat.', s: { obiecte: CHAT_CE } },
  { c: 'B', q: { text: 'Care mesaj îi spune clar bunicii când ajungi la ea?', rostit: null, var: ['Ajung la tine la ora cinci.', 'Vin și eu cândva.', 'Salut, bunico!'], corect: 'Ajung la tine la ora cinci.', bine: 'Bravo! Bunica știe exact la ce oră să te aștepte.', rau: 'Cândva nu e o oră, iar salutul singur nu spune nimic. Mesajul clar este: Ajung la tine la ora cinci.' } },
  { c: 'B', poza: 'arata', t: 'Chiar dacă e scurt, mesajul are un salut, diacritice și semne de punctuație. Nu folosim prescurtări greu de înțeles: nu toată lumea ghicește ce înseamnă ele.', s: { obiecte: PRESC } },
  { c: 'B', poza: 'arata', t: 'Familiei și prietenilor le putem trimite și un emoticon, adică o fețișoară care arată ce simțim. Unui adult pe care îl respectăm, ca doamna antrenoare, îi scriem cu forma de politețe și fără emoticoane.', s: { obiecte: FORMAL } },
  { c: 'B', q: { text: 'Cum începi un mesaj către doamna antrenoare?', rostit: null, var: ['Bună ziua, doamnă antrenoare!', 'Hei, ce faci?', 'Sal!'], corect: 'Bună ziua, doamnă antrenoare!', bine: 'Corect! Unui adult îi scriem cu un salut politicos, ca atunci când îl întâlnim.', rau: 'Hei și Sal sunt pentru prieteni. Unui adult îi scriem politicos: Bună ziua, doamnă antrenoare!' } },

  // Emailul
  { cap: 2, c: 'B', poza: 'arata', t: 'Și când alegem emailul? Când avem mai multe de spus, când trimitem un fișier sau când scriem cuiva în mod oficial: doamnei învățătoare, bibliotecii sau unui club.', s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'Pe tablă vezi diferențele. Mesajul text e scurt, nu are subiect și îl trimitem la un număr de telefon. Emailul poate fi mai lung, are subiect, poate avea atașamente și îl trimitem la o adresă de email.', s: { obiecte: cu(TABEL, ['ta1', 'tb1', 'tc1', 'ta2', 'tb2', 'tc2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Vrei să-i spui fratelui tău că întârzii zece minute. Ce alegi?', rostit: null, var: ['un mesaj text', 'un email lung', 'o scrisoare'], corect: 'un mesaj text', bine: 'Bravo! E o informație scurtă și grabnică, potrivită pentru un mesaj text.', rau: 'Pentru o informație scurtă și grabnică alegem mesajul text. Emailul și scrisoarea sunt pentru mesaje mai lungi.' }, s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'Iată emailul Ilincăi către biblioteca din oraș. Are un subiect clar, o adresare politicoasă, rugămintea ei, mulțumirea și numele. Ilinca l-a scris împreună cu mama.', s: { obiecte: EMAIL } },
  { c: 'B', q: { text: 'Vrei să-i trimiți doamnei învățătoare proiectul, cu fotografii. Ce alegi?', rostit: null, var: ['un email cu atașament', 'un mesaj de un cuvânt', 'un emoticon'], corect: 'un email cu atașament', bine: 'Corect! Emailul are subiect, iar fotografiile le prindem ca atașament.', rau: 'Când trimitem fișiere unui adult, alegem emailul. Fotografiile le prindem ca atașament.' } },
  { c: 'C', poza: 'bucuros', t: 'Deci mesajul text e pentru lucruri scurte și rapide, iar emailul pentru mesaje mai lungi sau oficiale.' },

  // În siguranță
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, siguranța. Scriem mesaje și emailuri doar persoanelor pe care le cunoaștem în viața reală. Iar părinții știu întotdeauna cui scriem.', s: { obiecte: SIGUR } },
  { c: 'B', poza: 'arata', t: 'Uite ce a primit Matei de la un număr necunoscut. Cineva spune că e prieten cu tatăl lui și îi cere adresa și școala. Nu dăm nimănui date personale: adresa, școala, numărul de telefon, parola sau fotografii.', s: { obiecte: NECUNOSCUT } },
  { c: 'B', q: { text: 'Ce face Matei cu mesajul de la numărul necunoscut?', rostit: null, var: ['îl arată unui adult', 'îi spune unde locuiește', 'îi trimite o poză'], corect: 'îl arată unui adult', bine: 'Bravo! Nu răspunde și îi arată mesajul unui părinte. Dacă e cu adevărat un prieten al tatălui, tata știe sigur.', rau: 'Nu dăm date personale cuiva necunoscut. Matei nu răspunde și îi arată mesajul unui adult din familie.' } },
  { c: 'B', poza: 'arata', t: 'Alt mesaj-capcană: Felicitări, ai câștigat o tabletă, apasă aici! Nu deschidem linkuri necunoscute, oricât de grozav pare premiul. Un astfel de link poate strica telefonul sau poate fura date.', s: { obiecte: LINK } },
  { c: 'B', q: { text: 'Primești un link cu un premiu de la cineva necunoscut. Ce faci?', rostit: null, var: ['nu apăs și întreb un adult', 'apăs repede', 'îl trimit colegilor'], corect: 'nu apăs și întreb un adult', bine: 'Corect! Premiile adevărate nu vin prin linkuri de la necunoscuți.', rau: 'Nu apăsăm pe linkuri necunoscute și nu le trimitem mai departe. Întrebăm întâi un adult.' } },
  { c: 'B', poza: 'arata', t: 'Și ține minte: dacă un mesaj te sperie, te supără sau îți cere să păstrezi un secret față de părinți, spune imediat unui adult de încredere. Să ceri ajutor e întotdeauna bine.' },
  { c: 'C', poza: 'bucuros', t: 'Scriu doar celor pe care îi cunosc, nu dau date personale și nu apăs pe linkuri necunoscute!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum scriem mesaje și emailuri.', s: { obiecte: [], card: { titlu: '⭐ Mesajul text și emailul', randuri: ['Mesajul text: scurt, clar, spune ce, când și unde.', 'Emailul: pentru mesaje lungi, oficiale sau cu fișiere.', 'Adulților le scriem cu forma de politețe.', 'Scriem doar celor cunoscuți, cu știrea părinților.', 'Nu dăm date personale și nu deschidem linkuri necunoscute.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Mesajul text e scurt și rapid; emailul e mai lung și are subiect.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const s = 'Scriem doar celor cunoscuți, cu știrea părinților, și nu dăm date personale.';
  return [
    e('Cum trebuie să fie un mesaj text?', null, 'scurt și clar', ['lung și încurcat', 'fără nicio informație']),
    e('Ce are emailul și mesajul text nu are?', null, 'subiect', ['destinatar', 'cuvinte']),
    e('Cui îi poți trimite un emoticon?', null, 'unui prieten', ['doamnei directoare', 'bibliotecii'], 'Emoticoanele sunt pentru prieteni și familie, nu pentru mesajele oficiale.'),
    e('Care dintre acestea este o dată personală?', null, 'adresa de acasă', ['titlul unei cărți', 'vremea de azi'], s),
    e('Cine trebuie să știe cui le scrii mesaje?', null, 'părinții', ['nimeni', 'doar necunoscuții'], s),
    e('Ce faci dacă un mesaj te sperie sau te supără?', null, 'spun unui adult', ['îl țin secret', 'răspund urât'], 'Un adult de încredere te ajută întotdeauna.'),
  ];
}
