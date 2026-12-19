// Limba și literatura română, clasa a IV-a (varianta Completă): mesajul text și emailul, pe larg – termenii (mesajul
// text, conversația, lista de contacte, emoticonul, copia din email, notată Cc); mesajul text care spune ce, când și
// unde; mesajul informal (familie, prieteni) și mesajul formal (adulți, instituții: Bună ziua, Vă rog, Vă mulțumesc);
// emailul către un adult, cu un părinte pus în copie; butoanele Răspunde, Răspunde tuturor, Redirecționează; alegem
// între mesaj text și email; în scris nu se vede fața noastră, deci alegem cuvintele cu grijă; capcane: Răspunde
// tuturor din greșeală, mesajul trimis la supărare (nu se mai poate lua înapoi), grupurile (nu jignim, nu trimitem
// fotografii cu alții fără acordul lor), persoanele cunoscute doar pe internet și cererea de a păstra un secret față de
// părinți, linkurile necunoscute; aplicăm: un mesaj text și un email pentru aceeași veste. Varianta De bază:
// cl4-mesajul-text-emailul. Numele, adresele și mesajele de pe tablă sunt inventate (domeniul „exemplu.ro”). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-mesajul-text-emailul-complet', baza: 'cl4-mesajul-text-emailul', titlu: 'Mesajul text și emailul', icon: '📱', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-mesajul-text-emailul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true });
const antet = (w, bg = '#e0f2fe') => ({ k: 'hdr', w, box: true, bg, m: 22, x: 312, y: 36 });
const trimis = (k, w, y, extra = {}) => ({ k, w, box: true, bg: '#bbf7d0', m: 17, x: 380, y, ...extra });
const primit = (k, w, y, extra = {}) => ({ k, w, box: true, bg: '#e5e7eb', m: 17, x: 240, y, ...extra });
const camp = (k, eticheta, w, y) => [
  { k: `${k}e`, w: eticheta, box: true, bg: '#e0f2fe', m: 15, x: 75, y },
  { k, w, box: true, m: 15, x: 360, y },
];
const rd = (k, w, y, x = 312) => ({ k, w, box: true, m: 15, x, y, bg: '#f8fafc' });

