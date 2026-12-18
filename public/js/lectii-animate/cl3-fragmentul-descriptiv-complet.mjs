// Limba și literatura română, clasa a III-a (varianta Completă): fragmentul descriptiv dintr-un text narativ –
// definiția (partea în care acțiunea se oprește și aflăm cum arată un loc, o ființă, un obiect sau un fenomen al
// naturii); tablou și portret; semnele după care îl recunoaștem: cuvinte care arată însușiri, comparații cu „ca”
// (precum, asemenea), verbe care arată stări (era, stătea) față de verbe care arată fapte (a ajuns, a luat), lucruri
// care primesc fapte de om (personificarea); ordinea descrierii (de la întreg la amănunte, de sus în jos, de aproape
// la departe); capcane: însușire într-o propoziție care povestește, „ca să” nu e comparație, descrierea față de
// textul informativ; aplicăm: ilustrăm un fragment și scriem unul. Varianta De bază: cl3-fragmentul-descriptiv.
// Texte originale: „Grădina bunicii” și „Dimineață de iarnă”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-fragmentul-descriptiv-complet', baza: 'cl3-fragmentul-descriptiv', titlu: 'Fragmentul descriptiv: cum arată locurile și ființele', icon: '🏞️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-fragmentul-descriptiv'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Grădina bunicii', x: 312, y: 36, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Vara trecută, Irina a ajuns la bunica, într-un sat de munte.'],
    ['r1', 'Grădina din spatele casei era mare și plină de culori.'],
    ['r2', 'Lângă gard, florile-soarelui își întorceau fețele spre soare.'],
    ['r3', 'Pe straturi, roșiile coapte luceau ca niște mărgele.'],
    ['r4', 'În mijloc era o fântână veche, cu apă rece ca gheața.'],
    ['r5', 'Pe banca de lemn dormea o pisică tărcată, cu ochi verzi.'],
    ['r6', 'Irina a luat stropitoarea și a început să ude florile.'],
  ], 80, { m: 16 }, 44),
];
const DESCRIERE = ['r1', 'r2', 'r3', 'r4', 'r5'];
const lumina = (chei, bg = '#fde68a') => cu(TEXT, chei, { lumina: true, bg });
const DEFINITIE = [
  { k: 'def', w: 'Fragmentul descriptiv ne arată cum arată:', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 60 },
  { k: 'd1', e: '🏡', l: 'un loc', x: 90, y: 200, m: 70 },
  { k: 'd2', e: '🐈', l: 'o ființă', x: 236, y: 200, m: 70 },
  { k: 'd3', e: '🪣', l: 'un obiect', x: 382, y: 200, m: 70 },
  { k: 'd4', e: '🌧️', l: 'un fenomen al naturii', x: 528, y: 200, m: 70 },
  { k: 'd5', w: 'Acțiunea se oprește, ca într-o fotografie.', box: true, m: 20, x: 312, y: 340 },
];
const FELURI = [
  { k: 'f1', e: '🏡', x: 170, y: 100, m: 90 },
  { k: 'f2', w: 'tablou: un loc', box: true, bg: '#bbf7d0', m: 24, x: 170, y: 230 },
  { k: 'f3', e: '🐈', x: 454, y: 100, m: 90 },
  { k: 'f4', w: 'portret: o ființă', box: true, bg: '#fbcfe8', m: 24, x: 454, y: 230 },
];
const INSUSIRI = [
  ['mare', '#fde68a'], ['coapte', '#fecaca'], ['veche', '#e2e8f0'], ['rece', '#bfdbfe'],
  ['tărcată', '#fde68a'], ['verzi', '#bbf7d0'], ['de lemn', '#fed7aa'], ['plină de culori', '#fbcfe8'],
].map(([w, bg], i) => ({ k: `i${i}`, w, box: true, bg, m: 24, x: 160 + (i % 2) * 304, y: 60 + Math.floor(i / 2) * 90 }));
const COMPARATII = [
  { k: 'h1', w: 'ce comparăm', m: 20, c: '#fde68a', x: 120, y: 50 },
  { k: 'h2', w: 'cuvântul', m: 20, c: '#fde68a', x: 312, y: 50 },
  { k: 'h3', w: 'cu ce seamănă', m: 20, c: '#fde68a', x: 504, y: 50 },
  ...[['roșiile luceau', 'ca', 'niște mărgele'], ['apă rece', 'ca', 'gheața'], ['ochi verzi', 'precum', 'iarba']].flatMap(([a, b, c], i) => [
    { k: `ca${i}`, w: a, box: true, m: 20, x: 120, y: 130 + i * 90 },
    { k: `cb${i}`, w: b, box: true, bg: '#fde68a', m: 22, x: 312, y: 130 + i * 90 },
    { k: `cc${i}`, w: c, box: true, bg: '#bfdbfe', m: 20, x: 504, y: 130 + i * 90 },
  ]),
];
const VERBE = [
  { k: 'v1', w: 'povestire: fapte', m: 22, c: '#fde68a', x: 170, y: 50 },
  { k: 'v2', w: 'descriere: stări', m: 22, c: '#fde68a', x: 454, y: 50 },
  ...['a ajuns', 'a luat', 'a început'].map((w, i) => ({ k: `vf${i}`, w, box: true, bg: '#bfdbfe', m: 24, x: 170, y: 130 + i * 80 })),
  ...['era', 'luceau', 'dormea'].map((w, i) => ({ k: `vs${i}`, w, box: true, bg: '#bbf7d0', m: 24, x: 454, y: 130 + i * 80 })),
];
const IARNA = [
  { k: 'titlu', w: 'Dimineață de iarnă', x: 312, y: 40, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['w0', 'Afară, totul era alb și liniștit.'],
    ['w1', 'Acoperișurile purtau căciuli groase de zăpadă.'],
    ['w2', 'Sub streașină atârnau țurțuri ca niște lumânări de gheață.'],
    ['w3', 'Pe gard stătea un vrăbioi zbârlit, ca un ghem de lână.'],
  ], 110, { m: 17 }, 62),
];
const ORDINI = coloanaCuv([
  ['o1', 'de la întreg la amănunte'],
  ['o2', 'de sus în jos'],
  ['o3', 'de aproape spre departe'],
  ['o4', 'fără să sărim încoace și încolo'],
], 80, { m: 24, bg: '#e0f2fe' }, 78);
const DESEN = [
  { k: 'ds0', w: 'Ce desenăm și unde?', m: 24, c: '#fde68a', x: 312, y: 40 },
  ...coloanaCuv([
    ['ds1', '🌻 lângă gard: florile-soarelui'],
    ['ds2', '🍅 pe straturi: roșiile coapte'],
    ['ds3', '⛲ în mijloc: fântâna veche'],
    ['ds4', '🐈 pe bancă: pisica tărcată, ochi verzi'],
  ], 110, { m: 20 }, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja că o poveste are întâmplări. Azi învățăm pe larg cum recunoaștem locurile în care povestea se oprește și ne arată cum arată lucrurile.' },
  { c: 'C', poza: 'gandeste', t: 'Ca atunci când un film se oprește pe o imagine frumoasă?' },
  { c: 'B', poza: 'arata', t: 'Exact! Ascultă un text scris de mine, Grădina bunicii. Vara trecută, Irina a ajuns la bunica, într-un sat de munte. Grădina din spatele casei era mare și plină de culori.', s: { obiecte: lumina(['r0', 'r1']) } },
  { c: 'B', poza: 'arata', t: 'Lângă gard, florile-soarelui își întorceau fețele spre soare. Pe straturi, roșiile coapte luceau ca niște mărgele. În mijloc era o fântână veche, cu apă rece ca gheața.', s: { obiecte: lumina(['r2', 'r3', 'r4']) } },
  { c: 'B', poza: 'arata', t: 'Pe banca de lemn dormea o pisică tărcată, cu ochi verzi. Irina a luat stropitoarea și a început să ude florile.', s: { obiecte: lumina(['r5', 'r6']) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul și ultimul rând ne spun ce fac personajele: Irina a ajuns, Irina a luat stropitoarea. Aici povestitorul povestește, iar acțiunea merge înainte.', s: { obiecte: lumina(['r0', 'r6'], '#bfdbfe') } },
  { c: 'B', poza: 'arata', t: 'În rândurile din mijloc nu se întâmplă nimic nou. Acțiunea se oprește, iar scriitorul ne arată grădina. Această bucată de text este un fragment descriptiv.', s: { obiecte: lumina(DESCRIERE) } },
  { c: 'B', poza: 'arata', t: 'Iată definiția. Fragmentul descriptiv este partea dintr-un text în care aflăm cum arată un loc, o ființă, un obiect sau un fenomen al naturii. Acțiunea se oprește, ca într-o fotografie.', s: { obiecte: DEFINITIE } },
  { c: 'B', q: { text: 'Ce ne arată mai ales fragmentul din Grădina bunicii?', rostit: null, var: ['un loc', 'o întâmplare', 'o rețetă'], corect: 'un loc', bine: 'Corect! Ne arată grădina, cu tot ce se află în ea. Este descrierea unui loc.', rau: 'Rândurile din mijloc nu spun ce face cineva. Ne arată grădina, adică un loc.' }, s: { obiecte: lumina(DESCRIERE) } },
  { c: 'B', poza: 'arata', t: 'Când scriitorul descrie un loc, fragmentul se numește tablou. Când descrie o ființă, îl numim portret. În grădina bunicii avem și un mic portret: pisica tărcată.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Cum recunoaștem un fragment descriptiv? Primul semn: are multe cuvinte care arată însușiri, adică arată cum sunt lucrurile. Mare, coapte, veche, rece, tărcată, verzi.', s: { obiecte: INSUSIRI } },
  { c: 'B', q: { text: 'Ce însușiri are pisica din grădină?', rostit: null, var: ['tărcată, cu ochi verzi', 'neagră, cu ochi galbeni', 'albă și grasă'], corect: 'tărcată, cu ochi verzi', bine: 'Bravo! Tărcată ne spune culoarea blănii, iar ochii verzi îi vedem parcă și noi.', rau: 'Al șaselea rând: o pisică tărcată, cu ochi verzi.' }, s: { obiecte: lumina('r5') } },
  { c: 'B', poza: 'arata', t: 'Al doilea semn: comparațiile. Comparația leagă două lucruri care se aseamănă, cu ajutorul cuvântului ca. Roșiile luceau ca niște mărgele. Uneori folosim și precum sau asemenea: ochi verzi precum iarba.', s: { obiecte: COMPARATII } },
  { c: 'B', q: { text: 'Cu ce este comparată apa din fântână?', rostit: null, var: ['cu gheața', 'cu mărgelele', 'cu soarele'], corect: 'cu gheața', bine: 'Corect! Apă rece ca gheața: simțim parcă frigul în palme.', rau: 'Al cincilea rând: o fântână veche, cu apă rece ca gheața.' }, s: { obiecte: lumina('r4') } },
  { c: 'B', poza: 'arata', t: 'Al treilea semn: verbele. În povestire, verbele arată fapte: a ajuns, a luat. În descriere, ele arată cum stau lucrurile: era, luceau, dormea.', s: { obiecte: VERBE } },
  { c: 'B', poza: 'arata', t: 'Și încă ceva: florile-soarelui își întorceau fețele. Florile nu au fețe ca oamenii! Scriitorul le dă însușiri și fapte de om, ca să le vedem mai viu. Acest procedeu se numește personificare.', s: { obiecte: lumina('r2', '#fbcfe8') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Ascultă: Dimineață de iarnă. Afară, totul era alb și liniștit. Acoperișurile purtau căciuli groase de zăpadă. Sub streașină atârnau țurțuri ca niște lumânări de gheață. Pe gard stătea un vrăbioi zbârlit, ca un ghem de lână.', s: { obiecte: IARNA } },
  { c: 'B', poza: 'gandeste', t: 'Spune-mi tu: ce se descrie aici și ce comparații găsești?' },
  { c: 'C', poza: 'gandeste', t: 'Se descrie o dimineață de iarnă. Comparația este: acoperișurile purtau căciuli de zăpadă.' },
  { c: 'B', poza: 'arata', t: 'Prima parte e corectă! Dar căciulile de zăpadă nu sunt o comparație, pentru că lipsește cuvântul ca. Acolo acoperișurile poartă căciuli, ca oamenii: e o personificare. Comparațiile sunt țurțurii ca niște lumânări și vrăbioiul ca un ghem de lână.', s: { obiecte: cu(IARNA, ['w2', 'w3'], { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', q: { text: 'În ce ordine merge descrierea din Dimineață de iarnă?', rostit: null, var: ['de la întreg la amănunte', 'de la amănunte la întreg', 'la întâmplare'], corect: 'de la întreg la amănunte', bine: 'Bravo! Întâi tot peisajul alb, apoi acoperișurile, apoi țurțurii, iar la sfârșit un vrăbioi mic.', rau: 'Începe cu totul alb de afară, apoi coboară la acoperișuri, țurțuri și un vrăbioi mic. Merge de la întreg la amănunte.' }, s: { obiecte: IARNA } },
  { c: 'B', poza: 'arata', t: 'O descriere bună are ordine, ca o cameră de filmat. Poate merge de la întreg la amănunte, de sus în jos sau de aproape spre departe. Important este să nu sărim încoace și încolo.', s: { obiecte: ORDINI } },
  { c: 'B', q: { text: 'Acoperișurile purtau căciuli groase de zăpadă. Care cuvânt arată o însușire?', rostit: null, var: ['groase', 'purtau', 'zăpadă'], corect: 'groase', bine: 'Corect! Groase ne arată cum sunt căciulile de zăpadă.', rau: 'Purtau arată o stare, zăpadă denumește ceva. Groase arată cum sunt căciulile.' }, s: { obiecte: cu(IARNA, 'w1', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu orice propoziție cu o însușire este descriere. Băiatul grăbit a deschis poarta. Aici se întâmplă ceva, băiatul a deschis poarta. Este povestire.', s: { obiecte: [{ k: 'cp1', e: '🚪', m: 90, x: 312, y: 100 }, { k: 'cp2', w: 'Băiatul grăbit a deschis poarta.', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 250 }] } },
  { c: 'B', q: { text: 'Care propoziție descrie?', rostit: null, var: ['Cerul era cenușiu și jos.', 'Fata veselă a fugit acasă.'], corect: 'Cerul era cenușiu și jos.', bine: 'Bravo! Aflăm cum arăta cerul. Nu face nimeni nimic.', rau: 'Fata a fugit acasă este o faptă, deci povestire. Cerul era cenușiu ne arată cum arăta cerul.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cuvântul ca nu înseamnă mereu comparație. În propoziția: Am udat florile ca să crească, nu comparăm nimic. Comparația are nevoie de două lucruri care se aseamănă.', s: { obiecte: [{ k: 'cp1', e: '🌱', m: 90, x: 312, y: 100 }, { k: 'cp2', w: 'Am udat florile ca să crească.', box: true, bg: '#fde68a', m: 22, x: 312, y: 250 }] } },
  { c: 'B', q: { text: 'Unde avem o comparație?', rostit: null, var: ['verzi ca iarba', 'ca să crească', 'foarte verzi'], corect: 'verzi ca iarba', bine: 'Corect! Culoarea seamănă cu a ierbii. Ca să crească arată de ce facem ceva.', rau: 'Comparația leagă două lucruri asemănătoare: verzi ca iarba.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: descrierea din poveste nu este text informativ. Textul informativ spune fapte adevărate despre toate pisicile. Descrierea ne arată o pisică anume, așa cum o vede scriitorul.', s: { obiecte: [{ k: 'cp1', e: '🐈', m: 90, x: 312, y: 100 }, { k: 'cp2', w: 'Pisicile văd bine pe întuneric.', box: true, bg: '#e0f2fe', m: 22, x: 312, y: 250 }] } },
  { c: 'B', q: { text: 'Pisicile au mustăți lungi, cu care simt ce e în jur. Ce fel de text este?', rostit: null, var: ['text informativ', 'fragment descriptiv'], corect: 'text informativ', bine: 'Bravo! Este un fapt adevărat despre toate pisicile, nu o pisică dintr-o poveste.', rau: 'Aflăm ceva valabil pentru toate pisicile. Acesta este un text informativ.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Un fragment descriptiv se poate ilustra. Înainte să desenezi, faci o listă: ce apare, unde stă și ce culori are. Uite lista pentru Grădina bunicii.', s: { obiecte: DESEN } },
  { c: 'B', q: { text: 'Unde desenezi fântâna?', rostit: null, var: ['în mijloc', 'lângă gard', 'pe bancă'], corect: 'în mijloc', bine: 'Corect! Textul spune: În mijloc era o fântână veche.', rau: 'Textul spune: În mijloc era o fântână veche. Lângă gard sunt florile, pe bancă e pisica.' }, s: { obiecte: cu(DESEN, 'ds3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum scrie tu un fragment descriptiv. Gândește-te la curtea școlii, într-o zi de toamnă. Arată întâi întregul, apoi amănuntele.', s: { obiecte: [{ k: 'sc', e: '🏫🍂', m: 110, x: 312, y: 180 }] } },
  { c: 'C', poza: 'bucuros', t: 'Curtea școlii era plină de frunze aurii. Lângă poartă stătea un castan bătrân, ca un paznic. Pe bancă, o vrabie mică își scutura penele.' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Ai început cu întregul, curtea, apoi ai arătat amănuntele. Ai însușiri: aurii, bătrân, mică. Și ai o comparație: castanul ca un paznic.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce este fragmentul descriptiv.', s: { obiecte: [], card: { titlu: '⭐ Fragmentul descriptiv', randuri: ['Arată cum arată un loc, o ființă sau un obiect.', 'Acțiunea se oprește, ca într-o fotografie.', 'Are însușiri și comparații: rece ca gheața.', 'Verbele arată stări: era, stătea, dormea.', 'Merge în ordine: de la întreg la amănunte.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fragmentul descriptiv ne arată cum arată un loc, o ființă sau un obiect.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce ne arată un fragment descriptiv?', null, 'cum arată ceva', ['ce s-a întâmplat', 'cine a scris textul']),
    b('Care propoziție descrie?', null, 'Lacul era liniștit.', ['Mihai a sărit în apă.', 'Mama a gătit supă.']),
    b('Câinele era mare ca un urs. Ce găsim aici?', null, 'o comparație', ['un dialog', 'o întrebare'], 'Cuvântul ca leagă două lucruri care se aseamănă.'),
    // mediu
    e('Cum se numește descrierea unui loc?', null, 'tablou', ['portret', 'dialog'], 'Locul se descrie într-un tablou, ființa într-un portret.'),
    e('Ce arată mai ales verbele dintr-o descriere?', null, 'cum stau lucrurile', ['fapte noi', 'vorbele personajelor'], 'În descriere, verbele arată stări: era, stătea.'),
    e('Unde avem o comparație?', null, 'alb ca laptele', ['ca să plece', 'foarte alb'], 'Comparația leagă două lucruri asemănătoare.'),
    // de gândire
    e('Luna își plimba lumina pe acoperișuri. Ce a făcut scriitorul?', null, 'i-a dat fapte de om', ['a comparat-o', 'a povestit o faptă'], 'Luna nu se plimbă ca oamenii: scriitorul a personificat-o.'),
    e('Întâi ochii pisicii, apoi casa, apoi mustața, apoi grădina. Ce nu e bine?', null, 'ordinea', ['culorile', 'titlul'], 'O descriere bună merge în ordine, fără să sară încoace și încolo.'),
  ];
}
