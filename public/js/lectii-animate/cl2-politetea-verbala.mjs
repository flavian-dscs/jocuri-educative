// Comunicare în limba română, clasa a II-a: cuvintele politeții – salutul potrivit momentului zilei și plecării,
// tu sau dumneavoastră (ce faci / ce faceți), refuzul politicos și respectarea părerii celuilalt. Profesor: Bipo.
import { FINAL, rand, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-politetea-verbala', titlu: 'Cuvintele politeții: salutul, cererea, respectul', icon: '🎩', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-politetea-verbala'] };
export const CAPITOLE = ['Pornim', 'Salutul potrivit', 'Tu sau dumneavoastră', 'Respectăm părerea', 'Regula'];

const scena = (e, w, m = 26) => [{ k: 'em', e, x: 312, y: 130, m: 100 }, { k: 'fr', w, box: true, m, x: 312, y: 280 }];
const ZIUA = rand([['z1', '🌅', 'Bună dimineața!'], ['z2', '☀️', 'Bună ziua!'], ['z3', '🌆', 'Bună seara!'], ['z4', '🌙', 'Noapte bună!']], 170, { m: 80 });
const TU_DV = [
  { k: 'tu', w: 'TU', box: true, bg: '#bfdbfe', m: 30, x: 170, y: 60 },
  { k: 'dv', w: 'DUMNEAVOASTRĂ', box: true, bg: '#fde68a', m: 24, x: 454, y: 60 },
  { k: 'tue', e: '🧒👨‍👩‍👧', x: 170, y: 150, m: 70 },
  { k: 'dve', e: '👩‍🏫👴', x: 454, y: 150, m: 70 },
  ...randCuv([['t1', 'Ce faci?'], ['d1', 'Ce faceți?']], 250, { m: 24 }),
  ...randCuv([['t2', 'Mulțumesc!'], ['d2', 'Vă mulțumesc!']], 330, { m: 24 }),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Cunoști cuvintele fermecate: te rog, mulțumesc, scuze. Azi aflăm cum le alegem după moment și după persoană și cum respectăm părerea altuia.' },
  { c: 'C', poza: 'gandeste', t: 'Contează și ora la care salut?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Dimineața spunem Bună dimineața. Ziua, Bună ziua. Seara, Bună seara. Iar Noapte bună spunem când mergem la culcare sau ne despărțim seara târziu.', s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'Mergi seara la vecina care te-a chemat. Cum o saluți când intri?', var: ['Bună seara!', 'Noapte bună!', 'Bună dimineața!'], corect: 'Bună seara!', bine: 'Bravo! Noapte bună spunem abia la plecare sau la culcare.', rau: 'Când ajungem seara, spunem Bună seara. Noapte bună e pentru plecare sau culcare.' }, s: { obiecte: cu(ZIUA, 'z3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La plecare spunem La revedere! Dacă ne vedem curând: Pe curând! Și putem adăuga o urare: O zi bună!', s: { obiecte: randCuv([['p1', 'La revedere!'], ['p2', 'Pe curând!'], ['p3', 'O zi bună!']], 200, { m: 24 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Colegilor și familiei le spunem tu: Ce faci? Mulțumesc! Adulților pe care nu îi cunoaștem bine și profesorilor le spunem dumneavoastră: Ce faceți? Vă mulțumesc!', s: { obiecte: TU_DV } },
  { c: 'B', poza: 'arata', t: 'Cu dumneavoastră se schimbă și cuvintele din jur. Tu știi, dar dumneavoastră știți. Tu poți, dar dumneavoastră puteți. Te rog devine vă rog.', s: { obiecte: cu(TU_DV, ['d1', 'd2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum îl întrebi pe domnul director cum se simte?', var: ['Ce faceți?', 'Ce faci?', 'Ce mai zici?'], corect: 'Ce faceți?', bine: 'Bravo! Domnului director îi vorbim cu dumneavoastră.', rau: 'Adulților le vorbim cu dumneavoastră: Ce faceți?' }, s: { obiecte: [{ k: 'em', e: '👨‍💼', x: 312, y: 160, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Doamnă bibliotecară, îmi puteți împrumuta cartea aceasta? Vă mulțumesc frumos!', s: { obiecte: scena('📕', 'Îmi puteți împrumuta…?') } },
  { c: 'B', poza: 'arata', t: 'Și un refuz poate fi politicos. Când nu putem, mulțumim și spunem de ce: Mulțumesc, dar acum nu pot, îmi fac temele. Poate altă dată!', s: { obiecte: scena('🙅', 'Mulțumesc, dar acum nu pot.') } },
  { c: 'B', q: { text: 'Un coleg te cheamă la joacă, dar ai teme. Ce spui?', var: ['Mulțumesc, dar nu pot.', 'Lasă-mă în pace!', 'Nu vreau cu tine!'], corect: 'Mulțumesc, dar nu pot.', bine: 'Perfect! Ai refuzat fără să-l superi.', rau: 'Refuzăm politicos: Mulțumesc, dar acum nu pot. Poate altă dată!' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Politețea înseamnă și să respectăm părerea celuilalt. Îl ascultăm până la capăt, apoi spunem: Înțeleg ce spui. Eu cred altfel, pentru că…', s: { obiecte: scena('👂💬', 'Înțeleg ce spui. Eu cred altfel…', 22) } },
  { c: 'B', poza: 'bucuros', t: 'Dacă celălalt are dreptate, o spunem cu bucurie: Ai dreptate! Nu m-am gândit la asta. Și dacă am greșit, spunem: Îmi pare rău.', s: { obiecte: randCuv([['a1', 'Ai dreptate!'], ['a2', 'Îmi pare rău.']], 200, { m: 28 }) } },
  { c: 'B', q: { text: 'Colegului îi place ploaia. Ție nu. Ce spui?', var: ['Înțeleg. Eu cred altfel.', 'Vorbești prostii!', 'Ploaia e urâtă, gata!'], corect: 'Înțeleg. Eu cred altfel.', bine: 'Bravo! Ai respectat părerea lui și ai spus-o pe a ta.', rau: 'Respectăm părerea celuilalt: Înțeleg. Eu cred altfel, pentru că…' }, s: { obiecte: [{ k: 'em', e: '🌧️', x: 312, y: 160, m: 130 }] } },
  { c: 'B', q: { text: 'Ce cuvânt arată respect față de un adult?', var: ['dumneavoastră', 'tu', 'măi'], corect: 'dumneavoastră', bine: 'Corect! Dumneavoastră e cuvântul respectului.', rau: 'Adulților le spunem dumneavoastră.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cuvintele politeții.', s: { obiecte: [], card: { titlu: '⭐ Cuvintele politeții', randuri: ['Salutul după moment: dimineața, ziua, seara.', 'Celor mari: dumneavoastră, vă rog, vă mulțumesc.', 'Înțeleg ce spui. Eu cred altfel, pentru că…'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Alegem salutul după moment, vorbim cu dumneavoastră adulților și respectăm părerea celuilalt.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce spui când mergi la culcare?', null, 'Noapte bună!', ['Bună ziua!', 'Bună dimineața!']),
    e('Cum saluți la prânz un vecin?', null, 'Bună ziua!', ['Noapte bună!', 'Salut, măi!']),
    e('Cum îi mulțumești doamnei învățătoare?', null, 'Vă mulțumesc!', ['Mersi, măi!', 'Gata, mersi!']),
    e('Tu poți. Dumneavoastră…?', 'Tu poți. Dumneavoastră?', 'puteți', ['poți', 'pot']),
    e('Cum refuzi politicos?', null, 'Mulțumesc, dar nu pot.', ['Nu și gata!', 'Lasă-mă!']),
    e('Colegul are dreptate. Ce spui?', null, 'Ai dreptate!', ['Ba nu!', 'Nu te ascult.']),
  ];
}
