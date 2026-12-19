// Educație fizică, clasa a III-a: Parcursuri aplicative și ștafete pe echipe: construim un parcurs sigur din mai multe deprinderi, ștafeta simplă, cu obiect și în suveică, regulile predării, planul echipei și penalizările. Profesor: Iepu.
import { coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-stafete-pe-echipe', titlu: 'Parcursuri și ștafete pe echipe', icon: '🏁', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-parcursuri-stafete'] };
export const CAPITOLE = ['Pornim', 'Parcursul nostru', 'Ștafetele', 'Planul echipei', 'Regula'];

const STATII = coloanaCuv([['s1', '1. Alerg printre jaloane'], ['s2', '2. Sar din cerc în cerc'], ['s3', '3. Mă târăsc pe sub coardă'], ['s4', '4. Arunc mingea în coș']], 80, { m: 24 }, 62);
const STAFETE = coloanaCuv([['t1', 'Ștafeta simplă: atingem palma'], ['t2', 'Ștafeta cu obiect: predăm'], ['t3', 'Ștafeta în suveică: față în față']], 110, { m: 24 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Ai trecut deja prin stațiile unui parcurs aplicativ: echilibru, escaladare, târâre, tracțiune. Azi construim un parcurs al nostru și ne întrecem în ștafete pe echipe.', s: { obiecte: [{ k: 'd', e: '🏁', x: 312, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un parcurs bun leagă mai multe deprinderi: alergăm, sărim, ne târâm și aruncăm. Fiecare stație are un semn ușor de văzut: un jalon, un cerc pe jos, o coardă întinsă jos.', s: { obiecte: STATII } },
  { c: 'B', poza: 'arata', t: 'Între stații lăsăm loc liber, iar traseul se vede clar, cu jaloane colorate. Fiecare copil știe de unde pornește, pe unde trece și unde se termină parcursul.', s: { obiecte: cu(STATII, ['s1', 's4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să propun și eu o stație?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur că da! Spui ideea ta, iar echipa și profesorul verifică dacă e sigură: fără obiecte tari pe jos și fără sărituri de la înălțime.' },
  { c: 'B', q: { text: 'Ce verificăm mai întâi la o stație nouă?', var: ['dacă e sigură', 'dacă e grea', 'dacă e lungă'], corect: 'dacă e sigură', bine: 'Corect! Întâi siguranța, apoi distracția.', rau: 'Prima întrebare e mereu: este sigură? Fără obiecte tari și fără sărituri de sus.' } },
  { c: 'B', poza: 'arata', t: 'Acasă, cu un adult, poți face un mini-parcurs într-un loc liber: mergi pe o bandă lipită pe podea, sari peste o pernă, te târăști pe sub o eșarfă ținută de adult și arunci un ghem de șosete în coș.', s: { obiecte: [{ k: 'casa', e: '🏠', x: 312, y: 150, m: 110, l: 'mini-parcurs, cu un adult' }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ștafeta simplă: fiecare echipă stă în coloană, în spatele liniei de start. Primul parcurge traseul, se întoarce și atinge palma următorului. Abia atunci pornește acesta.', s: { obiecte: cu(STAFETE, 't1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ștafeta cu obiect: în loc să atingem palma, predăm un obiect, de exemplu un bețișor sau o minge. Cel care primește întinde mâna cu palma deschisă și pornește doar după ce ține bine obiectul.', s: { obiecte: cu(STAFETE, 't2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ștafeta în suveică: echipa se împarte în două grupe, așezate față în față, la capetele traseului. Alergăm spre grupa din față și predăm obiectul primului copil de acolo. Apoi ne așezăm la coada acelei coloane.', s: { obiecte: cu(STAFETE, 't3', { lumina: true }) } },
  { c: 'B', q: { text: 'Când pornește colegul următor la ștafeta cu obiect?', var: ['când ține obiectul', 'când vede colegul', 'când vrea el'], corect: 'când ține obiectul', bine: 'Bravo! Pornește numai cu obiectul în mână.', rau: 'Pornește abia după ce ține bine obiectul primit. Altfel, ștafeta nu e corectă.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă scap mingea pe drum?' },
  { c: 'B', poza: 'arata', t: 'O ridici chiar tu și continui din locul în care a căzut. Nu o împingi cu piciorul înainte. La fel, dacă dărâmi un jalon, îl pui la loc.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'O echipă bună își face un plan. Stabilim împreună ordinea: cine pornește primul și cine încheie ștafeta. Toți aleargă, fiecare o dată, chiar dacă unii sunt mai rapizi.', s: { obiecte: [{ k: 'plan', e: '📋', x: 312, y: 150, m: 110, l: 'planul echipei' }] } },
  { c: 'B', poza: 'arata', t: 'Cât timp aleargă un coleg, ceilalți stau în coloană, în spatele liniei, și îl încurajează pe nume. Nu ies pe traseu și nu-l trag de mână.' },
  { c: 'B', q: { text: 'Ce fac colegii cât timp aleargă un coechipier?', var: ['îl încurajează', 'ies pe traseu', 'se joacă'], corect: 'îl încurajează', bine: 'Corect! Stau în coloană și îl încurajează.', rau: 'Colegii rămân în spatele liniei și îl încurajează, fără să iasă pe traseu.' } },
  { c: 'B', poza: 'arata', t: 'La final, profesorul anunță ordinea, dar numără și greșelile: o stație sărită, un jalon lăsat jos sau o predare greșită aduc penalizări. Câștigă echipa rapidă și corectă.', s: { obiecte: [], creta: ['rapid + corect = victorie'], cretaY: 200 } },
  { c: 'B', q: { text: 'O echipă a ajuns prima, dar a sărit o stație. Ce se întâmplă?', var: ['primește penalizare', 'câștigă oricum', 'repetă doar startul'], corect: 'primește penalizare', bine: 'Corect! Viteza contează doar dacă respectăm traseul.', rau: 'Cine sare o stație primește penalizare. Câștigă echipa rapidă și corectă.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: un parcurs bun e sigur și clar, la ștafetă pornim doar după predare, iar echipa câștigă împreună, rapid și corect.', s: { creta: [], obiecte: [], card: { titlu: '⭐ Parcursuri și ștafete', randuri: ['Parcursul: stații sigure, traseu clar', 'Pornesc doar după predare', 'Scap obiectul: îl ridic și continui', 'Colegii stau în spatele liniei', 'Câștigăm rapid și corect'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La ștafetă pornim doar după ce primim palma sau obiectul, iar colegii stau în spatele liniei. Dacă scăpăm ceva, ridicăm și continuăm. Câștigă echipa rapidă și corectă.' });
  return [
    e('La ștafeta simplă, următorul pornește când...', null, 'îi atinge palma colegul', ['vrea el', 'aude aplauze']),
    e('Am scăpat mingea pe traseu. O...', null, 'ridic și continui', ['las acolo', 'împing cu piciorul']),
    e('La ștafeta în suveică, după predare merg...', null, 'la coada coloanei', ['acasă', 'înapoi la start']),
    e('Am dărâmat un jalon. Îl...', null, 'pun la loc', ['las jos', 'arunc']),
    e('🚩 Colegii care își așteaptă rândul stau...', 'Unde stau colegii care își așteaptă rândul?', 'în spatele liniei', ['pe traseu', 'lângă jalon']),
    e('La o stație nouă verificăm mai întâi dacă e...', null, 'sigură', ['grea', 'colorată']),
  ];
}
