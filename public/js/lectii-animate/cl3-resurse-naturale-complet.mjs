// Științe ale naturii, clasa a III-a (varianta Completă): Resursele naturale – resursă naturală și produs (lemn → caiet,
// nisip → pahar); grupele de resurse (din subsol, de la suprafață, energia soarelui, a vântului, a apei); bogățiile României
// (sare, cărbune, petrol, gaze, păduri, Porțile de Fier); combustibilii și cum s-au format; resurse regenerabile și
// neregenerabile; energia fără fum; exersăm sortarea (lemnul și peștii: regenerabile doar dacă avem grijă); capcanele (apa
// dulce curată e puțină, solul se formează în sute de ani, ordinea reducem – refolosim – reciclăm); aplicăm: problema cu
// robinetul (litri pe minut, pe zi, pe săptămână), măsurarea apei acasă, economia de căldură și de curent. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-resurse-naturale-complet', baza: 'cl3-resurse-naturale', titlu: 'Resursele naturale și cum le folosim', icon: '🌲', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-resurse-naturale'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const PRODUSE = [
  et('h1', 'RESURSA NATURALĂ', 170, 40, '#bbf7d0', 22), et('h2', 'PRODUSUL', 454, 40, '#bfdbfe', 22),
  et('p1', '🌲 lemnul', 170, 110, '#f0fdf4'), et('q1', '📒 caietul', 454, 110, '#eff6ff'),
  et('p2', '🏖️ nisipul', 170, 180, '#f0fdf4'), et('q2', '🥛 paharul de sticlă', 454, 180, '#eff6ff'),
  et('p3', '🪨 minereul de fier', 170, 250, '#f0fdf4'), et('q3', '🔩 cuiul', 454, 250, '#eff6ff'),
  et('p4', '🛢️ petrolul', 170, 320, '#f0fdf4'), et('q4', '🖊️ pixul de plastic', 454, 320, '#eff6ff'),
];
const GRUPE = [
  et('g1', 'DIN SUBSOL', 110, 50, '#fed7aa', 20), et('g2', 'LA SUPRAFAȚĂ', 312, 50, '#bbf7d0', 20), et('g3', 'ENERGIE', 514, 50, '#fef08a', 20),
  ob('g1a', '🪨', 'cărbune', 70, 140, 56), ob('g1b', '🛢️', 'petrol, gaze', 150, 140, 56), ob('g1c', '🧂', 'sare', 70, 250, 56), ob('g1d', '⛏️', 'metale din roci', 150, 250, 56),
  ob('g2a', '🟫', 'solul', 270, 140, 56), ob('g2b', '💧', 'apa', 354, 140, 56), ob('g2c', '🌲', 'pădurile', 312, 250, 56),
  ob('g3a', '☀️', 'soarele', 474, 140, 56), ob('g3b', '🌬️', 'vântul', 554, 140, 56), ob('g3c', '🌊', 'apa care curge', 514, 250, 56),
];
const ROMANIA = [
  et('ro1', '🧂 sare: Praid, Slănic, Turda', 312, 60, '#f8fafc', 22),
  et('ro2', '🪨 cărbune: Valea Jiului', 312, 125, '#f8fafc', 22),
  et('ro3', '🛢️ petrol: Prahova, lângă Ploiești', 312, 190, '#f8fafc', 22),
  et('ro4', '🔥 gaze naturale: Transilvania', 312, 255, '#f8fafc', 22),
  et('ro5', '🌲 păduri: Carpații · ⚡ Porțile de Fier', 312, 320, '#f8fafc', 22),
];
const COMBUSTIBILI = [...rand([['c1', '🪨', 'cărbunele'], ['c2', '🛢️', 'petrolul'], ['c3', '🔥', 'gazele naturale']], 120, { m: 80 }), et('c4', 'COMBUSTIBILI: ard și dau căldură', 312, 250, '#fed7aa', 24), et('c5', 'formați în milioane de ani', 312, 320, '#f8fafc', 20)];
const DOUA = [
  et('d0', 'REGENERABILE: se refac', 170, 50, '#bbf7d0', 22), et('d9', 'NEREGENERABILE: se termină', 454, 50, '#fecdd3', 22),
  et('d1', 'lumina soarelui', 170, 125, '#dcfce7'), et('d2', 'vântul', 170, 190, '#dcfce7'), et('d3', 'apa care curge', 170, 255, '#dcfce7'), et('d4', 'lemnul, dacă plantăm', 170, 320, '#dcfce7'),
  et('d5', 'cărbunele', 454, 125, '#ffe4e6'), et('d6', 'petrolul', 454, 190, '#ffe4e6'), et('d7', 'gazele naturale', 454, 255, '#ffe4e6'), et('d8', 'sarea, metalele din roci', 454, 320, '#ffe4e6'),
];
const VERDE = [...rand([['v1', '☀️', 'panouri solare'], ['v2', '🌬️', 'turbine eoliene'], ['v3', '💧', 'hidrocentrale']], 130, { m: 86 }), et('v4', 'fac curent fără să ardă nimic', 312, 300, '#bbf7d0', 24)];
const SORTARE = (k, e, l) => [et('st1', 'regenerabilă?', 170, 60, '#bbf7d0', 22), et('st2', 'neregenerabilă?', 454, 60, '#fecdd3', 22), ob(k, e, l, 312, 210, 110)];
const PADURE = [ob('pa1', '🪓', 'tăiem repede', 110, 140, 80), ob('pa2', '🌱', 'plantăm puțin', 312, 140, 80), ob('pa3', '⛰️', 'ploaia spală solul', 514, 140, 80), et('pa4', 'un copac crește în zeci de ani', 312, 300, '#fde68a', 22)];
const SOL = [ob('so1', '🟫', '', 312, 120, 110), et('so2', 'un strat de sol gros cât un deget = sute de ani', 312, 260, '#fed7aa', 20), et('so3', 'betonul și ploile îl pot pierde', 312, 330, '#f8fafc', 20)];
const TREI_R = [
  et('r1', '1. REDUCEM: folosim mai puțin', 312, 90, '#bbf7d0', 24),
  et('r2', '2. REFOLOSIM: dăm o nouă viață', 312, 180, '#fef08a', 24),
  et('r3', '3. RECICLĂM: din vechi facem nou', 312, 270, '#bfdbfe', 24),
  et('r4', 'și reciclarea consumă apă și energie', 312, 350, '#f8fafc', 18),
];
const ROBINET = [ob('ro', '🚿', 'robinetul Anei: 6 litri pe minut', 312, 110, 100)];
const ECONOMIE = rand([['e1', '💡', 'sting lumina'], ['e2', '📺', 'închid televizorul'], ['e3', '🪟', 'aerisesc scurt']], 150, { m: 90 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi facem un inventar al bogățiilor naturii: ce luăm din natură, ce se reface și ce se poate termina. Apoi calculăm cât putem economisi chiar noi, acasă.' },
  { c: 'C', poza: 'gandeste', t: 'Banca mea e din lemn, dar caietul și pixul nu cresc în natură. Ele nu sunt resurse?' },
  { c: 'B', poza: 'arata', t: 'Bună observație! Resursele naturale sunt materialele și energia pe care le luăm direct din natură, ca lemnul, nisipul sau petrolul. Caietul și pixul sunt produse, adică lucruri făcute de om din resurse naturale.', s: { obiecte: PRODUSE } },
  { c: 'B', q: { text: 'Care este o resursă naturală, nu un produs?', var: ['nisipul', 'paharul de sticlă', 'cuiul'], corect: 'nisipul', bine: 'Bravo! Nisipul îl luăm din natură. Din el, topit în fabrică, se face sticla pentru pahare.', rau: 'Paharul și cuiul sunt produse, făcute de om. Nisipul este resursa naturală din care se face sticla.' }, s: { obiecte: PRODUSE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Resursele se împart în grupe. Din subsol, adică de sub pământ, scoatem cărbune, petrol, gaze naturale, sare și roci din care se obțin metale. La suprafață avem solul, apa și pădurile. Iar soarele, vântul și apa care curge ne dau energie.', s: { obiecte: GRUPE } },
  { c: 'B', poza: 'arata', t: 'Și România are multe bogății. Sare la Praid, Slănic și Turda, cărbune în Valea Jiului, petrol în Prahova și gaze naturale în Transilvania. Pe Dunăre, la Porțile de Fier, o hidrocentrală mare face curent din apa care curge.', s: { obiecte: ROMANIA } },
  { c: 'B', poza: 'arata', t: 'Cărbunele, petrolul și gazele naturale se numesc combustibili, pentru că ard și ne dau căldură. S-au format sub pământ, în milioane de ani, din resturi de plante și animale de demult. Când ard, fac fum și poluează aerul.', s: { obiecte: COMBUSTIBILI } },
  { c: 'B', q: { text: 'Cum se numesc cărbunele, petrolul și gazele naturale, care ard și ne dau căldură?', var: ['combustibili', 'metale', 'produse'], corect: 'combustibili', bine: 'Corect! Combustibilii ard și ne dau căldură, dar fac și fum.', rau: 'Ele sunt combustibili, pentru că ard și dau căldură. Metalele nu ard, iar produsele sunt făcute de om.' } },
  { c: 'B', poza: 'arata', t: 'Acum, cele mai importante două cuvinte. Resursele care se refac destul de repede se numesc regenerabile: lumina soarelui, vântul, apa care curge, lemnul pădurilor replantate. Cele care nu se refac în timpul vieții noastre se numesc neregenerabile: cărbunele, petrolul, gazele, sarea și metalele din roci.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Gândește-te așa: un copac crește în câteva zeci de ani, deci o pădure se poate reface. Petrolul s-a format în milioane de ani. Ce scoatem azi nu mai apare la loc nici peste o mie de ani.' },
  { c: 'B', q: { text: 'Cum se numesc resursele care se refac, ca vântul și soarele?', var: ['regenerabile', 'neregenerabile', 'combustibili'], corect: 'regenerabile', bine: 'Bravo! Regenerabil înseamnă că se reface. Soarele strălucește și vântul bate din nou în fiecare zi.', rau: 'Resursele care se refac se numesc regenerabile. Cele care se termină, ca petrolul, sunt neregenerabile.' }, s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'De aceea, oamenii folosesc tot mai mult energia din resurse regenerabile. Panourile solare fac curent din lumina soarelui, turbinele eoliene din vânt, iar hidrocentralele din apa care curge. Ele nu ard nimic, deci nu fac fum.', s: { obiecte: VERDE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum sortezi tu. Îți spun o resursă, iar tu spui dacă este regenerabilă sau neregenerabilă și de ce. Începem cu gazele naturale din aragaz.', s: { obiecte: SORTARE('x1', '🔥', 'gazele naturale') } },
  { c: 'C', poza: 'gandeste', t: 'Neregenerabile. S-au format sub pământ în milioane de ani și nu se refac repede.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Acum, lemnul din pădure.', s: { obiecte: SORTARE('x2', '🌲', 'lemnul din pădure') } },
  { c: 'C', poza: 'gandeste', t: 'Lemnul e regenerabil, pentru că pădurea crește la loc de la sine, oricât am tăia.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Lemnul e regenerabil doar dacă avem grijă. Un copac crește în zeci de ani, așa că, dacă tăiem mai repede decât plantăm, pădurea dispare. Fără rădăcinile copacilor, ploaia spală solul de pe dealuri și apar alunecări de teren și inundații.', s: { obiecte: PADURE } },
  { c: 'B', q: { text: 'Peștii din mări și râuri sunt o resursă care se reface. Când?', var: ['dacă pescuim cu măsură', 'oricât am pescui', 'niciodată'], corect: 'dacă pescuim cu măsură', bine: 'Bravo! Ca la pădure: peștii se înmulțesc la loc doar dacă lăsăm destui în apă.', rau: 'Peștii se înmulțesc, dar doar dacă rămân destui în apă. Dacă pescuim prea mult, dispar.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: o resursă regenerabilă se poate strica. Apa se reface prin circuitul apei, dar apa dulce și curată e puțină. Dacă o poluăm sau o risipim, nu mai avem destulă apă bună de băut.', s: { obiecte: [ob('ap1', '💧', 'apa dulce curată: puțină', 200, 150, 110), ob('ap2', '🚱', 'poluată: nu o mai putem bea', 424, 150, 110)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: solul. Pare că e peste tot, dar un strat de sol fertil gros cât un deget se formează în sute de ani. Dacă îl acoperim cu beton sau îl lăsăm să fie spălat de ploi, îl pierdem pentru foarte mult timp.', s: { obiecte: SOL } },
  { c: 'B', q: { text: 'Cât durează să se formeze un strat subțire de sol fertil?', var: ['sute de ani', 'o săptămână', 'un an'], corect: 'sute de ani', bine: 'Corect! Solul se formează foarte încet, de aceea îl păstrăm cu grijă.', rau: 'Solul se formează foarte încet, în sute de ani, din roci mărunțite și din humus.' }, s: { obiecte: SOL } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: mulți cred că reciclarea rezolvă totul. Dar ordinea bună are trei pași: întâi reducem, adică folosim mai puțin, apoi refolosim, iar abia la urmă reciclăm. Și reciclarea consumă apă și energie.', s: { obiecte: TREI_R } },
  { c: 'B', q: { text: 'Mergi la cumpărături. Ce e cel mai bine pentru natură?', var: ['sacoșa de pânză', 'pungă nouă, reciclată', 'pungă nouă, aruncată'], corect: 'sacoșa de pânză', bine: 'Bravo! Sacoșa folosită mereu înseamnă să reducem și să refolosim. E primul pas, cel mai bun.', rau: 'Reciclarea e bună, dar reducerea e mai bună. Sacoșa de pânză se folosește de sute de ori.' }, s: { obiecte: cu(TREI_R, 'r1', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o problemă din viața reală. Robinetul din baia Anei lasă să curgă șase litri de apă pe minut. Ana se spală pe dinți două minute, cu apa curgând tot timpul.', s: { obiecte: ROBINET, creta: ['6 litri pe minut', '2 minute'], cretaY: 250 } },
  { c: 'B', q: { text: '6 × 2 = ?', rostit: 'Câți litri curg în două minute, dacă pe minut curg șase litri? Șase ori doi.', var: [12, 8, 4], corect: 12, bine: 'Bravo! Șase ori doi egal doisprezece litri, la o singură spălare pe dinți.', rau: 'În fiecare minut curg șase litri. În două minute: șase ori doi, adică doisprezece litri.' }, s: { creta: ['6 × 2 = ?'], cretaY: 250 } },
  { c: 'B', q: { text: '12 × 2 = ?', rostit: 'Ana se spală pe dinți de două ori pe zi. Câți litri curg într-o zi? Doisprezece ori doi.', var: [24, 14, 22], corect: 24, bine: 'Corect! Douăzeci și patru de litri pe zi, doar la spălatul pe dinți.', rau: 'Doisprezece litri dimineața și doisprezece seara: doisprezece ori doi egal douăzeci și patru.' }, s: { creta: ['6 × 2 = 12 litri', '12 × 2 = ?'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Într-o săptămână: douăzeci și patru ori șapte, adică o sută șaizeci și opt de litri. Dacă Ana umple un pahar și închide robinetul, folosește un sfert de litru la o spălare, deci doar trei litri și jumătate pe săptămână.', s: { creta: ['24 × 7 = 168 litri pe săptămână', 'cu paharul: 3 litri și jumătate'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Poți măsura și tu acasă, cu un adult. Lași robinetul să curgă un minut într-un lighean, apoi scoți apa cu o cană de un litru și numeri. Apa nu o arunci: udă cu ea florile.', s: { obiecte: rand([['m1', '🪣', 'un minut în lighean'], ['m2', '🥤', 'numeri litrii'], ['m3', '🪴', 'uzi florile']], 150, { m: 86 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Economisim și energia. Stingem lumina când ieșim din cameră și închidem televizorul când nu ne uităm. Iarna aerisim scurt, cu geamul larg deschis câteva minute, nu ore întregi cu geamul întredeschis.', s: { obiecte: ECONOMIE } },
  { c: 'B', q: { text: 'Iarna, cum aerisim camera ca să nu risipim căldura?', var: ['scurt, cu geamul larg', 'toată ziua, întredeschis', 'niciodată'], corect: 'scurt, cu geamul larg', bine: 'Bravo! Aerul se schimbă repede, iar pereții și mobila nu apucă să se răcească.', rau: 'Geamul întredeschis toată ziua lasă căldura să iasă mereu. Aerisim scurt, cu geamul larg deschis.' } },
  { c: 'C', poza: 'bucuros', t: 'Planul meu: mă spăl pe dinți cu paharul, sting lumina, folosesc caietul până la ultima pagină și merg la cumpărături cu sacoșa de pânză!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre resursele naturale.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Resursele naturale', randuri: ['Resursele naturale vin din natură. Produsele sunt făcute de om din ele.', 'Regenerabile, se refac: soarele, vântul, apa care curge, lemnul, dacă plantăm.', 'Neregenerabile, se termină: cărbunele, petrolul, gazele, sarea, metalele.', 'Cărbunele, petrolul și gazele sunt combustibili: ard și poluează.', 'Ordinea bună: reducem, refolosim, reciclăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Resursele regenerabile se refac, cele neregenerabile se termină. Le folosim pe toate cu grijă: reducem, refolosim, reciclăm.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care este un produs făcut de om?', null, 'caietul', ['lemnul', 'sarea'], 'Lemnul și sarea le luăm din natură. Caietul e făcut de om, din lemn.'),
    b('Care resursă este regenerabilă?', null, 'lumina soarelui', ['petrolul', 'cărbunele'], 'Soarele strălucește din nou în fiecare zi. Petrolul și cărbunele se termină.'),
    b('Ce scoatem din salina de la Praid?', null, 'sare', ['cărbune', 'petrol'], 'În saline se scoate sare.'),
    // mediu
    e('Ce înseamnă să reducem?', null, 'să folosim mai puțin', ['să aruncăm tot', 'să cumpărăm mai mult'], 'Reducem înseamnă să folosim mai puțin. E primul și cel mai bun pas.'),
    e('Din ce s-a format cărbunele?', null, 'din plante de demult', ['din nisip de mare', 'din apă de ploaie'], 'Cărbunele s-a format sub pământ, în milioane de ani, din resturi de plante.'),
    e('De ce e bine să plantăm copaci pe dealuri?', null, 'rădăcinile țin solul', ['fac umbră mașinilor', 'fac petrol'], 'Rădăcinile copacilor țin solul, ca ploaia să nu-l spele.'),
    // de gândire
    e('Un robinet stricat pierde 5 litri de apă pe zi. Câți litri pierde într-o săptămână?', 'Un robinet stricat pierde cinci litri de apă pe zi. Câți litri pierde într-o săptămână?', 35, [12, 30, 57], 'O săptămână are șapte zile. Înmulțim cinci cu șapte.'),
    e('Pădurea e o resursă regenerabilă doar dacă...', null, 'plantăm copaci noi', ['tăiem mai mult', 'ardem frunzele'], 'Un copac crește în zeci de ani. Pentru fiecare copac tăiat, plantăm alții noi.'),
  ];
}
