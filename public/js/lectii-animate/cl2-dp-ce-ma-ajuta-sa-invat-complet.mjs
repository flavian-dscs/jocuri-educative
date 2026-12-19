// Dezvoltare personală, clasa a II-a (varianta Completă): Ce mă ajută și ce mă încurcă atunci când învăț, pe larg –
// atenția (gândul la un singur lucru), locul și masa pregătită, corpul odihnit, pauzele (douăzeci de minute de lucru,
// cinci de pauză); hoții de atenție din afară și din noi (oboseala, foamea, o supărare); exersăm: camera lui Matei,
// tema împărțită în bucăți mici, învățăm în mai multe feluri; capcanele (două lucruri deodată, renunțarea la prima
// greșeală – perseverența, rușinea de a întreba și copiatul); aplicăm: pregătesc, lucrez, verific; învățăm și în
// afara școlii. Profesor: Inimi.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-dp-ce-ma-ajuta-sa-invat-complet', baza: 'cl2-dp-ce-ma-ajuta-sa-invat', titlu: 'Ce mă ajută și ce mă încurcă când învăț', icon: '📚', clasa: 2, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-dezvoltare-ce-ma-ajuta-sa-invat'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });

const LOC = rand([['masa', '🪑', 'loc liniștit'], ['lumina', '💡', 'lumină bună'], ['caiet', '📓', 'doar ce îmi trebuie']], 150, { m: 90 });
const MATERIALE = rand([['m1', '📓', 'caietul'], ['m2', '📘', 'manualul'], ['m3', '✏️', 'creionul ascuțit'], ['m4', '🧽', 'guma']], 150, { m: 80 });
const CORP = rand([['c1', '😴', 'somn bun'], ['c2', '🍎', 'o gustare'], ['c3', '💧', 'apă'], ['c4', '🤸', 'mișcare în pauză']], 150, { m: 80 });
const HOTI = [
  et('h1', 'DIN AFARĂ', 160, 40, '#fecaca', 24),
  ...coloanaCuv([['ha1', '📱 telefonul'], ['ha2', '📺 televizorul pornit'], ['ha3', '🔊 gălăgia']], 115, { m: 22, bg: '#f8fafc' }, 64, 160),
  et('h2', 'DIN MINE', 464, 40, '#fecaca', 24),
  ...coloanaCuv([['hm1', '🥱 oboseala'], ['hm2', '🍽️ foamea'], ['hm3', '😟 o supărare']], 115, { m: 22, bg: '#f8fafc' }, 64, 464),
];
// camera lui Matei: ce ajută (a) și ce încurcă (i)
const CAMERA = [['lampa', '💡', 'lampa', 'a'], ['tv', '📺', 'televizorul pornit', 'i'], ['caiet', '📓', 'caietul', 'a'], ['jucarii', '🧸', 'jucării pe masă', 'i'], ['apa', '💧', 'apa', 'a'], ['tel', '📱', 'telefonul', 'i']];
const camera = (gasit) => CAMERA.map(([k, e, l, fel], i) => ({ k, e, l, m: 70, x: 104 + (i % 3) * 208, y: i < 3 ? 90 : 250, ...(gasit && fel === 'i' ? { tai: true } : {}), ...(gasit && fel === 'a' ? { lumina: true } : {}) }));
const BUCATI = coloanaCuv([['b1', '⬜ exercițiul 1'], ['b2', '⬜ exercițiul 2'], ['b3', '⬜ lectura'], ['b4', '⬜ problema']], 70, { m: 24, bg: '#e0f2fe' }, 70);
const bifat = (n) => BUCATI.map((o, i) => (i < n ? { ...o, w: o.w.replace('⬜', '✅'), bg: '#bbf7d0' } : o));
const PLAN = coloanaCuv([
  ['p1', '1. Pregătesc: loc, lumină, materiale'],
  ['p2', '2. Lucrez: pe bucăți, cu pauze'],
  ['p3', '3. Verific: recitesc și corectez'],
], 90, { m: 22, bg: '#fbcfe8' }, 90);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi aflăm pe larg ce ne ajută să învățăm, ce ne încurcă și cum ne descurcăm când ceva pare greu.', s: { obiecte: [{ k: 'carte', e: '📚', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Uneori citesc o pagină întreagă și apoi nu-mi amintesc nimic din ea. De ce se întâmplă asta?' },
  { c: 'B', poza: 'arata', t: 'Pentru că gândul a plecat în altă parte. Ca să învățăm, avem nevoie de atenție. Atenția înseamnă să-ți ții gândul la un singur lucru, de exemplu la exercițiul din fața ta.', s: { obiecte: [{ k: 'carte', e: '📚', x: 312, y: 130, m: 110 }, { ...et('def', 'Atenția: gândul la un singur lucru', 312, 300, '#bbf7d0', 26), lumina: true }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Atenția seamănă cu o lanternă. Luminează bine un singur loc. Dacă o muți încoace și încolo, nu mai vezi nimic clar.', s: { obiecte: [{ k: 'lant', e: '🔦', x: 200, y: 160, m: 110 }, { k: 'caiet', e: '📓', l: 'exercițiul de acum', x: 440, y: 160, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Ne ajută un loc liniștit, cu lumină bună. Pe masă stă doar ce ne trebuie pentru tema de acum. Restul lucrurilor așteaptă în altă parte.', s: { obiecte: LOC } },
  { c: 'B', poza: 'arata', t: 'Înainte să începem, pregătim materialele: caietul, manualul, creionul ascuțit și guma. Așa nu ne ridicăm de zece ori să căutăm ceva.', s: { obiecte: MATERIALE } },
  { c: 'B', q: { text: 'Ce pui pe masă înainte de temă?', var: ['caietul și penarul', 'toate jucăriile', 'telefonul pornit'], corect: 'caietul și penarul', bine: 'Corect! Pe masă stau doar lucrurile de care ai nevoie pentru temă. Jucăriile și telefonul așteaptă.', rau: 'Pe masă punem doar ce ne trebuie pentru temă: caietul, manualul și penarul. Jucăriile și telefonul ne fură atenția.' } },
  { c: 'B', poza: 'arata', t: 'Ne ajută și corpul odihnit. Somnul bun, o gustare sănătoasă și un pahar cu apă îi dau creierului putere. La fel și puțină mișcare în pauză.', s: { obiecte: CORP } },
  { c: 'B', poza: 'arata', t: 'Lucrăm cam douăzeci de minute, apoi facem o pauză de cinci minute. Ne ridicăm, bem apă, ne întindem. Dacă tema e mai lungă, mai lucrăm încă douăzeci de minute.', s: { obiecte: [et('l1', '20 min lucru', 110, 120, '#bbf7d0', 24), et('pz', '5 min pauză', 312, 120, '#fde68a', 24), et('l2', '20 min lucru', 514, 120, '#bbf7d0', 24)], creta: ['20 + 5 + 20 = ?'], cretaY: 230 } },
  { c: 'B', q: { text: '20 + 5 + 20 = ?', rostit: 'Douăzeci de minute de lucru, cinci minute de pauză și încă douăzeci de minute de lucru. Câte minute sunt în total?', var: [45, 40, 25], corect: 45, bine: 'Corect! Douăzeci plus cinci fac douăzeci și cinci, plus încă douăzeci fac patruzeci și cinci de minute. Cu pauza la mijloc, a doua parte merge mai ușor.', rau: 'Adunăm pe rând: douăzeci plus cinci egal douăzeci și cinci, apoi plus douăzeci egal patruzeci și cinci de minute.' } },
  { c: 'B', poza: 'arata', t: 'Acum hoții de atenție. Unii vin din afară: telefonul, televizorul pornit, gălăgia. Alții vin din noi: oboseala, foamea sau o supărare care nu ne iese din minte.', s: { obiecte: HOTI, creta: [] } },
  { c: 'B', q: { text: 'Te-ai certat cu un prieten și te tot gândești la asta. De unde vine acest hoț de atenție?', var: ['din mine', 'din afară'], corect: 'din mine', bine: 'Corect! Grijile și supărările vin din noi. Ne ajută să vorbim cu cineva drag înainte de temă. Apoi mintea e mai liberă.', rau: 'Supărarea e în gândurile noastre, deci vine din noi. Ne ajută să povestim cuiva drag, apoi să ne apucăm de temă.' }, s: { obiecte: cu(HOTI, 'hm3', { lumina: true, bg: '#fde68a' }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Uite camera lui Matei la ora temei. Găsește ce îl ajută și ce îl încurcă.', s: { obiecte: camera(false) } },
  { c: 'C', poza: 'gandeste', t: 'Îl ajută lampa, caietul și apa. Îl încurcă televizorul pornit, telefonul și jucăriile de pe masă.', s: { obiecte: camera(true) } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Matei închide televizorul, lasă telefonul în altă cameră și pune jucăriile în cutie. În două minute, camera devine un loc bun de învățat.' },
  { c: 'B', poza: 'arata', t: 'Când tema pare mare, o împărțim în bucăți mici. Întâi primul exercițiu, apoi al doilea, apoi lectura. Bifăm fiecare bucată terminată și vedem cât am lucrat.', s: { obiecte: bifat(2) } },
  { c: 'B', q: { text: 'Tema are multe exerciții și ți se pare prea mare. Ce faci?', var: ['le iau pe rând', 'renunț', 'toate deodată'], corect: 'le iau pe rând', bine: 'Bravo! Le iei pe rând, iar după fiecare pui o bifă. Bucățile mici nu mai par grele.', rau: 'O temă mare o împărțim în bucăți mici și le luăm pe rând. După fiecare bucată, punem o bifă.' }, s: { obiecte: bifat(4) } },
  { c: 'B', poza: 'arata', t: 'Învățăm mai bine când folosim mai multe căi. Citim, spunem cu voce tare, desenăm și îi explicăm cuiva. Fiecare copil descoperă ce i se potrivește.', s: { obiecte: rand([['k1', '👀', 'citesc'], ['k2', '🗣️', 'spun cu voce tare'], ['k3', '✏️', 'desenez'], ['k4', '👂', 'explic cuiva']], 150, { m: 80 }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: două lucruri deodată. Tema cu desenele pornite pare mai veselă. Dar atenția sare de la una la alta, tema durează mai mult și apar greșeli.', s: { obiecte: [{ k: 'tv', e: '📺', l: 'desene pornite', x: 200, y: 140, m: 100 }, { k: 'caiet', e: '📓', l: 'tema', x: 424, y: 140, m: 100 }, et('r', 'Un singur lucru odată.', 312, 300, '#fde68a', 26)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să renunțăm la prima greșeală. Greșeala nu e o rușine, ne arată ce mai avem de învățat. Cine nu renunță când e greu și mai încearcă o dată este perseverent.', s: { obiecte: [{ k: 'gres', e: '🔁', l: 'mai încerc o dată', x: 312, y: 130, m: 110 }, { ...et('def2', 'Perseverent: nu renunț când e greu.', 312, 300, '#bbf7d0', 24), lumina: true }] } },
  { c: 'B', q: { text: 'Ai greșit un exercițiu. Ce faci?', var: ['mai încerc o dată', 'rup foaia', 'renunț'], corect: 'mai încerc o dată', bine: 'Foarte bine! Caută unde a apărut greșeala și încearcă din nou. Așa se învață.', rau: 'Greșeala ne ajută să învățăm. Căutăm unde am greșit și mai încercăm o dată.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ne e rușine să întrebăm și copiem de la coleg. Tema pare gata, dar noi tot n-am înțeles. Mai bine întrebăm politicos: Nu am înțeles cerința. Îmi puteți explica, vă rog?', s: { obiecte: [{ k: 'intreb', e: '🙋', l: 'întreb', x: 312, y: 120, m: 110 }, et('f', 'Nu am înțeles cerința. Îmi puteți explica, vă rog?', 312, 290, '#e0f2fe', 22)] } },
  { c: 'B', q: { text: 'Cum ceri ajutorul doamnei învățătoare?', var: ['Îmi explicați, vă rog?', 'Nu știu și gata!', 'Fă-mi tema!'], corect: 'Îmi explicați, vă rog?', bine: 'Bravo! O întrebare politicoasă deschide drumul. Poți întreba și părinții sau un coleg care a înțeles.', rau: 'Cerem ajutorul politicos: Îmi explicați, vă rog? Să întrebi este semn că vrei să înțelegi.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. Pentru orice temă ai trei pași. Întâi pregătești locul și materialele. Apoi lucrezi pe bucăți, cu pauze. La sfârșit verifici.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Verificarea e ultimul pas. Recitești ce ai scris, vezi dacă ai răspuns la cerință și cauți greșelile mici. Mulți copii sar peste el, dar aici prindem greșelile.', s: { obiecte: cu(PLAN, 'p3', { lumina: true, bg: '#bbf7d0' }) } },
  { c: 'B', q: { text: 'Ai terminat tema. Care e ultimul pas?', var: ['verific ce am scris', 'închid repede caietul', 'mă uit la desene'], corect: 'verific ce am scris', bine: 'Exact! Recitești și corectezi. Abia apoi închizi caietul.', rau: 'Ultimul pas este verificarea: recitim ce am scris și corectăm greșelile mici.' } },
  { c: 'B', poza: 'arata', t: 'Nu învățăm doar la școală. Învățăm o rețetă de la bunici, aflăm despre plante în parc și despre trecut la muzeu. Curiozitatea ne ajută peste tot.', s: { obiecte: rand([['n1', '🍲', 'o rețetă'], ['n2', '🌳', 'în parc'], ['n3', '🏛️', 'la muzeu']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Mâine îmi pregătesc masa, închid televizorul, lucrez pe bucăți și la final verific. Iar dacă nu înțeleg, întreb!', s: { obiecte: cu(PLAN, ['p1', 'p2', 'p3'], { bg: '#bbf7d0' }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce te ajută să înveți și ține hoții de atenție departe.', s: { obiecte: [], card: { titlu: '⭐ Ce mă ajută să învăț', randuri: ['Atenția: gândul la un singur lucru.', 'Loc liniștit, masă pregătită, pauze scurte.', 'Hoți de atenție: ecranele, gălăgia, oboseala.', 'Greșesc? Mai încerc. Nu înțeleg? Întreb.', 'Pregătesc, lucrez, verific.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne ajută atenția, liniștea, masa pregătită și pauzele. Ne încurcă ecranele pornite, gălăgia, oboseala și supărările.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce te ajută să înveți?', null, 'un loc liniștit', ['televizorul pornit', 'gălăgia']),
    b('Ce înseamnă atenția?', null, 'gândul la un lucru', ['gândul peste tot', 'un joc nou'], 'Atenția înseamnă să-ți ții gândul la un singur lucru, de exemplu la exercițiul de acum.'),
    b('Cât lucrăm până la o pauză scurtă?', null, 'cam douăzeci de minute', ['cam trei ore', 'un minut'], 'Lucrăm cam douăzeci de minute, apoi facem o pauză de cinci minute.'),
    // mediu
    e('🥱 Oboseala este un hoț de atenție venit...', 'Oboseala este un hoț de atenție venit de unde?', 'din mine', ['din afară'], 'Oboseala, foamea și supărările vin din noi. Telefonul și gălăgia vin din afară.'),
    e('Tema pare prea lungă. Ce faci?', null, 'o împart în bucăți', ['renunț', 'o las pe mâine'], 'O temă mare o împărțim în bucăți mici și le luăm pe rând.'),
    e('Ai greșit o problemă. Ce faci?', null, 'mai încerc o dată', ['renunț', 'rup caietul'], 'Greșeala ne arată ce mai avem de învățat. Cine mai încearcă o dată este perseverent.'),
    // de gândire
    e('Lucrez 20 de minute, fac 5 minute pauză, apoi încă 20. Câte minute în total?', 'Lucrez douăzeci de minute, fac cinci minute pauză, apoi încă douăzeci de minute. Câte minute sunt în total?', 45, [25, 40], 'Adunăm pe rând: douăzeci plus cinci egal douăzeci și cinci, plus douăzeci egal patruzeci și cinci.'),
    e('Un coleg îți dă tema lui să o copiezi. Ce e mai bine?', null, 'întreb ce n-am înțeles', ['o copiez', 'nu fac nimic'], 'Copiatul nu ne ajută să înțelegem. Întrebăm politicos ce nu am înțeles.'),
  ];
}