const TERMENI = coloanaCuv([
  ['t1', 'mesajul text: un mesaj scurt, pe telefon sau tabletă'],
  ['t2', 'conversația: șirul de mesaje dintre persoane'],
  ['t3', 'lista de contacte: persoanele ale căror numere le avem'],
  ['t4', 'emoticonul: o fețișoară care arată ce simțim 🙂'],
  ['t5', 'Cc, copia: emailul ajunge și la altcineva'],
], 60, { m: 17, bg: '#e0f2fe' }, 70);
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
const REGISTRU = [
  { k: 'rh1', w: 'informal', l: 'familie, prieteni', box: true, bg: '#bbf7d0', m: 24, x: 165, y: 55 },
  { k: 'rh2', w: 'formal', l: 'adulți, instituții', box: true, bg: '#bfdbfe', m: 24, x: 460, y: 55 },
  ...coloanaCuv([['ri1', 'Salut, Daria!'], ['ri2', 'Mersi mult! 🙂'], ['ri3', 'Te pup!']], 170, { m: 19, bg: '#f0fdf4' }, 70, 165),
  ...coloanaCuv([['rf1', 'Bună ziua, doamnă profesoară!'], ['rf2', 'Vă rog să-mi spuneți…'], ['rf3', 'Vă mulțumesc!']], 170, { m: 19, bg: '#eff6ff' }, 70, 460),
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
const BUTOANE = [
  { k: 'bt', w: '📥 Un email primit de la doamna învățătoare', box: true, bg: '#fef3c7', m: 19, x: 312, y: 50 },
  { k: 'b1', w: '↩️ Răspunde', l: 'doar celui care a scris', box: true, bg: '#bbf7d0', m: 20, x: 110, y: 170 },
  { k: 'b2', w: '↩️ Răspunde tuturor', l: 'tuturor din Către și Cc', box: true, bg: '#fde68a', m: 20, x: 312, y: 260 },
  { k: 'b3', w: '➡️ Redirecționează', l: 'altcuiva, mai departe', box: true, bg: '#bfdbfe', m: 20, x: 514, y: 170 },
];
const SITUATII = [
  { k: 'si1', e: '🎭', x: 160, y: 110, m: 80 }, { k: 'si2', e: '🖼️', x: 464, y: 110, m: 80 },
  { k: 'sw1', w: 'Repetiția se termină mai târziu.', l: 'pentru mama', box: true, bg: '#bbf7d0', m: 17, x: 160, y: 240 },
  { k: 'sw2', w: 'Desenul pentru expoziție', l: 'pentru doamna învățătoare', box: true, bg: '#bfdbfe', m: 17, x: 464, y: 240 },
];
const SITUATII_ALES = [
  ...SITUATII,
  { k: 'ale1', w: '📱 mesaj text', box: true, bg: '#fde68a', m: 20, x: 160, y: 340 },
  { k: 'ale2', w: '📧 email cu atașament', box: true, bg: '#fde68a', m: 20, x: 464, y: 340 },
];
const FATA = [
  { k: 'fa1', e: '🙂', x: 160, y: 120, m: 90 }, { k: 'fa2', e: '📱', x: 464, y: 120, m: 90 },
  { k: 'fw1', w: 'față în față: vedem zâmbetul', box: true, bg: '#bbf7d0', m: 18, x: 160, y: 260 },
  { k: 'fw2', w: 'în scris: vedem doar cuvintele', box: true, bg: '#fde68a', m: 18, x: 464, y: 260 },
];
const TOATA_CLASA = [
  ...camp('de', 'De la:', 'doamna.invatatoare@exemplu.ro', 40),
  ...camp('cat', 'Către:', 'toți elevii clasei a IV-a B', 85),
  { k: 'b2', w: '↩️ Răspunde tuturor', box: true, bg: '#fecaca', m: 20, x: 200, y: 170, lumina: true },
  { k: 'tc', w: '👧👦👧👦👧 👦👧👦👧👦', m: 34, x: 312, y: 280 },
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
const STRAIN = [
  antet('📱 Cineva cunoscut doar pe internet', '#fecaca'),
  primit('s1', 'Salut! Am și eu zece ani. Ce drăguț desenezi!', 105),
  primit('s2', 'Îmi trimiți o poză cu tine și adresa ta?', 160, { lumina: true }),
  primit('s3', 'Să nu le spui părinților! E secretul nostru.', 215, { lumina: true }),
  { k: 'stop', e: '🚩', x: 312, y: 320, m: 80 },
];
const LINK = [
  antet('📱 Contul unui prieten?', '#fecaca'),
  primit('l1', 'Uite ce poză cu tine am găsit! 😮', 110),
  primit('l2', 'www.poze-secrete.exemplu', 165, { lumina: true }),
  { k: 'stop', e: '⛔', x: 312, y: 290, m: 90 },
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg despre mesajele pe care le scriem pe ecran: mesajul text și emailul. Vedem cum le scriem, când îl alegem pe fiecare și cum rămânem în siguranță.', s: { obiecte: [{ k: 'ic', e: '📱📧', x: 312, y: 180, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu îi scriu bunicii pe telefonul mamei aproape în fiecare seară. Și asta e un mesaj text?' },
  { c: 'B', poza: 'arata', t: 'Da! Iată termenii lecției. Mesajul text este un mesaj scurt, scris pe telefon sau pe tabletă. Conversația este șirul de mesaje dintre două sau mai multe persoane. Lista de contacte cuprinde persoanele ale căror numere le avem.', s: { obiecte: lumina(TERMENI, ['t1', 't2', 't3']) } },
  { c: 'B', poza: 'arata', t: 'Mai sunt doi termeni. Emoticonul este o fețișoară care arată ce simțim. Iar la email, căsuța pentru copie trimite același mesaj și altei persoane, ca să știe și ea ce am scris.', s: { obiecte: lumina(TERMENI, ['t4', 't5']) } },
  { c: 'B', q: { text: 'Ce este o conversație?', rostit: null, var: ['șirul de mesaje dintre persoane', 'un singur cuvânt', 'parola telefonului'], corect: 'șirul de mesaje dintre persoane', bine: 'Corect! Toate mesajele schimbate cu bunica, unul după altul, formează conversația voastră.', rau: 'Conversația este șirul de mesaje schimbate între persoane, unul după altul.' }, s: { obiecte: TERMENI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Un mesaj text bun răspunde, pe scurt, la trei întrebări: ce, când și unde. Uite conversația Anei cu prietena ei, Daria.', s: { obiecte: DARIA } },
  { c: 'B', poza: 'arata', t: 'Daria află ce facem: mergem la bibliotecă. Află când: mâine, la ora patru. Și află unde ne întâlnim: la intrarea în parc. Răspunde repede, pentru că nu are nimic de întrebat.', s: { obiecte: DARIA_CE } },
  { c: 'B', q: { text: 'Mesajul este: „Ne vedem mâine!” Ce informație lipsește?', rostit: 'Mesajul este: Ne vedem mâine! Ce informație lipsește?', var: ['unde și la ce oră', 'ziua întâlnirii', 'nu lipsește nimic'], corect: 'unde și la ce oră', bine: 'Bravo! Ziua o știm, mâine. Dar fără loc și oră, prietenul trebuie să mai întrebe o dată.', rau: 'Mâine este ziua. Lipsesc locul și ora: unde și la ce oră ne vedem.' } },
  { c: 'B', poza: 'arata', t: 'Mesajele au două feluri de a vorbi. Mesajul informal îl scriem familiei și prietenilor: simplu, cald, poate cu un emoticon. Mesajul formal îl scriem adulților cu care nu suntem apropiați și instituțiilor, cu forma de politețe.', s: { obiecte: REGISTRU } },
  { c: 'B', q: { text: 'Care este un mesaj formal?', rostit: null, var: ['Bună ziua! Vă mulțumesc!', 'Salut! Mersi mult!', 'Hei, te pup!'], corect: 'Bună ziua! Vă mulțumesc!', bine: 'Corect! Bună ziua și Vă mulțumesc sunt formule de politețe, potrivite pentru un mesaj formal.', rau: 'Salut, Mersi și Te pup sunt informale, pentru prieteni. Mesajul formal folosește forma de politețe: Bună ziua! Vă mulțumesc!' }, s: { obiecte: lumina(REGISTRU, ['rf1', 'rf3']) } },
  { c: 'B', poza: 'arata', t: 'Trecem la email. Câmpurile Către și Subiect le știi de anul trecut. Azi o folosim și pe cea pentru copie. Tudor îi scrie unui profesor pe care nu îl cunoaște încă și pune adresa tatălui său în copie.', s: { obiecte: lumina(TUDOR, ['cce', 'cc']) } },
  { c: 'B', poza: 'arata', t: 'Citește emailul lui Tudor. Subiectul spune clar despre ce e vorba. Adresarea și rugămintea folosesc forma de politețe. La final, Tudor mulțumește și semnează cu numele și clasa, ca profesorul să știe cine îi scrie.', s: { obiecte: lumina(TUDOR, ['sub', 'm1', 'm2', 'm4', 'm5']) } },
  { c: 'B', q: { text: 'De ce l-a pus Tudor pe tatăl lui în copie?', rostit: null, var: ['ca tata să știe ce a scris', 'ca emailul să ajungă mai repede', 'ca emailul să fie mai lung'], corect: 'ca tata să știe ce a scris', bine: 'Bravo! Când scriem unui adult pe care nu îl cunoaștem bine, e bine ca un părinte să vadă mesajul.', rau: 'Copia nu grăbește și nu lungește emailul. Tatăl primește același mesaj și știe ce a scris Tudor.' }, s: { obiecte: lumina(TUDOR, ['cce', 'cc']) } },
  { c: 'B', poza: 'arata', t: 'Când primim un email, avem trei butoane. Răspunde trimite răspunsul doar celui care ne-a scris. Răspunde tuturor îl trimite tuturor celor din Către și din copie. Redirecționează trimite emailul primit mai departe, altcuiva.', s: { obiecte: BUTOANE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum alegi tu. Prima situație: repetiția pentru serbare se termină mai târziu și vrei să-i spui mamei. A doua: vrei să-i trimiți doamnei învățătoare desenul pentru expoziția clasei. Ce alegi la prima?', s: { obiecte: SITUATII } },
  { c: 'C', poza: 'gandeste', t: 'La prima aleg un mesaj text, pentru că e ceva scurt și grabnic. Scriu: Mami, repetiția se termină la ora cinci. Mă iei de la poarta școlii?' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai spus ce, când și unde. Și pentru desen, ce alegi?', s: { obiecte: lumina(SITUATII_ALES, 'ale1') } },
  { c: 'C', poza: 'gandeste', t: 'Un email, pentru că trimit un fișier și îi scriu unui adult. Subiectul e Desenul pentru expoziție, încep cu Bună ziua, doamnă învățătoare, și atașez desenul.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine. Mai adaugi o încheiere, de exemplu Vă mulțumesc, și numele tău. Și încă ceva: în scris nu se vede zâmbetul nostru și nu se aude tonul vocii. De aceea, alegem cuvintele cu grijă, ca să nu fim înțeleși greșit.', s: { obiecte: FATA } },
  { c: 'B', q: { text: 'Ce facem ca un mesaj scris să nu fie înțeles greșit?', rostit: null, var: ['alegem cuvintele cu grijă', 'scriem numai cu majuscule', 'punem zece semne de exclamare'], corect: 'alegem cuvintele cu grijă', bine: 'Corect! Cuvintele potrivite țin locul zâmbetului și al tonului pe care celălalt nu le vede.', rau: 'Majusculele și multe semne de exclamare par strigate. Alegem cuvintele cu grijă, pentru că celălalt vede doar cuvintele.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: Răspunde tuturor din greșeală. Doamna învățătoare a scris întregii clase. Dacă Ionuț vrea să-i spună ceva doar ei, dar apasă Răspunde tuturor, mesajul lui ajunge la toți colegii.', s: { obiecte: TOATA_CLASA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: mesajul trimis la supărare. Ce am trimis nu mai putem lua înapoi, iar mesajul poate fi arătat și altora. Când suntem supărați, așteptăm, ne liniștim și recitim. Nu scriem nimic ce n-am spune față în față.', s: { obiecte: SUPARARE } },
  { c: 'B', q: { text: 'Un coechipier te-a supărat după meci. Ce faci înainte să-i scrii?', rostit: null, var: ['mă liniștesc și recitesc', 'îi scriu repede tot', 'îi scriu cu majuscule'], corect: 'mă liniștesc și recitesc', bine: 'Bravo! După ce te liniștești, găsești cuvinte care rezolvă cearta, nu care o măresc.', rau: 'Un mesaj scris la nervi nu mai poate fi luat înapoi. Întâi ne liniștim, apoi scriem și recitim.' }, s: { obiecte: SUPARARE } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: grupurile. Într-un grup, mesajul ajunge la toți. Nu jignim pe nimeni, nu râdem de nimeni și nu trimitem fotografii cu alți copii fără acordul lor. Dacă cineva e jignit în grup, nu tăcem, ci spunem unui adult.', s: { obiecte: GRUP } },
  { c: 'B', poza: 'arata', t: 'A patra capcană, cea mai importantă: persoanele cunoscute doar pe internet. Chiar dacă scriu frumos și spun că sunt copii, nu le cunoaștem cu adevărat. Nu le dăm adresa, școala, numărul de telefon, parola sau fotografii.', s: { obiecte: STRAIN } },
  { c: 'B', q: { text: 'Cineva cunoscut doar pe internet îți scrie: „Să nu le spui părinților!” Ce faci?', rostit: 'Cineva cunoscut doar pe internet îți scrie: Să nu le spui părinților! Ce faci?', var: ['spun imediat unui adult', 'păstrez secretul', 'îi trimit o poză'], corect: 'spun imediat unui adult', bine: 'Corect! Când cineva îți cere să ascunzi ceva de părinți, e un semnal de pericol. Nu ai greșit cu nimic dacă spui.', rau: 'Un secret față de părinți cerut de un necunoscut este un semnal de pericol. Spunem imediat unui adult de încredere.' }, s: { obiecte: STRAIN } },
  { c: 'B', poza: 'arata', t: 'Și linkurile. Uneori, un mesaj ciudat pare să vină chiar de la un prieten, dar contul lui poate fi folosit de altcineva. Nu deschidem linkuri necunoscute, oricât de curioși am fi. Întâi întrebăm un adult.', s: { obiecte: LINK } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm totul. Cercul de șah al școlii se mută marțea. Sara vrea să-i spună prietenei ei, Maia. Pentru o veste scurtă către o prietenă, alege un mesaj text informal.', s: { obiecte: SARA_M } },
  { c: 'B', poza: 'arata', t: 'Sara vrea să participe și la concursul de șah, așa că îi scrie doamnei profesoare un email formal. O pune pe mama în copie, scrie un subiect clar, folosește forma de politețe și semnează cu numele și clasa.', s: { obiecte: SARA_E } },
  { c: 'B', q: { text: 'Ce verifică Sara înainte să apese Trimite?', rostit: null, var: ['adresa, subiectul și greșelile', 'doar culoarea literelor', 'nimic, se grăbește'], corect: 'adresa, subiectul și greșelile', bine: 'Bravo! O literă greșită în adresă trimite emailul altundeva, iar greșelile din mesaj îl fac greu de înțeles.', rau: 'Înainte de Trimite recitim tot: adresa, subiectul și mesajul, ca să nu avem greșeli.' }, s: { obiecte: lumina(SARA_E, ['cat', 'sub', 'trim']) } },
  { c: 'C', poza: 'bucuros', t: 'Mesaj text pentru vești scurte, email pentru ce e oficial sau are fișiere. Și orice mesaj care mă îngrijorează îl arăt unui adult!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum scriem mesaje și emailuri.', s: { obiecte: [], card: { titlu: '⭐ Mesajul text și emailul', randuri: ['Mesajul text spune pe scurt ce, când și unde.', 'Informal cu prietenii, formal cu adulții și instituțiile.', 'Emailul: subiect clar, adresare, mesaj, încheiere, nume.', 'Copia trimite emailul și altcuiva; atenție la Răspunde tuturor.', 'Doar celor cunoscuți, fără date personale și linkuri necunoscute.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Mesajul text e scurt și rapid; emailul are subiect și poate fi oficial.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  const s = 'Scriem doar celor pe care îi cunoaștem, cu știrea părinților, și le spunem orice ne îngrijorează.';
  return [
    // ușor
    b('Ce este un mesaj text?', null, 'un mesaj scurt pe telefon', ['o scrisoare pe hârtie', 'o carte poștală']),
    b('Cui îi scriem cu forma de politețe?', null, 'doamnei învățătoare', ['celui mai bun prieten', 'fratelui mai mic'], 'Adulților cu care nu suntem apropiați le scriem formal.'),
    b('Ce faci cu un link primit de la un necunoscut?', null, 'nu îl deschid', ['îl deschid repede', 'îl trimit colegilor'], s),
    // mediu
    e('Care mesaj spune ce, când și unde?', null, 'Sâmbătă, la ora zece, ne vedem la bibliotecă.', ['Ne vedem cândva!', 'Vino și tu!'], 'Un mesaj clar spune ce facem, când și unde.'),
    e('La ce folosește căsuța Cc a unui email?', 'La ce folosește căsuța pentru copie a unui email?', 'trimite o copie altcuiva', ['scrie subiectul', 'ascunde parola'], 'Cine e trecut în copie primește și el același email.'),
    e('Ce buton trimite emailul primit către altă persoană?', null, 'Redirecționează', ['Răspunde', 'Șterge'], 'Redirecționează trimite emailul primit mai departe.'),
    // de gândire
    e('Doamna învățătoare a scris întregii clase. Vrei să-i răspunzi doar ei. Ce apeși?', null, 'Răspunde', ['Răspunde tuturor', 'Redirecționează'], 'Răspunde tuturor trimite mesajul la toată clasa.'),
    e('În grupul clasei, cineva trimite o poză cu un coleg, fără acordul lui, ca să râdă de el. Ce faci?', null, 'spun unui adult', ['râd și eu', 'o trimit mai departe'], s),
  ];
}
