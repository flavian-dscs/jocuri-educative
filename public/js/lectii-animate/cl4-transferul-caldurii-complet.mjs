// Științe ale naturii, clasa a IV-a (varianta Completă): Transferul de căldură între obiecte, pe larg. Temperatura și
// căldura (termometrul, gradele Celsius); căldura trece de la corpul mai cald la cel mai rece, până la aceeași temperatură;
// trecerea prin atingere (și, fără atingere, căldura Soarelui); materiale conductoare (metalele: cuprul, aluminiul, fierul)
// și izolatoare (lemnul, plasticul, pluta, lâna, polistirenul, aerul liniștit; vidul din termos, geamul termopan); exersăm:
// sortăm obiectele din bucătărie, predicția cu gheața pe tava de metal și pe placa de lemn; capcanele (frigul nu călătorește,
// frigiderul scoate căldura; puloverul nu face căldură; mâna nu e termometru); aplicăm: experimentul cu trei borcane,
// casele izolate, zăpada și penele, siguranța la bucătărie (mănușa udă nu apără). Varianta De bază: cl4-transferul-caldurii.
// Profesor: Labo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-transferul-caldurii-complet', baza: 'cl4-transferul-caldurii', titlu: 'Transferul de căldură. Materiale conductoare și izolatoare de căldură', icon: '🌡️', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-transferul-caldurii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sag = (k, x, y = 140) => ({ k, w: '➜', x, y, m: 56, c: '#f87171' });

