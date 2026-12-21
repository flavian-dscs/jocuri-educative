// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre mesajul text și email –
// ce știm deja (biletul și scrisoarea: adresare, conținut, încheiere, semnătură); mesajul text (scurt, pe telefon sau
// tabletă, conversația, lista de contacte; spune ce, când, unde; salut, diacritice, punctuație, fără prescurtări,
// fără majuscule „strigate”); formal și informal (forma de politețe, emoticoanele doar cu prietenii și familia);
// adresa de email (numele, semnul @, numele serviciului; fără spații și fără diacritice; o literă greșită o trimite
// altundeva); părțile emailului (Către, Cc, Subiect, atașamentul; adresare, mesaj, încheiere, semnătură); butoanele
// (Trimite, Răspunde, Răspunde tuturor, Redirecționează; Mesaje primite, Trimise); alegem între mesaj text și email;
// în siguranță (doar celor cunoscuți, cu știrea părinților; date personale; necunoscuții de pe internet și secretele;
// linkurile; mesajul scris la supărare; grupurile); aplicăm pe o veste.
// Programa: „mesaj text și email; CS 4.2: comunicarea prin email”. Variantele De bază și Completă:
// cl4-mesajul-text-emailul(-complet). Numele, adresele și mesajele de pe tablă sunt inventate (domeniul „exemplu.ro”).
// Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-mesajul-text-emailul-integral', baza: 'cl4-mesajul-text-emailul', titlu: 'Mesajul text și emailul', icon: '📱', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-mesajul-text-emailul'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Mesajul text', 'Formal și informal', 'Adresa de email', 'Părțile emailului', 'Butoanele emailului', 'În siguranță', 'Aplicăm', 'Fișa lecției'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true });
const antet = (w, bg = '#e0f2fe') => ({ k: 'hdr', w, box: true, bg, m: 22, x: 312, y: 36 });
const trimis = (k, w, y, extra = {}) => ({ k, w, box: true, bg: '#bbf7d0', m: 17, x: 380, y, ...extra });
const primit = (k, w, y, extra = {}) => ({ k, w, box: true, bg: '#e5e7eb', m: 17, x: 240, y, ...extra });
const camp = (k, eticheta, w, y) => [
  { k: `${k}e`, w: eticheta, box: true, bg: '#e0f2fe', m: 15, x: 75, y },
  { k, w, box: true, m: 15, x: 360, y },
];
const rd = (k, w, y, x = 312) => ({ k, w, box: true, m: 15, x, y, bg: '#f8fafc' });
const emoji = (e, y = 80, m = 80, x = 312) => ({ k: 'em', e, x, y, m });

