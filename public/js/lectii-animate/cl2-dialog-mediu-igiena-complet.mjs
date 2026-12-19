// Comunicare în limba română, clasa a II-a (varianta Completă): dialoguri despre mediu și curățenie, pe larg – ce este
// mediul înconjurător; reciclarea și colectarea separată (albastru: hârtie, carton; galben: plastic, metal; verde: sticlă),
// bateriile la cutia specială, refolosirea; apa și curentul; în clasă: elevul de serviciu, aerisirea, mâinile curate
// (înainte de masă, după toaletă), strănutul în cot; cuvintele lucrului împreună (Hai să…, Ce-ar fi să…?, Bună idee!,
// Eu…, tu…) și oferta de ajutor acasă; capcane: observația care jignește, supărarea când ni se atrage atenția, „nu e
// treaba mea”, promisiunea uitată; aplicăm: curățenia în parc, cu mănuși, fără să atingem cioburile.
// Varianta De bază: cl2-dialog-mediu-igiena. Dialoguri originale. Profesor: Bipo.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-dialog-mediu-igiena-complet', baza: 'cl2-dialog-mediu-igiena', titlu: 'Dialog: natura, clasa și casa curată', icon: '♻️', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-dialog-mediu-igiena'] };
export const CAPITOLE = ['Pornim', 'Natura', 'Clasa și casa', 'Capcane', 'Aplicăm', 'Regula'];

