// Muzică și mișcare, clasa a III-a (varianta Completă): Folclorul copiilor și colindele – culegătorii de folclor (Béla Bartók);
// trăsăturile folclorului (anonim, oral, colectiv) și variantele; speciile folclorului copiilor (numărători: Ala, bala,
// portocala; frământări de limbă: Șase sași în șase saci; cântece-joc: Melc, melc, codobelc); calendarul obiceiurilor de iarnă
// (Ajunul Crăciunului, Steaua până la Bobotează, Plugușorul în ajunul Anului Nou, Sorcova pe întâi ianuarie); colindul cu refren
// (Florile dalbe, Leru-i ler, Trei păstori: Raza soarelui, floarea soarelui) cântat pe roluri: vătaful și ceata; urătura scandată
// pe timpi (Aho, aho, copii și frați); capcane: colind sau urătură, O, brad frumos nu e colind popular românesc, zilele
// obiceiurilor, variantele nu sunt greșeli; aplicăm: jocurile cu măști (Capra, Ursul), o urătură a clasei cu versuri originale,
// rolurile cetei, colindatul doar cu un adult. Doar titluri și începuturi populare. Profesor: Noti.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-folclor-colinde-complet', baza: 'cl3-muzica-folclor-colinde', titlu: 'Frământări, colinde cu refren și urături', icon: '🔔', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['3-muzica-folclor-colinde'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecaca';
const MOV = '#e9d5ff';
const cart = (k, w, x, y, bg, m = 24) => ({ k, w, box: true, m, x, y, ...(bg ? { bg } : {}) });

