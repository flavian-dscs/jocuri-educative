// Comunicare în limba română, clasa pregătitoare: Simboluri din jurul nostru – metrou (M), spital (H),
// informații (i), farmacie, intrare, ieșire, trecere de pietoni, semafor. Ce înseamnă fiecare. Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-simboluri', titlu: 'Simbolurile din jurul nostru', icon: '🚇', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-simboluri'] };
export const CAPITOLE = ['Pornim', 'În oraș', 'Pe stradă', 'Intrare și ieșire', 'Încearcă tu', 'Regula'];

// un semn: litera sau desenul pe un panou colorat, cu ce înseamnă dedesubt
const semn = (k, w, bg, l, x = 312, y = 150, m = 70) => ({ k, w, box: true, bg, c: '#fff', m, x, y, l });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ne plimbăm prin oraș și citim semnele. Ele ne spun ceva fără să scrie multe cuvinte.' },
  { c: 'C', poza: 'gandeste', t: 'Cum poate un semn să vorbească?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Litera M mare, pe un panou, ne arată intrarea la metrou, trenul care merge pe sub pământ.', s: { obiecte: [semn('m', 'M', '#dc2626', 'metrou', 220), { k: 'tr', e: '🚇', x: 430, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Litera H pe un panou albastru ne arată spitalul, unde doctorii îi îngrijesc pe cei bolnavi.', s: { obiecte: [semn('h', 'H', '#2563eb', 'spital', 220), { k: 'sp', e: '🏥', x: 430, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Litera i ne arată locul unde primim informații: unde e o stradă, cum ajungem undeva. Crucea verde ne arată farmacia, unde găsim medicamente.', s: { obiecte: [semn('i', 'i', '#0891b2', 'informații', 200), semn('f', '✚', '#16a34a', 'farmacie', 424)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe stradă, dungile albe ne arată trecerea de pietoni. Pe aici traversăm, cu un adult, după ce ne asigurăm.', s: { obiecte: [{ k: 'tp', e: '🚸', l: 'trecere de pietoni', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Semaforul ne vorbește cu lumini: roșu înseamnă stai, verde înseamnă poți trece.', s: { obiecte: rand([['r', '🔴', 'stai'], ['v', '🟢', 'treci']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Omulețul de la semafor este roșu. Ce faci?', rostit: 'Omulețul de la semafor este roșu. Ce faci?', var: ['stau pe loc', 'traversez în fugă', 'mă joc pe stradă'], corect: 'stau pe loc', bine: 'Bravo! La roșu stăm și așteptăm verdele.', rau: 'Roșu înseamnă stai. Așteptăm omulețul verde.' }, s: { obiecte: [{ k: 'r', e: '🔴', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La magazin sau la școală găsim semnele de intrare și de ieșire. Săgeata spre ușă ne arată intrarea. Omulețul verde care fuge spre ușă ne arată ieșirea.', s: { obiecte: [semn('in', '➡️🚪', '#1d4ed8', 'intrare', 200, 150, 50), semn('ie', '🏃🚪', '#16a34a', 'ieșire', 424, 150, 50)] } },
  { cap: 4, c: 'B', q: { text: 'Cauți spitalul. Ce semn urmezi?', rostit: 'Cauți spitalul. Ce semn urmezi?', var: ['H', 'M', 'i'], corect: 'H', bine: 'Corect! H înseamnă spital.', rau: 'Spitalul are semnul H.' }, s: { obiecte: [{ k: 'sp', e: '🏥', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Vrei să mergi cu metroul. Ce semn cauți?', rostit: 'Vrei să mergi cu metroul. Ce semn cauți?', var: ['M', 'H', '✚'], corect: 'M', bine: 'Bravo! M înseamnă metrou.', rau: 'Metroul are semnul M.' }, s: { obiecte: [{ k: 'tr', e: '🚇', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Mama caută un medicament. Unde merge?', rostit: 'Mama caută un medicament. La ce semn merge?', var: ['crucea verde, farmacia', 'semnul M', 'trecerea de pietoni'], corect: 'crucea verde, farmacia', bine: 'Corect! Medicamentele le găsim la farmacie.', rau: 'Medicamentele le găsim la farmacie, cu crucea verde.' }, s: { obiecte: [{ k: 'md', e: '💊', x: 312, y: 150, m: 110 }] } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: semnele ne vorbesc fără multe cuvinte. M e metroul, H e spitalul, i sunt informațiile, crucea verde e farmacia, iar dungile albe sunt trecerea de pietoni.', s: { obiecte: [], card: { titlu: '⭐ Simbolurile', randuri: ['M – metrou · H – spital', 'i – informații · ✚ – farmacie', '🚸 trecere · 🔴 stai, 🟢 treci'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Gândește-te la semnele din oraș.' });
  return [
    e('Ce înseamnă semnul H?', 'Ce înseamnă semnul H?', 'spital', ['metrou', 'farmacie']),
    e('Ce înseamnă semnul M?', 'Ce înseamnă semnul M?', 'metrou', ['magazin', 'spital']),
    e('Ce înseamnă semnul i?', 'Ce înseamnă semnul i?', 'informații', ['ieșire', 'intrare']),
    e('🚸 Ce ne arată dungile albe pe stradă?', 'Ce ne arată dungile albe de pe stradă?', 'trecerea de pietoni', ['locul de joacă', 'parcarea']),
    e('Semaforul pentru pietoni e verde. Ce faci?', 'Semaforul pentru pietoni este verde. Ce faci?', 'traversez, cu atenție', ['stau și aștept', 'fug înapoi']),
    e('Cauți ușa pe unde ieși din magazin. Ce semn urmezi?', 'Cauți ușa pe unde ieși din magazin. Ce semn urmezi?', 'ieșire', ['intrare', 'farmacie']),
  ];
}