const scena = (e, w, m = 24) => [{ k: 'em', e, x: 312, y: 120, m: 100 }, { k: 'fr', w, box: true, m, x: 312, y: 280 }];
const doua = (rau, bine, e) => [
  { k: 'em', e, x: 312, y: 60, m: 70 },
  { k: 'r1', w: rau, box: true, tai: true, m: 26, x: 312, y: 180 },
  { k: 'r2', w: bine, box: true, bg: '#bbf7d0', m: 24, x: 312, y: 290 },
];
const replici = (lista, y = 110, m = 19) => coloanaCuv(lista, y, { m }, 80).map((o, i) => ({ ...o, bg: i % 2 ? '#fde68a' : '#bbf7d0' }));
const MEDIU = rand([['m1', '🌬️', 'aerul'], ['m2', '💧', 'apa'], ['m3', '🌳', 'plantele'], ['m4', '🐦', 'animalele']], 170, { m: 80 });
const COSURI = rand([['al', '🟦', 'hârtie, carton'], ['ga', '🟨', 'plastic, metal'], ['ve', '🟩', 'sticlă']], 230, { m: 90 });
const CLASA = rand([['cl1', '🧽', 'ștergem tabla'], ['cl2', '🪴', 'udăm florile'], ['cl3', '🪟', 'aerisim']], 170, { m: 90 });
const MAINI = rand([['h1', '🧼', 'înainte de masă'], ['h2', '🚻', 'după toaletă'], ['h3', '💪', 'strănutăm în cot']], 170, { m: 90 });
const ACASA = rand([['ca1', '🛏️', 'patul făcut'], ['ca2', '🧸', 'jucării strânse'], ['ca3', '🍽️', 'farfuria la chiuvetă']], 170, { m: 90 });
const VORBE = randCuv([['v1', 'Hai să…'], ['v2', 'Bună idee!'], ['v3', 'Eu…, tu…']], 200, { m: 28, bg: '#e0f2fe' });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi purtăm dialoguri despre natură, despre clasa noastră și despre casa noastră. Învățăm ce spunem ca să avem grijă de ele împreună.' },
  { c: 'C', poza: 'bucuros', t: 'Eu am grijă de natură! Nu arunc nimic pe jos.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Mediul înconjurător înseamnă tot ce e în jurul nostru: aerul, apa, plantele, animalele. Când îl păstrăm curat, toți trăim mai sănătos.', s: { obiecte: MEDIU } },

  // Natura
  { cap: 1, c: 'B', poza: 'arata', t: 'Multe deșeuri se pot recicla, adică din ele se fac lucruri noi. De aceea le colectăm separat, fiecare fel în coșul lui. Albastru pentru hârtie și carton, galben pentru plastic și metal, verde pentru sticlă.', s: { obiecte: [{ k: 'em', e: '♻️', x: 312, y: 90, m: 90 }, ...COSURI] } },
  { c: 'B', poza: 'arata', t: 'Ascultă un dialog. Ana întreabă: Unde pun doza de suc? Fratele ei răspunde: E din metal, deci la coșul galben. Ana spune: Mulțumesc că mi-ai explicat!', s: { obiecte: [{ k: 'em', e: '🥫', x: 312, y: 90, m: 90 }, ...cu(COSURI, 'ga', { lumina: true })] } },
  { c: 'B', q: { text: 'Unde pui cutia goală de la pantofi?', var: ['la coșul albastru', 'la coșul verde', 'la coșul galben'], corect: 'la coșul albastru', bine: 'Bravo! Cutia este din carton, iar cartonul merge la coșul albastru.', rau: 'Cutia de pantofi este din carton. Cartonul merge la coșul albastru.' }, s: { obiecte: [{ k: 'em', e: '📦', x: 312, y: 90, m: 90 }, ...COSURI] } },
  { c: 'B', poza: 'arata', t: 'Bateriile vechi nu le aruncăm la gunoi, pentru că strică pământul și apa. Le ducem, cu un adult, la cutia specială din magazin.', s: { obiecte: scena('🔋', 'Bateriile vechi, la cutia specială.') } },
  { c: 'B', poza: 'arata', t: 'Putem și refolosi lucrurile, adică le mai folosim o dată. Un borcan gol devine suport de creioane. O sacoșă de pânză ține ani întregi, în locul pungilor de plastic.', s: { obiecte: rand([['f1', '🫙', 'suport de creioane'], ['f2', '👜', 'sacoșă de pânză']], 170, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Avem grijă și de apă. Matei o întreabă pe Ioana: Închizi robinetul cât te speli pe dinți? Ioana răspunde: Bună idee! Nu m-am gândit.', s: { obiecte: [{ k: 'em', e: '🚰', x: 312, y: 70, m: 80 }, ...replici([['r1', '— Închizi robinetul cât te speli pe dinți?'], ['r2', '— Bună idee! Nu m-am gândit.']], 200)] } },
  { c: 'B', q: { text: 'Pleci din clasă și nu mai rămâne nimeni. Lumina e aprinsă. Ce faci?', var: ['sting lumina', 'o las aprinsă', 'aprind mai multe'], corect: 'sting lumina', bine: 'Corect! Așa nu risipim curentul.', rau: 'Când nu mai e nimeni în cameră, stingem lumina, ca să nu risipim curentul.' }, s: { obiecte: [{ k: 'em', e: '💡', x: 312, y: 160, m: 130 }] } },

  // Clasa și casa
  { cap: 2, c: 'B', poza: 'arata', t: 'În clasă, fiecare are grijă de banca lui. Elevul de serviciu șterge tabla, udă florile și aerisește clasa în pauză. A aerisi înseamnă să deschidem geamul, ca să intre aer curat.', s: { obiecte: CLASA } },
  { c: 'B', poza: 'arata', t: 'Curățenia începe cu noi. Ne spălăm pe mâini cu apă și săpun înainte de masă și după toaletă. Când strănutăm, ne acoperim gura cu cotul sau cu un șervețel.', s: { obiecte: MAINI } },
  { c: 'B', q: { text: 'Colegul vrea să mănânce sandvișul după ce s-a jucat afară. Ce îi spui?', var: ['Hai să ne spălăm pe mâini!', 'Mănâncă repede!', 'Nu-mi pasă.'], corect: 'Hai să ne spălăm pe mâini!', bine: 'Bravo! Înainte de masă ne spălăm pe mâini. Ai și propus să o faceți împreună.', rau: 'Înainte de masă ne spălăm pe mâini. Îi spunem prietenos: Hai să ne spălăm pe mâini!' }, s: { obiecte: cu(MAINI, 'h1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când lucrăm împreună, folosim cuvinte potrivite. Propunem: Hai să… sau Ce-ar fi să…? Răspundem: Bună idee! Apoi ne împărțim treaba: Eu fac asta, tu faci aceea.', s: { obiecte: VORBE } },
  { c: 'B', poza: 'arata', t: 'Ascultă cum își împart treaba Sara și Andrei. Sara: Ce-ar fi să aranjăm biblioteca clasei? Andrei: Bună idee! Eu șterg rafturile, tu pui cărțile la loc.', s: { obiecte: replici([['r1', '— Ce-ar fi să aranjăm biblioteca clasei?'], ['r2', '— Bună idee! Eu șterg rafturile, tu pui cărțile la loc.']], 150, 17) } },
  { c: 'B', poza: 'arata', t: 'Acasă, curățenia e treaba tuturor. Ne facem patul, ne strângem jucăriile și ducem farfuria la chiuvetă după masă. Și ne oferim ajutorul: Mamă, cu ce te pot ajuta?', s: { obiecte: ACASA } },
  { c: 'C', poza: 'bucuros', t: 'Tata, eu pun masa, iar tu speli vasele. Apoi ne jucăm împreună?', s: { obiecte: [{ k: 'em', e: '🍽️🧽', x: 312, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Bunicul curăță zăpada din curte. Ce îi spui?', var: ['Te pot ajuta, bunicule?', 'Eu mă uit la televizor.', 'Fă tu tot!'], corect: 'Te pot ajuta, bunicule?', bine: 'Perfect! Ți-ai oferit ajutorul cu o întrebare politicoasă.', rau: 'Ne oferim ajutorul: Te pot ajuta, bunicule?' }, s: { obiecte: [{ k: 'em', e: '👴❄️', x: 312, y: 160, m: 120 }] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cuvintele care jignesc. Dacă un coleg aruncă o hârtie pe jos, nu strigăm: Iar ai făcut mizerie! Spunem calm: Te rog, pune hârtia la coș. Coșul e lângă ușă.', s: { obiecte: doua('Iar ai făcut mizerie!', 'Te rog, pune hârtia la coș.', '📄') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ne supărăm când cineva ne atrage atenția. Mai bine spunem: Ai dreptate, mulțumesc că mi-ai spus! Și reparăm imediat.', s: { obiecte: scena('🙂', 'Ai dreptate, mulțumesc că mi-ai spus!', 22) } },
  { c: 'B', q: { text: 'Colega îți spune: Ai uitat robinetul deschis. Ce răspunzi?', var: ['Ai dreptate, mulțumesc!', 'Nu e treaba ta!', 'Las-o să curgă!'], corect: 'Ai dreptate, mulțumesc!', bine: 'Bravo! Ai mulțumit pentru observație. Acum închizi robinetul.', rau: 'Nu ne supărăm. Spunem: Ai dreptate, mulțumesc! Și închidem robinetul.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: spunem Nu e treaba mea. Curățenia clasei și a naturii este treaba tuturor. Și când promitem ceva, de exemplu Eu șterg tabla!, ne ținem de cuvânt.', s: { obiecte: doua('Nu e treaba mea.', 'Este treaba tuturor.', '🤝') } },
  { c: 'B', q: { text: 'Ai promis că uzi azi florile clasei. Ce faci?', var: ['le ud, cum am promis', 'uit de ele', 'las pe altcineva'], corect: 'le ud, cum am promis', bine: 'Corect! Ne ținem de cuvânt. Colegii se pot baza pe noi.', rau: 'Ce promitem, facem. Uzi florile, cum ai promis.' }, s: { obiecte: cu(CLASA, 'cl2', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o situație adevărată. Clasa face curățenie în parcul de lângă școală. Doamna învățătoare spune: Lucrăm doar cu mănuși, iar cioburile le lăsăm unui adult.', s: { obiecte: scena('🌳🧤', 'Cu mănuși! Cioburile le strânge un adult.', 22) } },
  { c: 'B', poza: 'arata', t: 'Ascultă cum se organizează echipa. Dan: Ce-ar fi să strângem întâi plasticul? Eli: Bună idee! Eu țin sacul galben, tu pui sticlele de plastic în el.', s: { obiecte: [{ k: 'em', e: '🟨🧴', x: 312, y: 60, m: 70 }, ...replici([['r1', '— Ce-ar fi să strângem întâi plasticul?'], ['r2', '— Bună idee! Eu țin sacul, tu pui sticlele de plastic.']], 190, 17)] } },
  { c: 'B', q: { text: 'Eli găsește un ciob de sticlă în iarbă. Ce face?', var: ['cheamă un adult', 'îl ia cu mâna', 'îl aruncă în lac'], corect: 'cheamă un adult', bine: 'Bravo! Cioburile taie. Le strânge un adult, cu grijă.', rau: 'Cioburile nu le atingem, pentru că taie. Chemăm un adult.' } },
  { c: 'C', poza: 'bucuros', t: 'La sfârșit, le spunem tuturor: Mulțumim pentru ajutor! Ce frumos e parcul curat!', s: { obiecte: [{ k: 'em', e: '🌳✨', x: 312, y: 160, m: 120 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum avem grijă împreună de natură, de clasă și de casă.', s: { obiecte: [], card: { titlu: '⭐ Avem grijă împreună', randuri: ['Colectăm separat: hârtie la albastru, plastic și metal la galben, sticlă la verde.', 'Bateriile, la cutia specială. Refolosim ce se poate.', 'Mâini curate: înainte de masă și după toaletă.', 'Propunem: Hai să… Răspundem: Bună idee! Împărțim treaba.', 'Fără jigniri: Te rog, pune la coș. Ai dreptate, mulțumesc!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Colectăm separat, nu risipim apa și curentul, ne ajutăm la curățenie și vorbim politicos.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('La ce coș pui ziarele vechi?', null, 'albastru', ['verde', 'galben'], 'Hârtia și cartonul merg la coșul albastru.'),
    b('La ce coș pui un borcan gol de sticlă?', null, 'verde', ['albastru', 'galben'], 'Sticla merge la coșul verde.'),
    b('Când ne spălăm pe mâini?', null, 'înainte de masă', ['doar duminica', 'niciodată'], 'Ne spălăm pe mâini înainte de masă și după toaletă.'),
    // mediu
    e('Unde ducem bateriile vechi?', null, 'la cutia specială', ['la coșul de gunoi', 'în iarbă'], 'Bateriile strică pământul și apa. Le ducem la cutia specială din magazin.'),
    e('Cum propui colegilor să udați florile?', null, 'Hai să udăm florile!', ['Udați florile!', 'Nu-mi pasă de flori.'], 'Propunem prietenos: Hai să… sau Ce-ar fi să…?'),
    e('Colegul aruncă o hârtie pe jos. Ce îi spui?', null, 'Te rog, pune-o la coș.', ['Iar ai făcut mizerie!', 'Nu e treaba mea.'], 'Atragem atenția calm și politicos, fără să jignim.'),
    // de gândire
    e('Cineva îți spune că ai uitat lumina aprinsă. Ce răspunzi?', null, 'Ai dreptate, mulțumesc!', ['Nu mă interesează!', 'Las-o așa!'], 'Mulțumim pentru observație și reparăm imediat.'),
    e('În parc găsești un ciob. Ce faci?', null, 'chem un adult', ['îl iau cu mâna', 'îl arunc mai departe'], 'Cioburile taie. Nu le atingem, chemăm un adult.'),
  ];
}
