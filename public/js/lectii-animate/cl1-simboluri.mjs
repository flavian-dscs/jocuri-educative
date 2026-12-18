// Comunicare în limba română, clasa I: Simboluri și mesaje – M (metrou), P (parcare), i (informații), WC; semnele
// care interzic (cercul roșu tăiat) și cele care ne atenționează (triunghiul); citim mesajul unui semn într-o
// propoziție. Continuă lecția din clasa pregătitoare (cp-simboluri). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-simboluri', titlu: 'Simboluri și mesaje', icon: '🅿️', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-romana-simboluri'] };
export const CAPITOLE = ['Pornim', 'Litere-semn', 'Nu ai voie! Atenție!', 'Citim mesajul', 'Regula'];

// un semn: litera sau desenul pe un panou colorat, cu ce înseamnă dedesubt
const semn = (k, w, bg, l, x = 312, y = 140, m = 64) => ({ k, w, box: true, bg, c: '#fff', m, x, y, l });
const desen = (k, e, l, x = 312, y = 140, m = 90) => ({ k, e, l, x, y, m });
const mesaj = (w) => ({ k: 'msg', w, box: true, bg: '#fde68a', m: 28, x: 312, y: 320 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja câteva semne din oraș. Azi aflăm semne noi și învățăm să citim mesajul fiecăruia, ca pe o propoziție.' },
  { c: 'C', poza: 'gandeste', t: 'Un semn are un mesaj, ca un bilet?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Un semn ne spune ceva scurt, fără multe cuvinte. Îl înțelegem repede, chiar și de departe.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Unele semne sunt litere. M ne arată metroul. P, pe un panou albastru, ne arată parcarea, locul unde lăsăm mașina.', s: { obiecte: [semn('m', 'M', '#dc2626', 'metrou', 200), semn('p', 'P', '#2563eb', 'parcare', 424)] } },
  { c: 'B', poza: 'arata', t: 'Litera i ne arată unde primim informații. Iar literele WC ne arată toaleta.', s: { obiecte: [semn('i', 'i', '#0891b2', 'informații', 200), semn('wc', 'WC', '#475569', 'toaletă', 424)] } },
  { c: 'B', q: { text: 'Tata caută un loc pentru mașină. Ce semn caută?', rostit: null, var: ['P', 'M', 'i'], corect: 'P', bine: 'Bravo! P înseamnă parcare.', rau: 'Mașina o lăsăm în parcare, la semnul P.' }, s: { obiecte: [desen('car', '🚗', '')] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Unele semne au un cerc roșu tăiat cu o linie. Ele ne spun: nu ai voie! Aici, nu folosim telefonul. Iar aici, nu aruncăm gunoaie.', s: { obiecte: [desen('tel', '📵', 'fără telefon', 200), desen('gun', '🚯', 'fără gunoaie', 424)] } },
  { c: 'B', poza: 'arata', t: 'Alte semne au formă de triunghi. Ele ne spun: atenție! Fii {atent}, aici poate fi un pericol.', s: { obiecte: [desen('atn', '⚠️', 'atenție', 200), desen('cop', '🚸', 'atenție, copii', 424)] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Cercul roșu tăiat înseamnă nu, iar triunghiul înseamnă atenție.' },
  { c: 'B', q: { text: 'Ce ne spune un semn cu cerc roșu tăiat?', rostit: null, var: ['nu ai voie', 'aici e parcarea', 'poți alerga'], corect: 'nu ai voie', bine: 'Corect! Cercul roșu tăiat înseamnă că nu ai voie.', rau: 'Cercul roșu tăiat cu o linie ne spune: nu ai voie.' }, s: { obiecte: [desen('tel', '📵', '', 312, 150, 120)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim mesajul unui semn ca pe o propoziție. Semnul P ne spune: Aici poți lăsa mașina.', s: { obiecte: [semn('p', 'P', '#2563eb', '', 312, 140, 80), mesaj('Aici poți lăsa mașina.')] } },
  { c: 'B', poza: 'arata', t: 'Semnul cu gunoiul tăiat ne spune: Nu arunca gunoaie aici!', s: { obiecte: [desen('gun', '🚯', '', 312, 140, 120), mesaj('Nu arunca gunoaie aici!')] } },
  { c: 'B', q: { text: 'Ce mesaj are semnul acesta? 📵', rostit: 'Ce mesaj are semnul cu telefonul tăiat?', var: ['Nu folosi telefonul.', 'Aici e metroul.', 'Sună acasă.'], corect: 'Nu folosi telefonul.', bine: 'Bravo! Telefonul tăiat ne spune să nu folosim telefonul.', rau: 'Cercul roșu tăiat înseamnă nu: Nu folosi telefonul.' }, s: { obiecte: [desen('tel', '📵', '', 312, 150, 120)] } },
  { c: 'B', q: { text: 'Ce mesaj are semnul M?', rostit: null, var: ['Aici e metroul.', 'Aici e spitalul.', 'Nu ai voie.'], corect: 'Aici e metroul.', bine: 'Corect! M ne arată intrarea la metrou.', rau: 'M înseamnă metrou: Aici e metroul.' }, s: { obiecte: [semn('m', 'M', '#dc2626', '', 312, 140, 80)] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: semnele ne transmit mesaje scurte. Le citim și le respectăm.', s: { obiecte: [], card: { titlu: '⭐ Simboluri și mesaje', randuri: ['M – metrou · P – parcare · i – informații', 'Cerc roșu tăiat: nu ai voie!', 'Triunghi: atenție! Citim mesajul și îl respectăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gândește-te ce ne spune semnul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce înseamnă semnul P?', null, 'parcare', ['poștă', 'piață']),
    e('Ce înseamnă semnul i?', null, 'informații', ['intrare', 'interzis']),
    e('Ce ne arată literele WC?', null, 'toaleta', ['metroul', 'parcarea']),
    e('Ce formă au semnele care ne atenționează?', null, 'triunghi', ['cerc', 'pătrat']),
    e('🚯 Ce mesaj are semnul?', 'Ce mesaj are semnul cu gunoiul tăiat?', 'Nu arunca gunoaie.', ['Aruncă gunoaie aici.', 'Aici e parcarea.']),
    e('Vrei să afli unde este muzeul. Ce semn cauți?', null, 'i', ['P', 'M']),
  ];
}