// Calendarul obiceiurilor de iarnă.
const CAL = [['z1', '24 decembrie, Ajunul: colindele', GALBEN], ['z2', '25 decembrie – 6 ianuarie: Steaua', ALBASTRU], ['z3', '31 decembrie, seara: Plugușorul', VERDE], ['z4', '1 ianuarie, dimineața: Sorcova', ROZ]];
const calendar = (lum) => coloanaCuv(CAL.map(([k, w]) => [k, w]), 80, { m: 22 }, 80).map((o, i) => ({ ...o, bg: CAL[i][2], ...(lum === o.k ? { lumina: true } : {}) }));
// Urătura scandată pe timpi: câte două silabe pe un timp.
const ATIMPI = ['A-ho,', 'a-ho,', 'co-pii', 'și frați!'];
const aho = (lum = []) => ATIMPI.flatMap((w, i) => [
  { k: `a${i}`, w, box: true, m: 28, bg: lum.includes(i) ? GALBEN : '#ffffff', x: 96 + i * 144, y: 140 },
  { k: `ap${i}`, e: '👏', m: 44, l: String(i + 1), x: 96 + i * 144, y: 240 },
]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi deschidem din nou lada cu comori a folclorului, dar o cercetăm ca niște culegători de folclor: aflăm ce este folclorul, ce feluri de creații are și când se cântă fiecare.', s: { obiecte: [{ k: 'lada', e: '🧰', m: 110, x: 230, y: 170 }, { k: 'caiet', e: '📒', m: 90, x: 400, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Culegători? Adică cei care culeg mere?' },
  { c: 'B', poza: 'bucuros', t: 'Aproape! Culegătorii de folclor adună cântece. Merg prin sate, îi ascultă pe bătrâni, apoi scriu sau înregistrează cântecele, ca să nu se piardă. Compozitorul Béla Bartók, de exemplu, a cules mii de melodii românești.', s: { obiecte: [{ k: 'bunic', e: '👴', m: 90, x: 180, y: 160 }, { k: 'mic', e: '🎙️', m: 80, x: 330, y: 160 }, { k: 'caiet', e: '📒', m: 80, x: 460, y: 160 }] } },
  { c: 'B', q: { text: 'Ce face un culegător de folclor?', var: ['adună cântece populare', 'compune colinde noi', 'vinde instrumente'], corect: 'adună cântece populare', bine: 'Corect! El ascultă, scrie și înregistrează cântecele populare, ca să le păstreze.', rau: 'Culegătorul de folclor nu compune: el adună cântecele populare, le scrie și le înregistrează, ca să nu se piardă.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Folclorul este creația poporului: cântece, jocuri, povești și obiceiuri. Are câteva trăsături. Este anonim, adică nu știm cine l-a creat. Este oral, adică s-a transmis din gură în gură. Și este colectiv, pentru că fiecare generație l-a șlefuit puțin.', s: { obiecte: [cart('tr1', 'anonim: autorul nu se știe', 312, 100, GALBEN, 26), cart('tr2', 'oral: din gură în gură', 312, 185, ALBASTRU, 26), cart('tr3', 'colectiv: creat de mulți', 312, 270, VERDE, 26)] } },
  { c: 'B', poza: 'arata', t: 'De aceea, același cântec popular are variante. În satul bunicii, un colind poate avea alte cuvinte sau altă melodie decât la tine în oraș. Nicio variantă nu e greșită: toate sunt comori.', s: { obiecte: [{ k: 'sat1', e: '🏡', m: 80, x: 170, y: 150, l: 'varianta 1' }, { k: 'sat2', e: '🏘️', m: 80, x: 454, y: 150, l: 'varianta 2' }, cart('var', 'același colind, mai multe variante', 312, 300, MOV, 24)] } },
  { c: 'B', q: { text: 'Folclorul se numește oral pentru că...', var: ['se învață ascultând', 'e scris în cărți', 'se cântă dimineața'], corect: 'se învață ascultând', bine: 'Corect! Oamenii l-au învățat ascultând, nu citind, și l-au dat mai departe vorbind și cântând.', rau: 'Oral înseamnă rostit. Folclorul s-a transmis din gură în gură, de la bunici la nepoți.' } },
  { c: 'B', poza: 'arata', t: 'Folclorul copiilor are mai multe specii. Numărătorile aleg cine începe jocul, ca Ala, bala, portocala. Frământările de limbă, ca Șase sași în șase saci, ne antrenează rostirea. Cântecele-joc, ca Melc, melc, codobelc, se cântă și se mimează.', s: { obiecte: coloanaCuv([['sp1', '👉 numărătoarea: Ala, bala, portocala'], ['sp2', '👅 frământarea: Șase sași în șase saci'], ['sp3', '🐌 cântecul-joc: Melc, melc, codobelc'], ['sp4', '🌙 cântecul de leagăn: nani, nani']], 70, { m: 22, bg: '#fffbea' }, 80) } },
  { c: 'B', q: { text: 'La ce folosește o numărătoare?', var: ['alege cine începe jocul', 'adoarme copilul', 'urează gazdelor'], corect: 'alege cine începe jocul', bine: 'Corect! Numărătoarea alege, cuvânt cu cuvânt, cine începe sau cine iese din joc.', rau: 'Cântecul de leagăn adoarme copilul, urătura urează gazdelor. Numărătoarea alege cine începe jocul.' } },
  { c: 'B', poza: 'arata', t: 'Obiceiurile de iarnă au fiecare ziua lor. Pe douăzeci și patru decembrie, în Ajunul Crăciunului, se colindă. De Crăciun până la Bobotează, copiii merg cu Steaua. În seara de Anul Nou se spune Plugușorul, iar pe întâi ianuarie dimineața se merge cu Sorcova.', s: { obiecte: calendar() } },
  { c: 'B', poza: 'arata', t: 'Colindul are versuri cântate și, de multe ori, un refren scurt, repetat după fiecare vers. Florile dalbe, Leru-i ler sau Raza soarelui, floarea soarelui sunt refrene vechi. Refrenul îi ajută pe colindători să cânte toți împreună.', s: { obiecte: rand([['rf1', '🌸', 'Florile dalbe'], ['rf2', '🔔', 'Leru-i ler'], ['rf3', '☀️', 'Raza soarelui']], 170, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Unele colinde vorbesc despre nașterea lui Iisus. Altele, foarte vechi, vorbesc despre gospodari, păstori, cerbi sau pomi înfloriți și le urează gazdelor un an bogat.', s: { obiecte: rand([['tm1', '⭐', 'Nașterea'], ['tm2', '🐑', 'păstori'], ['tm3', '🦌', 'cerbi'], ['tm4', '🌳', 'pomi înfloriți']], 170, { m: 70 }) } },
  { c: 'B', q: { text: 'Care dintre acestea este un refren de colind?', var: ['Leru-i ler', 'Ala, bala', 'Șase sași'], corect: 'Leru-i ler', bine: 'Corect! Leru-i ler se repetă printre versurile colindului. Celelalte sunt din folclorul copiilor.', rau: 'Ala, bala este o numărătoare, iar Șase sași este o frământare de limbă. Leru-i ler este refren de colind.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Urătura nu se cântă, se spune ritmat, pe timpi egali. Hai s-o scandăm: A-ho, a-ho, co-pii și frați! Batem din palme pe timpi, câte o bătaie la două silabe.', s: { obiecte: aho() } },
  { c: 'C', poza: 'bucuros', t: 'A, ho, a, ho, co, pii, și, frați! Am bătut de opt ori, câte o dată pe fiecare silabă.' },
  { c: 'B', poza: 'arata', t: 'Ai bătut ritmul silabelor, nu timpii. La urătură batem timpii, câte o bătaie la două silabe. Sunt patru bătăi, iar vocea apasă pe fiecare: A-ho, a-ho, co-pii, și frați!', s: { obiecte: aho([0, 1, 2, 3]) } },
  { c: 'B', q: { text: 'Câte bătăi de timp au cuvintele A-ho, a-ho, co-pii și frați?', var: ['patru', 'opt', 'două'], corect: 'patru', bine: 'Corect! Opt silabe, câte două pe un timp: patru bătăi.', rau: 'Sunt opt silabe, dar câte două stau pe același timp. Deci sunt patru bătăi.' } },
  { c: 'B', poza: 'arata', t: 'Acum un colind cu refren, cântat pe roluri. Vătaful, conducătorul cetei, cântă versul, iar toată ceata răspunde cu refrenul. În Trei păstori, vătaful cântă: Trei păstori se întâlniră. Ceata răspunde: Raza soarelui, floarea soarelui.', s: { obiecte: [cart('vt', '🙋 vătaful: Trei păstori se întâlniră,', 312, 120, GALBEN, 24), cart('ct', '🧑‍🤝‍🧑 ceata: Raza soarelui, floarea soarelui', 312, 230, ALBASTRU, 24)] } },
  { c: 'B', q: { text: 'La colindul cântat pe roluri, cine cântă refrenul?', var: ['toată ceata', 'doar vătaful', 'gazda'], corect: 'toată ceata', bine: 'Corect! Vătaful cântă versul, iar ceata răspunde toată odată cu refrenul.', rau: 'Vătaful cântă versul. Refrenul îl cântă toată ceata, împreună.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: colind sau urătură? Colindul se cântă, are melodie. Urătura se spune tare și ritmat, fără melodie. Plugușorul și Sorcova sunt urături, chiar dacă le spunem tot de sărbători.', s: { obiecte: [cart('cu1', '🎵 colindul: se cântă', 312, 120, GALBEN, 28), cart('cu2', '📣 urătura: se spune ritmat', 312, 230, VERDE, 28)] } },
  { c: 'B', q: { text: 'Sorcova, vesela, să trăiți, să înfloriți! Este...', var: ['o urătură', 'un colind', 'o numărătoare'], corect: 'o urătură', bine: 'Corect! Sorcova se spune ritmat, fără melodie, deci este o urătură.', rau: 'Sorcova nu se cântă, ci se spune ritmat, cu urări pentru gazde. Este o urătură.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu orice cântec de iarnă e colind popular. O, brad frumos, de pildă, a venit din Germania și are versuri scrise de un autor cunoscut. E un cântec frumos, dar nu face parte din folclorul nostru.', s: { obiecte: [{ k: 'brad', e: '🎄', m: 110, x: 312, y: 150 }, cart('cb', 'cântec de iarnă ≠ colind popular', 312, 300, ROZ, 24)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: zilele obiceiurilor. Plugușorul nu se spune de Crăciun, ci în ajunul Anului Nou. Sorcova se face pe întâi ianuarie, dimineața, nu seara.', s: { obiecte: calendar('z4') } },
  { c: 'B', q: { text: 'Când se merge cu Sorcova?', var: ['pe întâi ianuarie', 'în Ajunul Crăciunului', 'de Paști'], corect: 'pe întâi ianuarie', bine: 'Corect! Pe întâi ianuarie, dimineața, copiii ating ușor gazdele cu sorcova și le urează.', rau: 'Colindele se cântă în Ajunul Crăciunului. Cu Sorcova se merge pe întâi ianuarie, dimineața.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: variantele. Dacă bunica ta cântă un colind altfel decât în carte, nu o corecta. Varianta ei e o comoară a satului ei. Mai bine o rogi să ți-l cânte și îl înveți de la ea.', s: { obiecte: [{ k: 'buni', e: '👵', m: 100, x: 220, y: 170 }, { k: 'nep', e: '🧒', m: 90, x: 410, y: 180 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'De Anul Nou, mai ales în Moldova, cetele merg și cu Capra sau cu Ursul. Un tânăr poartă o mască de capră care clămpănește din bot, sau o blană de urs, și joacă pe ritmul tobelor și al fluierelor. Sunt jocuri cu măști, vechi de sute de ani.', s: { obiecte: rand([['cap', '🐐', 'Capra'], ['urs', '🐻', 'Ursul'], ['tob', '🥁', 'tobele']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Acum compunem urătura clasei, cu versuri noi, spuse pe timpi. Păstrăm începutul vechi, Aho, aho, și adăugăm versurile noastre: Aho, aho, clasa noastră vă urează la fereastră: sănătate, spor la carte, anul nou cu bune toate! Și toți strigă: Hăi, hăi!', s: { obiecte: [{ k: 'clopot', e: '🔔', m: 60, x: 560, y: 60 }], creta: ['Aho, aho, clasa noastră', 'Vă urează la fereastră:', 'Sănătate, spor la carte,', 'Anul nou cu bune toate!', 'Hăi, hăi!'], cretaY: 70 } },
  { c: 'B', q: { text: 'Ce strigă toată ceata la finalul urăturii?', var: ['Hăi, hăi!', 'Leru-i ler', 'Florile dalbe'], corect: 'Hăi, hăi!', bine: 'Corect! Hăi, hăi! se strigă la urătură, ca la Plugușor. Leru-i ler și Florile dalbe sunt refrene de colind.', rau: 'Leru-i ler și Florile dalbe sunt refrene de colind, care se cântă. La urătură toți strigă: Hăi, hăi!' } },
  { c: 'B', poza: 'arata', t: 'Ne organizăm ca o ceată. Vătaful spune urătura, iar ceilalți strigă Hăi, hăi! la sfârșit de strofă. Un copil sună clopoțeii, altul imită buhaiul cu vocea, jos și mormăit. Pocnetul de bici îl înlocuim cu bătăi din palme, ca să nu rănim pe nimeni.', s: { obiecte: rand([['r1', '🙋', 'vătaful'], ['r2', '🔔', 'clopoțeii'], ['r3', '🐂', 'buhaiul, cu vocea'], ['r4', '👏', 'palme, nu bici']], 170, { m: 70 }), creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Pot să fiu eu vătaful? Știu deja versurile pe de rost!' },
  { c: 'B', poza: 'bucuros', t: 'Sigur că poți! Și nu uita: mergem cu urătura doar împreună cu un adult, doar la vecinii cunoscuți, și mulțumim frumos pentru colaci și mere.', s: { obiecte: rand([['ad', '🤝', 'cu un adult'], ['cas', '🏡', 'vecini cunoscuți'], ['mul', '🙏', 'mulțumim']], 170, { m: 80 }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am găsit azi în lada cu comori.', s: { obiecte: [], card: { titlu: '⭐ Folclorul și obiceiurile de iarnă', randuri: ['Folclorul este anonim, oral și colectiv, cu multe variante', 'Folclorul copiilor: numărători, frământări, cântece-joc, cântece de leagăn', 'Colindul se cântă, adesea cu refren după fiecare vers', 'Urătura se spune ritmat: Plugușorul la Anul Nou, Sorcova pe întâi ianuarie', 'Mergem la colindat doar cu un adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor) => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Folclorul este anonim. Asta înseamnă că...', null, 'autorul nu se știe', ['e foarte nou', 'are autor cunoscut'], 'Anonim înseamnă fără un autor cunoscut.'),
    e('Șase sași în șase saci este...', null, 'o frământare de limbă', ['o numărătoare', 'un colind'], 'Frământările de limbă sunt greu de rostit repede și ne antrenează limba.'),
    e('Leru-i ler este...', null, 'un refren de colind', ['o numărătoare', 'o urătură'], 'Refrenul se repetă printre versurile colindului.'),
    // mediu
    e('Copiii merg cu Steaua de Crăciun până la...', null, 'Bobotează', ['Paști', 'Florii'], 'Steaua se poartă în zilele dintre Crăciun și Bobotează.'),
    e('Același colind are alte cuvinte în alt sat. Aceasta este...', null, 'o variantă', ['o greșeală', 'o urătură'], 'Folclorul se transmite din gură în gură, de aceea are variante.'),
    e('A-ho, a-ho, co-pii și frați. Câte bătăi de timp sunt?', null, 'patru', ['opt', 'șase'], 'Câte două silabe stau pe același timp.'),
    // de gândire
    e('Sorcova, vesela se spune ritmat, fără melodie. Este...', null, 'o urătură', ['un colind', 'un cântec de leagăn'], 'Colindul se cântă. Urătura se spune ritmat.'),
    e('O, brad frumos este...', null, 'un cântec german', ['un colind popular românesc', 'o urătură'], 'Are versuri scrise de un autor cunoscut, deci nu e folclor românesc.'),
  ];
}
