// Comunicare în limba română, clasa a II-a (varianta Completă): felicitarea, pe larg – ce este felicitarea și cum
// se deosebește de bilet; fața (desenul) și interiorul (textul); părțile: adresarea cu virgulă, urarea, încheierea,
// semnătura; ziua numelui (onomastica); urarea începe cu îți doresc, să ai; urări potrivite sărbătorilor și numele
// sărbătorilor cu literă mare; tu și dumneavoastră: dragă, stimată (pentru o doamnă), stimate (pentru un domn), cu drag,
// cu respect; urarea în versuri (rima); capcane: urarea nepotrivită, semnătura uitată.
// Varianta De bază: cl2-felicitarea. Felicitări și versuri originale, de Bipo. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-felicitarea-complet', baza: 'cl2-felicitarea', titlu: 'Felicitarea', icon: '💌', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-felicitarea'] };
export const CAPITOLE = ['Pornim', 'Părțile felicitării', 'Urări potrivite', 'Tu sau dumneavoastră', 'Versuri și capcane', 'Regula'];

const ROZ = '#fce7f3', ALBASTRU = '#e0f2fe', VERDE = '#bbf7d0', ROSU = '#fecdd3', GALBEN = '#fef9c3';
// felicitarea de pe tablă: desenul în stânga, rândurile în dreapta; rândurile din `lumina` pulsează
const felicitare = (desen, randuri, lumina = [], bg = ROZ, dy = 64) => [
  { k: 'des', e: desen, x: 75, y: 200, m: 86 },
  ...coloanaCuv(randuri.map((r, i) => [`r${i}`, r]), 200 - ((randuri.length - 1) * dy) / 2, { x: 370, m: 21, bg }, dy).map((o, i) => ({ ...o, lumina: [].concat(lumina).includes(i) })),
];
const BUNICUL = ['Dragă bunicule,', 'La mulți ani de Sfântul Nicolae!', 'Să ai sănătate și voie bună!', 'Cu drag,', 'Mihnea'];
const ANTRENOR = ['Stimate domnule antrenor,', 'Vă dorim Sărbători fericite', 'și un An Nou cu multe goluri!', 'Cu respect,', 'Echipa Micii Vulturi'];
const VERSURI = ['Anul Nou bate la ușă,', 'Cu zăpadă pe mănușă.', 'Îți aduce, ca-n povești,', 'Tot ce-n gând îți dorești!'];
const GRESITA = ['Dragă Andrei,', 'Paște fericit!', 'Cu drag,', 'Ilinca'];