const DOUA = [
  { k: 'tel', e: '📱', x: 190, y: 150, m: 110 }, { k: 'pc', e: '📧', x: 434, y: 150, m: 110 },
  { k: 'tw', w: 'mesajul text', box: true, bg: '#bbf7d0', m: 22, x: 190, y: 290 },
  { k: 'pw', w: 'emailul', box: true, bg: '#e0f2fe', m: 22, x: 434, y: 290 },
];
const SCRISOARE = [
  { k: 'sc', e: '✉️', x: 312, y: 60, m: 70 },
  ...coloanaCuv([
    ['p1', '1. adresarea: Dragă bunico,'],
    ['p2', '2. conținutul: ce vrem să spunem'],
    ['p3', '3. încheierea: Te îmbrățișez!'],
    ['p4', '4. semnătura: Ioana'],
  ], 140, { m: 20, bg: '#fef3c7' }, 58),
];
const POSTA = [
  { k: 'a1', e: '✉️🐌', x: 160, y: 110, m: 70 }, { k: 'a2', e: '📱⚡', x: 464, y: 110, m: 70 },
  { k: 'aw1', w: 'scrisoarea: plic, timbru, zile', box: true, bg: '#fef3c7', m: 18, x: 160, y: 240 },
  { k: 'aw2', w: 'pe ecran: ajunge în câteva clipe', box: true, bg: '#bbf7d0', m: 18, x: 464, y: 240 },
];
const DARIA = [
  antet('📱 Daria'),
  trimis('d1', 'Salut, Daria! Mergem mâine la bibliotecă?', 110),
  trimis('d2', 'Ne întâlnim la ora 16, la intrarea în parc.', 165),
  primit('d3', 'Da! Îți aduc și cartea ta. 🙂', 225),
];
const DARIA_CE = [
  ...lumina(DARIA, ['d1', 'd2']),
  { k: 'e1', w: 'ce?', box: true, bg: '#fde68a', m: 18, x: 60, y: 110 },
  { k: 'e2', w: 'când? unde?', box: true, bg: '#fde68a', m: 18, x: 75, y: 165 },
];
const PRESC = [
  { k: 'pr1', w: 'sal! vb mai tz, acm n am tmp', box: true, bg: '#fecaca', m: 22, x: 312, y: 80, tai: true },
  { k: 'pr2', w: 'Salut! Vorbim mai târziu, acum nu am timp.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 160 },
  { k: 'pr3', w: 'VINO ACUM LA MINE!!!', box: true, bg: '#fecaca', m: 22, x: 312, y: 250, tai: true },
  { k: 'pr4', w: 'Poți să vii la mine acum?', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 320 },
];
const REGISTRU = [
  { k: 'rh1', w: 'informal', l: 'familie, prieteni', box: true, bg: '#bbf7d0', m: 24, x: 165, y: 55 },
  { k: 'rh2', w: 'formal', l: 'adulți, instituții', box: true, bg: '#bfdbfe', m: 24, x: 460, y: 55 },
  ...coloanaCuv([['ri1', 'Salut, Daria!'], ['ri2', 'Mersi mult! 🙂'], ['ri3', 'Te pup!']], 170, { m: 19, bg: '#f0fdf4' }, 70, 165),
  ...coloanaCuv([['rf1', 'Bună ziua, doamnă profesoară!'], ['rf2', 'Vă rog să-mi spuneți…'], ['rf3', 'Vă mulțumesc!']], 170, { m: 19, bg: '#eff6ff' }, 70, 460),
];
const FORMAL = [
  antet('📱 Doamna antrenoare'),
  trimis('f1', 'Bună ziua, doamnă antrenoare!', 110),
  trimis('f2', 'Astăzi nu pot veni la antrenament, am febră.', 165),
  trimis('f3', 'Vă mulțumesc! Matei', 220),
  { k: 'fx', w: 'Hei! 😜 azi nu vin', box: true, bg: '#fecaca', m: 20, x: 312, y: 320, tai: true },
];
const ADRESA = [
  { k: 'ad', w: 'ilinca.pop@exemplu.ro', box: true, bg: '#e0f2fe', m: 34, x: 312, y: 110 },
  { k: 'a1', w: 'numele', l: 'al cui e contul', box: true, bg: '#bbf7d0', m: 20, x: 130, y: 230 },
  { k: 'a2', w: '@', l: 'at sau a rond', box: true, bg: '#fde68a', m: 24, x: 312, y: 230 },
  { k: 'a3', w: 'exemplu.ro', l: 'serviciul de email', box: true, bg: '#bfdbfe', m: 20, x: 494, y: 230 },
];
const ADRESE = [
  { k: 'x1', w: 'ilinca.pop@exemplu.ro', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 80 },
  { k: 'x2', w: 'ilinca pop@exemplu.ro', l: 'are spațiu', box: true, bg: '#fecaca', m: 22, x: 312, y: 160, tai: true },
  { k: 'x3', w: 'ilincă.pop@exemplu.ro', l: 'are diacritice', box: true, bg: '#fecaca', m: 22, x: 312, y: 240, tai: true },
  { k: 'x4', w: 'ilinca.popexemplu.ro', l: 'lipsește @', box: true, bg: '#fecaca', m: 22, x: 312, y: 320, tai: true },
];
const TUDOR = [
  ...camp('cat', 'Către:', 'cercul.robotica@exemplu.ro', 30),
  ...camp('cc', 'Cc:', 'tata.lui.tudor@exemplu.ro', 70),
  ...camp('sub', 'Subiect:', 'Înscriere la cercul de robotică', 110),
  rd('m1', 'Bună ziua, domnule profesor,', 160, 170),
  rd('m2', 'Vă rog să-mi spuneți în ce zile se ține cercul de robotică.', 200),
  rd('m3', 'Aș vrea să mă înscriu împreună cu un coleg.', 240),
  rd('m4', 'Vă mulțumesc!', 285, 470),
  rd('m5', 'Tudor, clasa a IV-a B', 322, 470),
  { k: 'trim', w: 'Trimite ➤', box: true, bg: '#86efac', m: 18, x: 520, y: 375 },
];
const PARTI = [
  { k: 'pa1', w: 'adresarea', l: 'Bună ziua, domnule profesor,', box: true, bg: '#fef3c7', m: 20, x: 312, y: 50 },
  { k: 'pa2', w: 'mesajul', l: 'ce vrem, clar și politicos', box: true, bg: '#fef3c7', m: 20, x: 312, y: 135 },
  { k: 'pa3', w: 'încheierea', l: 'Vă mulțumesc!', box: true, bg: '#fef3c7', m: 20, x: 312, y: 220 },
  { k: 'pa4', w: 'semnătura', l: 'numele și clasa', box: true, bg: '#fef3c7', m: 20, x: 312, y: 305 },
];
const ATASAT = [
  ...camp('cat', 'Către:', 'doamna.invatatoare@exemplu.ro', 40),
  ...camp('sub', 'Subiect:', 'Desenul pentru expoziție', 85),
  { k: 'ag', w: '📎 desenul-meu.jpg', l: 'atașament', box: true, bg: '#fde68a', m: 22, x: 312, y: 190, lumina: true },
  { k: 'ic', e: '🖼️', x: 312, y: 300, m: 70 },
];
const CUTII = [
  { k: 'c1', w: '📥 Mesaje primite', l: 'ce ne-au scris alții', box: true, bg: '#e0f2fe', m: 22, x: 165, y: 110 },
  { k: 'c2', w: '📤 Trimise', l: 'ce am scris noi', box: true, bg: '#bbf7d0', m: 22, x: 460, y: 110 },
  { k: 'c3', w: '📝 Ciorne', l: 'începute, netrimise încă', box: true, bg: '#fef3c7', m: 22, x: 312, y: 250 },
];
const BUTOANE = [
  { k: 'bt', w: '📥 Un email primit de la doamna învățătoare', box: true, bg: '#fef3c7', m: 19, x: 312, y: 50 },
  { k: 'b1', w: '↩️ Răspunde', l: 'doar celui care a scris', box: true, bg: '#bbf7d0', m: 20, x: 110, y: 170 },
  { k: 'b2', w: '↩️ Răspunde tuturor', l: 'tuturor din Către și Cc', box: true, bg: '#fde68a', m: 20, x: 312, y: 260 },
  { k: 'b3', w: '➡️ Redirecționează', l: 'altcuiva, mai departe', box: true, bg: '#bfdbfe', m: 20, x: 514, y: 170 },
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
const SIGUR = [
  { k: 'lac', e: '🔒', x: 312, y: 70, m: 80 },
  ...coloanaCuv([
    ['sg1', 'Scriem doar celor pe care îi cunoaștem.'],
    ['sg2', 'Părinții știu cui scriem.'],
    ['sg3', '🔒 adresa, școala, telefonul, parola, pozele'],
  ], 170, { m: 19, bg: '#bbf7d0' }, 64),
];
const STRAIN = [
  antet('📱 Cineva cunoscut doar pe internet', '#fecaca'),
  primit('s1', 'Salut! Am și eu zece ani. Ce drăguț desenezi!', 105),
  primit('s2', 'Îmi trimiți o poză cu tine și adresa ta?', 160, { lumina: true }),
  primit('s3', 'Să nu le spui părinților! E secretul nostru.', 215, { lumina: true }),
  { k: 'stop', e: '🚩', x: 312, y: 320, m: 80 },
];
const LINK = [
  antet('📱 Număr necunoscut', '#fecaca'),
  primit('l1', 'Felicitări! Ai câștigat o tabletă! 🎁', 110),
  primit('l2', 'Apasă aici: www.premiu-gratis.exemplu', 165, { lumina: true }),
  { k: 'stop', e: '⛔', x: 312, y: 280, m: 90 },
];
const SUPARARE = [
  { k: 'su1', w: 'Ești cel mai rău coechipier!!!', box: true, bg: '#fecaca', m: 22, x: 312, y: 110, tai: true },
  { k: 'su2', w: 'M-a supărat meciul de azi. Vorbim mâine?', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 220 },
  { k: 'su3', w: '⏳ aștept, mă liniștesc, recitesc', box: true, bg: '#fef3c7', m: 18, x: 312, y: 320 },
];
const GRUP = [
  antet('👥 Grupul echipei de baschet'),
  primit('g1', 'Uite ce poză caraghioasă cu Radu am făcut! 😂', 110, { tai: true, bg: '#fecaca' }),
  ...coloanaCuv([
    ['gr1', 'Nu jignim și nu râdem de nimeni.'],
    ['gr2', 'Nu trimitem fotografii cu alții fără acordul lor.'],
    ['gr3', 'Dacă cineva e jignit, spunem unui adult.'],
  ], 200, { m: 18, bg: '#bbf7d0' }, 60),
];
const SARA_M = [
  antet('📱 Maia'),
  trimis('sm1', 'Salut, Maia! De săptămâna viitoare, șahul e marți,', 110),
  trimis('sm2', 'la ora 15, în biblioteca școlii. Vii și tu? 🙂', 160),
];
const SARA_E = [
  ...camp('cat', 'Către:', 'profesoara.sah@exemplu.ro', 30),
  ...camp('cc', 'Cc:', 'mama.sarei@exemplu.ro', 70),
  ...camp('sub', 'Subiect:', 'Înscriere la concursul de șah', 110),
  rd('m1', 'Bună ziua, doamnă profesoară,', 160, 170),
  rd('m2', 'Vă rog să mă înscrieți la concursul de șah al școlii.', 200),
  rd('m3', 'Am aflat că se joacă marți, după ore.', 240),
  rd('m4', 'Vă mulțumesc!', 285, 470),
  rd('m5', 'Sara, clasa a IV-a A', 322, 470),
  { k: 'trim', w: 'Trimite ➤', box: true, bg: '#86efac', m: 18, x: 520, y: 375 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre mesajele scrise pe ecran: mesajul text și emailul. Vedem cum le scriem corect, când îl alegem pe fiecare și cum rămânem în siguranță.', s: { obiecte: DOUA } },
  { c: 'C', poza: 'gandeste', t: 'Eu îi scriu bunicii pe telefonul mamei aproape în fiecare seară. Asta se învață la școală?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Da, și pornim de la ce știi deja. Biletul și scrisoarea au patru părți: adresarea, conținutul, încheierea și semnătura. Le vom regăsi și în email.', s: { obiecte: SCRISOARE } },
  { c: 'B', poza: 'arata', t: 'Scrisoarea pe hârtie are nevoie de plic și de timbru și ajunge în câteva zile. Mesajul text și emailul se scriu pe ecran, pleacă prin internet sau prin rețeaua de telefonie și ajung în câteva clipe.', s: { obiecte: POSTA } },
  { c: 'B', q: { text: 'Ce parte a scrisorii este „Dragă bunico,”?', rostit: 'Ce parte a scrisorii este: Dragă bunico?', var: ['adresarea', 'încheierea', 'semnătura'], corect: 'adresarea', bine: 'Corect! Cu adresarea ne îndreptăm spre cel căruia îi scriem.', rau: 'Dragă bunico este adresarea: așa începem, numind persoana căreia îi scriem.' }, s: { obiecte: lumina(SCRISOARE, 'p1') } },
  { c: 'B', q: { text: 'Ce avantaj are mesajul scris pe ecran față de scrisoarea pe hârtie?', var: ['ajunge în câteva clipe', 'are nevoie de timbru', 'se pune în plic'], corect: 'ajunge în câteva clipe', bine: 'Bravo! Mesajul pe ecran nu are nevoie de plic și de timbru și ajunge aproape imediat.', rau: 'Plicul și timbrul sunt ale scrisorii pe hârtie. Mesajul pe ecran ajunge în câteva clipe.' }, s: { obiecte: POSTA } },

  // Mesajul text
  { cap: 2, c: 'B', poza: 'arata', t: 'Mesajul text este un mesaj scurt, scris pe telefon sau pe tabletă și trimis unei persoane din lista de contacte. Mesajele schimbate între persoane, unul după altul, formează o conversație.', s: { obiecte: DARIA } },
  { c: 'B', poza: 'arata', t: 'Un mesaj text bun răspunde, pe scurt, la trei întrebări: ce, când și unde. Daria află ce facem: mergem la bibliotecă. Află când: mâine, la ora patru. Și unde: la intrarea în parc.', s: { obiecte: DARIA_CE } },
  { c: 'B', q: { text: 'Mesajul este: „Ne vedem mâine!” Ce informație lipsește?', rostit: 'Mesajul este: Ne vedem mâine! Ce informație lipsește?', var: ['unde și la ce oră', 'ziua întâlnirii', 'nu lipsește nimic'], corect: 'unde și la ce oră', bine: 'Bravo! Ziua o știm, mâine. Fără loc și oră, prietenul trebuie să mai întrebe o dată.', rau: 'Mâine este ziua. Lipsesc locul și ora: unde și la ce oră ne vedem.' } },
  { c: 'B', poza: 'arata', t: 'Chiar dacă e scurt, mesajul se scrie corect: cu salut, cu diacritice și cu semne de punctuație. Nu folosim prescurtări greu de înțeles. Și nu scriem totul cu majuscule: în scris, majusculele par strigăte.', s: { obiecte: PRESC } },
  { c: 'C', poza: 'gandeste', t: 'De ce contează diacriticele, dacă prietenul meu înțelege oricum?' },
  { c: 'B', poza: 'arata', t: 'Pentru că fără ele cuvintele se pot încurca. Scrise fără diacritice, peste și pește arată la fel. La fel și fata și fața. Un mesaj îngrijit arată respect pentru cel care îl citește.', s: { obiecte: [], creta: ['peste ≠ pește', 'fata ≠ fața', 'sa ≠ să'], cretaY: 100 } },
  { c: 'B', q: { text: 'Care mesaj este scris corect?', var: ['Salut! Vorbim mai târziu.', 'sal! vb mai tz', 'VORBIM MAI TÂRZIU!!!'], corect: 'Salut! Vorbim mai târziu.', bine: 'Corect! Are salut, diacritice, punctuație și cuvinte întregi.', rau: 'Prescurtările sunt greu de înțeles, iar majusculele par strigăte. Corect este: Salut! Vorbim mai târziu.' }, s: { creta: [], obiecte: PRESC } },

  // Formal și informal
  { cap: 3, c: 'B', poza: 'arata', t: 'Mesajele au două feluri de a vorbi. Mesajul informal îl scriem familiei și prietenilor: simplu și cald. Mesajul formal îl scriem adulților cu care nu suntem apropiați și instituțiilor, cu forma de politețe.', s: { obiecte: REGISTRU } },
  { c: 'B', poza: 'arata', t: 'Forma de politețe înseamnă să spunem dumneavoastră, vă rog și vă mulțumesc, nu tu și mersi. Emoticonul, adică fețișoara care arată ce simțim, îl folosim doar cu prietenii și familia.', s: { obiecte: FORMAL } },
  { c: 'B', q: { text: 'Care este un mesaj formal?', var: ['Bună ziua! Vă mulțumesc!', 'Salut! Mersi mult!', 'Hei, te pup!'], corect: 'Bună ziua! Vă mulțumesc!', bine: 'Corect! Bună ziua și Vă mulțumesc sunt formule de politețe.', rau: 'Salut, Mersi și Te pup sunt informale, pentru prieteni. Mesajul formal folosește forma de politețe.' }, s: { obiecte: REGISTRU } },
  { c: 'B', q: { text: 'Cui îi scrii un mesaj informal, cu un emoticon?', var: ['celui mai bun prieten', 'doamnei directoare', 'bibliotecii orașului'], corect: 'celui mai bun prieten', bine: 'Bravo! Prietenilor și familiei le scriem simplu, chiar cu un emoticon.', rau: 'Directoarei și bibliotecii le scriem formal, fără emoticoane. Prietenului îi putem scrie informal.' }, s: { obiecte: FORMAL } },

  // Adresa de email
  { cap: 4, c: 'B', poza: 'arata', t: 'Trecem la email. Emailul este un mesaj trimis prin internet, de la o adresă de email la alta. Adresa are trei părți: numele contului, semnul care se citește at sau a rond, și numele serviciului de email.', s: { obiecte: ADRESA } },
  { c: 'B', poza: 'arata', t: 'Adresa se scrie fără spații și fără diacritice, iar semnul at nu are voie să lipsească. O singură literă greșită și emailul ajunge la altcineva sau nu ajunge deloc.', s: { obiecte: ADRESE } },
  { c: 'B', q: { text: 'Care adresă de email este scrisă corect?', var: ['dan.ion@exemplu.ro', 'dan ion@exemplu.ro', 'dan.ionexemplu.ro'], corect: 'dan.ion@exemplu.ro', bine: 'Corect! Nu are spații și are semnul at între nume și serviciu.', rau: 'Adresa nu are spații și are mereu semnul at. Corect este dan.ion@exemplu.ro.' } },
  { c: 'B', q: { text: 'Ce se întâmplă dacă greșești o literă în adresă?', var: ['emailul ajunge altundeva sau deloc', 'emailul se corectează singur', 'nu se întâmplă nimic'], corect: 'emailul ajunge altundeva sau deloc', bine: 'Bravo! De aceea verificăm adresa înainte să trimitem.', rau: 'Calculatorul nu ghicește adresa. Cu o literă greșită, emailul ajunge la altcineva sau nu ajunge deloc.' } },

  // Părțile emailului
  { cap: 5, c: 'B', poza: 'arata', t: 'Iată un email întreg. Tudor îi scrie unui profesor pe care nu îl cunoaște încă. În câmpul Către scrie adresa profesorului. În câmpul pentru copie pune adresa tatălui său, ca tata să știe ce a scris.', s: { obiecte: lumina(TUDOR, ['cat', 'cce', 'cc']) } },
  { c: 'B', poza: 'arata', t: 'Subiectul spune, în câteva cuvinte, despre ce e vorba: Înscriere la cercul de robotică. Profesorul înțelege din prima privire, chiar înainte să deschidă emailul.', s: { obiecte: lumina(TUDOR, ['sube', 'sub']) } },
  { c: 'B', poza: 'arata', t: 'Mesajul are aceleași părți ca scrisoarea: adresarea, mesajul propriu-zis, încheierea și semnătura. Tudor semnează cu numele și cu clasa, ca profesorul să știe cine îi scrie.', s: { obiecte: PARTI } },
  { c: 'B', q: { text: 'Care este cel mai bun subiect pentru emailul în care ceri o carte la bibliotecă?', var: ['Împrumut carte despre vulcani', 'Salut!', 'Email'], corect: 'Împrumut carte despre vulcani', bine: 'Corect! Subiectul spune pe scurt despre ce e vorba.', rau: 'Salut și Email nu spun nimic despre conținut. Un subiect bun arată tema: Împrumut carte despre vulcani.' } },
  { c: 'B', poza: 'arata', t: 'Uneori trimitem și un fișier: o fotografie, un desen, un proiect. Îl prindem de email ca atașament, cu butonul care are o agrafă. Emailul îl alegem tocmai atunci când avem fișiere de trimis.', s: { obiecte: ATASAT } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă uit să scriu subiectul?' },
  { c: 'B', poza: 'arata', t: 'Emailul pleacă, dar cel care îl primește nu știe despre ce e vorba și îl poate trece cu vederea. De aceea recitim totul înainte de Trimite: adresa, subiectul, atașamentul și greșelile.', s: { obiecte: lumina(TUDOR, ['cat', 'sub', 'trim']) } },
  { c: 'B', q: { text: 'Ce parte a emailului este „Tudor, clasa a IV-a B”?', rostit: 'Ce parte a emailului este: Tudor, clasa a patra B?', var: ['semnătura', 'subiectul', 'adresarea'], corect: 'semnătura', bine: 'Bravo! Semnătura arată cine a scris.', rau: 'Numele de la final, cu clasa, este semnătura. Ea arată cine a scris emailul.' }, s: { obiecte: lumina(TUDOR, 'm5') } },

  // Butoanele emailului
  { cap: 6, c: 'B', poza: 'arata', t: 'Emailurile stau în dosare. În Mesaje primite găsim ce ne-au scris alții. În Trimise găsim ce am scris noi. Ciornele sunt emailuri începute, dar netrimise încă.', s: { obiecte: CUTII } },
  { c: 'B', poza: 'arata', t: 'Când primim un email, avem trei butoane. Răspunde trimite răspunsul doar celui care ne-a scris. Răspunde tuturor îl trimite tuturor celor din Către și din copie. Redirecționează trimite emailul primit mai departe, altcuiva.', s: { obiecte: BUTOANE } },
  { c: 'B', q: { text: 'Doamna învățătoare a scris întregii clase. Vrei să-i răspunzi doar ei. Ce apeși?', var: ['Răspunde', 'Răspunde tuturor', 'Redirecționează'], corect: 'Răspunde', bine: 'Corect! Răspunde trimite mesajul doar doamnei învățătoare.', rau: 'Răspunde tuturor ar trimite mesajul la toată clasa. Ca să-i scrii doar ei, apeși Răspunde.' }, s: { obiecte: lumina(BUTOANE, 'b1') } },
  { c: 'B', q: { text: 'Vrei să-i trimiți mamei emailul primit de la antrenor. Ce apeși?', var: ['Redirecționează', 'Răspunde', 'Șterge'], corect: 'Redirecționează', bine: 'Bravo! Redirecționează trimite emailul primit mai departe, altei persoane.', rau: 'Răspunde îi scrie antrenorului. Ca să trimiți emailul mai departe, mamei, apeși Redirecționează.' }, s: { obiecte: lumina(BUTOANE, 'b3') } },
  { c: 'B', poza: 'arata', t: 'Acum le punem alături. Mesajul text e scurt, nu are subiect și îl trimitem la un număr de telefon. Emailul poate fi mai lung, are subiect, poate avea atașamente și îl trimitem la o adresă de email.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Vrei să-i spui fratelui tău că întârzii zece minute. Ce alegi?', var: ['un mesaj text', 'un email cu atașament', 'o scrisoare'], corect: 'un mesaj text', bine: 'Bravo! E o informație scurtă și grabnică, potrivită pentru un mesaj text.', rau: 'Pentru o informație scurtă și grabnică alegem mesajul text.' }, s: { obiecte: TABEL } },

  // În siguranță
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum, cea mai importantă parte: siguranța. Scriem doar persoanelor pe care le cunoaștem, iar părinții știu cui scriem. Nu dăm nimănui adresa, școala, numărul de telefon, parola sau fotografii.', s: { obiecte: SIGUR } },
  { c: 'B', poza: 'arata', t: 'Unele persoane cunoscute doar pe internet scriu frumos și spun că sunt copii, dar nu știm cine sunt cu adevărat. Dacă cineva îți cere să păstrezi un secret față de părinți, e un semnal de pericol: spui imediat unui adult.', s: { obiecte: STRAIN } },
  { c: 'B', q: { text: 'Cineva cunoscut doar pe internet îți cere adresa. Ce faci?', var: ['nu i-o dau și spun unui adult', 'i-o dau, pare prietenos', 'i-o trimit pe ascuns'], corect: 'nu i-o dau și spun unui adult', bine: 'Corect! Datele personale nu se dau nimănui pe internet, iar un adult te ajută.', rau: 'Nu știm cine este cu adevărat. Nu dăm adresa și spunem unui adult de încredere.' }, s: { obiecte: STRAIN } },
  { c: 'B', poza: 'arata', t: 'Nu deschidem linkuri necunoscute, oricât de frumos ar suna: un premiu, o tabletă gratis. Uneori mesajul pare să vină chiar de la un prieten, dar contul lui poate fi folosit de altcineva. Întâi întrebăm un adult.', s: { obiecte: LINK } },
  { c: 'B', poza: 'arata', t: 'Ce am trimis nu mai putem lua înapoi. Când suntem supărați, așteptăm, ne liniștim și recitim. Nu scriem nimic ce n-am spune față în față.', s: { obiecte: SUPARARE } },
  { c: 'B', poza: 'arata', t: 'În grupuri, mesajul ajunge la toți. Nu jignim pe nimeni și nu trimitem fotografii cu alți copii fără acordul lor. Dacă cineva e jignit, nu tăcem, ci spunem unui adult.', s: { obiecte: GRUP } },
  { c: 'B', q: { text: 'Primești: „Ai câștigat o tabletă! Apasă aici.” Ce faci?', rostit: 'Primești: Ai câștigat o tabletă! Apasă aici. Ce faci?', var: ['nu apăs și întreb un adult', 'apăs repede', 'îl trimit colegilor'], corect: 'nu apăs și întreb un adult', bine: 'Bravo! Premiile primite de la necunoscuți sunt aproape mereu capcane.', rau: 'Un link necunoscut poate fi o capcană. Nu apăsăm și întrebăm un adult.' }, s: { obiecte: LINK } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm totul. Cercul de șah al școlii se mută marțea. Sara vrea să-i spună prietenei ei, Maia. Pentru o veste scurtă către o prietenă, alege un mesaj text informal: ce, când și unde.', s: { obiecte: SARA_M } },
  { c: 'B', poza: 'arata', t: 'Sara vrea să participe și la concursul de șah, așa că îi scrie doamnei profesoare un email formal. O pune pe mama în copie, scrie un subiect clar, folosește forma de politețe și semnează cu numele și clasa.', s: { obiecte: SARA_E } },
  { c: 'B', q: { text: 'De ce a ales Sara emailul pentru doamna profesoară?', var: ['e un mesaj oficial către un adult', 'e mai scurt decât mesajul text', 'nu are nevoie de adresă'], corect: 'e un mesaj oficial către un adult', bine: 'Corect! Emailul e potrivit pentru cereri oficiale, cu subiect și formă de politețe.', rau: 'Emailul are nevoie de adresă și poate fi mai lung. Îl alegem pentru mesajele oficiale.' }, s: { obiecte: SARA_E } },
  { c: 'B', q: { text: 'Ce verifică Sara înainte să apese Trimite?', var: ['adresa, subiectul și greșelile', 'doar culoarea literelor', 'nimic, se grăbește'], corect: 'adresa, subiectul și greșelile', bine: 'Bravo! O literă greșită în adresă trimite emailul altundeva.', rau: 'Înainte de Trimite recitim tot: adresa, subiectul și mesajul.' }, s: { obiecte: lumina(SARA_E, ['cat', 'sub', 'trim']) } },
  { c: 'C', poza: 'bucuros', t: 'Mesaj text pentru vești scurte, email pentru ce e oficial sau are fișiere. Și orice mesaj care mă îngrijorează îl arăt unui adult!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Mesajul text e scurt și spune clar ce, când și unde.', 'Scriem corect: salut, diacritice, punctuație, fără prescurtări.', 'Informal cu familia și prietenii, formal cu adulții și instituțiile.', 'Adresa de email: nume, semnul at, serviciu; fără spații.', 'Emailul: Către, Cc, Subiect, atașament; adresare, mesaj, încheiere, semnătură.', 'Răspunde, Răspunde tuturor, Redirecționează.', 'Scriem doar celor cunoscuți, fără date personale și fără linkuri necunoscute.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Conversația: șirul de mesaje dintre persoane.', 'Emoticonul: fețișoara care arată ce simțim.', 'Atașamentul: fișierul prins de un email.', 'Copia: emailul ajunge și la altă persoană.', 'Redirecționează: trimite emailul primit mai departe.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Mesajul text este un mesaj scurt, scris pe telefon sau tabletă. Spune clar ce, când și unde.',
    'Și mesajele scurte se scriu corect: cu salut, diacritice, semne de punctuație, fără prescurtări și fără majuscule „strigate”.',
    'Informal (simplu, cald, poate cu emoticon) scriem familiei și prietenilor; formal, cu forma de politețe, adulților și instituțiilor.',
    'Adresa de email are numele contului, semnul @ și numele serviciului: ilinca.pop@exemplu.ro. Nu are spații și nici diacritice.',
    'Emailul are: Către, Cc (copie), Subiect, eventual atașament; textul are adresare, mesaj, încheiere și semnătură.',
    'Răspunde – doar celui care a scris; Răspunde tuturor – tuturor din Către și Cc; Redirecționează – mai departe, altcuiva.',
    'Alegem mesajul text pentru vești scurte și grabnice, emailul pentru mesaje mai lungi, oficiale sau cu fișiere.',
    'Scriem doar celor cunoscuți, cu știrea părinților; nu dăm date personale, nu deschidem linkuri necunoscute și spunem unui adult ce ne îngrijorează.',
  ],
  cuvinte: [
    { cuvant: 'conversație', sens: 'șirul de mesaje schimbate între persoane' },
    { cuvant: 'emoticon', sens: 'fețișoară care arată ce simțim' },
    { cuvant: 'subiectul emailului', sens: 'câteva cuvinte care spun despre ce e vorba' },
    { cuvant: 'atașament', sens: 'fișierul (poză, desen, proiect) trimis împreună cu emailul' },
    { cuvant: 'Cc (copie)', sens: 'emailul ajunge și la altă persoană, ca să știe ce am scris' },
    { cuvant: 'a redirecționa', sens: 'a trimite mai departe un email primit' },
  ],
  intrebari: [
    { q: 'Ce informații trebuie să aibă un mesaj text prin care stabilești o întâlnire?', r: 'ce facem, când și unde' },
    { q: 'Care sunt cele trei părți ale unei adrese de email?', r: 'numele contului, semnul @ și numele serviciului de email' },
    { q: 'Ce faci dacă cineva cunoscut doar pe internet îți cere adresa și îți spune să nu le spui părinților?', r: 'nu îi dau nimic și spun imediat unui adult de încredere' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Mesajul text e scurt și rapid; emailul are subiect și poate fi oficial.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const s = 'Scriem doar celor pe care îi cunoaștem, cu știrea părinților, și le spunem orice ne îngrijorează.';
  return [
    // ușor
    e('Ce este un mesaj text?', null, 'un mesaj scurt pe telefon', ['o scrisoare pe hârtie', 'o carte poștală']),
    e('Cui îi scriem cu forma de politețe?', null, 'doamnei învățătoare', ['celui mai bun prieten', 'fratelui mai mic'], 'Adulților cu care nu suntem apropiați le scriem formal.'),
    e('Ce faci cu un link primit de la un necunoscut?', null, 'nu îl deschid', ['îl deschid repede', 'îl trimit colegilor'], s),
    e('Cu ce se încheie un email?', null, 'cu semnătura', ['cu adresa', 'cu subiectul'], 'Ca o scrisoare: adresare, mesaj, încheiere, semnătură.'),
    // mediu
    e('Care mesaj spune ce, când și unde?', null, 'Sâmbătă, la ora zece, ne vedem la bibliotecă.', ['Ne vedem cândva!', 'Vino și tu!'], 'Un mesaj clar spune ce facem, când și unde.'),
    e('Care adresă de email este corectă?', null, 'maria.dan@exemplu.ro', ['maria dan@exemplu.ro', 'maria.danexemplu.ro'], 'Adresa nu are spații și are semnul at.'),
    e('La ce folosește căsuța Cc a unui email?', 'La ce folosește căsuța pentru copie a unui email?', 'trimite o copie altcuiva', ['scrie subiectul', 'ascunde parola'], 'Cine e trecut în copie primește și el același email.'),
    e('Cum trimitem o fotografie prin email?', null, 'ca atașament', ['în subiect', 'în adresă'], 'Fișierele se prind de email ca atașament.'),
    e('Ce buton trimite emailul primit către altă persoană?', null, 'Redirecționează', ['Răspunde', 'Șterge'], 'Redirecționează trimite emailul primit mai departe.'),
    // de gândire
    e('De ce nu scriem un mesaj numai cu majuscule?', null, 'pare că strigăm', ['se trimite mai greu', 'nu se poate citi deloc'], 'În scris, majusculele par strigăte.'),
    e('Doamna învățătoare a scris întregii clase. Vrei să-i răspunzi doar ei. Ce apeși?', null, 'Răspunde', ['Răspunde tuturor', 'Redirecționează'], 'Răspunde tuturor trimite mesajul la toată clasa.'),
    e('Vrei să-i trimiți doamnei învățătoare proiectul, cu fotografii. Ce alegi?', null, 'un email cu atașament', ['un mesaj text scurt', 'un emoticon'], 'Pentru fișiere și mesaje oficiale alegem emailul.'),
    e('În grupul clasei, cineva trimite o poză cu un coleg, fără acordul lui, ca să râdă de el. Ce faci?', null, 'spun unui adult', ['râd și eu', 'o trimit mai departe'], s),
    e('Ești supărat pe un coleg. Ce faci înainte să-i scrii?', null, 'mă liniștesc și recitesc', ['îi scriu repede tot', 'îi scriu cu majuscule'], 'Ce am trimis nu mai putem lua înapoi.'),
  ];
}
