// Educație fizică, clasa a III-a (varianta Completă): călirea organismului în siguranță, cu acordul părinților
// (definiția; regulile: treptat, zilnic, cu măsură); mișcarea zilnică în aer liber, soarele cu protecție, apa de băut,
// somnul (calculul orelor) și alimentația; cum își păstrează corpul căldura (transpirația), echiparea în straturi și
// temperatura de afară (calcul de diferență); capcane (haine ude la frig, prea gros sau prea subțire, căciula uitată,
// semnalele frigului și ale căldurii; fără băi reci); aplicăm: echiparea pentru săniuș și pentru o drumeție vara. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-calirea-organismului-complet', baza: 'cl3-sport-calirea-organismului', titlu: 'Călirea organismului și echiparea după vreme', icon: '🌦️', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-calirea-organismului'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const PRIETENI = rand([['aer', '🌬️', 'aerul'], ['soare', '☀️', 'soarele'], ['apa', '💧', 'apa de băut']], 110, { m: 80 });
const SIGUR = [
  et('da0', 'DA', 170, 60, '#bbf7d0', 28),
  ...coloanaCuv([['da1', 'mișcare afară'], ['da2', 'haine după vreme'], ['da3', 'somn și mâncare bună']], 130, { m: 21, bg: '#bbf7d0' }, 70, 170),
  et('nu0', 'NU', 454, 60, '#fecdd3', 28),
  ...coloanaCuv([['nu1', 'băi în apă rece'], ['nu2', 'ieșit ud la frig'], ['nu3', 'joacă în zăpadă, desculț']], 130, { m: 21, bg: '#fecdd3' }, 70, 454),
  et('par', 'Totul, cu acordul părinților.', 312, 355, '#fef9c3', 22),
];
const DEF = [
  et('d1', 'Călirea organismului:', 312, 60, '#ffffff', 24),
  et('d2', 'obișnuim treptat corpul cu frigul, căldura, vântul', 312, 125, '#fde68a', 20),
  ...rand([['v1', '❄️', 'frig'], ['v2', '🔥', 'căldură'], ['v3', '💨', 'vânt']], 260, { m: 76 }),
];
const REGULI = coloanaCuv([['g1', 'treptat: puțin câte puțin'], ['g2', 'zilnic: fără pauze lungi'], ['g3', 'cu măsură: fără să exagerăm'], ['g4', 'cu acordul părinților']], 80, { m: 23, bg: '#bfdbfe' }, 80);
const AER = [
  ...rand([['a1', '🚶', 'plimbări'], ['a2', '🛝', 'joacă în parc'], ['a3', '🛷', 'săniuș'], ['a4', '🏃', 'alergare ușoară']], 140, { m: 66 }),
  et('a5', 'cel puțin o oră de mișcare pe zi', 312, 300, '#bbf7d0', 24),
];
const SOARE = [
  { k: 's1', e: '🌅', l: 'dimineața: da', m: 76, x: 130, y: 130 },
  { k: 's2', e: '☀️', l: 'la amiază: umbră', m: 76, x: 312, y: 130 },
  { k: 's3', e: '🌇', l: 'după-amiaza târziu: da', m: 76, x: 494, y: 130 },
  et('s4', 'pălărie sau șapcă, cremă puse de un adult', 312, 300, '#fde68a', 21),
];
const APA = [
  { k: 'sticla', e: '💧', m: 90, x: 312, y: 90 },
  ...coloanaCuv([['w1', 'bem apă înainte, în timpul și după joacă'], ['w2', 'după sport: ne spălăm și ne uscăm bine'], ['w3', 'ne schimbăm în haine uscate']], 190, { m: 20, bg: '#bfdbfe' }, 70),
];
const SOMN = [{ k: 'luna', e: '🌙', m: 80, x: 200, y: 90 }, { k: 'pat', e: '🛏️', m: 80, x: 424, y: 90 }];
const MANCARE = [
  ...rand([['h1', '🥣', 'micul dejun'], ['h2', '🍎', 'fructe'], ['h3', '🥕', 'legume'], ['h4', '🍬', 'dulciuri: rar']], 150, { m: 66 }),
  et('h5', 'mâncarea este combustibilul corpului', 312, 300, '#fef9c3', 22),
];
const TRANSP = [
  { k: 'fuga', e: '🏃', l: 'alergăm: ne încălzim', m: 80, x: 130, y: 140 },
  { k: 'pic', e: '💦', l: 'transpirăm', m: 80, x: 312, y: 140 },
  { k: 'rece', e: '🥶', l: 'haine ude la frig: ne e frig', m: 80, x: 494, y: 140 },
  et('tr', 'Transpirația care se usucă ne răcorește.', 312, 310, '#fef9c3', 22),
];
const STRATURI = [
  { k: 'ceapa', e: '🧅', m: 60, x: 560, y: 360 },
  et('st3', 'deasupra: geaca oprește vântul și ploaia', 312, 100, '#bfdbfe', 21),
  et('st2', 'la mijloc: puloverul ține de cald', 312, 190, '#fde68a', 21),
  et('st1', 'lângă piele: tricoul ia transpirația', 312, 280, '#bbf7d0', 21),
];
const TERMO = [{ k: 'termo', e: '🌡️', m: 80, x: 312, y: 85 }];
const CAPCANE = coloanaCuv([
  ['c1', 'haine ude sau păr ud, la frig'],
  ['c2', 'prea gros sau prea subțire'],
  ['c3', 'fără căciulă și mănuși'],
  ['c4', 'nu ascultăm semnalele frigului'],
  ['c5', 'nu ascultăm semnalele căldurii'],
], 60, { m: 21, bg: '#fecdd3' }, 70);
const SANIUS = (n) => [
  et('sn0', 'Săniuș: 2 grade și vânt', 312, 40, '#ffffff', 22),
  ...coloanaCuv([
    ['sn1', 'tricou, pulover gros, geacă de iarnă'],
    ['sn2', 'căciulă, mănuși, fular'],
    ['sn3', 'ghete cu talpă care nu alunecă'],
    ['sn4', 'rucsac: mănuși și șosete de schimb, apă, gustare'],
  ].slice(0, n), 110, { m: 20, bg: '#bfdbfe' }, 72),
];
const VARA = [
  et('vr0', 'Drumeție vara', 312, 40, '#ffffff', 22),
  ...rand([['vr1', '👕', 'haine subțiri, deschise'], ['vr2', '🧢', 'șapcă'], ['vr3', '🧴', 'cremă de protecție'], ['vr4', '💧', 'multă apă']], 170, { m: 66 }),
  et('vr5', 'pauze la umbră, la amiază', 312, 320, '#fef9c3', 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja că aerul, soarele și apa ne ajută să fim sănătoși. Azi aflăm ce înseamnă călirea organismului, cum ne ajută somnul și mâncarea și cum ne îmbrăcăm pentru sport afară, în orice anotimp.', s: { obiecte: PRIETENI } },
  { c: 'C', poza: 'gandeste', t: 'Am auzit că unii se călesc cu apă rece sau intră în zăpadă. Să încerc și eu?' },
  { c: 'B', poza: 'arata', t: 'Nu! Băile reci și zăpada pot fi periculoase pentru copii. Noi ne călim în siguranță: cu mișcare afară, haine potrivite vremii, somn și mâncare bună. Orice obicei nou îl stabilim împreună cu părinții.', s: { obiecte: SIGUR } },
  { c: 'B', q: { text: 'Cum ne călim în siguranță?', var: ['cu mișcare afară', 'cu băi reci', 'ieșind uzi la frig'], corect: 'cu mișcare afară', bine: 'Corect! Mișcarea zilnică în aer liber, bine îmbrăcați, e călirea potrivită pentru copii.', rau: 'Băile reci și hainele ude la frig pot îmbolnăvi. Ne călim cu mișcare afară, îmbrăcați după vreme.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Călirea organismului înseamnă să obișnuim corpul, treptat, cu schimbările vremii: frigul, căldura, vântul. Un corp călit se îmbolnăvește mai greu și se simte bine afară.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Călirea are câteva reguli. O facem treptat, adică puțin câte puțin. O facem zilnic, fără pauze lungi. O facem cu măsură, fără să exagerăm. Și mereu cu acordul părinților.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Primul ajutor este mișcarea în aer liber. Copiii au nevoie de cel puțin o oră de mișcare în fiecare zi, iar afară e cel mai bine, și toamna, și iarna. Plimbări, joacă în parc, săniuș sau alergare ușoară.', s: { obiecte: AER } },
  { c: 'B', q: { text: 'Cât timp de mișcare ne trebuie în fiecare zi?', var: ['cel puțin o oră', 'cinci minute', 'o oră pe săptămână'], corect: 'cel puțin o oră', bine: 'Bravo! O oră de mișcare pe zi, cât mai des afară, întărește tot corpul.', rau: 'Copiii au nevoie de cel puțin o oră de mișcare în fiecare zi.' } },
  { c: 'B', poza: 'arata', t: 'Lumina zilei ne face bine, dar soarele puternic poate arde pielea. Vara ieșim dimineața sau după-amiaza târziu. La amiază stăm la umbră, cu pălărie sau șapcă și cu cremă de protecție, pusă de un adult.', s: { obiecte: SOARE } },
  { c: 'B', poza: 'arata', t: 'Apa ne ajută din interior: bem apă înainte, în timpul și după joacă, mai ales vara. După sport ne spălăm, ne uscăm bine și ne schimbăm în haine uscate.', s: { obiecte: APA } },
  { c: 'B', poza: 'arata', t: 'Somnul e timpul în care corpul se reface și crește. Un copil de vârsta ta are nevoie de cam zece ore de somn în fiecare noapte, la ore regulate, cu ecranele închise înainte de culcare.', s: { obiecte: SOMN } },
  { c: 'B', q: { text: 'Te culci la ora 21 și te trezești la ora 7. Câte ore ai dormit?', rostit: 'Te culci la ora douăzeci și unu și te trezești la ora șapte dimineața. Câte ore ai dormit?', var: [10, 14, 8], corect: 10, bine: 'Corect! Trei ore până la miezul nopții și încă șapte ore până dimineața fac zece ore.', rau: 'Socotim în doi pași: de la douăzeci și unu la miezul nopții sunt trei ore, apoi încă șapte. Trei plus șapte fac zece.' } },
  { c: 'B', poza: 'arata', t: 'Așa socotim orele de somn: întâi până la miezul nopții, apoi până la trezire. Zece ore de somn înseamnă un corp odihnit, gata de joacă și de învățat.', s: { obiecte: SOMN, creta: ['ora 21 până la ora 24: 3 ore', 'ora 24 până la ora 7: 7 ore', '3 + 7 = 10 ore de somn'], cretaY: 170 } },
  { c: 'B', poza: 'arata', t: 'Mâncarea este combustibilul corpului. Micul dejun ne dă energie pentru școală și joacă. Fructele și legumele, în fiecare zi, ne ajută să ne apărăm de răceli, iar dulciurile rămân rare.', s: { obiecte: MANCARE, creta: [] } },
  { c: 'B', q: { text: 'Ce ne dă energie dimineața, înainte de școală?', var: ['micul dejun', 'o ciocolată', 'doar un suc'], corect: 'micul dejun', bine: 'Bravo! Un mic dejun bun ne ține în putere până la prânz.', rau: 'Dulciurile și sucul dau energie doar pentru puțin timp. Micul dejun ne ține în putere.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să înțelegem cum își păstrează corpul căldura. Când alergăm, ne încălzim și transpirăm. Transpirația care se usucă pe piele ne răcorește. Vara e de folos, dar iarna, cu hainele ude, ne e repede frig.', s: { obiecte: TRANSP } },
  { c: 'B', poza: 'arata', t: 'De aceea, pe frig ne îmbrăcăm în straturi, ca o ceapă. Lângă piele, un tricou care ia transpirația. La mijloc, un pulover care ține de cald. Deasupra, o geacă ce oprește vântul și ploaia.', s: { obiecte: STRATURI } },
  { c: 'C', poza: 'gandeste', t: 'Atunci iau cea mai groasă geacă, să nu-mi fie frig deloc!' },
  { c: 'B', poza: 'arata', t: 'La joacă ți-ar fi prea cald, ai transpira tare și apoi ți-ar fi frig. Straturile sunt mai bune: când te încălzești, scoți unul, iar când te oprești, îl pui la loc.' },
  { c: 'B', q: { text: 'Alergi pe frig și ți s-a făcut foarte cald. Ce faci?', var: ['scot un strat', 'scot toate hainele', 'mă îmbrac mai gros'], corect: 'scot un strat', bine: 'Corect! Scoți un strat cât alergi și îl pui la loc când te oprești.', rau: 'Fără toate hainele ne-ar fi frig, iar mai gros am transpira și mai tare. Scoatem doar un strat.' }, s: { obiecte: STRATURI } },
  { c: 'B', poza: 'arata', t: 'Înainte să ieși, verifici cu un adult temperatura de afară. Dimineața sunt șase grade, iar la prânz șaisprezece. Este cu zece grade mai cald, așa că la prânz geaca groasă poate rămâne acasă.', s: { obiecte: TERMO, creta: ['dimineața: 6 grade', 'la prânz: 16 grade', '16 − 6 = 10 grade mai cald'], cretaY: 170 } },
  { c: 'B', q: { text: 'Dimineața sunt 8 grade, iar la prânz 15 grade. Cu câte grade s-a încălzit?', rostit: 'Dimineața sunt opt grade, iar la prânz cincisprezece grade. Cu câte grade s-a încălzit?', var: [7, 23, 8], corect: 7, bine: 'Bravo! Cincisprezece minus opt fac șapte grade.', rau: 'Facem diferența: cincisprezece minus opt fac șapte grade.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: hainele ude la frig. După efort sau după ploaie, ne schimbăm în haine uscate și intrăm la căldură. Iarna nu ieșim afară cu părul ud.', s: { obiecte: cu(CAPCANE, 'c1', { lumina: true }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua: prea gros sau prea subțire. Ne îmbrăcăm după vreme, nu din obișnuință. A treia: uităm căciula și mănușile, deși pe cap și pe mâini pierdem repede căldura.', s: { obiecte: cu(CAPCANE, ['c2', 'c3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ai transpirat la joacă, iar afară e frig. Ce faci?', var: ['haine uscate, la căldură', 'stau în vânt', 'scot geaca'], corect: 'haine uscate, la căldură', bine: 'Corect! Hainele uscate și căldura te feresc de răceală.', rau: 'Vântul și hainele ude ne răcesc repede. Ne schimbăm în haine uscate și intrăm la căldură.' } },
  { c: 'B', poza: 'arata', t: 'A patra: nu ascultăm semnalele frigului. Când tremurăm, buzele se învinețesc sau degetele se fac albe și amorțite, intrăm imediat la căldură și îi spunem unui adult.', s: { obiecte: cu(CAPCANE, 'c4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A cincea: nu ascultăm semnalele căldurii. Sete mare, durere de cap, amețeală, obraji foarte roșii: mergem la umbră, bem apă și anunțăm un adult. Iar când suntem bolnavi, ne odihnim și ne vindecăm, cu ajutorul medicului.', s: { obiecte: cu(CAPCANE, 'c5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ți-e foarte cald la soare și te doare capul. Ce faci?', var: ['umbră, apă și anunț', 'mai alerg puțin', 'rămân la soare'], corect: 'umbră, apă și anunț', bine: 'Bravo! Durerea de cap la căldură e un semnal. Umbra și apa ajută, iar adultul știe ce să facă mai departe.', rau: 'Durerea de cap la soare e un semnal de oprire. Mergi la umbră, bei apă și anunți un adult.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! Sâmbătă mergi cu familia la săniuș. Afară sunt două grade și bate vântul. Ce îmbraci și ce pui în rucsac?', s: { obiecte: SANIUS(0) } },
  { c: 'C', poza: 'bucuros', t: 'Un tricou, un pulover gros și geaca de iarnă. Căciulă, mănuși, fular și ghete cu talpă care nu alunecă. În rucsac pun mănuși și șosete de schimb, apă și o gustare.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Mănușile și șosetele de schimb sunt un secret de sportiv: cele ude se schimbă repede. Acasă, te schimbi în haine uscate și bei un ceai cald.', s: { obiecte: SANIUS(4) } },
  { c: 'B', poza: 'arata', t: 'Iar vara, la o drumeție, alegi haine subțiri, de culori deschise, și o șapcă. Un adult te ajută cu crema de protecție. În rucsac ai multă apă, iar la amiază faceți pauze la umbră.', s: { obiecte: VARA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ne călim în siguranță și cum ne îmbrăcăm după vreme.', s: { obiecte: [], card: { titlu: '⭐ Călirea organismului', randuri: ['Călirea: obișnuim corpul cu vremea, treptat, zilnic și cu măsură.', 'Mișcare afară în fiecare zi, somn de cam zece ore și mâncare sănătoasă.', 'Pe frig: straturi, căciulă și mănuși; după efort, haine uscate.', 'Vara: umbră la amiază, șapcă și apă. Fără băi reci, fără haine ude la frig.', 'Ascultăm semnalele corpului și stabilim totul cu părinții.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne călim treptat, zilnic și cu măsură, prin mișcare afară, somn și mâncare bună, cu acordul părinților. Pe frig ne îmbrăcăm în straturi și nu stăm cu haine ude.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce ne ajută să ne călim în siguranță?', null, 'joaca afară, zilnic', ['baia în apă rece', 'statul în casă'], 'Mișcarea zilnică în aer liber, bine îmbrăcați, este călirea potrivită pentru copii.'),
    b('Stratul de haine de lângă piele...', null, 'ia transpirația', ['oprește ploaia', 'e cel mai gros'], 'Lângă piele stă un tricou care ia transpirația. Geaca de deasupra oprește vântul și ploaia.'),
    b('Iarna, pe unde pierdem repede căldura?', null, 'pe cap și pe mâini', ['pe genunchi', 'pe coate'], 'De aceea iarna nu uităm căciula și mănușile.'),
    // mediu
    e('De câte ore de somn are nevoie, de obicei, un copil de clasa a treia?', null, 'cam zece', ['cam patru', 'cam douăzeci'], 'Un copil de vârsta ta are nevoie de cam zece ore de somn, la ore regulate.'),
    e('Ai alergat pe frig și ai transpirat. Ce faci după joacă?', null, 'haine uscate, la căldură', ['stau în vânt', 'ies cu părul ud'], 'Hainele ude ne răcesc repede. Ne schimbăm și intrăm la căldură.'),
    e('☀️ Vara, la amiază, când soarele e cel mai puternic, stăm...', 'Vara, la amiază, când soarele e cel mai puternic, unde stăm?', 'la umbră', ['la soare', 'pe nisip fierbinte'], 'Soarele de la amiază poate arde pielea. Stăm la umbră, cu șapcă și apă.'),
    // de gândire
    e('Dimineața: 5 grade. La prânz: 14 grade. Cu câte grade s-a încălzit?', 'Dimineața sunt cinci grade, iar la prânz paisprezece grade. Cu câte grade s-a încălzit?', 9, [19, 10], 'Facem diferența: paisprezece minus cinci.'),
    e('Ioana vrea să se călească ieșind cu părul ud la frig. Ce îi spui?', null, 'nu, e periculos', ['e o idee bună', 'doar iarna'], 'Părul ud și hainele ude la frig ne îmbolnăvesc. Ne călim prin mișcare afară, îmbrăcați după vreme.'),
  ];
}