const BILET_FELICITARE = [
  { k: 'bil', e: '📝', x: 160, y: 140, m: 90, l: 'biletul' },
  { k: 'bt', w: 'anunță, cere, mulțumește', box: true, bg: GALBEN, m: 17, x: 160, y: 270 },
  { k: 'fel', e: '💌', x: 464, y: 140, m: 90, l: 'felicitarea' },
  { k: 'ft', w: 'transmite urări', box: true, bg: ROZ, m: 17, x: 464, y: 270 },
];
const DOUA_FETE = [
  { k: 'fata', e: '🎄', x: 170, y: 160, m: 110, l: 'pe față: desenul' },
  { k: 'interior', e: '✍️', x: 454, y: 160, m: 110, l: 'înăuntru: textul' },
];
const SARBATORI = rand([['br', '🎄', 'Crăciun'], ['an', '🎆', 'Anul Nou'], ['ou', '🥚', 'Paște'], ['cop', '🎈', 'Ziua Copilului']], 150, { m: 80 });
const STIMAT = [
  { k: 's1', w: 'Stimată doamnă directoare,', box: true, bg: VERDE, m: 26, x: 312, y: 90, l: 'pentru o doamnă' },
  { k: 's2', w: 'Stimate domnule director,', box: true, bg: VERDE, m: 26, x: 312, y: 200, l: 'pentru un domn' },
  { k: 's3', w: 'Stimată domnule director,', box: true, bg: ROSU, tai: true, m: 26, x: 312, y: 310, l: 'greșit' },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Ai primit vreodată o felicitare? Azi învățăm pe larg cum o scriem: părțile ei, urările potrivite și cum scriem politicos.', s: { obiecte: rand([['fel', '💌', ''], ['br', '🎄', ''], ['tort', '🎂', ''], ['fl', '🌷', '']], 170, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am primit una de ziua mea, de la nașa. Avea un tort desenat!' },
  { c: 'B', poza: 'arata', t: 'Felicitarea este un mesaj scurt prin care transmitem urări, la o sărbătoare sau la un eveniment fericit. Biletul anunță, cere sau mulțumește. Felicitarea aduce urări și bucurie.', s: { obiecte: BILET_FELICITARE } },
  { c: 'B', q: { text: 'Ce transmitem printr-o felicitare?', rostit: null, var: ['urări', 'o cerere', 'o veste de plecare'], corect: 'urări', bine: 'Bravo! Felicitarea transmite urări, de exemplu sănătate și bucurie.', rau: 'Cererile și veștile le scriem în bilete. Felicitarea transmite urări.' } },

  // Părțile felicitării
  { cap: 1, c: 'B', poza: 'arata', t: 'Felicitarea are două fețe. Pe față facem un desen potrivit sărbătorii. Înăuntru sau pe spate scriem textul.', s: { obiecte: DOUA_FETE } },
  { c: 'B', poza: 'arata', t: 'Uite felicitarea lui Mihnea pentru bunicul lui, care se numește Nicolae. Începe cu adresarea: Dragă bunicule, urmată de virgulă.', s: { obiecte: felicitare('🎁', BUNICUL, 0) } },
  { c: 'B', poza: 'arata', t: 'Urmează urarea: La mulți ani de Sfântul Nicolae! Să ai sănătate și voie bună! Urarea spune ce îi dorim celui sărbătorit.', s: { obiecte: felicitare('🎁', BUNICUL, [1, 2]) } },
  { c: 'B', poza: 'arata', t: 'Ziua în care sărbătorim numele cuiva se numește onomastică. Cei care se numesc Nicolae sau Nicoleta sunt sărbătoriți pe șase decembrie, de Sfântul Nicolae.', s: { obiecte: felicitare('🎁', BUNICUL, 1) } },
  { c: 'B', poza: 'arata', t: 'La sfârșit vin încheierea, Cu drag, și semnătura. Fără semnătură, bunicul n-ar ști de la cine e felicitarea.', s: { obiecte: felicitare('🎁', BUNICUL, [3, 4]) } },
  { c: 'B', q: { text: 'Ce parte a felicitării este Cu drag?', rostit: null, var: ['încheierea', 'urarea', 'adresarea'], corect: 'încheierea', bine: 'Corect! Cu drag este încheierea. După ea vine semnătura.', rau: 'Cu drag stă aproape de sfârșit, înaintea semnăturii. Este încheierea.' } },

  // Urări potrivite
  { cap: 2, c: 'B', poza: 'arata', t: 'O urare începe adesea cu Îți doresc sau cu Să ai. De exemplu: Îți doresc o vacanță frumoasă! Să ai multe cărți noi!', s: { obiecte: [{ k: 'fel', e: '💌', x: 540, y: 330, m: 70 }], creta: ['Îți doresc o vacanță frumoasă!', 'Să ai multe cărți noi!', 'Să ai zile senine!'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Fiecare sărbătoare are urarea ei. De Crăciun urăm Crăciun fericit, iar de Paște, Paște fericit. De Anul Nou și de Ziua Copilului urăm La mulți ani!', s: { obiecte: SARBATORI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când vrem să urăm și de Crăciun, și de Anul Nou, scriem: Sărbători fericite! Urarea aceasta le cuprinde pe amândouă.', s: { obiecte: cu(SARBATORI, ['br', 'an'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce urare se potrivește de Anul Nou?', rostit: null, var: ['La mulți ani!', 'Paște fericit!', 'Poftă bună!'], corect: 'La mulți ani!', bine: 'Bravo! De Anul Nou urăm La mulți ani!', rau: 'Paște fericit se urează primăvara, de Paște. De Anul Nou urăm La mulți ani!' } },
  { c: 'B', poza: 'arata', t: 'Numele sărbătorilor se scriu cu literă mare: Crăciun, Anul Nou, Paște, Ziua Mamei. Sunt zile speciale, cu nume proprii.', s: { obiecte: cu(SARBATORI, ['br', 'an', 'ou', 'cop'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care urare este scrisă corect?', rostit: 'Privește variantele. Care urare este scrisă corect?', var: ['Crăciun fericit!', 'crăciun fericit!', 'Crăciun fericit?'], corect: 'Crăciun fericit!', bine: 'Corect! Crăciun are literă mare, iar urarea se termină cu semnul exclamării.', rau: 'Crăciun este numele unei sărbători, deci are literă mare. Urarea se termină cu semnul exclamării.' } },

  // Tu sau dumneavoastră
  { cap: 3, c: 'B', poza: 'arata', t: 'Celor din familie și prietenilor le scriem cu tu: Dragă bunicule, îți doresc, Cu drag. Unui adult pe care îl respectăm, cu dumneavoastră: Stimată doamnă, vă doresc, Cu respect.', s: { obiecte: felicitare('🎁', BUNICUL, [0, 3]) } },
  { c: 'B', poza: 'arata', t: 'Fii {atent} la un cuvânt mic. Pentru o doamnă scriem stimată. Pentru un domn scriem stimate. Uite felicitarea unei echipe pentru antrenorul ei.', s: { obiecte: felicitare('⚽', ANTRENOR, 0, ALBASTRU, 62) } },
  { c: 'B', poza: 'arata', t: 'Echipa urează: Vă dorim Sărbători fericite și un An Nou cu multe goluri! Încheie cu Cu respect și semnează cu numele echipei.', s: { obiecte: felicitare('⚽', ANTRENOR, [1, 2, 3, 4], ALBASTRU, 62) } },
  { c: 'C', poza: 'gandeste', t: 'Atunci domnului director îi scriu așa: Stimată domnule director.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Pentru un domn spunem stimate: Stimate domnule director, cu virgulă la sfârșit. Stimată rămâne pentru o doamnă.', s: { obiecte: STIMAT } },
  { c: 'B', q: { text: 'Cum începe felicitarea pentru doamna doctor?', rostit: null, var: ['Stimată doamnă doctor,', 'Stimate doamnă doctor,', 'Salut, doctoriță!'], corect: 'Stimată doamnă doctor,', bine: 'Perfect! Pentru o doamnă scriem stimată, iar la sfârșit punem virgulă.', rau: 'Stimate este pentru un domn. Doamnei îi scriem: Stimată doamnă doctor.' } },

  // Versuri și capcane
  { cap: 4, c: 'B', poza: 'arata', t: 'Urarea poate fi și în versuri. Două versuri rimează când se termină la fel. Ascultă urarea mea de Anul Nou: Anul Nou bate la ușă, cu zăpadă pe mănușă. Îți aduce, ca-n povești, tot ce-n gând îți dorești!', s: { obiecte: felicitare('🎆', VERSURI, [], VERDE) } },
  { c: 'B', q: { text: 'Ce cuvânt rimează cu povești?', rostit: null, var: ['dorești', 'zăpadă', 'ușă'], corect: 'dorești', bine: 'Bravo! Povești și dorești se termină la fel. Ușă rimează cu mănușă.', rau: 'Ascultă sfârșitul cuvintelor: povești, dorești. Ele rimează.' }, s: { obiecte: felicitare('🎆', VERSURI, [2, 3], VERDE) } },
  { c: 'C', poza: 'bucuros', t: 'Încerc și eu, pentru bunica: Bunico, pentru tine, îți doresc numai bine!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo, tine și bine rimează! Acum, o capcană: urarea trebuie să se potrivească. Nu scriem Paște fericit pe felicitarea de ziua cuiva.', s: { obiecte: felicitare('🎂', GRESITA, 1, ROSU) } },
  { c: 'B', q: { text: 'Ce greșeală are felicitarea pentru ziua lui Andrei?', rostit: null, var: ['urarea nu se potrivește', 'lipsește semnătura', 'lipsește adresarea'], corect: 'urarea nu se potrivește', bine: 'Corect! De ziua lui, lui Andrei îi urăm La mulți ani!', rau: 'Adresarea și semnătura există. Dar Paște fericit nu se potrivește de ziua cuiva. Scriem La mulți ani!' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte pașii unei felicitări frumoase.', s: { obiecte: [], card: { titlu: '⭐ Felicitarea', randuri: ['Felicitarea transmite urări, la o sărbătoare sau la o zi specială.', 'Părțile: adresarea cu virgulă, urarea, încheierea, semnătura.', 'Urarea se potrivește sărbătorii. Numele sărbătorilor, cu literă mare.', 'Familiei: Dragă și Cu drag. Adulților: Stimată sau Stimate și Cu respect.', 'Pe față, un desen potrivit. Urarea poate fi și în versuri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Felicitarea are adresare, urare, încheiere și semnătură. Urarea se potrivește sărbătorii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce urare scriem de ziua unei prietene?', null, 'La mulți ani!', ['Paște fericit!', 'Somn ușor!']),
    b('Ce semn punem după adresare?', null, 'virgula', ['punctul', 'niciun semn'], 'De exemplu: Dragă bunicule, apoi urarea.'),
    b('Unde facem desenul pe felicitare?', null, 'pe față', ['peste semnătură', 'pe margine'], 'Textul îl scriem înăuntru sau pe spate.'),
    // mediu
    e('Cum se mai numește ziua numelui?', null, 'onomastică', ['aniversare', 'vacanță'], 'Nicolae este sărbătorit de Sfântul Nicolae.'),
    e('Cum începe felicitarea pentru domnul director?', null, 'Stimate domnule director,', ['Stimată domnule director,', 'Salut, director!'], 'Pentru un domn scriem stimate.'),
    e('Cum scriem numele sărbătorii de la 1 ianuarie?', 'Cum scriem numele sărbătorii de la întâi ianuarie?', 'Anul Nou', ['anul nou', 'Anul nou'], 'Numele sărbătorilor se scriu cu literă mare.'),
    // de gândire
    e('Ce cuvânt rimează cu sărbători?', null, 'flori', ['brad', 'urare'], 'Ascultă cum se termină cuvintele.'),
    e('Pe felicitarea pentru mama, de 8 Martie, ce încheiere se potrivește?', 'Pe felicitarea pentru mama, de opt martie, ce încheiere se potrivește?', 'Te iubesc,', ['Cu respect,', 'Vă salut,'], 'Mamei îi scriem cu tu, cu drag.'),
  ];
}
