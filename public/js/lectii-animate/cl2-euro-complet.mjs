// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Euro și cenții, pe larg: ce este euro și unde se
// folosește (în România plătim cu lei), semnul €, bancnotele (5–200 de euro, aceleași în toate țările; cea de 500 nu se mai
// tipărește), monedele (1, 2, 5, 10, 20, 50 de cenți; 1 și 2 euro, cu fața comună și fața țării), 1 euro = 100 de cenți,
// schimburi echivalente (2 × 50 de cenți, 5 × 20 de cenți, 10 × 10 cenți; 10 € = 5 € + 5 €, 50 € = 20 € + 20 € + 10 €),
// numărarea sumelor de la valoarea cea mai mare, sume cu euro și cenți, capcanele (numărul mai mare nu înseamnă mai mulți
// bani; restul dintr-un euro, transformat în cenți; euro nu este leu), aplicații (cumpărături în vacanță: total și rest).
// Fără curs de schimb. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-euro-complet', baza: 'cl2-euro', titlu: 'Euro și cenții', icon: '💶', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-euro'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// bancnotele euro, colorate cam ca cele adevărate (5 gri, 10 roșie, 20 albastră, 50 portocalie, 100 verde, 200 galben-maronie)
const CULORI = { 5: '#e5e7eb', 10: '#fecaca', 20: '#bfdbfe', 50: '#fed7aa', 100: '#bbf7d0', 200: '#fde68a' };
const bancnota = (k, v, x, y, m = 24) => ({ k, w: `${v} €`, box: true, bg: CULORI[v], m, x, y });
const BANCNOTE = [5, 10, 20, 50, 100, 200].map((v, i) => bancnota(`b${v}`, v, [130, 312, 494, 130, 312, 494][i], i < 3 ? 100 : 230, 26 + i * 3));
// monedele: o monedă cu valoarea scrisă dedesubt (c = cenți, e = euro)
const NUME = { 1: '1 cent', 2: '2 cenți', 5: '5 cenți', 10: '10 cenți', 20: '20 de cenți', 50: '50 de cenți' };
const moneda = (k, v, x, y, m = 50) => ({ k, e: '🪙', l: NUME[v], x, y, m });
const euro = (k, v, x, y, m = 60) => ({ k, e: '🪙', l: `${v} €`, x, y, m });
const MONEDE = [1, 2, 5, 10, 20, 50].map((v, i) => moneda(`c${v}`, v, 156 * ((i % 3) + 1), i < 3 ? 60 : 165)).concat([euro('e1', 1, 220, 280, 64), euro('e2', 2, 404, 280, 64)]);
const egal = (k, x, y) => ({ k, w: '=', m: 40, x, y, c: '#fff' });
const pret = (k, e, w, x, y = 110) => [{ k, e, x, y, m: 90 }, { k: `${k}p`, w, box: true, m: 22, x, y: y + 80, bg: '#fef9c3' }];
const STEAGURI = ['🇮🇹', '🇫🇷', '🇩🇪', '🇪🇸', '🇬🇷'].map((e, i) => ({ k: `s${i}`, e, x: 92 + i * 110, y: 250, m: 56 }));
const SEMN = { k: 'semn', w: '€', m: 100, x: 312, y: 110, c: '#fde68a' };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi plecăm în călătorie prin Europa și învățăm pe larg despre euro și cenți: bancnote, monede, sume și rest.' },
  { c: 'C', poza: 'gandeste', t: 'În România plătim cu lei și bani. Dar copiii din Italia cu ce plătesc?', s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ei plătesc cu euro. Euro este moneda folosită de multe țări din Europa, de exemplu Italia, Franța, Germania, Spania și Grecia. În România folosim leul.', s: { obiecte: [SEMN, ...STEAGURI], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Euro are semnul lui. Seamănă cu litera E, tăiată de două linii. Îl scriem după număr, așa cum scriem cuvântul lei după număr.', s: { obiecte: [SEMN], creta: ['5 € = cinci euro', '20 € = douăzeci de euro'], cretaY: 220 } },
  { c: 'B', q: { text: 'Ce înseamnă 10 €?', rostit: 'Ce înseamnă numărul zece, urmat de semnul euro?', var: ['zece euro', 'zece lei', 'zece cenți'], corect: 'zece euro', bine: 'Corect! Semnul acesta înseamnă euro. Zece euro.', rau: 'Semnul scris după număr este semnul euro. Înseamnă zece euro.' }, s: { obiecte: [{ k: 'zece', w: '10 €', box: true, bg: CULORI[10], m: 48, x: 312, y: 150 }], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Bancnotele euro sunt de cinci, zece, douăzeci, cincizeci, o sută și două sute de euro. Cu cât valoarea e mai mare, cu atât bancnota e mai mare. Mai există una de cinci sute, dar nu se mai tipărește.', s: { obiecte: BANCNOTE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un lucru interesant: bancnotele euro arată la fel în toate țările. Monedele au o față la fel pentru toți, cu harta Europei. Cealaltă față o alege fiecare țară.', s: { obiecte: [{ k: 'f1', e: '🪙', l: 'fața comună', x: 200, y: 140, m: 100 }, { k: 'f2', e: '🪙', l: 'fața țării', x: 424, y: 140, m: 100 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și euro are o parte mai mică: centul. Un euro are o sută de cenți, la fel cum un leu are o sută de bani.', s: { obiecte: [euro('e1', 1, 312, 110, 100)], creta: ['1 euro = 100 de cenți', '1 leu = 100 de bani'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Monedele mici sunt de un cent, doi cenți, cinci, zece, douăzeci și cincizeci de cenți. Monedele mari sunt de un euro și de doi euro: ele au câte două culori.', s: { obiecte: MONEDE, creta: [] } },
  { c: 'B', q: { text: 'Care monedă valorează cel mai mult?', var: ['doi euro', 'cincizeci de cenți', 'douăzeci de cenți'], corect: 'doi euro', bine: 'Bravo! Doi euro înseamnă două sute de cenți. Este cea mai valoroasă monedă.', rau: 'Un euro are o sută de cenți, deci doi euro au două sute de cenți. Moneda de doi euro valorează cel mai mult.' } },
  { c: 'B', poza: 'arata', t: 'Un euro se poate schimba pe monede mici. De exemplu, pe două monede de cincizeci de cenți: cincizeci plus cincizeci fac o sută de cenți.', s: { obiecte: [euro('e1', 1, 130, 130, 80), egal('q1', 240, 130), moneda('c50', 50, 360, 130, 70), moneda('c50b', 50, 500, 130, 70)], creta: ['1 € = 50 de cenți + 50 de cenți'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Sau pe cinci monede de douăzeci de cenți. Douăzeci, patruzeci, șaizeci, optzeci, o sută de cenți: tot un euro.', s: { obiecte: [euro('e1', 1, 312, 70, 64), ...[0, 1, 2, 3, 4].map((i) => moneda(`c20${i}`, 20, 72 + i * 120, 200, 56))], creta: [] } },
  { c: 'B', q: { text: 'Câte monede de 10 cenți fac 1 euro?', rostit: 'Câte monede de zece cenți fac un euro? Le-am așezat câte cinci.', var: [10, 5, 100], corect: 10, bine: 'Corect! Două rânduri de câte cinci: zece monede. Zece ori zece cenți fac o sută de cenți, adică un euro.', rau: 'Numărăm din zece în zece până la o sută: zece, douăzeci, treizeci și tot așa. Sunt zece monede, două rânduri de câte cinci.' }, s: { obiecte: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => moneda(`c10${i}`, 10, 120 + (i % 5) * 96, i < 5 ? 90 : 220)), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și bancnotele se schimbă între ele. O bancnotă de zece euro face cât două bancnote de cinci euro. Una de cincizeci face cât două de douăzeci și una de zece.', s: { obiecte: [bancnota('x1', 10, 90, 90), egal('q1', 180, 90), bancnota('x2', 5, 280, 90), bancnota('x3', 5, 400, 90), bancnota('y1', 50, 90, 220), egal('q2', 180, 220), bancnota('y2', 20, 280, 220), bancnota('y3', 20, 400, 220), bancnota('y4', 10, 520, 220)], creta: ['10 € = 5 € + 5 €', '50 € = 20 € + 20 € + 10 €'], cretaY: 290 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum numărăm împreună. Regula este ca la lei: începem cu valoarea cea mai mare. Aici sunt bancnote de cincizeci, douăzeci și zece euro și o monedă de doi euro. Numără tu!', s: { obiecte: [bancnota('a', 50, 110, 130, 28), bancnota('b', 20, 260, 130, 26), bancnota('c', 10, 400, 130, 26), euro('d', 2, 530, 130, 64)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Cincizeci, șaptezeci, optzeci, optzeci și doi. Sunt optzeci și doi de euro!', s: { creta: ['50 € + 20 € + 10 € + 2 € = 82 €'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Perfect! La fel numărăm și monedele mici. Una de cincizeci de cenți, două de douăzeci și una de cinci: cincizeci, șaptezeci, nouăzeci, nouăzeci și cinci de cenți.', s: { obiecte: [moneda('m1', 50, 120, 130, 60), moneda('m2', 20, 250, 130, 60), moneda('m3', 20, 380, 130, 60), moneda('m4', 5, 510, 130, 60)], creta: ['50 + 20 + 20 + 5 = 95 de cenți'], cretaY: 260 } },
  { c: 'B', q: { text: 'Câți cenți sunt?', rostit: 'O monedă de cincizeci de cenți, una de douăzeci, una de zece și două de doi cenți. Câți cenți sunt?', var: [84, 82, 74], corect: 84, bine: 'Bravo! Cincizeci, șaptezeci, optzeci, optzeci și doi, optzeci și patru de cenți.', rau: 'Pornim de la cincizeci. Adăugăm douăzeci: șaptezeci. Apoi zece: optzeci. Apoi doi și încă doi: optzeci și patru de cenți.' }, s: { obiecte: [moneda('m1', 50, 72, 130, 56), moneda('m2', 20, 192, 130, 56), moneda('m5', 10, 312, 130, 56), moneda('m6', 2, 432, 130, 56), moneda('m7', 2, 552, 130, 56)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'O sumă poate avea și euro, și cenți. Trei euro și cincizeci de cenți înseamnă trei monede de un euro și o monedă de cincizeci de cenți. Euro și cenții se numără separat.', s: { obiecte: [euro('n1', 1, 110, 130), euro('n2', 1, 220, 130), euro('n3', 1, 330, 130), moneda('n4', 50, 480, 130, 60)], creta: ['3 € și 50 de cenți'], cretaY: 260 } },
  { c: 'C', poza: 'gandeste', t: 'Deci o monedă de doi euro, una de un euro și una de douăzeci de cenți fac trei euro și douăzeci de cenți?', s: { obiecte: [euro('n1', 2, 150, 130), euro('n2', 1, 300, 130), moneda('n4', 20, 460, 130, 60)], creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Doi euro și un euro fac trei euro. Cenții nu se adună cu euro, ci rămân separat: douăzeci de cenți.', s: { creta: ['2 € + 1 € = 3 €', '3 € și 20 de cenți'], cretaY: 250 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: numărul mai mare nu înseamnă mereu mai mulți bani. Cincizeci este mai mare decât doi. Dar doi euro înseamnă două sute de cenți, mult mai mult decât cincizeci de cenți.', s: { obiecte: [moneda('k1', 50, 200, 130, 80), euro('k2', 2, 424, 130, 90)], creta: ['50 de cenți', '2 € = 200 de cenți'], cretaY: 260 } },
  { c: 'B', q: { text: 'Ce valorează mai mult?', var: ['un euro', 'nouăzeci de cenți'], corect: 'un euro', bine: 'Corect! Un euro are o sută de cenți, mai mult decât nouăzeci de cenți.', rau: 'Un euro înseamnă o sută de cenți. O sută este mai mult decât nouăzeci.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: restul dintr-un euro. O acadea costă șaptezeci de cenți și plătim cu un euro. Întâi transformăm: un euro înseamnă o sută de cenți. O sută minus șaptezeci fac treizeci de cenți.', s: { obiecte: [...pret('ac', '🍭', '70 de cenți', 170), euro('k3', 1, 450, 110, 90)], creta: ['1 € = 100 de cenți', '100 - 70 = 30 de cenți rest'], cretaY: 270 } },
  { c: 'B', q: { text: 'Un magnet costă 60 de cenți. Plătești cu 1 €. Câți cenți primești rest?', rostit: 'Un magnet costă șaizeci de cenți. Plătești cu un euro. Câți cenți primești rest?', var: [40, 50, 60], corect: 40, bine: 'Bravo! Un euro înseamnă o sută de cenți. O sută minus șaizeci fac patruzeci de cenți.', rau: 'Transformăm întâi: un euro are o sută de cenți. O sută minus șaizeci fac patruzeci de cenți.' }, s: { obiecte: [...pret('mg', '🧲', '60 de cenți', 170), euro('k3', 1, 450, 110, 90)], creta: ['100 - 60 = ?'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: un euro nu este un leu. Cu lei plătim în România, iar cu euro în țările care au ales euro. Înainte de călătorie, schimbăm banii la bancă.', s: { obiecte: [{ k: 'ro', e: '🇷🇴', l: 'lei', x: 200, y: 140, m: 90 }, { k: 'it', e: '🇮🇹', l: 'euro', x: 424, y: 140, m: 90 }], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Hai în vacanță în Grecia! Mama cumpără o pizza de nouă euro și o limonadă de trei euro. Plătește cu o bancnotă de douăzeci de euro.', s: { obiecte: [...pret('pz', '🍕', '9 €', 130), ...pret('li', '🍋', '3 €', 312), bancnota('z', 20, 500, 110, 32)], creta: [] } },
  { c: 'B', q: { text: 'Cât costă împreună pizza și limonada?', rostit: 'Pizza costă nouă euro, limonada trei euro. Câți euro costă împreună?', var: [12, 11, 6], corect: 12, bine: 'Corect! Nouă plus trei fac doisprezece euro.', rau: 'Adunăm prețurile: nouă plus trei fac doisprezece euro.' }, s: { creta: ['9 € + 3 € = ?'], cretaY: 290 } },
  { c: 'B', q: { text: 'Mama plătește cu 20 €. Cât rest primește?', rostit: 'Mama plătește cu douăzeci de euro. Câți euro primește rest?', var: [8, 12, 2], corect: 8, bine: 'Bravo! Douăzeci minus doisprezece fac opt euro. Proba: doisprezece plus opt fac douăzeci.', rau: 'Din banii dați scădem prețul: douăzeci minus doisprezece fac opt euro.' }, s: { creta: ['9 € + 3 € = 12 €', '20 € - 12 € = ?'], cretaY: 270 } },
  { c: 'C', poza: 'bucuros', t: 'Din restul de opt euro îmi cumpăr o carte poștală de un euro și o trimit bunicii, în România!', s: { obiecte: [{ k: 'cp', e: '💌', x: 200, y: 140, m: 100 }, { k: 'gr', e: '🇬🇷', x: 424, y: 140, m: 90 }], creta: ['8 € - 1 € = 7 €'], cretaY: 270 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce știm despre euro.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Euro și cenții', randuri: ['Un euro = 100 de cenți.', 'Bancnote: de la 5 la 200.', 'Începem cu cea mai mare.', 'Restul: scădem prețul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Un euro are o sută de cenți. Numărăm banii de la valoarea cea mai mare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câți cenți are 1 euro?', 'Câți cenți are un euro?', 100, [10, 50]),
    b('Câte monede de 50 de cenți fac 1 euro?', 'Câte monede de cincizeci de cenți fac un euro?', 2, [5, 50]),
    b('10 € + 5 € + 2 € = ? €', 'Zece euro plus cinci euro plus doi euro. Câți euro fac?', 17, [15, 12]),
    // mediu
    e('Câte monede de 20 de cenți fac 1 euro?', 'Câte monede de douăzeci de cenți fac un euro?', 5, [4, 20], 'Numără din douăzeci în douăzeci până la o sută.'),
    e('Ce valorează mai mult: 2 € sau 90 de cenți?', 'Ce valorează mai mult: doi euro sau nouăzeci de cenți?', 'doi euro', ['nouăzeci de cenți'], 'Doi euro înseamnă două sute de cenți.'),
    e('📕 O carte costă 7 €. Plătești cu 10 €. Câți euro primești rest?', 'O carte costă șapte euro. Plătești cu zece euro. Câți euro primești rest?', 3, [17, 4], 'Din banii dați scădem prețul.'),
    // de gândire
    e('🥤 O apă costă 80 de cenți. Plătești cu 1 €. Câți cenți primești rest?', 'O apă costă optzeci de cenți. Plătești cu un euro. Câți cenți primești rest?', 20, [80, 30], 'Transformă întâi euro în cenți: un euro are o sută de cenți.'),
    e('Ai 20 €, 5 € și o monedă de 2 €. Un joc costă 30 €. Câți euro lipsesc?', 'Ai o bancnotă de douăzeci de euro, una de cinci euro și o monedă de doi euro. Un joc costă treizeci de euro. Câți euro îți lipsesc?', 3, [7, 13], 'Numără întâi câți euro ai, apoi scade din preț.'),
  ];
}