const TERMOMETRU = [
  ob('tm', '🌡️', 'termometrul', 110, 170, 110),
  et('d1', 'TEMPERATURA: cât de cald sau rece e un corp', 390, 90, '#fde68a', 19),
  et('d2', 'se măsoară în grade Celsius: °C', 390, 160, '#f8fafc', 19),
  et('d3', 'CĂLDURA: trece de la un corp la altul', 390, 250, '#fecaca', 19),
  et('d4', 'îl încălzește pe cel care o primește', 390, 320, '#f8fafc', 19),
];
const CANA = [ob('cn', '☕', 'laptele: 60 °C', 150), sag('s1', 312), ob('pm', '🤲', 'palmele: mai reci', 474), et('r1', 'de la corpul mai cald la cel mai rece', 312, 300, '#fecaca', 22)];
const ZAPADA = [ob('pm', '🤲', 'palmele: calde', 150), sag('s1', 312), ob('zp', '❄️', 'bulgărele: rece', 474), et('r1', 'acum căldura pleacă din palme', 312, 300, '#bfdbfe', 22)];
const ECHILIBRU = [
  ob('la', '🥛', 'laptele rece: 10 °C', 170, 120, 90), ob('ap', '♨️', 'apa caldă: 50 °C', 454, 120, 90),
  et('r1', 'laptele se încălzește, apa se răcește', 312, 250, '#fde68a', 22), et('r2', 'la final: aceeași temperatură', 312, 320, '#bbf7d0', 24),
];
const CONTACT = [ob('fo', '🔥', 'aragazul', 100, 150, 80), sag('s1', 200, 150), ob('oa', '🍲', 'oala și supa', 300, 150, 90), ob('sr', '☀️', 'Soarele: fără atingere', 500, 150, 90), et('r1', 'prin atingere', 200, 290, '#fecaca', 22), et('r2', 'prin razele lui', 500, 290, '#fde68a', 22)];
const TABEL = [
  et('h1', 'Conductoare', 160, 45, '#fecaca', 24), et('h2', 'Izolatoare', 464, 45, '#bfdbfe', 24),
  et('a1', 'cuprul', 160, 105, '#f8fafc'), et('a2', 'lemnul, pluta', 464, 105, '#f8fafc'),
  et('b1', 'aluminiul', 160, 160, '#f8fafc'), et('b2', 'plasticul', 464, 160, '#f8fafc'),
  et('c1', 'fierul, oțelul', 160, 215, '#f8fafc'), et('c2', 'lâna, blana, penele', 464, 215, '#f8fafc'),
  et('d1', 'căldura trece repede', 160, 300, '#fecaca', 20), et('d2', 'polistirenul, aerul liniștit', 464, 270, '#f8fafc'),
  et('e2', 'căldura trece foarte greu', 464, 330, '#bfdbfe', 20),
];
const coloana = (c) => TABEL.filter((o) => o.k.endsWith(c));
const AER = [ob('ln', '🧶', 'lâna', 100, 120, 76), ob('bl', '🐻', 'blana', 240, 120, 76), ob('pn', '🐦', 'penele', 380, 120, 76), ob('cs', '🧱', 'plăci de polistiren', 520, 120, 76), et('r1', 'aer prins în spații mici, care nu se mișcă', 312, 290, '#bfdbfe', 22)];
const TERMOS = [
  ob('tp', '🪟', 'geamul termopan', 170, 120, 100), ob('ts', '🍵', 'termosul', 454, 120, 100),
  et('r1', '2 sau 3 foi de sticlă, aer între ele', 170, 250, '#f8fafc', 18), et('r2', 'pereți dubli, între ei: vid', 454, 250, '#f8fafc', 18),
  et('r3', 'VID = loc aproape gol, fără aer', 312, 330, '#fde68a', 22),
];
const AMESTEC = [
  ob('o1', '🍳', 'tigaia', 100, 110, 70), ob('o2', '🧤', 'mănușa', 250, 110, 70), ob('o3', '♨️', 'caloriferul', 400, 110, 70),
  ob('o4', '🥄', 'lingura de lemn', 530, 110, 70), ob('o5', '🫖', 'ibricul de cupru', 170, 270, 70), ob('o6', '🧣', 'fularul', 454, 270, 70),
];
const SORTAT = [
  et('h1', 'Conductoare', 160, 45, '#fecaca', 24), et('h2', 'Izolatoare', 464, 45, '#bfdbfe', 24),
  ob('o1', '🍳', 'tigaia', 160, 120, 60), ob('o3', '♨️', 'caloriferul', 160, 215, 60), ob('o5', '🫖', 'ibricul de cupru', 160, 310, 60),
  ob('o2', '🧤', 'mănușa', 464, 120, 60), ob('o4', '🥄', 'lingura de lemn', 464, 215, 60), ob('o6', '🧣', 'fularul', 464, 310, 60),
];
const GHEATA = [
  ob('g1', '🧊', null, 170, 110, 60), et('p1', 'tavă de aluminiu', 170, 175, '#e5e7eb', 20),
  ob('g2', '🧊', null, 454, 110, 60), et('p2', 'placă de lemn', 454, 175, '#d6a76c', 20),
  et('r1', 'amândouă: la temperatura camerei', 312, 290, '#fde68a', 22),
];
const FRIGIDER = [ob('fr', '🧊', 'în frigider: mâncarea pierde căldură', 200, 140, 90), sag('s1', 360, 140), ob('sp', '♨️', 'grătarul din spate: cald', 480, 140, 80), et('r1', 'Frigul nu călătorește. Căldura, da.', 312, 300, '#fecaca', 24)];
const FULAR = [ob('c1', '🧊', 'neînvelit: se topește repede', 170, 140, 80), ob('c2', '🧣', 'cub învelit în fular: se topește încet', 454, 140, 80), et('r1', 'Lâna nu încălzește, doar încetinește căldura.', 312, 300, '#bbf7d0', 22)];
const CLANTA = [ob('us', '🚪', null, 312, 130, 110), et('cl', 'clanța de metal: pare rece', 140, 130, '#e5e7eb', 20), et('lm', 'ușa de lemn: pare caldă', 484, 130, '#d6a76c', 20), et('r1', 'Aceeași temperatură! Mâna nu e termometru.', 312, 300, '#fde68a', 22)];
const BORCANE = (dupa) => [
  ob('b1', '🫙', 'neînvelit', 110, 110, 90), ob('b2', '🫙', 'în ziare', 312, 110, 90), ob('z2', '📰', null, 312, 120, 50), ob('b3', '🫙', 'în lână', 514, 110, 90), ob('z3', '🧶', null, 514, 120, 50),
  et('t1', dupa ? 'după 30 min: 28 °C' : 'la început: 40 °C', 110, 240, dupa ? '#bfdbfe' : '#fde68a', 19),
  et('t2', dupa ? 'după 30 min: 32 °C' : 'la început: 40 °C', 312, 240, dupa ? '#fde68a' : '#fde68a', 19),
  et('t3', dupa ? 'după 30 min: 35 °C' : 'la început: 40 °C', 514, 240, dupa ? '#fecaca' : '#fde68a', 19),
  et('r1', dupa ? 'Toate s-au răcit, dar în ritmuri diferite.' : 'Schimbăm un singur lucru: învelișul.', 312, 330, '#bbf7d0', 22),
];
const CASA = [ob('bl', '🏢', 'blocul îmbrăcat în polistiren', 110, 130, 80), ob('zp', '🌾', 'grâul sub zăpadă', 312, 130, 80), ob('pa', '🐦', 'penele zbârlite iarna', 514, 130, 80), et('r1', 'izolatoarele păstrează căldura', 312, 290, '#bbf7d0', 22)];
const SIGURANTA = [
  et('g0', 'La bucătărie, doar cu un adult', 312, 60, '#bbf7d0', 24),
  et('g1', 'Nu atingem vasele de pe aragaz.', 312, 135, '#fecaca'),
  et('g2', 'Mănuși groase și USCATE', 312, 195, '#fecaca'),
  et('g3', 'Mănușa udă lasă căldura să treacă!', 312, 255, '#fecaca'),
  et('g4', 'Mânerul tigăii: spre interiorul aragazului', 312, 315, '#fecaca'),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi suntem cercetătorii căldurii. Aflăm cum trece căldura de la un obiect la altul, ce materiale o lasă să treacă și cum o păstrăm acolo unde avem nevoie de ea.' },
  { c: 'C', poza: 'gandeste', t: 'Dimineața, cana cu lapte fierbinte îmi încălzește palmele. Dar când țin un bulgăre de zăpadă, palmele mi se răcesc. Cum se întâmplă asta?' },
  { c: 'B', poza: 'arata', t: 'Mai întâi, două cuvinte pe care le folosim corect. Temperatura ne spune cât de cald sau de rece este un corp. O măsurăm cu termometrul, în grade Celsius. Căldura este ceva ce trece de la un corp la altul și îl încălzește pe cel care o primește.', s: { obiecte: TERMOMETRU } },
  { c: 'B', q: { text: 'Cu ce măsurăm temperatura apei dintr-un pahar?', var: ['cu termometrul', 'cu cântarul', 'cu rigla'], corect: 'cu termometrul', bine: 'Bravo! Termometrul arată temperatura, în grade Celsius.', rau: 'Cântarul măsoară masa, rigla măsoară lungimea. Temperatura o măsurăm cu termometrul.' }, s: { obiecte: TERMOMETRU } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată regula cea mai importantă: căldura trece mereu de la corpul mai cald la corpul mai rece, niciodată invers. Laptele din cană are șaizeci de grade, mult mai mult decât palmele tale. De aceea el le dă căldură.', s: { obiecte: CANA } },
  { c: 'B', poza: 'arata', t: 'La bulgărele de zăpadă, drumul se întoarce. Acum palmele sunt corpul mai cald, așa că din ele pleacă căldura spre zăpadă. Zăpada se topește, iar palmele se răcesc.', s: { obiecte: ZAPADA } },
  { c: 'B', poza: 'arata', t: 'Cât durează această călătorie? Pune o cutie cu lapte rece într-un vas cu apă caldă. Laptele primește căldură, apa o pierde, până când ajung la aceeași temperatură. Atunci transferul de căldură se oprește.', s: { obiecte: ECHILIBRU } },
  { c: 'B', q: { text: 'Când se oprește transferul de căldură dintre lapte și apă?', var: ['la aceeași temperatură', 'când apa fierbe', 'după exact o oră'], corect: 'la aceeași temperatură', bine: 'Corect! Când cele două corpuri sunt la fel de calde, căldura nu mai are încotro să treacă.', rau: 'Căldura trece doar de la cald la rece. Când laptele și apa au aceeași temperatură, transferul se oprește.' }, s: { obiecte: ECHILIBRU } },
  { c: 'B', poza: 'arata', t: 'Cel mai des, căldura trece între obiectele care se ating: flacăra încălzește oala, iar oala încălzește supa. Căldura poate călători și fără atingere: Soarele ne încălzește de foarte departe, prin razele lui.', s: { obiecte: CONTACT } },
  { c: 'B', poza: 'arata', t: 'Materialele prin care căldura trece repede se numesc conductoare de căldură. Cele mai bune sunt metalele: cuprul, aluminiul, fierul. De aceea oalele și caloriferele sunt din metal, iar unele oale au chiar fundul de cupru.', s: { obiecte: coloana('1') } },
  { c: 'B', poza: 'arata', t: 'Materialele prin care căldura trece foarte greu se numesc izolatoare de căldură: lemnul, pluta, plasticul, lâna, polistirenul și aerul care stă liniștit. Ele nu opresc căldura de tot, dar o încetinesc foarte mult.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Care dintre aceste materiale este izolator de căldură?', var: ['pluta', 'cuprul', 'aluminiul'], corect: 'pluta', bine: 'Bravo! Pluta e plină de bule mici de aer, așa că lasă căldura să treacă foarte greu.', rau: 'Cuprul și aluminiul sunt metale, adică bune conductoare. Pluta este izolatoare.' }, s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'Secretul multor izolatoare este aerul prins în spații mici. Între firele de lână, în blană, printre pene și în plăcile de polistiren stă aer care nu se poate mișca. Aerul liniștit lasă căldura să treacă foarte greu.', s: { obiecte: AER } },
  { c: 'B', poza: 'arata', t: 'Geamul termopan are două sau trei foi de sticlă, cu aer sau cu alt gaz între ele. Termosul are pereți dubli, iar dintre ei aerul a fost scos aproape tot. Locul aproape gol se numește vid, iar prin el căldura abia mai trece.', s: { obiecte: TERMOS } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Pe tablă sunt amestecate obiecte din casă. Sortează-le: care sunt conductoare de căldură și care sunt izolatoare?', s: { obiecte: AMESTEC } },
  { c: 'C', poza: 'gandeste', t: 'Tigaia, caloriferul și ibricul sunt din metal, deci sunt conductoare. Mănușa, lingura de lemn și fularul sunt izolatoare.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Observă cum alegem materialele: metal acolo unde vrem ca, prin el, căldura să ajungă repede la mâncare sau în cameră. Izolator acolo unde ne ținem mâna sau unde vrem să păstrăm căldura.', s: { obiecte: SORTAT } },
  { c: 'B', poza: 'arata', t: 'Acum o predicție. Punem un cub de gheață pe o tavă de aluminiu și altul, la fel de mare, pe o placă de lemn. Tava și placa stau de mult în aceeași cameră, deci au aceeași temperatură.', s: { obiecte: GHEATA } },
  { c: 'B', q: { text: 'Care cub de gheață se topește primul?', var: ['cel de pe tava de metal', 'cel de pe placa de lemn', 'se topesc deodată'], corect: 'cel de pe tava de metal', bine: 'Bravo! Metalul aduce repede căldura camerei spre gheață, așa că acel cub se topește primul.', rau: 'Mulți aleg lemnul, pentru că metalul pare rece. Dar metalul conduce căldura spre gheață mult mai repede, deci cubul de pe tavă se topește primul.' }, s: { obiecte: GHEATA } },
  { c: 'B', poza: 'arata', t: 'Tava și placa sunt mai calde decât gheața, deci amândouă îi dau căldură. Dar metalul o aduce repede, din toată tava, iar lemnul abia o lasă să treacă. Cubul de pe tavă se topește mult mai repede.', s: { obiecte: cu(GHEATA, 'g1', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: frigul nu este ceva care călătorește. Frigiderul nu pune frig în mâncare. El scoate căldura din ea și o dă afară, prin grătarul din spatele lui, care e cald.', s: { obiecte: FRIGIDER } },
  { c: 'B', q: { text: 'Cum răcește frigiderul mâncarea?', var: ['scoate căldura din ea', 'pune frig în ea', 'o acoperă cu gheață'], corect: 'scoate căldura din ea', bine: 'Corect! Mâncarea pierde căldură, iar frigiderul o duce afară, prin spatele lui.', rau: 'Frigul nu se mută dintr-un loc în altul. Frigiderul scoate căldura din mâncare și o dă afară.' }, s: { obiecte: FRIGIDER } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: puloverul nu face căldură. Poți verifica, cu un adult: învelește un cub de gheață într-un fular de lână și lasă altul neînvelit. Cubul din fular se topește mai încet! Pe noi ne încălzește corpul, iar lâna doar păstrează căldura lângă el.', s: { obiecte: FULAR } },
  { c: 'B', q: { text: 'De ce se topește mai încet cubul învelit în fular?', var: ['lâna încetinește căldura', 'lâna răcește gheața', 'lâna e udă'], corect: 'lâna încetinește căldura', bine: 'Bravo! Lâna este izolator: căldura camerei ajunge foarte greu la gheață.', rau: 'Lâna nu face nici frig, nici cald. Ea este izolator și încetinește căldura care vine spre gheață.' }, s: { obiecte: FULAR } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: mâna nu este un termometru. În camera ta, clanța de metal pare mai rece decât ușa de lemn, deși au aceeași temperatură. Metalul ia repede căldura din palmă, de aceea îl simți rece. Pentru o măsurare adevărată folosim termometrul.', s: { obiecte: CLANTA } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Un cercetător vrea să afle ce înveliș păstrează mai bine căldura. Un adult toarnă în trei borcane la fel aceeași cantitate de apă caldă de la robinet, de patruzeci de grade. Un borcan rămâne neînvelit, unul e învelit în ziare, iar altul în lână.', s: { obiecte: BORCANE(false) } },
  { c: 'C', poza: 'gandeste', t: 'Predicția mea: apa din borcanul cu lână va rămâne cea mai caldă, pentru că lâna are mult aer prins între fire.' },
  { c: 'B', poza: 'arata', t: 'După treizeci de minute, adultul măsoară din nou. Neînvelit: douăzeci și opt de grade. În ziare: treizeci și două. În lână: treizeci și cinci. Predicția ta s-a confirmat! Toate s-au răcit, deci izolatorul doar încetinește căldura. Ca să fim siguri, repetăm experimentul.', s: { obiecte: BORCANE(true) } },
  { c: 'B', q: { text: 'Cu câte grade s-a răcit apa din borcanul neînvelit?', rostit: 'Apa din borcanul neînvelit a avut la început patruzeci de grade, iar după treizeci de minute, douăzeci și opt. Cu câte grade s-a răcit?', var: [12, 8, 28], corect: 12, bine: 'Bravo! Patruzeci minus douăzeci și opt fac doisprezece grade. Cel cu lână s-a răcit doar cu cinci grade.', rau: 'Scădem: patruzeci minus douăzeci și opt fac doisprezece grade. Cel cu lână s-a răcit doar cu cinci grade.' }, s: { obiecte: BORCANE(true) } },
  { c: 'B', poza: 'arata', t: 'Oamenii folosesc izolatoarele peste tot. Pereții blocurilor se îmbracă în plăci de polistiren, ca să păstreze căldura iarna. Natura face la fel: zăpada, plină de aer, acoperă ca o plapumă grâul semănat toamna, iar păsările își zbârlesc penele când e ger.', s: { obiecte: CASA } },
  { c: 'B', poza: 'arata', t: 'Și siguranța: la bucătărie lucrăm doar cu un adult și nu atingem vasele de pe aragaz. Adultul prinde oala fierbinte cu mănuși groase și uscate. O mănușă udă nu mai apără, pentru că apa lasă căldura să treacă mult mai ușor decât aerul.', s: { obiecte: SIGURANTA } },
  { c: 'B', q: { text: 'Adultul scoate tava fierbinte din cuptor. Cu ce o prinde?', var: ['cu mănuși groase și uscate', 'cu mănuși ude', 'cu mâna goală'], corect: 'cu mănuși groase și uscate', bine: 'Corect! Mănușa groasă și uscată are aer prins în ea și oprește căldura.', rau: 'Mâna goală s-ar arde, iar mănușa udă lasă căldura să treacă. Tava se prinde cu mănuși groase și uscate.' }, s: { obiecte: SIGURANTA } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Căldura merge de la cald la rece. Metalele o duc repede, iar izolatoarele, cu aerul lor prins, o încetinesc.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce am aflat despre căldură.', s: { obiecte: [], card: { titlu: '⭐ Transferul de căldură', randuri: ['Căldura trece de la cald la rece, până la aceeași temperatură.', 'Temperatura se măsoară cu termometrul, în grade Celsius.', 'Conductoare de căldură: metalele, ca aluminiul și cuprul.', 'Izolatoare: lemnul, plasticul, lâna, polistirenul, aerul liniștit.', 'Izolatorul doar încetinește căldura, în ambele sensuri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Căldura trece de la cald la rece. Metalele o conduc repede, iar izolatoarele o încetinesc.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cu ce măsurăm temperatura?', null, 'cu termometrul', ['cu cântarul', 'cu rigla'], 'Termometrul măsoară temperatura, în grade Celsius.'),
    b('Încotro trece căldura?', null, 'de la cald la rece', ['de la rece la cald', 'nu trece deloc'], 'Căldura trece mereu de la corpul mai cald la corpul mai rece.'),
    b('Care material este conductor de căldură?', null, 'aluminiul', ['pluta', 'lâna'], 'Metalele, ca aluminiul și cuprul, conduc repede căldura.'),
    // mediu
    e('Ce se află între pereții unui termos?', null, 'vid, aproape fără aer', ['apă caldă', 'nisip'], 'Dintre pereții termosului aerul a fost scos aproape tot. Acest loc gol se numește vid.'),
    e('De ce ține de cald blana ursului?', null, 'păstrează căldura corpului', ['face singură căldură', 'lasă frigul afară'], 'Căldura o face corpul ursului. Blana, cu aerul prins în ea, o oprește să plece.'),
    e('Cum răcește frigiderul mâncarea?', null, 'scoate căldura din ea', ['pune frig în ea', 'o învelește în lână'], 'Frigul nu călătorește. Frigiderul scoate căldura din mâncare și o dă afară.'),
    // de gândire
    e('Un cub de gheață stă pe o tavă de metal, altul pe o placă de lemn. Care se topește primul?', null, 'cel de pe metal', ['cel de pe lemn', 'se topesc deodată'], 'Metalul conduce repede căldura camerei spre gheață, lemnul foarte încet.'),
    e('Apa dintr-un borcan avea 40 °C, iar după o oră avea 25 °C. Cu câte grade s-a răcit?', 'Apa dintr-un borcan avea patruzeci de grade, iar după o oră avea douăzeci și cinci de grade. Cu câte grade s-a răcit?', 15, [65, 25], 'Scădem temperatura de la final din temperatura de la început.'),
  ];
}
