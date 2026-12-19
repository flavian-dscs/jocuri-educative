// Comunicare în limba română, clasa a II-a (varianta Completă): a descrie înseamnă a spune cum este ceva (nu ce s-a
// întâmplat); simțurile și cuvintele care arată însușiri; obiectul după un plan (ce este, cum arată, din ce e făcut, la
// ce folosește); fructul cu toate simțurile; floarea de jos în sus; locul în ordine, de aproape spre departe;
// fenomenul (ceața); persoana (cum arată, cum este – trăsăturile, ce îi place) și personajul, ale cărui trăsături le
// aflăm din fapte (trăsătura + dovada din text). Varianta De bază: cl2-descriem. Texte originale, de Bipo; fabula
// cu corbul și vulpea e din domeniul public. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-descriem-complet', baza: 'cl2-descriem', titlu: 'Descriem un obiect, un fenomen, o persoană', icon: '🌦️', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-descriem'] };
export const CAPITOLE = ['Pornim', 'Obiectul', 'Fructul și floarea', 'Locul și fenomenul', 'Persoana și personajul', 'Regula'];

const SIMTURI = [
  ...rand([['s1', '👀', 'văd'], ['s2', '👂', 'aud'], ['s3', '👃', 'miros'], ['s4', '👅', 'gust'], ['s5', '✋', 'ating']], 130, { m: 60 }),
  { k: 'ins', w: 'mare, rotund, moale, parfumat', box: true, bg: '#fde68a', m: 24, x: 312, y: 300 },
];
const POV_DES = [
  { k: 'hp', w: 'POVESTIRE', box: true, bg: '#bfdbfe', m: 24, x: 160, y: 80 },
  { k: 'hd', w: 'DESCRIERE', box: true, bg: '#bbf7d0', m: 24, x: 464, y: 80 },
  { k: 'sp', w: 'se întâmplă ceva', m: 18, x: 160, y: 135 },
  { k: 'sd', w: 'aflăm cum este', m: 18, x: 464, y: 135 },
  { k: 'ep', e: '⚽💥🪟', x: 160, y: 205, m: 46 },
  { k: 'ed', e: '⚽', x: 464, y: 205, m: 60 },
  { k: 'xp', w: 'Mingea a spart geamul.', box: true, m: 19, x: 160, y: 300 },
  { k: 'xd', w: 'Mingea e rotundă și roșie.', box: true, m: 19, x: 464, y: 300 },
];
const ETI_OB = coloanaCuv([['o1', 'Ce este?'], ['o2', 'Cum arată?'], ['o3', 'Din ce e făcut?'], ['o4', 'La ce folosește?']], 90, { m: 17, bg: '#e0f2fe', x: 100 }, 75);
const PENAR = [
  ...ETI_OB,
  ...coloanaCuv([['p1', 'Penarul meu este o cutie lunguiață.'], ['p2', 'Este verde, cu un fermoar argintiu.'], ['p3', 'Este făcut din material moale.'], ['p4', 'În el țin creioanele și guma.']], 90, { m: 18, x: 400 }, 75),
];
const MAR = [
  { k: 'mar', e: '🍎', x: 312, y: 60, m: 70 },
  ...coloanaCuv([['f1', 'rotund și roșu, cu o codiță scurtă'], ['f2', 'coaja netedă'], ['f3', 'miroase dulce'], ['f4', 'zemos și acrișor']], 140, { m: 20, x: 360 }, 65),
  ...coloanaCuv([['g1', '👀'], ['g2', '✋'], ['g3', '👃'], ['g4', '👅']], 140, { m: 30, x: 90 }, 65).map((o) => ({ ...o, box: false })),
];
const LALEA = [
  { k: 'lal', e: '🌷', x: 140, y: 200, m: 150 },
  ...coloanaCuv([['u4', 'strânse ca o cupă'], ['u3', 'petale roșii, lucioase'], ['u2', 'frunze lungi, verzi'], ['u1', 'tulpină dreaptă']], 90, { m: 20, x: 420, bg: '#bbf7d0' }, 75),
  { k: 'sus', w: '⬆', m: 34, c: '#fff', x: 260, y: 200 },
];
const PARC = [
  { k: 'tit', w: 'Parcul de lângă școală', x: 312, y: 40, m: 24, c: '#fde68a' },
  ...coloanaCuv([['a1', '⛲ Aproape: o fântână cu apă limpede.'], ['a2', '🌳 Mai încolo: alei cu tei înfloriți.'], ['a3', '🛖 Departe, pe deal: un foișor din lemn.']], 120, { m: 20 }, 95),
];
const CEATA = [
  { k: 'cea', e: '🌫️', x: 312, y: 70, m: 80 },
  ...coloanaCuv([['n1', '👀 ca o perdea de fum'], ['n2', '✋ aer rece și umed'], ['n3', '👂 sunete înfundate']], 170, { m: 22 }, 75),
];
const IRINA = [
  { k: 'iri', e: '👧🎸', x: 312, y: 55, m: 60 },
  ...coloanaCuv([
    ['i1', 'Sora mea, Irina, are zece ani.'],
    ['i2', 'Are părul lung și castaniu, prins într-o coadă.'],
    ['i3', 'Este veselă și ordonată.'],
    ['i4', 'Îi place să cânte la chitară.'],
  ], 135, { m: 19 }, 65),
];
const PLAN_P = coloanaCuv([['q1', 'Cum arată?'], ['q2', 'Cum este? trăsăturile'], ['q3', 'Ce îi place?']], 110, { m: 26, bg: '#e0f2fe' }, 95);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi descriem pe larg: un obiect, un fruct, o floare, un loc, un fenomen al naturii, o persoană și chiar un personaj din poveste.' },
  { c: 'C', poza: 'gandeste', t: 'Așa de multe? Și cum știu ce să spun despre fiecare?' },
  { c: 'B', poza: 'arata', t: 'A descrie înseamnă a spune cum este ceva, ca cine ascultă să și-l poată imagina. Folosim simțurile și cuvinte care arată însușiri: mare, rotund, moale, parfumat.', s: { obiecte: SIMTURI } },
  { c: 'B', poza: 'arata', t: 'Atenție, descrierea nu este o povestire. Într-o povestire se întâmplă ceva. Într-o descriere aflăm cum arată și cum este ceva.', s: { obiecte: POV_DES } },
  { c: 'B', q: { text: 'Care propoziție descrie?', var: ['Ghiozdanul e albastru.', 'Am pierdut ghiozdanul.', 'Tata a adus ghiozdanul.'], corect: 'Ghiozdanul e albastru.', bine: 'Bravo! Aflăm cum arată ghiozdanul. Celelalte povestesc ce s-a întâmplat cu el.', rau: 'Am pierdut și a adus spun ce s-a întâmplat. Ghiozdanul e albastru spune cum este: asta e descriere.' } },

  // Obiectul
  { cap: 1, c: 'B', poza: 'arata', t: 'Un obiect îl descriem după un plan. Ce este? Cum arată, adică ce formă, mărime și culoare are? Din ce e făcut? La ce folosește?', s: { obiecte: ETI_OB } },
  { c: 'B', poza: 'arata', t: 'Ascultă descrierea penarului meu. Penarul meu este o cutie lunguiață. Este verde, cu un fermoar argintiu. Este făcut din material moale. În el țin creioanele și guma.', s: { obiecte: PENAR } },
  { c: 'B', q: { text: 'Ce ne spune propoziția: Este făcut din material moale?', var: ['din ce e făcut', 'la ce folosește', 'ce culoare are'], corect: 'din ce e făcut', bine: 'Corect! Materialul moale ne spune din ce e făcut penarul.', rau: 'Material moale ne spune din ce e făcut penarul. Culoarea e verde, iar la ce folosește aflăm din ultima propoziție.' }, s: { obiecte: cu(PENAR, ['o3', 'p3'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Pot să descriu eu cana mea? Cana mea e rotundă și albă, cu buline roșii. Din ea beau ceai. Ieri am scăpat-o pe jos!', s: { obiecte: [{ k: 'cana', e: '☕', x: 312, y: 180, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Frumos! Ai spus forma, culoarea și la ce folosește. Ultima propoziție povestește însă o întâmplare, deci nu intră în descriere. Mai poți spune din ce e făcută: din porțelan.', s: { obiecte: [{ k: 'cana', e: '☕', x: 312, y: 110, m: 90 }, { k: 'r1', w: 'Ieri am scăpat-o pe jos!', box: true, tai: true, m: 22, x: 312, y: 240 }, { k: 'r2', w: 'Este din porțelan.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 320 }] } },

  // Fructul și floarea
  { cap: 2, c: 'B', poza: 'arata', t: 'Un fruct îl descriem cu toate simțurile. Mărul e rotund și roșu, cu o codiță scurtă. Coaja lui e netedă. Miroase dulce, iar la gust e zemos și acrișor.', s: { obiecte: MAR } },
  { c: 'B', q: { text: 'Ce simț ne spune că mărul e zemos și acrișor?', var: ['gustul', 'auzul', 'văzul'], corect: 'gustul', bine: 'Corect! Zemos și acrișor aflăm doar când gustăm mărul.', rau: 'Cu ochii vedem culoarea, cu urechile auzim. Zemos și acrișor aflăm cu gustul.' }, s: { obiecte: cu(MAR, 'f4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O floare o privim de jos în sus. Laleaua are o tulpină dreaptă și frunze lungi, verzi. Sus, petalele roșii și lucioase stau strânse ca o cupă.', s: { obiecte: LALEA } },
  { c: 'B', q: { text: 'Ce comparație se potrivește pentru floarea-soarelui?', var: ['galbenă ca soarele', 'galbenă ca noaptea', 'galbenă ca iarba'], corect: 'galbenă ca soarele', bine: 'Frumos! Floarea-soarelui e galbenă și rotundă ca soarele. De aici îi vine și numele.', rau: 'Noaptea e neagră, iarba e verde. Floarea-soarelui e galbenă ca soarele.' }, s: { obiecte: [{ k: 'fs', e: '🌻', x: 312, y: 170, m: 140 }] } },

  // Locul și fenomenul
  { cap: 3, c: 'B', poza: 'arata', t: 'Când descriem un loc, mergem în ordine, ca o cameră de filmat. Începem cu ce e aproape și ajungem la ce e departe. Așa cine ascultă nu se încurcă.', s: { obiecte: [{ k: 'cam', e: '🎥', x: 100, y: 200, m: 80 }, ...rand([['d1', '⛲', 'aproape'], ['d2', '🌳', 'mai încolo'], ['d3', '🛖', 'departe']], 200, { m: 60 }).map((o, i) => ({ ...o, x: 250 + i * 140, m: 70 - i * 15 }))] } },
  { c: 'B', poza: 'arata', t: 'Ascultă: Parcul de lângă școală. Lângă poartă este o fântână cu apă limpede. Mai încolo, pe marginea aleilor, cresc tei înfloriți. Departe, pe deal, se vede un foișor din lemn.', s: { obiecte: PARC } },
  { c: 'B', q: { text: 'Ce se vede cel mai departe?', var: ['foișorul din lemn', 'fântâna', 'teii înfloriți'], corect: 'foișorul din lemn', bine: 'Bravo! Descrierea se încheie cu ce e cel mai departe: foișorul de pe deal.', rau: 'Am pornit de lângă poartă, cu fântâna. Cel mai departe, pe deal, este foișorul.' } },
  { c: 'B', poza: 'arata', t: 'Și fenomenele naturii le descriem cu simțurile. Ceața se lasă ca o perdea de fum, iar copacii par niște umbre. Simțim aerul rece și umed pe obraji. Sunetele par înfundate.', s: { obiecte: CEATA } },

  // Persoana și personajul
  { cap: 4, c: 'B', poza: 'arata', t: 'O persoană o descriem tot în ordine. Întâi cum arată. Apoi cum este, adică trăsăturile ei. La sfârșit, ce îi place. Folosim cuvinte frumoase și nu râdem de nimeni.', s: { obiecte: PLAN_P } },
  { c: 'B', poza: 'arata', t: 'Ascultă: Sora mea, Irina, are zece ani. Are părul lung și castaniu, prins într-o coadă. Este veselă și ordonată. Îi place să cânte la chitară.', s: { obiecte: IRINA } },
  { c: 'B', q: { text: 'Care cuvânt spune cum ESTE Irina, nu cum arată?', rostit: 'Care cuvânt spune cum este Irina, nu cum arată?', var: ['ordonată', 'castaniu', 'lung'], corect: 'ordonată', bine: 'Corect! Ordonată este o trăsătură: ne spune cum se poartă Irina.', rau: 'Castaniu și lung ne spun cum arată părul. Ordonată ne spune cum este Irina.' }, s: { obiecte: cu(IRINA, ['i2', 'i3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și personajele din povești au trăsături. Le aflăm din faptele lor. Ascultă: Ursulețul Mof avea puțină miere, dar a împărțit-o cu toți prietenii lui.', s: { obiecte: [{ k: 'urs', e: '🐻🍯', x: 312, y: 130, m: 100 }, { k: 'fap', w: 'Mof și-a împărțit mierea cu prietenii.', box: true, m: 22, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Ce trăsătură are ursulețul Mof?', var: ['darnic', 'lacom', 'leneș'], corect: 'darnic', bine: 'Bravo! Cine împarte ce are, chiar dacă e puțin, este darnic.', rau: 'Un ursuleț lacom ar fi păstrat mierea doar pentru el. Mof a împărțit-o, deci este darnic.' } },
  { c: 'C', poza: 'gandeste', t: 'Iar vulpea din fabula cu corbul l-a păcălit să cânte, ca să-i ia cașcavalul. Deci vulpea e vicleană!', s: { obiecte: [{ k: 'urs', e: '🦊🐦‍⬛🧀', x: 312, y: 170, m: 100 }] } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Spui trăsătura și dovada din text: vulpea e vicleană, pentru că l-a păcălit pe corb. Așa descriem un personaj.', s: { obiecte: [{ k: 'urs', e: '🦊', x: 312, y: 110, m: 90 }, { k: 'tr', w: 'trăsătura: vicleană', box: true, bg: '#fde68a', m: 22, x: 312, y: 230 }, { k: 'dov', w: 'dovada: l-a păcălit pe corb', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 310 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum facem o descriere bună.', s: { obiecte: [], card: { titlu: '⭐ Descriem', randuri: ['Descrierea spune cum este ceva, nu ce s-a întâmplat.', 'Obiectul: ce este, cum arată, din ce e făcut, la ce folosește.', 'Fructul și floarea: cu toate simțurile, de jos în sus.', 'Locul: în ordine, de aproape spre departe.', 'Persoana și personajul: cum arată, cum este, ce îi place.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O descriere spune cum este ceva, cu ajutorul simțurilor și al cuvintelor care arată însușiri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce face o descriere?', null, 'spune cum este ceva', ['povestește o întâmplare', 'pune o întrebare']),
    b('Cu ce simț aflăm că o floare e parfumată?', null, 'mirosul', ['auzul', 'gustul'], 'Parfumul îl simțim cu nasul.'),
    b('Care cuvânt arată o însușire?', null, 'rotund', ['minge', 'aleargă'], 'Însușirea ne spune cum este ceva.'),
    // mediu
    e('Banca din clasă e din lemn. Ce ne spune propoziția?', null, 'din ce e făcută', ['la ce folosește', 'ce culoare are']),
    e('Cum este coaja unei piersici, la atingere?', null, 'catifelată', ['țepoasă', 'tare ca piatra'], 'Gândește-te ce simți când ții o piersică în mână.'),
    e('Descriem curtea școlii, de aproape spre departe. Ce spunem întâi?', null, 'poarta de lângă noi', ['dealul din zare', 'norii de pe cer'], 'Începem cu ce este cel mai aproape.'),
    // de gândire
    e('Lia își ajută mereu colegii la teme. Ce trăsătură are?', null, 'săritoare', ['leneșă', 'supărăcioasă'], 'Trăsătura o aflăm din fapte: Lia îi ajută pe alții.'),
    e('Ce propoziție NU are loc în descrierea unui măr?', 'Ce propoziție nu are loc în descrierea unui măr?', 'Ieri am cumpărat mere.', ['Mărul e zemos.', 'Coaja e roșie.'], 'Descrierea spune cum este mărul, nu ce s-a întâmplat.'),
  ];
}
