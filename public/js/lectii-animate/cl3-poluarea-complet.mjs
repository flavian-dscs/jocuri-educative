// Științe ale naturii, clasa a III-a (varianta Completă): Poluarea apei, a solului și a aerului – poluare, poluant, sursă de
// poluare; surse naturale (vulcani, incendii) și surse produse de oameni; aerul (fum, gaze de eșapament, praf, smog, ploaia
// acidă); apa (ape uzate, petrol, îngrășăminte și alge, stația de epurare); solul (gunoaie, baterii, cât timp rămân resturile
// în sol); legătura aer – apă – sol – hrană; exersăm pe cazuri; capcanele (apa limpede nu e neapărat curată, arderea nu face
// gunoiul să dispară, microplasticul); aplicăm: colectarea selectivă, deșeurile periculoase, SGR, două experimente sigure
// (pana în apă cu ulei, banda adezivă care prinde praful). Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-poluarea-complet', baza: 'cl3-poluarea', titlu: 'Poluarea aerului, a apei și a solului', icon: '🏭', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-poluarea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const TERMENI = [
  et('t1', 'POLUAREA = murdărirea mediului', 312, 80, '#fecaca', 26),
  et('t2', 'POLUANTUL = ce murdărește', 312, 180, '#fde68a', 24),
  et('t3', 'SURSA DE POLUARE = de unde vine', 312, 280, '#bfdbfe', 24),
];
const SURSE = [
  et('n0', 'SURSE NATURALE', 170, 50, '#bbf7d0', 24), et('o0', 'SURSE DE LA OAMENI', 454, 50, '#fecaca', 24),
  ob('n1', '🌋', 'vulcanul', 110, 160, 70), ob('n2', '⚡', 'incendiul pornit de fulger', 230, 160, 70),
  ob('o1', '🏭', 'fabrici', 380, 160, 70), ob('o2', '🚗', 'mașini', 470, 160, 70), ob('o3', '🗑️', 'gunoaie', 560, 160, 70),
  et('nb', 'cele mai multe vin de la oameni', 312, 320, '#f8fafc', 20),
];
const AER = rand([['a1', '🏭', 'fum de fabrică'], ['a2', '🏠', 'fum de sobă'], ['a3', '🚗', 'gaze de eșapament'], ['a4', '🏗️', 'praf de șantier']], 150, { m: 72 });
const PLOAIE = [ob('p1', '🏭', 'fumul urcă', 110, 260, 80), ob('p2', '☁️', 'se amestecă în nori', 312, 90, 90), ob('p3', '🌧️', 'ploaia acidă', 514, 260, 80), et('p4', 'îngălbenește pădurile, roade statuile', 312, 360, '#fecaca', 20)];
const APA = rand([['w1', '🚰', 'ape uzate'], ['w2', '🛢️', 'petrol'], ['w3', '🌾', 'îngrășăminte'], ['w4', '🧴', 'gunoaie']], 150, { m: 72 });
const ALGE = [ob('g1', '🌾', 'îngrășăminte', 110, 150, 76), ob('g2', '🟢', 'prea multe alge', 312, 150, 76), ob('g3', '🐟', 'peștii se sufocă', 514, 150, 76), et('g4', 'algele putrezesc și consumă oxigenul', 312, 300, '#bbf7d0', 20)];
const EPURARE = [ob('e1', '🏘️', 'apă uzată', 110, 150, 80), ob('e2', '🏭', 'stația de epurare', 312, 150, 80), ob('e3', '🏞️', 'apă curățată, în râu', 514, 150, 80)];
const SOL = rand([['s1', '🗑️', 'gunoaie'], ['s2', '🔋', 'baterii'], ['s3', '🛢️', 'ulei de motor'], ['s4', '🧪', 'prea multe chimicale']], 150, { m: 72 });
const TIMP = [
  et('d0', 'Cât rămâne în sol?', 312, 40, '#f8fafc', 24),
  et('d1', '🍎 coaja de măr: câteva săptămâni', 312, 110, '#bbf7d0', 22),
  et('d2', '📰 hârtia: câteva luni', 312, 180, '#d9f99d', 22),
  et('d3', '🧴 sticla de plastic: sute de ani', 312, 250, '#fed7aa', 22),
  et('d4', '🫙 borcanul de sticlă: mii de ani', 312, 320, '#fecaca', 22),
];
const LANT = rand([['l1', '🌫️', 'aer poluat'], ['l2', '🌧️', 'ploaia'], ['l3', '🟫', 'sol și râu'], ['l4', '🥕', 'plante'], ['l5', '🧒', 'noi']], 150, { m: 64 });
const CAZ = (e, l) => [ob('cz', e, l, 312, 140, 120), et('cq', 'Ce se poluează? Care e sursa?', 312, 310, '#f8fafc', 22)];
const CONTAINERE = [
  ob('cg', '🗑️', '', 90, 100, 66), et('cgt', 'galben: plastic, metal', 90, 185, '#fef08a', 16),
  ob('ca', '🗑️', '', 235, 100, 66), et('cat', 'albastru: hârtie', 235, 185, '#bfdbfe', 16),
  ob('cv', '🗑️', '', 380, 100, 66), et('cvt', 'verde: sticlă', 380, 185, '#bbf7d0', 16),
  ob('cm', '🗑️', '', 530, 100, 66), et('cmt', 'maro: resturi vegetale', 530, 185, '#d6b896', 16),
];
const SPECIALE = [...CONTAINERE, et('sp', '🔋 💡 📱 🛢️ la centre de colectare', 312, 280, '#fecaca', 20), et('sgr', 'SGR: returnăm la magazin, primim 50 de bani', 312, 350, '#e9d5ff', 18)];
const PANA = [ob('k1', '🥣', 'apă cu o lingură de ulei', 200, 140, 100), ob('k2', '🪶', 'pana se lipește', 424, 140, 100), et('k3', 'așa pățesc păsările la o pată de petrol', 312, 310, '#f8fafc', 20)];
const BANDA = [ob('b1', '🏙️', 'banda de lângă stradă', 170, 140, 100), ob('b2', '🌳', 'banda din parc', 454, 140, 100), et('b3', 'Care e mai neagră?', 312, 300, '#f8fafc', 24)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi facem o anchetă mare a naturii: aflăm ce murdărește aerul, apa și solul și cum ajunge murdăria până la noi. La final, facem un plan de apărare.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că gunoaiele murdăresc natura. Dar cum îți dai seama că un râu e poluat, dacă apa pare limpede?' },
  { c: 'B', poza: 'arata', t: 'Ajungem și la asta. Întâi, cuvintele anchetei. Poluarea înseamnă murdărirea aerului, a apei sau a solului cu substanțe și obiecte care fac rău viețuitoarelor. Ce murdărește se numește poluant, iar locul de unde vine se numește sursă de poluare.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Unele surse de poluare sunt naturale, ca un vulcan care aruncă cenușă sau un incendiu de pădure pornit de un fulger. Cele mai multe vin însă de la oameni: fabrici, mașini, gunoaie. Pe acestea le putem schimba chiar noi.', s: { obiecte: SURSE } },
  { c: 'B', q: { text: 'Ce este un poluant?', var: ['ce murdărește mediul', 'un loc curat', 'o plantă de apă'], corect: 'ce murdărește mediul', bine: 'Bravo! Fumul, petrolul sau o pungă aruncată în iarbă sunt poluanți.', rau: 'Poluantul este ce murdărește mediul: fumul, petrolul, gunoiul.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Începem cu aerul. Îl poluează fumul de la fabrici și de la sobele cu lemne sau cărbune, gazele de eșapament ale mașinilor și praful de pe șantiere. Îl poluează și fumul de la frunzele și gunoaiele arse.', s: { obiecte: AER } },
  { c: 'B', poza: 'arata', t: 'Aerul poluat ne irită ochii și gâtul și ne face să tușim. Îi îmbolnăvește mai ales pe copii și pe bătrâni. În orașele aglomerate, fumul și ceața formează un nor cenușiu, numit smog.', s: { obiecte: [ob('or', '🏙️', '', 312, 170, 130), ob('sm', '🌫️', '', 312, 70, 90), et('smt', 'smog = fum + ceață', 312, 320, '#e5e7eb', 26)] } },
  { c: 'B', poza: 'arata', t: 'Unele gaze din fum urcă până la nori și se amestecă cu picăturile de apă. Atunci cade ploaia acidă. Ea îngălbenește pădurile, otrăvește lacurile și roade încet chiar și statuile de piatră.', s: { obiecte: PLOAIE } },
  { c: 'B', q: { text: 'Cum se numește ploaia care se formează din gazele din fum?', var: ['ploaia acidă', 'roua', 'grindina'], corect: 'ploaia acidă', bine: 'Corect! Gazele din fum se amestecă în nori și fac ploaia acidă, care strică pădurile și lacurile.', rau: 'Roua și grindina sunt fenomene ale naturii. Ploaia acidă se formează din gazele din fum amestecate în nori.' }, s: { obiecte: PLOAIE } },
  { c: 'B', poza: 'arata', t: 'Acum, apa. În râuri ajung uneori ape uzate, adică ape murdare din case și din fabrici, necurățate. Apa o mai poluează gunoaiele, petrolul scurs din vapoare și îngrășămintele spălate de ploaie de pe câmpuri.', s: { obiecte: APA } },
  { c: 'B', poza: 'arata', t: 'Îngrășămintele hrănesc prea multe alge, iar lacul se face verde. Când algele mor și putrezesc, în apă rămâne prea puțin oxigen, iar peștii se sufocă. Petrolul face o pată care lipește penele păsărilor, iar ele nu mai pot zbura.', s: { obiecte: ALGE } },
  { c: 'B', poza: 'arata', t: 'De aceea, orașele au stații de epurare. Acolo, apa uzată din canalizare este curățată înainte să ajungă înapoi în râu.', s: { obiecte: EPURARE } },
  { c: 'B', poza: 'arata', t: 'Solul se poluează cu gunoaie aruncate la întâmplare, cu ulei de motor și cu prea multe substanțe chimice puse pe câmp. Din bateriile sparte ies metale otrăvitoare, ca mercurul și plumbul, care rămân mult timp în pământ.', s: { obiecte: SOL } },
  { c: 'B', poza: 'arata', t: 'Natura descompune resturile, dar în ritmuri foarte diferite. O coajă de măr dispare în câteva săptămâni, iar hârtia în câteva luni. O sticlă de plastic rămâne în sol sute de ani, iar un borcan de sticlă, mii de ani.', s: { obiecte: TIMP } },
  { c: 'B', poza: 'arata', t: 'Aerul, apa și solul sunt legate între ele. Ploaia spală fumul din aer și îl duce în sol și în râuri. Plantele iau din sol apa, împreună cu o parte din poluanți. Animalele și oamenii mănâncă plantele, așa că poluarea ajunge până la noi.', s: { obiecte: LANT } },
  { c: 'B', q: { text: 'Cum ajunge poluarea din aer în sol?', var: ['o spală ploaia', 'o duc păsările', 'nu ajunge deloc'], corect: 'o spală ploaia', bine: 'Bravo! Ploaia spală poluanții din aer și îi duce în sol și în râuri.', rau: 'Ploaia spală fumul și praful din aer și le duce în sol și în râuri. De acolo ajung în plante.' }, s: { obiecte: cu(LANT, 'l2', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu ești detectivul. Pentru fiecare caz, spui ce se poluează și care este sursa. Primul caz: un om își spală mașina în râu, cu detergent.', s: { obiecte: CAZ('🚗', 'mașina spălată în râu') } },
  { c: 'C', poza: 'gandeste', t: 'Se poluează apa râului. Sursa este omul care spală mașina: detergentul și uleiul de pe mașină ajung în apă.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Apa duce spuma și uleiul departe, la toți peștii din râu. Al doilea caz: cineva arde în curte o grămadă de frunze și pungi.', s: { obiecte: CAZ('🍂', 'frunze și pungi arse') } },
  { c: 'C', poza: 'gandeste', t: 'Se poluează doar aerul, cu fumul.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Aerul se poluează primul, cu un fum gros și urât mirositor. Dar cenușa rămâne pe pământ, iar ploaia o spală în sol. Pungile arse lasă în ea substanțe otrăvitoare, deci se poluează și solul.' },
  { c: 'B', q: { text: 'Al treilea caz: bateriile vechi sunt aruncate la groapa de gunoi. Ce se poluează mai întâi?', var: ['solul', 'aerul', 'nimic'], corect: 'solul', bine: 'Corect! Bateriile se sparg, iar metalele otrăvitoare intră în sol și apoi în apele de sub pământ.', rau: 'Bateriile sparte lasă metale otrăvitoare în sol. De acolo, ploaia le duce în apele de sub pământ.' }, s: { obiecte: CAZ('🔋', 'baterii la groapa de gunoi') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum răspund la întrebarea ta de la început. Prima capcană: apa limpede nu e neapărat curată. Unii poluanți se dizolvă în apă și nu se văd, ca zahărul în ceai, iar microbii sunt prea mici ca să-i vezi. De aceea nu bem apă din râu, oricât de limpede pare.', s: { obiecte: [ob('r1', '🏞️', 'pare limpede', 200, 150, 110), ob('r2', '🔬', 'microbi și substanțe dizolvate', 424, 150, 110)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: arderea nu face gunoiul să dispară. Gunoiul se transformă în fum și cenușă, adică se mută în aer și în sol. Și nu facem niciodată focul singuri: este periculos.', s: { obiecte: [ob('f1', '🗑️', 'gunoiul', 110, 150, 80), ob('f2', '🌫️', 'fum în aer', 312, 150, 80), ob('f3', '⚫', 'cenușă în sol', 514, 150, 80)] } },
  { c: 'B', q: { text: 'Un vecin spune că, dacă ardem gunoiul, scăpăm de poluare. Are dreptate?', var: ['nu, poluăm aerul', 'da, gunoiul dispare'], corect: 'nu, poluăm aerul', bine: 'Bravo! Gunoiul ars devine fum în aer și cenușă în sol. Poluarea doar se mută.', rau: 'Gunoiul nu dispare când arde. Se face fum, care poluează aerul, și cenușă, care poluează solul.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: plasticul nu dispare, ci se rupe în bucățele tot mai mici, numite microplastic. Ele ajung în râuri și în mări. Peștii le înghit, crezând că e hrană, iar așa plasticul ajunge și în hrana oamenilor.', s: { obiecte: rand([['m1', '🧴', 'sticla'], ['m2', '🔹', 'bucățele'], ['m3', '🐟', 'în hrana peștilor']], 150, { m: 84 }) } },
  { c: 'B', q: { text: 'Ce sunt bucățelele foarte mici de plastic din mări?', var: ['microplastic', 'nisip', 'alge'], corect: 'microplastic', bine: 'Corect! Microplasticul vine din sticle, pungi și haine sintetice și ajunge până în hrana peștilor.', rau: 'Plasticul nu putrezește, ci se rupe în bucățele mici, numite microplastic.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm acasă. Containerul galben primește plasticul și metalul: sticle, pungi, doze și conserve. Albastrul, hârtia și cartonul, iar verdele, sticla. Resturile de fructe și legume merg la compost, unde devin îngrășământ.', s: { obiecte: CONTAINERE } },
  { c: 'B', poza: 'arata', t: 'Unele deșeuri sunt periculoase, așa că le ducem la centre de colectare: bateriile, becurile, aparatele electrice stricate și uleiul folosit la gătit. Sticlele și dozele cu sigla SGR le returnăm la magazin și primim înapoi cincizeci de bani pe fiecare.', s: { obiecte: SPECIALE } },
  { c: 'B', q: { text: '📱 Unde ducem un telefon vechi, stricat?', rostit: 'Unde ducem un telefon vechi, stricat?', var: ['la centrul de colectare', 'la containerul galben', 'în pădure'], corect: 'la centrul de colectare', bine: 'Bravo! Telefoanele au baterii și metale care trebuie scoase cu grijă și refolosite.', rau: 'Aparatele electrice stricate nu merg la containerul galben. Le ducem la un centru de colectare.' }, s: { obiecte: cu(SPECIALE, 'sp', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un experiment sigur, la masa din bucătărie: turnăm o lingură de ulei de gătit într-un castron cu apă și scufundăm o pană. Uleiul se lipește de pană și se curăță foarte greu. Așa pățesc păsările când în mare se scurge petrol.', s: { obiecte: PANA } },
  { c: 'B', poza: 'arata', t: 'Al doilea experiment: cu ajutorul unui adult, lipim afară, pe pervaz, o bucată de bandă adezivă, cu partea lipicioasă în sus. Una o punem lângă stradă, alta în parc. După două zile, le privim cu lupa.', s: { obiecte: BANDA } },
  { c: 'B', q: { text: 'Banda de lângă stradă e mai neagră decât cea din parc. De ce?', var: ['din cauza mașinilor', 'din cauza copacilor', 'din cauza ploii'], corect: 'din cauza mașinilor', bine: 'Corect! Gazele și praful de la mașini se prind pe bandă. În parc, copacii opresc o parte din praf.', rau: 'Lângă stradă trec multe mașini, care fac fum și ridică praf. Copacii din parc chiar curăță aerul.' } },
  { c: 'C', poza: 'bucuros', t: 'Facem un plan de apărare! Sortăm gunoiul, mergem pe jos sau cu bicicleta pe drumuri scurte, nu ardem nimic și plantăm un copac în curtea școlii.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat în anchetă.', s: { obiecte: [], card: { titlu: '⭐ Poluarea', randuri: ['Poluantul murdărește mediul. Sursa de poluare este locul de unde vine.', 'Aerul: fum, gaze de eșapament, praf. Din ele vin smogul și ploaia acidă.', 'Apa: ape uzate, petrol, îngrășăminte. Stația de epurare o curăță.', 'Solul: gunoaie, baterii, chimicale. Plasticul rămâne sute de ani.', 'Ajutăm: sortăm, ducem deșeurile periculoase la colectare, nu ardem nimic.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Poluarea murdărește aerul, apa și solul. Fiecare poluant are o sursă, iar noi putem opri multe dintre ele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce poluează aerul?', null, 'praful de pe șantiere', ['vântul de primăvară', 'roua'], 'Fumul, gazele de eșapament și praful poluează aerul.'),
    b('În ce container punem o cutie de carton?', null, 'albastru', ['verde', 'galben'], 'Hârtia și cartonul merg în containerul albastru.'),
    b('Ce se descompune cel mai repede în sol?', null, 'o coajă de măr', ['o sticlă de plastic', 'un borcan de sticlă'], 'Resturile de fructe dispar în câteva săptămâni. Plasticul și sticla rămân sute și mii de ani.'),
    // mediu
    e('Cum se numesc apele murdare din case și din fabrici?', null, 'ape uzate', ['ape minerale', 'ape subterane'], 'Apele uzate trebuie curățate la stația de epurare.'),
    e('Ce sursă de poluare este naturală?', null, 'un vulcan', ['o fabrică', 'o mașină'], 'Vulcanii și incendiile pornite de fulger sunt surse naturale.'),
    e('Ce face petrolul vărsat în mare cu păsările?', null, 'le lipește penele', ['le hrănește', 'le încălzește'], 'Cu penele lipite de petrol, păsările nu mai pot zbura.'),
    // de gândire
    e('Un lac s-a făcut verde de alge, iar peștii mor. Ce a ajuns probabil în el?', null, 'îngrășăminte de pe câmp', ['apă de izvor', 'pietre de râu'], 'Îngrășămintele hrănesc prea multe alge. Când putrezesc, algele consumă oxigenul din apă.'),
    e('Un râu pare foarte limpede. Putem bea apă din el?', null, 'nu, poate avea microbi', ['da, e limpede', 'da, dacă e rece'], 'Microbii și substanțele dizolvate nu se văd. Bem doar apă potabilă.'),
  ];
}
